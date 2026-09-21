// 交互演示：双边定价实验室——三个标签页。
// ① 双边定价：两侧需求 n_A = a − p_A + α n_B，n_B = b − p_B + β n_A（解线性不动点），拖 p_A / p_B 或一键网格搜索最优价，
//    对比“对称价 / 分边定价 / 最优双边价”，画利润随 p_A 的曲线（看补贴为何最优）。
// ② 倾覆与多归属：两个平台 40 期采用动态，网络效应 / 多归属成本 / 差异化三根滑块，看市场是倾覆还是共存。
// ③ 抽成率：卖家弹性 + 脱媒阈值，画平台收入随抽成率的曲线并标出天花板。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "tsp-";

  // ---------- 状态 ----------
  const S = {
    tab: "price",
    // 标签 1
    alpha: 0.2, beta: 0.8, c: 10, a: 100, b: 100, pA: 28, pB: 82,
    // 标签 2
    nu: 2.5, mh: 0.8, diff: 0.3, s0: 0.55, freeMH: false,
    // 标签 3
    eps: 2.0, tstar: 0.25,
  };

  const f0 = (x) => (Math.abs(x) >= 1000 ? Math.round(x).toLocaleString("en-US") : Math.round(x).toString());
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1).replace(/\.0$/, "");
  const pct = (x) => Math.round(x * 100) + "%";

  // ---------- 标签 1 的数学 ----------
  // 不动点：n_A = (a − p_A + α(b − p_B)) / (1 − αβ)，n_B = (b − p_B + β(a − p_A)) / (1 − αβ)
  function participation(pA, pB, s = S) {
    const D = 1 - s.alpha * s.beta;
    if (D <= 0.02) return null;
    const u = s.a - pA, v = s.b - pB;
    const nA = (u + s.alpha * v) / D, nB = (v + s.beta * u) / D;
    return { nA, nB, D };
  }
  function profit(pA, pB, s = S) {
    const r = participation(pA, pB, s);
    if (!r) return -Infinity;
    const nA = Math.max(0, r.nA), nB = Math.max(0, r.nB);
    return (pA - s.c) * nA + (pB - s.c) * nB;
  }
  // 网格搜索最优价（粗网格 → 细化）
  function solveOptimal(s = S) {
    let best = { pA: s.c, pB: s.c, pi: -Infinity };
    for (let pA = -200; pA <= 300; pA += 2) for (let pB = -200; pB <= 300; pB += 2) {
      const pi = profit(pA, pB, s);
      if (pi > best.pi) best = { pA, pB, pi };
    }
    for (let pA = best.pA - 2; pA <= best.pA + 2; pA += 0.1) for (let pB = best.pB - 2; pB <= best.pB + 2; pB += 0.1) {
      const pi = profit(pA, pB, s);
      if (pi > best.pi) best = { pA, pB, pi };
    }
    return best;
  }
  // 对称价：两侧同价，取最优水平
  function solveSymmetric(s = S) {
    let best = { p: s.c, pi: -Infinity };
    for (let p = -100; p <= 300; p += 0.5) { const pi = profit(p, p, s); if (pi > best.pi) best = { p, pi }; }
    return best;
  }
  // 分边定价：每一侧当成独立的垄断市场，把另一侧的人数当作给定（忽略自己这侧给对方带来的价值）
  function solveSiloed(s = S) {
    let nA = 50, nB = 50, pA = s.c, pB = s.c;
    for (let i = 0; i < 400; i++) {
      pA = (s.a + s.alpha * nB + s.c) / 2;
      pB = (s.b + s.beta * nA + s.c) / 2;
      const r = participation(pA, pB, s);
      if (!r) break;
      nA = Math.max(0, r.nA); nB = Math.max(0, r.nB);
    }
    return { pA, pB, pi: profit(pA, pB, s) };
  }

  // ---------- 标签 2 的数学：40 期采用动态 ----------
  // 两类用户各占一半：一类偏好平台 1（差异化 d），一类偏好平台 2。每期 λ 的用户重新选主平台（logit），
  // 主平台之外若另一平台的网络价值 ν·s 超过多归属成本 m，就顺手也加入（多归属）。
  function simulateTipping(s = S) {
    const lam = 0.35, tau = 0.25, m = s.freeMH ? 0 : s.mh;
    const sig = (x) => 1 / (1 + Math.exp(-x / tau));
    let s1 = s.s0, s2 = 1 - s.s0;
    const path1 = [s1], path2 = [s2];
    for (let t = 0; t < 40; t++) {
      const gap = s.nu * (s1 - s2);
      const p1type1 = sig(gap + 2 * s.diff), p1type2 = sig(gap - 2 * s.diff);
      const P1 = 0.5 * p1type1 + 0.5 * p1type2, P2 = 1 - P1;
      const add1 = P2 * sig(s.nu * s1 - m - s.diff), add2 = P1 * sig(s.nu * s2 - m - s.diff);
      const t1 = P1 + add1, t2 = P2 + add2;
      s1 = (1 - lam) * s1 + lam * t1; s2 = (1 - lam) * s2 + lam * t2;
      path1.push(s1); path2.push(s2);
    }
    const hi = Math.max(s1, s2), lo = Math.min(s1, s2);
    const tipped = hi >= 0.85 && lo <= 0.15;
    const multi = Math.max(0, s1 + s2 - 1);
    return { path1, path2, tipped, multi, s1, s2 };
  }

  // ---------- 标签 3 的数学：抽成率 ----------
  // 卖家留存 n(t) = (1 − t)^ε；超过脱媒阈值 t* 后，每高出 1 个百分点再流失 1/w 的卖家（线下成交）。
  function sellers(t, s = S) {
    const base = Math.pow(Math.max(0, 1 - t), s.eps);
    const w = 0.12;
    const leak = t <= s.tstar ? 1 : Math.max(0, 1 - (t - s.tstar) / w);
    return base * leak;
  }
  const revenue = (t, s = S) => 1000 * t * sellers(t, s);
  function bestTake(s = S) {
    let best = { t: 0, r: -1 };
    for (let t = 0; t <= 0.9; t += 0.005) { const r = revenue(t, s); if (r > best.r) best = { t, r }; }
    return best;
  }

  // ---------- 骨架 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("⚖️ 双边定价实验室：谁付钱、谁被补贴、市场会不会倾覆", "⚖️ Two-sided pricing lab: who pays, who gets subsidized, and does the market tip")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="${P}tabs">
          <button data-tab="price" class="on">${T("① 双边定价", "① Two-sided pricing")}</button>
          <button data-tab="tip">${T("② 倾覆与多归属", "② Tipping & multi-homing")}</button>
          <button data-tab="take">${T("③ 抽成率", "③ Take rate")}</button>
        </div>
      </div>
      <div id="${P}pane"></div>
      <div class="demo-block">
        <label class="demo-label">${T("总览", "Overview")}</label>
        <div class="stat-row">
          <div class="stat"><div class="k">${T("最优价格 (p_A, p_B)", "Optimal prices (p_A, p_B)")}</div><div class="v acc" id="${P}s-opt">–</div></div>
          <div class="stat"><div class="k">${T("被补贴的一侧", "Subsidized side")}</div><div class="v" id="${P}s-sub">–</div></div>
          <div class="stat"><div class="k">${T("最优利润", "Optimal profit")}</div><div class="v" id="${P}s-pi">–</div></div>
          <div class="stat"><div class="k">${T("市场倾覆？", "Tipped?")}</div><div class="v" id="${P}s-tip">–</div></div>
          <div class="stat"><div class="k">${T("抽成率天花板", "Take-rate ceiling")}</div><div class="v" id="${P}s-take">–</div></div>
        </div>
      </div>
      <p class="demo-tip">${T(
        "先在 ① 里把 <strong>β</strong>（每个 A 用户给 B 侧带来的价值）一路推高：看 p_A 什么时候变成<strong>负数</strong>——平台开始<em>付钱</em>请 A 侧来，因为 B 侧愿意为 A 的在场付更多；再对比“对称价”少赚了多少。然后到 ② 把多归属成本调高、差异化调低，看 50/50 的共存怎么滑向赢家通吃；点“让多归属免费”，倾覆立刻消失。最后在 ③ 拖脱媒阈值：抽成率的天花板不在利润最大化的公式里，而在卖家绕过你的那一刻。",
        "In ① push <strong>β</strong> (the value each A user brings to side B) upward and watch p_A turn <strong>negative</strong> — the platform starts <em>paying</em> side A to show up, because side B will pay more for their presence; then compare how much a symmetric price leaves on the table. In ② raise multi-homing cost and lower differentiation to watch a 50/50 coexistence slide into winner-take-all; click “make multi-homing free” and the tipping vanishes. In ③ drag the disintermediation threshold: the ceiling on your take rate is not in the profit-maximizing formula — it is the moment sellers route around you."
      )}</p>
    </div>`;

  const pane = root.querySelector("#" + P + "pane");
  const $ = (id) => root.querySelector("#" + P + id);

  // ---------- 标签 1 ----------
  function paintPrice() {
    pane.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("跨边外部性与成本", "Cross-group externalities and cost")}</label>
          <div class="demo-row"><span>α${T("（每个 B 用户给 A 带来的价值）", " (value each B user brings to A)")} = <b id="${P}v-alpha">${S.alpha.toFixed(2)}</b></span></div>
          <input class="demo-slider" type="range" min="0" max="1.4" step="0.05" value="${S.alpha}" id="${P}in-alpha" />
          <div class="demo-row"><span>β${T("（每个 A 用户给 B 带来的价值）", " (value each A user brings to B)")} = <b id="${P}v-beta">${S.beta.toFixed(2)}</b></span></div>
          <input class="demo-slider" type="range" min="0" max="1.4" step="0.05" value="${S.beta}" id="${P}in-beta" />
          <div class="demo-row"><span>c${T("（每个用户的服务成本）", " (cost per user served)")} = <b id="${P}v-c">${S.c}</b></span></div>
          <input class="demo-slider" type="range" min="0" max="60" step="1" value="${S.c}" id="${P}in-c" />
          <div class="demo-row"><span>${T("A 侧基础需求 a", "Base demand on side A, a")} = <b id="${P}v-a">${S.a}</b>${T("；B 侧基础需求 b", "; side B, b")} = <b id="${P}v-b">${S.b}</b></span></div>
          <input class="demo-slider" type="range" min="40" max="160" step="5" value="${S.a}" id="${P}in-a" />
          <input class="demo-slider" type="range" min="40" max="160" step="5" value="${S.b}" id="${P}in-b" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("平台的价格（可以是负数 = 补贴）", "The platform's prices (negative = subsidy)")}</label>
          <div class="demo-row"><span>p_A = <b id="${P}v-pA">${f1(S.pA)}</b></span></div>
          <input class="demo-slider" type="range" min="-100" max="200" step="1" value="${S.pA}" id="${P}in-pA" />
          <div class="demo-row"><span>p_B = <b id="${P}v-pB">${f1(S.pB)}</b></span></div>
          <input class="demo-slider" type="range" min="-100" max="200" step="1" value="${S.pB}" id="${P}in-pB" />
          <div class="demo-btns"><button class="demo-btn" id="${P}btn-solve">${T("求最优价格（网格搜索）", "Solve optimal prices (grid search)")}</button><button class="demo-btn" id="${P}btn-sym">${T("设成对称价", "Set symmetric price")}</button></div>
          <div class="demo-log" id="${P}log1"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("三种定价规则的比较（同一套 α、β、c）", "Three pricing rules compared (same α, β, c)")}</label>
        <div class="cmp cmp-3" id="${P}cmp"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("利润随 p_A 变化（p_B 固定在最优值）", "Profit as p_A varies (p_B held at its optimum)")}</label>
        <div id="${P}chart1"></div>
      </div>`;

    const bind = (key, id, fmt) => {
      $("in-" + id).addEventListener("input", (e) => { S[key] = +e.target.value; $("v-" + id).textContent = fmt(S[key]); updatePrice(); });
    };
    bind("alpha", "alpha", (x) => x.toFixed(2)); bind("beta", "beta", (x) => x.toFixed(2)); bind("c", "c", f0);
    bind("a", "a", f0); bind("b", "b", f0); bind("pA", "pA", f1); bind("pB", "pB", f1);
    $("btn-solve").addEventListener("click", () => {
      const o = solveOptimal();
      S.pA = Math.round(o.pA * 10) / 10; S.pB = Math.round(o.pB * 10) / 10;
      $("in-pA").value = S.pA; $("in-pB").value = S.pB; $("v-pA").textContent = f1(S.pA); $("v-pB").textContent = f1(S.pB);
      updatePrice();
    });
    $("btn-sym").addEventListener("click", () => {
      const o = solveSymmetric();
      S.pA = S.pB = Math.round(o.p * 10) / 10;
      $("in-pA").value = S.pA; $("in-pB").value = S.pB; $("v-pA").textContent = f1(S.pA); $("v-pB").textContent = f1(S.pB);
      updatePrice();
    });
    updatePrice();
  }

  function updatePrice() {
    const log = $("log1");
    const r = participation(S.pA, S.pB);
    if (!r) {
      log.innerHTML = `<div class="bad">${T("αβ ≥ 1：正反馈太强，线性需求没有有限的不动点——每多一个 A 用户带来的 B 用户又带来更多 A 用户，无限放大。把 α 或 β 调低。", "αβ ≥ 1: the feedback loop is too strong for linear demand to have a finite fixed point — every extra A user brings B users who bring more A users, without end. Lower α or β.")}</div>`;
      $("cmp").innerHTML = ""; $("chart1").innerHTML = "";
      paintStats(null);
      return;
    }
    const nA = Math.max(0, r.nA), nB = Math.max(0, r.nB);
    const pi = (S.pA - S.c) * nA + (S.pB - S.c) * nB;
    const opt = solveOptimal(), sym = solveSymmetric(), silo = solveSiloed();
    const ro = participation(opt.pA, opt.pB);
    const lines = [];
    lines.push(`<div>${T("参与人数（解不动点）：", "Participation (solving the fixed point): ")}n_A = <b>${f1(nA)}</b>${T("，", ", ")}n_B = <b>${f1(nB)}</b>${T("；乘数 1/(1−αβ) = ", "; multiplier 1/(1−αβ) = ")}<b>${(1 / r.D).toFixed(2)}</b></div>`);
    lines.push(`<div>${T("利润 = (p_A − c)·n_A + (p_B − c)·n_B = ", "Profit = (p_A − c)·n_A + (p_B − c)·n_B = ")}<b>${f0(pi)}</b>${pi < opt.pi - 0.5 ? T("（离最优还差 ", " (short of the optimum by ") + f0(opt.pi - pi) + T("）", ")") : T("（这就是最优）", " (this is the optimum)")}</div>`);
    if (S.pA < 0 || S.pB < 0) lines.push(`<div class="warn">${T("当前有一侧价格为负：平台在付钱请这一侧来。它不是慈善，是因为另一侧愿为他们的在场付更多。", "One side's price is negative: the platform is paying that side to join. Not charity — the other side pays more for their presence.")}</div>`);
    if (opt.pA < 0 || opt.pB < 0) lines.push(`<div class="ok">${T("最优解里有负价格：", "The optimum contains a negative price: ")}${opt.pA < 0 ? "p_A* = " + f1(opt.pA) : "p_B* = " + f1(opt.pB)}${T("——补贴一侧是利润最大化的选择，不是让步。", " — subsidizing one side is the profit-maximizing choice, not a concession.")}</div>`);
    // 阿姆斯特朗式分解：p_A* = c − β(p_B* − c) + (1−αβ)·n_A*
    if (ro) {
      const ext = S.beta * (opt.pB - S.c), mk = r.D * Math.max(0, ro.nA);
      lines.push(`<div>${T("拆开 p_A*：成本 ", "Decompose p_A*: cost ")}${f0(S.c)} − ${T("给 B 侧带来的边际利润 ", "margin delivered to side B ")}β(p_B* − c) = ${f1(ext)} + ${T("垄断加成 ", "monopoly markup ")}(1−αβ)·n_A* = ${f1(mk)} ⇒ <b>${f1(S.c - ext + mk)}</b></div>`);
    }
    log.innerHTML = lines.join("");

    const cell = (title, pA, pB, pi2, hl) => {
      const rr = participation(pA, pB);
      const na = rr ? Math.max(0, rr.nA) : 0, nb = rr ? Math.max(0, rr.nB) : 0;
      const sub = pA < 0 ? T("A 侧被倒贴", "A is paid") : pB < 0 ? T("B 侧被倒贴", "B is paid") : pA < S.c || pB < S.c ? T("有一侧低于成本", "one side below cost") : T("两侧都高于成本", "both above cost");
      return `<div class="cmp-cell ${hl ? "hl" : "cold"}"><h5>${title}</h5><div>p_A = <b>${f1(pA)}</b>${T("，", ", ")}p_B = <b>${f1(pB)}</b></div><div>n_A = ${f1(na)}${T("，", ", ")}n_B = ${f1(nb)}</div><div>${T("利润 ", "Profit ")}<b>${f0(pi2)}</b></div><div><span class="pill ${pA < 0 || pB < 0 ? "ok" : ""}">${sub}</span></div></div>`;
    };
    $("cmp").innerHTML =
      cell(T("对称价（两侧同价，取最优水平）", "Symmetric (same price both sides, best level)"), sym.p, sym.p, sym.pi, false) +
      cell(T("分边定价（各侧当独立市场，忽略外溢）", "Siloed (each side priced alone, spillover ignored)"), silo.pA, silo.pB, silo.pi, false) +
      cell(T("最优双边价", "Optimal two-sided price"), opt.pA, opt.pB, opt.pi, true);

    const lo = Math.min(-60, opt.pA - 40), hi = Math.max(120, opt.pA + 60);
    const ch = lineChart({
      fns: [{ f: (x) => profit(x, opt.pB), cls: "line" }, { f: (x) => profit(x, sym.p), cls: "line2" }],
      lo, hi, xlabel: "p_A", markerX: opt.pA, markerLabel: "p_A* = " + f1(opt.pA), forceZero: true, uid: P + "c1",
    });
    $("chart1").innerHTML = chartBlock(ch, [["var(--orange)", T("p_B 固定在 p_B*", "p_B held at p_B*")], ["var(--blue)", T("p_B 固定在对称价", "p_B held at the symmetric price")]]);
    paintStats({ opt });
  }

  // ---------- 标签 2 ----------
  function paintTip() {
    pane.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("两个平台争夺同一群用户", "Two platforms fight for the same users")}</label>
          <div class="demo-row"><span>${T("网络效应强度 ν", "Network-effect strength ν")} = <b id="${P}v-nu">${S.nu.toFixed(1)}</b></span></div>
          <input class="demo-slider" type="range" min="0" max="4" step="0.1" value="${S.nu}" id="${P}in-nu" />
          <div class="demo-row"><span>${T("多归属成本 m（同时用两个平台的麻烦）", "Multi-homing cost m (the hassle of using both)")} = <b id="${P}v-mh">${S.mh.toFixed(1)}</b></span></div>
          <input class="demo-slider" type="range" min="0" max="4" step="0.1" value="${S.mh}" id="${P}in-mh" />
          <div class="demo-row"><span>${T("差异化 d（用户对两家的口味差别）", "Differentiation d (how much tastes differ)")} = <b id="${P}v-diff">${S.diff.toFixed(2)}</b></span></div>
          <input class="demo-slider" type="range" min="0" max="1.5" step="0.05" value="${S.diff}" id="${P}in-diff" />
          <div class="demo-row"><span>${T("平台 1 的初始份额", "Platform 1's initial share")} = <b id="${P}v-s0">${pct(S.s0)}</b></span></div>
          <input class="demo-slider" type="range" min="0.3" max="0.7" step="0.01" value="${S.s0}" id="${P}in-s0" />
          <div class="demo-btns"><button class="demo-btn ${S.freeMH ? "active" : ""}" id="${P}btn-free">${T("让多归属免费（m = 0）", "Make multi-homing free (m = 0)")}</button></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("40 期后的结果", "After 40 periods")}</label>
          <div class="demo-log" id="${P}log2"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("份额路径（含多归属用户，两条线之和可超过 100%）", "Share paths (multi-homers count on both, so the lines can sum above 100%)")}</label>
        <div id="${P}chart2"></div>
      </div>`;
    const bind = (key, id, fmt) => $("in-" + id).addEventListener("input", (e) => { S[key] = +e.target.value; $("v-" + id).textContent = fmt(S[key]); updateTip(); });
    bind("nu", "nu", (x) => x.toFixed(1)); bind("mh", "mh", (x) => x.toFixed(1)); bind("diff", "diff", (x) => x.toFixed(2)); bind("s0", "s0", pct);
    $("btn-free").addEventListener("click", () => { S.freeMH = !S.freeMH; $("btn-free").classList.toggle("active", S.freeMH); updateTip(); });
    updateTip();
  }

  function updateTip() {
    const r = simulateTipping();
    const lines = [];
    lines.push(`<div>${T("平台 1 份额 ", "Platform 1 share ")}<b>${pct(r.s1)}</b>${T("，平台 2 份额 ", ", platform 2 share ")}<b>${pct(r.s2)}</b>${T("，多归属用户 ", ", multi-homing users ")}<b>${pct(r.multi)}</b></div>`);
    if (r.tipped) lines.push(`<div class="bad"><b>${T("市场倾覆：赢家通吃。", "The market tipped: winner-take-all.")}</b> ${T("网络效应强、多归属贵、差异化弱——艾森曼–帕克–范·阿尔斯泰因 2006 的三条件同时成立。谁先过临界点谁拿走一切，初始份额里的 5 个百分点决定了结局。", "Strong network effects, costly multi-homing, weak differentiation — Eisenmann–Parker–Van Alstyne's 2006 three conditions all hold. Whoever crosses the threshold first takes everything; five points of initial share decided the ending.")}</div>`);
    else if (r.multi > 0.3) lines.push(`<div class="ok"><b>${T("共存——靠多归属。", "Coexistence — via multi-homing.")}</b> ${T("用户同时用两家，网络效应不再是排他的：每个平台都能给用户“全网”的价值。这就是 Uber 与 Lyft 能并存、而只允许单归属的市场会倾覆的原因。", "Users are on both, so the network effect is no longer exclusive: each platform can offer the whole network. This is why Uber and Lyft coexist while single-homing markets tip.")}</div>`);
    else lines.push(`<div class="ok"><b>${T("共存——靠差异化。", "Coexistence — via differentiation.")}</b> ${T("两家各守一半口味不同的用户，网络效应不足以把偏好另一家的人拉过来。份额停在中间，没有人通吃。", "Each platform keeps the half of users whose tastes favor it; the network effect is not strong enough to pull the others across. Shares settle in the middle; nobody takes all.")}</div>`);
    const gapTip = S.nu > 1.5 && S.diff < 0.5 && (S.freeMH ? 0 : S.mh) > 1.5;
    if (!r.tipped && gapTip) lines.push(`<div class="warn">${T("条件接近倾覆区，但 40 期还没走完——把初始份额再偏一点，或再等几期，结局会变。", "Conditions are near the tipping region but 40 periods did not finish the job — nudge the initial share or the dynamics a little and the ending changes.")}</div>`);
    $("log2").innerHTML = lines.join("");
    const ch = lineChart({
      fns: [
        { f: (t) => { const i = Math.round(t); return r.path1[Math.max(0, Math.min(40, i))] * 100; }, cls: "line" },
        { f: (t) => { const i = Math.round(t); return r.path2[Math.max(0, Math.min(40, i))] * 100; }, cls: "line2" },
      ],
      lo: 0, hi: 40, samples: 40, xlabel: T("期", "period"), forceZero: true, uid: P + "c2",
    });
    $("chart2").innerHTML = chartBlock(ch, [["var(--orange)", T("平台 1 份额 %", "Platform 1 share %")], ["var(--blue)", T("平台 2 份额 %", "Platform 2 share %")]]);
    paintStats({ tip: r });
  }

  // ---------- 标签 3 ----------
  function paintTake() {
    pane.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("卖家对抽成率的反应", "How sellers respond to the take rate")}</label>
          <div class="demo-row"><span>${T("卖家弹性 ε（留存 = (1 − t)^ε）", "Seller elasticity ε (retention = (1 − t)^ε)")} = <b id="${P}v-eps">${S.eps.toFixed(1)}</b></span></div>
          <input class="demo-slider" type="range" min="0.5" max="5" step="0.1" value="${S.eps}" id="${P}in-eps" />
          <div class="demo-row"><span>${T("脱媒阈值 t*（超过它，卖家开始绕过平台线下成交）", "Disintermediation threshold t* (above it sellers start routing around you)")} = <b id="${P}v-tstar">${pct(S.tstar)}</b></span></div>
          <input class="demo-slider" type="range" min="0.05" max="0.6" step="0.01" value="${S.tstar}" id="${P}in-tstar" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("结果", "Result")}</label>
          <div class="demo-log" id="${P}log3"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("平台收入随抽成率变化（1000 名卖家、每人 GMV 1）", "Platform revenue vs take rate (1,000 sellers, GMV 1 each)")}</label>
        <div id="${P}chart3"></div>
      </div>`;
    const bind = (key, id, fmt) => $("in-" + id).addEventListener("input", (e) => { S[key] = +e.target.value; $("v-" + id).textContent = fmt(S[key]); updateTake(); });
    bind("eps", "eps", (x) => x.toFixed(1)); bind("tstar", "tstar", pct);
    updateTake();
  }

  function updateTake() {
    const b = bestTake();
    const interior = 1 / (1 + S.eps);
    const lines = [];
    lines.push(`<div>${T("没有脱媒时的教科书最优抽成 1/(1+ε) = ", "Textbook optimum with no disintermediation, 1/(1+ε) = ")}<b>${pct(interior)}</b></div>`);
    lines.push(`<div>${T("实际最优抽成 = ", "Actual optimal take rate = ")}<b>${pct(b.t)}</b>${T("，收入 ", ", revenue ")}<b>${f0(b.r)}</b>${T("，留存卖家 ", ", sellers retained ")}<b>${pct(sellers(b.t))}</b></div>`);
    if (interior > S.tstar + 0.005) lines.push(`<div class="warn">${T("天花板生效：公式想收 ", "The ceiling binds: the formula wants ")}${pct(interior)}${T("，但一过 ", " but past ")}${pct(S.tstar)}${T(" 卖家就把交易搬到线下。抽成率的上限由“绕过你有多容易”决定，不由弹性决定。", " sellers move the deal offline. The cap on your take rate is set by how easy it is to route around you, not by elasticity.")}</div>`);
    else lines.push(`<div class="ok">${T("天花板没有生效：弹性本身已经把最优抽成压在阈值之下。此时提高抽成的约束是需求，不是脱媒。", "The ceiling does not bind: elasticity alone keeps the optimum below the threshold. Here the constraint on raising the take rate is demand, not disintermediation.")}</div>`);
    $("log3").innerHTML = lines.join("");
    const ch = lineChart({ fns: [{ f: (t) => revenue(t), cls: "line" }], lo: 0, hi: 0.8, xlabel: T("抽成率 t", "take rate t"), markerX: S.tstar, markerLabel: T("脱媒阈值 t* = ", "t* = ") + pct(S.tstar), forceZero: true, uid: P + "c3" });
    $("chart3").innerHTML = chartBlock(ch, [["var(--orange)", T("平台收入", "Platform revenue")]]);
    paintStats({ take: b });
  }

  // ---------- 总览统计行 ----------
  function paintStats(part) {
    const opt = (part && part.opt) || solveOptimal();
    const tip = (part && part.tip) || simulateTipping();
    const take = (part && part.take) || bestTake();
    const r = participation(opt.pA, opt.pB);
    $("s-opt").textContent = r ? "(" + f1(opt.pA) + ", " + f1(opt.pB) + ")" : "–";
    const sub = $("s-sub");
    sub.className = "v";
    if (!r) { sub.textContent = "–"; }
    else if (opt.pA < 0) { sub.textContent = T("A 侧（负价格）", "Side A (negative price)"); sub.classList.add("pos"); }
    else if (opt.pB < 0) { sub.textContent = T("B 侧（负价格）", "Side B (negative price)"); sub.classList.add("pos"); }
    else if (opt.pA < S.c) { sub.textContent = T("A 侧（低于成本）", "Side A (below cost)"); sub.classList.add("acc"); }
    else if (opt.pB < S.c) { sub.textContent = T("B 侧（低于成本）", "Side B (below cost)"); sub.classList.add("acc"); }
    else { sub.textContent = T("无（两侧都高于成本）", "None (both above cost)"); }
    $("s-pi").textContent = r ? f0(opt.pi) : "–";
    const tp = $("s-tip");
    tp.className = "v " + (tip.tipped ? "neg" : "pos");
    tp.textContent = tip.tipped ? T("是：赢家通吃", "Yes: winner-take-all") : T("否：共存", "No: coexistence");
    $("s-take").textContent = pct(Math.min(S.tstar, take.t)) + (1 / (1 + S.eps) > S.tstar + 0.005 ? T("（脱媒约束）", " (disintermediation)") : T("（需求约束）", " (demand)"));
  }

  // ---------- 标签切换 ----------
  root.querySelectorAll("#" + P + "tabs button").forEach((btn) => btn.addEventListener("click", () => {
    S.tab = btn.dataset.tab;
    root.querySelectorAll("#" + P + "tabs button").forEach((b) => b.classList.toggle("on", b === btn));
    if (S.tab === "price") paintPrice(); else if (S.tab === "tip") paintTip(); else paintTake();
  }));
  paintPrice();
}
