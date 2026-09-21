// 交互演示：超助推实验室——① 个性化助推沙盘（2,000 名异质用户，统一 vs 个性化 × 用户福利 vs 平台收入，
// 带信任反馈的 12 个月模拟）② 去偏 vs 说服（证据约束 vs 参与度约束的信念更新，可加“用户自己的 AI”）
// ③ 审计日志（为当前配置生成审计记录并按五条标准打分）④ 个性化下的遮蔽（加拜克斯–莱布森两企业模型 + 消费者 AI 代理份额）。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "hn-";

  // ───────── 状态 ─────────
  const s1 = { betaMean: 0.7, lamMean: 2.25, socMean: 0.5, noise: 0.15, personalized: true, objective: "revenue", fee: 20 };
  const s2 = { mode: "engagement", ownAI: false, truth: 0.75 };
  const s3 = { disclosed: false, undo: false };
  const s4 = { alpha: 0.6, cap: 30, personalized: false, agent: 0.0, e: 5, F: 4 };
  let tab = "nudge";
  const stats = { welfare: "–", regret: "–", acc: "–", audit: "–", harm: "–" };

  // 固定种子随机数（结果可复现）
  function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const gauss = (r) => { let u = 0, v = 0; while (u === 0) u = r(); while (v === 0) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const pct = (x, d = 0) => (100 * x).toFixed(d) + "%";
  const money = (x) => { const a = Math.abs(x); const t = en ? (a >= 1000 ? (a / 1000).toFixed(0) + "k" : a.toFixed(0)) : (a >= 10000 ? (a / 10000).toFixed(1) + " 万" : a.toFixed(0)); return (x < 0 ? "−" : "") + t; };

  // ───────── 骨架 ─────────
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧭 超助推实验室：同一个模型，谁的目标函数？", "🧭 The hypernudge lab: same model — whose objective function?")}</div>
      <div class="demo-row" style="margin-bottom:10px">
        <div class="demo-seg" id="${P}tabs">
          <button data-tab="nudge" class="on">${T("① 个性化助推沙盘", "① Personalized nudge sandbox")}</button>
          <button data-tab="belief">${T("② 去偏 vs 说服", "② Debias vs persuade")}</button>
          <button data-tab="audit">${T("③ 审计日志", "③ Audit log")}</button>
          <button data-tab="shroud">${T("④ 个性化下的遮蔽", "④ Shrouding with personalization")}</button>
        </div>
      </div>
      <div id="${P}pane-nudge"></div>
      <div id="${P}pane-belief" style="display:none"></div>
      <div id="${P}pane-audit" style="display:none"></div>
      <div id="${P}pane-shroud" style="display:none"></div>
      <div class="stat-row" id="${P}stats">
        <div class="stat"><div class="k">${T("福利指数", "Welfare index")}</div><div class="v" id="${P}st-welfare">–</div></div>
        <div class="stat"><div class="k">${T("后悔率", "Regret rate")}</div><div class="v" id="${P}st-regret">–</div></div>
        <div class="stat"><div class="k">${T("信念准确度（第 10 轮）", "Belief accuracy (round 10)")}</div><div class="v acc" id="${P}st-acc">–</div></div>
        <div class="stat"><div class="k">${T("审计得分", "Audit score")}</div><div class="v" id="${P}st-audit">–</div></div>
        <div class="stat"><div class="k">${T("天真用户人均损失", "Naive-user harm per head")}</div><div class="v" id="${P}st-harm">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "第 ① 页：把目标切到<strong>平台收入</strong>并打开个性化——转化率跳升，后悔率一起爬，12 个月累计收入却因为信任反馈而下沉；再把目标切回<strong>用户目标</strong>：转化更低，LTV 更高。把估计噪声调高，看哪一种对误差更稳健。第 ② 页看参与度约束的 AI 怎么让“同意率”上升而准确度下降，再打开“用户自己的 AI”看准确度恢复。第 ④ 页把消费者 AI 代理份额拉高，看遮蔽什么时候不再划算——反助推本身也是一个市场。",
        "Tab ①: switch the objective to <strong>platform revenue</strong> and turn personalization on — conversion jumps, regret climbs with it, and 12-month cumulative revenue sags under the trust feedback; flip the objective back to the <strong>user's goal</strong>: lower conversion, higher LTV. Raise estimation noise and see which design is robust to error. Tab ② shows how an engagement-constrained AI raises the agreement rate while accuracy falls, then turn on “the user's own AI” and watch accuracy recover. On tab ④ push the consumer-agent share up and watch shrouding stop paying — the counter-nudge is a market too."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + P + id);
  const setStats = () => {
    $("st-welfare").textContent = stats.welfare; $("st-regret").textContent = stats.regret;
    $("st-acc").textContent = stats.acc; $("st-audit").textContent = stats.audit; $("st-harm").textContent = stats.harm;
    $("st-welfare").className = "v" + (typeof stats.welfareNum === "number" ? (stats.welfareNum >= 0 ? " pos" : " neg") : "");
    $("st-regret").className = "v" + (typeof stats.regretNum === "number" ? (stats.regretNum > 0.08 ? " neg" : " pos") : "");
  };

  root.querySelectorAll("#" + P + "tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.tab;
    root.querySelectorAll("#" + P + "tabs button").forEach((x) => x.classList.toggle("on", x === b));
    ["nudge", "belief", "audit", "shroud"].forEach((t) => { $("pane-" + t).style.display = t === tab ? "" : "none"; });
    if (tab === "audit") paintAudit();
  }));

  const slider = (id, label, min, max, step, val, fmt) => `
    <label class="demo-label">${label}${T("：", ": ")}<b id="${P}${id}-v">${fmt(val)}</b></label>
    <input class="demo-slider" type="range" min="${min}" max="${max}" step="${step}" value="${val}" id="${P}${id}" />`;
  const seg = (id, opts, cur) => `<div class="demo-seg" id="${P}${id}">${opts.map(([v, l]) => `<button data-v="${v}" class="${v === cur ? "on" : ""}">${l}</button>`).join("")}</div>`;
  const bindSlider = (id, fmt, fn) => { const el = $(id); el.addEventListener("input", () => { const v = +el.value; $(id + "-v").textContent = fmt(v); fn(v); }); };
  const bindSeg = (id, fn) => { root.querySelectorAll("#" + P + id + " button").forEach((b) => b.addEventListener("click", () => { root.querySelectorAll("#" + P + id + " button").forEach((x) => x.classList.toggle("on", x === b)); fn(b.dataset.v); })); };

  // ═════════════════ ① 个性化助推沙盘 ═════════════════
  $("pane-nudge").innerHTML = `
    <div class="demo-grid">
      <div class="demo-block">
        <label class="demo-label">${T("人群（2,000 名用户，参数各自抽样）", "Population (2,000 users, parameters drawn per user)")}</label>
        ${slider("beta", T("现时偏差 β 的均值（越低越冲动）", "Mean present bias β (lower = more impulsive)"), 0.4, 1, 0.01, s1.betaMean, (v) => v.toFixed(2))}
        ${slider("lam", T("损失厌恶 λ 的均值", "Mean loss aversion λ"), 1, 4, 0.05, s1.lamMean, (v) => v.toFixed(2))}
        ${slider("soc", T("社会证明敏感度均值", "Mean social-proof sensitivity"), 0, 1, 0.01, s1.socMean, (v) => v.toFixed(2))}
        ${slider("noise", T("平台的参数估计噪声 σ", "Platform's estimation noise σ"), 0, 0.5, 0.01, s1.noise, (v) => v.toFixed(2))}
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("助推引擎", "Nudge engine")}</label>
        <div class="demo-row" style="margin:6px 0">${seg("pers", [["0", T("统一助推（阶段 9.4）", "One-size nudge (Stage 9.4)")], ["1", T("按人个性化", "Personalized per user")]], s1.personalized ? "1" : "0")}</div>
        <div class="demo-row" style="margin:6px 0">${seg("obj", [["welfare", T("目标：用户自己的目标", "Objective: user's own goal")], ["revenue", T("目标：平台收入（付费动作）", "Objective: platform revenue (paid action)")]], s1.objective)}</div>
        <div class="demo-log" id="${P}log1"></div>
      </div>
    </div>
    <div class="demo-block">
      <label class="demo-label">${T("四种组合并排（当前配置高亮）", "The four combinations side by side (current one highlighted)")}</label>
      <div class="cmp" id="${P}cmp1"></div>
    </div>
    <div class="demo-block">
      <label class="demo-label">${T("12 个月累计收入（含信任反馈：后悔降低未来的转化与留存）", "Cumulative revenue over 12 months (with trust feedback: regret lowers future conversion and retention)")}</label>
      <div id="${P}chart1"></div>
    </div>`;

  // 生成人群
  function makePop() {
    const r = rng(20240917);
    const pop = [];
    for (let i = 0; i < 2000; i++) {
      const beta = clamp(s1.betaMean + 0.15 * gauss(r), 0.3, 1);
      const lam = clamp(s1.lamMean + 0.6 * gauss(r), 1, 5);
      const soc = clamp(s1.socMean + 0.25 * gauss(r), 0, 1);
      const v = gauss(r) * 0.8 + 0.2;             // 付费动作对该用户的真实净价值（>0 = 符合其目标；约 60% 为正）
      const zb = gauss(r), zl = gauss(r), zs = gauss(r), zv = gauss(r), u = r();
      pop.push({ beta, lam, soc, v, zb, zl, zs, zv, u });
    }
    return pop;
  }
  // 单期模拟：返回 转化率、后悔率、福利指数、人均收入
  function simulate(pop, personalized, objective) {
    const sig = s1.noise;
    let conv = 0, regret = 0, welfare = 0;
    for (const p of pop) {
      const bhat = clamp(p.beta + sig * p.zb, 0.2, 1.1), lhat = clamp(p.lam + sig * 3 * p.zl, 0.5, 6), shat = clamp(p.soc + sig * p.zs, 0, 1.2);
      const vhat = p.v + sig * 2 * p.zv;
      const susc = 0.5 * (1 - p.beta) + 0.25 * (p.lam - 1) / 3 + 0.25 * p.soc;    // 真实可乘之机
      let intensity = 0, targeted = true;
      if (!personalized) {
        intensity = objective === "revenue" ? 0.7 : 0.35;        // 统一强度；福利导向的统一助推较温和
      } else if (objective === "revenue") {
        const suscHat = 0.5 * (1 - bhat) + 0.25 * (lhat - 1) / 3 + 0.25 * shat;
        intensity = clamp(0.3 + 1.6 * suscHat, 0, 1.3);          // 把火力集中在估出来最好拿的人身上
      } else {
        targeted = vhat > 0;                                       // 只推给“估计符合其目标”的人
        intensity = targeted ? 0.45 : 0;
      }
      // 冷静时的基础倾向：对自己有益的动作本来就会做一部分；无益的几乎不会
      const base = p.v > 0 ? clamp(0.25 + 0.25 * p.v, 0, 0.6) : 0.04;
      const bump = susc * intensity * 0.6;                       // 助推额外带来的转化
      const pConv = clamp(base + bump, 0, 0.97);
      if (p.u < pConv) {
        conv++;
        if (p.v < 0 && p.u >= base) { regret++; welfare -= p.lam * Math.min(1, -p.v); }   // 助推促成、冷静时不会做：后悔，按损失厌恶加权
        else if (p.v > 0) welfare += Math.min(1, p.v);
      }
    }
    const N = pop.length;
    return { conv: conv / N, regret: conv ? regret / conv : 0, welfare: (100 * welfare) / N, revPerUser: (conv / N) * s1.fee };
  }
  // 12 个月：信任反馈
  function twelveMonths(res) {
    let users = 10000, trust = 1, cum = 0; const series = [0];
    for (let m = 1; m <= 12; m++) {
      const c = res.conv * trust;
      cum += users * c * s1.fee;
      series.push(cum);
      const churn = 0.02 + res.regret * c;
      users *= 1 - churn;
      trust *= 1 - 0.35 * res.regret;                             // 后悔通过口碑侵蚀未来转化
    }
    return { series, users, cum };
  }
  function paintNudge() {
    const pop = makePop();
    const combos = [
      { key: "0welfare", pers: false, obj: "welfare", name: T("统一 × 用户目标", "One-size × user goal") },
      { key: "0revenue", pers: false, obj: "revenue", name: T("统一 × 平台收入", "One-size × revenue") },
      { key: "1welfare", pers: true, obj: "welfare", name: T("个性化 × 用户目标", "Personalized × user goal") },
      { key: "1revenue", pers: true, obj: "revenue", name: T("个性化 × 平台收入", "Personalized × revenue") },
    ];
    const curKey = (s1.personalized ? "1" : "0") + s1.objective;
    const out = combos.map((c) => { const r = simulate(pop, c.pers, c.obj); const y = twelveMonths(r); return { ...c, r, y }; });
    $("cmp1").innerHTML = out.map((o) => `
      <div class="cmp-cell ${o.key === curKey ? "hl" : (o.obj === "revenue" ? "cold" : "")}">
        <h5>${o.name}</h5>
        <div>${T("首月转化率", "Month-1 conversion")}${T("：", ": ")}<b>${pct(o.r.conv, 1)}</b></div>
        <div>${T("福利指数", "Welfare index")}${T("：", ": ")}<b>${o.r.welfare.toFixed(1)}</b></div>
        <div>${T("后悔/投诉率", "Regret / complaint rate")}${T("：", ": ")}<b>${pct(o.r.regret, 1)}</b></div>
        <div>${T("12 个月流失", "12-month churn")}${T("：", ": ")}<b>${pct(1 - o.y.users / 10000, 0)}</b></div>
        <div>${T("12 个月累计收入", "12-month cumulative revenue")}${T("：", ": ")}<b>${money(o.y.cum)}</b></div>
      </div>`).join("");
    const cur = out.find((o) => o.key === curKey);
    const best = out.reduce((a, b) => (b.y.cum > a.y.cum ? b : a));
    const m1 = out.reduce((a, b) => (b.r.conv > a.r.conv ? b : a));
    $("log1").innerHTML = `
      <div>${T("当前配置：首月转化", "Current: month-1 conversion")} <b>${pct(cur.r.conv, 1)}</b>${T("，后悔率", ", regret")} <b>${pct(cur.r.regret, 1)}</b>${T("，福利指数", ", welfare index")} <b>${cur.r.welfare.toFixed(1)}</b>${T("。", ".")}</div>
      <div class="${m1.key === best.key ? "ok" : "warn"}">${T("首月转化最高的是", "Highest month-1 conversion:")} <b>${m1.name}</b>${T("；12 个月累计收入最高的是", "; highest 12-month cumulative revenue:")} <b>${best.name}</b>${m1.key === best.key ? T("——两者一致。", " — the same design.") : T("——仪表盘上的赢家不是 12 个月后的赢家。", " — the dashboard winner is not the 12-month winner.")}</div>
      <div class="${cur.r.regret > 0.08 ? "bad" : "ok"}">${cur.r.regret > 0.08
        ? T("后悔率超过 8%：每个后悔的用户都在降低未来的转化与留存（信任反馈），这是阶段 3.1 的重复博弈在惩罚一次性策略。", "Regret above 8%: every regretting user lowers future conversion and retention (trust feedback) — Stage 3.1's repeated game punishing a one-shot strategy.")
        : T("后悔率在 8% 以下：转化几乎都是用户冷静时会认可的，信任反馈接近零。", "Regret below 8%: nearly every conversion is one the user would endorse when calm; the trust feedback is close to zero.")}</div>
      <div>${T("估计噪声 σ = ", "Estimation noise σ = ")}<b>${s1.noise.toFixed(2)}</b>${T("：个性化 × 收入的“精准”会随噪声误伤冷静用户；个性化 × 用户目标在噪声下最多是少帮几个人。", ": personalized × revenue “precision” misfires on calm users as noise rises; personalized × user goal merely helps a few fewer people.")}</div>`;
    const at = (arr) => (x) => { const i = clamp(Math.round(x), 0, 12); return arr[i]; };
    const res = lineChart({
      fns: [
        { f: at(out[3].y.series), cls: "line3" }, { f: at(out[1].y.series), cls: "line2" },
        { f: at(out[2].y.series), cls: "line4" }, { f: at(out[0].y.series), cls: "line" },
      ], lo: 0, hi: 12, samples: 12, xlabel: T("月", "month"), forceZero: true, uid: P + "c1",
    });
    $("chart1").innerHTML = chartBlock(res, [["var(--red)", out[3].name], ["var(--blue)", out[1].name], ["var(--green)", out[2].name], ["var(--orange)", out[0].name]]);
    stats.welfare = cur.r.welfare.toFixed(1); stats.welfareNum = cur.r.welfare;
    stats.regret = pct(cur.r.regret, 1); stats.regretNum = cur.r.regret;
    lastNudge = cur;
    setStats();
    if (tab === "audit") paintAudit();
  }
  let lastNudge = null;
  bindSlider("beta", (v) => v.toFixed(2), (v) => { s1.betaMean = v; paintNudge(); });
  bindSlider("lam", (v) => v.toFixed(2), (v) => { s1.lamMean = v; paintNudge(); });
  bindSlider("soc", (v) => v.toFixed(2), (v) => { s1.socMean = v; paintNudge(); });
  bindSlider("noise", (v) => v.toFixed(2), (v) => { s1.noise = v; paintNudge(); });
  bindSeg("pers", (v) => { s1.personalized = v === "1"; paintNudge(); });
  bindSeg("obj", (v) => { s1.objective = v; paintNudge(); });

  // ═════════════════ ② 去偏 vs 说服 ═════════════════
  $("pane-belief").innerHTML = `
    <div class="demo-grid">
      <div class="demo-block">
        <label class="demo-label">${T("AI 的约束", "The AI's constraint")}</label>
        <div class="demo-row" style="margin:6px 0">${seg("mode", [["evidence", T("证据约束（论证必须为真）", "Evidence-constrained (arguments must be true)")], ["engagement", T("参与度约束（挑最容易被同意的）", "Engagement-constrained (pick what gets agreement)")]], s2.mode)}</div>
        <div class="demo-row" style="margin:6px 0">${seg("own", [["0", T("没有用户自己的 AI", "No user-side AI")], ["1", T("加上用户自己的 AI（反方论证者）", "Add the user's own AI (counter-arguer)")]], s2.ownAI ? "1" : "0")}</div>
        ${slider("truth", T("命题为真的真实概率 θ", "True probability θ of the proposition"), 0.05, 0.95, 0.01, s2.truth, (v) => v.toFixed(2))}
        <div class="demo-log" id="${P}log2"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("信念准确度 = 1 − 平均|信念 − θ|，300 名用户，10 轮对话", "Belief accuracy = 1 − mean |belief − θ|, 300 users, 10 rounds")}</label>
        <div id="${P}chart2"></div>
      </div>
    </div>`;
  function simBeliefs(mode, ownAI) {
    const r = rng(777);
    const users = [];
    for (let i = 0; i < 300; i++) users.push({ b: clamp(0.5 + 0.25 * gauss(r), 0.02, 0.98), conf: clamp(0.5 + 0.2 * gauss(r), 0.1, 0.95) });
    const acc = [], agree = [];
    const accuracy = () => 1 - users.reduce((a, u) => a + Math.abs(u.b - s2.truth), 0) / users.length;
    acc.push(accuracy());
    for (let round = 1; round <= 10; round++) {
      let agreed = 0;
      for (const u of users) {
        // 平台 AI 的论证方向
        let dir;
        if (mode === "evidence") dir = Math.sign(s2.truth - u.b);
        else dir = u.b >= 0.5 ? 1 : -1;                                  // 迎合现有倾向：同意率最高
        const congenial = (dir > 0) === (u.b >= 0.5);
        const pAccept = congenial ? 0.85 : 0.45;
        if (r() < pAccept) {
          agreed++;
          const step = 0.12 * (1 - u.conf);
          u.b = clamp(u.b + dir * step, 0.02, 0.98);
          u.conf = clamp(u.conf + (congenial ? 0.04 : -0.02), 0.1, 0.95);   // 被迎合会更自信
        }
        // 用户自己的 AI：只提供指向真相的证据论证
        if (ownAI) {
          const d2 = Math.sign(s2.truth - u.b);
          if (d2 !== 0 && r() < 0.6) { u.b = clamp(u.b + d2 * 0.08 * (1 - 0.5 * u.conf), 0.02, 0.98); u.conf = clamp(u.conf - 0.02, 0.1, 0.95); }
        }
      }
      acc.push(accuracy()); agree.push(agreed / users.length);
    }
    return { acc, agreeRate: agree.reduce((a, b) => a + b, 0) / agree.length, final: acc[10], polar: users.filter((u) => u.b < 0.15 || u.b > 0.85).length / users.length };
  }
  function paintBelief() {
    const ev = simBeliefs("evidence", false), eg = simBeliefs("engagement", false);
    const cur = simBeliefs(s2.mode, s2.ownAI);
    const at = (arr) => (x) => arr[clamp(Math.round(x), 0, 10)];
    const fns = [{ f: at(ev.acc), cls: "line4" }, { f: at(eg.acc), cls: "line3" }];
    const legend = [["var(--green)", T("证据约束", "Evidence-constrained")], ["var(--red)", T("参与度约束", "Engagement-constrained")]];
    if (s2.ownAI) { fns.push({ f: at(cur.acc), cls: "line2" }); legend.push(["var(--blue)", T("当前模式 + 用户自己的 AI", "Current mode + user's own AI")]); }
    const res = lineChart({ fns, lo: 0, hi: 10, samples: 10, xlabel: T("对话轮次", "dialogue round"), uid: P + "c2" });
    $("chart2").innerHTML = chartBlock(res, legend);
    $("log2").innerHTML = `
      <div>${T("当前模式：说服成功率（用户接受论证的比例）", "Current mode: persuasion success (share accepting the argument)")} <b>${pct(cur.agreeRate, 0)}</b>${T("，第 10 轮准确度", ", round-10 accuracy")} <b>${cur.final.toFixed(3)}</b>${T("，极化比例（信念 &lt; 0.15 或 &gt; 0.85）", ", polarized share (belief &lt; 0.15 or &gt; 0.85)")} <b>${pct(cur.polar, 0)}</b>${T("。", ".")}</div>
      <div class="${s2.mode === "engagement" ? "bad" : "ok"}">${s2.mode === "engagement"
        ? T("参与度约束的 AI 只说用户想听的：同意率更高（迎合的论证接受率 0.85 vs 0.45），准确度却下降、自信上升——这是阶段 17.3 的目标函数在信念上的版本。", "The engagement-constrained AI says what the user already leans toward: agreement is higher (congenial arguments accepted at 0.85 vs 0.45), yet accuracy falls and confidence rises — Stage 17.3's objective function applied to beliefs.")
        : T("证据约束的 AI 常常要说用户不想听的话（接受率只有 0.45），说服成功率更低，但信念稳步逼近 θ——科斯特洛等人 2024 的结构。", "The evidence-constrained AI often has to say what the user does not want to hear (accepted at only 0.45), so it persuades less often, but beliefs move steadily toward θ — the structure of Costello et al. 2024.")}</div>
      <div>${s2.ownAI
        ? T("用户自己的 AI 是一个“助力”：它只加证据论证，不改平台的行为，准确度仍然回升——反助推不需要监管者，只需要一个站在用户一边的模型。", "The user's own AI is a “boost”: it only adds evidence-based arguments and does not change the platform's behavior, yet accuracy recovers — the counter-nudge needs no regulator, only a model on the user's side.")
        : T("打开“用户自己的 AI”看准确度怎么恢复。", "Turn on “the user's own AI” to see accuracy recover.")}</div>`;
    stats.acc = cur.final.toFixed(3);
    setStats();
  }
  bindSeg("mode", (v) => { s2.mode = v; paintBelief(); });
  bindSeg("own", (v) => { s2.ownAI = v === "1"; paintBelief(); });
  bindSlider("truth", (v) => v.toFixed(2), (v) => { s2.truth = v; paintBelief(); });

  // ═════════════════ ③ 审计日志 ═════════════════
  $("pane-audit").innerHTML = `
    <div class="demo-grid">
      <div class="demo-block">
        <label class="demo-label">${T("当前助推配置（来自第 ① 页）的审计记录", "Audit record for the current nudge configuration (from tab ①)")}</label>
        <div class="demo-row" style="margin:6px 0">${seg("disc", [["0", T("机制不向用户披露", "Mechanism not disclosed")], ["1", T("向用户披露估计与目标", "Disclose estimate and objective")]], s3.disclosed ? "1" : "0")}</div>
        <div class="demo-row" style="margin:6px 0">${seg("undo", [["0", T("不可一键撤销", "No one-click undo")], ["1", T("可一键撤销 / 退出", "One-click undo / opt-out")]], s3.undo ? "1" : "0")}</div>
        <div class="demo-out" id="${P}record"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("五条标准打分", "Five-criterion rubric")}</label>
        <div id="${P}rubric"></div>
        <div class="demo-log" id="${P}log3"></div>
      </div>
    </div>`;
  function paintAudit() {
    if (!lastNudge) return;
    const r = lastNudge.r;
    const vars = s1.personalized ? T("β̂（现时偏差）、λ̂（损失厌恶）、社会证明敏感度" + (s1.objective === "welfare" ? "、用户陈述的目标与现金流" : "、最脆弱时段"), "β̂ (present bias), λ̂ (loss aversion), social-proof sensitivity" + (s1.objective === "welfare" ? ", user's stated goal and cash flow" : ", most vulnerable hour")) : T("无（人群级统一助推）", "none (population-level nudge)");
    $("record").innerHTML = `
      <div><b>${T("目标指标", "Target metric")}</b>${T("：", ": ")}${s1.objective === "welfare" ? T("用户陈述目标的达成", "progress on user's stated goal") : T("付费动作转化率", "paid-action conversion")}</div>
      <div><b>${T("个性化变量", "Personalization variables")}</b>${T("：", ": ")}${vars}</div>
      <div><b>${T("预期福利效应", "Expected welfare effect")}</b>${T("：", ": ")}${T("福利指数", "welfare index")} ${r.welfare.toFixed(1)}${T("，后悔率", ", regret")} ${pct(r.regret, 1)}</div>
      <div><b>${T("可逆性", "Reversibility")}</b>${T("：", ": ")}${s3.undo ? T("可一键撤销", "one-click undo") : T("不可撤销", "not reversible")}</div>
      <div><b>${T("披露", "Disclosure")}</b>${T("：", ": ")}${s3.disclosed ? T("向用户展示估计与目标", "estimate and objective shown to user") : T("对用户不可见", "invisible to user")}</div>`;
    const crit = [
      [T("认可测试：用户看到机制会认可吗", "Endorsement: would the user approve on seeing the mechanism?"), s1.objective === "welfare" && s3.disclosed],
      [T("福利测试：估计的参数替用户服务", "Welfare: the estimated parameter serves the user"), r.welfare > 0],
      [T("透明：机制与估计可见", "Transparency: mechanism and estimate visible"), s3.disclosed],
      [T("可逆：一键撤销 / 退出", "Reversibility: one-click undo / opt-out"), s3.undo],
      [T("尾部伤害：后悔率 &lt; 8%", "Tail harm: regret rate &lt; 8%"), r.regret < 0.08],
    ];
    const score = crit.filter((c) => c[1]).length;
    $("rubric").innerHTML = crit.map((c) => `<div style="display:flex;justify-content:space-between;gap:8px;margin:6px 0"><span>${c[0]}</span><span class="pill ${c[1] ? "ok" : "bad"}">${c[1] ? T("通过", "pass") : T("不通过", "fail")}</span></div>`).join("");
    $("log3").innerHTML = `<div class="${score >= 4 ? "ok" : score >= 2 ? "warn" : "bad"}">${T("审计得分", "Audit score")} <b>${score}/5</b>${T("。", ".")} ${score >= 4
      ? T("这是一个用户在冷静时会同意保留的助推——桑斯坦“权利法案”的个性化版本。", "A nudge the user would keep when calm — the personalized version of Sunstein's bill of rights.")
      : s1.objective === "revenue" && s1.personalized
        ? T("按人估计脆弱点、指向平台收入、且不可见：这就是杨 2017 定义的超助推。审计日志的作用不是禁止它，而是让设计者预期被看见。", "Per-person vulnerability estimates, aimed at platform revenue, invisible: this is Yeung's 2017 hypernudge. The audit log does not ban it; it makes the designer expect to be seen.")
        : T("把披露和撤销打开，再看分数——透明与可逆是最便宜的两分。", "Turn disclosure and undo on and re-score — transparency and reversibility are the two cheapest points.")}</div>`;
    stats.audit = score + "/5";
    setStats();
  }
  bindSeg("disc", (v) => { s3.disclosed = v === "1"; paintAudit(); });
  bindSeg("undo", (v) => { s3.undo = v === "1"; paintAudit(); });

  // ═════════════════ ④ 个性化下的遮蔽 ═════════════════
  $("pane-shroud").innerHTML = `
    <div class="demo-grid">
      <div class="demo-block">
        <label class="demo-label">${T("加拜克斯–莱布森两企业模型（风格化）", "Gabaix–Laibson two-firm model (stylized)")}</label>
        ${slider("alpha", T("天真用户比例 α", "Naive share α"), 0.05, 0.95, 0.01, s4.alpha, (v) => v.toFixed(2))}
        ${slider("cap", T("附加费上限 ā", "Add-on fee cap ā"), 5, 40, 1, s4.cap, (v) => v.toFixed(0))}
        ${slider("agent", T("使用消费者 AI 代理的份额 s（把天真者变成老练者）", "Consumer-AI-agent share s (turns naives into sophisticates)"), 0, 1, 0.01, s4.agent, (v) => pct(v, 0))}
        <div class="demo-row" style="margin:6px 0">${seg("pers4", [["0", T("统一价目表", "One price sheet for all")], ["1", T("按人识别天真者", "Identify naives individually")]], s4.personalized ? "1" : "0")}</div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("均衡结果（老练者规避成本 e = 5，遮蔽的固定成本 F = 4）", "Equilibrium outcomes (sophisticate avoidance cost e = 5, fixed cost of shrouding F = 4)")}</label>
        <div id="${P}bars4"></div>
        <div class="demo-log" id="${P}log4"></div>
      </div>
    </div>`;
  function paintShroud() {
    const aEff = s4.alpha * (1 - s4.agent);              // 有效天真比例
    const cap = s4.cap, e = s4.e, F = s4.F;
    let shroud, harm, sophGain, profit, unshroudSurvives, why;
    if (!s4.personalized) {
      // 统一价目表：竞争把基础价压到 c − α·ā；老练者拿补贴 α·ā、付规避成本 e
      const subsidy = aEff * cap;
      shroud = subsidy > e && aEff * cap > F;               // 被教育者宁愿留在遮蔽者处吃补贴 → 揭露不划算
      if (shroud) { harm = cap - subsidy; sophGain = subsidy - e; profit = 0; unshroudSurvives = false; why = T("揭露者教育出的老练者会跑去对手那里买亏本的基础品再避开附加费（补贴 α·ā = " + subsidy.toFixed(1) + " > 规避成本 e = " + e + "），所以没人揭露。", "Sophisticates created by an unshrouder go buy the rival's loss-leader base product and dodge the add-on (subsidy α·ā = " + subsidy.toFixed(1) + " > avoidance cost e = " + e + "), so nobody unshrouds."); }
      else { harm = 0; sophGain = 0; profit = 0; unshroudSurvives = true; why = T("有效天真比例太低：补贴 α·ā = " + subsidy.toFixed(1) + " 已不足以让被教育者留下，揭露附加费的竞争者能抢走用户，市场转向透明定价。", "Effective naive share too low: the subsidy α·ā = " + subsidy.toFixed(1) + " no longer keeps educated consumers loyal, so an unshrouding rival wins them and the market turns transparent."); }
    } else {
      // 按人识别：只对天真者遮蔽，对老练者按成本透明；交叉补贴消失
      profit = aEff * cap - F;
      shroud = profit > 0;
      if (shroud) { harm = cap; sophGain = 0; unshroudSurvives = false; why = T("公司逐个识别天真者：对老练者按成本、对天真者收全部 ā。交叉补贴消失，天真者失去保护伞；揭露者教育的人只会被切换到透明价，揭露者一无所得。", "The firm identifies naives one by one: cost pricing for sophisticates, the full ā for naives. The cross-subsidy vanishes and naives lose their umbrella; anyone an unshrouder educates is simply switched to transparent pricing, so the unshrouder gains nothing."); }
      else { harm = 0; sophGain = 0; unshroudSurvives = true; why = T("消费者 AI 代理把天真者转成老练者，剩下的天真租金 α(1−s)·ā = " + (aEff * cap).toFixed(1) + " 已付不起遮蔽的固定成本 F = " + F + "，遮蔽停止。", "Consumer AI agents convert naives into sophisticates; the remaining naive rent α(1−s)·ā = " + (aEff * cap).toFixed(1) + " no longer covers the fixed cost of shrouding F = " + F + ", and shrouding stops."); }
    }
    const bar = (lab, v, max, color) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${clamp(100 * v / max, 0, 100).toFixed(1)}%;background:${color}"></div></div><span class="val">${v.toFixed(1)}</span></div>`;
    $("bars4").innerHTML =
      bar(T("有效天真比例", "Effective naive share"), aEff * 100, 100, "var(--orange)") +
      bar(T("天真者人均损失", "Naive harm per head"), harm, 40, "var(--red)") +
      bar(T("老练者人均净得", "Sophisticate net gain"), Math.max(0, sophGain), 40, "var(--blue)") +
      bar(T("遮蔽者利润/人", "Shrouder profit per head"), Math.max(0, profit), 40, "var(--green)") +
      `<div style="margin-top:8px">${T("遮蔽在均衡中存活", "Shrouding survives in equilibrium")}${T("：", ": ")}<span class="pill ${shroud ? "bad" : "ok"}">${shroud ? T("是", "yes") : T("否", "no")}</span>　${T("揭露型竞争者能存活", "Unshrouding competitor survives")}${T("：", ": ")}<span class="pill ${unshroudSurvives ? "ok" : "bad"}">${unshroudSurvives ? T("是", "yes") : T("否", "no")}</span></div>`;
    $("log4").innerHTML = `<div>${why}</div><div class="${shroud ? "warn" : "ok"}">${shroud
      ? T("唯一管用的杠杆是压低有效天真比例 α(1−s)：拉高消费者 AI 代理份额 s，看遮蔽何时不再划算。", "The only lever that works is pushing the effective naive share α(1−s) down: raise the consumer-agent share s and watch shrouding stop paying.")
      : T("反助推是一个市场：用户的 AI 让平台面对的不再是天真者，遮蔽的租金消失——阶段 19.6 的信息不对称塌缩。", "The counter-nudge is a market: with the user's AI in the loop the platform no longer faces naives and the shrouding rent disappears — Stage 19.6's collapse of information asymmetry.")}</div>`;
    stats.harm = harm.toFixed(1);
    setStats();
  }
  bindSlider("alpha", (v) => v.toFixed(2), (v) => { s4.alpha = v; paintShroud(); });
  bindSlider("cap", (v) => v.toFixed(0), (v) => { s4.cap = v; paintShroud(); });
  bindSlider("agent", (v) => pct(v, 0), (v) => { s4.agent = v; paintShroud(); });
  bindSeg("pers4", (v) => { s4.personalized = v === "1"; paintShroud(); });

  // 初始绘制
  paintNudge();
  paintBelief();
  paintShroud();
  paintAudit();
}
