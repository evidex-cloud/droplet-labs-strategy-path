// 交互演示：最优反应查找器——(1) 离散：可编辑 n×m 收益矩阵，自动圈出行玩家/列玩家的最优反应与纯策略纳什均衡，
// 并用“A 对 B 的 X 的最优反应是 Y，因为……”把每个均衡讲一遍；(2) 连续：古诺双寡头的两条最优反应线，
// 交点就是均衡；“摸索调整”按钮从任意起点轮流做最优反应，看它怎么一步步爬到交点。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "brf-";

  // ---------- 离散部分的数据 ----------
  // 每个预设：rows/cols 策略名，m[r][c] = [行玩家收益, 列玩家收益]
  const presets = {
    coord: {
      name: T("标准之战（2 个均衡）", "Standards war (2 equilibria)"),
      rows: [T("标准 A", "Standard A"), T("标准 B", "Standard B")],
      cols: [T("标准 A", "Standard A"), T("标准 B", "Standard B")],
      m: [[[3, 1], [0, 0]], [[0, 0], [1, 3]]],
    },
    pd: {
      name: T("囚徒困境（占优）", "Prisoner's dilemma (dominance)"),
      rows: [T("合作", "Cooperate"), T("背叛", "Defect")],
      cols: [T("合作", "Cooperate"), T("背叛", "Defect")],
      m: [[[3, 3], [0, 5]], [[5, 0], [1, 1]]],
    },
    rps: {
      name: T("石头剪刀布（无纯策略均衡）", "Rock–paper–scissors (no pure NE)"),
      rows: [T("石头", "Rock"), T("剪刀", "Scissors"), T("布", "Paper")],
      cols: [T("石头", "Rock"), T("剪刀", "Scissors"), T("布", "Paper")],
      m: [[[0, 0], [1, -1], [-1, 1]], [[-1, 1], [0, 0], [1, -1]], [[1, -1], [-1, 1], [0, 0]]],
    },
    three: {
      name: T("3×3：唯一的“中间”均衡", "3×3: a unique middle equilibrium"),
      rows: [T("激进", "Aggressive"), T("稳健", "Moderate"), T("保守", "Cautious")],
      cols: [T("激进", "Aggressive"), T("稳健", "Moderate"), T("保守", "Cautious")],
      m: [[[4, 1], [2, 2], [1, 4]], [[2, 2], [3, 3], [2, 2]], [[1, 4], [2, 2], [4, 1]]],
    },
    entry: {
      name: T("2×3：进入者 vs 在位者", "2×3: entrant vs incumbent"),
      rows: [T("进入", "Enter"), T("不进入", "Stay out")],
      cols: [T("打价格战", "Price war"), T("默许", "Accommodate"), T("扩产", "Expand")],
      m: [[[-2, 0], [2, 2], [-1, 1]], [[0, 4], [0, 4], [0, 3]]],
    },
  };

  let rows = [...presets.coord.rows], cols = [...presets.coord.cols];
  let m = presets.coord.m.map((r) => r.map((c) => [...c]));
  let tab = "discrete";

  // ---------- 连续部分（古诺）的状态 ----------
  let a = 100, c1 = 10, c2 = 10;
  let tatLog = [];

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🎯 最优反应查找器：先圈最优反应，再找“两个点都在”的格子；或者看两条线在哪里交叉", "🎯 The best-response finder: circle the best responses, find the cell with both dots — or watch two lines cross")}</div>
      <div class="demo-row" style="margin-bottom:10px">
        <div class="demo-seg" id="${P}seg">
          <button class="on" data-tab="discrete">${T("离散：收益矩阵", "Discrete: payoff matrix")}</button>
          <button data-tab="continuous">${T("连续：古诺双寡头", "Continuous: Cournot duopoly")}</button>
        </div>
      </div>

      <div id="${P}discrete">
        <div class="demo-block">
          <label class="demo-label">${T("矩阵大小", "Matrix size")}</label>
          <div class="demo-btns" id="${P}sizes">
            <button class="demo-btn active" data-size="2x2">2×2</button>
            <button class="demo-btn" data-size="3x3">3×3</button>
            <button class="demo-btn" data-size="2x3">2×3</button>
          </div>
          <label class="demo-label">${T("预设博弈", "Preset games")}</label>
          <div class="demo-btns" id="${P}presets">
            ${Object.entries(presets).map(([k, p]) => `<button class="demo-btn ${k === "coord" ? "active" : ""}" data-preset="${k}">${p.name}</button>`).join("")}
          </div>
        </div>
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("收益矩阵（前一个数是行玩家 A 的，后一个是列玩家 B 的；直接改数字）", "Payoff matrix (first number is row player A's, second is column player B's; edit any number)")}</label>
            <div id="${P}matrix"></div>
            <div class="pm-legend"><span><i style="background:var(--blue)"></i>${T("A 的最优反应（固定该列）", "A's best response (given that column)")}</span><span><i style="background:var(--red)"></i>${T("B 的最优反应（固定该行）", "B's best response (given that row)")}</span><span><i style="background:var(--orange);border-radius:2px"></i>${T("两个点都在 = 纯策略纳什均衡", "Both dots = pure Nash equilibrium")}</span></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("推理过程", "The reasoning")}</label>
            <div class="demo-log" id="${P}log"></div>
          </div>
        </div>
      </div>

      <div id="${P}continuous" style="display:none">
        <div class="demo-grid-3">
          <div class="demo-block">
            <label class="demo-label">${T("市场规模 a（需求 P = a − Q）=", "Market size a (demand P = a − Q) =")} <b id="${P}a-v">${a}</b></label>
            <input class="demo-slider" type="range" min="60" max="140" step="1" value="${a}" id="${P}a" />
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("企业 1 的单位成本 c₁ =", "Firm 1's unit cost c₁ =")} <b id="${P}c1-v">${c1}</b></label>
            <input class="demo-slider" type="range" min="0" max="60" step="1" value="${c1}" id="${P}c1" />
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("企业 2 的单位成本 c₂ =", "Firm 2's unit cost c₂ =")} <b id="${P}c2-v">${c2}</b></label>
            <input class="demo-slider" type="range" min="0" max="60" step="1" value="${c2}" id="${P}c2" />
          </div>
        </div>
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("两条最优反应线：横轴 q₁，纵轴 q₂", "Two best-response lines: q₁ on the x-axis, q₂ on the y-axis")}</label>
            <div id="${P}chart"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("摸索调整（tâtonnement）：从起点出发，两家轮流做最优反应", "Tâtonnement: from a starting point, the two firms take turns best-responding")}</label>
            <div class="demo-btns">
              <button class="demo-btn" id="${P}tat0">${T("从 (0, 0) 出发", "Start at (0, 0)")}</button>
              <button class="demo-btn" id="${P}tatM">${T("从垄断产量出发", "Start at monopoly output")}</button>
              <button class="demo-btn" id="${P}tatR">${T("随机起点", "Random start")}</button>
            </div>
            <div class="demo-log" id="${P}tat"></div>
          </div>
        </div>
        <div class="stat-row">
          <div class="stat"><div class="k">${T("均衡产量 q₁*", "Equilibrium q₁*")}</div><div class="v acc" id="${P}q1">–</div></div>
          <div class="stat"><div class="k">${T("均衡产量 q₂*", "Equilibrium q₂*")}</div><div class="v acc" id="${P}q2">–</div></div>
          <div class="stat"><div class="k">${T("市场价格 P*", "Market price P*")}</div><div class="v" id="${P}p">–</div></div>
          <div class="stat"><div class="k">${T("利润 π₁ / π₂", "Profits π₁ / π₂")}</div><div class="v" id="${P}pi">–</div></div>
        </div>
      </div>

      <p class="demo-tip">${T(
        "看什么：<strong>矩阵里，一个格子要同时有蓝点和红点才是纳什均衡</strong>——蓝点是“固定这一列时 A 的最好一行”，红点是“固定这一行时 B 的最好一列”。切到石头剪刀布，会发现没有一个格子两点齐全：纯策略均衡不存在（阶段 1.4 的混合策略会补上）。切到连续那一页：<strong>均衡就是两条最优反应线的交点</strong>——拖动市场规模和成本，看交点怎么移动；再按“摸索调整”，看两家企业怎么轮流回应、一步步逼近交点。",
        "What to look for: <strong>in the matrix, a cell is a Nash equilibrium only when it has both a blue dot and a red dot</strong> — blue marks A's best row given that column, red marks B's best column given that row. Switch to rock–paper–scissors and no cell has both: no pure equilibrium exists (Stage 1.4's mixed strategies fill the gap). On the continuous tab, <strong>the equilibrium is where the two best-response lines cross</strong> — drag market size and costs and watch the crossing move; then press tâtonnement to see the two firms respond in turn and creep toward it."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + P + id);
  const fmt = (x) => (Number.isInteger(x) ? String(x) : (+x.toFixed(2)).toString());

  // ---------- 离散：求解 ----------
  function solve() {
    const R = m.length, C = m[0].length;
    const brA = m.map((r) => r.map(() => false)), brB = m.map((r) => r.map(() => false));
    for (let c = 0; c < C; c++) {
      const mx = Math.max(...m.map((r) => r[c][0]));
      for (let r = 0; r < R; r++) if (m[r][c][0] === mx) brA[r][c] = true;
    }
    for (let r = 0; r < R; r++) {
      const mx = Math.max(...m[r].map((cell) => cell[1]));
      for (let c = 0; c < C; c++) if (m[r][c][1] === mx) brB[r][c] = true;
    }
    const ne = [];
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (brA[r][c] && brB[r][c]) ne.push([r, c]);
    // 严格占优策略（若有）
    const domA = [...Array(R).keys()].find((r) => [...Array(R).keys()].every((r2) => r2 === r || m[r].every((_, c) => m[r][c][0] > m[r2][c][0])));
    const domB = [...Array(C).keys()].find((c) => [...Array(C).keys()].every((c2) => c2 === c || m.every((row) => row[c][1] > row[c2][1])));
    return { brA, brB, ne, domA, domB };
  }

  function paintMatrix(s) {
    const R = m.length, C = m[0].length;
    const cell = (r, c) => {
      const isNe = s.ne.some(([x, y]) => x === r && y === c);
      const cls = [isNe ? "hl" : "", s.brA[r][c] ? "br" : "", s.brB[r][c] ? "br2" : ""].join(" ").trim();
      return `<td class="${cls}"><input class="pm-in" data-r="${r}" data-c="${c}" data-p="0" value="${fmt(m[r][c][0])}" aria-label="A payoff" />, <input class="pm-in" data-r="${r}" data-c="${c}" data-p="1" value="${fmt(m[r][c][1])}" aria-label="B payoff" /></td>`;
    };
    let html = `<table class="pm"><tr><th></th>${cols.map((n) => `<th><span class="p2">B</span>${T("：", ": ")}${n}</th>`).join("")}</tr>`;
    for (let r = 0; r < R; r++) html += `<tr><th><span class="p1">A</span>${T("：", ": ")}${rows[r]}</th>${[...Array(C).keys()].map((c) => cell(r, c)).join("")}</tr>`;
    html += "</table>";
    $("matrix").innerHTML = html;
    root.querySelectorAll("#" + P + "matrix input").forEach((inp) => {
      inp.addEventListener("change", () => {
        const v = parseFloat(inp.value);
        const r = +inp.dataset.r, c = +inp.dataset.c, p = +inp.dataset.p;
        if (!isFinite(v)) { inp.value = fmt(m[r][c][p]); return; }
        m[r][c][p] = v;
        root.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
        paintDiscrete();
      });
    });
  }

  function paintLog(s) {
    const R = m.length, C = m[0].length;
    const lines = [];
    const others = (arr, i) => arr.filter((_, k) => k !== i);
    // 逐列解释 A 的最优反应，逐行解释 B 的最优反应
    for (let c = 0; c < C; c++) {
      const best = [...Array(R).keys()].filter((r) => s.brA[r][c]);
      const payoffs = m.map((r) => r[c][0]);
      lines.push(`<div>${T("若 B 选", "If B plays")} <b>${cols[c]}</b>${T("，A 的最优反应是", ", A's best response is")} <b>${best.map((r) => rows[r]).join(T(" 或 ", " or "))}</b>${T("，因为", " because")} ${fmt(payoffs[best[0]])} ≥ ${others(payoffs, best[0]).map(fmt).join(", ")}${T("。", ".")}</div>`);
    }
    for (let r = 0; r < R; r++) {
      const best = [...Array(C).keys()].filter((c) => s.brB[r][c]);
      const payoffs = m[r].map((cell) => cell[1]);
      lines.push(`<div>${T("若 A 选", "If A plays")} <b>${rows[r]}</b>${T("，B 的最优反应是", ", B's best response is")} <b>${best.map((c) => cols[c]).join(T(" 或 ", " or "))}</b>${T("，因为", " because")} ${fmt(payoffs[best[0]])} ≥ ${others(payoffs, best[0]).map(fmt).join(", ")}${T("。", ".")}</div>`);
    }
    if (s.domA != null) lines.push(`<div class="ok">A ${T("有严格占优策略", "has a strictly dominant strategy")}${T("：", ": ")}<b>${rows[s.domA]}</b>${T("（阶段 1.2 的方法在这里就够用）。", " (Stage 1.2's method already settles A's choice).")}</div>`);
    if (s.domB != null) lines.push(`<div class="ok">B ${T("有严格占优策略", "has a strictly dominant strategy")}${T("：", ": ")}<b>${cols[s.domB]}</b>${T("。", ".")}</div>`);
    if (s.domA == null && s.domB == null) lines.push(`<div class="warn">${T("没有人有占优策略——占优分析在这里无能为力，只能靠最优反应互相咬合来找均衡。", "Nobody has a dominant strategy — dominance says nothing here; only mutually consistent best responses can find the equilibrium.")}</div>`);
    if (s.ne.length === 0) lines.push(`<div class="bad">${T("没有纯策略纳什均衡：每个格子里都有一个人想单方面改变。纳什定理保证混合策略均衡一定存在（阶段 1.4）。", "No pure-strategy Nash equilibrium: in every cell someone wants to deviate. Nash's theorem guarantees a mixed-strategy equilibrium exists (Stage 1.4).")}</div>`);
    else {
      lines.push(`<div class="ok"><b>${T("纯策略纳什均衡", "Pure Nash equilibrium")}${s.ne.length > 1 ? T("（" + s.ne.length + " 个）", " (" + s.ne.length + ")") : ""}${T("：", ": ")}</b>${s.ne.map(([r, c]) => `(${rows[r]}, ${cols[c]}) = (${fmt(m[r][c][0])}, ${fmt(m[r][c][1])})`).join(T("；", "; "))}</div>`);
      for (const [r, c] of s.ne) {
        lines.push(`<div>${T("检查", "Check")} (${rows[r]}, ${cols[c]})${T("：A 若单方面改，收益从", ": if A deviates alone, payoff goes from")} ${fmt(m[r][c][0])} ${T("变成", "to")} ${others(m.map((row) => row[c][0]), r).map(fmt).join(" / ")}${T("；B 若单方面改，从", "; if B deviates alone, from")} ${fmt(m[r][c][1])} ${T("变成", "to")} ${others(m[r].map((cell) => cell[1]), c).map(fmt).join(" / ")}${T("——没有人能靠单方面改变获益。", " — nobody gains by moving alone.")}</div>`);
      }
      if (s.ne.length > 1) lines.push(`<div class="warn">${T("多个均衡：纳什的定义不告诉你会落到哪一个——这是阶段 2.2 聚焦点与阶段 2.4 风险占优要回答的问题。", "Multiple equilibria: Nash's definition does not say which one will be played — that is the question for Stage 2.2 (focal points) and Stage 2.4 (risk dominance).")}</div>`);
    }
    $("log").innerHTML = lines.join("");
  }

  function paintDiscrete() { const s = solve(); paintMatrix(s); paintLog(s); }

  function loadPreset(k) {
    const p = presets[k];
    rows = [...p.rows]; cols = [...p.cols];
    m = p.m.map((r) => r.map((c) => [...c]));
    root.querySelectorAll("[data-preset]").forEach((b) => b.classList.toggle("active", b.dataset.preset === k));
    const size = m.length + "x" + m[0].length;
    root.querySelectorAll("[data-size]").forEach((b) => b.classList.toggle("active", b.dataset.size === size));
    paintDiscrete();
  }

  function resize(size) {
    const [R, C] = size.split("x").map(Number);
    const gen = (n, zh, e) => [...Array(n).keys()].map((i) => T(zh + (i + 1), e + (i + 1)));
    rows = gen(R, "行 ", "Row "); cols = gen(C, "列 ", "Col ");
    // 保留已有的数字，新格子补 0
    m = [...Array(R).keys()].map((r) => [...Array(C).keys()].map((c) => (m[r] && m[r][c]) ? [...m[r][c]] : [0, 0]));
    root.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
    root.querySelectorAll("[data-size]").forEach((b) => b.classList.toggle("active", b.dataset.size === size));
    paintDiscrete();
  }

  root.querySelectorAll("[data-preset]").forEach((b) => b.addEventListener("click", () => loadPreset(b.dataset.preset)));
  root.querySelectorAll("[data-size]").forEach((b) => b.addEventListener("click", () => resize(b.dataset.size)));

  // ---------- 连续：古诺 ----------
  const br1 = (q2) => Math.max(0, (a - c1 - q2) / 2);
  const br2 = (q1) => Math.max(0, (a - c2 - q1) / 2);
  function equilibrium() {
    // 内点解；若某家产量为负则它退出，另一家做垄断
    let q1 = (a - 2 * c1 + c2) / 3, q2 = (a - 2 * c2 + c1) / 3;
    if (q2 < 0) { q2 = 0; q1 = Math.max(0, (a - c1) / 2); }
    if (q1 < 0) { q1 = 0; q2 = Math.max(0, (a - c2) / 2); }
    const Pr = a - q1 - q2;
    return { q1, q2, P: Pr, pi1: (Pr - c1) * q1, pi2: (Pr - c2) * q2 };
  }

  function paintCont() {
    $("a-v").textContent = a; $("c1-v").textContent = c1; $("c2-v").textContent = c2;
    const e = equilibrium();
    const hi = Math.max(20, a - Math.min(c1, c2));
    const res = lineChart({
      fns: [
        { f: (q1) => Math.max(0, a - c1 - 2 * q1), cls: "line" },   // 企业 1 的最优反应，改写成 q2 关于 q1
        { f: (q1) => br2(q1), cls: "line2" },                        // 企业 2 的最优反应
      ],
      lo: 0, hi, xlabel: "q₁", markerX: e.q1, markerLabel: "q₁* = " + fmt(+e.q1.toFixed(1)), forceZero: true, uid: P + "ch",
    });
    $("chart").innerHTML = chartBlock(res, [["var(--orange)", T("企业 1 的最优反应 q₁ = (a − c₁ − q₂)/2", "Firm 1's best response q₁ = (a − c₁ − q₂)/2")], ["var(--blue)", T("企业 2 的最优反应 q₂ = (a − c₂ − q₁)/2", "Firm 2's best response q₂ = (a − c₂ − q₁)/2")]]);
    $("q1").textContent = fmt(+e.q1.toFixed(1));
    $("q2").textContent = fmt(+e.q2.toFixed(1));
    $("p").textContent = fmt(+e.P.toFixed(1));
    $("pi").textContent = fmt(Math.round(e.pi1)) + " / " + fmt(Math.round(e.pi2));
    paintTat();
  }

  function tatonnement(q1, q2) {
    const e = equilibrium();
    tatLog = [`<div>${T("起点", "Start")}${T("：", ": ")}q₁ = ${fmt(+q1.toFixed(1))}, q₂ = ${fmt(+q2.toFixed(1))}</div>`];
    let k = 0;
    while (k < 40) {
      const n1 = br1(q2);
      tatLog.push(`<div>${T("第", "Step")} ${k + 1}${T(" 步：企业 1 看到 q₂ = ", ": firm 1 sees q₂ = ")}${fmt(+q2.toFixed(1))}${T("，最优反应 q₁ = (", ", best-responds q₁ = (")}${a} − ${c1} − ${fmt(+q2.toFixed(1))})/2 = <b>${fmt(+n1.toFixed(1))}</b></div>`);
      q1 = n1;
      const n2 = br2(q1);
      tatLog.push(`<div>${T("第", "Step")} ${k + 2}${T(" 步：企业 2 看到 q₁ = ", ": firm 2 sees q₁ = ")}${fmt(+q1.toFixed(1))}${T("，最优反应 q₂ = (", ", best-responds q₂ = (")}${a} − ${c2} − ${fmt(+q1.toFixed(1))})/2 = <b>${fmt(+n2.toFixed(1))}</b></div>`);
      const done = Math.abs(n2 - q2) < 0.05 && Math.abs(n1 - q1) < 0.05;
      q2 = n2; k += 2;
      if (done) break;
    }
    tatLog.push(`<div class="ok">${T("收敛到", "Converged to")} (${fmt(+q1.toFixed(1))}, ${fmt(+q2.toFixed(1))})${T("，与解出来的交点", "; the solved crossing is")} (${fmt(+e.q1.toFixed(1))}, ${fmt(+e.q2.toFixed(1))}) ${T("一致——各自对对方做最优反应、又不再有人想动的点，就是纳什均衡。", "— the point where each best-responds to the other and nobody moves again is the Nash equilibrium.")}</div>`);
    tatLog.push(`<div class="warn">${T("注意：这里线性需求下的轮流反应恰好收敛（每步误差减半）。三家以上或斜率更陡时，同样的过程可能震荡不收敛——“均衡存在”与“过程会到达均衡”是两回事。", "Caveat: with linear demand, alternating responses happen to converge (the error halves each step). With three or more firms, or steeper slopes, the same process can oscillate — 'an equilibrium exists' and 'the process reaches it' are different claims.")}</div>`);
    paintTat();
  }
  function paintTat() { $("tat").innerHTML = tatLog.length ? tatLog.join("") : `<div>${T("按上面的按钮开始。", "Press a button above to start.")}</div>`; }

  ["a", "c1", "c2"].forEach((k) => $(k).addEventListener("input", (ev) => {
    const v = +ev.target.value;
    if (k === "a") a = v; else if (k === "c1") c1 = v; else c2 = v;
    tatLog = [];
    paintCont();
  }));
  $("tat0").addEventListener("click", () => tatonnement(0, 0));
  $("tatM").addEventListener("click", () => tatonnement(Math.max(0, (a - c1) / 2), 0));
  $("tatR").addEventListener("click", () => tatonnement(Math.random() * (a - c1), Math.random() * (a - c2)));

  // ---------- 分段切换 ----------
  root.querySelectorAll("#" + P + "seg button").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.tab;
    root.querySelectorAll("#" + P + "seg button").forEach((x) => x.classList.toggle("on", x === b));
    $("discrete").style.display = tab === "discrete" ? "" : "none";
    $("continuous").style.display = tab === "continuous" ? "" : "none";
  }));

  paintDiscrete();
  paintCont();
}
