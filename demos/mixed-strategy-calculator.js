// 交互演示：混合策略计算器——2×2 零和/一般和收益矩阵（猜硬币、点球、稽查博弈预设），
// 用无差异条件把 p*、q* 的代数一步步算给你看；画出行玩家两个纯策略的期望收益随 q 变化的两条线（交点 = q*）；
// 拖动自己的 p/q 看对手怎么“利用”你、你比均衡少赚多少；再模拟 1,000 轮看实际频率与最长连串。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // 预设：m[idx] = [行玩家收益, 列玩家收益]，idx = r*2+c；zero=true 时列玩家收益 = −行玩家收益
  const presets = {
    penalty: {
      name: T("点球（不对称）", "Penalty kick (asymmetric)"), zero: true,
      row: T("罚球者", "Kicker"), col: T("守门员", "Keeper"),
      rows: [T("踢左", "Kick left"), T("踢右", "Kick right")], cols: [T("扑左", "Dive left"), T("扑右", "Dive right")],
      m: [[0.58, -0.58], [0.95, -0.95], [0.93, -0.93], [0.70, -0.70]],
      note: T("格子里是进球概率（罚球者想高、守门员想低）。数值形态来自 Palacios-Huerta 2003，具体数字为示意。", "Cells are scoring probabilities (kicker wants high, keeper wants low). Numbers of the kind in Palacios-Huerta 2003; exact values illustrative."),
    },
    pennies: {
      name: T("猜硬币", "Matching pennies"), zero: true,
      row: T("甲", "A"), col: T("乙", "B"),
      rows: [T("正面", "Heads"), T("反面", "Tails")], cols: [T("正面", "Heads"), T("反面", "Tails")],
      m: [[1, -1], [-1, 1], [-1, 1], [1, -1]],
      note: T("完全对称，所以均衡恰好是 50/50——这是唯一“五五开”成立的情形。", "Perfectly symmetric, so the equilibrium is exactly 50/50 — the one case where fifty-fifty is right."),
    },
    audit: {
      name: T("稽查博弈（一般和）", "Audit game (general-sum)"), zero: false,
      row: T("纳税人", "Taxpayer"), col: T("稽查员", "Auditor"),
      rows: [T("逃税", "Cheat"), T("如实", "Honest")], cols: [T("稽查", "Audit"), T("不查", "Don't")],
      m: [[-40, 50], [20, -20], [0, -10], [0, 0]],
      note: T("逃税省 20，被查到罚 40，稽查成本 10。试试把罚款改成 100，或把稽查成本改成 5，看哪个概率动了。", "Cheating saves 20, the fine is 40, an audit costs 10. Try a fine of 100, or an audit cost of 5, and watch which probability moves."),
    },
  };

  let cur = "penalty";
  let zero = presets.penalty.zero;
  let names = { row: presets.penalty.row, col: presets.penalty.col, rows: [...presets.penalty.rows], cols: [...presets.penalty.cols] };
  let m = presets.penalty.m.map((c) => [...c]);
  let userP = null, userQ = null; // null = 跟随均衡
  let lastSim = null;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🎲 混合策略计算器：你的概率由对手的无差异决定", "🎲 The mixed-strategy calculator: your probabilities are set by the opponent's indifference")}</div>
      <div class="demo-block">
        <div class="demo-row">
          <div>
            <label class="demo-label">${T("预设博弈", "Preset games")}</label>
            <div class="demo-btns" id="ms-presets">
              ${Object.entries(presets).map(([k, p]) => `<button class="demo-btn ${k === cur ? "active" : ""}" data-preset="${k}">${p.name}</button>`).join("")}
            </div>
          </div>
          <div>
            <label class="demo-label">${T("收益类型", "Payoff type")}</label>
            <div class="demo-seg" id="ms-mode">
              <button data-mode="zero" class="${zero ? "on" : ""}">${T("零和（列 = −行）", "Zero-sum (col = −row)")}</button>
              <button data-mode="general" class="${zero ? "" : "on"}">${T("一般和（两个数）", "General-sum (two numbers)")}</button>
            </div>
          </div>
        </div>
        <div class="demo-meta" id="ms-note"></div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label" id="ms-matrix-label"></label>
          <div id="ms-matrix"></div>
          <div class="pm-legend"><span><i style="background:var(--blue)"></i>${T("行玩家的最优反应", "Row player's best response")}</span><span><i style="background:var(--red)"></i>${T("列玩家的最优反应", "Column player's best response")}</span><span><i style="background:var(--orange);border-radius:2px"></i>${T("纯策略纳什均衡", "Pure Nash equilibrium")}</span></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("无差异条件的代数（一步步算）", "The indifference algebra, step by step")}</label>
          <div class="demo-log" id="ms-log"></div>
        </div>
      </div>
      <div class="stat-row" id="ms-stats"></div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label" id="ms-chart-row-label"></label>
          <div id="ms-chart-row"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label" id="ms-chart-col-label"></label>
          <div id="ms-chart-col"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("自己定概率，看对手怎么利用你", "Pick your own probabilities and see how the opponent exploits you")}</label>
        <div class="demo-grid">
          <div>
            <label class="demo-label"><span id="ms-p-lab"></span> <b id="ms-p">–</b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.01" id="ms-p-in" />
          </div>
          <div>
            <label class="demo-label"><span id="ms-q-lab"></span> <b id="ms-q">–</b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.01" id="ms-q-in" />
          </div>
        </div>
        <div class="demo-log" id="ms-exploit"></div>
        <div class="demo-btns">
          <button class="demo-btn" id="ms-eq-btn">${T("把两个滑块放回均衡值", "Reset both sliders to the equilibrium")}</button>
          <button class="demo-btn" id="ms-sim-btn">${T("按当前 p、q 模拟 1,000 轮", "Simulate 1,000 rounds at the current p, q")}</button>
        </div>
        <div id="ms-sim"></div>
      </div>
      <p class="demo-tip">${T(
        "先看点球预设：p* ≈ 0.38、q* ≈ 0.42，不是五五开。然后把“踢左 / 扑右”那格从 0.95 改成 1.00——罚球者的左脚更准了，<strong>踢左的概率 p* 却从 0.383 降到 0.354</strong>，同时守门员扑左的 q* 上升。你的概率是由对手的无差异方程决定的，不是由你的强项决定的。再把这一格改回去、把“踢左 / 扑左”改成 0.70，看 p* 反而上升。最后拖动 p 偏离均衡，看对手怎么用一个纯策略把你吃掉。",
        "Start with the penalty preset: p* ≈ 0.38 and q* ≈ 0.42, not fifty-fifty. Now change the “kick left / dive right” cell from 0.95 to 1.00 — the kicker's left foot got better, yet <strong>the kick-left probability p* falls from 0.383 to 0.354</strong> while the keeper's dive-left q* rises. Your mix is set by the opponent's indifference equation, not by your own strength. Then restore that cell and raise “kick left / dive left” to 0.70 instead: p* rises. Finally drag p away from equilibrium and watch the opponent eat you with a single pure strategy."
      )}</p>
    </div>`;

  const A = (r, c) => m[r * 2 + c][0];
  const B = (r, c) => (zero ? -m[r * 2 + c][0] : m[r * 2 + c][1]);
  const fmt = (x, d) => {
    if (!isFinite(x)) return "–";
    const s = x.toFixed(d == null ? 2 : d);
    return s.replace(/\.?0+$/, "").replace(/^-0$/, "0");
  };
  const pct = (x) => (x * 100).toFixed(1) + "%";
  const sgn = (x) => (x < 0 ? "− " + fmt(-x) : fmt(x));
  const mn = (x) => (x < 0 ? "−" + fmt(-x) : fmt(x));            // 真正的减号
  const nf = (x) => (x < 0 ? "(−" + fmt(-x) + ")" : fmt(x));    // 公式里的负数加括号

  function solve() {
    const brA = [[false, false], [false, false]], brB = [[false, false], [false, false]];
    for (let c = 0; c < 2; c++) { const mx = Math.max(A(0, c), A(1, c)); for (let r = 0; r < 2; r++) if (A(r, c) === mx) brA[r][c] = true; }
    for (let r = 0; r < 2; r++) { const mx = Math.max(B(r, 0), B(r, 1)); for (let c = 0; c < 2; c++) if (B(r, c) === mx) brB[r][c] = true; }
    const ne = [];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) if (brA[r][c] && brB[r][c]) ne.push([r, c]);
    // 列玩家无差异 → p；行玩家无差异 → q
    const dp = B(0, 0) - B(1, 0) - B(0, 1) + B(1, 1);
    const dq = A(0, 0) - A(0, 1) - A(1, 0) + A(1, 1);
    let p = null, q = null;
    if (dp !== 0) p = (B(1, 1) - B(1, 0)) / dp;
    if (dq !== 0) q = (A(1, 1) - A(0, 1)) / dq;
    const mixed = p != null && q != null && p > 0 && p < 1 && q > 0 && q < 1;
    const rowVal = mixed ? q * A(0, 0) + (1 - q) * A(0, 1) : null;       // 行玩家均衡期望收益
    const colVal = mixed ? p * B(0, 0) + (1 - p) * B(1, 0) : null;       // 列玩家均衡期望收益
    return { brA, brB, ne, p, q, dp, dq, mixed, rowVal, colVal };
  }

  function paintMatrix(s) {
    const cell = (r, c) => {
      const isNe = s.ne.some(([a, b]) => a === r && b === c);
      const cls = [isNe ? "hl" : "", s.brA[r][c] ? "br" : "", s.brB[r][c] ? "br2" : ""].join(" ");
      const inA = `<input class="pm-in" data-r="${r}" data-c="${c}" data-p="0" value="${fmt(A(r, c), 3)}" aria-label="row payoff" />`;
      const inB = zero ? "" : `, <input class="pm-in" data-r="${r}" data-c="${c}" data-p="1" value="${fmt(B(r, c), 3)}" aria-label="column payoff" />`;
      return `<td class="${cls}">${inA}${inB}</td>`;
    };
    root.querySelector("#ms-matrix-label").textContent = zero
      ? T("收益矩阵（只填行玩家 " + names.row + " 的收益；列玩家 " + names.col + " 的收益 = 它的相反数）", "Payoff matrix (row player " + names.row + "'s payoff only; column player " + names.col + " gets the negative)")
      : T("收益矩阵（前一个数是行玩家 " + names.row + " 的，后一个是列玩家 " + names.col + " 的）", "Payoff matrix (first number is row player " + names.row + "'s, second is column player " + names.col + "'s)");
    root.querySelector("#ms-matrix").innerHTML = `<table class="pm">
      <tr><th></th><th><span class="p2">${names.col}</span>${T("：", ": ")}${names.cols[0]}</th><th><span class="p2">${names.col}</span>${T("：", ": ")}${names.cols[1]}</th></tr>
      <tr><th><span class="p1">${names.row}</span>${T("：", ": ")}${names.rows[0]}</th>${cell(0, 0)}${cell(0, 1)}</tr>
      <tr><th><span class="p1">${names.row}</span>${T("：", ": ")}${names.rows[1]}</th>${cell(1, 0)}${cell(1, 1)}</tr>
    </table>`;
    root.querySelectorAll("#ms-matrix input").forEach((inp) => {
      inp.addEventListener("change", () => {
        const v = parseFloat(inp.value);
        const idx = +inp.dataset.r * 2 + +inp.dataset.c, k = +inp.dataset.p;
        if (!isFinite(v)) { inp.value = fmt(k === 0 ? A(+inp.dataset.r, +inp.dataset.c) : B(+inp.dataset.r, +inp.dataset.c), 3); return; }
        m[idx][k] = v;
        if (zero) m[idx][1] = -v;
        cur = null;
        root.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
        root.querySelector("#ms-note").textContent = T("自定义矩阵。", "Custom matrix.");
        paint();
      });
    });
  }

  // 一条无差异方程的文字：who 以概率 x 选 first；对方的两个选项 optA/optB 的期望收益相等
  function eqLine(x, a, b, c, d) {
    // 左边：a·x + b·(1−x)，右边：c·x + d·(1−x)；负系数写成 “− k”
    const t2 = (k, sym) => `${k < 0 ? "− " : "+ "}${fmt(Math.abs(k))}${sym}`;
    return `${mn(a)}${x} ${t2(b, "(1−" + x + ")")} = ${mn(c)}${x} ${t2(d, "(1−" + x + ")")}`;
  }
  function simpLine(x, a, b, c, d) {
    // a·x + b(1−x) = b + (a−b)x ；c·x + d(1−x) = d + (c−d)x
    const l = `${mn(b)} ${a - b >= 0 ? "+" : "−"} ${fmt(Math.abs(a - b))}${x}`;
    const r = `${mn(d)} ${c - d >= 0 ? "+" : "−"} ${fmt(Math.abs(c - d))}${x}`;
    return `${l} = ${r}`;
  }

  function paintLog(s) {
    const L = [];
    if (s.ne.length) L.push(`<div class="ok">${T("纯策略纳什均衡", "Pure Nash equilibrium")}${T("：", ": ")}${s.ne.map(([r, c]) => "<b>(" + names.rows[r] + ", " + names.cols[c] + ")</b>").join(T("；", "; "))}</div>`);
    else L.push(`<div class="warn">${T("没有纯策略均衡：每个格子里都有人想单方面改变（最优反应绕成一个圈）。", "No pure-strategy equilibrium: in every cell someone wants to deviate (best responses chase each other in a circle).")}</div>`);

    // 列玩家无差异 → p。零和时用行玩家的数字表述（让 −A 相等 ⇔ 让 A 相等）
    const cb = zero ? [A(0, 0), A(1, 0), A(0, 1), A(1, 1)] : [B(0, 0), B(1, 0), B(0, 1), B(1, 1)];
    L.push(`<div><b>${T("第一步：", "Step 1: ")}${names.col}${T("无差异 ⇒ 解出 ", " indifferent ⇒ solve for ")}p</b>${T("（p = ", " (p = ")}${names.row}${T(" 选 “", " plays “")}${names.rows[0]}${T("” 的概率）", "”)")}${zero ? T("。零和：让列玩家的两个选项收益相等，等价于让它面对的行玩家收益相等。", ". Zero-sum: equalizing the column player's two payoffs is the same as equalizing the row payoffs it faces.") : ""}</div>`);
    L.push(`<div>${names.cols[0]}${T(" 的收益 = ", " payoff = ")}${names.cols[1]}${T(" 的收益：", " payoff: ")}${eqLine("p", cb[0], cb[1], cb[2], cb[3])}</div>`);
    L.push(`<div>⟹ ${simpLine("p", cb[0], cb[1], cb[2], cb[3])}</div>`);
    if (s.p == null) L.push(`<div class="bad">⟹ ${T("两边的斜率相同，方程无解或恒成立：列玩家对 p 不敏感。", "Same slope on both sides — no solution or always true: the column player is insensitive to p.")}</div>`);
    else L.push(`<div>⟹ p* = (${nf(cb[3])} − ${nf(cb[1])}) / (${nf(cb[0])} − ${nf(cb[1])} − ${nf(cb[2])} + ${nf(cb[3])}) = ${sgn(cb[3] - cb[1])} / ${sgn(cb[0] - cb[1] - cb[2] + cb[3])} = <b>${fmt(s.p, 3)}</b>${(s.p <= 0 || s.p >= 1) ? T("（不在 0–1 之间：不存在完全混合的均衡）", " (outside 0–1: no completely mixed equilibrium)") : ""}</div>`);

    // 行玩家无差异 → q
    const ra = [A(0, 0), A(0, 1), A(1, 0), A(1, 1)];
    L.push(`<div><b>${T("第二步：", "Step 2: ")}${names.row}${T("无差异 ⇒ 解出 ", " indifferent ⇒ solve for ")}q</b>${T("（q = ", " (q = ")}${names.col}${T(" 选 “", " plays “")}${names.cols[0]}${T("” 的概率）", "”)")}</div>`);
    L.push(`<div>${names.rows[0]}${T(" 的收益 = ", " payoff = ")}${names.rows[1]}${T(" 的收益：", " payoff: ")}${eqLine("q", ra[0], ra[1], ra[2], ra[3])}</div>`);
    L.push(`<div>⟹ ${simpLine("q", ra[0], ra[1], ra[2], ra[3])}</div>`);
    if (s.q == null) L.push(`<div class="bad">⟹ ${T("两边的斜率相同：行玩家对 q 不敏感。", "Same slope on both sides: the row player is insensitive to q.")}</div>`);
    else L.push(`<div>⟹ q* = (${nf(ra[3])} − ${nf(ra[1])}) / (${nf(ra[0])} − ${nf(ra[1])} − ${nf(ra[2])} + ${nf(ra[3])}) = ${sgn(ra[3] - ra[1])} / ${sgn(ra[0] - ra[1] - ra[2] + ra[3])} = <b>${fmt(s.q, 3)}</b>${(s.q <= 0 || s.q >= 1) ? T("（不在 0–1 之间）", " (outside 0–1)") : ""}</div>`);

    if (s.mixed) {
      L.push(`<div class="ok"><b>${T("混合策略均衡：", "Mixed-strategy equilibrium: ")}</b>${names.row}${T(" 以 ", " plays ")}${fmt(s.p, 3)}${T(" 选 ", " on ")}${names.rows[0]}${T("，", "; ")}${names.col}${T(" 以 ", " plays ")}${fmt(s.q, 3)}${T(" 选 ", " on ")}${names.cols[0]}${T("。注意：p* 只用到了", ". Note: p* used only ")}<b>${names.col}</b>${T("的收益，q* 只用到了", "'s payoffs, and q* only ")}<b>${names.row}</b>${T("的收益。", "'s.")}</div>`);
    } else if (s.ne.length) {
      L.push(`<div>${T("这里有玩家有占优（或弱占优）策略，均衡是纯策略的，不需要随机。", "Some player has a dominant (or weakly dominant) strategy here; the equilibrium is pure and no randomizing is needed.")}</div>`);
    }
    root.querySelector("#ms-log").innerHTML = L.join("");
  }

  function paintStats(s) {
    const box = root.querySelector("#ms-stats");
    const st = (k, v, cls) => `<div class="stat"><div class="k">${k}</div><div class="v ${cls || ""}">${v}</div></div>`;
    box.innerHTML = [
      st(`p*${T("（", " (")}${names.row}${T(" 选 ", " on ")}${names.rows[0]}${T("）", ")")}`, s.mixed ? fmt(s.p, 3) : "–", "acc"),
      st(`q*${T("（", " (")}${names.col}${T(" 选 ", " on ")}${names.cols[0]}${T("）", ")")}`, s.mixed ? fmt(s.q, 3) : "–", "acc"),
      st(`${names.row}${T(" 的均衡期望收益", "'s equilibrium payoff")}`, s.mixed ? fmt(s.rowVal, 3) : "–"),
      st(`${names.col}${T(" 的均衡期望收益", "'s equilibrium payoff")}`, s.mixed ? fmt(s.colVal, 3) : "–"),
    ].join("");
  }

  function paintCharts(s) {
    const f0 = (q) => q * A(0, 0) + (1 - q) * A(0, 1), f1 = (q) => q * A(1, 0) + (1 - q) * A(1, 1);
    const g0 = (p) => p * B(0, 0) + (1 - p) * B(1, 0), g1 = (p) => p * B(0, 1) + (1 - p) * B(1, 1);
    root.querySelector("#ms-chart-row-label").textContent = `${names.row}${T(" 两个纯策略的期望收益，随 ", "'s payoff from each pure action, as ")}${names.col}${T(" 的 q 变化（交点 = q*）", "'s q varies (crossing = q*)")}`;
    root.querySelector("#ms-chart-col-label").textContent = `${names.col}${T(" 两个纯策略的期望收益，随 ", "'s payoff from each pure action, as ")}${names.row}${T(" 的 p 变化（交点 = p*）", "'s p varies (crossing = p*)")}`;
    const r1 = lineChart({ fns: [{ f: f0, cls: "line" }, { f: f1, cls: "line2" }], lo: 0, hi: 1, xlabel: "q", markerX: s.mixed ? s.q : null, markerLabel: s.mixed ? "q* = " + fmt(s.q, 3) : "", uid: "ms1" });
    const r2 = lineChart({ fns: [{ f: g0, cls: "line" }, { f: g1, cls: "line2" }], lo: 0, hi: 1, xlabel: "p", markerX: s.mixed ? s.p : null, markerLabel: s.mixed ? "p* = " + fmt(s.p, 3) : "", uid: "ms2" });
    root.querySelector("#ms-chart-row").innerHTML = chartBlock(r1, [["var(--orange)", names.rows[0]], ["var(--blue)", names.rows[1]]]);
    root.querySelector("#ms-chart-col").innerHTML = chartBlock(r2, [["var(--orange)", names.cols[0]], ["var(--blue)", names.cols[1]]]);
  }

  function curP(s) { return userP != null ? userP : (s.mixed ? s.p : 0.5); }
  function curQ(s) { return userQ != null ? userQ : (s.mixed ? s.q : 0.5); }

  function paintExploit(s) {
    const p = curP(s), q = curQ(s);
    root.querySelector("#ms-p-lab").textContent = `${names.row}${T(" 选 ", " on ")}${names.rows[0]}${T(" 的概率 p =", " with probability p =")}`;
    root.querySelector("#ms-q-lab").textContent = `${names.col}${T(" 选 ", " on ")}${names.cols[0]}${T(" 的概率 q =", " with probability q =")}`;
    root.querySelector("#ms-p").textContent = fmt(p, 2);
    root.querySelector("#ms-q").textContent = fmt(q, 2);
    root.querySelector("#ms-p-in").value = p;
    root.querySelector("#ms-q-in").value = q;

    const L = [];
    // 对手对 p 的最佳利用
    const colPay = [p * B(0, 0) + (1 - p) * B(1, 0), p * B(0, 1) + (1 - p) * B(1, 1)];
    const bc = colPay[0] > colPay[1] ? 0 : colPay[1] > colPay[0] ? 1 : -1;
    if (bc < 0) L.push(`<div class="ok">${T("你的 p 让 ", "Your p makes ")}${names.col}${T(" 恰好无差异——他找不到可以利用的偏向。", " exactly indifferent — there is no bias to exploit.")}</div>`);
    else {
      const rowGot = p * A(0, bc) + (1 - p) * A(1, bc);
      const loss = s.mixed ? rowGot - s.rowVal : null;
      L.push(`<div class="${loss != null && loss < -1e-9 ? "bad" : ""}">${T("面对你的 p = ", "Against your p = ")}${fmt(p, 2)}${T("，", ", ")}${names.col}${T(" 的最佳利用是一直选 ", "'s best exploitation is to always play ")}<b>${names.cols[bc]}</b>${T("；你的期望收益 = ", "; your expected payoff = ")}${fmt(rowGot, 3)}${loss != null ? T("，比均衡值 ", " vs the equilibrium ") + fmt(s.rowVal, 3) + (loss < -1e-9 ? T(" 少 ", ", a loss of ") + fmt(-loss, 3) : T("（不比均衡差）", " (no worse than equilibrium)")) : ""}${T("。", ".")}</div>`);
    }
    // 你对 q 的最佳利用
    const rowPay = [q * A(0, 0) + (1 - q) * A(0, 1), q * A(1, 0) + (1 - q) * A(1, 1)];
    const br = rowPay[0] > rowPay[1] ? 0 : rowPay[1] > rowPay[0] ? 1 : -1;
    if (br < 0) L.push(`<div class="ok">${names.col}${T(" 的 q 让你恰好无差异——你踢哪边都一样。", "'s q makes you exactly indifferent — either action is as good.")}</div>`);
    else {
      const colGot = q * B(br, 0) + (1 - q) * B(br, 1);
      const loss = s.mixed ? colGot - s.colVal : null;
      L.push(`<div class="${loss != null && loss < -1e-9 ? "warn" : ""}">${T("面对对手的 q = ", "Against the opponent's q = ")}${fmt(q, 2)}${T("，你的最佳利用是一直选 ", ", your best exploitation is to always play ")}<b>${names.rows[br]}</b>${T("（期望收益 ", " (expected payoff ")}${fmt(rowPay[br], 3)}${T("）；对手的收益 = ", "); the opponent's payoff = ")}${fmt(colGot, 3)}${loss != null && loss < -1e-9 ? T("，比均衡值少 ", ", below equilibrium by ") + fmt(-loss, 3) : ""}${T("。", ".")}</div>`);
    }
    // 两人都按当前 p、q 玩
    const ev = p * q * A(0, 0) + p * (1 - q) * A(0, 1) + (1 - p) * q * A(1, 0) + (1 - p) * (1 - q) * A(1, 1);
    const evB = p * q * B(0, 0) + p * (1 - q) * B(0, 1) + (1 - p) * q * B(1, 0) + (1 - p) * (1 - q) * B(1, 1);
    L.push(`<div>${T("若双方就按这两个概率玩：", "If both simply play these probabilities: ")}${names.row}${T(" 期望 ", " expects ")}<b>${fmt(ev, 3)}</b>${T("，", ", ")}${names.col}${T(" 期望 ", " expects ")}<b>${fmt(evB, 3)}</b>${T("。", ".")}</div>`);
    root.querySelector("#ms-exploit").innerHTML = L.join("");
  }

  function simulate(s) {
    const p = curP(s), q = curQ(s), N = 1000;
    const cnt = [0, 0, 0, 0];
    let sumA = 0, sumB = 0, row0 = 0, run = 0, maxRun = 0, last = -1;
    for (let i = 0; i < N; i++) {
      const r = Math.random() < p ? 0 : 1, c = Math.random() < q ? 0 : 1;
      cnt[r * 2 + c]++;
      sumA += A(r, c); sumB += B(r, c);
      if (r === 0) row0++;
      if (r === last) run++; else { run = 1; last = r; }
      if (run > maxRun) maxRun = run;
    }
    lastSim = { p, q, cnt, avgA: sumA / N, avgB: sumB / N, row0: row0 / N, maxRun };
    paintSim(s);
  }

  function paintSim(s) {
    const box = root.querySelector("#ms-sim");
    if (!lastSim) { box.innerHTML = ""; return; }
    const x = lastSim;
    const ev = x.p * x.q * A(0, 0) + x.p * (1 - x.q) * A(0, 1) + (1 - x.p) * x.q * A(1, 0) + (1 - x.p) * (1 - x.q) * A(1, 1);
    const bar = (lab, n) => `<div class="bar2"><div class="lab">${lab}</div><div class="track"><div class="fill" style="width:${(n / 10).toFixed(1)}%;background:var(--orange)"></div></div><div class="val">${n}</div></div>`;
    box.innerHTML = `
      <div class="stat-row">
        <div class="stat"><div class="k">${names.row}${T(" 实际选 ", " actually played ")}${names.rows[0]}</div><div class="v acc">${pct(x.row0)}</div></div>
        <div class="stat"><div class="k">${names.row}${T(" 的实际平均收益", "'s realized average")}</div><div class="v">${fmt(x.avgA, 3)}</div></div>
        <div class="stat"><div class="k">${T("理论期望", "Theoretical expectation")}</div><div class="v">${fmt(ev, 3)}</div></div>
        <div class="stat"><div class="k">${T("最长连续同一选择", "Longest run of one action")}</div><div class="v">${x.maxRun}</div></div>
      </div>
      ${bar(`${names.rows[0]} / ${names.cols[0]}`, x.cnt[0])}${bar(`${names.rows[0]} / ${names.cols[1]}`, x.cnt[1])}${bar(`${names.rows[1]} / ${names.cols[0]}`, x.cnt[2])}${bar(`${names.rows[1]} / ${names.cols[1]}`, x.cnt[3])}
      <div class="demo-meta">${T("真正的随机序列里会出现长串（连续同一选择 5–8 次很正常）。人类“随机”时会刻意避免连串——这正是对手可以利用的模式。", "Genuine random sequences contain runs (5–8 of the same action in a row is normal). Humans ‘randomizing’ avoid runs deliberately — exactly the pattern an opponent can exploit.")}</div>`;
  }

  function paint() {
    const s = solve();
    paintMatrix(s);
    paintLog(s);
    paintStats(s);
    paintCharts(s);
    paintExploit(s);
    paintSim(s);
  }

  root.querySelectorAll("[data-preset]").forEach((btn) => btn.addEventListener("click", () => {
    cur = btn.dataset.preset;
    const pr = presets[cur];
    zero = pr.zero;
    names = { row: pr.row, col: pr.col, rows: [...pr.rows], cols: [...pr.cols] };
    m = pr.m.map((c) => [...c]);
    userP = null; userQ = null; lastSim = null;
    root.querySelectorAll("[data-preset]").forEach((b) => b.classList.toggle("active", b === btn));
    root.querySelectorAll("#ms-mode button").forEach((b) => b.classList.toggle("on", b.dataset.mode === (zero ? "zero" : "general")));
    root.querySelector("#ms-note").textContent = pr.note;
    paint();
  }));
  root.querySelectorAll("#ms-mode button").forEach((btn) => btn.addEventListener("click", () => {
    const z = btn.dataset.mode === "zero";
    if (z === zero) return;
    zero = z;
    if (zero) m.forEach((cell) => { cell[1] = -cell[0]; });
    root.querySelectorAll("#ms-mode button").forEach((b) => b.classList.toggle("on", b === btn));
    lastSim = null;
    paint();
  }));
  root.querySelector("#ms-p-in").addEventListener("input", (e) => { userP = +e.target.value; paintExploit(solve()); });
  root.querySelector("#ms-q-in").addEventListener("input", (e) => { userQ = +e.target.value; paintExploit(solve()); });
  root.querySelector("#ms-eq-btn").addEventListener("click", () => { userP = null; userQ = null; paintExploit(solve()); });
  root.querySelector("#ms-sim-btn").addEventListener("click", () => simulate(solve()));

  root.querySelector("#ms-note").textContent = presets[cur].note;
  paint();
}
