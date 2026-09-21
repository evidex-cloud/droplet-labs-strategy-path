// 交互演示：迈尔森最优拍卖实验室。
// ① 虚拟价值与保留价：换分布，看需求曲线 / 边际收入（= 虚拟价值）与 ψ = 0 处的最优保留价；拖候选保留价 r 与人数 n，
//    用数值积分（收入 = E[赢家的虚拟价值]）算期望收入、无保留价收入、流拍概率，并用 20,000 次蒙特卡洛验算；
// ② 非对称竞拍者：A ~ U[0,100]、B ~ U[0,B_max]，比较有效二价、统一保留价、分别保留价与迈尔森配置的收入，画出“弱者以更低估值获胜”的低效区；
// ③ Bulow–Klemperer：n 人 + 最优保留价 vs n+1 人 + 无保留价。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "my-";

  // ---------- 分布库（都在 [0, 100] 上；给出 f、F、F⁻¹ 与解析虚拟价值 ψ） ----------
  const E25 = Math.exp(-2.5);
  const dists = {
    uniform: {
      name: T("均匀 U[0,100]", "Uniform U[0,100]"),
      formula: "ψ(v) = v − (1 − v/100)/(1/100) = 2v − 100",
      f: (v) => 1 / 100,
      F: (v) => v / 100,
      Q: (u) => 100 * u,
      psi: (v) => 2 * v - 100,
    },
    tri: {
      name: T("三角（众数 50）", "Triangular (mode 50)"),
      formula: T("ψ(v) = 1.5v − 2500/v（v ≤ 50）；1.5v − 50（v > 50）", "ψ(v) = 1.5v − 2500/v (v ≤ 50); 1.5v − 50 (v > 50)"),
      f: (v) => (v <= 50 ? v / 2500 : (100 - v) / 2500),
      F: (v) => (v <= 50 ? v * v / 5000 : 1 - (100 - v) * (100 - v) / 5000),
      Q: (u) => (u <= 0.5 ? Math.sqrt(5000 * u) : 100 - Math.sqrt(5000 * (1 - u))),
      psi: (v) => (v <= 50 ? 1.5 * v - 2500 / Math.max(v, 1e-9) : 1.5 * v - 50),
    },
    expo: {
      name: T("截断指数（均值约 40）", "Truncated exponential (mean ≈ 40)"),
      formula: "ψ(v) = v − 40 + 40·e^((v − 100)/40)",
      f: (v) => Math.exp(-v / 40) / (40 * (1 - E25)),
      F: (v) => (1 - Math.exp(-v / 40)) / (1 - E25),
      Q: (u) => -40 * Math.log(1 - u * (1 - E25)),
      psi: (v) => v - 40 + 40 * Math.exp((v - 100) / 40),
    },
  };

  // ---------- 数值工具 ----------
  const HI = 100;
  // ψ = 0 的根（二分；ψ 单调递增，分布都“正则”）
  function reserveStar(d) {
    let lo = 0.5, hi = HI;
    for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (d.psi(m) < 0) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  // 期望收入 = ∫_r^100 ψ(v) · n F(v)^(n−1) f(v) dv（辛普森）
  function revenue(d, n, r) {
    const N = 400; if (r >= HI) return 0;
    const h = (HI - r) / N; let s = 0;
    for (let i = 0; i <= N; i++) {
      const v = r + i * h, w = (i === 0 || i === N) ? 1 : (i % 2 ? 4 : 2);
      s += w * d.psi(v) * n * Math.pow(d.F(v), n - 1) * d.f(v);
    }
    return s * h / 3;
  }
  // 蒙特卡洛验算：二价拍卖 + 保留价 r，20,000 次
  function monteCarlo(d, n, r, draws) {
    let seed = 12345 + n * 7 + Math.round(r * 13);
    const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
    let tot = 0;
    for (let k = 0; k < draws; k++) {
      let hi1 = -1, hi2 = -1;
      for (let i = 0; i < n; i++) { const v = d.Q(rnd()); if (v > hi1) { hi2 = hi1; hi1 = v; } else if (v > hi2) hi2 = v; }
      if (hi1 >= r) tot += Math.max(r, hi2);
    }
    return tot / draws;
  }
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  const f2 = (x) => (Math.round(x * 100) / 100).toFixed(2);
  const pct = (x) => (x * 100).toFixed(1) + "%";

  // 在 lineChart 的 svg 里再插一条竖线（候选 r）——几何与 _chart.js 默认一致：W 560, 左边距 50, 右边距 14
  function extraMarker(svg, x, lo, hi, label) {
    const px = 50 + (x - lo) / (hi - lo) * (560 - 64);
    const H = 280, plotT = 16, plotB = H - 32;
    const ins = `<line x1="${px.toFixed(1)}" y1="${plotT}" x2="${px.toFixed(1)}" y2="${plotB}" style="stroke:var(--blue);stroke-width:1.5;stroke-dasharray:4 3"/>`
      + `<text class="lbl-axis" x="${px.toFixed(1)}" y="${plotB - 4}" text-anchor="middle" style="fill:var(--blue)">${label}</text>`;
    return svg.replace("</svg>", ins + "</svg>");
  }

  // ---------- 状态 ----------
  let tab = "psi", dk = "uniform", view = "demand", n = 2, r = 50, bmax = 200, nBK = 2;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🔨 最优拍卖实验室：虚拟价值、保留价与“多一个人”", "🔨 The optimal-auction lab: virtual values, reserves and one more bidder")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="${P}tabs">
          <button data-t="psi" class="on">${T("① 虚拟价值与保留价", "① Virtual value & reserve")}</button>
          <button data-t="asym">${T("② 非对称竞拍者", "② Asymmetric bidders")}</button>
          <button data-t="bk">${T("③ Bulow–Klemperer", "③ Bulow–Klemperer")}</button>
        </div>
      </div>
      <div id="${P}panel"></div>
      <p class="demo-tip">${T(
        "看三件事。<strong>① 保留价与人数无关</strong>：把 n 从 2 拖到 8，最优保留价纹丝不动地停在 50——它由分布决定（ψ = 0 处），不由竞争决定；变的只是它<em>值多少钱</em>：n = 2 时多赚 8.3，n = 8 时几乎为零。换成三角或指数分布，r* 才会动。<strong>② 非对称</strong>：把 B_max 拖到 200，橙色区里有一块楔形——A 的估值更低却拿到了物品；这不是 bug，是迈尔森故意给强者上的“让分”，收入从 41.7 涨到 64.6。<strong>③ Bulow–Klemperer</strong>：多请一个人、不设保留价，永远打败“n 个人 + 最聪明的保留价”。",
        "Three things to watch. <strong>① The reserve does not depend on n</strong>: drag n from 2 to 8 and the optimal reserve stays glued to 50 — it is set by the distribution (where ψ = 0), not by competition; what changes is how much it is <em>worth</em>: +8.3 at n = 2, almost nothing at n = 8. Only switching to the triangular or exponential distribution moves r*. <strong>② Asymmetry</strong>: drag B_max to 200 and a wedge appears in the orange region — A wins with the lower value. That is not a bug; it is Myerson deliberately handicapping the strong bidder, and revenue rises from 41.7 to 64.6. <strong>③ Bulow–Klemperer</strong>: one more bidder and no reserve always beats n bidders plus the cleverest reserve."
      )}</p>
    </div>`;
  const panel = root.querySelector("#" + P + "panel");

  // ---------- ① 虚拟价值与保留价 ----------
  function paintPsi() {
    const d = dists[dk];
    panel.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("估值分布 F（每个竞拍者独立抽取）", "Value distribution F (each bidder draws independently)")}</label>
        <div class="demo-seg" id="${P}dist">${Object.entries(dists).map(([k, v]) => `<button data-d="${k}" class="${k === dk ? "on" : ""}">${v.name}</button>`).join("")}</div>
        <div class="demo-meta" id="${P}formula"></div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <div class="demo-seg" id="${P}view">
            <button data-v="demand" class="${view === "demand" ? "on" : ""}">${T("需求曲线视角 (q, p)", "Demand-curve view (q, p)")}</button>
            <button data-v="psi" class="${view === "psi" ? "on" : ""}">${T("虚拟价值视角 (v, ψ)", "Virtual-value view (v, ψ)")}</button>
          </div>
          <div id="${P}c1"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("期望收入 vs 保留价 r", "Expected revenue vs reserve r")}</label>
          <div id="${P}c2"></div>
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("竞拍者人数 n =", "Number of bidders n =")} <b id="${P}n">${n}</b></label>
          <input class="demo-slider" type="range" min="1" max="8" step="1" value="${n}" id="${P}n-in" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("候选保留价 r =", "Candidate reserve r =")} <b id="${P}r">${f1(r)}</b></label>
          <input class="demo-slider" type="range" min="0" max="100" step="0.5" value="${r}" id="${P}r-in" />
        </div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("最优保留价 r*（ψ = 0）", "Optimal reserve r* (ψ = 0)")}</div><div class="v acc" id="${P}rstar">–</div></div>
        <div class="stat"><div class="k">${T("收入 @ 你的 r", "Revenue @ your r")}</div><div class="v" id="${P}rev">–</div></div>
        <div class="stat"><div class="k">${T("收入 @ 无保留价", "Revenue @ no reserve")}</div><div class="v" id="${P}rev0">–</div></div>
        <div class="stat"><div class="k">${T("收入 @ r*", "Revenue @ r*")}</div><div class="v" id="${P}revstar">–</div></div>
        <div class="stat"><div class="k">${T("流拍概率 F(r)ⁿ", "P(no sale) = F(r)ⁿ")}</div><div class="v" id="${P}nosale">–</div></div>
        <div class="stat"><div class="k">${T("蒙特卡洛验算（2 万次）", "Monte Carlo check (20k)")}</div><div class="v" id="${P}mc">–</div></div>
      </div>
      <div class="demo-log" id="${P}log1"></div>`;

    panel.querySelectorAll("#" + P + "dist button").forEach((b) => b.addEventListener("click", () => { dk = b.dataset.d; paintPsi(); }));
    panel.querySelectorAll("#" + P + "view button").forEach((b) => b.addEventListener("click", () => { view = b.dataset.v; panel.querySelectorAll("#" + P + "view button").forEach((x) => x.classList.toggle("on", x === b)); drawC1(); }));
    panel.querySelector("#" + P + "n-in").addEventListener("input", (e) => { n = +e.target.value; panel.querySelector("#" + P + "n").textContent = n; updatePsi(); });
    panel.querySelector("#" + P + "r-in").addEventListener("input", (e) => { r = +e.target.value; panel.querySelector("#" + P + "r").textContent = f1(r); updatePsi(); });
    panel.querySelector("#" + P + "formula").textContent = d.formula;
    drawC1();
    updatePsi();
  }

  function drawC1() {
    const d = dists[dk], rs = reserveStar(d);
    let res;
    if (view === "demand") {
      // 横轴 q = 1 − F(v)（成交概率），纵轴：价格 p(q) = F⁻¹(1 − q) 与边际收入 MR(q) = ψ(p(q))
      const price = (q) => d.Q(Math.min(1, Math.max(0, 1 - q)));
      res = lineChart({ fns: [{ f: (q) => price(q), cls: "line2" }, { f: (q) => d.psi(price(q)), cls: "line" }], lo: 0.005, hi: 1, xlabel: T("q = 1 − F(v)：以价 v 卖出的概率", "q = 1 − F(v): probability of selling at price v"), markerX: 1 - d.F(rs), markerLabel: "q* = " + f2(1 - d.F(rs)), forceZero: true, uid: P + "c1" });
      panel.querySelector("#" + P + "c1").innerHTML = chartBlock(res, [["var(--blue)", T("需求 p(q)（1 − F 的反函数）", "Demand p(q) (inverse of 1 − F)")], ["var(--orange)", T("边际收入 MR(q) = ψ(p)", "Marginal revenue MR(q) = ψ(p)")]]);
    } else {
      res = lineChart({ fns: [{ f: (v) => 100 * (1 - d.F(v)), cls: "line2" }, { f: (v) => d.psi(v), cls: "line" }], lo: 2, hi: 100, xlabel: T("估值 v", "value v"), markerX: rs, markerLabel: "r* = " + f1(rs), forceZero: true, uid: P + "c1b" });
      panel.querySelector("#" + P + "c1").innerHTML = chartBlock(res, [["var(--blue)", T("100 × (1 − F(v))：估值高于 v 的比例", "100 × (1 − F(v)): share of bidders above v")], ["var(--orange)", T("虚拟价值 ψ(v)", "Virtual value ψ(v)")]]);
    }
  }

  function updatePsi() {
    const d = dists[dk], rs = reserveStar(d);
    const rev = revenue(d, n, r), rev0 = revenue(d, n, 0), revs = revenue(d, n, rs);
    const nosale = Math.pow(d.F(r), n);
    const mc = monteCarlo(d, n, r, 20000);
    const q = (id) => panel.querySelector("#" + P + id);
    q("rstar").textContent = f1(rs);
    q("rev").textContent = f2(rev);
    q("rev0").textContent = f2(rev0);
    q("revstar").textContent = f2(revs);
    q("nosale").textContent = pct(nosale);
    q("mc").textContent = f2(mc);
    const c2 = lineChart({ fns: [{ f: (x) => revenue(d, n, x), cls: "line" }], lo: 0, hi: 100, xlabel: T("保留价 r", "reserve r"), markerX: rs, markerLabel: "r* = " + f1(rs), forceZero: true, samples: 100, uid: P + "c2" });
    c2.svg = extraMarker(c2.svg, r, 0, 100, T("你的 r", "your r"));
    q("c2").innerHTML = chartBlock(c2, [["var(--orange)", T("期望收入 R(r) = E[ψ(赢家) · 1{赢家 ≥ r}]", "Expected revenue R(r) = E[ψ(winner) · 1{winner ≥ r}]")], ["var(--blue)", T("你选的 r", "your r")]]);
    const lines = [];
    lines.push(`<div>${T("最优保留价解 ψ(r*) = 0，得 r* = ", "The optimal reserve solves ψ(r*) = 0: r* = ")}<b>${f1(rs)}</b>${T("——注意它不含 n。", " — note that n does not appear.")}</div>`);
    const gain = revs - rev0;
    lines.push(`<div class="${gain > 0.5 ? "ok" : "warn"}">${T("n = " + n + " 时，最优保留价比不设保留价多赚 ", "With n = " + n + ", the optimal reserve earns ")}<b>${f2(gain)}</b>${T("（" + (rev0 > 0 ? (gain / rev0 * 100).toFixed(1) + "%" : "从 0 起步") + "），代价是 " + pct(Math.pow(d.F(rs), n)) + " 的概率卖不出去。", " more than no reserve (" + (rev0 > 0 ? (gain / rev0 * 100).toFixed(1) + "%" : "starting from 0") + "), at the cost of a " + pct(Math.pow(d.F(rs), n)) + " chance of no sale.")}</div>`);
    if (Math.abs(r - rs) > 3) lines.push(`<div class="bad">${T("你的 r 比 r* " + (r > rs ? "高" : "低") + " " + f1(Math.abs(r - rs)) + "：少赚 ", "Your r is " + f1(Math.abs(r - rs)) + " " + (r > rs ? "above" : "below") + " r*: you leave ")}<b>${f2(revs - rev)}</b>${T("。", " on the table.")}</div>`);
    else lines.push(`<div class="ok">${T("你的 r 已在最优附近——收入曲线在顶点处是平的，差个几块钱几乎不损失。", "Your r is near the optimum — the revenue curve is flat at its peak, so a few units off costs almost nothing.")}</div>`);
    lines.push(`<div>${T("验算：定理说收入 = 赢家虚拟价值的期望；右边的蒙特卡洛直接模拟“二价 + 保留价”的付款，两者应在抽样误差内一致。", "Check: the theorem says revenue = expected virtual value of the winner; the Monte Carlo cell simulates second-price-plus-reserve payments directly, and the two should agree up to sampling noise.")}</div>`);
    q("log1").innerHTML = lines.join("");
  }

  // ---------- ② 非对称竞拍者 ----------
  function asymCalc(Bm) {
    const N = 160, psiA = (v) => 2 * v - 100, psiB = (v) => 2 * v - Bm;
    let opt = 0, eff = 0, weakWinsLower = 0, nosale = 0, specific = 0;
    const rA = 50, rB = Bm / 2;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const a = (i + 0.5) * 100 / N, b = (j + 0.5) * Bm / N, w = 1 / (N * N);
      const pa = psiA(a), pb = psiB(b);
      opt += w * Math.max(0, pa, pb);
      eff += w * Math.min(a, b);
      if (pa <= 0 && pb <= 0) nosale += w;
      else if (pa >= pb) { if (a < b) weakWinsLower += w; }
      else if (b < a) weakWinsLower += w;
      // 二价 + 各自保留价（不再额外让分）
      const aIn = a >= rA, bIn = b >= rB;
      if (aIn && bIn) specific += w * (a > b ? Math.max(rA, b) : Math.max(rB, a));
      else if (aIn) specific += w * rA; else if (bIn) specific += w * rB;
    }
    // 二价 + 统一保留价：搜索最优 r
    const M = 90;
    const spCommon = (rr) => { let rev = 0; for (let i = 0; i < M; i++) for (let j = 0; j < M; j++) { const a = (i + 0.5) * 100 / M, b = (j + 0.5) * Bm / M; const hi = Math.max(a, b), lo = Math.min(a, b); if (hi >= rr) rev += Math.max(rr, lo) / (M * M); } return rev; };
    let bestR = 0, bestV = 0;
    for (let k = 0; k <= 60; k++) { const rr = k * Math.max(100, Bm) / 60; const v = spCommon(rr); if (v > bestV) { bestV = v; bestR = rr; } }
    return { opt, eff, weakWinsLower, nosale, specific, bestR, bestV, handicap: Bm / 2 - 50 };
  }

  function asymSvg(Bm) {
    const W = 560, H = 300, L = 60, R = 20, Tp = 22, B = 40;
    const pw = W - L - R, ph = H - Tp - B;
    const cells = 44; let rects = "";
    for (let i = 0; i < cells; i++) for (let j = 0; j < cells; j++) {
      const a = (i + 0.5) * 100 / cells, b = (j + 0.5) * Bm / cells;
      const pa = 2 * a - 100, pb = 2 * b - Bm;
      let fill = "var(--surface-2)", op = "1";
      if (pa > 0 || pb > 0) { fill = pa >= pb ? "var(--orange)" : "var(--blue)"; op = (pa >= pb ? a < b : b < a) ? "0.95" : "0.35"; }
      const x = L + i * pw / cells, y = Tp + ph - (j + 1) * ph / cells;
      rects += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(pw / cells + 0.4).toFixed(1)}" height="${(ph / cells + 0.4).toFixed(1)}" fill="${fill}" opacity="${op}"/>`;
    }
    // 有效边界 v_B = v_A
    const xm = (a) => L + a / 100 * pw, ym = (b) => Tp + ph - b / Bm * ph;
    const dEnd = Math.min(100, Bm);
    const diag = `<line x1="${xm(0)}" y1="${ym(0)}" x2="${xm(dEnd)}" y2="${ym(dEnd)}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="5 4"/>`;
    const lbl = (x, y, t, fill, anchor) => `<text x="${x}" y="${y}" font-size="11" fill="${fill}" text-anchor="${anchor || "middle"}">${t}</text>`;
    return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" font-family="Inter, system-ui, sans-serif">
      ${rects}${diag}
      <line class="axis" x1="${L}" y1="${Tp}" x2="${L}" y2="${Tp + ph}"/><line class="axis" x1="${L}" y1="${Tp + ph}" x2="${L + pw}" y2="${Tp + ph}"/>
      ${lbl(L + pw / 2, H - 6, T("A 的估值 v_A（0 → 100）", "A's value v_A (0 → 100)"), "var(--muted)")}
      <text x="14" y="${Tp + ph / 2}" font-size="11" fill="var(--muted)" text-anchor="middle" transform="rotate(-90 14 ${Tp + ph / 2})">${T("B 的估值 v_B（0 → " + Bm + "）", "B's value v_B (0 → " + Bm + ")")}</text>
      ${lbl(xm(25), ym(Bm / 4), T("流拍", "no sale"), "var(--muted)")}
      ${lbl(xm(80), ym(Bm * 0.12), T("A 得", "A wins"), "var(--ink)")}
      ${lbl(xm(20), ym(Bm * 0.9), T("B 得", "B wins"), "var(--ink)")}
      ${lbl(xm(Math.min(dEnd, 100)) - 4, ym(dEnd) - 6, T("v_B = v_A（有效边界）", "v_B = v_A (efficient line)"), "var(--ink)", "end")}
    </svg><div class="chart-legend"><span><i style="background:var(--orange)"></i>${T("A 得（深色 = A 估值更低却获胜）", "A wins (dark = A wins with the lower value)")}</span><span><i style="background:var(--blue)"></i>${T("B 得（深色 = B 估值更低却获胜）", "B wins (dark = B wins with the lower value)")}</span><span><i style="background:var(--surface-2);border:1px solid var(--line)"></i>${T("两人虚拟价值都 ≤ 0：不卖", "Both virtual values ≤ 0: keep the item")}</span></div></div>`;
  }

  function paintAsym() {
    panel.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("A ~ U[0,100] 固定；B ~ U[0, B_max]，B_max =", "A ~ U[0,100] fixed; B ~ U[0, B_max], B_max =")} <b id="${P}bm">${bmax}</b></label>
        <input class="demo-slider" type="range" min="50" max="300" step="10" value="${bmax}" id="${P}bm-in" />
        <div class="demo-meta">${T("ψ_A(v) = 2v − 100，ψ_B(v) = 2v − B_max。迈尔森：把物品给虚拟价值更高的人（且 > 0）。B 要赢需要 v_B − B_max/2 > v_A − 50，即 v_B > v_A + (B_max/2 − 50)：强者被“让分”。", "ψ_A(v) = 2v − 100, ψ_B(v) = 2v − B_max. Myerson: award to the higher virtual value (if > 0). B wins only when v_B − B_max/2 > v_A − 50, i.e. v_B > v_A + (B_max/2 − 50): the strong bidder is handicapped.")}</div>
      </div>
      <div class="demo-grid">
        <div class="demo-block"><label class="demo-label">${T("迈尔森的配置区域", "Myerson's allocation regions")}</label><div id="${P}asvg"></div></div>
        <div class="demo-block">
          <label class="demo-label">${T("四种规则的期望收入", "Expected revenue under four rules")}</label>
          <div id="${P}abars"></div>
          <div class="stat-row">
            <div class="stat"><div class="k">${T("强者的让分", "Handicap on the strong bidder")}</div><div class="v acc" id="${P}hc">–</div></div>
            <div class="stat"><div class="k">${T("弱者估值更低却获胜的概率", "P(weak bidder wins with lower value)")}</div><div class="v neg" id="${P}ineff">–</div></div>
            <div class="stat"><div class="k">${T("流拍概率", "P(no sale)")}</div><div class="v" id="${P}ans">–</div></div>
            <div class="stat"><div class="k">${T("迈尔森 vs 有效二价", "Myerson vs efficient SPA")}</div><div class="v pos" id="${P}again">–</div></div>
          </div>
          <div class="demo-log" id="${P}log2"></div>
        </div>
      </div>`;
    panel.querySelector("#" + P + "bm-in").addEventListener("input", (e) => { bmax = +e.target.value; panel.querySelector("#" + P + "bm").textContent = bmax; updateAsym(); });
    updateAsym();
  }

  function updateAsym() {
    const s = asymCalc(bmax);
    const q = (id) => panel.querySelector("#" + P + id);
    q("asvg").innerHTML = asymSvg(bmax);
    const mx = Math.max(s.opt, s.eff, s.bestV, s.specific) * 1.05;
    const bar = (lab, v, color) => `<div class="bar2"><div class="lab">${lab}</div><div class="track"><div class="fill" style="width:${(v / mx * 100).toFixed(1)}%;background:${color}"></div></div><div class="val">${f1(v)}</div></div>`;
    q("abars").innerHTML =
      bar(T("有效二价，无保留价", "SPA, no reserve"), s.eff, "var(--line)") +
      bar(T("二价 + 统一保留价 " + Math.round(s.bestR), "SPA + common reserve " + Math.round(s.bestR)), s.bestV, "var(--blue)") +
      bar(T("二价 + 各自保留价 50 / " + Math.round(bmax / 2), "SPA + own reserves 50 / " + Math.round(bmax / 2)), s.specific, "var(--green)") +
      bar(T("迈尔森（让分 + 保留价）", "Myerson (handicap + reserves)"), s.opt, "var(--orange)");
    q("hc").textContent = (s.handicap >= 0 ? "+" : "") + f1(s.handicap) + T("（B 需超 A 这么多）", " (B must beat A by this)");
    q("ineff").textContent = pct(s.weakWinsLower);
    q("ans").textContent = pct(s.nosale);
    q("again").textContent = "+" + f1(s.opt - s.eff) + " (" + (s.eff > 0 ? ((s.opt - s.eff) / s.eff * 100).toFixed(0) : "–") + "%)";
    const lines = [];
    if (Math.abs(bmax - 100) < 1) lines.push(`<div class="ok">${T("对称：让分为 0，迈尔森 = 二价 + 保留价 50，和 ① 里的 41.7 一样。低效区消失——对称时最优拍卖只在“卖不卖”上低效。", "Symmetric: zero handicap; Myerson = SPA with reserve 50, the 41.7 of tab ①. The inefficiency wedge vanishes — with symmetric bidders the optimal auction is inefficient only in whether it sells.")}</div>`);
    else lines.push(`<div class="warn">${T("非对称：为了逼强者出高价，迈尔森让弱者在估值更低时也能赢（深色楔形，概率 " + pct(s.weakWinsLower) + "）。这块楔形是“用效率买收入”的价格。", "Asymmetric: to force the strong bidder to pay more, Myerson lets the weak one win even with a lower value (the dark wedge, probability " + pct(s.weakWinsLower) + "). The wedge is the price paid in efficiency for revenue.")}</div>`);
    lines.push(`<div>${T("从有效二价到迈尔森的收入增量拆成三步：统一保留价（+" + f1(s.bestV - s.eff) + "）→ 各自保留价（+" + f1(s.specific - s.bestV) + "）→ 让分（+" + f1(s.opt - s.specific) + "）。多数钱来自保留价，让分是最后一小口。", "The gain from efficient SPA to Myerson comes in three steps: a common reserve (+" + f1(s.bestV - s.eff) + ") → bidder-specific reserves (+" + f1(s.specific - s.bestV) + ") → the handicap (+" + f1(s.opt - s.specific) + "). Most of the money is in the reserves; the handicap is the last small bite.")}</div>`);
    q("log2").innerHTML = lines.join("");
  }

  // ---------- ③ Bulow–Klemperer ----------
  function paintBK() {
    const d = dists[dk];
    panel.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("分布：", "Distribution: ")}<b>${d.name}</b>${T("（在 ① 里切换）。竞拍者人数 n =", " (switch in tab ①). Number of bidders n =")} <b id="${P}nbk">${nBK}</b></label>
        <input class="demo-slider" type="range" min="1" max="8" step="1" value="${nBK}" id="${P}nbk-in" />
      </div>
      <div class="demo-block">
        <div id="${P}bkbars"></div>
        <div class="stat-row">
          <div class="stat"><div class="k">${T("n 人 + 最优保留价", "n bidders + optimal reserve")}</div><div class="v acc" id="${P}bk1">–</div></div>
          <div class="stat"><div class="k">${T("n + 1 人 + 无保留价", "n + 1 bidders, no reserve")}</div><div class="v pos" id="${P}bk2">–</div></div>
          <div class="stat"><div class="k">${T("多一个人的溢价", "Premium of one more bidder")}</div><div class="v" id="${P}bk3">–</div></div>
          <div class="stat"><div class="k">${T("n 人 + 无保留价（基准）", "n bidders, no reserve (baseline)")}</div><div class="v" id="${P}bk0">–</div></div>
        </div>
        <div class="demo-log" id="${P}log3"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("n = 1 … 8 全表", "The full table, n = 1 … 8")}</label>
        <div id="${P}bktable"></div>
      </div>`;
    panel.querySelector("#" + P + "nbk-in").addEventListener("input", (e) => { nBK = +e.target.value; panel.querySelector("#" + P + "nbk").textContent = nBK; updateBK(); });
    updateBK();
  }

  function updateBK() {
    const d = dists[dk], rs = reserveStar(d);
    const q = (id) => panel.querySelector("#" + P + id);
    const a = revenue(d, nBK, rs), b = revenue(d, nBK + 1, 0), c = revenue(d, nBK, 0);
    const mx = Math.max(a, b, c) * 1.05;
    const bar = (lab, v, color) => `<div class="bar2"><div class="lab">${lab}</div><div class="track"><div class="fill" style="width:${(v / mx * 100).toFixed(1)}%;background:${color}"></div></div><div class="val">${f2(v)}</div></div>`;
    q("bkbars").innerHTML =
      bar(T("n，无保留", "n, no reserve"), c, "var(--line)") +
      bar(T("n，r* = " + f1(rs), "n, r* = " + f1(rs)), a, "var(--orange)") +
      bar(T("n + 1，无保留", "n + 1, no reserve"), b, "var(--blue)");
    q("bk0").textContent = f2(c); q("bk1").textContent = f2(a); q("bk2").textContent = f2(b);
    q("bk3").textContent = (b - a >= 0 ? "+" : "") + f2(b - a);
    const lines = [];
    lines.push(`<div class="${b >= a ? "ok" : "bad"}">${T("Bulow–Klemperer (1996)：只要分布“正则”（ψ 递增），n + 1 人的无保留价二价拍卖 ≥ n 人的最优拍卖。这里 " + f2(b) + " ≥ " + f2(a) + "。", "Bulow–Klemperer (1996): for any regular distribution (ψ increasing), a no-reserve second-price auction with n + 1 bidders earns at least as much as the optimal auction with n. Here " + f2(b) + " ≥ " + f2(a) + ".")}</div>`);
    lines.push(`<div>${T("聪明的规则值 " + f2(a - c) + "，多一个人值 " + f2(b - c) + "。创业者的结论：与其调保留价，不如把预算花在拉来下一个真心买家。", "The clever rule is worth " + f2(a - c) + "; one more bidder is worth " + f2(b - c) + ". The founder's lesson: spend the budget on attracting the next serious buyer, not on tuning the reserve.")}</div>`);
    q("log3").innerHTML = lines.join("");
    let rows = `<table class="pm"><tr><th>n</th><th>${T("无保留", "no reserve")}</th><th>${T("最优保留价", "optimal reserve")}</th><th>${T("n + 1，无保留", "n + 1, no reserve")}</th></tr>`;
    for (let k = 1; k <= 8; k++) {
      const x = revenue(d, k, 0), y = revenue(d, k, rs), z = revenue(d, k + 1, 0);
      rows += `<tr><th>${k}</th><td>${f2(x)}</td><td class="${k === nBK ? "hl" : ""}">${f2(y)}</td><td class="${k === nBK ? "hl" : ""}">${f2(z)}</td></tr>`;
    }
    q("bktable").innerHTML = rows + "</table>";
  }

  // ---------- 标签切换 ----------
  root.querySelectorAll("#" + P + "tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.t;
    root.querySelectorAll("#" + P + "tabs button").forEach((x) => x.classList.toggle("on", x === b));
    if (tab === "psi") paintPsi(); else if (tab === "asym") paintAsym(); else paintBK();
  }));
  paintPsi();
}
