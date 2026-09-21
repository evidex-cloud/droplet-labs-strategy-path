// 交互演示：胆小鬼博弈与承诺沙盘——可编辑 2×2 矩阵（让路/直冲），自动求纯策略与混合策略均衡与相撞概率；
// 选择谁承诺（A / B / 双方）与承诺装置（扔方向盘 / 沉没成本 / 委托代理人 / 观众成本），重算改写后的博弈，
// 看谁赢、双方都承诺时为什么相撞；边缘政策滑块 r 计算对手让步所需的最小自动风险。每一步都记入日志。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  const SW = T("让路", "Swerve"), ST = T("直冲", "Straight");
  // m[r*2+c] = [A 的收益, B 的收益]；行 0/列 0 = 让路，行 1/列 1 = 直冲
  let m = [[2, 2], [1, 3], [3, 1], [0, 0]];
  let who = "A";          // A | B | both
  let dev = "wheel";      // wheel | sunk | delegate | audience
  let cost = 1.25;        // 沉没成本 c / 观众成本 a
  let bonus = 1.25;       // 代理人对“直冲”的额外偏好 d
  let risk = 0.5;         // 边缘政策：威胁自动执行的概率 r
  const steps = [];

  const devNames = {
    wheel: T("扔方向盘", "Steering wheel"),
    sunk: T("沉没成本", "Sunk cost"),
    delegate: T("委托代理人", "Delegate"),
    audience: T("观众成本", "Audience cost"),
  };
  const whoNames = { A: "A", B: "B", both: T("双方", "Both") };
  const fmt = (x) => (Number.isInteger(x) ? String(x) : (Math.round(x * 100) / 100).toFixed(2).replace(/\.?0+$/, ""));
  const pct = (x) => (Math.round(x * 1000) / 10).toFixed(1).replace(/\.0$/, "") + "%";

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🚗 承诺沙盘：先算胆小鬼博弈，再把方向盘扔出窗外", "🚗 The commitment sandbox: solve chicken, then throw the wheel out the window")}</div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("① 原博弈：收益矩阵（前一个数是 A 的，后一个是 B 的；直接改数字）", "① The original game: payoff matrix (first number is A's, second is B's; edit freely)")}</label>
          <div id="cc-matrix"></div>
          <div class="pm-legend"><span><i style="background:var(--blue)"></i>${T("A 的最优反应", "A's best response")}</span><span><i style="background:var(--red)"></i>${T("B 的最优反应", "B's best response")}</span><span><i style="background:var(--orange);border-radius:2px"></i>${T("纯策略纳什均衡", "Pure Nash equilibrium")}</span></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("原博弈的均衡", "Equilibria of the original game")}</label>
          <div class="demo-log" id="cc-base"></div>
        </div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("② 承诺：谁把自己的手绑住？用什么装置？", "② Commitment: who ties their hands, and with which device?")}</label>
        <div class="demo-row" style="justify-content:flex-start">
          <div class="demo-seg" id="cc-who">${["A", "B", "both"].map((k) => `<button data-who="${k}" class="${k === who ? "on" : ""}">${whoNames[k]}</button>`).join("")}</div>
          <div class="demo-seg" id="cc-dev">${Object.keys(devNames).map((k) => `<button data-dev="${k}" class="${k === dev ? "on" : ""}">${devNames[k]}</button>`).join("")}</div>
        </div>
        <div id="cc-param" style="margin-top:10px"></div>
        <div class="demo-grid" style="margin-top:10px">
          <div>
            <label class="demo-label" id="cc-after-label"></label>
            <div id="cc-after"></div>
          </div>
          <div>
            <label class="demo-label">${T("承诺之后发生了什么", "What the commitment does")}</label>
            <div class="demo-log" id="cc-commit"></div>
          </div>
        </div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("③ 边缘政策：留一点给运气——威胁自动执行的概率 r =", "③ Brinkmanship: leave something to chance — probability r that the threat fires automatically =")} <b id="cc-risk-v">${pct(risk)}</b></label>
        <input class="demo-slider" type="range" min="0" max="1" step="0.01" value="${risk}" id="cc-risk" />
        <div class="demo-log" id="cc-brink"></div>
      </div>

      <div class="stat-row">
        <div class="stat"><div class="k">${T("承诺后的均衡结果", "Outcome after commitment")}</div><div class="v" id="cc-s-out">–</div></div>
        <div class="stat"><div class="k">${T("相撞概率", "Crash probability")}</div><div class="v" id="cc-s-crash">–</div></div>
        <div class="stat"><div class="k">${T("最小可信承诺成本", "Minimum credible commitment cost")}</div><div class="v acc" id="cc-s-cost">–</div></div>
        <div class="stat"><div class="k">${T("让对手让路的最小风险 r*", "Smallest risk r* that makes them swerve")}</div><div class="v acc" id="cc-s-risk">–</div></div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("步骤记录", "Step log")}</label>
        <div class="demo-log" id="cc-steps"></div>
      </div>

      <p class="demo-tip">${T(
        "先看原博弈：两个反对角线格是均衡，混合均衡里各以 1/2 直冲、相撞概率 1/4。然后让 A 选“沉没成本”，<strong>慢慢拖 c，找到让均衡翻到 A 这边的最小成本</strong>（提示：看 A 在“B 直冲”那一列里让路比直冲多赚多少）。再把承诺者切到“双方”——两个人都扔掉方向盘，唯一的结果就是相撞：这就是承诺竞赛的下场。最后拖 r：相撞越惨（试试把右下格改成 −10, −10），让对手让路所需的风险越小。",
        "Start with the original game: the two off-diagonal cells are equilibria, and in the mixed equilibrium each goes straight with probability 1/2, so the crash probability is 1/4. Then let A choose “Sunk cost” and <strong>drag c slowly to find the smallest cost that flips the equilibrium to A's side</strong> (hint: look at how much more A earns from swerving than from going straight in the column where B goes straight). Next switch the committer to “Both” — when both throw their wheels away, the only outcome is the crash: that is how commitment races end. Finally drag r: the worse the crash (try setting the bottom-right cell to −10, −10), the smaller the risk needed to make the other side swerve."
      )}</p>
    </div>`;

  // ---------- 求解 ----------
  const A = (mat, r, c) => mat[r * 2 + c][0], B = (mat, r, c) => mat[r * 2 + c][1];

  function solve(mat) {
    const brA = [[false, false], [false, false]], brB = [[false, false], [false, false]];
    for (let c = 0; c < 2; c++) { const mx = Math.max(A(mat, 0, c), A(mat, 1, c)); for (let r = 0; r < 2; r++) if (A(mat, r, c) === mx) brA[r][c] = true; }
    for (let r = 0; r < 2; r++) { const mx = Math.max(B(mat, r, 0), B(mat, r, 1)); for (let c = 0; c < 2; c++) if (B(mat, r, c) === mx) brB[r][c] = true; }
    const ne = [];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) if (brA[r][c] && brB[r][c]) ne.push([r, c]);
    const domA = (A(mat, 1, 0) > A(mat, 0, 0) && A(mat, 1, 1) > A(mat, 0, 1)) ? 1 : (A(mat, 0, 0) > A(mat, 1, 0) && A(mat, 0, 1) > A(mat, 1, 1)) ? 0 : -1;
    const domB = (B(mat, 0, 1) > B(mat, 0, 0) && B(mat, 1, 1) > B(mat, 1, 0)) ? 1 : (B(mat, 0, 0) > B(mat, 0, 1) && B(mat, 1, 0) > B(mat, 1, 1)) ? 0 : -1;
    // 混合：p = A 直冲的概率（让 B 无差异），q = B 直冲的概率（让 A 无差异）
    const dp = (B(mat, 0, 0) - B(mat, 0, 1)) + (B(mat, 1, 1) - B(mat, 1, 0));
    const dq = (A(mat, 0, 0) - A(mat, 1, 0)) + (A(mat, 1, 1) - A(mat, 0, 1));
    let mixed = null;
    if (dp !== 0 && dq !== 0) {
      const p = (B(mat, 0, 0) - B(mat, 0, 1)) / dp, q = (A(mat, 0, 0) - A(mat, 1, 0)) / dq;
      if (p > 0 && p < 1 && q > 0 && q < 1) {
        const euA = (1 - q) * A(mat, 0, 0) + q * A(mat, 0, 1);          // A 让路时的期望（无差异，所以等于直冲的）
        const euB = (1 - p) * B(mat, 0, 0) + p * B(mat, 1, 0);
        mixed = { p, q, crash: p * q, euA, euB };
      }
    }
    return { brA, brB, ne, domA, domB, mixed };
  }

  // 让“直冲”成为 X 的严格占优策略所需的最小让路减项（或直冲加项）
  function minCost(mat, X) {
    if (X === "A") return Math.max(0, A(mat, 0, 0) - A(mat, 1, 0), A(mat, 0, 1) - A(mat, 1, 1));
    return Math.max(0, B(mat, 0, 0) - B(mat, 0, 1), B(mat, 1, 0) - B(mat, 1, 1));
  }

  // 承诺改写后的博弈：eff = 决策者实际最大化的矩阵；removed = 被删掉的让路选项
  function commitGame() {
    const eff = m.map((c) => [...c]);
    const removed = { A: false, B: false };
    const players = who === "both" ? ["A", "B"] : [who];
    for (const X of players) {
      const idx = X === "A" ? 0 : 1;
      if (dev === "wheel") removed[X] = true;
      else if (dev === "sunk" || dev === "audience") {
        // X 让路的两个格子减去成本
        for (let k = 0; k < 4; k++) { const r = Math.floor(k / 2), c = k % 2; if ((X === "A" ? r : c) === 0) eff[k][idx] -= cost; }
      } else if (dev === "delegate") {
        for (let k = 0; k < 4; k++) { const r = Math.floor(k / 2), c = k % 2; if ((X === "A" ? r : c) === 1) eff[k][idx] += bonus; }
      }
    }
    // 求解（删掉行/列的情形单独处理）
    let ne = [];
    if (removed.A && removed.B) ne = [[1, 1]];
    else if (removed.A) { const b0 = B(eff, 1, 0), b1 = B(eff, 1, 1); ne = b0 > b1 ? [[1, 0]] : b1 > b0 ? [[1, 1]] : [[1, 0], [1, 1]]; }
    else if (removed.B) { const a0 = A(eff, 0, 1), a1 = A(eff, 1, 1); ne = a0 > a1 ? [[0, 1]] : a1 > a0 ? [[1, 1]] : [[0, 1], [1, 1]]; }
    else ne = solve(eff).ne;
    const s = removed.A || removed.B ? null : solve(eff);
    return { eff, removed, ne, s, players };
  }

  // 边缘政策：威胁者 X 制造概率 r 的自动相撞；对手 Y 比较硬撑与让步
  function brink() {
    const X = who === "B" ? "B" : "A", Y = X === "A" ? "B" : "A";
    const pay = (P, rA, cB) => (P === "A" ? A(m, rA, cB) : B(m, rA, cB));
    // Y 硬撑：以 r 相撞，以 1−r X 让路；Y 让步：X 直冲、Y 让路
    const yHoldCrash = pay(Y, 1, 1);
    const yHoldWin = X === "A" ? pay(Y, 0, 1) : pay(Y, 1, 0);
    const yYield = X === "A" ? pay(Y, 1, 0) : pay(Y, 0, 1);
    const xWin = X === "A" ? pay(X, 1, 0) : pay(X, 0, 1);
    const xCrash = pay(X, 1, 1);
    const xYield = X === "A" ? pay(X, 0, 1) : pay(X, 1, 0);
    const euHold = risk * yHoldCrash + (1 - risk) * yHoldWin;
    const denom = yHoldWin - yHoldCrash;
    let rStar = null;
    if (denom > 0) rStar = (yHoldWin - yYield) / denom;
    const yields = euHold < yYield;
    const xIfHold = risk * xCrash + (1 - risk) * xYield;
    return { X, Y, euHold, yYield, rStar, yields, xWin, xIfHold, xYield, xCrash, yHoldCrash, yHoldWin };
  }

  // ---------- 渲染 ----------
  function cellName(r, c) { return `(${T("A ", "A ")}${r ? ST : SW}, ${T("B ", "B ")}${c ? ST : SW})`; }

  function paintMatrix(s) {
    const cell = (r, c) => {
      const ne = s.ne.some(([a, b]) => a === r && b === c);
      const cls = [ne ? "hl" : "", s.brA[r][c] ? "br" : "", s.brB[r][c] ? "br2" : ""].join(" ");
      return `<td class="${cls}"><input class="pm-in" data-r="${r}" data-c="${c}" data-p="0" value="${fmt(A(m, r, c))}" aria-label="A payoff" />, <input class="pm-in" data-r="${r}" data-c="${c}" data-p="1" value="${fmt(B(m, r, c))}" aria-label="B payoff" /></td>`;
    };
    root.querySelector("#cc-matrix").innerHTML = `<table class="pm">
      <tr><th></th><th><span class="p2">B</span>${T("：", ": ")}${SW}</th><th><span class="p2">B</span>${T("：", ": ")}${ST}</th></tr>
      <tr><th><span class="p1">A</span>${T("：", ": ")}${SW}</th>${cell(0, 0)}${cell(0, 1)}</tr>
      <tr><th><span class="p1">A</span>${T("：", ": ")}${ST}</th>${cell(1, 0)}${cell(1, 1)}</tr>
    </table>`;
    root.querySelectorAll("#cc-matrix input").forEach((inp) => {
      inp.addEventListener("change", () => {
        const v = parseFloat(inp.value);
        const k = +inp.dataset.r * 2 + +inp.dataset.c, p = +inp.dataset.p;
        if (!isFinite(v)) { inp.value = fmt(m[k][p]); return; }
        m[k][p] = v;
        log(`${T("改了收益：", "Changed a payoff: ")}${cellName(+inp.dataset.r, +inp.dataset.c)} → (${fmt(m[k][0])}, ${fmt(m[k][1])})`);
        paint();
      });
    });
  }

  function paintBase(s) {
    const L = [];
    const domTxt = (X, d, strats) => d < 0
      ? `${X}${T("：没有占优策略——最优反应与对方相反：对方让我就冲，对方冲我就让。", ": no dominant strategy — the best response is the opposite of the other's move: if they swerve I go straight, if they go straight I swerve.")}`
      : `${X}${T("：", ": ")}<b>${strats[d]}</b>${T(" 是严格占优策略——这已经不是胆小鬼博弈了。", " is strictly dominant — this is no longer a game of chicken.")}`;
    L.push(`<div>${domTxt("A", s.domA, [SW, ST])}</div>`);
    L.push(`<div>${domTxt("B", s.domB, [SW, ST])}</div>`);
    if (s.ne.length === 0) L.push(`<div class="warn">${T("没有纯策略均衡。", "No pure-strategy equilibrium.")}</div>`);
    else L.push(`<div class="ok">${T("纯策略纳什均衡", "Pure Nash equilibria")}${T("（", " (")}${s.ne.length}${T("）：", "): ")}${s.ne.map(([r, c]) => "<b>" + cellName(r, c) + " = (" + fmt(A(m, r, c)) + ", " + fmt(B(m, r, c)) + ")</b>").join(T("；", "; "))}</div>`);
    const chicken = s.ne.length === 2 && s.ne.every(([r, c]) => r !== c);
    if (chicken) L.push(`<div>${T("两个反对角线均衡——标准的胆小鬼博弈：各自都想当直冲的那个。", "Two off-diagonal equilibria — textbook chicken: each wants to be the one who goes straight.")}</div>`);
    if (s.mixed) {
      L.push(`<div>${T("混合策略均衡：A 以概率 ", "Mixed-strategy equilibrium: A goes straight with probability ")}<b>${fmt(s.mixed.p)}</b>${T(" 直冲，B 以概率 ", ", B with probability ")}<b>${fmt(s.mixed.q)}</b>${T(" 直冲；期望收益 (", "; expected payoffs (")}${fmt(s.mixed.euA)}, ${fmt(s.mixed.euB)})${T("。", ".")}</div>`);
      L.push(`<div class="bad">${T("两人同时直冲的概率 = p × q = ", "Probability both go straight = p × q = ")}<b>${pct(s.mixed.crash)}</b>${T("——骰子有时会让两个人都不让。", " — sometimes the dice tell neither to yield.")}</div>`);
    } else {
      L.push(`<div>${T("没有完全混合的均衡。", "No fully mixed equilibrium.")}</div>`);
    }
    root.querySelector("#cc-base").innerHTML = L.join("");
    return chicken;
  }

  function paintParam() {
    const box = root.querySelector("#cc-param");
    if (dev === "wheel") { box.innerHTML = `<div class="demo-meta">${T("扔方向盘：承诺者的“让路”选项被物理删除，不需要任何参数——但对方必须看见。", "Steering wheel: the committer's Swerve option is physically deleted — no parameter needed, but the other side must see it.")}</div>`; return; }
    const isD = dev === "delegate";
    const lab = isD
      ? T("代理人对“直冲”的额外偏好 d（加到承诺者的直冲收益上；承诺者自己的真实收益不变）=", "Agent's extra taste for Straight, d (added to the committer's Straight payoffs; the principal's true payoffs are unchanged) =")
      : dev === "sunk"
        ? T("沉没成本 c（投资只有直冲才不白花，让路则作废：让路收益减 c）=", "Sunk cost c (the investment pays off only if you go straight; swerving writes it off: Swerve payoffs minus c) =")
        : T("观众成本 a（公开放话后退让被观众惩罚：让路收益减 a）=", "Audience cost a (back down after a public pledge and the audience punishes you: Swerve payoffs minus a) =");
    const val = isD ? bonus : cost;
    box.innerHTML = `<label class="demo-label">${lab} <b id="cc-param-v">${fmt(val)}</b></label><input class="demo-slider" type="range" min="0" max="4" step="0.25" value="${val}" id="cc-param-in" />`;
    box.querySelector("#cc-param-in").addEventListener("input", (e) => {
      const v = +e.target.value;
      if (isD) bonus = v; else cost = v;
      box.querySelector("#cc-param-v").textContent = fmt(v);
      paintCommit(true);
      paintBrink();
    });
  }

  let lastOutcomeKey = "";
  function paintCommit(fromSlider) {
    const g = commitGame();
    const L = [];
    const names = g.players.map((p) => p).join(T(" 与 ", " and "));
    // 改写后的矩阵
    const cellTxt = (r, c) => {
      const ne = g.ne.some(([a, b]) => a === r && b === c);
      const gone = (g.removed.A && r === 0) || (g.removed.B && c === 0);
      const a = A(g.eff, r, c), b = B(g.eff, r, c);
      const chA = a !== A(m, r, c), chB = b !== B(m, r, c);
      const inner = gone ? `<span style="color:var(--muted);text-decoration:line-through">${fmt(A(m, r, c))}, ${fmt(B(m, r, c))}</span>`
        : `<span class="p1"${chA ? ' style="text-decoration:underline"' : ""}>${fmt(a)}</span>, <span class="p2"${chB ? ' style="text-decoration:underline"' : ""}>${fmt(b)}</span>`;
      return `<td class="${ne ? "hl" : ""}">${inner}</td>`;
    };
    root.querySelector("#cc-after-label").textContent = T("改写后的博弈（划线 = 被删掉的选项，下划线 = 被改动的数字）", "The rewritten game (struck through = deleted option, underlined = changed number)");
    root.querySelector("#cc-after").innerHTML = `<table class="pm">
      <tr><th></th><th><span class="p2">B</span>${T("：", ": ")}${SW}</th><th><span class="p2">B</span>${T("：", ": ")}${ST}</th></tr>
      <tr><th><span class="p1">A</span>${T("：", ": ")}${SW}</th>${cellTxt(0, 0)}${cellTxt(0, 1)}</tr>
      <tr><th><span class="p1">A</span>${T("：", ": ")}${ST}</th>${cellTxt(1, 0)}${cellTxt(1, 1)}</tr>
    </table>`;

    // 装置说明
    const devLine = {
      wheel: T("方向盘扔出窗外：承诺者的“让路”整行/整列被删掉，对方只能在剩下的格子里选。", "Wheel out the window: the committer's entire Swerve row/column is deleted; the other side chooses among the cells that remain."),
      sunk: T("沉没投资：让路意味着投资作废，承诺者的两个让路格各减 " + fmt(cost) + "。", "Sunk investment: swerving writes the investment off, so both of the committer's Swerve cells fall by " + fmt(cost) + "."),
      delegate: T("委托代理人：坐在决策位上的是一个“直冲 +" + fmt(bonus) + "”的代理人。他按自己的收益选，但委托人拿到的是原来的收益。", "Delegation: the seat is taken by an agent who values Straight at +" + fmt(bonus) + ". The agent chooses on his own payoffs, but the principal receives the original ones."),
      audience: T("观众成本：公开放话后再让路，观众会惩罚 " + fmt(cost) + "——执行者是第三方，所以必须公开。", "Audience cost: back down after a public pledge and the audience punishes you by " + fmt(cost) + " — the enforcer is a third party, so it only works in public."),
    }[dev];
    L.push(`<div>${T("承诺者：", "Committer: ")}<b>${names}</b>${T("，装置：", ", device: ")}<b>${devNames[dev]}</b>${T("。", ".")} ${devLine}</div>`);

    // 结果判断
    let outKey = "", outTxt = "", crash = null, cls = "ok";
    const bothStraight = g.ne.length === 1 && g.ne[0][0] === 1 && g.ne[0][1] === 1;
    if (bothStraight) {
      crash = 1; cls = "bad"; outKey = "crash";
      outTxt = T("唯一的结果是 (" + ST + ", " + ST + ")：相撞。两个人都删掉了让路，谁也赢不了——承诺竞赛的结局，比混合均衡还差。", "The only outcome is (" + ST + ", " + ST + "): a crash. Both deleted Swerve, so nobody can win — the end of a commitment race, worse than the mixed equilibrium.");
      if (g.players.length === 1) outTxt = T("唯一的结果是 (" + ST + ", " + ST + ")：相撞。对方不让路是因为在这个矩阵里让路对他更差——先看看你有没有把对方的收益估错。", "The only outcome is (" + ST + ", " + ST + "): a crash. The other side does not swerve because in this matrix swerving is worse for them — check whether you misjudged their payoffs.");
    } else if (g.ne.length === 1) {
      const [r, c] = g.ne[0];
      const winner = r === 1 && c === 0 ? "A" : r === 0 && c === 1 ? "B" : null;
      const realA = A(m, r, c), realB = B(m, r, c);
      crash = 0; outKey = "win" + (winner || "none");
      const committerWins = winner && g.players.includes(winner);
      cls = committerWins ? "ok" : "warn";
      outTxt = T("唯一的均衡：", "Unique equilibrium: ") + "<b>" + cellName(r, c) + "</b>" + T("，真实收益 (", ", true payoffs (") + fmt(realA) + ", " + fmt(realB) + ")" +
        (winner ? T("——" + winner + " 赢，对方让路。", " — " + winner + " wins; the other swerves.") : T("——两人都让路。", " — both swerve."));
      if (dev === "delegate" && committerWins) outTxt += T(" 注意委托人自己的收益没变：代理人赢的是委托人的仗。", " Note that the principal's own payoffs never changed: the agent fought the principal's battle.");
      if (!committerWins && winner) outTxt += T(" 承诺不够：让路对承诺者仍然更划算，对方看穿了。", " Not enough commitment: swerving is still the committer's better move, and the other side can see it.");
    } else if (g.ne.length === 2 && g.ne.every(([r, c]) => r !== c)) {
      cls = "warn"; outKey = "still";
      const sm = g.s && g.s.mixed;
      crash = sm ? sm.crash : null;
      outTxt = T("仍然是胆小鬼博弈：两个均衡都在，承诺太弱，没有改变对方的预期。", "Still a game of chicken: both equilibria survive; the commitment is too weak to move the other side's expectations.") + (sm ? T(" 混合均衡的相撞概率 " + pct(sm.crash) + "。", " Crash probability in the mixed equilibrium: " + pct(sm.crash) + ".") : "");
    } else {
      cls = "warn"; outKey = "other";
      outTxt = T("均衡：", "Equilibria: ") + (g.ne.length ? g.ne.map(([r, c]) => cellName(r, c)).join(T("；", "; ")) : T("无纯策略均衡", "no pure equilibrium")) + T("。", ".");
      crash = g.s && g.s.mixed ? g.s.mixed.crash : (g.ne.some(([r, c]) => r === 1 && c === 1) ? null : 0);
    }
    L.push(`<div class="${cls}">${outTxt}</div>`);

    // 最小可信承诺成本
    const costLines = g.players.map((X) => {
      const cs = minCost(m, X);
      return `${X}${T("：让直冲成为占优策略，让路至少要贵 ", ": to make Straight dominant, swerving must cost more than ")}<b>${fmt(cs)}</b>${T("（取对方每一列里“让路 − 直冲”的最大值）", " (the largest “Swerve − Straight” gap across the other side's columns)")}`;
    });
    if (dev !== "wheel") L.push(`<div>${costLines.join(T("；", "; "))}${T("。", ".")}</div>`);
    if (g.players.length === 2 && !bothStraight) L.push(`<div class="warn">${T("双方都承诺但还没到相撞：把参数再调大，看承诺竞赛怎么把两人一起推进沟里。", "Both commit but haven't crashed yet: raise the parameter and watch the commitment race push both into the ditch.")}</div>`);

    root.querySelector("#cc-commit").innerHTML = L.join("");

    // stat row
    const so = root.querySelector("#cc-s-out"), sc = root.querySelector("#cc-s-crash"), scost = root.querySelector("#cc-s-cost");
    so.className = "v"; sc.className = "v";
    if (bothStraight) { so.textContent = T("相撞", "Crash"); so.classList.add("neg"); }
    else if (g.ne.length === 1) { const [r, c] = g.ne[0]; so.textContent = (r === 1 && c === 0) ? T("A 赢", "A wins") : (r === 0 && c === 1) ? T("B 赢", "B wins") : T("都让", "Both swerve"); so.classList.add((r === 1 && c === 0 && g.players.includes("A")) || (r === 0 && c === 1 && g.players.includes("B")) ? "pos" : "neg"); }
    else so.textContent = T("仍是胆小鬼", "Still chicken");
    sc.textContent = crash === null ? "–" : pct(crash);
    if (crash !== null) sc.classList.add(crash >= 0.5 ? "neg" : crash > 0 ? "" : "pos");
    scost.textContent = g.players.map((X) => (g.players.length > 1 ? X + " > " : "> ") + fmt(minCost(m, X))).join(T("；", "; "));

    if (outKey !== lastOutcomeKey || !fromSlider) {
      const param = dev === "wheel" ? "" : (dev === "delegate" ? " d=" + fmt(bonus) : (dev === "sunk" ? " c=" : " a=") + fmt(cost));
      log(`${names} · ${devNames[dev]}${param} → ${so.textContent}`, cls === "ok" ? "ok" : cls === "bad" ? "bad" : "warn");
      lastOutcomeKey = outKey;
    }
  }

  function paintBrink() {
    const b = brink();
    root.querySelector("#cc-risk-v").textContent = pct(risk);
    const L = [];
    L.push(`<div>${T("威胁者 ", "Threatener ")}<b>${b.X}</b>${T(" 不说“我一定直冲”，而是制造一个以概率 r 自动发生的相撞（封锁、授权前线开火、写死的代码）。对手 ", " does not say “I will certainly go straight”; instead they set up a crash that fires automatically with probability r (a blockade, front-line officers cleared to shoot, hard-coded logic). Opponent ")}<b>${b.Y}</b>${T(" 算账：", " does the arithmetic:")}</div>`);
    L.push(`<div>${b.Y}${T(" 硬撑的期望收益 = r × ", " holds firm: expected payoff = r × ")}${fmt(b.yHoldCrash)} + (1 − r) × ${fmt(b.yHoldWin)} = <b>${fmt(b.euHold)}</b>${T("；让路 = ", "; swerves: ")}<b>${fmt(b.yYield)}</b>${T("。", ".")}</div>`);
    if (b.rStar === null) L.push(`<div class="warn">${T("在这个矩阵里相撞对对手不比赢更差，风险吓不到他。", "In this matrix the crash is no worse for the opponent than winning, so risk cannot scare them.")}</div>`);
    else if (b.rStar <= 0) L.push(`<div class="ok">${T("对手本来就宁愿让路（让路 ≥ 硬撑），不需要任何风险。", "The opponent already prefers to swerve (swerving ≥ holding), so no risk is needed.")}</div>`);
    else if (b.rStar >= 1) L.push(`<div class="bad">${T("哪怕 100% 相撞对手也不让——让路对他比相撞还糟。这种对手不能用边缘政策对付。", "Even a 100% crash would not make the opponent swerve — swerving is worse for them than crashing. Brinkmanship cannot work on such an opponent.")}</div>`);
    else {
      L.push(`<div class="${b.yields ? "ok" : "bad"}">${b.yields
        ? T("r = " + pct(risk) + " ≥ r* = " + pct(b.rStar) + "：对手让路，威胁者拿到 " + fmt(b.xWin) + "，而且不需要真的撞。", "r = " + pct(risk) + " ≥ r* = " + pct(b.rStar) + ": the opponent swerves, the threatener collects " + fmt(b.xWin) + ", and no crash is needed.")
        : T("r = " + pct(risk) + " < r* = " + pct(b.rStar) + "：风险还不够，对手硬撑；以 " + pct(risk) + " 的概率相撞，威胁者的期望收益只有 " + fmt(b.xIfHold) + "。", "r = " + pct(risk) + " < r* = " + pct(b.rStar) + ": not enough risk; the opponent holds firm, the crash happens with probability " + pct(risk) + ", and the threatener expects only " + fmt(b.xIfHold) + ".")}</div>`);
      L.push(`<div>${T("最小可信风险 r* = (", "Smallest credible risk r* = (")}${fmt(b.yHoldWin)} − ${fmt(b.yYield)}) / (${fmt(b.yHoldWin)} − ${fmt(b.yHoldCrash)}) = <b>${pct(b.rStar)}</b>${T("。相撞越惨，分母越大，需要的风险越小——一个小概率的大灾难，胜过一个不可信的必然报复。", ". The worse the crash, the larger the denominator and the smaller the risk needed — a small chance of a big disaster beats an incredible promise of certain retaliation.")}</div>`);
      L.push(`<div>${T("威胁者自己承担的期望代价（若对手硬撑）= r × (", "The threatener's own expected cost if the opponent holds = r × (")}${fmt(b.xYield)} − ${fmt(b.xCrash)}) = <b>${fmt(risk * (b.xYield - b.xCrash))}</b>${T("——边缘政策是两个人一起走到悬崖边，比的是谁更受得了碎石。", " — brinkmanship walks both players to the edge and asks who can better stand the loose gravel.")}</div>`);
    }
    root.querySelector("#cc-brink").innerHTML = L.join("");
    const sr = root.querySelector("#cc-s-risk");
    sr.textContent = b.rStar === null ? "–" : b.rStar <= 0 ? "0%" : b.rStar >= 1 ? T("不可能", "impossible") : pct(b.rStar);
  }

  let stepNo = 0;
  function log(text, cls) {
    steps.push({ n: ++stepNo, text, cls: cls || "" });
    if (steps.length > 10) steps.shift();
    root.querySelector("#cc-steps").innerHTML = steps.map((s) => `<div class="${s.cls}">${s.n}. ${s.text}</div>`).join("");
  }

  function paint() {
    const s = solve(m);
    paintMatrix(s);
    paintBase(s);
    paintCommit(false);
    paintBrink();
  }

  root.querySelectorAll("#cc-who button").forEach((btn) => btn.addEventListener("click", () => {
    who = btn.dataset.who;
    root.querySelectorAll("#cc-who button").forEach((b) => b.classList.toggle("on", b === btn));
    log(T("承诺者切换为 ", "Committer set to ") + whoNames[who]);
    paintCommit(false); paintBrink();
  }));
  root.querySelectorAll("#cc-dev button").forEach((btn) => btn.addEventListener("click", () => {
    dev = btn.dataset.dev;
    root.querySelectorAll("#cc-dev button").forEach((b) => b.classList.toggle("on", b === btn));
    log(T("装置切换为 ", "Device set to ") + devNames[dev]);
    paintParam(); paintCommit(false);
  }));
  let lastBrinkKey = "";
  root.querySelector("#cc-risk").addEventListener("input", (e) => {
    risk = +e.target.value;
    paintBrink();
    const b = brink();
    const key = b.rStar !== null && b.rStar > 0 && b.rStar < 1 ? (b.yields ? "y" : "n") : "x";
    if (key !== lastBrinkKey) { log(T("边缘政策 r = " + pct(risk) + (key === "y" ? "：对手让路" : key === "n" ? "：对手硬撑" : "：风险无效"), "Brinkmanship r = " + pct(risk) + (key === "y" ? ": opponent swerves" : key === "n" ? ": opponent holds" : ": risk has no effect")), key === "y" ? "ok" : key === "n" ? "bad" : "warn"); lastBrinkKey = key; }
  });

  log(T("载入默认胆小鬼博弈：让/让 2,2 · 让/冲 1,3 · 冲/让 3,1 · 冲/冲 0,0", "Loaded default chicken: S/S 2,2 · S/St 1,3 · St/S 3,1 · St/St 0,0"));
  paintParam();
  paint();
}
