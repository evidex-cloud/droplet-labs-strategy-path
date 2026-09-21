// 交互演示：徒手解博弈工作簿 —— 五页工具：① 标准式（最优反应、迭代剔除含混合占优、纯/混合纳什的支撑枚举）
// ② 2×n 收益线图法 ③ 两层博弈树（文本 → 逆向归纳 / 标准式 / 全部纳什 / 子博弈完美）④ 贝叶斯截断 c* ⑤ 连续策略（古诺 / 差异化伯特兰：反应函数交点与斯塔克伯格）
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const EPS = 1e-9;

  // ---------- 通用工具 ----------
  const fmt = (x) => {
    if (!isFinite(x)) return "–";
    if (Math.abs(x - Math.round(x)) < 1e-9) return String(Math.round(x));
    return (Math.round(x * 1000) / 1000).toString();
  };
  // 尽量显示成小分数（1/4、2/3……），否则三位小数
  const frac = (x) => {
    if (!isFinite(x)) return "–";
    for (let d = 1; d <= 12; d++) {
      const n = Math.round(x * d);
      if (Math.abs(n / d - x) < 1e-9) return d === 1 ? String(n) : n + "/" + d;
    }
    return fmt(x);
  };
  const subsets = (n, k) => {
    const out = [];
    const rec = (start, acc) => {
      if (acc.length === k) { out.push([...acc]); return; }
      for (let i = start; i < n; i++) { acc.push(i); rec(i + 1, acc); acc.pop(); }
    };
    rec(0, []);
    return out;
  };
  // 高斯消元解 M·z = b（M 为增广矩阵 rows × (k+1)）；奇异返回 null
  const solveLinear = (M) => {
    const n = M.length;
    const A = M.map((r) => [...r]);
    for (let c = 0; c < n; c++) {
      let piv = c;
      for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[piv][c])) piv = r;
      if (Math.abs(A[piv][c]) < 1e-12) return null;
      [A[c], A[piv]] = [A[piv], A[c]];
      for (let r = 0; r < n; r++) {
        if (r === c) continue;
        const f = A[r][c] / A[c][c];
        for (let j = c; j <= n; j++) A[r][j] -= f * A[c][j];
      }
    }
    return A.map((r, i) => r[n] / r[i]);
  };

  // ---------- 状态 ----------
  const presets = {
    unique: { name: T("课文 3×3（唯一均衡）", "Lesson 3×3 (unique NE)"), A: [[3, 1, 0], [2, 2, 3], [1, 0, 2]], B: [[1, 3, 1], [1, 2, 0], [0, 1, 3]] },
    two: { name: T("两个均衡", "Two equilibria"), A: [[5, 0, 1], [0, 3, 0], [4, 0, 2]], B: [[5, 0, 4], [0, 3, 0], [3, 0, 2]] },
    rps: { name: T("石头剪刀布变体", "RPS variant"), A: [[0, -1, 2], [1, 0, -1], [-2, 1, 0]], B: [[0, 1, -2], [-1, 0, 1], [2, -1, 0]] },
    exam: { name: T("模拟考题 1", "Exam problem 1"), A: [[3, 0, 1], [0, 3, 2], [1, 1, 0]], B: [[1, 3, 0], [3, 1, 0], [0, 0, 2]] },
    mixdom: { name: T("混合占优 3×2", "Mixed dominance 3×2"), A: [[4, 0], [1, 1], [0, 4]], B: [[1, 2], [3, 3], [2, 1]] },
    startup: { name: T("初创 vs 在位者 2×2", "Startup vs incumbent 2×2"), A: [[1, 4], [3, 0]], B: [[3, 0], [1, 2]] },
    weak: { name: T("弱占优陷阱", "Weak-dominance trap"), A: [[1, 0], [0, 0]], B: [[1, 0], [0, 0]] },
  };
  let nf = { A: presets.unique.A.map((r) => [...r]), B: presets.unique.B.map((r) => [...r]) };
  let lines = { A: [[2, 5, 1], [4, 1, 3]] }; // 2×n 零和：行玩家收益
  let treeSpec = "P1: L,W; L: P2: P,I -> (-2,1),(3,3); W: P2: E,N -> (0,4),(1,2)";
  let bay = { C: 1, M: 1, D: 0.4, mode: "sym", r: 0.5 };
  let cont = { model: "cournot", a: 100, c1: 10, c2: 10, alpha: 10, d: 0.5, c: 0 };
  let tab = "nf";
  const stats = { pure: "–", mixed: "–", spe: "–", cut: "–", inter: "–" };

  const rowName = (i) => T("行", "R") + (i + 1);
  const colName = (j) => T("列", "C") + (j + 1);

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧰 徒手解博弈工作簿：五页工具，把课文里的每一步算给你看", "🧰 The solver workbook: five tools that show every step of the lesson's arithmetic")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="sw-tabs">
          <button data-tab="nf" class="on">${T("① 标准式", "① Normal form")}</button>
          <button data-tab="lines">${T("② 收益线 (2×n)", "② Payoff lines (2×n)")}</button>
          <button data-tab="tree">${T("③ 博弈树", "③ Tree")}</button>
          <button data-tab="bayes">${T("④ 贝叶斯截断", "④ Bayesian cutoff")}</button>
          <button data-tab="cont">${T("⑤ 连续策略", "⑤ Continuous")}</button>
        </div>
      </div>
      <div id="sw-panel"></div>
      <div class="stat-row" id="sw-stats"></div>
      <p class="demo-tip">${T(
        "先在第 ① 页选“课文 3×3”：迭代剔除一路削到 (行2, 列2)。再选“石头剪刀布变体”，看支撑枚举算出课文里的 (1/4, 1/2, 1/4)——和你手解的无差异方程一致；把“石头赢剪刀”的两格（2, −2 与 −2, 2）都改成 3 分，布的权重从 1/2 涨到 3/5。然后回到“课文 3×3”，把右下格行玩家的 2 改成 4：一个新的纯策略均衡冒出来，还带着一个混合均衡。<strong>均衡就是这么脆弱</strong>——改一个数字，支撑就换了。第 ③ 页把课文的发布/等待树粘进去，看三个纳什均衡里只有一个是子博弈完美的。",
        "Start on tab ① with “Lesson 3×3”: iterated deletion shaves it down to (R2, C2). Switch to “RPS variant” and watch support enumeration find the lesson's (1/4, 1/2, 1/4) — the same answer your indifference equations gave. Change both “rock beats scissors” cells (2, −2 and −2, 2) to 3 points and paper's weight rises from 1/2 to 3/5. Then go back to “Lesson 3×3” and change the row payoff in the bottom-right cell from 2 to 4: a second pure equilibrium appears, dragging a mixed one with it. <strong>Equilibria are exactly this fragile</strong> — change one number and the support changes. On tab ③ paste the lesson's Launch/Wait tree and see that only one of three Nash equilibria is subgame-perfect."
      )}</p>
    </div>`;

  const panel = root.querySelector("#sw-panel");

  function paintStats() {
    root.querySelector("#sw-stats").innerHTML = [
      [T("纯策略纳什", "Pure NE"), stats.pure],
      [T("混合纳什", "Mixed NE"), stats.mixed],
      [T("子博弈完美", "SPE"), stats.spe],
      [T("截断 c*", "Cutoff c*"), stats.cut],
      [T("反应函数交点", "Intersection"), stats.inter],
    ].map(([k, v]) => `<div class="stat"><div class="k">${k}</div><div class="v acc">${v}</div></div>`).join("");
  }

  // ======================================================================
  // ① 标准式
  // ======================================================================
  function solveNF(A, B) {
    const n = A.length, m = A[0].length;
    const brA = A.map(() => Array(m).fill(false)), brB = A.map(() => Array(m).fill(false));
    for (let j = 0; j < m; j++) { const mx = Math.max(...A.map((r) => r[j])); for (let i = 0; i < n; i++) if (Math.abs(A[i][j] - mx) < EPS) brA[i][j] = true; }
    for (let i = 0; i < n; i++) { const mx = Math.max(...B[i]); for (let j = 0; j < m; j++) if (Math.abs(B[i][j] - mx) < EPS) brB[i][j] = true; }
    const pure = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if (brA[i][j] && brB[i][j]) pure.push([i, j]);

    // 迭代严格剔除（含两策略混合占优的网格检查）
    let rows = [...Array(n).keys()], cols = [...Array(m).keys()];
    const log = [];
    const dominatedBy = (payoffOf, cands, others, self) => {
      // payoffOf(strategy, opp) — 找纯占优
      for (const k of cands) {
        if (k === self) continue;
        if (others.every((o) => payoffOf(k, o) > payoffOf(self, o) + EPS)) return { pure: k };
      }
      if (cands.length >= 3) {
        const cs = cands.filter((k) => k !== self);
        for (let a = 0; a < cs.length; a++) for (let b = a + 1; b < cs.length; b++) {
          for (let l = 0.05; l < 0.999; l += 0.05) {
            if (others.every((o) => l * payoffOf(cs[a], o) + (1 - l) * payoffOf(cs[b], o) > payoffOf(self, o) + EPS)) return { mix: [cs[a], cs[b], Math.round(l * 100) / 100] };
          }
        }
      }
      return null;
    };
    let changed = true;
    while (changed) {
      changed = false;
      for (const i of [...rows]) {
        const d = dominatedBy((k, j) => A[k][j], rows, cols, i);
        if (d) {
          rows = rows.filter((r) => r !== i); changed = true;
          log.push(d.pure != null
            ? T(`删 ${rowName(i)}：被 ${rowName(d.pure)} 严格占优（对手每列都更差）。`, `Delete ${rowName(i)}: strictly dominated by ${rowName(d.pure)} (worse in every remaining column).`)
            : T(`删 ${rowName(i)}：被混合 ${d.mix[2]}·${rowName(d.mix[0])} + ${fmt(1 - d.mix[2])}·${rowName(d.mix[1])} 严格占优——没有任何单一策略占优它。`, `Delete ${rowName(i)}: strictly dominated by the mixture ${d.mix[2]}·${rowName(d.mix[0])} + ${fmt(1 - d.mix[2])}·${rowName(d.mix[1])} — no single strategy dominates it.`));
          break;
        }
      }
      if (changed) continue;
      for (const j of [...cols]) {
        const d = dominatedBy((k, i) => B[i][k], cols, rows, j);
        if (d) {
          cols = cols.filter((c) => c !== j); changed = true;
          log.push(d.pure != null
            ? T(`删 ${colName(j)}：被 ${colName(d.pure)} 严格占优。`, `Delete ${colName(j)}: strictly dominated by ${colName(d.pure)}.`)
            : T(`删 ${colName(j)}：被混合 ${d.mix[2]}·${colName(d.mix[0])} + ${fmt(1 - d.mix[2])}·${colName(d.mix[1])} 严格占优。`, `Delete ${colName(j)}: strictly dominated by the mixture ${d.mix[2]}·${colName(d.mix[0])} + ${fmt(1 - d.mix[2])}·${colName(d.mix[1])}.`));
          break;
        }
      }
    }

    // 混合纳什：等大小支撑枚举
    const mixed = [];
    const algebra = [];
    const kmax = Math.min(n, m);
    for (let k = 2; k <= kmax; k++) {
      for (const S1 of subsets(n, k)) for (const S2 of subsets(m, k)) {
        // 行玩家 x（支撑 S1）让列玩家在 S2 内无差异： Σ_i x_i B[i][j] − v = 0 (j∈S2)， Σ x_i = 1
        const M1 = S2.map((j) => [...S1.map((i) => B[i][j]), -1, 0]);
        M1.push([...S1.map(() => 1), 0, 1]);
        const x = solveLinear(M1);
        if (!x) continue;
        const v = x[k];
        const xs = x.slice(0, k);
        if (xs.some((p) => p < 1e-7)) continue;
        // 列玩家 y（支撑 S2）让行玩家在 S1 内无差异
        const M2 = S1.map((i) => [...S2.map((j) => A[i][j]), -1, 0]);
        M2.push([...S2.map(() => 1), 0, 1]);
        const y = solveLinear(M2);
        if (!y) continue;
        const u = y[k];
        const ys = y.slice(0, k);
        if (ys.some((p) => p < 1e-7)) continue;
        // 支撑外无有利偏离
        let ok = true;
        for (let j = 0; j < m; j++) if (!S2.includes(j)) { const pay = S1.reduce((s, i, t) => s + xs[t] * B[i][j], 0); if (pay > v + 1e-7) ok = false; }
        for (let i = 0; i < n; i++) if (!S1.includes(i)) { const pay = S2.reduce((s, j, t) => s + ys[t] * A[i][j], 0); if (pay > u + 1e-7) ok = false; }
        if (!ok) continue;
        const fx = Array(n).fill(0), fy = Array(m).fill(0);
        S1.forEach((i, t) => { fx[i] = xs[t]; }); S2.forEach((j, t) => { fy[j] = ys[t]; });
        mixed.push({ S1, S2, x: fx, y: fy, u, v });
        // 代数日志
        if (k === 2) {
          const [i1, i2] = S1, [j1, j2] = S2;
          algebra.push(T(
            `支撑 {${rowName(i1)}, ${rowName(i2)}} × {${colName(j1)}, ${colName(j2)}}：令列玩家无差异，p·${fmt(B[i1][j1])} + (1−p)·${fmt(B[i2][j1])} = p·${fmt(B[i1][j2])} + (1−p)·${fmt(B[i2][j2])} ⇒ p = ${frac(xs[0])}；令行玩家无差异，q·${fmt(A[i1][j1])} + (1−q)·${fmt(A[i1][j2])} = q·${fmt(A[i2][j1])} + (1−q)·${fmt(A[i2][j2])} ⇒ q = ${frac(ys[0])}。支撑外检查通过。`,
            `Support {${rowName(i1)}, ${rowName(i2)}} × {${colName(j1)}, ${colName(j2)}}: make the column player indifferent, p·${fmt(B[i1][j1])} + (1−p)·${fmt(B[i2][j1])} = p·${fmt(B[i1][j2])} + (1−p)·${fmt(B[i2][j2])} ⇒ p = ${frac(xs[0])}; make the row player indifferent, q·${fmt(A[i1][j1])} + (1−q)·${fmt(A[i1][j2])} = q·${fmt(A[i2][j1])} + (1−q)·${fmt(A[i2][j2])} ⇒ q = ${frac(ys[0])}. Outside-support check passed.`));
        } else {
          const eqB = S2.map((j) => S1.map((i, t) => `${fmt(B[i][j])}·x${i + 1}`).join(" + ")).join(" = ");
          const eqA = S1.map((i) => S2.map((j) => `${fmt(A[i][j])}·y${j + 1}`).join(" + ")).join(" = ");
          algebra.push(T(
            `支撑 ${k}×${k}：列玩家无差异 ⇒ ${eqB}，Σx = 1 ⇒ x = (${S1.map((i, t) => frac(xs[t])).join(", ")})；行玩家无差异 ⇒ ${eqA}，Σy = 1 ⇒ y = (${S2.map((j, t) => frac(ys[t])).join(", ")})。`,
            `Support ${k}×${k}: column indifference ⇒ ${eqB}, Σx = 1 ⇒ x = (${S1.map((i, t) => frac(xs[t])).join(", ")}); row indifference ⇒ ${eqA}, Σy = 1 ⇒ y = (${S2.map((j, t) => frac(ys[t])).join(", ")}).`));
        }
      }
    }
    return { brA, brB, pure, rows, cols, log, mixed, algebra };
  }

  function paintNF() {
    const n = nf.A.length, m = nf.A[0].length;
    const s = solveNF(nf.A, nf.B);
    stats.pure = String(s.pure.length); stats.mixed = String(s.mixed.length);
    const cell = (i, j) => {
      const ne = s.pure.some(([a, b]) => a === i && b === j);
      const dead = !s.rows.includes(i) || !s.cols.includes(j);
      const cls = [ne ? "hl" : "", s.brA[i][j] ? "br" : "", s.brB[i][j] ? "br2" : ""].join(" ");
      return `<td class="${cls}" style="${dead ? "opacity:.45" : ""}"><input class="pm-in" data-i="${i}" data-j="${j}" data-p="0" value="${fmt(nf.A[i][j])}" aria-label="row payoff" />, <input class="pm-in" data-i="${i}" data-j="${j}" data-p="1" value="${fmt(nf.B[i][j])}" aria-label="column payoff" /></td>`;
    };
    const table = `<table class="pm"><tr><th></th>${[...Array(m).keys()].map((j) => `<th><span class="p2">${colName(j)}</span></th>`).join("")}</tr>${nf.A.map((r, i) => `<tr><th><span class="p1">${rowName(i)}</span></th>${r.map((_, j) => cell(i, j)).join("")}</tr>`).join("")}</table>`;
    const seg = (id, cur) => `<div class="demo-seg" id="${id}">${[2, 3, 4].map((k) => `<button data-k="${k}" class="${k === cur ? "on" : ""}">${k}</button>`).join("")}</div>`;
    const lg = [];
    lg.push(`<div>${T("最优反应：蓝点 = 行玩家逐列取最大，红点 = 列玩家逐行取最大。", "Best responses: blue dot = row player's column-wise max, red dot = column player's row-wise max.")}</div>`);
    lg.push(s.pure.length ? `<div class="ok">${T("纯策略纳什均衡", "Pure Nash equilibria")}${T("：", ": ")}${s.pure.map(([i, j]) => `<b>(${rowName(i)}, ${colName(j)}) = (${fmt(nf.A[i][j])}, ${fmt(nf.B[i][j])})</b>`).join(T("；", "; "))}</div>` : `<div class="warn">${T("没有纯策略纳什均衡——每格都有人想单方面改。", "No pure Nash equilibrium — someone wants to deviate in every cell.")}</div>`);
    lg.push(`<div><b>${T("迭代剔除（严格，含混合占优）", "Iterated deletion (strict, incl. mixed dominance)")}</b>${T("：", ": ")}${s.log.length ? s.log.join(" ") : T("没有可删的策略。", "nothing to delete.")}${s.log.length ? T(` 剩下 ${s.rows.length}×${s.cols.length}（被删的格子变淡）。`, ` ${s.rows.length}×${s.cols.length} remains (deleted cells are faded).`) : ""}</div>`);
    if (s.mixed.length) {
      lg.push(`<div class="ok"><b>${T("混合策略均衡（支撑枚举）", "Mixed equilibria (support enumeration)")}</b>${T("：", ": ")}${s.mixed.map((e) => `${T("行", "Row")} (${e.x.map(frac).join(", ")})${T("，列", ", column")} (${e.y.map(frac).join(", ")})${T("，收益", ", payoffs")} (${fmt(e.u)}, ${fmt(e.v)})`).join(T("；", "; "))}</div>`);
      s.algebra.forEach((a) => lg.push(`<div>${a}</div>`));
    } else lg.push(`<div>${T("没有完全混合的等大小支撑均衡。", "No mixed equilibrium on an equal-size support.")}</div>`);
    lg.push(`<div class="warn">${T("说明：支撑枚举只查等大小的支撑（非退化博弈足够）；混合占优只查两策略混合的网格。弱占优不删——课文工具 4。", "Note: support enumeration checks equal-size supports (sufficient for non-degenerate games); mixed dominance checks a grid of two-strategy mixtures. Weakly dominated strategies are never deleted — tool 4 in the lesson.")}</div>`);
    panel.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("预设", "Presets")}</label>
        <div class="demo-btns" id="sw-presets">${Object.entries(presets).map(([k, p]) => `<button class="demo-btn" data-preset="${k}">${p.name}</button>`).join("")}</div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <div class="demo-row"><label class="demo-label">${T("行数", "Rows")}</label>${seg("sw-rows", n)}<label class="demo-label">${T("列数", "Cols")}</label>${seg("sw-cols", m)}</div>
          <label class="demo-label">${T("收益矩阵（前一个数是行玩家的，后一个是列玩家的；直接改）", "Payoff matrix (row player's payoff first, column player's second; edit freely)")}</label>
          <div id="sw-matrix">${table}</div>
          <div class="pm-legend"><span><i style="background:var(--blue)"></i>${T("行玩家最优反应", "Row best response")}</span><span><i style="background:var(--red)"></i>${T("列玩家最优反应", "Column best response")}</span><span><i style="background:var(--orange);border-radius:2px"></i>${T("纯策略纳什均衡", "Pure Nash equilibrium")}</span></div>
        </div>
        <div class="demo-block"><label class="demo-label">${T("求解日志", "Solution log")}</label><div class="demo-log">${lg.join("")}</div></div>
      </div>`;
    panel.querySelectorAll("#sw-matrix input").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value); if (!isFinite(v)) { paintNF(); return; }
      const i = +inp.dataset.i, j = +inp.dataset.j;
      if (inp.dataset.p === "0") nf.A[i][j] = v; else nf.B[i][j] = v;
      paintNF(); paintStats();
    }));
    panel.querySelectorAll("[data-preset]").forEach((b) => b.addEventListener("click", () => {
      const p = presets[b.dataset.preset]; nf = { A: p.A.map((r) => [...r]), B: p.B.map((r) => [...r]) }; paintNF(); paintStats();
    }));
    const resize = (nr, nc) => {
      const A = [], B = [];
      for (let i = 0; i < nr; i++) { A.push([]); B.push([]); for (let j = 0; j < nc; j++) { A[i].push(nf.A[i] && nf.A[i][j] != null ? nf.A[i][j] : 0); B[i].push(nf.B[i] && nf.B[i][j] != null ? nf.B[i][j] : 0); } }
      nf = { A, B }; paintNF(); paintStats();
    };
    panel.querySelectorAll("#sw-rows button").forEach((b) => b.addEventListener("click", () => resize(+b.dataset.k, m)));
    panel.querySelectorAll("#sw-cols button").forEach((b) => b.addEventListener("click", () => resize(n, +b.dataset.k)));
  }

  // ======================================================================
  // ② 收益线（2×n 零和）
  // ======================================================================
  function paintLines() {
    const A = lines.A, m = A[0].length;
    const L = (j) => (p) => A[0][j] * p + A[1][j] * (1 - p);
    const env = (p) => Math.min(...[...Array(m).keys()].map((j) => L(j)(p)));
    // 候选 p：端点 + 两两交点
    const cands = [0, 1];
    for (let a = 0; a < m; a++) for (let b = a + 1; b < m; b++) {
      const den = (A[0][a] - A[1][a]) - (A[0][b] - A[1][b]);
      if (Math.abs(den) > 1e-12) { const p = (A[1][b] - A[1][a]) / den; if (p > 0 && p < 1) cands.push(p); }
    }
    let pStar = 0, best = -Infinity;
    for (const p of cands) { const v = env(p); if (v > best + 1e-12) { best = v; pStar = p; } }
    const val = best;
    // 在 p* 处的“紧”列（构成包络的列）
    const tight = [...Array(m).keys()].filter((j) => Math.abs(L(j)(pStar) - val) < 1e-7);
    // 列玩家混合：若两条紧线，解 q 让行玩家无差异
    let qTxt = "";
    if (tight.length >= 2) {
      const [a, b] = tight;
      const den = (A[0][a] - A[0][b]) - (A[1][a] - A[1][b]);
      if (Math.abs(den) > 1e-12) {
        const q = (A[1][b] - A[0][b]) / den;
        if (q >= -1e-9 && q <= 1 + 1e-9) qTxt = T(`列玩家只混合 ${colName(a)} 与 ${colName(b)}：令行玩家无差异，${fmt(A[0][a])}q + ${fmt(A[0][b])}(1−q) = ${fmt(A[1][a])}q + ${fmt(A[1][b])}(1−q) ⇒ q(${colName(a)}) = ${frac(q)}，其余列概率 0。`, `The column player mixes only ${colName(a)} and ${colName(b)}: make the row player indifferent, ${fmt(A[0][a])}q + ${fmt(A[0][b])}(1−q) = ${fmt(A[1][a])}q + ${fmt(A[1][b])}(1−q) ⇒ q(${colName(a)}) = ${frac(q)}, all other columns 0.`);
      }
    } else if (tight.length === 1) qTxt = T(`极大极小点在端点：行玩家用纯策略 ${pStar === 1 ? rowName(0) : rowName(1)}，列玩家用纯策略 ${colName(tight[0])}——这是一个鞍点。`, `The maximin point is at an endpoint: the row player uses the pure strategy ${pStar === 1 ? rowName(0) : rowName(1)} and the column player ${colName(tight[0])} — a saddle point.`);
    const secRow = Math.max(Math.min(...A[0]), Math.min(...A[1]));
    const secCol = Math.min(...[...Array(m).keys()].map((j) => Math.max(A[0][j], A[1][j])));
    const clsList = ["line2", "line3", "line4"];
    const fns = [...Array(m).keys()].map((j) => ({ f: L(j), cls: clsList[j % 3] }));
    fns.push({ f: env, cls: "line" });
    const res = lineChart({ fns, lo: 0, hi: 1, xlabel: T("p = 行玩家选 行1 的概率", "p = probability the row player plays R1"), markerX: pStar, markerLabel: "p* = " + frac(pStar), uid: "swl" });
    const legend = [...Array(m).keys()].map((j) => [["var(--blue)", "var(--red)", "var(--green)"][j % 3], colName(j) + ": " + fmt(A[0][j]) + "p + " + fmt(A[1][j]) + "(1−p)"]);
    legend.push(["var(--orange)", T("下包络（列玩家会压到的线）", "lower envelope (what the column player holds you to)")]);
    const inp = (i, j) => `<input class="pm-in" data-i="${i}" data-j="${j}" value="${fmt(A[i][j])}" aria-label="payoff" />`;
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <div class="demo-row"><label class="demo-label">${T("列数", "Columns")}</label><div class="demo-seg" id="sw-lcols">${[2, 3].map((k) => `<button data-k="${k}" class="${k === m ? "on" : ""}">${k}</button>`).join("")}</div></div>
          <label class="demo-label">${T("零和博弈：行玩家的收益（列玩家取相反数）", "Zero-sum game: the row player's payoffs (the column player gets the negative)")}</label>
          <table class="pm"><tr><th></th>${[...Array(m).keys()].map((j) => `<th>${colName(j)}</th>`).join("")}</tr><tr><th>${rowName(0)}</th>${[...Array(m).keys()].map((j) => `<td>${inp(0, j)}</td>`).join("")}</tr><tr><th>${rowName(1)}</th>${[...Array(m).keys()].map((j) => `<td>${inp(1, j)}</td>`).join("")}</tr></table>
          <div class="demo-log">
            <div>${T("安全水平：行玩家（每行最小值取最大）=", "Security levels: row player (max of row minima) =")} <b>${fmt(secRow)}</b>${T("；列玩家（每列最大值取最小）=", "; column player (min of column maxima) =")} <b>${fmt(secCol)}</b>${Math.abs(secRow - secCol) < 1e-9 ? T("——相等，鞍点，不必混合。", " — equal: a saddle point, no mixing needed.") : T("——不等，必须混合；博弈值落在两者之间。", " — unequal: mixing required; the value lies between them.")}</div>
            <div class="ok">${T("极大极小点：p* =", "Maximin point: p* =")} <b>${frac(pStar)}</b>${T("，博弈值 v =", ", value v =")} <b>${frac(val)}</b>${T("（行玩家混合 (", " (row mixes (")}${frac(pStar)}, ${frac(1 - pStar)})${T("）", ")")}</div>
            ${qTxt ? `<div>${qTxt}</div>` : ""}
            <div class="warn">${T("不在包络上的线永远不是列玩家的最优反应——它的概率是 0。这就是“先删再混”。", "A line that never touches the envelope is never a best response for the column player — its probability is 0. That is “delete first, then mix.”")}</div>
          </div>
        </div>
        <div class="demo-block"><label class="demo-label">${T("行玩家的期望收益线 vs p", "The row player's payoff lines vs p")}</label>${chartBlock(res, legend)}</div>
      </div>`;
    panel.querySelectorAll("input.pm-in").forEach((el) => el.addEventListener("change", () => { const v = parseFloat(el.value); if (isFinite(v)) lines.A[+el.dataset.i][+el.dataset.j] = v; paintLines(); }));
    panel.querySelectorAll("#sw-lcols button").forEach((b) => b.addEventListener("click", () => { const k = +b.dataset.k; lines.A = lines.A.map((r) => [...Array(k).keys()].map((j) => (r[j] != null ? r[j] : 0))); paintLines(); }));
  }

  // ======================================================================
  // ③ 博弈树（两层，文本规格）
  // ======================================================================
  function parseTree(spec) {
    const parts = spec.split(";").map((x) => x.trim()).filter(Boolean);
    if (!parts.length) throw new Error(T("空规格", "empty spec"));
    const m0 = parts[0].match(/^P1\s*:\s*(.+)$/i);
    if (!m0) throw new Error(T("第一段应为 “P1: A,B”", "first segment must be “P1: A,B”"));
    const acts = m0[1].split(",").map((x) => x.trim()).filter(Boolean);
    if (acts.length < 2 || acts.length > 3) throw new Error(T("P1 需要 2–3 个行动", "P1 needs 2–3 actions"));
    const nodes = {};
    const payRe = /\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)/g;
    for (const seg of parts.slice(1)) {
      let mm = seg.match(/^(\S+)\s*:\s*P2\s*:\s*([^→>]+?)\s*(?:->|→)\s*(.+)$/i);
      if (mm) {
        const a = mm[1], b = mm[2].split(",").map((x) => x.trim()).filter(Boolean);
        const pays = [...mm[3].matchAll(payRe)].map((x) => [parseFloat(x[1]), parseFloat(x[2])]);
        if (b.length < 2 || b.length > 3) throw new Error(T(`“${a}” 之后 P2 需要 2–3 个行动`, `P2 needs 2–3 actions after “${a}”`));
        if (pays.length !== b.length) throw new Error(T(`“${a}” 之后收益个数 (${pays.length}) 与行动数 (${b.length}) 不一致`, `after “${a}”, ${pays.length} payoffs but ${b.length} actions`));
        nodes[a] = { acts: b, pays };
        continue;
      }
      mm = seg.match(/^(\S+)\s*(?:->|→)\s*(.+)$/);
      if (mm) {
        const pays = [...mm[2].matchAll(payRe)].map((x) => [parseFloat(x[1]), parseFloat(x[2])]);
        if (pays.length !== 1) throw new Error(T(`“${mm[1]}” 的终点收益应为一对 (x,y)`, `terminal after “${mm[1]}” needs one (x,y) pair`));
        nodes[mm[1]] = { acts: null, pays };
        continue;
      }
      throw new Error(T(`无法解析：“${seg}”`, `cannot parse: “${seg}”`));
    }
    for (const a of acts) if (!nodes[a]) throw new Error(T(`P1 的行动 “${a}” 没有后续`, `no continuation for P1's action “${a}”`));
    return { acts, nodes };
  }

  function solveTree(tr) {
    const { acts, nodes } = tr;
    // 逆向归纳：每个 P2 节点的最优行动集合
    const p2best = {};
    for (const a of acts) {
      const nd = nodes[a];
      if (!nd.acts) continue;
      const mx = Math.max(...nd.pays.map((p) => p[1]));
      p2best[a] = nd.acts.map((_, k) => k).filter((k) => Math.abs(nd.pays[k][1] - mx) < EPS);
    }
    const decisionNodes = acts.filter((a) => nodes[a].acts);
    // P2 策略 = 每个决策节点行动的笛卡尔积
    let strats = [[]];
    for (const a of decisionNodes) { const nx = []; for (const s of strats) for (let k = 0; k < nodes[a].acts.length; k++) nx.push([...s, k]); strats = nx; }
    const stratName = (s) => (s.length ? s.map((k, t) => nodes[decisionNodes[t]].acts[k]).join("") : "–");
    const outcome = (ai, s) => { const a = acts[ai], nd = nodes[a]; if (!nd.acts) return nd.pays[0]; const t = decisionNodes.indexOf(a); return nd.pays[s[t]]; };
    const A = acts.map((_, ai) => strats.map((s) => outcome(ai, s)[0]));
    const B = acts.map((_, ai) => strats.map((s) => outcome(ai, s)[1]));
    const n = acts.length, m = strats.length;
    const brA = A.map(() => Array(m).fill(false)), brB = A.map(() => Array(m).fill(false));
    for (let j = 0; j < m; j++) { const mx = Math.max(...A.map((r) => r[j])); for (let i = 0; i < n; i++) if (Math.abs(A[i][j] - mx) < EPS) brA[i][j] = true; }
    for (let i = 0; i < n; i++) { const mx = Math.max(...B[i]); for (let j = 0; j < m; j++) if (Math.abs(B[i][j] - mx) < EPS) brB[i][j] = true; }
    const ne = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if (brA[i][j] && brB[i][j]) ne.push([i, j]);
    // SPE：P2 在每个节点都最优 且 P1 对其最优
    const isP2Optimal = (s) => decisionNodes.every((a, t) => p2best[a].includes(s[t]));
    const spe = ne.filter(([i, j]) => isP2Optimal(strats[j]));
    // 逆向归纳文字
    const biLines = decisionNodes.map((a) => {
      const nd = nodes[a];
      return T(`“${a}” 之后，P2 比较 ${nd.acts.map((b, k) => `${b}→${fmt(nd.pays[k][1])}`).join("、")}，选 ${p2best[a].map((k) => nd.acts[k]).join("/")}。`, `After “${a}”, P2 compares ${nd.acts.map((b, k) => `${b}→${fmt(nd.pays[k][1])}`).join(", ")} and picks ${p2best[a].map((k) => nd.acts[k]).join("/")}.`);
    });
    const p1vals = acts.map((a) => { const nd = nodes[a]; if (!nd.acts) return nd.pays[0][0]; return Math.max(...p2best[a].map((k) => nd.pays[k][0])); });
    const p1mx = Math.max(...p1vals);
    const p1best = acts.filter((_, i) => Math.abs(p1vals[i] - p1mx) < EPS);
    biLines.push(T(`P1 比较 ${acts.map((a, i) => `${a}→${fmt(p1vals[i])}`).join("、")}，选 ${p1best.join("/")}。`, `P1 compares ${acts.map((a, i) => `${a}→${fmt(p1vals[i])}`).join(", ")} and picks ${p1best.join("/")}.`));
    return { acts, nodes, decisionNodes, strats, stratName, A, B, brA, brB, ne, spe, biLines, p2best, p1best };
  }

  function treeSVG(s) {
    const { acts, nodes, p2best, p1best } = s;
    const W = 640, H = 300;
    const n = acts.length;
    const xs = acts.map((_, i) => (W / (n + 1)) * (i + 1));
    let out = "";
    const nodeR = 12;
    out += `<circle cx="${W / 2}" cy="40" r="${nodeR}" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="${W / 2}" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">P1</text>`;
    acts.forEach((a, i) => {
      const chosen = p1best.includes(a);
      out += `<line x1="${W / 2}" y1="52" x2="${xs[i]}" y2="128" stroke="${chosen ? "var(--green)" : "var(--line)"}" stroke-width="${chosen ? 3 : 2}"/>`;
      out += `<text x="${(W / 2 + xs[i]) / 2 + (xs[i] < W / 2 ? -14 : xs[i] > W / 2 ? 14 : 0)}" y="86" text-anchor="middle" font-size="11" font-weight="${chosen ? 700 : 400}" fill="${chosen ? "var(--green)" : "var(--muted)"}">${a}</text>`;
      const nd = nodes[a];
      if (!nd.acts) {
        out += `<rect x="${xs[i] - 34}" y="128" width="68" height="24" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><text x="${xs[i]}" y="144" text-anchor="middle" font-size="11" fill="var(--ink)">(${fmt(nd.pays[0][0])}, ${fmt(nd.pays[0][1])})</text>`;
        return;
      }
      out += `<circle cx="${xs[i]}" cy="140" r="${nodeR}" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="${xs[i]}" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="var(--blue)">P2</text>`;
      const k = nd.acts.length, span = Math.min(150, W / (n + 1) - 20);
      nd.acts.forEach((b, t) => {
        const lx = xs[i] + (k === 1 ? 0 : -span / 2 + (span * t) / (k - 1));
        const best = p2best[a].includes(t);
        out += `<line x1="${xs[i]}" y1="152" x2="${lx}" y2="230" stroke="${best ? "var(--green)" : "var(--red)"}" stroke-width="${best ? 3 : 2}" ${best ? "" : 'stroke-dasharray="5 4"'}/>`;
        out += `<text x="${(xs[i] + lx) / 2 + (lx < xs[i] ? -12 : lx > xs[i] ? 12 : 0)}" y="192" text-anchor="middle" font-size="11" font-weight="${best ? 700 : 400}" fill="${best ? "var(--green)" : "var(--red)"}">${b}</text>`;
        out += `<rect x="${lx - 32}" y="232" width="64" height="24" rx="6" fill="${best ? "var(--green-soft)" : "var(--surface-2)"}" stroke="${best ? "var(--green)" : "var(--line)"}"/><text x="${lx}" y="248" text-anchor="middle" font-size="11" font-weight="${best ? 700 : 400}" fill="var(--ink)">(${fmt(nd.pays[t][0])}, ${fmt(nd.pays[t][1])})</text>`;
      });
    });
    out += `<text x="${W / 2}" y="286" text-anchor="middle" font-size="11" fill="var(--muted)">${T("绿 = 逆向归纳选中；红虚线 = 不会真的执行的行动", "green = chosen by backward induction; red dashed = an action that would never be carried out")}</text>`;
    return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" font-family="Inter, system-ui, sans-serif">${out}</svg></div>`;
  }

  function paintTree() {
    let s = null, err = "";
    try { s = solveTree(parseTree(treeSpec)); } catch (e) { err = e.message; }
    let body = "";
    if (s) {
      stats.spe = s.spe.length ? s.spe.map(([i, j]) => `(${s.acts[i]}, ${s.stratName(s.strats[j])})`).join(" ") : "0";
      const table = `<table class="pm"><tr><th></th>${s.strats.map((st) => `<th><span class="p2">${s.stratName(st)}</span></th>`).join("")}</tr>${s.acts.map((a, i) => `<tr><th><span class="p1">${a}</span></th>${s.strats.map((st, j) => { const isNE = s.ne.some(([x, y]) => x === i && y === j); const isSPE = s.spe.some(([x, y]) => x === i && y === j); return `<td class="${[isNE ? "hl" : "", s.brA[i][j] ? "br" : "", s.brB[i][j] ? "br2" : ""].join(" ")}">${fmt(s.A[i][j])}, ${fmt(s.B[i][j])}${isSPE ? " ★" : ""}</td>`; }).join("")}</tr>`).join("")}</table>`;
      body = `
        <div class="demo-grid">
          <div class="demo-block"><label class="demo-label">${T("博弈树与逆向归纳", "Tree and backward induction")}</label>${treeSVG(s)}
            <div class="demo-log">${s.biLines.map((l) => `<div>${l}</div>`).join("")}</div></div>
          <div class="demo-block"><label class="demo-label">${T(`标准式：P2 有 ${s.decisionNodes.map((a) => s.nodes[a].acts.length).join("×") || 1} = ${s.strats.length} 条完整计划（★ = 子博弈完美）`, `Normal form: P2 has ${s.decisionNodes.map((a) => s.nodes[a].acts.length).join("×") || 1} = ${s.strats.length} complete plans (★ = subgame-perfect)`)}</label>
            ${table}
            <div class="demo-log">
              <div class="${s.ne.length ? "ok" : "warn"}">${T("纳什均衡", "Nash equilibria")} (${s.ne.length})${T("：", ": ")}${s.ne.map(([i, j]) => `<b>(${s.acts[i]}, ${s.stratName(s.strats[j])})</b>`).join(T("；", "; ")) || "–"}</div>
              <div class="ok">${T("子博弈完美均衡", "Subgame-perfect equilibria")} (${s.spe.length})${T("：", ": ")}${s.spe.map(([i, j]) => `<b>(${s.acts[i]}, ${s.stratName(s.strats[j])})</b>`).join(T("；", "; ")) || "–"}</div>
              ${s.ne.length > s.spe.length ? `<div class="bad">${T("被筛掉的纳什均衡靠不可信的威胁或路径外的非理性计划撑着——课文第 ③ 部分。", "The filtered-out Nash equilibria rest on incredible threats or irrational off-path plans — part ③ of the lesson.")}</div>` : ""}
            </div></div>
        </div>`;
    } else { stats.spe = "–"; body = `<div class="demo-block"><div class="demo-log"><div class="bad">${T("解析失败：", "Parse error: ")}${err}</div></div></div>`; }
    panel.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("树的文本规格：先写 P1 的行动，再为每个行动写 P2 的行动与终点收益 (P1, P2)，或直接写终点 “B -> (2,2)”", "Text spec: list P1's actions, then for each action give P2's actions and terminal payoffs (P1, P2), or a direct terminal “B -> (2,2)”")}</label>
        <div class="demo-row"><input id="sw-spec" type="text" value="${treeSpec.replace(/"/g, "&quot;")}" style="flex:1;min-width:260px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--surface-2);color:var(--ink);font:inherit;font-size:13px" /><button class="demo-btn" id="sw-spec-go">${T("解", "Solve")}</button></div>
        <div class="demo-btns">
          <button class="demo-btn" data-spec="P1: L,W; L: P2: P,I -> (-2,1),(3,3); W: P2: E,N -> (0,4),(1,2)">${T("课文：发布/等待", "Lesson: Launch/Wait")}</button>
          <button class="demo-btn" data-spec="P1: Out,In; Out -> (0,5); In: P2: Fight,Accommodate -> (-1,1),(2,2)">${T("进入博弈", "Entry game")}</button>
          <button class="demo-btn" data-spec="P1: High,Low; High: P2: High,Low -> (4,4),(1,5); Low: P2: High,Low -> (5,1),(2,2)">${T("序贯定价（囚徒困境）", "Sequential pricing (PD)")}</button>
          <button class="demo-btn" data-spec="P1: A,B,C; A: P2: x,y -> (2,1),(0,0); B: P2: x,y -> (1,2),(3,1); C -> (2,2)">${T("三叉 + 终点", "Three-way + terminal")}</button>
        </div>
      </div>${body}`;
    const go = () => { treeSpec = panel.querySelector("#sw-spec").value; paintTree(); paintStats(); };
    panel.querySelector("#sw-spec-go").addEventListener("click", go);
    panel.querySelector("#sw-spec").addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
    panel.querySelectorAll("[data-spec]").forEach((b) => b.addEventListener("click", () => { treeSpec = b.dataset.spec; paintTree(); paintStats(); }));
  }

  // ======================================================================
  // ④ 贝叶斯截断
  // ======================================================================
  function paintBayes() {
    const { C, M, D, mode, r } = bay;
    const P = (c) => (mode === "fixed" ? r : Math.min(Math.max(c / C, 0), 1));
    const f = (c) => (1 - P(c)) * M + P(c) * D - c; // 边际类型的净收益
    // 二分求 c*：f 递减
    let cStar;
    if (f(C) >= 0) cStar = C; else if (f(0) <= 0) cStar = 0; else { let lo = 0, hi = C; for (let k = 0; k < 60; k++) { const mid = (lo + hi) / 2; if (f(mid) > 0) lo = mid; else hi = mid; } cStar = (lo + hi) / 2; }
    stats.cut = fmt(cStar);
    const Pstar = P(cStar);
    const gross = (1 - Pstar) * M + Pstar * D;
    const res = lineChart({ fns: [{ f: (c) => gross - c, cls: "line" }, { f: (c) => (1 - P(c)) * M + P(c) * D - c, cls: "line2" }], lo: 0, hi: C, xlabel: T("你的进入成本 c", "your entry cost c"), markerX: cStar, markerLabel: "c* = " + fmt(cStar), forceZero: true, uid: "swb" });
    const slider = (id, label, val, min, max, step) => `<label class="demo-label">${label} = <b>${fmt(val)}</b></label><input class="demo-slider" type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" />`;
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("对手的行为", "Rival's behavior")}</label>
          <div class="demo-seg" id="sw-bmode"><button data-m="sym" class="${mode === "sym" ? "on" : ""}">${T("对称均衡（对手也用 c*）", "Symmetric equilibrium (rival uses c* too)")}</button><button data-m="fixed" class="${mode === "fixed" ? "on" : ""}">${T("固定进入概率 r", "Fixed entry probability r")}</button></div>
          ${slider("sw-C", T("成本上界 C（c 均匀于 [0, C]）", "Cost upper bound C (c uniform on [0, C])"), C, 0.5, 2, 0.05)}
          ${slider("sw-M", T("独占毛利 M", "Monopoly gross profit M"), M, 0.2, 2, 0.05)}
          ${slider("sw-D", T("共存毛利 D", "Duopoly gross profit D"), D, 0, 1.5, 0.05)}
          ${mode === "fixed" ? slider("sw-r", T("对手进入概率 r", "Rival's entry probability r"), r, 0, 1, 0.05) : ""}
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("边际类型的无差异", "The marginal type's indifference")}</label>
          <div class="demo-log">
            <div>${T("猜均衡形式：成本 c &lt; c* 就进入。对手进入的概率 P =", "Guess the form: enter iff c &lt; c*. The rival enters with probability P =")} ${mode === "fixed" ? "r = " + fmt(r) : "c*/C = " + fmt(Pstar)}${T("。", ".")}</div>
            <div class="ok">${T("边际类型 c* 恰好无差异：", "The marginal type c* is exactly indifferent: ")}(1 − ${fmt(Pstar)})·${fmt(M)} + ${fmt(Pstar)}·${fmt(D)} = <b>${fmt(gross)}</b> = c*${cStar >= C - 1e-9 ? T("（上界：所有类型都进）", " (capped at C: every type enters)") : cStar <= 1e-9 ? T("（下界：没人进）", " (floored at 0: nobody enters)") : ""}</div>
            ${mode === "sym" ? `<div>${T("解析解：c* = M·C / (C + M − D) =", "Closed form: c* = M·C / (C + M − D) =")} ${fmt(M * C)} / ${fmt(C + M - D)} = <b>${fmt(Math.min(C, (M * C) / (C + M - D)))}</b>${T("；上面的数值二分应与之一致。", "; the bisection above should agree.")}</div>` : ""}
            <div>${T("成本 c 的类型进入的净收益 = 毛利 − c：青线用均衡时对手的 P，蓝线让 P 随 c 变（对称情形）。两线都在 c* 处穿零。", "A type with cost c nets gross − c: the teal line uses the rival's equilibrium P, the blue line lets P vary with c (symmetric case). Both cross zero at c*.")}</div>
            <div class="warn">${T("常见滑倒：把 P 写成 1/2（“假设 50/50”）。课文数字 C=1, M=1, D=0.4 给 c* = 0.625，而固定 r = 0.5 给 0.7。", "Common slip: setting P = 1/2 (“assume 50/50”). The lesson's C=1, M=1, D=0.4 gives c* = 0.625, while a fixed r = 0.5 gives 0.7.")}</div>
          </div>
          ${chartBlock(res, [["var(--orange)", T("净收益（均衡 P）", "net payoff (equilibrium P)")], ["var(--blue)", T("净收益（P 随 c 变）", "net payoff (P varies with c)")]])}
        </div>
      </div>`;
    const bind = (id, key) => { const el = panel.querySelector(id); if (el) el.addEventListener("input", (e) => { bay[key] = +e.target.value; paintBayes(); paintStats(); }); };
    bind("#sw-C", "C"); bind("#sw-M", "M"); bind("#sw-D", "D"); bind("#sw-r", "r");
    panel.querySelectorAll("#sw-bmode button").forEach((b) => b.addEventListener("click", () => { bay.mode = b.dataset.m; paintBayes(); paintStats(); }));
  }

  // ======================================================================
  // ⑤ 连续策略
  // ======================================================================
  function paintCont() {
    const slider = (id, label, val, min, max, step) => `<label class="demo-label">${label} = <b>${fmt(val)}</b></label><input class="demo-slider" type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" />`;
    let left = "", right = "";
    if (cont.model === "cournot") {
      const { a, c1, c2 } = cont;
      const q1 = (a - 2 * c1 + c2) / 3, q2 = (a - 2 * c2 + c1) / 3;
      const Pn = a - q1 - q2, pi1 = (Pn - c1) * q1, pi2 = (Pn - c2) * q2;
      const s1 = (a - 2 * c1 + c2) / 2, s2 = (a - c2 - s1) / 2, Ps = a - s1 - s2, spi1 = (Ps - c1) * s1, spi2 = (Ps - c2) * s2;
      stats.inter = `q = (${fmt(q1)}, ${fmt(q2)})`;
      const hi = Math.max(a - c1, a - c2) * 0.6;
      const res = lineChart({ fns: [{ f: (x) => (a - c1 - 2 * x >= 0 ? a - c1 - 2 * x : NaN), cls: "line" }, { f: (x) => Math.max(0, (a - c2 - x) / 2), cls: "line2" }], lo: 0, hi: Math.max(1, hi), xlabel: "q1", markerX: q1, markerLabel: "q1* = " + fmt(q1), forceZero: true, uid: "swc" });
      left = `
        ${slider("sw-a", T("需求截距 a（P = a − q1 − q2）", "Demand intercept a (P = a − q1 − q2)"), a, 40, 200, 1)}
        ${slider("sw-c1", T("企业 1 的成本 c1", "Firm 1 cost c1"), c1, 0, 60, 1)}
        ${slider("sw-c2", T("企业 2 的成本 c2", "Firm 2 cost c2"), c2, 0, 60, 1)}
        <div class="demo-log">
          <div>${T("一阶条件：", "First-order conditions: ")}∂π1/∂q1 = ${fmt(a - c1)} − 2q1 − q2 = 0 ⇒ <b>q1 = (${fmt(a - c1)} − q2)/2</b>${T("；", "; ")}q2 = (${fmt(a - c2)} − q1)/2${T("。二阶导 −2 < 0 ✓", ". Second derivative −2 < 0 ✓")}</div>
          <div class="ok">${T("交点（古诺–纳什）：", "Intersection (Cournot–Nash): ")}q1 = (a − 2c1 + c2)/3 = <b>${fmt(q1)}</b>${T("，", ", ")}q2 = <b>${fmt(q2)}</b>${T("，价格", ", price")} ${fmt(Pn)}${T("，利润", ", profits")} (${fmt(pi1)}, ${fmt(pi2)})${Math.abs(c1 - c2) > 1e-9 ? T("——不对称，别套“相等”。", " — asymmetric: don't impose equality.") : ""}</div>
          <div>${T("斯塔克伯格（企业 1 先动）：把 q2 = (a − c2 − q1)/2 代回 π1，一阶条件给", "Stackelberg (firm 1 leads): substitute q2 = (a − c2 − q1)/2 into π1; the FOC gives")} q1 = (a − 2c1 + c2)/2 = <b>${fmt(s1)}</b>${T("，", ", ")}q2 = <b>${fmt(s2)}</b>${T("，利润", ", profits")} (${fmt(spi1)}, ${fmt(spi2)})${T("——数量是策略替代品，先动者赚更多。", " — quantities are strategic substitutes; the leader earns more.")}</div>
        </div>`;
      right = `<label class="demo-label">${T("反应函数（横轴 q1，纵轴 q2）", "Reaction functions (q1 on x, q2 on y)")}</label>${chartBlock(res, [["var(--orange)", T("企业 1 的最优反应", "firm 1 best response")], ["var(--blue)", T("企业 2 的最优反应", "firm 2 best response")]])}`;
    } else {
      const { alpha, d, c } = cont;
      const p = (alpha + c) / (2 - d);
      const q = alpha - p + d * p, pi = (p - c) * q;
      const K = alpha * (1 + d / 2) + (d * c) / 2, L = 1 - (d * d) / 2;
      const p1 = (K + L * c) / (2 * L), p2 = (alpha + c + d * p1) / 2;
      const q1 = alpha - p1 + d * p2, q2 = alpha - p2 + d * p1, spi1 = (p1 - c) * q1, spi2 = (p2 - c) * q2;
      stats.inter = `p = (${fmt(p)}, ${fmt(p)})`;
      const hi = Math.max(p * 2, 1);
      const fns = [{ f: (x) => (alpha + c + d * x) / 2, cls: "line2" }];
      if (d > 1e-9) fns.unshift({ f: (x) => ((2 * x - alpha - c) / d >= 0 ? (2 * x - alpha - c) / d : NaN), cls: "line" });
      const res = lineChart({ fns, lo: 0, hi, xlabel: "p1", markerX: p, markerLabel: "p* = " + fmt(p), forceZero: true, uid: "swb2" });
      left = `
        ${slider("sw-alpha", T("需求截距 α（q_i = α − p_i + d·p_j）", "Demand intercept α (q_i = α − p_i + d·p_j)"), alpha, 4, 30, 0.5)}
        ${slider("sw-d", T("替代度 d", "Substitutability d"), d, 0, 0.95, 0.05)}
        ${slider("sw-c", T("单位成本 c", "Unit cost c"), c, 0, 10, 0.5)}
        <div class="demo-log">
          <div>${T("一阶条件：", "First-order condition: ")}∂π1/∂p1 = ${fmt(alpha + c)} − 2p1 + ${fmt(d)}p2 = 0 ⇒ <b>p1 = ${fmt((alpha + c) / 2)} + ${fmt(d / 2)}·p2</b>${T("——向上倾斜：价格是策略互补品。", " — upward sloping: prices are strategic complements.")}</div>
          <div class="ok">${T("交点（伯特兰–纳什）：", "Intersection (Bertrand–Nash): ")}p = (α + c)/(2 − d) = <b>${fmt(p)}</b>${T("，各卖", ", quantity")} ${fmt(q)}${T("，利润各", ", profit each")} ${fmt(pi)}</div>
          <div>${T("价格领导（企业 1 先动）：代入 p2 = (α + c + d·p1)/2，一阶条件给", "Price leadership (firm 1 first): substitute p2 = (α + c + d·p1)/2; the FOC gives")} p1 = <b>${fmt(p1)}</b>${T("，", ", ")}p2 = <b>${fmt(p2)}</b>${T("，利润", ", profits")} (${fmt(spi1)}, ${fmt(spi2)})${spi2 > spi1 + 1e-9 ? T("——追随者赚得更多：互补品下是后动优势。", " — the follower earns more: second-mover advantage under complements.") : ""}</div>
        </div>`;
      right = `<label class="demo-label">${T("反应函数（横轴 p1，纵轴 p2）", "Reaction functions (p1 on x, p2 on y)")}</label>${chartBlock(res, [["var(--orange)", T("企业 1 的最优反应", "firm 1 best response")], ["var(--blue)", T("企业 2 的最优反应", "firm 2 best response")]])}`;
    }
    panel.innerHTML = `
      <div class="demo-block"><div class="demo-seg" id="sw-cmodel"><button data-m="cournot" class="${cont.model === "cournot" ? "on" : ""}">${T("古诺（产量）", "Cournot (quantities)")}</button><button data-m="bertrand" class="${cont.model === "bertrand" ? "on" : ""}">${T("差异化伯特兰（价格）", "Differentiated Bertrand (prices)")}</button></div></div>
      <div class="demo-grid"><div class="demo-block">${left}</div><div class="demo-block">${right}</div></div>`;
    const bind = (id, key) => { const el = panel.querySelector(id); if (el) el.addEventListener("input", (e) => { cont[key] = +e.target.value; paintCont(); paintStats(); }); };
    bind("#sw-a", "a"); bind("#sw-c1", "c1"); bind("#sw-c2", "c2"); bind("#sw-alpha", "alpha"); bind("#sw-d", "d"); bind("#sw-c", "c");
    panel.querySelectorAll("#sw-cmodel button").forEach((b) => b.addEventListener("click", () => { cont.model = b.dataset.m; paintCont(); paintStats(); }));
  }

  // ---------- 页签 ----------
  const painters = { nf: paintNF, lines: paintLines, tree: paintTree, bayes: paintBayes, cont: paintCont };
  root.querySelectorAll("#sw-tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.tab;
    root.querySelectorAll("#sw-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    painters[tab](); paintStats();
  }));

  // 初始：把五页的统计都算一遍，再显示第一页
  paintTree(); paintBayes(); paintCont(); paintLines(); paintNF();
  paintStats();
}
