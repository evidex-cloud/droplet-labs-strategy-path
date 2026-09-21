// 交互演示：LLM 时代的拍卖实验室——四个标签页：
// ① 推理队列当 EIP-1559（基准价随利用率调整 + 小费）vs 一价优先级拍卖；
// ② token 拍卖玩具版（Duetting 等 2023 的简化聚合 + 迈尔森付费 + IC 检验 + 信任惩罚）；
// ③ API 三层定价阶梯（激励相容价格 + 开源边缘的外部选择）；
// ④ 学习型自动出价器（Q 学习 / Hedge）在一价 vs 二价拍卖里学出价比例 + 合谋偏离审计。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const f2 = (x) => (isFinite(x) ? x.toFixed(2) : "–");
  const pct = (x) => (isFinite(x) ? (x * 100).toFixed(0) + "%" : "–");

  // ---------- 种子随机数 ----------
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const arrF = (arr) => (x) => arr[Math.min(arr.length - 1, Math.max(0, Math.round(x)))];

  // ---------- 状态 ----------
  const Q = { vmean: 2, jobs: 25, target: 0.8, rate: 0.125, seed: 7 };
  const K = {
    names: [T("轻便", "light"), T("续航", "battery"), T("价格", "price"), T("屏幕", "screen"), T("性能", "speed"), T("售后", "support")],
    rel: [1, 1, 0.5, 0.6, 0.8, 0.3],
    pref: [[1, 0, 0, 0.2, 0, 0], [0, 1, 0, 0, 0.3, 0], [0, 0, 0.2, 0, 0, 1]],
    bids: [2, 1, 1], vtrue: 2, tau: 0.4,
  };
  const L = { c: [0.2, 1, 5], q: [1, 2, 3.5], th: [1, 3, 8], m: [0.5, 0.35, 0.15], qf: 0, cf: 1.5 };
  const A = { n: 2, alpha: 0.02, fmt: "fpa", learner: "q", rounds: 5000, seed: 3 };

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧪 LLM 拍卖实验室：算力队列、token 拍卖、API 阶梯与算法出价者", "🧪 The LLM auction lab: compute queues, token auctions, API ladders and algorithmic bidders")}</div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("队列：一价拍卖比 EIP-1559 多付", "Queue: first-price overpays vs EIP-1559 by")}</div><div class="v acc" id="lal-s-over">–</div></div>
        <div class="stat"><div class="k">${T("token 拍卖：广告主 IC 检验", "Token auction: advertiser IC check")}</div><div class="v" id="lal-s-ic">–</div></div>
        <div class="stat"><div class="k">${T("API 阶梯：综合毛利率", "API ladder: blended margin")}</div><div class="v" id="lal-s-margin">–</div></div>
        <div class="stat"><div class="k">${T("自动出价器：收入 / 诚实基准", "Autobidders: revenue vs truthful benchmark")}</div><div class="v" id="lal-s-rev">–</div></div>
      </div>
      <div class="demo-block">
        <div class="demo-seg" id="lal-tabs">
          <button data-tab="q" class="on">${T("① 队列 = EIP-1559", "① Queue as EIP-1559")}</button>
          <button data-tab="k">${T("② token 拍卖", "② Token auction")}</button>
          <button data-tab="l">${T("③ API 定价阶梯", "③ API pricing ladder")}</button>
          <button data-tab="a">${T("④ 算法出价者", "④ Autobidders")}</button>
        </div>
      </div>
      <div id="lal-tab-q"></div>
      <div id="lal-tab-k" style="display:none"></div>
      <div id="lal-tab-l" style="display:none"></div>
      <div id="lal-tab-a" style="display:none"></div>
      <p class="demo-tip">${T(
        "先在 ① 把<strong>每期到达的任务数</strong>拉高（或把目标利用率调低），看基准价自己爬上去——没有任何竞价战，这就是以太坊为什么切换、你的推理队列为什么也该切换；再到 ② 把某个广告主的出价推过它的真实价值，看它的效用掉下来：迈尔森的付费公式在句子上和在频谱上一样管用。最后到 ④ 让 Q 学习出价者在一价拍卖里跑几千轮，做一次偏离审计。",
        "Start in ①: raise the <strong>jobs arriving per period</strong> (or lower the target utilization) and watch the base price climb on its own — no bidding war, which is why Ethereum switched and why your inference queue should too. Then in ② push one advertiser's bid past its true value and watch its utility fall: Myerson's payments work on sentences as well as on spectrum. Finally in ④ let Q-learning bidders run a few thousand first-price rounds and run the deviation audit."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);
  const setStat = (id, v, cls) => { const el = $(id); el.textContent = v; el.className = "v" + (cls ? " " + cls : ""); };

  // 标签切换
  root.querySelectorAll("#lal-tabs button").forEach((b) => b.addEventListener("click", () => {
    root.querySelectorAll("#lal-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    ["q", "k", "l", "a"].forEach((k) => { $("lal-tab-" + k).style.display = k === b.dataset.tab ? "" : "none"; });
  }));

  // =====================================================================
  // ① 队列：EIP-1559 vs 一价优先级拍卖
  // =====================================================================
  function simQueue() {
    const C = 100, P = 100, rnd = rng(Q.seed);
    // 生成 100 期相同的任务流
    const periods = [];
    for (let t = 0; t < P; t++) {
      const n = Math.round(Q.jobs * (0.7 + 0.6 * rnd()));
      const jobs = [];
      for (let i = 0; i < n; i++) {
        const z = Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(2 * Math.PI * rnd());
        jobs.push({ v: Math.max(0.05, Q.vmean * Math.exp(0.5 * z)), s: 1 + Math.floor(rnd() * 8), u: rnd() });
      }
      periods.push(jobs);
    }
    const clearing = (jobs) => { // 统一出清价：按价值排序填满容量后的边际价值
      const srt = [...jobs].sort((a, b) => b.v - a.v); let used = 0, eff = 0;
      for (const j of srt) { if (used + j.s <= C) { used += j.s; eff += j.v * j.s; } else return { p: j.v, eff: eff + j.v * (C - used) }; }
      return { p: 0, eff };
    };
    // EIP-1559
    let b = 1.0, congPrev = 0;
    const E = { base: [], util: [], paid: [], over: 0, pay: 0, welf: 0, effw: 0 };
    // 一价优先级拍卖
    let phat = 1.0;
    const F = { util: [], paid: [], over: 0, pay: 0, welf: 0 };
    for (let t = 0; t < P; t++) {
      const jobs = periods[t], cl = clearing(jobs); E.effw += cl.eff;
      // --- EIP ---
      const elig = jobs.filter((j) => j.v >= b);
      const eligDemand = elig.reduce((a, j) => a + j.s, 0);
      const theta = Math.min(1, congPrev) * 0.5;
      elig.forEach((j) => { j.tip = theta * (j.v - b) * (0.5 + j.u); });
      elig.sort((a, x) => x.tip - a.tip);
      let used = 0, pay = 0, welf = 0, over = 0;
      for (const j of elig) { if (used + j.s <= C) { used += j.s; const pu = b + j.tip; pay += pu * j.s; welf += j.v * j.s; over += j.tip * j.s; } }
      E.base.push(b); E.util.push(used / C); E.paid.push(used ? pay / used : b); E.pay += pay; E.welf += welf; E.over += over;
      congPrev = Math.max(0, (eligDemand - C) / C);
      const chg = Math.max(-Q.rate, Math.min(Q.rate, Q.rate * (used / C - Q.target) / Q.target));
      b = Math.max(0.05, b * (1 + chg));
      // --- 一价：按“最近出清出价”加安全边际出价 ---
      jobs.forEach((j) => { j.bid = Math.min(j.v, phat * (1 + 0.3 * j.u)); });
      const srt = [...jobs].sort((a, x) => x.bid - a.bid);
      let usedF = 0, payF = 0, welfF = 0, overF = 0, lowestWin = 0;
      const winsF = [];
      for (const j of srt) { if (usedF + j.s <= C) { usedF += j.s; payF += j.bid * j.s; welfF += j.v * j.s; winsF.push(j); lowestWin = j.bid; } }
      for (const j of winsF) overF += (j.bid - lowestWin) * j.s;
      const fullF = usedF >= C * 0.9;
      phat = 0.6 * phat + 0.4 * (fullF ? lowestWin * 1.05 : lowestWin * 0.8);
      F.util.push(usedF / C); F.paid.push(usedF ? payF / usedF : 0); F.pay += payF; F.welf += welfF; F.over += overF;
    }
    const cv = (arr) => { const m = arr.reduce((a, x) => a + x, 0) / arr.length; const s = Math.sqrt(arr.reduce((a, x) => a + (x - m) ** 2, 0) / arr.length); return m ? s / m : 0; };
    const mean = (arr) => arr.reduce((a, x) => a + x, 0) / arr.length;
    return { E, F, cvE: cv(E.paid), cvF: cv(F.paid), uE: mean(E.util), uF: mean(F.util), pE: mean(E.paid), pF: mean(F.paid) };
  }

  $("lal-tab-q").innerHTML = `
    <div class="demo-grid">
      <div class="demo-block">
        <label class="demo-label">${T("任务价值分布的均值（每 GPU 小时）=", "Mean job value (per GPU-hour) =")} <b id="lal-q-vmean">${Q.vmean}</b></label>
        <input class="demo-slider" type="range" min="0.5" max="5" step="0.1" value="${Q.vmean}" id="lal-q-vmean-in" />
        <label class="demo-label">${T("每期到达任务数（均值；容量 100 单位，任务大小 1–8）=", "Jobs arriving per period (mean; capacity 100 units, sizes 1–8) =")} <b id="lal-q-jobs">${Q.jobs}</b></label>
        <input class="demo-slider" type="range" min="8" max="45" step="1" value="${Q.jobs}" id="lal-q-jobs-in" />
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("目标利用率 =", "Target utilization =")} <b id="lal-q-target">${pct(Q.target)}</b></label>
        <input class="demo-slider" type="range" min="0.3" max="0.98" step="0.01" value="${Q.target}" id="lal-q-target-in" />
        <label class="demo-label">${T("基准价每期最大调幅 =", "Max base-price change per period =")} <b id="lal-q-rate">${pct(Q.rate)}</b></label>
        <input class="demo-slider" type="range" min="0.02" max="0.3" step="0.005" value="${Q.rate}" id="lal-q-rate-in" />
        <div class="demo-btns"><button class="demo-btn" id="lal-q-reseed">${T("换一条任务流", "New job stream")}</button></div>
      </div>
    </div>
    <div class="demo-grid">
      <div class="demo-block"><label class="demo-label">${T("价格（100 期）", "Prices over 100 periods")}</label><div id="lal-q-chart1"></div></div>
      <div class="demo-block"><label class="demo-label">${T("利用率（100 期）", "Utilization over 100 periods")}</label><div id="lal-q-chart2"></div></div>
    </div>
    <div class="cmp" id="lal-q-cmp"></div>`;

  function paintQueue() {
    const r = simQueue();
    $("lal-q-chart1").innerHTML = chartBlock(lineChart({ fns: [{ f: arrF(r.E.base), cls: "line" }, { f: arrF(r.E.paid), cls: "line4" }, { f: arrF(r.F.paid), cls: "line2" }], lo: 0, hi: 99, samples: 99, xlabel: T("期", "period"), forceZero: true, uid: "lalq1" }),
      [["var(--orange)", T("EIP 基准价", "EIP base price")], ["var(--green)", T("EIP 实付均价（含小费）", "EIP avg paid (incl. tips)")], ["var(--blue)", T("一价拍卖实付均价", "First-price avg paid")]]);
    $("lal-q-chart2").innerHTML = chartBlock(lineChart({ fns: [{ f: arrF(r.E.util), cls: "line" }, { f: arrF(r.F.util), cls: "line2" }, { f: () => Q.target, cls: "line3" }], lo: 0, hi: 99, samples: 99, xlabel: T("期", "period"), forceZero: true, uid: "lalq2" }),
      [["var(--orange)", T("EIP 利用率", "EIP utilization")], ["var(--blue)", T("一价拍卖利用率", "First-price utilization")], ["var(--red)", T("目标", "target")]]);
    const overE = r.E.pay ? r.E.over / r.E.pay : 0, overF = r.F.pay ? r.F.over / r.F.pay : 0;
    const cell = (title, hl, rows) => `<div class="cmp-cell ${hl}"><h5>${title}</h5>${rows.map(([k, v]) => `<div>${k}${T("：", ": ")}<b>${v}</b></div>`).join("")}</div>`;
    $("lal-q-cmp").innerHTML =
      cell(T("EIP-1559 型队列", "EIP-1559-style queue"), "hl", [
        [T("实付均价 / 单位", "Avg price paid per unit"), f2(r.pE)],
        [T("高于当期统一价的溢价（占付款）", "Overpayment above the period's uniform price (share of payments)"), pct(overE)],
        [T("费用波动（变异系数）", "Fee volatility (coeff. of variation)"), f2(r.cvE)],
        [T("平均利用率", "Average utilization"), pct(r.uE)],
        [T("福利（占最优）", "Welfare (share of efficient)"), pct(r.E.welf / r.E.effw)],
      ]) +
      cell(T("纯一价优先级拍卖", "Pure first-price priority auction"), "cold", [
        [T("实付均价 / 单位", "Avg price paid per unit"), f2(r.pF)],
        [T("高于当期统一价的溢价（占付款）", "Overpayment above the period's uniform price (share of payments)"), pct(overF)],
        [T("费用波动（变异系数）", "Fee volatility (coeff. of variation)"), f2(r.cvF)],
        [T("平均利用率", "Average utilization"), pct(r.uF)],
        [T("福利（占最优）", "Welfare (share of efficient)"), pct(r.F.welf / r.E.effw)],
      ]);
    const diff = overF - overE;
    setStat("lal-s-over", (diff >= 0 ? "+" : "") + (diff * 100).toFixed(0) + T(" 个百分点", " pts"), diff > 0 ? "acc" : "neg");
  }
  [["vmean", "lal-q-vmean", (v) => v], ["jobs", "lal-q-jobs", (v) => v], ["target", "lal-q-target", pct], ["rate", "lal-q-rate", pct]].forEach(([k, id, fmt]) => {
    $(id + "-in").addEventListener("input", (e) => { Q[k] = +e.target.value; $(id).textContent = fmt(Q[k]); paintQueue(); });
  });
  $("lal-q-reseed").addEventListener("click", () => { Q.seed = (Q.seed * 31 + 7) % 10007; paintQueue(); });

  // =====================================================================
  // ② token 拍卖（玩具版）
  // =====================================================================
  const N = 6;
  function tokenAlloc(bids) {
    const w = K.rel.map((r, j) => r * (1 + bids.reduce((a, b, i) => a + b * K.pref[i][j], 0)));
    const W = w.reduce((a, x) => a + x, 0) || 1e-9;
    const share = w.map((x) => x / W);
    const x = bids.map((b, i) => share.reduce((a, s, j) => a + s * (b * K.pref[i][j]) / (1 + bids.reduce((c, bk, k) => c + bk * K.pref[k][j], 0)), 0));
    return { share, x };
  }
  function xOf(i, t, bids) { const bb = [...bids]; bb[i] = t; return tokenAlloc(bb).x[i]; }
  function payment(i, bids) { // 迈尔森：b·x(b) − ∫₀ᵇ x(t)dt（辛普森积分）
    const b = bids[i]; if (b <= 0) return 0;
    const n = 200, h = b / n; let s = xOf(i, 0, bids) + xOf(i, b, bids);
    for (let k = 1; k < n; k++) s += (k % 2 ? 4 : 2) * xOf(i, k * h, bids);
    return b * xOf(i, b, bids) - s * h / 3;
  }

  $("lal-tab-k").innerHTML = `
    <div class="demo-grid">
      <div class="demo-block">
        <label class="demo-label">${T("偏好矩阵（行 = 广告主，列 = 短语，0–1 可编辑）与用户相关性 r", "Preference matrix (rows = advertisers, columns = phrases, 0–1, editable) and user relevance r")}</label>
        <div id="lal-k-matrix"></div>
      </div>
      <div class="demo-block">
        ${[0, 1, 2].map((i) => `<label class="demo-label">${T("广告主", "Advertiser")} ${"ABC"[i]} ${T("出价 =", "bid =")} <b id="lal-k-b${i}">${f2(K.bids[i])}</b></label><input class="demo-slider" type="range" min="0" max="5" step="0.05" value="${K.bids[i]}" id="lal-k-b${i}-in" />`).join("")}
        <label class="demo-label">${T("广告主 A 的真实价值（每单位影响份额）=", "Advertiser A's true value (per unit of influence) =")} <b id="lal-k-v">${f2(K.vtrue)}</b></label>
        <input class="demo-slider" type="range" min="0.2" max="5" step="0.05" value="${K.vtrue}" id="lal-k-v-in" />
        <label class="demo-label">${T("信任阈值：广告总影响份额超过它就开始掉留存 =", "Trust threshold: retention falls once total ad influence exceeds =")} <b id="lal-k-tau">${pct(K.tau)}</b></label>
        <input class="demo-slider" type="range" min="0.1" max="0.9" step="0.01" value="${K.tau}" id="lal-k-tau-in" />
      </div>
    </div>
    <div class="demo-grid">
      <div class="demo-block"><label class="demo-label">${T("“生成句子”的短语混合（分配）", "Phrase mix of the “generated” answer (the allocation)")}</label><div id="lal-k-bars"></div></div>
      <div class="demo-block"><label class="demo-label">${T("广告主 A 的效用随其出价变化（竖线 = 真实价值）", "Advertiser A's utility as its bid varies (marker = true value)")}</label><div id="lal-k-chart"></div></div>
    </div>
    <div class="demo-block"><div class="demo-log" id="lal-k-log"></div></div>`;

  function paintMatrix() {
    const inp = (v, d) => `<input class="pm-in" ${d} value="${v}" />`;
    $("lal-k-matrix").innerHTML = `<table class="pm"><tr><th></th>${K.names.map((n) => `<th>${n}</th>`).join("")}</tr>
      ${[0, 1, 2].map((i) => `<tr><th>${"ABC"[i]}</th>${K.pref[i].map((v, j) => `<td>${inp(v, `data-i="${i}" data-j="${j}"`)}</td>`).join("")}</tr>`).join("")}
      <tr><th>r</th>${K.rel.map((v, j) => `<td class="hl">${inp(v, `data-r="${j}"`)}</td>`).join("")}</tr></table>`;
    root.querySelectorAll("#lal-k-matrix input").forEach((el) => el.addEventListener("change", () => {
      const v = Math.max(0, Math.min(1, parseFloat(el.value))); if (!isFinite(v)) { paintMatrix(); return; }
      el.value = v;
      if (el.dataset.r != null) K.rel[+el.dataset.r] = v; else K.pref[+el.dataset.i][+el.dataset.j] = v;
      paintToken();
    }));
  }

  function paintToken() {
    const { share, x } = tokenAlloc(K.bids);
    const pays = [0, 1, 2].map((i) => payment(i, K.bids));
    const colors = ["var(--orange)", "var(--blue)", "var(--green)"];
    $("lal-k-bars").innerHTML = share.map((s, j) => {
      // 该短语里广告影响最大的广告主决定颜色
      const inf = [0, 1, 2].map((i) => K.bids[i] * K.pref[i][j]); const top = inf.indexOf(Math.max(...inf));
      const c = Math.max(...inf) > 0 ? colors[top] : "var(--muted)";
      return `<div class="bar2"><span class="lab">${K.names[j]}</span><div class="track"><div class="fill" style="width:${(s * 100).toFixed(1)}%;background:${c}"></div></div><span class="val">${pct(s)}</span></div>`;
    }).join("") + `<div class="demo-meta">${T("颜色 = 该短语里影响最大的广告主（青 A / 蓝 B / 绿 C；灰 = 纯有机）", "Color = advertiser with most influence on that phrase (teal A / blue B / green C; grey = organic only)")}</div>`;
    // A 的效用曲线
    const uA = (t) => { const bb = [...K.bids]; bb[0] = t; return K.vtrue * xOf(0, t, bb) - payment(0, bb); };
    let best = 0, bestU = -1e9, mono = true, prev = -1;
    for (let k = 0; k <= 100; k++) { const t = k * 0.05, u = uA(t), xx = xOf(0, t, K.bids); if (u > bestU) { bestU = u; best = t; } if (xx < prev - 1e-9) mono = false; prev = xx; }
    const ic = Math.abs(best - K.vtrue) <= 0.06;
    $("lal-k-chart").innerHTML = chartBlock(lineChart({ fns: [{ f: uA, cls: "line" }], lo: 0, hi: 5, samples: 100, xlabel: T("A 的出价", "A's bid"), markerX: K.vtrue, markerLabel: T("真实价值", "true value"), forceZero: true, uid: "lalk" }), [["var(--orange)", T("A 的效用 = v·x(b) − 付费", "A's utility = v·x(b) − payment")]]);
    const adShare = x.reduce((a, v) => a + v, 0);
    const retention = Math.max(0, 1 - 0.5 * Math.max(0, adShare - K.tau));
    const rev = pays.reduce((a, v) => a + v, 0);
    const lr = rev * retention / (1 - 0.9 * retention);
    const lines = [];
    lines.push(`<div>${T("影响份额 x", "Influence shares x")}${T("：", ": ")}A <b>${f2(x[0])}</b> · B <b>${f2(x[1])}</b> · C <b>${f2(x[2])}</b>${T("；迈尔森付费", "; Myerson payments")}${T("：", ": ")}A <b>${f2(pays[0])}</b> · B <b>${f2(pays[1])}</b> · C <b>${f2(pays[2])}</b></div>`);
    lines.push(`<div>${T("A 的效用峰值在出价", "A's utility peaks at bid")} <b>${f2(best)}</b>${T("，真实价值", ", true value")} <b>${f2(K.vtrue)}</b>${T("；当前出价下效用", "; utility at current bid")} <b>${f2(uA(K.bids[0]))}</b>${T("，峰值效用", ", peak utility")} <b>${f2(bestU)}</b></div>`);
    lines.push(`<div class="${ic ? "ok" : "bad"}">${ic ? T("激励相容 ✓：如实出价（= 真实价值）是最优的——分配对出价单调，迈尔森付费成立。", "Incentive compatible ✓: bidding your true value is optimal — the allocation is monotone in the bid and Myerson's payment does its job.") : T("峰值偏离真实价值——检查单调性：", "Peak differs from the true value — check monotonicity: ") + (mono ? T("单调成立，偏差来自数值网格。", "monotone; the gap is grid resolution.") : T("影响份额对出价不单调，迈尔森公式不再保证 IC。", "influence is not monotone in the bid, so Myerson no longer guarantees IC."))}</div>`);
    lines.push(`<div class="${adShare > K.tau ? "warn" : ""}">${T("广告总影响份额", "Total ad influence")} <b>${pct(adShare)}</b>${adShare > K.tau ? T("，超过信任阈值：留存 ×", ", above the trust threshold: retention ×") : T("，未超过信任阈值：留存 ×", ", below the trust threshold: retention ×")} <b>${f2(retention)}</b>${T("；本期收入", "; revenue this period")} <b>${f2(rev)}</b>${T("，长期收入指数（重复博弈，δ = 0.9）", ", long-run revenue index (repeated game, δ = 0.9)")} <b>${f2(lr)}</b></div>`);
    $("lal-k-log").innerHTML = lines.join("");
    setStat("lal-s-ic", ic ? T("通过 ✓", "passes ✓") : T("失败 ✗", "fails ✗"), ic ? "pos" : "neg");
  }
  [0, 1, 2].forEach((i) => $(`lal-k-b${i}-in`).addEventListener("input", (e) => { K.bids[i] = +e.target.value; $(`lal-k-b${i}`).textContent = f2(K.bids[i]); paintToken(); }));
  $("lal-k-v-in").addEventListener("input", (e) => { K.vtrue = +e.target.value; $("lal-k-v").textContent = f2(K.vtrue); paintToken(); });
  $("lal-k-tau-in").addEventListener("input", (e) => { K.tau = +e.target.value; $("lal-k-tau").textContent = pct(K.tau); paintToken(); });

  // =====================================================================
  // ③ API 定价阶梯
  // =====================================================================
  $("lal-tab-l").innerHTML = `
    <div class="demo-grid">
      <div class="demo-block">
        <label class="demo-label">${T("三档模型：成本 / 质量（美元每百万 token / 质量单位，可编辑）", "Three tiers: cost / quality (dollars per million tokens / quality units, editable)")}</label>
        <div id="lal-l-tiers"></div>
        <label class="demo-label">${T("开源边缘模型的质量（0 = 没有边缘）=", "Open-weight fringe quality (0 = no fringe) =")} <b id="lal-l-qf">${f2(L.qf)}</b></label>
        <input class="demo-slider" type="range" min="0" max="3.5" step="0.05" value="${L.qf}" id="lal-l-qf-in" />
        <label class="demo-label">${T("自托管边缘模型的成本 =", "Self-hosting cost of the fringe model =")} <b id="lal-l-cf">${f2(L.cf)}</b></label>
        <input class="demo-slider" type="range" min="0.2" max="4" step="0.05" value="${L.cf}" id="lal-l-cf-in" />
      </div>
      <div class="demo-block">
        ${[[T("爱好者", "Hobbyists"), 0], [T("创业公司", "Startups"), 1], [T("企业", "Enterprises"), 2]].map(([n, i]) => `<label class="demo-label">${n}${T("对每单位质量的支付意愿 θ =", ": willingness to pay per quality unit θ =")} <b id="lal-l-th${i}">${f2(L.th[i])}</b></label><input class="demo-slider" type="range" min="0.2" max="12" step="0.1" value="${L.th[i]}" id="lal-l-th${i}-in" />`).join("")}
        <div class="demo-meta">${T("用户构成固定为 50% / 35% / 15%。", "Customer mix fixed at 50% / 35% / 15%.")}</div>
      </div>
    </div>
    <div class="cmp-3" id="lal-l-cmp"></div>
    <div class="demo-block"><div class="demo-log" id="lal-l-log"></div></div>`;

  function paintTiers() {
    $("lal-l-tiers").innerHTML = `<table class="pm"><tr><th></th><th>${T("小", "Small")}</th><th>${T("中", "Medium")}</th><th>${T("大", "Large")}</th></tr>
      <tr><th>${T("成本 c", "cost c")}</th>${L.c.map((v, i) => `<td><input class="pm-in" data-k="c" data-i="${i}" value="${v}" /></td>`).join("")}</tr>
      <tr><th>${T("质量 q", "quality q")}</th>${L.q.map((v, i) => `<td><input class="pm-in" data-k="q" data-i="${i}" value="${v}" /></td>`).join("")}</tr></table>`;
    root.querySelectorAll("#lal-l-tiers input").forEach((el) => el.addEventListener("change", () => {
      const v = parseFloat(el.value); if (!isFinite(v) || v < 0) { paintTiers(); return; }
      L[el.dataset.k][+el.dataset.i] = v; paintLadder();
    }));
  }
  function ladder() {
    const oo = L.th.map((th) => Math.max(0, th * L.qf - L.cf));
    const full = L.th.map((th, i) => th * L.q[i]);
    const p = [0, 0, 0];
    p[0] = Math.max(0, L.th[0] * L.q[0] - oo[0]);
    p[1] = Math.max(0, Math.min(p[0] + L.th[1] * (L.q[1] - L.q[0]), L.th[1] * L.q[1] - oo[1]));
    p[2] = Math.max(0, Math.min(p[1] + L.th[2] * (L.q[2] - L.q[1]), L.th[2] * L.q[2] - oo[2]));
    const margin = p.map((x, i) => x - L.c[i]);
    const rent = p.map((x, i) => L.th[i] * L.q[i] - x);
    const bound = [oo[0] > 0 ? "oo" : "ir", p[1] < p[0] + L.th[1] * (L.q[1] - L.q[0]) - 1e-9 ? "oo" : "ic", p[2] < p[1] + L.th[2] * (L.q[2] - L.q[1]) - 1e-9 ? "oo" : "ic"];
    const profit = margin.reduce((a, m, i) => a + Math.max(0, m) * L.m[i], 0);
    const revenue = p.reduce((a, x, i) => a + (margin[i] > 0 ? x * L.m[i] : 0), 0);
    return { oo, full, p, margin, rent, bound, profit, revenue };
  }
  function paintLadder() {
    const r = ladder();
    const names = [T("小 · 爱好者", "Small · hobbyists"), T("中 · 创业公司", "Medium · startups"), T("大 · 企业", "Large · enterprises")];
    const bname = { ir: T("参与约束（零剩余）", "participation (zero surplus)"), ic: T("激励相容：与下一档无差异", "incentive constraint: indifferent to tier below"), oo: T("外部选择：开源边缘绑住", "outside option: fringe binds") };
    $("lal-l-cmp").innerHTML = [0, 1, 2].map((i) => `<div class="cmp-cell ${r.margin[i] < 0 ? "cold" : i === 2 ? "hl" : ""}"><h5>${names[i]}</h5>
      <div>${T("价格", "Price")}${T("：", ": ")}<b>${f2(r.p[i])}</b> <span class="demo-meta">${T("（看穿类型时", "(first-degree:")} ${f2(r.full[i])}${T("）", ")")}</span></div>
      <div>${T("毛利 / 百万 token", "Margin per million tokens")}${T("：", ": ")}<b>${f2(r.margin[i])}</b></div>
      <div>${T("用户留下的租金", "Rent kept by the customer")}${T("：", ": ")}<b>${f2(r.rent[i])}</b></div>
      <div class="demo-meta">${T("绑定的约束", "Binding constraint")}${T("：", ": ")}${bname[r.bound[i]]}</div>
      ${r.margin[i] < 0 ? `<div class="pill bad">${T("价格低于成本：这档该下架", "Price below cost: drop this tier")}</div>` : ""}
    </div>`).join("");
    const blended = r.revenue ? r.profit / r.revenue : 0;
    const lines = [];
    lines.push(`<div>${T("激励相容链条", "Incentive chain")}${T("：", ": ")}p₁ = θ₁q₁ − ${T("外部选择", "outside option")} = <b>${f2(r.p[0])}</b>${T("；", "; ")}p₂ = min(p₁ + θ₂(q₂ − q₁), θ₂q₂ − ${T("外部选择", "OO")}) = <b>${f2(r.p[1])}</b>${T("；", "; ")}p₃ = min(p₂ + θ₃(q₃ − q₂), θ₃q₃ − ${T("外部选择", "OO")}) = <b>${f2(r.p[2])}</b></div>`);
    lines.push(`<div>${T("各类用户自托管边缘模型的剩余", "Each type's surplus from self-hosting the fringe")}${T("：", ": ")}${r.oo.map((v) => f2(v)).join(" / ")}${T("。加权毛利率", ". Blended margin")} <b>${pct(blended)}</b>${T("，每百万 token 平均利润", ", average profit per million tokens")} <b>${f2(r.profit)}</b></div>`);
    if (L.qf > 0 && r.bound[1] === "oo") lines.push(`<div class="warn">${T("注意：开源边缘只和中档相当，却通过激励相容链条压低了最高档的价格——企业的替代品不是开源，而是“降到中档”。", "Note: the fringe only matches the medium tier, yet it lowered the top tier's price through the incentive chain — the enterprise's alternative is not open source but stepping down a tier.")}</div>`);
    if (r.margin.some((m) => m < 0)) lines.push(`<div class="bad">${T("某档价格已低于成本：边缘把这一档挤出了市场；下架它会改变上面各档的激励约束（试着把该档质量调低或成本调低）。", "A tier's price is below cost: the fringe has pushed it out; dropping it changes the incentive constraints above (try lowering that tier's quality or cost).")}</div>`);
    $("lal-l-log").innerHTML = lines.join("");
    setStat("lal-s-margin", pct(blended), blended > 0.5 ? "pos" : blended > 0.2 ? "acc" : "neg");
  }
  $("lal-l-qf-in").addEventListener("input", (e) => { L.qf = +e.target.value; $("lal-l-qf").textContent = f2(L.qf); paintLadder(); });
  $("lal-l-cf-in").addEventListener("input", (e) => { L.cf = +e.target.value; $("lal-l-cf").textContent = f2(L.cf); paintLadder(); });
  [0, 1, 2].forEach((i) => $(`lal-l-th${i}-in`).addEventListener("input", (e) => { L.th[i] = +e.target.value; $(`lal-l-th${i}`).textContent = f2(L.th[i]); paintLadder(); }));

  // =====================================================================
  // ④ 学习型自动出价器（每轮私有价值 v ~ U[0,10]，学习的动作 = 出价比例 s，出价 = s·v）
  // =====================================================================
  $("lal-tab-a").innerHTML = `
    <div class="demo-grid">
      <div class="demo-block">
        <label class="demo-label">${T("拍卖格式", "Auction format")}</label>
        <div class="demo-seg" id="lal-a-fmt"><button data-v="fpa" class="on">${T("一价（付自己的出价）", "First-price (pay your bid)")}</button><button data-v="spa">${T("二价（付第二高价）", "Second-price (pay 2nd highest)")}</button></div>
        <label class="demo-label" style="margin-top:10px">${T("学习算法", "Learning rule")}</label>
        <div class="demo-seg" id="lal-a-learner"><button data-v="q" class="on">${T("Q 学习（只看自己的结果，ε-贪心）", "Q-learning (own payoff only, ε-greedy)")}</button><button data-v="hedge">${T("无遗憾（Hedge，反事实反馈）", "No-regret (Hedge, counterfactual feedback)")}</button></div>
        <div class="demo-meta" style="margin-top:8px">${T("每轮每个出价者抽一个私有价值 v ~ U[0, 10]，算法学的是出价比例 s（出价 = s × v）。理论基准：二价如实出价 s = 1；一价对称均衡 s = (n − 1)/n。", "Each round every bidder draws a private value v ~ U[0, 10]; the algorithm learns a shading factor s (bid = s × v). Theory: truthful second-price s = 1; symmetric first-price equilibrium s = (n − 1)/n.")}</div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("出价者数量 n =", "Number of bidders n =")} <b id="lal-a-n">${A.n}</b></label>
        <input class="demo-slider" type="range" min="2" max="4" step="1" value="${A.n}" id="lal-a-n-in" />
        <label class="demo-label">${T("Q 学习步长 α =", "Q-learning step size α =")} <b id="lal-a-alpha">${A.alpha}</b></label>
        <input class="demo-slider" type="range" min="0.005" max="0.2" step="0.005" value="${A.alpha}" id="lal-a-alpha-in" />
        <label class="demo-label">${T("轮数 =", "Rounds =")} <b id="lal-a-rounds">${A.rounds}</b></label>
        <input class="demo-slider" type="range" min="1000" max="10000" step="500" value="${A.rounds}" id="lal-a-rounds-in" />
        <div class="demo-btns"><button class="demo-btn active" id="lal-a-run">${T("▶ 运行 / 换种子重跑", "▶ Run / rerun with a new seed")}</button></div>
      </div>
    </div>
    <div class="demo-grid">
      <div class="demo-block"><label class="demo-label">${T("平台每轮收入（滑动平均）vs 诚实二价基准", "Platform revenue per round (moving average) vs truthful second-price benchmark")}</label><div id="lal-a-chart"></div></div>
      <div class="demo-block"><label class="demo-label">${T("最后 20% 轮次的平均出价比例 s（虚线 = 理论均衡）", "Average shading factor s in the last 20% of rounds (dashed = theory)")}</label><div id="lal-a-bars"></div></div>
    </div>
    <div class="demo-block"><div class="demo-log" id="lal-a-log"></div></div>`;

  function simAuto() {
    const rnd = rng(A.seed), n = A.n, R = A.rounds, fpa = A.fmt === "fpa";
    const grid = []; for (let s = 0; s <= 1.0001; s += 0.05) grid.push(+s.toFixed(2));
    const G = grid.length, eta = 0.3;
    const Qt = Array.from({ length: n }, () => new Array(G).fill(0));
    const S = Array.from({ length: n }, () => new Array(G).fill(0));
    const revSeries = [], tailRev = [], tailWin = [], tailS = Array.from({ length: n }, () => []);
    let ema = null;
    for (let t = 0; t < R; t++) {
      const eps = Math.max(0.02, 0.5 * Math.exp(-t / (R * 0.25)));
      const vals = Array.from({ length: n }, () => 10 * rnd());
      const ch = new Array(n);
      for (let i = 0; i < n; i++) {
        if (A.learner === "q") {
          if (rnd() < eps) ch[i] = Math.floor(rnd() * G);
          else { let best = 0; for (let g = 1; g < G; g++) if (Qt[i][g] > Qt[i][best] + 1e-12 || (Math.abs(Qt[i][g] - Qt[i][best]) <= 1e-12 && rnd() < 0.5)) best = g; ch[i] = best; }
        } else {
          const mx = Math.max(...S[i]); const w = S[i].map((s) => Math.exp(eta * (s - mx))); const Z = w.reduce((a, x) => a + x, 0);
          let u = rnd() * Z, g = 0; while (g < G - 1 && u > w[g]) { u -= w[g]; g++; } ch[i] = g;
        }
      }
      const bids = ch.map((g, i) => grid[g] * vals[i]);
      const mx = Math.max(...bids); const winners = bids.map((b, i) => (b === mx ? i : -1)).filter((i) => i >= 0);
      const win = winners[Math.floor(rnd() * winners.length)];
      const second = [...bids].sort((a, b) => b - a)[1];
      const price = fpa ? mx : second;
      for (let i = 0; i < n; i++) {
        if (A.learner === "q") { const r = i === win ? vals[i] - price : 0; Qt[i][ch[i]] += A.alpha * (r - Qt[i][ch[i]]); }
        else { // 反事实：每个比例 s 在本轮会赚多少
          const om = Math.max(...bids.filter((_, k) => k !== i));
          for (let g = 0; g < G; g++) { const b = grid[g] * vals[i]; if (b > om) S[i][g] += vals[i] - (fpa ? b : om); else if (b === om) S[i][g] += 0.5 * (vals[i] - b); }
        }
        if (t >= R * 0.8) tailS[i].push(grid[ch[i]]);
      }
      ema = ema == null ? price : 0.98 * ema + 0.02 * price; revSeries.push(ema);
      if (t >= R * 0.8) { tailRev.push(price); tailWin.push(vals[win]); }
    }
    const mean = (a) => a.reduce((x, y) => x + y, 0) / (a.length || 1);
    // 偏离审计：冻结他人的贪心比例，用蒙特卡洛算每个比例的期望效用，找最优反应
    const greedy = Array.from({ length: n }, (_, i) => (A.learner === "q" ? grid[Qt[i].indexOf(Math.max(...Qt[i]))] : grid[S[i].indexOf(Math.max(...S[i]))]));
    const r2 = rng(99), M = 3000;
    const draws = Array.from({ length: M }, () => Array.from({ length: n }, () => 10 * r2()));
    const expU = (i, si) => { let u = 0; for (const v of draws) { const b = si * v[i]; let om = -1; for (let k = 0; k < n; k++) if (k !== i) om = Math.max(om, greedy[k] * v[k]); if (b > om) u += v[i] - (fpa ? b : om); } return u / M; };
    const audit = Array.from({ length: n }, (_, i) => { const cur = expU(i, greedy[i]); let br = greedy[i], brU = cur; for (const g of grid) { const u = expU(i, g); if (u > brU + 1e-9) { brU = u; br = g; } } return { cur, br, gain: brU - cur }; });
    const benchRev = 10 * (n - 1) / (n + 1), benchWelf = 10 * n / (n + 1);
    return { n, revSeries, rev: mean(tailRev), welf: mean(tailWin), s: tailS.map(mean), greedy, audit, benchRev, benchWelf, sTheory: fpa ? (n - 1) / n : 1 };
  }

  function paintAuto() {
    const r = simAuto();
    $("lal-a-chart").innerHTML = chartBlock(lineChart({ fns: [{ f: arrF(r.revSeries), cls: "line" }, { f: () => r.benchRev, cls: "line2" }], lo: 0, hi: A.rounds - 1, samples: 160, xlabel: T("轮", "round"), forceZero: true, uid: "lala" }),
      [["var(--orange)", T("每轮收入（滑动平均）", "Revenue per round (moving avg.)")], ["var(--blue)", T("诚实二价基准 = 第二高价值的期望", "Truthful benchmark = expected 2nd-highest value")]]);
    $("lal-a-bars").innerHTML = `<div class="stages">${r.s.map((s, i) => `<div class="stage-bar"><span class="lab">${T("出价者", "Bidder")} ${i + 1}</span><div class="track"><div class="fill" style="width:${(s * 100).toFixed(1)}%"></div><div class="fill ghost" style="width:${(r.sTheory * 100).toFixed(1)}%"></div></div><span class="val">${s.toFixed(2)}</span></div>`).join("")}</div>`;
    const ratio = r.rev / r.benchRev, gains = r.audit.map((a) => a.gain), maxGain = Math.max(...gains);
    const lines = [];
    lines.push(`<div>${T("最后 20% 轮次：平台每轮收入", "Last 20% of rounds: revenue per round")} <b>${f2(r.rev)}</b>${T("（基准", " (benchmark")} ${f2(r.benchRev)}${T("，即", ", i.e.")} <b>${pct(ratio)}</b>${T("）", ")")}${T("；中标者平均价值", "; average winner value")} <b>${f2(r.welf)}</b> / ${f2(r.benchWelf)}${T("；理论均衡比例 s =", "; theoretical equilibrium s =")} <b>${f2(r.sTheory)}</b></div>`);
    lines.push(`<div>${T("偏离审计（冻结他人的贪心比例，各自改到最优反应能多赚多少 / 轮）", "Deviation audit (freeze others' greedy s; expected gain per round from best-responding)")}${T("：", ": ")}${r.audit.map((a, i) => `${i + 1}: s=${f2(r.greedy[i])} → ${a.gain > 0.02 ? "+" + f2(a.gain) + T("（改到 s=", " (move to s=") + f2(a.br) + ")" : "≈0"}`).join(" · ")}</div>`);
    let verdict, cls;
    if (ratio < 0.85 && maxGain > 0.1 && A.fmt === "spa") { verdict = T("收入低于基准且仍有可获利的偏离：二价拍卖里“少出一点”几乎不改变赢的概率，Q 学习对如实出价的激励梯度很弱，所以学得慢——加大步长 α 或多跑几轮；换成 Hedge 会几乎精确地学到 s = 1。", "Revenue below benchmark with profitable deviations left: in a second-price auction shading a little barely changes the odds of winning, so Q-learning gets only a weak gradient toward truthful bidding and learns slowly — raise α or run longer; Hedge finds s = 1 almost exactly."); cls = "warn"; }
    else if (ratio < 0.85 && maxGain > 0.1) { verdict = T("像默契合谋：收入明显低于基准，而且有人单方面改出价就能多赚——现状不是均衡，是被学习动态撑着的（Banchio–Skrzypacz 2022 在一价 Q 学习里看到的正是这个）。换个种子重跑几次：结果对学习细节很敏感，这本身就是阶段 ∞.1 的未解问题。", "Looks like tacit collusion: revenue is well below benchmark and someone could gain by deviating unilaterally — the outcome is not an equilibrium but is propped up by the learning dynamics (what Banchio–Skrzypacz 2022 saw with Q-learners in first-price). Rerun with new seeds: the result is sensitive to learning details, which is itself the open problem of Stage ∞.1."); cls = "bad"; }
    else if (ratio < 0.85) { verdict = T("收入低于基准，但没有人能靠单方面偏离获利——一个低收入的均衡（例如不对称均衡），不是合谋。", "Revenue below benchmark, but nobody gains from deviating — a low-revenue equilibrium (e.g. an asymmetric one), not collusion."); cls = "warn"; }
    else if (maxGain > 0.1) { verdict = T("收入接近基准，但学习尚未收敛（仍有可获利的偏离）——多跑几轮或调整步长。", "Revenue near benchmark but learning has not converged (profitable deviations remain) — run longer or change the step size."); cls = "warn"; }
    else { verdict = T("竞争性结果：收入接近诚实基准，没有可获利的偏离。无遗憾学习者在二价拍卖里几乎精确地学到 s = 1；在一价里学到接近 (n − 1)/n——收入等价大致成立。", "Competitive outcome: revenue near the truthful benchmark and no profitable deviations. No-regret learners find s = 1 almost exactly in second-price and about (n − 1)/n in first-price — revenue equivalence roughly holds."); cls = "ok"; }
    lines.push(`<div class="${cls}">${verdict}</div>`);
    $("lal-a-log").innerHTML = lines.join("");
    setStat("lal-s-rev", pct(ratio), ratio >= 0.9 ? "pos" : ratio >= 0.75 ? "acc" : "neg");
  }
  root.querySelectorAll("#lal-a-fmt button").forEach((b) => b.addEventListener("click", () => { A.fmt = b.dataset.v; root.querySelectorAll("#lal-a-fmt button").forEach((x) => x.classList.toggle("on", x === b)); paintAuto(); }));
  root.querySelectorAll("#lal-a-learner button").forEach((b) => b.addEventListener("click", () => { A.learner = b.dataset.v; root.querySelectorAll("#lal-a-learner button").forEach((x) => x.classList.toggle("on", x === b)); paintAuto(); }));
  $("lal-a-n-in").addEventListener("input", (e) => { A.n = +e.target.value; $("lal-a-n").textContent = A.n; });
  $("lal-a-alpha-in").addEventListener("input", (e) => { A.alpha = +e.target.value; $("lal-a-alpha").textContent = A.alpha; });
  $("lal-a-rounds-in").addEventListener("input", (e) => { A.rounds = +e.target.value; $("lal-a-rounds").textContent = A.rounds; });
  $("lal-a-run").addEventListener("click", () => { A.seed = (A.seed * 17 + 3) % 10007; paintAuto(); });

  // ---------- 初始绘制 ----------
  paintQueue();
  paintMatrix(); paintToken();
  paintTiers(); paintLadder();
  paintAuto();
}
