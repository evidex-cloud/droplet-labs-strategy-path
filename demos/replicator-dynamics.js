// 交互演示：复制者动态模拟器——两策略对称博弈（鹰鸽 / 猎鹿 / 囚徒困境 / 协调）的群体份额随时间演化，
// 相线图标出所有静止点并判定稳定/不稳定，按两个条件检查 ESS；第二个标签页是三策略石头剪刀布的循环（含收益扰动）。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 状态 ----------
  const presets = {
    hd:    { name: T("鹰鸽博弈", "Hawk–dove"), s: [T("鹰", "Hawk"), T("鸽", "Dove")] },
    stag:  { name: T("猎鹿博弈", "Stag hunt"), s: [T("猎鹿", "Stag"), T("猎兔", "Hare")], m: [[4, 0], [3, 3]] },
    pd:    { name: T("囚徒困境", "Prisoner's dilemma"), s: [T("合作", "Cooperate"), T("背叛", "Defect")], m: [[3, 0], [5, 1]] },
    coord: { name: T("协调博弈", "Coordination"), s: [T("标准 A", "Standard A"), T("标准 B", "Standard B")], m: [[3, 0], [0, 1]] },
  };
  let tab = "two";
  let cur = "hd";
  let V = 4, C = 6;
  let names = [...presets.hd.s];
  let m = hdMatrix(V, C);      // m[i][j] = 行玩家用策略 i 对上策略 j 的收益（对称博弈只需一份）
  let x0 = 0.2;                // 策略 1 的初始份额
  let speed = 1;               // 选择强度（每期步长）
  let eps = 0;                 // 石头剪刀布：胜利收益扰动
  let dist = 0.3;              // 石头剪刀布：初始离中心的距离
  const PER = 100, PER3 = 200;

  function hdMatrix(v, c) { return [[(v - c) / 2, v], [0, v / 2]]; }
  const fmt = (x) => (Math.abs(x - Math.round(x)) < 1e-9 ? String(Math.round(x)) : x.toFixed(2).replace(/\.?0+$/, ""));

  // ---------- 骨架 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧬 复制者动态：比平均更好的策略扩张，更差的收缩", "🧬 Replicator dynamics: strategies above average grow, below average shrink")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="rd-tabs">
          <button class="on" data-tab="two">${T("两策略：鹰鸽 / 猎鹿 / 囚徒 / 协调", "Two strategies: hawk–dove / stag hunt / PD / coordination")}</button>
          <button data-tab="rps">${T("三策略：石头剪刀布", "Three strategies: rock–paper–scissors")}</button>
        </div>
      </div>

      <div id="rd-two">
        <div class="demo-block">
          <label class="demo-label">${T("预设博弈", "Preset games")}</label>
          <div class="demo-btns" id="rd-presets">
            ${Object.entries(presets).map(([k, p]) => `<button class="demo-btn ${k === cur ? "active" : ""}" data-preset="${k}">${p.name}</button>`).join("")}
          </div>
        </div>
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("对称收益矩阵（行 = 我用的策略，列 = 对手的策略，格子 = 我的收益；可直接改）", "Symmetric payoff matrix (row = my strategy, column = opponent's, cell = my payoff; edit freely)")}</label>
            <div id="rd-matrix"></div>
            <div class="demo-row" id="rd-hd-row">
              <label class="demo-label">${T("鹰鸽：资源价值 V =", "Hawk–dove: value of the resource V =")} <b id="rd-V">${V}</b></label>
              <input class="demo-slider" type="range" min="1" max="10" step="1" value="${V}" id="rd-V-in" />
              <label class="demo-label">${T("鹰鸽：打架成本 C =", "Hawk–dove: cost of fighting C =")} <b id="rd-C">${C}</b></label>
              <input class="demo-slider" type="range" min="1" max="12" step="1" value="${C}" id="rd-C-in" />
            </div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("策略 1 的初始份额 x(0) =", "Initial share of strategy 1, x(0) =")} <b id="rd-x0">${x0.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0.01" max="0.99" step="0.01" value="${x0}" id="rd-x0-in" />
            <label class="demo-label">${T("选择强度（每期步长；越大演化越快）=", "Selection strength (step per period; larger = faster) =")} <b id="rd-speed">${speed.toFixed(1)}</b></label>
            <input class="demo-slider" type="range" min="0.2" max="2" step="0.1" value="${speed}" id="rd-speed-in" />
            <div class="demo-log" id="rd-log"></div>
          </div>
        </div>
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("群体里策略 1 的份额 x(t)，100 期", "Share of strategy 1 in the population, x(t), over 100 periods")}</label>
            <div id="rd-chart1"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("相线：增长率 ẋ = x(1−x)(f₁−f₂) 对 x（圆点 = 静止点：绿稳定 / 红不稳定 / 灰中性）", "Phase line: growth rate ẋ = x(1−x)(f₁−f₂) against x (dots = rest points: green stable / red unstable / grey neutral)")}</label>
            <div id="rd-chart2"></div>
          </div>
        </div>
        <div class="stat-row">
          <div class="stat"><div class="k">${T("演化稳定策略（ESS）", "Evolutionarily stable strategy")}</div><div class="v acc" id="rd-ess">–</div></div>
          <div class="stat"><div class="k">${T("静止点", "Rest points")}</div><div class="v" id="rd-rest">–</div></div>
          <div class="stat"><div class="k">${T("落到哪个稳定点", "Converges to")}</div><div class="v" id="rd-to">–</div></div>
          <div class="stat"><div class="k">${T("离稳定点 1% 以内所需期数", "Periods to within 1% of it")}</div><div class="v" id="rd-time">–</div></div>
        </div>
      </div>

      <div id="rd-rps" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("石头剪刀布：赢 = 1 + ε，输 = −1，平 = 0。扰动 ε =", "Rock–paper–scissors: win = 1 + ε, lose = −1, tie = 0. Perturbation ε =")} <b id="rd-eps">${eps.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="-0.5" max="0.5" step="0.05" value="${eps}" id="rd-eps-in" />
            <label class="demo-label">${T("初始点离中心 (⅓,⅓,⅓) 的距离 =", "Initial distance from the centre (⅓,⅓,⅓) =")} <b id="rd-dist">${dist.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0.02" max="0.6" step="0.02" value="${dist}" id="rd-dist-in" />
            <div id="rd-matrix3"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("三种策略的份额，200 期", "Shares of the three strategies over 200 periods")}</label>
            <div id="rd-chart3"></div>
            <div class="demo-log" id="rd-log3"></div>
          </div>
        </div>
        <div class="stat-row">
          <div class="stat"><div class="k">${T("演化稳定策略（ESS）", "Evolutionarily stable strategy")}</div><div class="v acc" id="rd-ess3">–</div></div>
          <div class="stat"><div class="k">${T("内点静止点 (⅓,⅓,⅓)", "Interior rest point (⅓,⅓,⅓)")}</div><div class="v" id="rd-rest3">–</div></div>
          <div class="stat"><div class="k">${T("一个循环约多少期", "Periods per cycle (approx.)")}</div><div class="v" id="rd-cyc3">–</div></div>
          <div class="stat"><div class="k">${T("振幅：最后 50 期离中心的最大距离", "Amplitude: max distance from centre, last 50 periods")}</div><div class="v" id="rd-d3">–</div></div>
        </div>
      </div>

      <p class="demo-tip">${T(
        "先看鹰鸽博弈：把 C 从 6 拖到 12，再把 x(0) 拖到 0.05 或 0.95——不管从哪里出发，鹰的份额都会落到 <strong>V/C</strong>（相线上的绿点），这就是一个混合的 ESS，没有人在“计算”它。再切到猎鹿博弈：把 x(0) 放在 0.74 和 0.76，两条轨迹朝相反方向走——门槛 3/4 就是风险占优的分水岭，也是“合作需要多少启动人群”的答案。最后切到石头剪刀布：ε = 0 时三条线永远绕圈，ε > 0 才收敛，ε < 0 越转越大——纳什均衡存在，但没有一条演化路径能“到达”它。",
        "Start with hawk–dove: drag C from 6 to 12, then drag x(0) to 0.05 or 0.95 — from any start the hawk share settles at <strong>V/C</strong> (the green dot on the phase line). That is a mixed ESS, and nobody is computing it. Switch to the stag hunt: put x(0) at 0.74 and then 0.76 and watch the two paths go opposite ways — the 3/4 threshold is the risk-dominance watershed, and the answer to “how large a seed population does cooperation need?” Finally, rock–paper–scissors: at ε = 0 the three lines circle forever, at ε > 0 they converge, at ε < 0 they spiral outward — a Nash equilibrium exists, but no evolutionary path reaches it."
      )}</p>
    </div>`;

  // ---------- 两策略：数学 ----------
  function analyze() {
    const a = m[0][0], b = m[0][1], c = m[1][0], d = m[1][1];
    const f1 = (x) => a * x + b * (1 - x);
    const f2 = (x) => c * x + d * (1 - x);
    const delta = (x) => f1(x) - f2(x);
    const g = (x) => x * (1 - x) * delta(x);
    const K = (a - c) + (d - b);
    const rest = [];
    // x = 0：全是策略 2；稳定当且仅当策略 1 在其中吃亏 (b < d)
    rest.push({ x: 0, st: b < d ? 1 : b > d ? -1 : 0 });
    let xs = null;
    if (K !== 0) { const cand = (d - b) / K; if (cand > 0 && cand < 1) xs = cand; }
    if (xs != null) rest.push({ x: xs, st: K < 0 ? 1 : -1 });
    rest.push({ x: 1, st: a > c ? 1 : a < c ? -1 : 0 });
    // ESS 判定（对称 2×2）
    const ess = [];
    const ess1 = a > c || (a === c && b > d);
    const ess2 = d > b || (d === b && c > a);
    if (ess1) ess.push({ kind: "pure", i: 0 });
    if (ess2) ess.push({ kind: "pure", i: 1 });
    if (xs != null && K < 0) ess.push({ kind: "mixed", x: xs });
    return { a, b, c, d, f1, f2, delta, g, K, rest, xs, ess, ess1, ess2 };
  }

  function simulate(A) {
    const S = Math.max(1, Math.abs(A.a), Math.abs(A.b), Math.abs(A.c), Math.abs(A.d));
    const h = speed / S;
    const xs = [x0];
    let x = x0;
    for (let t = 0; t < PER; t++) {
      const k1 = A.g(x), k2 = A.g(x + h * k1 / 2), k3 = A.g(x + h * k2 / 2), k4 = A.g(x + h * k3);
      x = x + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6;
      if (x < 0) x = 0; if (x > 1) x = 1;
      xs.push(x);
    }
    return xs;
  }

  // ---------- 两策略：绘制 ----------
  function paintMatrix() {
    const cell = (i, j) => `<td><input class="pm-in" data-i="${i}" data-j="${j}" value="${fmt(m[i][j])}" aria-label="payoff" /></td>`;
    root.querySelector("#rd-matrix").innerHTML = `<table class="pm">
      <tr><th></th><th>${T("对手：", "vs ")}${names[0]}</th><th>${T("对手：", "vs ")}${names[1]}</th></tr>
      <tr><th><span class="p1">${names[0]}</span></th>${cell(0, 0)}${cell(0, 1)}</tr>
      <tr><th><span class="p2">${names[1]}</span></th>${cell(1, 0)}${cell(1, 1)}</tr>
    </table>`;
    root.querySelectorAll("#rd-matrix input").forEach((inp) => {
      inp.addEventListener("change", () => {
        const v = parseFloat(inp.value);
        if (!isFinite(v)) { inp.value = fmt(m[+inp.dataset.i][+inp.dataset.j]); return; }
        m[+inp.dataset.i][+inp.dataset.j] = v;
        cur = null;
        root.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
        paintTwo();
      });
    });
    root.querySelector("#rd-hd-row").style.display = cur === "hd" ? "" : "none";
  }

  function stName(st) { return st > 0 ? T("稳定", "stable") : st < 0 ? T("不稳定", "unstable") : T("中性", "neutral"); }

  function paintTwo() {
    const A = analyze();
    const xs = simulate(A);
    paintMatrix();

    // 图 1：x(t) + 静止点水平线
    const fns = [{ f: (t) => xs[Math.min(PER, Math.max(0, Math.round(t)))], cls: "line" }];
    for (const r of A.rest) fns.push({ f: () => r.x, cls: r.st > 0 ? "line4" : r.st < 0 ? "line3" : "line2" });
    const c1 = lineChart({ fns, lo: 0, hi: PER, samples: PER, xlabel: T("期数 t", "period t"), forceZero: true, uid: "rdx" });
    root.querySelector("#rd-chart1").innerHTML = chartBlock(c1, [["var(--orange)", T("x(t)：", "x(t): ") + names[0] + T("的份额", " share")], ["var(--green)", T("稳定静止点", "stable rest point")], ["var(--red)", T("不稳定静止点", "unstable rest point")]]);

    // 图 2：相线 ẋ 对 x，注入静止点圆点
    const W = 560, H = 280;
    const c2 = lineChart({ fns: [{ f: A.g, cls: "line" }], lo: 0, hi: 1, samples: 100, xlabel: T("x = 策略 1 的份额", "x = share of strategy 1"), forceZero: true, uid: "rdph", W, H });
    const xMap = (x) => 50 + x * (W - 64);
    const yMap = (y) => (H - 32) - (y - c2.ymin) / (c2.ymax - c2.ymin) * (H - 48);
    let dots = "";
    for (const r of A.rest) {
      const col = r.st > 0 ? "var(--green)" : r.st < 0 ? "var(--red)" : "var(--muted)";
      dots += `<circle cx="${xMap(r.x).toFixed(1)}" cy="${yMap(0).toFixed(1)}" r="6" fill="${col}" stroke="var(--surface)" stroke-width="1.5"/>`;
      dots += `<text class="lbl" x="${xMap(r.x).toFixed(1)}" y="${(yMap(0) - 11).toFixed(1)}" text-anchor="middle" style="fill:${col};font-weight:700">${fmt(+r.x.toFixed(3))}</text>`;
    }
    // 流向箭头：在两个静止点之间画 ẋ 的符号方向
    const pts = [0, ...A.rest.map((r) => r.x), 1].filter((v, i, arr) => arr.indexOf(v) === i).sort((p, q) => p - q);
    for (let i = 0; i + 1 < pts.length; i++) {
      const mid = (pts[i] + pts[i + 1]) / 2, dir = Math.sign(A.g(mid));
      if (!dir) continue;
      const px = xMap(mid), py = yMap(0) + 14;
      dots += `<text class="lbl" x="${px.toFixed(1)}" y="${py.toFixed(1)}" text-anchor="middle" style="fill:var(--orange-ink);font-size:13px">${dir > 0 ? "→" : "←"}</text>`;
    }
    c2.svg = c2.svg.replace("</svg>", dots + "</svg>");
    root.querySelector("#rd-chart2").innerHTML = chartBlock(c2, [["var(--orange)", "ẋ"], ["var(--green)", T("稳定", "stable")], ["var(--red)", T("不稳定", "unstable")]]);

    // 统计
    const stable = A.rest.filter((r) => r.st > 0);
    const xe = xs[PER];
    let to = null;
    if (stable.length) to = stable.reduce((best, r) => (Math.abs(r.x - xe) < Math.abs(best.x - xe) ? r : best), stable[0]);
    let tt = null;
    if (to) { for (let t = 0; t <= PER; t++) if (Math.abs(xs[t] - to.x) <= 0.01) { tt = t; break; } }
    const essTxt = A.ess.length === 0 ? T("无", "none")
      : A.ess.map((e) => (e.kind === "pure" ? names[e.i] : T("混合 x* = ", "mixed x* = ") + e.x.toFixed(3))).join(T("；", "; "));
    root.querySelector("#rd-ess").textContent = essTxt;
    root.querySelector("#rd-rest").textContent = A.rest.map((r) => fmt(+r.x.toFixed(3))).join(", ");
    root.querySelector("#rd-to").textContent = to ? fmt(+to.x.toFixed(3)) + T("（" + (Math.abs(xe - to.x) <= 0.01 ? "已到" : "未到") + "）", " (" + (Math.abs(xe - to.x) <= 0.01 ? "reached" : "not yet") + ")") : T("无稳定点", "no stable point");
    const tEl = root.querySelector("#rd-time");
    tEl.textContent = tt == null ? T("> 100 期", "> 100 periods") : tt + T(" 期", "");
    tEl.className = "v " + (tt == null ? "neg" : "pos");

    // 日志：静止点 + ESS 两条件
    const L = [];
    L.push(`<div>${T("适应度", "Fitness")}${T("：", ": ")}f₁(x) = ${fmt(A.a)}·x + ${fmt(A.b)}·(1−x)${T("，", ", ")}f₂(x) = ${fmt(A.c)}·x + ${fmt(A.d)}·(1−x)${T("；差额", "; difference")} f₁−f₂ = ${fmt(A.a - A.c)}·x + ${fmt(A.b - A.d)}·(1−x)${T("。", ".")}</div>`);
    L.push(`<div>${T("静止点（ẋ = 0）", "Rest points (ẋ = 0)")}${T("：", ": ")}${A.rest.map((r) => `<b>${fmt(+r.x.toFixed(3))}</b> ${T("（", "(")}${stName(r.st)}${T("）", ")")}`).join(T("；", "; "))}${A.xs == null ? T("——没有内点静止点：一种策略在任何群体里都不比另一种差。", " — no interior rest point: one strategy is never worse than the other in any population.") : ""}</div>`);
    // 条件检查
    const chk = (ok) => (ok ? "✓" : "✗");
    L.push(`<div class="${A.ess1 ? "ok" : "bad"}">${T("候选：全体用", "Candidate: everyone plays ")}<b>${names[0]}</b>${T("。条件 1（是对称纳什均衡）", ". Condition 1 (symmetric Nash): ")}E(1,1) = ${fmt(A.a)} ≥ E(2,1) = ${fmt(A.c)} ${chk(A.a >= A.c)}${A.a === A.c ? T("；条件 2（打平时对变异者更狠）", "; condition 2 (beats the mutant against itself when tied): ") + `E(1,2) = ${fmt(A.b)} > E(2,2) = ${fmt(A.d)} ${chk(A.b > A.d)}` : A.a > A.c ? T("（严格，条件 2 自动满足）", " (strict, so condition 2 is automatic)") : ""}${T(" → ", " → ")}${A.ess1 ? T("是 ESS", "ESS") : T("不是 ESS", "not an ESS")}</div>`);
    L.push(`<div class="${A.ess2 ? "ok" : "bad"}">${T("候选：全体用", "Candidate: everyone plays ")}<b>${names[1]}</b>${T("。条件 1（是对称纳什均衡）", ". Condition 1 (symmetric Nash): ")}E(2,2) = ${fmt(A.d)} ≥ E(1,2) = ${fmt(A.b)} ${chk(A.d >= A.b)}${A.d === A.b ? T("；条件 2", "; condition 2: ") + `E(2,1) = ${fmt(A.c)} > E(1,1) = ${fmt(A.a)} ${chk(A.c > A.a)}` : A.d > A.b ? T("（严格，条件 2 自动满足）", " (strict, so condition 2 is automatic)") : ""}${T(" → ", " → ")}${A.ess2 ? T("是 ESS", "ESS") : T("不是 ESS", "not an ESS")}</div>`);
    if (A.xs != null) {
      const mixedEss = A.K < 0;
      L.push(`<div class="${mixedEss ? "ok" : "warn"}">${T("候选：混合 x* = ", "Candidate: mixed x* = ")}<b>${A.xs.toFixed(3)}</b>${T("。条件 1 自动满足（两种纯策略在 x* 处收益相等，都是最优反应）；条件 2：E(x*,q) − E(q,q) = ", ". Condition 1 holds automatically (both pure strategies earn the same at x*, so both are best responses); condition 2: E(x*,q) − E(q,q) = ")}${fmt(-A.K)}·(q − x*)² ${mixedEss ? T("> 0 对所有 q ≠ x* ✓ → 是 ESS（群体从任何起点都会回到 x*）", "> 0 for all q ≠ x* ✓ → ESS (the population returns to x* from any start)") : T("< 0 ✗ → 是纳什均衡但不是 ESS：任何一点扰动都会把群体推向某个纯策略——这就是“NE ⊄ ESS”的例子", "< 0 ✗ → a Nash equilibrium but not an ESS: any nudge sends the population to one of the pure strategies — the textbook case of a NE that is not an ESS")}</div>`);
    }
    if (cur === "hd") L.push(`<div>${T("鹰鸽：V/C = ", "Hawk–dove: V/C = ")}${fmt(V)}/${fmt(C)} = <b>${(V / C).toFixed(3)}</b>${V < C ? T("，与混合 x* 一致——鹰的份额落在 V/C。", ", which is exactly the mixed x* — the hawk share settles at V/C.") : T("（≥ 1）：资源比打架更值钱，鹰是纯 ESS，鸽子灭绝。", " (≥ 1): the prize is worth more than the fight, so hawk is a pure ESS and doves go extinct.")}</div>`);
    root.querySelector("#rd-log").innerHTML = L.join("");
  }

  // ---------- 三策略：石头剪刀布 ----------
  function rpsMatrix() { const w = 1 + eps; return [[0, -1, w], [w, 0, -1], [-1, w, 0]]; }
  function simulate3() {
    const A = rpsMatrix();
    const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
    const F = (x) => { const fx = A.map((row) => dot(row, x)); const fb = dot(x, fx); return x.map((xi, i) => xi * (fx[i] - fb)); };
    const add = (x, k, s) => x.map((v, i) => v + s * k[i]);
    const h = 0.25;
    let x = [1 / 3 + dist, 1 / 3 - dist / 2, 1 / 3 - dist / 2];
    const out = [[x[0]], [x[1]], [x[2]]];
    for (let t = 0; t < PER3; t++) {
      const k1 = F(x), k2 = F(add(x, k1, h / 2)), k3 = F(add(x, k2, h / 2)), k4 = F(add(x, k3, h));
      x = x.map((v, i) => v + h * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]) / 6);
      x = x.map((v) => Math.max(0, v)); const s = x[0] + x[1] + x[2]; x = x.map((v) => v / s);
      out[0].push(x[0]); out[1].push(x[1]); out[2].push(x[2]);
    }
    return out;
  }

  function paintRps() {
    root.querySelector("#rd-eps").textContent = eps.toFixed(2);
    root.querySelector("#rd-dist").textContent = dist.toFixed(2);
    const A = rpsMatrix();
    const nm = [T("石头", "Rock"), T("剪刀", "Scissors"), T("布", "Paper")];
    // 矩阵：石头 vs 剪刀赢；行 = 我的策略
    root.querySelector("#rd-matrix3").innerHTML = `<table class="pm">
      <tr><th></th>${nm.map((n) => `<th>${T("对手：", "vs ")}${n}</th>`).join("")}</tr>
      ${[0, 1, 2].map((i) => `<tr><th>${nm[i]}</th>${[0, 1, 2].map((j) => {
        // 我们的 A：行 i 对列 j。索引 0=石头,1=剪刀,2=布 时，石头胜剪刀、剪刀胜布、布胜石头
        const v = A[i][j];
        return `<td class="${v > 0 ? "hl" : ""}">${fmt(v)}</td>`;
      }).join("")}</tr>`).join("")}
    </table>`;
    const out = simulate3();
    const idx = (t) => Math.min(PER3, Math.max(0, Math.round(t)));
    const c3 = lineChart({ fns: [{ f: (t) => out[0][idx(t)], cls: "line" }, { f: (t) => out[1][idx(t)], cls: "line2" }, { f: (t) => out[2][idx(t)], cls: "line3" }, { f: () => 1 / 3, cls: "line4" }], lo: 0, hi: PER3, samples: PER3, xlabel: T("期数 t", "period t"), forceZero: true, uid: "rdrps" });
    root.querySelector("#rd-chart3").innerHTML = chartBlock(c3, [["var(--orange)", nm[0]], ["var(--blue)", nm[1]], ["var(--red)", nm[2]], ["var(--green)", "⅓"]]);
    // 周期：x₁ 向上穿过 1/3 的平均间隔
    const cross = [];
    for (let t = 1; t <= PER3; t++) if (out[0][t - 1] < 1 / 3 && out[0][t] >= 1 / 3) cross.push(t);
    let cyc = null;
    if (cross.length >= 2) cyc = (cross[cross.length - 1] - cross[0]) / (cross.length - 1);
    // 振幅：前 50 期与后 50 期离中心的最大距离（闭合环上的欧氏距离本身会起伏，取最大值才公平）
    const distAt = (t) => Math.sqrt(Math.pow(out[0][t] - 1 / 3, 2) + Math.pow(out[1][t] - 1 / 3, 2) + Math.pow(out[2][t] - 1 / 3, 2));
    let d0 = 0, dT = 0;
    for (let t = 0; t <= 50; t++) d0 = Math.max(d0, distAt(t));
    for (let t = PER3 - 50; t <= PER3; t++) dT = Math.max(dT, distAt(t));
    const isEss = eps > 0;
    root.querySelector("#rd-ess3").textContent = isEss ? T("(⅓,⅓,⅓)", "(⅓,⅓,⅓)") : T("无", "none");
    root.querySelector("#rd-rest3").textContent = eps > 0 ? T("稳定（螺旋收敛）", "stable (spirals in)") : eps < 0 ? T("不稳定（螺旋外扩）", "unstable (spirals out)") : T("中性（闭合环）", "neutral (closed orbits)");
    root.querySelector("#rd-cyc3").textContent = cyc ? cyc.toFixed(1) : "–";
    const dEl = root.querySelector("#rd-d3");
    dEl.textContent = dT.toFixed(3) + T("（最初 50 期 ", " (first 50: ") + d0.toFixed(3) + T("）", ")");
    dEl.className = "v " + (dT < d0 - 0.01 ? "pos" : dT > d0 + 0.01 ? "neg" : "");
    const L = [];
    L.push(`<div>${T("唯一的纳什均衡是 (⅓,⅓,⅓)：三种策略在那里收益相同。", "The unique Nash equilibrium is (⅓,⅓,⅓): all three strategies earn the same there.")}</div>`);
    L.push(`<div>${T("ESS 条件 2：E(p,q) − E(q,q) = ε·(3·Σq² − 1)/6，而 Σq² ≥ ⅓（仅在 q = p 时取等）。", "ESS condition 2: E(p,q) − E(q,q) = ε·(3·Σq² − 1)/6, and Σq² ≥ ⅓ with equality only at q = p.")}</div>`);
    if (eps > 0) L.push(`<div class="ok">${T("ε > 0：差额对所有 q ≠ p 为正 → (⅓,⅓,⅓) 是 ESS，轨迹螺旋收敛。", "ε > 0: the difference is positive for every q ≠ p → (⅓,⅓,⅓) is an ESS and the path spirals inward.")}</div>`);
    else if (eps === 0) L.push(`<div class="warn">${T("ε = 0：差额恒为 0，条件 2 不严格成立 → 是纳什均衡，不是 ESS。复制者动态永远绕圈，振幅不变——正是西内尔沃与莱夫利 1996 年在侧斑蜥蜴身上看到的三色循环。", "ε = 0: the difference is identically 0, so condition 2 fails to hold strictly → Nash equilibrium, not an ESS. The replicator dynamics circle forever at constant amplitude — the three-colour cycle Sinervo and Lively saw in side-blotched lizards in 1996.")}</div>`);
    else L.push(`<div class="bad">${T("ε < 0：差额为负 → 不是 ESS，中心不稳定，轨迹越转越靠近边界，群体在“几乎全是某一种”之间轮流。", "ε < 0: the difference is negative → not an ESS; the centre is unstable and the path spirals out toward the boundary, the population lurching between near-monocultures.")}</div>`);
    root.querySelector("#rd-log3").innerHTML = L.join("");
  }

  // ---------- 事件 ----------
  root.querySelectorAll("#rd-tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.tab;
    root.querySelectorAll("#rd-tabs button").forEach((q) => q.classList.toggle("on", q === b));
    root.querySelector("#rd-two").style.display = tab === "two" ? "" : "none";
    root.querySelector("#rd-rps").style.display = tab === "rps" ? "" : "none";
    if (tab === "rps") paintRps(); else paintTwo();
  }));
  root.querySelectorAll("[data-preset]").forEach((btn) => btn.addEventListener("click", () => {
    cur = btn.dataset.preset;
    const p = presets[cur];
    names = [...p.s];
    m = cur === "hd" ? hdMatrix(V, C) : p.m.map((r) => [...r]);
    root.querySelectorAll("[data-preset]").forEach((b) => b.classList.toggle("active", b === btn));
    paintTwo();
  }));
  const onHd = () => {
    V = +root.querySelector("#rd-V-in").value; C = +root.querySelector("#rd-C-in").value;
    root.querySelector("#rd-V").textContent = V; root.querySelector("#rd-C").textContent = C;
    cur = "hd"; names = [...presets.hd.s]; m = hdMatrix(V, C);
    root.querySelectorAll("[data-preset]").forEach((b) => b.classList.toggle("active", b.dataset.preset === "hd"));
    paintTwo();
  };
  root.querySelector("#rd-V-in").addEventListener("input", onHd);
  root.querySelector("#rd-C-in").addEventListener("input", onHd);
  root.querySelector("#rd-x0-in").addEventListener("input", (e) => { x0 = +e.target.value; root.querySelector("#rd-x0").textContent = x0.toFixed(2); paintTwo(); });
  root.querySelector("#rd-speed-in").addEventListener("input", (e) => { speed = +e.target.value; root.querySelector("#rd-speed").textContent = speed.toFixed(1); paintTwo(); });
  root.querySelector("#rd-eps-in").addEventListener("input", (e) => { eps = +e.target.value; paintRps(); });
  root.querySelector("#rd-dist-in").addEventListener("input", (e) => { dist = +e.target.value; paintRps(); });

  paintTwo();
}
