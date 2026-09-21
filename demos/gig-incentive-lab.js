// 交互演示：零工供给沙盘——500 个异质骑手（保留工资、疲劳、收入目标者 vs 新古典），24 小时需求曲线，
// 平台选择工具组合（计件价、峰时溢价、门槛任务、评分停用、多归属、个性化任务），逐小时模拟上线决策，
// 输出供需覆盖、激励成本、各工具的边际小时成本（有限差分）、收入分布/基尼、任务门槛处的聚集直方图。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 参数 ----------
  const N = 500;
  const WIN = [18, 19, 20]; // 晚高峰窗口（含）
  const LAMBDA = 2.25; // 损失厌恶系数（阶段 8.2）
  const REF_WAGE = 15; // 参照小时工资（用于“低于参照工资的份额”）
  const P = {
    base: 8,        // 每单计件价
    surge: 1.0,     // 峰时倍数
    questN: 0,      // 任务门槛（0 = 关）
    questB: 12,     // 任务奖金
    spread: 8,      // 保留工资离散度（16 ± spread）
    targeters: 0,   // 收入目标者比例
    peak: 220,      // 晚高峰额外需求
    rating: 4.0,    // 评分停用阈值
    multi: false,   // 多归属
    personal: false // 个性化任务
  };

  // ---------- 固定种子的骑手总体 ----------
  let seed = 20240917;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  const W = [];
  for (let i = 0; i < N; i++) {
    const u = (i + 0.5) / N; // 保留工资的分位（均匀）
    const g = rnd() + rnd() + rnd() - 1.5; // 近似正态
    const kind = rnd();
    let a0, len;
    if (kind < 0.25) { a0 = 6 + Math.floor(rnd() * 4); len = 6 + Math.floor(rnd() * 5); }        // 白天型
    else if (kind < 0.45) { a0 = 11 + Math.floor(rnd() * 4); len = 5 + Math.floor(rnd() * 5); }  // 午后型
    else if (kind < 0.80) { a0 = 14 + Math.floor(rnd() * 4); len = 4 + Math.floor(rnd() * 5); }  // 晚间型
    else { a0 = 17 + Math.floor(rnd() * 3); len = 1 + Math.floor(rnd() * 3); }                    // 碎片时间型（够不着整块任务）
    // speed = 每小时能完成的单数（异质生产率），决定收入分布与谁够得着任务门槛
    W.push({ u, fatigue: 0.2 + rnd() * 0.9, speed: 1.4 + rnd() * 1.2, rating: 4.7 + 0.22 * g, a0, a1: Math.min(23, a0 + len), tflag: rnd() });
  }
  const resWage = (w) => 16 + P.spread * (2 * w.u - 1);

  const bell = (h, c, s) => Math.exp(-(((h - c) / s) ** 2));
  const demand = (h) => 40 + 80 * bell(h, 8, 1.6) + 50 * bell(h, 13, 2.5) + P.peak * bell(h, 19, 1.7);

  // ---------- 模拟 ----------
  function simulate(over) {
    const p = { ...P, ...(over || {}) };
    const hourlyAvg = p.base * 2;
    const active = W.filter((w) => w.rating >= p.rating);
    const supply = new Array(24).fill(0);
    let surgeCost = 0, questCost = 0, wageBill = 0;
    const rows = [];
    for (const w of active) {
      const r0 = resWage(w);
      // 多归属：对手匹配你的基础价——保留工资的下限被抬到对手的价（IR 约束变硬）
      const hourly = p.base * w.speed; // 这个骑手的小时收入（计件价 × 生产率）
      const r = p.multi ? Math.max(r0, hourlyAvg * 0.97) : r0;
      const isT = w.tflag < p.targeters;
      const target = 9 * r + 20; // 收入目标者的每日目标
      // 个性化任务：只给“差一点才愿意出来”的人恰好够的奖金
      let qB = p.questB;
      if (p.personal && p.questN > 0) {
        // 平台用历史数据估计这个骑手在窗口内的成本（保留工资 + 到 18 点已累积的疲劳），只给“恰好够”的奖金
        const peakPay = hourly * p.surge;
        const hrsBefore = Math.max(0, Math.min(WIN[0], w.a1 + 1) - w.a0);
        const needH = Math.ceil(p.questN / w.speed);
        const gap = r + w.fatigue * (hrsBefore + needH - 0.5) - peakPay;
        qB = Math.min(p.questB, Math.max(0.5, needH * gap + 0.5));
      }
      let hours = 0, earn = 0, winTasks = 0, winEarn = 0, questDone = false;
      for (let h = 0; h < 24; h++) {
        if (h < w.a0 || h > w.a1) continue;
        if (isT && earn >= target) continue; // 达到目标就收工
        const inWin = WIN.includes(h);
        const pay = hourly * (inWin ? p.surge : 1);
        let questVal = 0;
        if (p.questN > 0 && inWin && !questDone && qB > 0) {
          const need = Math.max(1, Math.ceil((p.questN - winTasks) / w.speed));
          const left = WIN[WIN.length - 1] - h + 1;
          if (need <= left) {
            questVal = qB / need;
            if (isT) questVal *= LAMBDA; // 收入目标者把任务当成目标（参照点）：拿不到 = 损失，按 2.25 倍计
          }
        }
        const cost = r + w.fatigue * hours;
        if (pay + questVal >= cost) {
          supply[h]++;
          hours++;
          earn += pay;
          wageBill += pay;
          if (inWin) { surgeCost += hourly * (p.surge - 1); winTasks += w.speed; winEarn += pay; }
          if (p.questN > 0 && !questDone && winTasks >= p.questN) {
            questDone = true; earn += qB; winEarn += qB; questCost += qB;
            if (pay < cost) winTasks = p.questN; // 只为奖金而来的人：奖金到手就下线，恰好停在门槛
          }
        }
      }
      rows.push({ hours, earn, winTasks, winEarn, questDone, bonus: questDone ? qB : 0, isT, r });
    }
    const peakSupply = WIN.reduce((s, h) => s + supply[h], 0);
    const peakDemand = WIN.reduce((s, h) => s + demand(h), 0);
    const peakCoverage = Math.min(...WIN.map((h) => supply[h] / demand(h)));
    const workers = rows.filter((x) => x.hours > 0);
    // 同样完成了任务的人，拿到的奖金是否一样：统一任务 = 0；个性化任务会把它推高（同工不同酬）
    const bonuses = rows.filter((x) => x.questDone).map((x) => x.bonus).sort((a, b) => a - b);
    const gini = giniOf(bonuses);
    const below = workers.length ? workers.filter((x) => x.earn / x.hours < REF_WAGE).length / workers.length : 0;
    const hist = new Array(13).fill(0);
    for (const x of rows) if (x.hours > 0) hist[Math.min(12, Math.floor(x.winTasks))]++;
    return { supply, peakSupply, peakDemand, peakCoverage, cost: surgeCost + questCost, surgeCost, questCost, wageBill, gini, below, hist, rows, workers, active: active.length };
  }
  function giniOf(arr) {
    const n = arr.length; if (n < 2) return 0;
    let num = 0, sum = 0;
    for (let i = 0; i < n; i++) { num += (2 * (i + 1) - n - 1) * arr[i]; sum += arr[i]; }
    return sum > 0 ? num / (n * sum) : 0;
  }
  // 各工具“单独使用、在当前档位”相对无激励基线，每买到一个峰时工时平均花多少（课文 ② 的算法）
  function marginalCosts() {
    const base0 = simulate({ surge: 1, questN: 0 });
    const per = (alt, cost) => { const dH = alt.peakSupply - base0.peakSupply; return dH > 0.5 ? cost / dH : null; };
    const out = [];
    const sAlt = simulate({ questN: 0, surge: P.surge > 1 ? P.surge : 1.1 });
    out.push({ k: T("峰时溢价", "Surge") + " ×" + (P.surge > 1 ? P.surge : 1.1).toFixed(2) + (P.surge > 1 ? "" : T("（若开启）", " (if switched on)")), v: per(sAlt, sAlt.cost), on: P.surge > 1 });
    const qN = P.questN > 0 ? P.questN : 6;
    const qAlt = simulate({ surge: 1, questN: qN });
    out.push({ k: T("任务 ", "Quest ") + qN + T(" 单奖 ", " tasks for ") + money(P.questB) + (P.questN > 0 ? "" : T("（若开启）", " (if switched on)")), v: per(qAlt, qAlt.cost), on: P.questN > 0 });
    const pAlt = simulate({ surge: 1, questN: 0, base: P.base + 1 });
    out.push({ k: T("计件价 +1 元（全天）", "Piece rate +1 (all day)"), v: per(pAlt, pAlt.wageBill - base0.wageBill), on: false });
    return out;
  }

  // ---------- 界面 ----------
  const fmt = (x, d = 0) => (x == null || !isFinite(x) ? "–" : x.toLocaleString(en ? "en-US" : "zh-CN", { maximumFractionDigits: d, minimumFractionDigits: d }));
  const money = (x) => (x == null ? "–" : (en ? "$" : "") + fmt(x, 1) + (en ? "" : " 元"));
  const slider = (id, label, min, max, step, val, show) => `
    <div class="demo-block">
      <label class="demo-label">${label}${T("：", ": ")}<b id="gi-${id}-v">${show(val)}</b></label>
      <input class="demo-slider" type="range" id="gi-${id}" min="${min}" max="${max}" step="${step}" value="${val}" />
    </div>`;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🛵 零工激励实验室：用价格、任务与排名把 500 个骑手“喊”出来", "🛵 Gig incentive lab: get 500 couriers out with prices, quests and rankings")}</div>
      <div class="demo-grid">
        <div>
          <label class="demo-label">${T("骑手总体", "Worker population")}</label>
          ${slider("spread", T("保留工资离散度（16 ± x 元/小时）", "Reservation-wage spread (16 ± x per hour)"), 2, 12, 1, P.spread, (v) => "±" + v)}
          ${slider("targeters", T("收入目标者比例（参照依赖）", "Share of income-targeters (reference-dependent)"), 0, 1, 0.05, P.targeters, (v) => Math.round(v * 100) + "%")}
          ${slider("peak", T("晚高峰额外需求（19 点）", "Extra evening-peak demand (19:00)"), 60, 300, 10, P.peak, (v) => "+" + v)}
        </div>
        <div>
          <label class="demo-label">${T("平台的工具组合", "The platform's instrument mix")}</label>
          ${slider("base", T("每单计件价", "Piece rate per task"), 5, 12, 0.5, P.base, (v) => money(v))}
          ${slider("surge", T("峰时溢价倍数（18–21 点）", "Surge multiplier (18:00–21:00)"), 1, 2, 0.05, P.surge, (v) => "×" + (+v).toFixed(2))}
          ${slider("questN", T("任务门槛：窗口内完成 n 单（0 = 关）", "Quest threshold: n tasks in the window (0 = off)"), 0, 12, 1, P.questN, (v) => (v == 0 ? T("关", "off") : v + T(" 单", " tasks")))}
          ${slider("questB", T("任务奖金 B", "Quest bonus B"), 0, 30, 1, P.questB, (v) => money(v))}
          ${slider("rating", T("评分停用阈值", "Rating deactivation threshold"), 3.8, 4.8, 0.05, P.rating, (v) => (+v).toFixed(2))}
        </div>
      </div>
      <div class="demo-row">
        <div class="demo-seg" id="gi-multi"><button class="on" data-v="0">${T("单一平台", "Single app")}</button><button data-v="1">${T("多归属（对手匹配你的价）", "Multi-homing (rival matches your pay)")}</button></div>
        <div class="demo-seg" id="gi-personal"><button class="on" data-v="0">${T("统一任务", "Uniform quest")}</button><button data-v="1">${T("AI 个性化任务", "AI-personalized quests")}</button></div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("峰时覆盖率（最差小时）", "Peak coverage (worst hour)")}</div><div class="v" id="gi-cov">–</div></div>
        <div class="stat"><div class="k">${T("激励支出（溢价 + 奖金）", "Incentive spend (surge + bonuses)")}</div><div class="v acc" id="gi-cost">–</div></div>
        <div class="stat"><div class="k">${T("最便宜的边际峰时工时", "Cheapest marginal peak hour")}</div><div class="v" id="gi-mc">–</div></div>
        <div class="stat"><div class="k">${T("完成者奖金的基尼（同工不同酬）", "Bonus Gini among completers (equal work, unequal pay)")}</div><div class="v" id="gi-gini">–</div></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("供给 vs 需求（24 小时，人数）", "Supply vs demand over 24 hours (workers)")}</label>
        <div id="gi-chart"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("每个工具单独使用时，买到一个峰时边际工时平均要花多少（相对无激励的基线）", "Cost per marginal peak worker-hour, each instrument alone (vs the no-incentive baseline)")}</label>
        <div class="cmp-3" id="gi-mcs"></div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("骑手日收入分布（在线者）", "Daily earnings distribution (active workers)")}</label>
          <div id="gi-earn"></div>
          <div class="demo-meta" id="gi-below"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("窗口内完成单数的分布：任务门槛处的“聚集”", "Tasks completed in the window: bunching at the quest threshold")}</label>
          <div class="chart" id="gi-hist"></div>
        </div>
      </div>
      <div class="demo-log" id="gi-log"></div>
      <p class="demo-tip">${T(
        "先看默认：晚高峰覆盖不到一半。<strong>把溢价拉到 ×1.3 让覆盖率过 90%，记下激励支出与“每个边际工时”的成本；再把溢价调回 ×1.0，改用任务（6 单奖 12 元、18 元）逼近同样的覆盖，比较两格的边际成本</strong>——不考虑行为效应时两者相差不大，因为任务同样把奖金付给了“本来就会跑满”的人。然后把收入目标者比例拉到 50%：任务的边际成本下降（奖金成了参照点，12 元买到 27 元的动力），直方图在门槛处冒出一根尖峰——拿到奖金就下线。最后打开“AI 个性化任务”：成本再降一半，但完成者奖金的基尼从 0 跳到 0.5——同样的 6 单，不同的人拿不同的钱。再打开多归属，看参与约束绷紧时同样的钱买到的覆盖少了多少。",
        "Start with the defaults: the evening peak is less than half covered. <strong>Push surge to ×1.3 to get coverage past 90% and note the incentive spend and the cost per marginal hour; then reset surge to ×1.0 and approach the same coverage with a quest (6 tasks for 12, then 18) — compare the two cells.</strong> Without behavioral effects the two are close, because the quest also pays people who would have worked the whole block anyway. Now raise the share of income-targeters to 50%: the quest's marginal cost falls (the bonus becomes a reference point — 12 buys 27 worth of motivation) and a spike appears in the histogram exactly at the threshold: offline the moment the bonus lands. Finally switch on AI-personalized quests: cost halves again, but the bonus Gini among completers jumps from 0 to about 0.5 — the same 6 tasks, different pay for different people. Then toggle multi-homing and watch how much less coverage the same money buys once the IR constraint binds."
      )}</p>
    </div>`;

  // ---------- 绘制 ----------
  function paint() {
    const S = simulate();
    const set = (id, v, cls) => { const el = root.querySelector(id); el.textContent = v; if (cls !== undefined) el.className = "v " + cls; };
    set("#gi-cov", Math.round(S.peakCoverage * 100) + "%", S.peakCoverage >= 0.9 ? "pos" : S.peakCoverage >= 0.7 ? "" : "neg");
    set("#gi-cost", money(S.cost));
    set("#gi-gini", S.gini.toFixed(2), S.gini > 0.1 ? "neg" : "");
    const mcs = marginalCosts();
    const valid = mcs.filter((m) => m.v != null && m.v > 0);
    const best = valid.length ? valid.reduce((a, b) => (a.v < b.v ? a : b)) : null;
    set("#gi-mc", best ? money(best.v) + " · " + best.k : "–", "acc");
    root.querySelector("#gi-mcs").innerHTML = mcs.map((m) => `<div class="cmp-cell ${best && m === best ? "hl" : m.on ? "" : "cold"}"><h5>${m.k}</h5><div><b>${m.v == null ? T("买不到更多", "buys no extra hour") : money(m.v)}</b>${m.v == null ? "" : T(" / 边际工时", " per marginal hour")}</div></div>`).join("");

    // 供需曲线（按整点线性插值）
    const sup = (x) => { const a = Math.floor(x), b = Math.min(23, a + 1), t = x - a; return S.supply[a] * (1 - t) + S.supply[b] * t; };
    const res = lineChart({ fns: [{ f: (x) => demand(x), cls: "line3" }, { f: sup, cls: "line" }], lo: 0, hi: 23, xlabel: T("小时", "hour of day"), markerX: 19, markerLabel: T("晚高峰", "evening peak"), forceZero: true, uid: "gi" });
    root.querySelector("#gi-chart").innerHTML = chartBlock(res, [["var(--red)", T("需求（需要的骑手数）", "Demand (workers needed)")], ["var(--orange)", T("供给（上线骑手数）", "Supply (workers online)")]]);

    // 收入分布
    const bins = [[0, 40], [40, 80], [80, 120], [120, 160], [160, 200], [200, 1e9]];
    const total = Math.max(1, S.workers.length);
    const counts = bins.map(([a, b]) => S.workers.filter((x) => x.earn >= a && x.earn < b).length);
    const mx = Math.max(1, ...counts);
    root.querySelector("#gi-earn").innerHTML = bins.map(([a, b], i) => `<div class="bar2"><div class="lab">${b > 1e8 ? "≥ " + (en ? "$" : "") + a : (en ? "$" : "") + a + "–" + b + (en ? "" : " 元")}</div><div class="track"><div class="fill" style="width:${(100 * counts[i] / mx).toFixed(1)}%;background:${a < REF_WAGE * 6 ? "var(--blue)" : "var(--orange)"}"></div></div><div class="val">${Math.round(100 * counts[i] / total)}%</div></div>`).join("");
    root.querySelector("#gi-below").innerHTML = T(
      `在线骑手 <b>${S.workers.length}</b> 人（评分停用 ${N - S.active} 人）；<b>${Math.round(S.below * 100)}%</b> 的在线者有效小时收入低于参照工资 ${REF_WAGE} 元。`,
      `<b>${S.workers.length}</b> workers online (${N - S.active} deactivated by rating); <b>${Math.round(S.below * 100)}%</b> of them earn less than the reference wage of $${REF_WAGE}/hour.`
    );

    // 聚集直方图（自绘 SVG，颜色走 CSS 变量）
    const H = S.hist, hm = Math.max(1, ...H);
    const Wd = 520, Ht = 170, mL = 30, mB = 28, bw = (Wd - mL - 10) / 13;
    let bars = "";
    for (let k = 0; k < 13; k++) {
      const hgt = (Ht - mB - 14) * H[k] / hm;
      const isQ = P.questN > 0 && k === Math.min(12, P.questN);
      bars += `<rect x="${(mL + k * bw + 3).toFixed(1)}" y="${(Ht - mB - hgt).toFixed(1)}" width="${(bw - 6).toFixed(1)}" height="${hgt.toFixed(1)}" rx="3" fill="${isQ ? "var(--orange)" : "var(--blue)"}" opacity="${isQ ? 1 : 0.65}"/>`;
      bars += `<text class="lbl-axis" x="${(mL + k * bw + bw / 2).toFixed(1)}" y="${Ht - mB + 14}" text-anchor="middle">${k === 12 ? "12+" : k}</text>`;
      if (H[k] > 0) bars += `<text class="lbl-axis" x="${(mL + k * bw + bw / 2).toFixed(1)}" y="${(Ht - mB - hgt - 3).toFixed(1)}" text-anchor="middle">${H[k]}</text>`;
    }
    const qline = P.questN > 0 ? `<line class="marker" x1="${(mL + Math.min(12, P.questN) * bw + bw / 2).toFixed(1)}" y1="6" x2="${(mL + Math.min(12, P.questN) * bw + bw / 2).toFixed(1)}" y2="${Ht - mB}"/>` : "";
    root.querySelector("#gi-hist").innerHTML = `<svg viewBox="0 0 ${Wd} ${Ht}" preserveAspectRatio="xMidYMid meet" role="img"><line class="axis" x1="${mL}" y1="${Ht - mB}" x2="${Wd - 6}" y2="${Ht - mB}"/>${qline}${bars}<text class="lbl-axis" x="${Wd / 2}" y="${Ht - 2}" text-anchor="middle">${T("18–21 点完成的单数（每人）", "tasks completed 18:00–21:00 per worker")}</text></svg>`;

    // 解读
    const lines = [];
    const rentShare = S.surgeCost > 0 ? T("溢价支出中有很大一部分付给了本来就会上线的人（信息租金）。", "A large share of the surge spend goes to people who would have worked anyway (information rent).") : "";
    if (S.peakCoverage < 0.7) lines.push(`<div class="bad">${T("晚高峰覆盖不足：需求最高的小时只有 ", "Evening peak under-covered: in the busiest hour only ")}${Math.round(S.peakCoverage * 100)}%${T(" 的订单能被接走。溢价、任务或更高的计件价——哪个买到边际工时最便宜？看“边际工时”三格。", " of demand can be served. Surge, quest or a higher piece rate — which buys a marginal hour cheapest? Check the three marginal-cost cells.")}</div>`);
    else lines.push(`<div class="ok">${T("晚高峰覆盖 ", "Peak coverage ")}${Math.round(S.peakCoverage * 100)}%${T("。激励支出 ", ". Incentive spend ")}${money(S.cost)}${T("（溢价 ", " (surge ")}${money(S.surgeCost)}${T("，奖金 ", ", bonuses ")}${money(S.questCost)}${T("）。", ").")} ${rentShare}</div>`);
    if (P.questN > 0) {
      const atN = S.hist[Math.min(12, P.questN)], nearN = (S.hist[P.questN - 1] || 0);
      if (atN > 1.5 * Math.max(1, nearN)) lines.push(`<div class="warn">${T("聚集：", "Bunching: ")}<b>${atN}</b>${T(" 人恰好停在 ", " workers stop at exactly ")}${P.questN}${T(" 单——奖金到手就下线。门槛买到了“整块时段”，也买到了门槛前的疲劳与冒险（阶段 10.1 的多任务问题）。", " tasks — offline the moment the bonus lands. The threshold bought whole blocks of time, and also fatigue and risk-taking just before it (the multitask problem of Stage 10.1).")}</div>`);
      if (P.targeters > 0) lines.push(`<div>${T("收入目标者把奖金当参照点：已有进度时，不完成 = 损失 × 2.25。这让任务对他们更“便宜”——也更像操纵。", "Income-targeters treat the bonus as a reference point: with progress made, not finishing = a loss × 2.25. That makes the quest cheaper for them — and closer to manipulation.")}</div>`);
    }
    if (P.personal && P.questN > 0) lines.push(`<div class="warn">${T("个性化任务：只给“差一点才出来”的人恰好够的奖金，租金归平台。成本下降，但同工不同酬——基尼系数 ", "Personalized quests: only the marginal workers get just-enough bonuses; the rent goes to the platform. Cost falls, but equal work is paid unequally — Gini ")}${S.gini.toFixed(2)}${T("。这就是阶段 19.5 的超助推在劳动市场上的样子。", ". This is Stage 19.5's hypernudge in a labor market.")}</div>`);
    if (P.multi) lines.push(`<div>${T("多归属：对手匹配你的基础价，低保留工资的骑手不再“便宜”——参与约束绷紧，同样的覆盖要多花钱；任务奖金（只算本平台的单）成了对抗多归属的工具。", "Multi-homing: the rival matches your base pay, so low-reservation workers are no longer cheap — the IR constraint binds and the same coverage costs more; quest bonuses (only your tasks count) become the anti-multi-homing tool.")}</div>`);
    if (N - S.active > 25) lines.push(`<div class="bad">${T("评分阈值停用了 ", "The rating threshold deactivated ")}${N - S.active}${T(" 人：供给变薄，而且如果评分带有顾客偏见（阶段 17.1），你刚把偏见变成了失业。", " workers: supply is thinner, and if ratings carry customer bias (Stage 17.1) you just turned bias into unemployment.")}</div>`);
    root.querySelector("#gi-log").innerHTML = lines.join("");
  }

  // ---------- 事件 ----------
  const bind = (id, key, show, parse = parseFloat) => {
    const inp = root.querySelector("#gi-" + id);
    inp.addEventListener("input", () => { P[key] = parse(inp.value); root.querySelector("#gi-" + id + "-v").textContent = show(P[key]); paint(); });
  };
  bind("spread", "spread", (v) => "±" + v);
  bind("targeters", "targeters", (v) => Math.round(v * 100) + "%");
  bind("peak", "peak", (v) => "+" + v);
  bind("base", "base", (v) => money(v));
  bind("surge", "surge", (v) => "×" + v.toFixed(2));
  bind("questN", "questN", (v) => (v == 0 ? T("关", "off") : v + T(" 单", " tasks")), (x) => parseInt(x, 10));
  bind("questB", "questB", (v) => money(v));
  bind("rating", "rating", (v) => v.toFixed(2));
  const seg = (id, key) => {
    const box = root.querySelector("#gi-" + id);
    box.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      box.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
      P[key] = b.dataset.v === "1";
      paint();
    }));
  };
  seg("multi", "multi");
  seg("personal", "personal");
  paint();
}
