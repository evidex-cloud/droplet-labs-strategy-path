// 交互演示：市场声誉系统模拟器——200 个真实质量各异的卖家、每期几百笔陌生人交易，
// 买家按“展示评分”挑卖家，按满意度决定是否评价（沉默效应）、是否因怕报复而抬分（互惠偏差），
// 部分卖家买假评（女巫），平台用四种聚合方式之一把评价变成展示分。跑 50 期，看展示分与真实质量的
// 等级相关、买家匹配到好卖家的比例、无评价新卖家的存活率、以及展示分直方图有没有“全挤在 5 星”。
// 右侧同时跑一套“推荐设计”（同时揭示 + 结果信号 + 新手徽章）作对照。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 参数 ----------
  const P = {
    sigma: 0.15,      // 真实质量分散度
    silence: 0.6,     // 不满意买家的评价概率相对折扣（0 = 和满意者一样勤于评价，1 = 完全沉默）
    recip: true,      // 互惠偏差开关
    delta: 3.5,       // 怕报复时抬分幅度
    simul: false,     // 同时揭示
    sybil: false,     // 女巫：约 10% 卖家（低质者）入场买 10 条 5 星假评，之后每期再买 3 条
    badge: true,      // 新卖家徽章
    agg: "mean",      // mean | bayes | decay | outcome
    seed: 7,
  };
  const PERIODS = 50, N0 = 200, TX = 500, ENTRANTS = 3;
  const AGE_CHECK = 8, MIN_TX = 4;          // 新卖家到第 8 期若交易 < 4 笔就退出
  const C_BAYES = 10, HALF_LIFE = 10, C_OUT = 5;
  const RETURN_IF_BAD = 0.7, RETURN_IF_GOOD = 0.03;
  const GOOD_Q = 0.7;                       // “好卖家”= 真实质量高于总体均值

  const AGG = [
    ["mean", T("原始均值", "Raw mean")],
    ["bayes", T("贝叶斯收缩", "Bayesian shrinkage")],
    ["decay", T("时间衰减", "Time-decayed")],
    ["outcome", T("结果信号（退货率）", "Outcome signal (returns)")],
  ];

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("⭐ 声誉系统实验室：陌生人市场里，哪种评分设计真的分得出好坏", "⭐ Reputation system lab: which rating design actually tells good sellers from bad")}</div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("真实质量的分散度 σ（卖家好坏差多少）=", "Spread of true quality σ (how different sellers really are) =")} <b id="rs-sigma-v">${P.sigma.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0.05" max="0.30" step="0.01" value="${P.sigma}" id="rs-sigma" />
          <label class="demo-label">${T("沉默效应：不满意的买家少评价多少 =", "Silence effect: how much less dissatisfied buyers review =")} <b id="rs-sil-v">${Math.round(P.silence * 100)}%</b></label>
          <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${P.silence}" id="rs-sil" />
          <label class="demo-label">${T("互惠偏差：怕报复时抬分 δ =", "Reciprocity bias: inflation δ when buyers fear retaliation =")} <b id="rs-delta-v">${P.delta.toFixed(1)}</b></label>
          <input class="demo-slider" type="range" min="0" max="4" step="0.5" value="${P.delta}" id="rs-delta" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("设计开关", "Design switches")}</label>
          <div class="demo-row"><label class="demo-check"><input type="checkbox" id="rs-recip" ${P.recip ? "checked" : ""}/> ${T("双向评价，买家怕被报复（互惠偏差）", "Two-sided reviews, buyers fear retaliation (reciprocity)")}</label></div>
          <div class="demo-row"><label class="demo-check"><input type="checkbox" id="rs-simul" ${P.simul ? "checked" : ""}/> ${T("同时揭示（双方评完才互见）", "Simultaneous reveal (neither side sees the other's review first)")}</label></div>
          <div class="demo-row"><label class="demo-check"><input type="checkbox" id="rs-sybil" ${P.sybil ? "checked" : ""}/> ${T("女巫：约 10% 的卖家（都是低质者）入场买 10 条 5 星假评，之后每期再买 3 条", "Sybils: roughly 10% of sellers (all low-quality) buy 10 fake 5-star reviews at entry, then 3 more every period")}</label></div>
          <div class="demo-row"><label class="demo-check"><input type="checkbox" id="rs-badge" ${P.badge ? "checked" : ""}/> ${T("新卖家徽章 + 平台保障（买家把无评价者当平均水平）", "Newcomer badge + guarantee (buyers treat unrated sellers as average)")}</label></div>
          <label class="demo-label" style="margin-top:8px">${T("聚合方式（评价 → 展示分）", "Aggregation (reviews → displayed score)")}</label>
          <div class="demo-seg" id="rs-agg">${AGG.map(([k, n]) => `<button data-agg="${k}" class="${k === P.agg ? "on" : ""}">${n}</button>`).join("")}</div>
          <div class="demo-btns" style="margin-top:10px"><button class="demo-btn" id="rs-reseed">${T("换一批卖家（重新抽样）", "New draw of sellers (reseed)")}</button></div>
        </div>
      </div>

      <div class="cmp">
        <div class="cmp-cell hl">
          <h5>${T("A · 你的设计", "A · Your design")} <span id="rs-a-name"></span></h5>
          <div class="stat-row">
            <div class="stat"><div class="k">${T("展示分 × 真实质量 等级相关", "Rank corr. score vs true quality")}</div><div class="v acc" id="rs-a-rho">–</div></div>
            <div class="stat"><div class="k">${T("买家买到好卖家", "Buyers matched to good sellers")}</div><div class="v" id="rs-a-good">–</div></div>
            <div class="stat"><div class="k">${T("新卖家存活率 无徽章 / 有徽章", "Entrant survival no badge / badge")}</div><div class="v" id="rs-a-surv">–</div></div>
            <div class="stat"><div class="k">${T("评价中 5 星占比", "Share of 5-star ratings")}</div><div class="v" id="rs-a-five">–</div></div>
          </div>
          <div id="rs-a-hist"></div>
        </div>
        <div class="cmp-cell cold">
          <h5>${T("B · 推荐设计：同时揭示 + 结果信号 + 新手徽章", "B · Recommended: simultaneous reveal + outcome signal + newcomer badge")}</h5>
          <div class="stat-row">
            <div class="stat"><div class="k">${T("等级相关", "Rank corr.")}</div><div class="v acc" id="rs-b-rho">–</div></div>
            <div class="stat"><div class="k">${T("买到好卖家", "Good matches")}</div><div class="v" id="rs-b-good">–</div></div>
            <div class="stat"><div class="k">${T("新卖家存活率", "Entrant survival")}</div><div class="v" id="rs-b-surv">–</div></div>
            <div class="stat"><div class="k">${T("5 星占比", "5-star share")}</div><div class="v" id="rs-b-five">–</div></div>
          </div>
          <div id="rs-b-hist"></div>
        </div>
      </div>

      <div class="demo-block" style="margin-top:12px">
        <label class="demo-label">${T("展示分与真实质量的等级相关（Spearman ρ），逐期", "Rank correlation (Spearman ρ) between displayed score and true quality, by period")}</label>
        <div id="rs-chart"></div>
        <div class="demo-log" id="rs-log"></div>
      </div>

      <p class="demo-tip">${T(
        "先看默认：互惠偏差开着、聚合用原始均值——<strong>直方图有四分之三挤在 4.5–5 星、95% 的评价是 5 星，ρ 只有 0.6 左右；把 δ 拖到 4，人人 5 星，ρ 归零</strong>——买家彻底分不出谁好谁坏。再开女巫，ρ 跌破 0.5。然后勾上“同时揭示”、把聚合切到“结果信号（退货率）”：直方图摊开了，ρ 回到 0.8 以上，女巫开着也只掉一点——因为假评刷不出真实的退货记录。<strong>平台从“问你几颗星”改成“数你退了几单”，就是在不自觉地用阶段 10.1 霍姆斯特姆的信息量原则。</strong>再把“新卖家徽章”关掉，看存活率怎么塌：没有历史就没人买、没人买就永远没有历史——这是阶段 7.5 的冷启动，只不过发生在单个卖家身上。",
        "Start with the defaults: reciprocity on, raw-mean aggregation — <strong>three quarters of the histogram sits in the 4.5–5 bin, 95% of ratings are 5 stars, and ρ is only about 0.6; drag δ to 4 and everyone is a 5, ρ goes to zero</strong> — buyers cannot tell good from bad at all. Add Sybils and ρ falls below 0.5. Now tick “simultaneous reveal” and switch aggregation to “outcome signal (returns)”: the histogram spreads out, ρ climbs back above 0.8, and Sybils barely dent it — fake reviews cannot fake a returns record. <strong>A platform that counts returns instead of asking for stars is applying Holmström's informativeness principle from Stage 10.1 without knowing it.</strong> Then untick the newcomer badge and watch entrant survival collapse: no history means no buyers, no buyers means no history — Stage 7.5's cold start, happening to one seller at a time."
      )}</p>
    </div>`;

  // ---------- 随机数（可复现） ----------
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const gauss = (r) => { let u = 0, v = 0; while (u === 0) u = r(); while (v === 0) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  // ---------- 模拟 ----------
  // design = { agg, recip, simul, sybil, badge }
  function simulate(design, seed) {
    const r = rng(seed);
    const sellers = [];
    let nextId = 0;
    const globalMean = 0.7;
    const mkSeller = (t) => {
      const q = clamp(globalMean + P.sigma * gauss(r), 0.02, 0.99);
      const s = { id: nextId++, q, born: t, tx: 0, returns: 0, ratings: [], alive: true, entrant: t > 0, checked: false, survived: false, sybil: false };
      if (design.sybil && q < globalMean && r() < 0.2) {      // 低质卖家中约 20% → 全体约 10%
        s.sybil = true;
        for (let i = 0; i < 10; i++) s.ratings.push({ v: 5, t, fake: true });
      }
      return s;
    };
    for (let i = 0; i < N0; i++) sellers.push(mkSeller(0));

    let sumR = 0, nR = 0, nFive = 0, sumRet = 0, nTx = 0, goodTx = 0;
    const rhoSeries = [];

    const displayed = (s, t) => {
      if (design.agg === "outcome") {
        const base = nTx ? sumRet / nTx : 0.2;
        const rr = (C_OUT * base + s.returns) / (C_OUT + s.tx);
        return clamp(5 - 8 * rr, 1, 5);
      }
      if (!s.ratings.length) return null;
      if (design.agg === "mean") return s.ratings.reduce((a, x) => a + x.v, 0) / s.ratings.length;
      if (design.agg === "bayes") {
        const prior = nR ? sumR / nR : 4.0;
        return (C_BAYES * prior + s.ratings.reduce((a, x) => a + x.v, 0)) / (C_BAYES + s.ratings.length);
      }
      let w = 0, sw = 0;
      for (const x of s.ratings) { const k = Math.pow(0.5, (t - x.t) / HALF_LIFE); w += k; sw += k * x.v; }
      return sw / w;
    };
    const unratedScore = () => design.badge ? (nR ? sumR / nR : 4.3) : 3.0;

    for (let t = 1; t <= PERIODS; t++) {
      // 新卖家进入
      for (let i = 0; i < ENTRANTS; i++) sellers.push(mkSeller(t));
      const alive = sellers.filter((s) => s.alive);
      if (design.sybil) for (const s of alive) if (s.sybil && t > s.born) for (let i = 0; i < 3; i++) s.ratings.push({ v: 5, t, fake: true });
      const scores = new Map();
      for (const s of alive) { const d = displayed(s, t); scores.set(s.id, d === null ? unratedScore() : d); }

      for (let k = 0; k < TX; k++) {
        // 买家：随机看 6 个卖家，80% 选展示分最高的，20% 随机探索
        let pick = alive[Math.floor(r() * alive.length)];
        if (r() < 0.8) {
          let best = -1;
          for (let j = 0; j < 6; j++) { const s = alive[Math.floor(r() * alive.length)]; const sc = scores.get(s.id); if (sc > best) { best = sc; pick = s; } }
        }
        const s = pick;
        s.tx++; nTx++;
        const good = r() < s.q;
        if (s.q > GOOD_Q) goodTx++;
        const ret = r() < (good ? RETURN_IF_GOOD : RETURN_IF_BAD);
        if (ret) { s.returns++; sumRet++; }
        // 评价概率：满意 0.55；不满意 0.55 × (1 − silence)
        const pReview = good ? 0.55 : 0.55 * (1 - P.silence);
        if (r() < pReview) {
          let v = good ? (r() < 0.75 ? 5 : 4) : (r() < 0.5 ? 1 : r() < 0.7 ? 2 : 3);
          if (design.recip && !design.simul) v = Math.min(5, v + P.delta);  // 怕报复 → 抬分
          v = Math.round(v * 2) / 2;
          s.ratings.push({ v, t, fake: false });
          sumR += v; nR++; if (v >= 5) nFive++;
        }
      }
      // 新卖家存活判定与退出
      for (const s of alive) {
        if (s.entrant && !s.checked && t - s.born >= AGE_CHECK) {
          s.checked = true;
          if (s.tx >= MIN_TX) s.survived = true; else s.alive = false;
        }
      }
      // 本期相关
      rhoSeries.push(spearman(alive.filter((s) => s.tx >= 10).map((s) => [scores.get(s.id), s.q])));
    }

    const finalAlive = sellers.filter((s) => s.alive);
    const finalScores = finalAlive.map((s) => { const d = displayed(s, PERIODS); return d === null ? unratedScore() : d; });
    const checked = sellers.filter((s) => s.checked);
    // 直方图（展示分）
    const bins = [0, 0, 0, 0, 0];  // <2, 2–3, 3–4, 4–4.5, 4.5–5
    for (const d of finalScores) bins[d < 2 ? 0 : d < 3 ? 1 : d < 4 ? 2 : d < 4.5 ? 3 : 4]++;
    return {
      rho: rhoSeries[PERIODS - 1], rhoSeries,
      good: goodTx / nTx,
      survival: checked.length ? checked.filter((s) => s.survived).length / checked.length : 0,
      five: nR ? nFive / nR : 0,
      bins, n: finalScores.length,
      sybilTop: design.sybil ? topShareSybil(finalAlive, finalScores) : null,
    };
  }

  function topShareSybil(alive, scores) {
    const idx = alive.map((s, i) => i).sort((a, b) => scores[b] - scores[a]).slice(0, Math.max(1, Math.floor(alive.length * 0.1)));
    return idx.filter((i) => alive[i].sybil).length / idx.length;
  }

  function spearman(pairs) {
    const n = pairs.length; if (n < 3) return 0;
    const rank = (arr) => {
      const idx = arr.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]);
      const rk = new Array(n); let i = 0;
      while (i < n) { let j = i; while (j + 1 < n && idx[j + 1][0] === idx[i][0]) j++; const avg = (i + j) / 2 + 1; for (let k = i; k <= j; k++) rk[idx[k][1]] = avg; i = j + 1; }
      return rk;
    };
    const rx = rank(pairs.map((p) => p[0])), ry = rank(pairs.map((p) => p[1]));
    const mx = rx.reduce((a, b) => a + b, 0) / n, my = ry.reduce((a, b) => a + b, 0) / n;
    let sxy = 0, sxx = 0, syy = 0;
    for (let i = 0; i < n; i++) { const dx = rx[i] - mx, dy = ry[i] - my; sxy += dx * dy; sxx += dx * dx; syy += dy * dy; }
    return sxx && syy ? sxy / Math.sqrt(sxx * syy) : 0;
  }

  // ---------- 渲染 ----------
  const pct = (x) => Math.round(x * 100) + "%";
  const binLabels = [T("1–2 星", "1–2 ★"), T("2–3 星", "2–3 ★"), T("3–4 星", "3–4 ★"), T("4–4.5 星", "4–4.5 ★"), T("4.5–5 星", "4.5–5 ★")];
  function hist(res, color) {
    const mx = Math.max(1, ...res.bins);
    return `<div style="margin-top:8px">${res.bins.map((b, i) => `<div class="bar2"><span class="lab">${binLabels[i]}</span><div class="track"><div class="fill" style="width:${(100 * b / mx).toFixed(1)}%;background:${color}"></div></div><span class="val">${b} (${pct(b / res.n)})</span></div>`).join("")}</div>`;
  }
  const setV = (id, txt, cls) => { const el = root.querySelector(id); el.textContent = txt; el.className = "v" + (cls ? " " + cls : ""); };
  const rhoCls = (x) => x >= 0.75 ? "pos" : x < 0.5 ? "neg" : "acc";

  function run() {
    const A = { agg: P.agg, recip: P.recip, simul: P.simul, sybil: P.sybil, badge: P.badge };
    const rA = simulate(A, P.seed);
    const rA0 = simulate({ ...A, badge: false }, P.seed);
    const rA1 = simulate({ ...A, badge: true }, P.seed);
    const B = { agg: "outcome", recip: P.recip, simul: true, sybil: P.sybil, badge: true };
    const rB = simulate(B, P.seed);

    root.querySelector("#rs-a-name").textContent = "· " + AGG.find((a) => a[0] === P.agg)[1];
    setV("#rs-a-rho", rA.rho.toFixed(2), rhoCls(rA.rho));
    setV("#rs-a-good", pct(rA.good), rA.good >= 0.62 ? "pos" : rA.good < 0.55 ? "neg" : "");
    setV("#rs-a-surv", pct(rA0.survival) + " / " + pct(rA1.survival), "");
    setV("#rs-a-five", pct(rA.five), rA.five > 0.85 ? "neg" : "");
    root.querySelector("#rs-a-hist").innerHTML = hist(rA, "var(--orange)");

    setV("#rs-b-rho", rB.rho.toFixed(2), rhoCls(rB.rho));
    setV("#rs-b-good", pct(rB.good), rB.good >= 0.62 ? "pos" : "");
    setV("#rs-b-surv", pct(rB.survival), "");
    setV("#rs-b-five", pct(rB.five), rB.five > 0.85 ? "neg" : "");
    root.querySelector("#rs-b-hist").innerHTML = hist(rB, "var(--blue)");

    const fA = (x) => rA.rhoSeries[clamp(Math.round(x) - 1, 0, PERIODS - 1)];
    const fB = (x) => rB.rhoSeries[clamp(Math.round(x) - 1, 0, PERIODS - 1)];
    const ch = lineChart({ fns: [{ f: fA, cls: "line" }, { f: fB, cls: "line2" }], lo: 1, hi: PERIODS, xlabel: T("期", "period"), forceZero: true, uid: "rs" });
    root.querySelector("#rs-chart").innerHTML = chartBlock(ch, [["var(--orange)", T("A · 你的设计", "A · your design")], ["var(--blue)", T("B · 推荐设计", "B · recommended design")]]);

    const lines = [];
    if (P.recip && !P.simul && P.agg !== "outcome") lines.push(`<div class="bad">${T("互惠偏差在抬分：不满意的买家也在给 4–5 星，评分挤成一团——这是阶段 4.2 的混同均衡，信号失去了区分力。", "Reciprocity is inflating ratings: dissatisfied buyers hand out 4–5 stars too and scores bunch together — a pooling equilibrium (Stage 4.2); the signal no longer separates.")}</div>`);
    if (P.silence >= 0.5 && P.agg !== "outcome") lines.push(`<div class="warn">${T("沉默效应：不满意者大多不评价，均值系统性偏高；结果信号（退货）覆盖每一笔交易，不受影响。", "Silence effect: most dissatisfied buyers never review, so means are biased upward; the outcome signal (returns) covers every transaction and is immune.")}</div>`);
    if (P.sybil) {
      const a = rA.sybilTop, b = rB.sybilTop;
      lines.push(`<div class="${a > 0.15 ? "bad" : "ok"}">${T("女巫卖家占“前 10% 展示分”的比例：A =", "Sybil sellers among the top 10% by displayed score: A =")} <b>${pct(a)}</b>${T("，B =", ", B =")} <b>${pct(b)}</b>${T("（假评买不到真实退货记录，所以结果信号几乎免疫）。", " (fake reviews cannot buy a clean returns record, so the outcome signal is nearly immune).")}</div>`);
    }
    if (!P.badge) lines.push(`<div class="warn">${T("没有新手徽章：无评价卖家被当作 3 星，几乎没人试，到第 8 期就被淘汰——进入壁垒（阶段 11.2）由声誉系统自己造出来。", "No newcomer badge: unrated sellers are treated as 3 stars, almost nobody tries them, and they are gone by period 8 — a barrier to entry (Stage 11.2) manufactured by the reputation system itself.")}</div>`);
    if (P.agg === "bayes") lines.push(`<div>${T("贝叶斯收缩：展示分 = (10 × 全站均值 + 评分之和) / (10 + n)。少量评价被拉向先验，n = 3 只占 23% 权重，n = 30 占 75%。", "Bayesian shrinkage: displayed = (10 × site mean + sum of ratings) / (10 + n). Few reviews get pulled toward the prior: n = 3 carries 23% weight, n = 30 carries 75%.")}</div>`);
    if (P.agg === "decay") lines.push(`<div>${T("时间衰减（半衰期 10 期）：老评价权重减半再减半，卖家变差能更快被发现，但也更容易被最近几条噪声左右。", "Time decay (half-life 10 periods): old reviews fade, so a seller who deteriorates is caught faster — at the cost of being swayed by the last few noisy reviews.")}</div>`);
    if (P.agg === "outcome") lines.push(`<div class="ok">${T("结果信号：展示分只用每笔交易的退货记录（含 5 笔先验），不问买家几颗星。信息量原则（阶段 10.1）：噪声更小、更难操纵的信号应该拿更多权重。", "Outcome signal: the displayed score uses only each transaction's returns record (with a 5-transaction prior), never asks for stars. Informativeness principle (Stage 10.1): the less noisy, harder-to-game signal deserves the weight.")}</div>`);
    root.querySelector("#rs-log").innerHTML = lines.join("");
  }

  // ---------- 事件 ----------
  const on = (id, ev, fn) => root.querySelector(id).addEventListener(ev, fn);
  on("#rs-sigma", "input", (e) => { P.sigma = +e.target.value; root.querySelector("#rs-sigma-v").textContent = P.sigma.toFixed(2); run(); });
  on("#rs-sil", "input", (e) => { P.silence = +e.target.value; root.querySelector("#rs-sil-v").textContent = Math.round(P.silence * 100) + "%"; run(); });
  on("#rs-delta", "input", (e) => { P.delta = +e.target.value; root.querySelector("#rs-delta-v").textContent = P.delta.toFixed(1); run(); });
  on("#rs-recip", "change", (e) => { P.recip = e.target.checked; run(); });
  on("#rs-simul", "change", (e) => { P.simul = e.target.checked; run(); });
  on("#rs-sybil", "change", (e) => { P.sybil = e.target.checked; run(); });
  on("#rs-badge", "change", (e) => { P.badge = e.target.checked; run(); });
  on("#rs-reseed", "click", () => { P.seed = (P.seed * 7 + 13) % 100003; run(); });
  root.querySelectorAll("#rs-agg button").forEach((b) => b.addEventListener("click", () => {
    P.agg = b.dataset.agg;
    root.querySelectorAll("#rs-agg button").forEach((x) => x.classList.toggle("on", x === b));
    run();
  }));
  run();
}
