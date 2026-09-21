// 交互演示：用计算去读原著。四个标签页——
// ① 极小极大（冯·诺依曼 1928）：可编辑 3×3 零和矩阵，算纯策略的 maximin / minimax 缺口，再用支撑枚举精确解出混合策略的值，并用虚拟对局（Brown 1951 / Robinson 1951）迭代 2000 轮验证；
// ② vNM 效用（1944）：三个彩票 + 用户给结果打分，检验独立性公理与“是否存在任何期望效用表示”（阿莱悖论预设）；
// ③ 纳什不动点（1950）：2×2 博弈的两条最优反应阶梯画在单位正方形里，交点 = 纳什均衡；
// ④ 纳什讨价还价解 vs 纳什纲领（1950/1953）：饼 100，谈崩点可编辑，鲁宾斯坦轮流出价随 δ → 1 收敛到纳什解。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const fmt = (x, d = 2) => (Number.isInteger(x) ? String(x) : (+x).toFixed(d).replace(/\.?0+$/, ""));

  // ---------- state ----------
  const st = {
    tab: "mm",
    // ① zero-sum matrix: payoff to row player (entrant's share points)
    A: [[-2, 6, 1], [3, 2, -1], [1, 3, 2]],
    // ② vNM: 4 outcomes (money, in millions), 3 lotteries, utilities 0–100, stated preferences
    out: [0, 1, 5, 30],
    L: [[0, 0, 1, 0], [0, 0.6, 0, 0.4], [1, 0, 0, 0]],
    u: [0, 30, 60, 100],
    alpha: 0.5,
    pref: { "01": "a", "02": "a", "12": "a", mix: "a" }, // a = prefer first, b = prefer second, i = indifferent
    // ③ 2×2 game [[a,b],...] index r*2+c → [row, col]
    G: [[4, 4], [0, 3], [3, 0], [3, 3]],
    gNames: { rows: [T("猎鹿", "Stag"), T("猎兔", "Hare")], cols: [T("猎鹿", "Stag"), T("猎兔", "Hare")] },
    // ④ bargaining
    d1: 20, d2: 0, delta: 0.8,
    note: "founder",
  };

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("📜 用计算读原著：极小极大 · vNM 效用 · 纳什的不动点 · 纳什纲领", "📜 Reading the canon by computing it: minimax · vNM utility · Nash's fixed point · the Nash program")}</div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("零和博弈的值 v", "Value of the zero-sum game v")}</div><div class="v acc" id="cr-s-value">–</div></div>
        <div class="stat"><div class="k">${T("偏好与期望效用一致？", "Preferences EU-consistent?")}</div><div class="v" id="cr-s-eu">–</div></div>
        <div class="stat"><div class="k">${T("2×2 博弈的均衡数", "Equilibria in the 2×2 game")}</div><div class="v" id="cr-s-ne">–</div></div>
        <div class="stat"><div class="k">${T("纳什讨价还价解", "Nash bargaining solution")}</div><div class="v" id="cr-s-nb">–</div></div>
      </div>
      <div class="demo-block">
        <div class="demo-seg" id="cr-tabs">
          <button data-t="mm" class="on">${T("① 极小极大 1928", "① Minimax 1928")}</button>
          <button data-t="eu">${T("② vNM 效用 1944", "② vNM utility 1944")}</button>
          <button data-t="fp">${T("③ 纳什的不动点 1950", "③ Nash's fixed point 1950")}</button>
          <button data-t="nb">${T("④ 讨价还价 vs 纲领 1953", "④ Bargaining vs the program 1953")}</button>
        </div>
      </div>
      <div id="cr-panel"></div>
      <p class="demo-tip">${T(
        "<strong>看什么：</strong>在 ① 里只改一个格子的数，博弈的值 v 会<strong>连续地</strong>跟着动——纯策略的 maximin 与 minimax 会跳、会卡住，混合值不会，这种连续性就是不动点定理在干活。在 ③ 里数一数两条阶梯的交点：囚徒困境 1 个（角上）、猜硬币 1 个（正中央）、猎鹿 3 个——纳什 1950 年那一页纸的全部内容就是“这两条线必然相交”。",
        "<strong>What to watch:</strong> in ① change a single cell and the value v moves <strong>continuously</strong> — the pure maximin and minimax jump and get stuck, the mixed value never does; that continuity is the fixed-point theorem at work. In ③ count the crossings of the two staircases: prisoner's dilemma 1 (in a corner), matching pennies 1 (dead centre), stag hunt 3 — Nash's entire 1950 page says “these two lines must cross.”"
      )}</p>
    </div>`;

  const panel = root.querySelector("#cr-panel");
  const $ = (sel) => root.querySelector(sel);

  // ---------- ① minimax ----------
  // Solve a k×k linear system by Gaussian elimination; returns null if singular.
  function solveLin(M, b) {
    const n = b.length, a = M.map((r, i) => [...r, b[i]]);
    for (let c = 0; c < n; c++) {
      let piv = c;
      for (let r = c + 1; r < n; r++) if (Math.abs(a[r][c]) > Math.abs(a[piv][c])) piv = r;
      if (Math.abs(a[piv][c]) < 1e-12) return null;
      [a[c], a[piv]] = [a[piv], a[c]];
      for (let r = 0; r < n; r++) {
        if (r === c) continue;
        const f = a[r][c] / a[c][c];
        for (let k = c; k <= n; k++) a[r][k] -= f * a[c][k];
      }
    }
    return a.map((r, i) => r[n] / r[i]);
  }
  const subsets = (n) => { const out = []; for (let m = 1; m < (1 << n); m++) { const s = []; for (let i = 0; i < n; i++) if (m & (1 << i)) s.push(i); out.push(s); } return out; };

  // Exact value via support enumeration (row player maximises, column minimises).
  function solveZeroSum(A) {
    const m = A.length, n = A[0].length, eps = 1e-9;
    const rs = subsets(m), cs = subsets(n);
    for (const R of rs) for (const C of cs) {
      if (R.length !== C.length) continue;
      const k = R.length;
      // row mix x over R and value v: for each j in C: sum_i x_i A[i][j] = v ; sum x = 1
      const M1 = [], b1 = [];
      for (const j of C) { M1.push([...R.map((i) => A[i][j]), -1]); b1.push(0); }
      M1.push([...R.map(() => 1), 0]); b1.push(1);
      const s1 = solveLin(M1, b1);
      if (!s1) continue;
      const x = s1.slice(0, k), v = s1[k];
      if (x.some((t) => t < -eps)) continue;
      // column mix y over C: for each i in R: sum_j A[i][j] y_j = v ; sum y = 1
      const M2 = [], b2 = [];
      for (const i of R) { M2.push([...C.map((j) => A[i][j]), -1]); b2.push(0); }
      M2.push([...C.map(() => 1), 0]); b2.push(1);
      const s2 = solveLin(M2, b2);
      if (!s2) continue;
      const y = s2.slice(0, k), v2 = s2[k];
      if (y.some((t) => t < -eps) || Math.abs(v - v2) > 1e-6) continue;
      // no profitable deviation outside supports
      let ok = true;
      for (let j = 0; j < n && ok; j++) if (!C.includes(j)) { let s = 0; R.forEach((i, t) => { s += x[t] * A[i][j]; }); if (s < v - eps) ok = false; }
      for (let i = 0; i < m && ok; i++) if (!R.includes(i)) { let s = 0; C.forEach((j, t) => { s += A[i][j] * y[t]; }); if (s > v + eps) ok = false; }
      if (!ok) continue;
      const X = Array(m).fill(0), Y = Array(n).fill(0);
      R.forEach((i, t) => { X[i] = Math.max(0, x[t]); }); C.forEach((j, t) => { Y[j] = Math.max(0, y[t]); });
      return { v, x: X, y: Y };
    }
    return null;
  }
  // Fictitious play (Brown 1951); Robinson 1951 proved convergence for two-person zero-sum games.
  function fictitiousPlay(A, rounds) {
    const m = A.length, n = A[0].length;
    const cr = Array(m).fill(0), cc = Array(n).fill(0);
    let r0 = 0, c0 = 0;
    for (let t = 0; t < rounds; t++) {
      cr[r0]++; cc[c0]++;
      // row best-responds to column's empirical mix; column to row's
      let best = -Infinity, br = 0;
      for (let i = 0; i < m; i++) { let s = 0; for (let j = 0; j < n; j++) s += A[i][j] * cc[j]; if (s > best) { best = s; br = i; } }
      let worst = Infinity, bc = 0;
      for (let j = 0; j < n; j++) { let s = 0; for (let i = 0; i < m; i++) s += A[i][j] * cr[i]; if (s < worst) { worst = s; bc = j; } }
      r0 = br; c0 = bc;
    }
    const x = cr.map((c) => c / rounds), y = cc.map((c) => c / rounds);
    const lo = Math.min(...Array.from({ length: n }, (_, j) => x.reduce((s, xi, i) => s + xi * A[i][j], 0)));
    const hi = Math.max(...Array.from({ length: m }, (_, i) => y.reduce((s, yj, j) => s + A[i][j] * yj, 0)));
    return { x, y, lo, hi };
  }

  const rowN = [T("低价", "Low price"), T("高端", "Premium"), T("垂直细分", "Niche")];
  const colN = [T("跟进降价", "Match price"), T("忽视", "Ignore"), T("捆绑", "Bundle")];

  function renderMM() {
    const A = st.A;
    const rowMin = A.map((r) => Math.min(...r)), colMax = [0, 1, 2].map((j) => Math.max(...A.map((r) => r[j])));
    const maximin = Math.max(...rowMin), minimax = Math.min(...colMax);
    const ri = rowMin.indexOf(maximin), cj = colMax.indexOf(minimax);
    const sol = solveZeroSum(A);
    const fp = fictitiousPlay(A, 2000);
    const v = sol ? sol.v : (fp.lo + fp.hi) / 2;
    $("#cr-s-value").textContent = fmt(v);
    const cell = (i, j) => `<td class="${i === ri && j === cj && maximin === minimax ? "hl" : ""}"><input class="pm-in" data-i="${i}" data-j="${j}" value="${fmt(A[i][j])}" aria-label="payoff" /></td>`;
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("零和矩阵：格子里是行玩家（进入者）抢到的份额点数，列玩家（在位者）失去同样多。直接改数字。", "Zero-sum matrix: each cell is the row player's (entrant's) share gain; the column player (incumbent) loses the same. Edit freely.")}</label>
          <table class="pm">
            <tr><th></th>${colN.map((c) => `<th><span class="p2">${c}</span></th>`).join("")}<th>${T("行最小", "Row min")}</th></tr>
            ${[0, 1, 2].map((i) => `<tr><th><span class="p1">${rowN[i]}</span></th>${[0, 1, 2].map((j) => cell(i, j)).join("")}<td>${fmt(rowMin[i])}${i === ri ? " ★" : ""}</td></tr>`).join("")}
            <tr><th>${T("列最大", "Col max")}</th>${[0, 1, 2].map((j) => `<td>${fmt(colMax[j])}${j === cj ? " ★" : ""}</td>`).join("")}<td></td></tr>
          </table>
          <div class="stat-row">
            <div class="stat"><div class="k">${T("纯策略 maximin（行的保底）", "Pure maximin (row's floor)")}</div><div class="v">${fmt(maximin)}</div></div>
            <div class="stat"><div class="k">${T("纯策略 minimax（列的封顶）", "Pure minimax (column's ceiling)")}</div><div class="v">${fmt(minimax)}</div></div>
            <div class="stat"><div class="k">${T("缺口", "Gap")}</div><div class="v ${minimax - maximin > 1e-9 ? "neg" : "pos"}">${fmt(minimax - maximin)}</div></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("混合策略：博弈的值与最优混合", "Mixed strategies: the value and the optimal mixes")}</label>
          <div class="demo-log" id="cr-mm-log"></div>
        </div>
      </div>`;
    const lines = [];
    if (minimax - maximin > 1e-9) lines.push(`<div class="warn">${T("纯策略下 maximin < minimax：行玩家只能保底 ", "In pure strategies maximin < minimax: the row player can only guarantee ")}${fmt(maximin)}${T("，列玩家却要防到 ", ", while the column player must guard against ")}${fmt(minimax)}${T("。没有鞍点，没有“值”。", ". No saddle point, no value.")}</div>`);
    else lines.push(`<div class="ok">${T("鞍点！纯策略下两边的最坏打算已经相等，值 = ", "Saddle point: both sides' worst cases already agree in pure strategies; value = ")}${fmt(maximin)}${T("。混合策略在这里不需要。", ". No mixing needed.")}</div>`);
    if (sol) {
      lines.push(`<div class="ok"><b>${T("极小极大定理：v = ", "Minimax theorem: v = ")}${fmt(sol.v, 3)}</b>${T("（支撑枚举精确求解）", " (exact, by support enumeration)")}</div>`);
      lines.push(`<div>${T("行玩家的最优混合 x = (", "Row's optimal mix x = (")}${sol.x.map((t) => fmt(t)).join(", ")})${T("；列玩家的最优混合 y = (", "; column's optimal mix y = (")}${sol.y.map((t) => fmt(t)).join(", ")})</div>`);
      lines.push(`<div>${T("安全解释：行玩家玩 x，无论列怎么选都至少拿 v；列玩家玩 y，无论行怎么选都至多赔 v。两个“最坏打算”在 v 相遇——这就是 1928 年定理说的“值”。", "Security reading: playing x, the row player gets at least v whatever the column does; playing y, the column loses at most v whatever the row does. The two worst cases meet at v — that meeting point is the “value” of 1928.")}</div>`);
    } else {
      lines.push(`<div class="warn">${T("支撑枚举遇到退化（例如两行完全相同），改用虚拟对局的估计。", "Support enumeration hit a degenerate case (e.g. identical rows); using the fictitious-play estimate.")}</div>`);
    }
    lines.push(`<div>${T("虚拟对局 2000 轮（Brown 1951；Robinson 1951 证明零和博弈下收敛）：经验混合 x ≈ (", "Fictitious play, 2,000 rounds (Brown 1951; Robinson 1951 proved convergence for zero-sum games): empirical mix x ≈ (")}${fp.x.map((t) => fmt(t)).join(", ")})${T("，值夹在 ", "; the value is bracketed in ")}[${fmt(fp.lo, 3)}, ${fmt(fp.hi, 3)}]${T("。", ".")}</div>`);
    $("#cr-mm-log").innerHTML = lines.join("");
    panel.querySelectorAll("input.pm-in").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value);
      if (!isFinite(v)) { inp.value = fmt(st.A[+inp.dataset.i][+inp.dataset.j]); return; }
      st.A[+inp.dataset.i][+inp.dataset.j] = v; renderMM();
    }));
  }

  // ---------- ② vNM utility ----------
  const EU = (L, u) => L.reduce((s, p, k) => s + p * u[k], 0);
  const mixL = (L1, L2, a) => L1.map((p, k) => a * p + (1 - a) * L2[k]);
  // Feasibility: does ANY u in [0,1]^4 satisfy all stated strict preferences / indifferences?
  // Constraints: c·u > 0 (strict) or c·u = 0 (indifferent). Maximise the minimum margin by random restarts + coordinate search.
  function euFeasible(cons) {
    const strict = cons.filter((c) => c.kind !== "i"), eq = cons.filter((c) => c.kind === "i");
    const margin = (u) => {
      let m = Infinity;
      for (const c of strict) m = Math.min(m, c.c.reduce((s, ci, k) => s + ci * u[k], 0));
      for (const c of eq) m = Math.min(m, -Math.abs(c.c.reduce((s, ci, k) => s + ci * u[k], 0)) + 1e-9);
      return strict.length || eq.length ? m : 1;
    };
    let best = -Infinity, bestU = null;
    let seed = 7;
    const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
    for (let r = 0; r < 40; r++) {
      let u = [0, 1, 2, 3].map(() => rnd());
      let m = margin(u), step = 0.25;
      while (step > 1e-4) {
        let improved = false;
        for (let k = 0; k < 4; k++) for (const d of [step, -step]) {
          const u2 = [...u]; u2[k] = Math.min(1, Math.max(0, u2[k] + d));
          const m2 = margin(u2);
          if (m2 > m + 1e-12) { u = u2; m = m2; improved = true; }
        }
        if (!improved) step /= 2;
      }
      if (m > best) { best = m; bestU = u; }
    }
    return { ok: best > 1e-6, margin: best, u: bestU };
  }
  function renderEU() {
    const { out, L, u, alpha, pref } = st;
    const names = ["L1", "L2", "L3"];
    const eu = L.map((l) => EU(l, u));
    const M1 = mixL(L[0], L[2], alpha), M2 = mixL(L[1], L[2], alpha);
    const euM = [EU(M1, u), EU(M2, u)];
    // stated-preference consistency check against ANY EU representation
    const cons = [];
    const addPair = (La, Lb, kind) => { const c = La.map((p, k) => p - Lb[k]); cons.push({ c: kind === "b" ? c.map((t) => -t) : c, kind }); };
    addPair(L[0], L[1], pref["01"]); addPair(L[0], L[2], pref["02"]); addPair(L[1], L[2], pref["12"]); addPair(M1, M2, pref.mix);
    const feas = euFeasible(cons);
    const indepOK = pref["01"] === pref.mix;
    const euStat = $("#cr-s-eu"); euStat.className = "v " + (feas.ok ? "pos" : "neg"); euStat.textContent = feas.ok ? T("一致", "Yes") : T("不一致", "No");
    const sym = (k) => (k === "a" ? "≻" : k === "b" ? "≺" : "∼");
    const lotRow = (i) => `<tr><th><span class="p1">${names[i]}</span></th>${[0, 1, 2, 3].map((k) => `<td><input class="pm-in" data-l="${i}" data-k="${k}" value="${fmt(L[i][k])}" aria-label="prob" /></td>`).join("")}<td><b>${fmt(eu[i], 1)}</b></td></tr>`;
    const radio = (key, a, b) => `<span class="demo-seg" data-pref="${key}"><button data-v="a" class="${pref[key] === "a" ? "on" : ""}">${a} ≻ ${b}</button><button data-v="i" class="${pref[key] === "i" ? "on" : ""}">∼</button><button data-v="b" class="${pref[key] === "b" ? "on" : ""}">${b} ≻ ${a}</button></span>`;
    panel.innerHTML = `
      <div class="demo-block">
        <div class="demo-btns">
          <button class="demo-btn" id="cr-eu-founder">${T("预设：创始人的收购 vs 继续做", "Preset: founder's buyout vs keep going")}</button>
          <button class="demo-btn" id="cr-eu-allais">${T("预设：阿莱悖论（1953）", "Preset: Allais paradox (1953)")}</button>
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("四个结果（单位：百万，可改）", "Four outcomes (in millions, editable)")}</label>
          <div class="demo-row">${[0, 1, 2, 3].map((k) => `<input class="pm-in" data-out="${k}" value="${fmt(out[k])}" style="width:56px" aria-label="outcome" />`).join(" ")}</div>
          <label class="demo-label">${T("你给每个结果打的效用分 0–100（拖动）", "The utility 0–100 you assign to each outcome (drag)")}</label>
          ${[0, 1, 2, 3].map((k) => `<div class="bar2"><span class="lab">u(${fmt(out[k])}M)</span><input class="demo-slider" style="flex:1" type="range" min="0" max="100" step="1" value="${u[k]}" data-u="${k}" /><span class="val" data-uv="${k}">${u[k]}</span></div>`).join("")}
          <label class="demo-label">${T("三个彩票（每行概率，会自动归一化）与按你的 u 算出的期望效用", "Three lotteries (probabilities per row, auto-normalised) and their expected utility under your u")}</label>
          <table class="pm"><tr><th></th>${[0, 1, 2, 3].map((k) => `<th>${fmt(out[k])}M</th>`).join("")}<th>EU</th></tr>${[0, 1, 2].map(lotRow).join("")}</table>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("你的偏好（陈述，不必和上面的 u 一致——这正是要检验的）", "Your stated preferences (they need not match your u above — that is what we test)")}</label>
          <div class="demo-row">${radio("01", "L1", "L2")}</div>
          <div class="demo-row">${radio("02", "L1", "L3")}</div>
          <div class="demo-row">${radio("12", "L2", "L3")}</div>
          <label class="demo-label">${T("独立性检验：把 L1 与 L2 各自以 α 与同一个 L3 混合，α =", "Independence test: mix L1 and L2 each with the same L3 at weight α =")} <b id="cr-alpha">${fmt(alpha)}</b></label>
          <input class="demo-slider" type="range" min="0.01" max="1" step="0.01" value="${alpha}" id="cr-alpha-in" />
          <div class="demo-meta">M1 = ${fmt(alpha)}·L1 + ${fmt(1 - alpha)}·L3 = (${M1.map((p) => fmt(p)).join(", ")})${T("；", "; ")}M2 = ${fmt(alpha)}·L2 + ${fmt(1 - alpha)}·L3 = (${M2.map((p) => fmt(p)).join(", ")})</div>
          <div class="demo-row">${radio("mix", "M1", "M2")}</div>
          <div class="demo-log" id="cr-eu-log"></div>
        </div>
      </div>`;
    const lines = [];
    if (st.note === "allais") lines.push(`<div>${T("阿莱 1953 的构造：L1 = 确定拿 1M，L2 = 10/11 拿 5M、1/11 拿 0，L3 = 确定拿 0。两者各以 α = 0.11 与 L3 混合，得到阿莱的 C（0.11 拿 1M）与 D（0.10 拿 5M）；若改为与“确定拿 1M”混合，就得到阿莱的 A（1M 确定）与 B（0.10 拿 5M、0.89 拿 1M、0.01 拿 0）。独立性要求 A ≻ B ⇔ L1 ≻ L2 ⇔ C ≻ D。大多数人选 A 和 D——也就是 L1 ≻ L2 却 M2 ≻ M1。", "Allais 1953, reconstructed: L1 = 1M for sure, L2 = 5M with prob. 10/11 (else 0), L3 = 0 for sure. Mixing each with L3 at α = 0.11 gives Allais's C (1M with prob. 0.11) and D (5M with prob. 0.10); mixing each with “1M for sure” instead gives his A (1M sure) and B (0.10→5M, 0.89→1M, 0.01→0). Independence requires A ≻ B ⇔ L1 ≻ L2 ⇔ C ≻ D. Most people choose A and D — that is, L1 ≻ L2 yet M2 ≻ M1.")}</div>`);
    else if (st.note === "founder") lines.push(`<div>${T("创始人预设：L1 = 确定 5M 的收购，L2 = 继续做（40% → 30M，60% → 1M），L3 = 公司归零。期望值 L2 = 13.4M 远高于 5M，但按凹的 u 未必。", "Founder preset: L1 = a sure 5M buyout, L2 = keep going (40% → 30M, 60% → 1M), L3 = the company goes to zero. L2's expected value, 13.4M, dwarfs 5M — but under a concave u it need not win.")}</div>`);
    lines.push(`<div>${T("按你的 u：", "Under your u: ")}EU(L1) = ${fmt(eu[0], 1)}, EU(L2) = ${fmt(eu[1], 1)}, EU(L3) = ${fmt(eu[2], 1)}${T("；", "; ")}EU(M1) − EU(M2) = ${fmt(euM[0] - euM[1], 2)} = α × (EU(L1) − EU(L2)) = ${fmt(alpha)} × ${fmt(eu[0] - eu[1], 2)}${T("——共同的 L3 部分抵消了，这就是独立性公理的代数内容。", " — the common L3 part cancels; that is the algebra behind the independence axiom.")}</div>`);
    lines.push(indepOK
      ? `<div class="ok">${T("独立性公理：你对 L1 vs L2 与 M1 vs M2 的排序一致（", "Independence: your ranking of L1 vs L2 matches M1 vs M2 (")}L1 ${sym(pref["01"])} L2, M1 ${sym(pref.mix)} M2${T("）。", ").")}</div>`
      : `<div class="bad">${T("违反独立性公理：你说 L1 ", "Independence violated: you said L1 ")}${sym(pref["01"])} L2${T("，却说 M1 ", " but M1 ")}${sym(pref.mix)} M2${T("。两对只差一个共同的 L3 成分，共同成分不该翻转排序。", ". The two pairs differ only by a common L3 component, which should not flip the ranking.")}</div>`);
    lines.push(feas.ok
      ? `<div class="ok">${T("可行性检验：存在一组效用 u ≈ (", "Feasibility: there exists a utility vector u ≈ (")}${feas.u.map((t) => fmt(100 * t, 0)).join(", ")})${T(" 让你陈述的全部偏好都等于期望效用的排序——你的偏好与某个期望效用表示一致。", ") under which every stated preference equals the expected-utility ranking — your preferences are consistent with some EU representation.")}</div>`
      : `<div class="bad">${T("可行性检验：不存在任何效用向量能同时满足你陈述的全部偏好（数值搜索，最大间隔 ", "Feasibility: no utility vector satisfies all your stated preferences at once (numerical search, best margin ")}${fmt(feas.margin, 3)}${T("）。这不是“你不理性”的道德判断，而是一个事实：没有一个 u 能把这些选择解释成算平均分。", "). This is not a moral verdict on your rationality; it is a fact: no single u explains these choices as averaging.")}</div>`);
    $("#cr-eu-log").innerHTML = lines.join("");
    // events
    panel.querySelectorAll("input[data-l]").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value); if (!isFinite(v) || v < 0) { renderEU(); return; }
      const i = +inp.dataset.l; st.L[i][+inp.dataset.k] = v;
      const s = st.L[i].reduce((a, b) => a + b, 0); if (s > 0) st.L[i] = st.L[i].map((p) => p / s);
      renderEU();
    }));
    panel.querySelectorAll("input[data-out]").forEach((inp) => inp.addEventListener("change", () => { const v = parseFloat(inp.value); if (isFinite(v)) st.out[+inp.dataset.out] = v; renderEU(); }));
    panel.querySelectorAll("input[data-u]").forEach((inp) => {
      inp.addEventListener("input", () => { st.u[+inp.dataset.u] = +inp.value; panel.querySelector(`[data-uv="${inp.dataset.u}"]`).textContent = inp.value; });
      inp.addEventListener("change", renderEU);
    });
    $("#cr-alpha-in").addEventListener("input", (e) => { st.alpha = +e.target.value; $("#cr-alpha").textContent = fmt(st.alpha); });
    $("#cr-alpha-in").addEventListener("change", renderEU);
    panel.querySelectorAll("[data-pref] button").forEach((b) => b.addEventListener("click", () => { st.pref[b.parentElement.dataset.pref] = b.dataset.v; renderEU(); }));
    $("#cr-eu-founder").addEventListener("click", () => {
      st.out = [0, 1, 5, 30]; st.L = [[0, 0, 1, 0], [0, 0.6, 0, 0.4], [1, 0, 0, 0]]; st.u = [0, 30, 60, 100]; st.alpha = 0.5;
      st.pref = { "01": "a", "02": "a", "12": "a", mix: "a" }; st.note = "founder"; renderEU();
    });
    $("#cr-eu-allais").addEventListener("click", () => {
      // Allais: A = 1M sure; B = 0.10→5M, 0.89→1M, 0.01→0. Mixing each at α = 0.11 with L3 = 0 sure gives C = 0.11→1M and D = 0.10→5M.
      st.out = [0, 1, 5, 30]; st.L = [[0, 1, 0, 0], [1 / 11, 0, 10 / 11, 0], [1, 0, 0, 0]]; st.u = [0, 55, 100, 100]; st.alpha = 0.11;
      st.pref = { "01": "a", "02": "a", "12": "a", mix: "b" }; st.note = "allais"; renderEU();
    });
  }

  // ---------- ③ Nash fixed point ----------
  const gPresets = {
    stag: { rows: [T("猎鹿", "Stag"), T("猎兔", "Hare")], cols: [T("猎鹿", "Stag"), T("猎兔", "Hare")], m: [[4, 4], [0, 3], [3, 0], [3, 3]], name: T("猎鹿（协调）", "Stag hunt (coordination)") },
    pd: { rows: [T("合作", "Cooperate"), T("背叛", "Defect")], cols: [T("合作", "Cooperate"), T("背叛", "Defect")], m: [[3, 3], [0, 5], [5, 0], [1, 1]], name: T("囚徒困境", "Prisoner's dilemma") },
    pennies: { rows: [T("正面", "Heads"), T("反面", "Tails")], cols: [T("正面", "Heads"), T("反面", "Tails")], m: [[1, -1], [-1, 1], [-1, 1], [1, -1]], name: T("猜硬币", "Matching pennies") },
    bos: { rows: [T("看球", "Football"), T("看剧", "Theater")], cols: [T("看球", "Football"), T("看剧", "Theater")], m: [[2, 1], [0, 0], [0, 0], [1, 2]], name: T("性别之战", "Battle of the sexes") },
  };
  // Best-response correspondence of the row player as a function of q (prob column plays col 0):
  // returns {type:'const', p} | {type:'step', qStar, below, above} | {type:'any'}
  function brRow(G) {
    const A = (r, c) => G[r * 2 + c][0];
    const d1 = A(0, 0) - A(1, 0), d0 = A(0, 1) - A(1, 1); // diff(q) = q*d1 + (1-q)*d0
    if (Math.abs(d1) < 1e-12 && Math.abs(d0) < 1e-12) return { type: "any" };
    if (d1 >= 0 && d0 >= 0) return { type: "const", p: 1, weak: d1 === 0 || d0 === 0 };
    if (d1 <= 0 && d0 <= 0) return { type: "const", p: 0, weak: d1 === 0 || d0 === 0 };
    const qStar = d0 / (d0 - d1); // diff = 0
    return { type: "step", t: qStar, below: d0 > 0 ? 1 : 0, above: d1 > 0 ? 1 : 0 };
  }
  function brCol(G) {
    const B = (r, c) => G[r * 2 + c][1];
    const d1 = B(0, 0) - B(0, 1), d0 = B(1, 0) - B(1, 1); // diff(p) = p*d1 + (1-p)*d0 → q=1 if >0
    if (Math.abs(d1) < 1e-12 && Math.abs(d0) < 1e-12) return { type: "any" };
    if (d1 >= 0 && d0 >= 0) return { type: "const", p: 1, weak: d1 === 0 || d0 === 0 };
    if (d1 <= 0 && d0 <= 0) return { type: "const", p: 0, weak: d1 === 0 || d0 === 0 };
    const pStar = d0 / (d0 - d1);
    return { type: "step", t: pStar, below: d0 > 0 ? 1 : 0, above: d1 > 0 ? 1 : 0 };
  }
  function nashPoints(G) {
    const A = (r, c) => G[r * 2 + c][0], B = (r, c) => G[r * 2 + c][1];
    const pts = [];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
      if (A(r, c) >= A(1 - r, c) && B(r, c) >= B(r, 1 - c)) pts.push({ p: r === 0 ? 1 : 0, q: c === 0 ? 1 : 0, pure: true });
    }
    const dp = B(0, 0) - B(1, 0) - B(0, 1) + B(1, 1), dq = A(0, 0) - A(0, 1) - A(1, 0) + A(1, 1);
    if (Math.abs(dp) > 1e-12 && Math.abs(dq) > 1e-12) {
      const p = (B(1, 1) - B(1, 0)) / dp, q = (A(1, 1) - A(0, 1)) / dq;
      if (p > 1e-9 && p < 1 - 1e-9 && q > 1e-9 && q < 1 - 1e-9) pts.push({ p, q, pure: false });
    }
    return pts;
  }
  function renderFP() {
    const G = st.G, nm = st.gNames;
    const A = (r, c) => G[r * 2 + c][0], B = (r, c) => G[r * 2 + c][1];
    const R = brRow(G), C = brCol(G), pts = nashPoints(G);
    const degenerate = R.type === "any" || C.type === "any" || (R.type === "const" && R.weak) || (C.type === "const" && C.weak);
    const neStat = $("#cr-s-ne"); neStat.className = "v acc"; neStat.textContent = degenerate ? "∞ / " + pts.length : String(pts.length);
    // geometry: square x∈[60,300] (p), y∈[20,260] (q); p→x, q→y (up)
    const X = (p) => 60 + 240 * p, Y = (q) => 260 - 240 * q;
    // row BR: p as a function of q → polyline in (p,q)
    let rowPath, colPath;
    if (R.type === "const") rowPath = `${X(R.p)},${Y(0)} ${X(R.p)},${Y(1)}`;
    else if (R.type === "step") rowPath = `${X(R.below)},${Y(0)} ${X(R.below)},${Y(R.t)} ${X(R.above)},${Y(R.t)} ${X(R.above)},${Y(1)}`;
    else rowPath = "";
    if (C.type === "const") colPath = `${X(0)},${Y(C.p)} ${X(1)},${Y(C.p)}`;
    else if (C.type === "step") colPath = `${X(0)},${Y(C.below)} ${X(C.t)},${Y(C.below)} ${X(C.t)},${Y(C.above)} ${X(1)},${Y(C.above)}`;
    else colPath = "";
    const cell = (r, c) => `<td class="${pts.some((t) => t.pure && t.p === (r === 0 ? 1 : 0) && t.q === (c === 0 ? 1 : 0)) ? "hl" : ""}"><input class="pm-in" data-r="${r}" data-c="${c}" data-p="0" value="${fmt(A(r, c))}" aria-label="A" />, <input class="pm-in" data-r="${r}" data-c="${c}" data-p="1" value="${fmt(B(r, c))}" aria-label="B" /></td>`;
    panel.innerHTML = `
      <div class="demo-block">
        <div class="demo-btns" id="cr-gp">${Object.entries(gPresets).map(([k, p]) => `<button class="demo-btn" data-g="${k}">${p.name}</button>`).join("")}</div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("2×2 博弈（前一个数是行玩家 A 的，后一个是列玩家 B 的）", "The 2×2 game (first number is row player A's, second is column player B's)")}</label>
          <table class="pm">
            <tr><th></th><th><span class="p2">B</span>: ${nm.cols[0]}</th><th><span class="p2">B</span>: ${nm.cols[1]}</th></tr>
            <tr><th><span class="p1">A</span>: ${nm.rows[0]}</th>${cell(0, 0)}${cell(0, 1)}</tr>
            <tr><th><span class="p1">A</span>: ${nm.rows[1]}</th>${cell(1, 0)}${cell(1, 1)}</tr>
          </table>
          <div class="demo-log" id="cr-fp-log"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("单位正方形：p = A 选第一行的概率，q = B 选第一列的概率", "The unit square: p = prob. A plays row 1, q = prob. B plays column 1")}</label>
          <div class="chart"><svg viewBox="0 0 360 290" xmlns="http://www.w3.org/2000/svg">
            <rect x="60" y="20" width="240" height="240" fill="var(--surface-2)" stroke="var(--line)"/>
            <text x="180" y="282" text-anchor="middle" class="lbl-axis">p →</text>
            <text x="30" y="145" text-anchor="middle" class="lbl-axis" transform="rotate(-90 30 145)">q →</text>
            <text x="60" y="274" text-anchor="middle" class="lbl">0</text><text x="300" y="274" text-anchor="middle" class="lbl">1</text>
            <text x="50" y="264" text-anchor="end" class="lbl">0</text><text x="50" y="26" text-anchor="end" class="lbl">1</text>
            ${R.type === "step" ? `<text x="${X(R.t) + 2}" y="${Y(R.t) - 6}" text-anchor="start" class="lbl">q* = ${fmt(R.t)}</text>` : ""}
            ${C.type === "step" ? `<text x="${X(C.t) + 4}" y="${Y(C.t) + 14}" text-anchor="start" class="lbl">p* = ${fmt(C.t)}</text>` : ""}
            ${rowPath ? `<polyline points="${rowPath}" fill="none" stroke="var(--orange)" stroke-width="4" stroke-linejoin="round"/>` : `<rect x="60" y="20" width="240" height="240" fill="var(--orange-soft)" opacity="0.6"/>`}
            ${colPath ? `<polyline points="${colPath}" fill="none" stroke="var(--blue)" stroke-width="3" stroke-dasharray="7 4" stroke-linejoin="round"/>` : `<rect x="60" y="20" width="240" height="240" fill="var(--blue-soft)" opacity="0.6"/>`}
            ${pts.map((t) => `<circle cx="${X(t.p)}" cy="${Y(t.q)}" r="7" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2.5"/>`).join("")}
          </svg></div>
          <div class="chart-legend"><span><i style="background:var(--orange)"></i>${T("A 的最优反应 p*(q)", "A's best response p*(q)")}</span><span><i style="background:var(--blue)"></i>${T("B 的最优反应 q*(p)", "B's best response q*(p)")}</span><span><i style="background:var(--red)"></i>${T("交点 = 纳什均衡", "Crossing = Nash equilibrium")}</span></div>
        </div>
      </div>`;
    const lines = [];
    const describe = (br, who, other, label) => {
      if (br.type === "any") return `${who}${T("：两行完全无差异，任何 ", ": indifferent everywhere; any ")}${label}${T(" 都是最优反应（整块正方形）。", " is a best response (the whole square).")}`;
      if (br.type === "const") return `${who}${T("：无论 ", ": whatever ")}${other}${T(" 是多少，最优反应都是 ", " is, the best response is ")}${label} = ${br.p}${br.weak ? T("（弱占优）", " (weakly dominant)") : T("（占优策略——阶梯退化成一条直线）", " (dominant strategy — the staircase collapses to a straight line)")}${T("。", ".")}`;
      return `${who}${T("：当 ", ": when ")}${other} &lt; ${fmt(br.t)}${T(" 时选 ", " play ")}${label} = ${br.below}${T("；当 ", "; when ")}${other} = ${fmt(br.t)}${T(" 时无差异，整条线段都是最优反应（这就是“凸值”）；当 ", " indifferent, the whole segment is a best response (that is “convex-valued”); when ")}${other} &gt; ${fmt(br.t)}${T(" 时选 ", " play ")}${label} = ${br.above}${T("。", ".")}`;
    };
    lines.push(`<div>${describe(R, "A", "q", "p")}</div>`);
    lines.push(`<div>${describe(C, "B", "p", "q")}</div>`);
    if (degenerate) lines.push(`<div class="warn">${T("退化情形：某条最优反应包含整块区域，交点可能是一条线段（无穷多个均衡）。红点只标出孤立的交点。", "Degenerate case: one correspondence covers a whole region, so the intersection can be a segment (infinitely many equilibria). Red dots mark only isolated crossings.")}</div>`);
    lines.push(`<div class="ok"><b>${T("交点数 = ", "Crossings = ")}${pts.length}</b>${T("：", ": ")}${pts.map((t) => `(p, q) = (${fmt(t.p)}, ${fmt(t.q)})${t.pure ? "" : T(" 混合", " mixed")}`).join(T("；", "; "))}${pts.length === 0 ? T("（有限博弈里不可能——若出现说明输入退化）", " (impossible in a finite game — if you see this the input is degenerate)") : ""}</div>`);
    lines.push(`<div>${T("角谷 1941 / 布劳威尔：两条“阶梯”都是非空、凸值、上半连续的对应，画在紧凸的正方形里，必有交点——纳什 1950 年那一页纸说的就是这句话。", "Kakutani 1941 / Brouwer: both staircases are non-empty, convex-valued, upper-hemicontinuous correspondences drawn in a compact convex square, so they must cross — that sentence is Nash's whole 1950 page.")}</div>`);
    $("#cr-fp-log").innerHTML = lines.join("");
    panel.querySelectorAll("input.pm-in").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value); if (!isFinite(v)) { renderFP(); return; }
      st.G[+inp.dataset.r * 2 + +inp.dataset.c][+inp.dataset.p] = v; renderFP();
    }));
    panel.querySelectorAll("[data-g]").forEach((b) => b.addEventListener("click", () => { const p = gPresets[b.dataset.g]; st.G = p.m.map((c) => [...c]); st.gNames = { rows: [...p.rows], cols: [...p.cols] }; renderFP(); }));
  }

  // ---------- ④ Nash bargaining vs Nash program ----------
  function renderNB() {
    const { d1, d2, delta } = st;
    const S = 100 - d1 - d2;
    const nb = S > 0 ? { x: d1 + S / 2, y: d2 + S / 2 } : null;
    // Rubinstein alternating offers over the surplus S with common δ: proposer gets S/(1+δ), responder δS/(1+δ)
    const rb = S > 0 ? { x: d1 + S / (1 + delta), y: d2 + delta * S / (1 + delta) } : null;
    const nbStat = $("#cr-s-nb"); nbStat.className = "v acc"; nbStat.textContent = nb ? `${fmt(nb.x, 1)} / ${fmt(nb.y, 1)}` : T("无交易", "no deal");
    const bar = (lab, x, y, cls) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${Math.max(0, Math.min(100, x))}%;background:${cls}"></div></div><span class="val">${fmt(x, 1)} / ${fmt(y, 1)}</span></div>`;
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("饼 = 100。谈崩点（各自拿不到协议时的所得）", "Pie = 100. Disagreement points (what each gets with no deal)")}</label>
          <div class="demo-row">${T("甲的谈崩点 d₁ =", "A's disagreement point d₁ =")} <input class="pm-in" id="cr-d1" value="${fmt(d1)}" style="width:60px" /> ${T("乙的谈崩点 d₂ =", "B's disagreement point d₂ =")} <input class="pm-in" id="cr-d2" value="${fmt(d2)}" style="width:60px" /></div>
          <div class="demo-log" id="cr-nb-log"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("纳什纲领：鲁宾斯坦轮流出价（甲先出价），贴现因子 δ =", "The Nash program: Rubinstein alternating offers (A proposes first), discount factor δ =")} <b id="cr-delta">${fmt(delta)}</b></label>
          <input class="demo-slider" type="range" min="0" max="0.99" step="0.01" value="${delta}" id="cr-delta-in" />
          ${nb ? bar(T("纳什解", "Nash solution"), nb.x, nb.y, "var(--orange)") : ""}
          ${rb ? bar(T("鲁宾斯坦", "Rubinstein"), rb.x, rb.y, "var(--blue)") : ""}
          <div class="stat-row">
            <div class="stat"><div class="k">${T("先动者溢价", "First-mover premium")}</div><div class="v" id="cr-fm">${rb && nb ? "+" + fmt(rb.x - nb.x, 2) : "–"}</div></div>
            <div class="stat"><div class="k">${T("与纳什解的距离", "Distance to Nash solution")}</div><div class="v ${rb && nb && Math.abs(rb.x - nb.x) < 1 ? "pos" : ""}" id="cr-dist">${rb && nb ? fmt(Math.abs(rb.x - nb.x), 2) : "–"}</div></div>
          </div>
        </div>
      </div>`;
    const lines = [];
    if (!nb) lines.push(`<div class="bad">${T("d₁ + d₂ ≥ 100：谈崩比任何分法都好，没有可分的剩余，谈判不会发生。", "d₁ + d₂ ≥ 100: disagreement beats every split; there is no surplus to bargain over.")}</div>`);
    else {
      lines.push(`<div>${T("纳什 1950：在四条公理（帕累托、对称、效用不变性、无关方案独立性）下，唯一的解最大化 (x − d₁)(y − d₂)，s.t. x + y = 100。", "Nash 1950: under four axioms (Pareto, symmetry, invariance to utility scaling, independence of irrelevant alternatives), the unique solution maximises (x − d₁)(y − d₂) s.t. x + y = 100.")}</div>`);
      lines.push(`<div class="ok">${T("剩余 S = 100 − d₁ − d₂ = ", "Surplus S = 100 − d₁ − d₂ = ")}${fmt(S)}${T("，对半分：甲 = d₁ + S/2 = ", ", split evenly: A = d₁ + S/2 = ")}<b>${fmt(nb.x, 1)}</b>${T("，乙 = d₂ + S/2 = ", ", B = d₂ + S/2 = ")}<b>${fmt(nb.y, 1)}</b>${T("。谈崩点每高 1，最终所得高 0.5——外部选择就是议价力。", ". Each extra unit of disagreement payoff is worth 0.5 at the table — the outside option is bargaining power.")}</div>`);
      lines.push(`<div>${T("鲁宾斯坦 1982（非合作过程）：甲先出价，乙可拒绝并在下一期反出价，每等一期剩余缩水为 δ 倍。唯一的子博弈完美均衡是甲立刻提出、乙立刻接受：甲拿 d₁ + S/(1+δ) = ", "Rubinstein 1982 (the non-cooperative process): A proposes, B may reject and counter-propose next period, and each period of delay shrinks the surplus by δ. The unique subgame-perfect equilibrium is immediate agreement: A gets d₁ + S/(1+δ) = ")}<b>${fmt(rb.x, 2)}</b>${T("，乙拿 d₂ + δS/(1+δ) = ", ", B gets d₂ + δS/(1+δ) = ")}<b>${fmt(rb.y, 2)}</b>${T("。", ".")}</div>`);
      lines.push(`<div class="${Math.abs(rb.x - nb.x) < 1 ? "ok" : "warn"}">${T("δ → 1 时先动者溢价 S/(1+δ) − S/2 → 0，轮流出价的结果收敛到纳什解（宾莫尔–鲁宾斯坦–沃林斯基 1986）。这就是纳什纲领：合作解不是假设出来的，是从一个非合作过程的均衡里推导出来的。", "As δ → 1 the first-mover premium S/(1+δ) − S/2 → 0 and alternating offers converge to the Nash solution (Binmore–Rubinstein–Wolinsky 1986). That is the Nash program: the cooperative solution is not assumed, it is derived from the equilibrium of a non-cooperative process.")}</div>`);
    }
    $("#cr-nb-log").innerHTML = lines.join("");
    $("#cr-d1").addEventListener("change", (e) => { const v = parseFloat(e.target.value); if (isFinite(v)) st.d1 = Math.max(0, v); renderNB(); });
    $("#cr-d2").addEventListener("change", (e) => { const v = parseFloat(e.target.value); if (isFinite(v)) st.d2 = Math.max(0, v); renderNB(); });
    $("#cr-delta-in").addEventListener("input", (e) => { st.delta = +e.target.value; $("#cr-delta").textContent = fmt(st.delta); });
    $("#cr-delta-in").addEventListener("change", renderNB);
  }

  // ---------- tabs & init ----------
  function render() {
    ({ mm: renderMM, eu: renderEU, fp: renderFP, nb: renderNB })[st.tab]();
  }
  root.querySelectorAll("#cr-tabs button").forEach((b) => b.addEventListener("click", () => {
    st.tab = b.dataset.t;
    root.querySelectorAll("#cr-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    render();
  }));
  // compute all four stats once so the stat row is complete before the reader clicks around
  renderNB(); renderFP(); renderEU(); renderMM();
}
