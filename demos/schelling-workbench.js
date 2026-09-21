// 交互演示：谢林工作台——三页沙盘，各对应《冲突的战略》及其延伸里的一个机制：
// ① 棋盘隔离模型（1971）：容忍度滑块 + 逐步/连续运行，算隔离指数与不满者数量并画曲线；
// ② 留有余地的威胁（第 8 章）：失控概率 r 与双方收益，算让对方退让的最小 r* 与你自己的期望成本；
// ③ 对突袭的相互恐惧（第 9 章）：先动优势 a、战争成本 c、双方信念，算均衡、信念门槛 p* 与风险占优。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const fmt = (x, d = 2) => (Number.isFinite(x) ? (Number.isInteger(x) ? String(x) : x.toFixed(d).replace(/\.?0+$/, "")) : "–");
  const pct = (x) => (Number.isFinite(x) ? Math.round(x * 100) + "%" : "–");

  // ---------- 状态 ----------
  const N = 20;
  let tol = 0.3;              // 容忍度：要求同类邻居占比 ≥ tol
  let grid = [];              // 0 空, 1 A, 2 B
  let hist = [];              // 隔离指数历史
  let unhappyNow = 0;
  let stepN = 0;
  let timer = null;

  let brk = { W: 10, B: 0, Dopp: 50, Dme: 50, V: 10, r: 0.2 };
  let atk = { a: 3, c: 10, pA: 0.5, pB: 0.5 };
  let tab = "seg";

  // ---------- 隔离模型 ----------
  function resetGrid() {
    const cells = [];
    const total = N * N, empty = Math.round(total * 0.1), each = Math.floor((total - empty) / 2);
    for (let i = 0; i < each; i++) cells.push(1);
    for (let i = 0; i < each; i++) cells.push(2);
    while (cells.length < total) cells.push(0);
    for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
    grid = cells; hist = []; stepN = 0;
    measure(); hist.push(segIndex());
  }
  function neighborsOf(idx) {
    const r = Math.floor(idx / N), c = idx % N, out = [];
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      const rr = r + dr, cc = c + dc;
      if (rr >= 0 && rr < N && cc >= 0 && cc < N) out.push(grid[rr * N + cc]);
    }
    return out;
  }
  function sameShare(idx) {
    const t = grid[idx]; if (!t) return null;
    const nb = neighborsOf(idx).filter((x) => x !== 0);
    if (!nb.length) return null;
    return nb.filter((x) => x === t).length / nb.length;
  }
  function isUnhappy(idx) { const s = sameShare(idx); return s !== null && s < tol - 1e-9; }
  function segIndex() {
    let sum = 0, n = 0;
    for (let i = 0; i < N * N; i++) { const s = sameShare(i); if (s !== null) { sum += s; n++; } }
    return n ? sum / n : 0;
  }
  function measure() { unhappyNow = 0; for (let i = 0; i < N * N; i++) if (isUnhappy(i)) unhappyNow++; }
  function step() {
    const unhappy = []; for (let i = 0; i < N * N; i++) if (isUnhappy(i)) unhappy.push(i);
    if (!unhappy.length) return false;
    for (let k = unhappy.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [unhappy[k], unhappy[j]] = [unhappy[j], unhappy[k]]; }
    for (const idx of unhappy) {
      if (!isUnhappy(idx)) continue; // 邻居搬走后可能已经满意
      const empties = []; for (let i = 0; i < N * N; i++) if (grid[i] === 0) empties.push(i);
      if (!empties.length) break;
      const to = empties[Math.floor(Math.random() * empties.length)];
      grid[to] = grid[idx]; grid[idx] = 0;
    }
    stepN++; measure(); hist.push(segIndex());
    return true;
  }
  function stopRun() { if (timer) { clearInterval(timer); timer = null; } const b = root.querySelector("#sw-run"); if (b) b.textContent = T("▶ 连续运行", "▶ Run"); }
  function toggleRun() {
    if (timer) { stopRun(); return; }
    root.querySelector("#sw-run").textContent = T("⏸ 暂停", "⏸ Pause");
    timer = setInterval(() => {
      if (!root.isConnected) { stopRun(); return; }
      const moved = step(); paintSeg();
      if (!moved || stepN >= 300) stopRun();
    }, 120);
  }
  function gridSVG() {
    const cell = 14, W = N * cell;
    let s = `<svg viewBox="0 0 ${W} ${W}" style="width:100%;max-width:340px;display:block;border:1px solid var(--line);border-radius:6px;background:var(--surface-2)" role="img">`;
    for (let i = 0; i < N * N; i++) {
      const t = grid[i]; if (!t) continue;
      const x = (i % N) * cell, y = Math.floor(i / N) * cell;
      const fill = t === 1 ? "var(--orange)" : "var(--blue)";
      const un = isUnhappy(i);
      s += `<rect x="${x + 1}" y="${y + 1}" width="${cell - 2}" height="${cell - 2}" rx="2" fill="${fill}" opacity="${un ? 0.45 : 1}"${un ? ' stroke="var(--red)" stroke-width="1.5"' : ""}/>`;
    }
    return s + "</svg>";
  }
  function paintSeg() {
    const box = root.querySelector("#sw-seg"); if (!box) return;
    const idx = hist[hist.length - 1];
    root.querySelector("#sw-grid").innerHTML = gridSVG();
    root.querySelector("#sw-tol-v").textContent = pct(tol);
    const set = (id, v) => { root.querySelector(id).textContent = v; };
    set("#sw-segidx", pct(idx)); set("#sw-unhappy", String(unhappyNow)); set("#sw-step", String(stepN));
    const delta = idx - hist[0];
    const v = root.querySelector("#sw-segidx"); v.className = "v " + (idx > 0.65 ? "neg" : "acc");
    set("#sw-seg-delta", (delta >= 0 ? "+" : "") + Math.round(delta * 100) + T(" 个百分点", " pts"));
    const hi = Math.max(10, hist.length - 1);
    const f = (x) => { const i = Math.min(hist.length - 1, Math.max(0, Math.round(x))); return hist[i] * 100; };
    const res = lineChart({ fns: [{ f, cls: "line" }, { f: () => tol * 100, cls: "line3" }], lo: 0, hi, xlabel: T("步数", "steps"), forceZero: true, uid: "swseg" });
    root.querySelector("#sw-seg-chart").innerHTML = chartBlock(res, [["var(--orange)", T("隔离指数（同类邻居平均占比 %）", "Segregation index (avg. same-type neighbor share, %)")], ["var(--red)", T("容忍度门槛", "Tolerance threshold")]]);
    const note = root.querySelector("#sw-seg-note");
    if (unhappyNow === 0) note.innerHTML = `<div class="ok">${T("没有人不满了——每个人的要求都只是“同类邻居 ≥ ", "Nobody is unhappy anymore — each agent asked only for “same-type neighbors ≥ ")}${pct(tol)}${T("”，可是同类邻居的平均占比已经到了 ", "”, yet the average same-type share has reached ")}<b>${pct(idx)}</b>${T("。微观动机温和，宏观结果极端。", ". Mild micromotives, extreme macrobehavior.")}</div>`;
    else note.innerHTML = `<div class="warn">${T("还有 ", "Still ")}<b>${unhappyNow}</b>${T(" 个不满者（红框、半透明）会搬家；每一次搬家都改变新旧两处邻居的比例。", " unhappy agents (red outline, faded) will move; each move changes the neighbor ratios at both the old and the new location.")}</div>`;
  }

  // ---------- 留有余地的威胁 ----------
  function brinkCalc() {
    const { W, B, Dopp, Dme, V, r } = brk;
    const firm = (1 - r) * W - r * Dopp;             // 对方坚持的期望收益
    const rStar = (W + Dopp) > 0 ? (W - B) / (W + Dopp) : NaN;  // 让对方退让的最小 r
    const backs = firm < B;                          // 当前 r 下对方是否退让
    const myIfCalled = -r * Dme;                     // 威胁被叫牌（对方坚持）时我的期望收益（把“对方赢”对我的损失记为 0 基线）
    const myPayoff = backs ? V : myIfCalled;
    const costAtStar = Number.isFinite(rStar) && rStar > 0 ? rStar * Dme : 0;
    return { firm, rStar, backs, myIfCalled, myPayoff, costAtStar };
  }
  function paintBrink() {
    const box = root.querySelector("#sw-brk"); if (!box) return;
    const s = brinkCalc();
    root.querySelector("#sw-r-v").textContent = fmt(brk.r);
    const set = (id, v) => { root.querySelector(id).textContent = v; };
    set("#sw-firm", fmt(s.firm)); set("#sw-back", fmt(brk.B));
    set("#sw-rstar", Number.isFinite(s.rStar) ? (s.rStar <= 0 ? T("0（本来就会退）", "0 (yields anyway)") : s.rStar >= 1 ? T("> 1（威胁做不到）", "> 1 (no threat works)") : fmt(s.rStar, 3)) : "–");
    set("#sw-mycost", fmt(s.costAtStar));
    const verdict = root.querySelector("#sw-brk-verdict");
    verdict.className = "v " + (s.backs ? "pos" : "neg");
    verdict.textContent = s.backs ? T("对方退让，你拿到 " + fmt(brk.V), "Opponent backs down; you get " + fmt(brk.V)) : T("对方坚持；若失控你期望损失 " + fmt(-s.myIfCalled), "Opponent stands firm; your expected loss " + fmt(-s.myIfCalled));
    const res = lineChart({
      fns: [
        { f: (r) => (1 - r) * brk.W - r * brk.Dopp, cls: "line2" },
        { f: () => brk.B, cls: "line4" },
        { f: (r) => -r * brk.Dme, cls: "line3" },
        { f: (r) => ((1 - r) * brk.W - r * brk.Dopp < brk.B ? brk.V : -r * brk.Dme), cls: "line" },
      ],
      lo: 0, hi: 1, xlabel: T("失控概率 r", "probability of escalation r"), markerX: Number.isFinite(s.rStar) && s.rStar > 0 && s.rStar < 1 ? s.rStar : null, markerLabel: "r*", forceZero: true, uid: "swbrk",
    });
    root.querySelector("#sw-brk-chart").innerHTML = chartBlock(res, [
      ["var(--blue)", T("对方坚持的期望收益", "Opponent: stand firm")],
      ["var(--green)", T("对方退让的收益", "Opponent: back down")],
      ["var(--red)", T("你：威胁被叫牌时的期望收益", "You: if the threat is called")],
      ["var(--orange)", T("你：给定对方最优反应的期望收益", "You: given the opponent's best response")],
    ]);
    const note = root.querySelector("#sw-brk-note");
    const lines = [];
    lines.push(`<div>${T("对方坚持的期望收益 = (1 − r)·W − r·D = ", "Opponent's expected payoff from standing firm = (1 − r)·W − r·D = ")}${fmt(s.firm)}${T("；退让得 B = ", "; backing down gives B = ")}${fmt(brk.B)}${T("。", ".")}</div>`);
    if (Number.isFinite(s.rStar) && s.rStar > 0 && s.rStar < 1) lines.push(`<div class="ok">${T("最小可信风险 r* = (W − B)/(W + D) = ", "Minimal credible risk r* = (W − B)/(W + D) = ")}<b>${fmt(s.rStar, 3)}</b>${T("：把失控概率推过这个点，理性对手就退让；再多推的每一分只增加你自己的期望成本（在 r* 处约 ", ": push the risk past this point and a rational opponent yields; every increment beyond only raises your own expected cost (about ")}${fmt(s.costAtStar)}${T("）。", " at r*).")}</div>`);
    if (s.costAtStar > brk.V && s.rStar > 0) lines.push(`<div class="bad">${T("注意：即使在 r* 处，你的期望成本 ", "Careful: even at r*, your expected cost ")}${fmt(s.costAtStar)}${T(" 已超过奖品 ", " exceeds the prize ")}${fmt(brk.V)}${T("——这个威胁对你不划算，除非对方一定会退。", " — this threat is a bad bet for you unless the opponent is sure to yield.")}</div>`);
    lines.push(`<div>${T("橙线在 r* 处的跳跃就是谢林的洞见：威胁的价值不在“一定毁灭”，而在“可能失控”——只要一点点风险就够了。", "The jump in the orange line at r* is Schelling's insight: the threat's value lies not in certain destruction but in the possibility of losing control — a little risk is enough.")}</div>`);
    note.innerHTML = lines.join("");
  }

  // ---------- 对突袭的相互恐惧 ----------
  function atkCalc() {
    const { a, c, pA, pB } = atk;
    // 收益：(等,等)=0；(先,等)=a−c 对先动者，−a−c 对被动者；(先,先)=−c
    const pStar = c > 0 ? 1 - a / c : NaN;          // 先动手的信念门槛
    const eu = (p) => ({ wait: -(a + c) * p, strike: (a - c) * (1 - p) - c * p });
    const A = eu(pA), B = eu(pB);
    const strikeA = A.strike > A.wait, strikeB = B.strike > B.wait;
    const waitNE = a <= c;                            // (等,等) 是均衡
    const strikeNE = a >= 0;                          // (先,先) 是均衡（a>0 严格）
    const dominant = a > c;                           // 先动手占优 → 囚徒困境
    const riskDom = Number.isFinite(pStar) ? (pStar > 0.5 ? "wait" : pStar < 0.5 ? "strike" : "tie") : "strike";
    return { pStar, A, B, strikeA, strikeB, waitNE, strikeNE, dominant, riskDom };
  }
  function paintAtk() {
    const box = root.querySelector("#sw-atk"); if (!box) return;
    const s = atkCalc();
    const { a, c, pA, pB } = atk;
    root.querySelector("#sw-a-v").textContent = fmt(a); root.querySelector("#sw-c-v").textContent = fmt(c);
    root.querySelector("#sw-pa-v").textContent = pct(pA); root.querySelector("#sw-pb-v").textContent = pct(pB);
    const set = (id, v) => { root.querySelector(id).textContent = v; };
    set("#sw-pstar", Number.isFinite(s.pStar) ? (s.pStar <= 0 ? T("0（先动手占优）", "0 (striking dominant)") : fmt(Math.min(1, s.pStar))) : "–");
    const outcome = s.strikeA && s.strikeB ? T("双方先动手（战争）", "Both strike (war)") : !s.strikeA && !s.strikeB ? T("双方等待（和平）", "Both wait (peace)") : s.strikeA ? T("A 先动手", "A strikes first") : T("B 先动手", "B strikes first");
    const oc = root.querySelector("#sw-outcome"); oc.textContent = outcome; oc.className = "v " + (s.strikeA || s.strikeB ? "neg" : "pos");
    const rd = root.querySelector("#sw-riskdom");
    rd.textContent = s.dominant ? T("先动手占优（囚徒困境）", "Striking dominant (PD)") : s.riskDom === "wait" ? T("（等，等）风险占优", "(Wait, Wait) risk-dominant") : s.riskDom === "strike" ? T("（先，先）风险占优", "(Strike, Strike) risk-dominant") : T("持平", "Tie");
    rd.className = "v " + (s.dominant || s.riskDom === "strike" ? "neg" : "pos");
    // 矩阵
    const cellA = (r, cc) => r === 0 ? (cc === 0 ? [0, 0] : [-a - c, a - c]) : (cc === 0 ? [a - c, -a - c] : [-c, -c]);
    const hl = (r, cc) => (r === 0 && cc === 0 && s.waitNE) || (r === 1 && cc === 1 && s.strikeNE);
    const td = (r, cc) => { const [x, y] = cellA(r, cc); return `<td class="${hl(r, cc) ? "hl" : ""}"><span class="p1">${fmt(x)}</span>, <span class="p2">${fmt(y)}</span></td>`; };
    root.querySelector("#sw-atk-matrix").innerHTML = `<table class="pm">
      <tr><th></th><th><span class="p2">B</span>${T("：等待", ": Wait")}</th><th><span class="p2">B</span>${T("：先动手", ": Strike")}</th></tr>
      <tr><th><span class="p1">A</span>${T("：等待", ": Wait")}</th>${td(0, 0)}${td(0, 1)}</tr>
      <tr><th><span class="p1">A</span>${T("：先动手", ": Strike")}</th>${td(1, 0)}${td(1, 1)}</tr></table>`;
    // 曲线：先动手 vs 等待 的期望收益随信念 p
    const res = lineChart({
      fns: [{ f: (p) => (a - c) * (1 - p) - c * p, cls: "line3" }, { f: (p) => -(a + c) * p, cls: "line4" }],
      lo: 0, hi: 1, xlabel: T("我认为对方先动手的概率 p", "my belief p that the rival strikes"), markerX: Number.isFinite(s.pStar) && s.pStar > 0 && s.pStar < 1 ? s.pStar : null, markerLabel: "p*", forceZero: true, uid: "swatk",
    });
    root.querySelector("#sw-atk-chart").innerHTML = chartBlock(res, [["var(--red)", T("先动手的期望收益", "Expected payoff: strike first")], ["var(--green)", T("等待的期望收益", "Expected payoff: wait")]]);
    const note = root.querySelector("#sw-atk-note");
    const lines = [];
    lines.push(`<div>${T("A 的期望收益：等待 = −(a + c)·p = ", "A's expected payoff: wait = −(a + c)·p = ")}${fmt(s.A.wait)}${T("，先动手 = (a − c)(1 − p) − c·p = ", ", strike = (a − c)(1 − p) − c·p = ")}${fmt(s.A.strike)}${T("；B 同理。先动手更好 ⇔ p > p* = 1 − a/c。", "; B likewise. Striking is better ⇔ p > p* = 1 − a/c.")}</div>`);
    if (s.dominant) lines.push(`<div class="bad">${T("a > c：先动手成了占优策略——博弈退化为囚徒困境，任何信念下都会开战。", "a > c: striking is dominant — the game collapses into a prisoner's dilemma and war follows under any belief.")}</div>`);
    else if (s.strikeA && s.strikeB) lines.push(`<div class="bad">${T("双方的怀疑都超过门槛 p*：谁都不想打，谁都先动手——“他怕我先动手，所以他会先动手，所以我必须先动手”。", "Both suspicions exceed p*: nobody wants war and both strike — “he fears I will strike, so he will, so I must.”")}</div>`);
    else if (!s.strikeA && !s.strikeB) lines.push(`<div class="ok">${T("双方的怀疑都低于门槛：等待是各自的最优反应，和平自我维持。", "Both suspicions are below the threshold: waiting is each side's best response and peace sustains itself.")}</div>`);
    else lines.push(`<div class="warn">${T("一方越过门槛、一方没有——不稳定：被打的一方下次会把信念调高，恐惧开始传染。", "One side is over the threshold, the other is not — unstable: the side struck will raise its belief next time, and fear becomes contagious.")}</div>`);
    if (!s.dominant) lines.push(`<div>${T("第二次打击能力的逻辑：把 a 压向 0，门槛 p* 就升向 1——除非确信对方一定会打，否则没有人先动手。军控不是消灭武器，而是消灭“先动手的好处”。", "The logic of second-strike capability: push a toward 0 and the threshold p* rises toward 1 — nobody strikes unless certain the other will. Arms control is not about removing weapons but about removing the advantage of going first.")}</div>`);
    note.innerHTML = lines.join("");
  }

  // ---------- 骨架 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧭 谢林工作台：隔离棋盘、留有余地的威胁、对突袭的相互恐惧", "🧭 The Schelling workbench: segregation board, the threat that leaves something to chance, the reciprocal fear of surprise attack")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="sw-tabs">
          <button data-tab="seg" class="on">${T("① 隔离模型", "① Segregation model")}</button>
          <button data-tab="brk">${T("② 留有余地的威胁", "② Threat that leaves something to chance")}</button>
          <button data-tab="atk">${T("③ 对突袭的相互恐惧", "③ Reciprocal fear of surprise attack")}</button>
        </div>
      </div>

      <div id="sw-seg">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("20×20 棋盘：两种住户（青/蓝）+ 10% 空格。红框 = 不满者（同类邻居占比低于容忍度）", "20×20 board: two kinds of residents (teal/blue) + 10% empty. Red outline = unhappy (same-type share below tolerance)")}</label>
            <div id="sw-grid"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("容忍度：每个人要求同类邻居至少占 ", "Tolerance: each agent requires same-type neighbors ≥ ")}<b id="sw-tol-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${tol}" id="sw-tol" />
            <div class="demo-btns" style="margin-top:8px">
              <button class="demo-btn" id="sw-step">${T("单步", "Step")}</button>
              <button class="demo-btn" id="sw-run">${T("▶ 连续运行", "▶ Run")}</button>
              <button class="demo-btn" id="sw-reset">${T("重置棋盘", "Reset board")}</button>
            </div>
            <div class="stat-row">
              <div class="stat"><div class="k">${T("隔离指数（同类邻居平均占比）", "Segregation index (avg. same-type share)")}</div><div class="v acc" id="sw-segidx">–</div></div>
              <div class="stat"><div class="k">${T("相对初始变化", "Change vs. start")}</div><div class="v" id="sw-seg-delta">–</div></div>
              <div class="stat"><div class="k">${T("不满者", "Unhappy agents")}</div><div class="v" id="sw-unhappy">–</div></div>
              <div class="stat"><div class="k">${T("步数", "Steps")}</div><div class="v" id="sw-step">–</div></div>
            </div>
            <div class="demo-log" id="sw-seg-note" style="margin-top:8px"></div>
          </div>
        </div>
        <div class="demo-block"><label class="demo-label">${T("隔离指数随步数的变化", "Segregation index over steps")}</label><div id="sw-seg-chart"></div></div>
      </div>

      <div id="sw-brk" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("收益（可编辑）：对方坚持并赢得 W；对方退让得 B；失控时对方损失 D、你损失 Dₘₑ；对方退让时你得到 V", "Payoffs (editable): opponent wins W if he stands firm and prevails; gets B by backing down; disaster costs him D and you Dₘₑ; you get V if he backs down")}</label>
            <div class="demo-row" style="flex-wrap:wrap;gap:8px">
              ${[["W", T("W（对方赢）", "W (opponent wins)")], ["B", T("B（对方退让）", "B (opponent backs down)")], ["Dopp", T("D（对方灾难损失）", "D (opponent's disaster loss)")], ["Dme", T("Dₘₑ（你的灾难损失）", "Dₘₑ (your disaster loss)")], ["V", T("V（你的奖品）", "V (your prize)")]].map(([k, lab]) => `<label style="font-size:12.5px;color:var(--muted)">${lab}<br/><input class="pm-in" data-brk="${k}" value="${brk[k]}" style="width:64px"/></label>`).join("")}
            </div>
            <label class="demo-label" style="margin-top:10px">${T("边缘政策拨盘：失控概率 r = ", "Brinkmanship dial: probability of escalation r = ")}<b id="sw-r-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.01" value="${brk.r}" id="sw-r" />
            <div class="stat-row">
              <div class="stat"><div class="k">${T("对方坚持的期望收益", "Opponent: stand firm (EV)")}</div><div class="v" id="sw-firm">–</div></div>
              <div class="stat"><div class="k">${T("对方退让的收益", "Opponent: back down")}</div><div class="v" id="sw-back">–</div></div>
              <div class="stat"><div class="k">${T("最小可信风险 r*", "Minimal credible risk r*")}</div><div class="v acc" id="sw-rstar">–</div></div>
              <div class="stat"><div class="k">${T("你在 r* 处的期望成本", "Your expected cost at r*")}</div><div class="v" id="sw-mycost">–</div></div>
              <div class="stat"><div class="k">${T("当前 r 下的结果", "Outcome at current r")}</div><div class="v" id="sw-brk-verdict">–</div></div>
            </div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("双方的期望收益随失控概率 r 的变化", "Both sides' expected payoffs vs. the risk r")}</label>
            <div id="sw-brk-chart"></div>
            <div class="demo-log" id="sw-brk-note" style="margin-top:8px"></div>
          </div>
        </div>
      </div>

      <div id="sw-atk" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("先动优势 a（先动手者多得、被动者多失）= ", "First-mover advantage a (the striker gains it, the struck loses it) = ")}<b id="sw-a-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="15" step="0.5" value="${atk.a}" id="sw-a" />
            <label class="demo-label">${T("战争成本 c = ", "Cost of war c = ")}<b id="sw-c-v"></b></label>
            <input class="demo-slider" type="range" min="1" max="20" step="0.5" value="${atk.c}" id="sw-c" />
            <label class="demo-label">${T("A 认为 B 会先动手的概率 = ", "A's belief that B strikes = ")}<b id="sw-pa-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${atk.pA}" id="sw-pa" />
            <label class="demo-label">${T("B 认为 A 会先动手的概率 = ", "B's belief that A strikes = ")}<b id="sw-pb-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${atk.pB}" id="sw-pb" />
            <div class="demo-btns" style="margin-top:8px">
              <button class="demo-btn" id="sw-second">${T("建立第二次打击能力（a → 0.5）", "Build second-strike capability (a → 0.5)")}</button>
              <button class="demo-btn" id="sw-suspicion">${T("互相怀疑升温（信念 → 80%）", "Mutual suspicion rises (beliefs → 80%)")}</button>
            </div>
            <div class="stat-row">
              <div class="stat"><div class="k">${T("先动手的信念门槛 p* = 1 − a/c", "Belief threshold to strike p* = 1 − a/c")}</div><div class="v acc" id="sw-pstar">–</div></div>
              <div class="stat"><div class="k">${T("当前信念下的结果", "Outcome under current beliefs")}</div><div class="v" id="sw-outcome">–</div></div>
              <div class="stat"><div class="k">${T("先动均衡是否存在 / 风险占优", "Pre-emptive equilibrium? / risk dominance")}</div><div class="v" id="sw-riskdom">–</div></div>
            </div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("收益矩阵（高亮 = 纯策略纳什均衡）", "Payoff matrix (highlight = pure Nash equilibrium)")}</label>
            <div id="sw-atk-matrix"></div>
            <label class="demo-label" style="margin-top:10px">${T("先动手 vs 等待的期望收益随信念 p", "Strike vs. wait: expected payoff as a function of belief p")}</label>
            <div id="sw-atk-chart"></div>
            <div class="demo-log" id="sw-atk-note" style="margin-top:8px"></div>
          </div>
        </div>
      </div>

      <p class="demo-tip">${T(
        "先把容忍度设到 <strong>30%</strong> 点“连续运行”：没有人想要隔离，每个人只要求三分之一的同类邻居，可隔离指数一路涨到 70% 以上——这就是“微观动机、宏观行为”。再切到第 ③ 页：把双方信念拉到 80%，看“双方先动手”怎么出现；然后点“建立第二次打击能力”把 a 压小，先动均衡的吸引力消失、门槛 p* 升向 1——这就是第二次打击稳定的逻辑，也是“别发动一场你打不赢的价格战”的逻辑。第 ② 页则告诉你，威胁只需要一点点失控的可能：找到 r*，别多推。",
        "Set tolerance to <strong>30%</strong> and press Run: nobody wants segregation, each agent asks only for a third of neighbors like them, yet the segregation index climbs past 70% — micromotives, macrobehavior. Then switch to tab ③: push both beliefs to 80% and watch “both strike” appear; then press “build second-strike capability” to shrink a — the pre-emptive equilibrium loses its pull and the threshold p* rises toward 1. That is the logic of second-strike stability, and of “don't start a price war you can't win.” Tab ② shows that a threat needs only a little chance of losing control: find r*, and push no further."
      )}</p>
    </div>`;

  // ---------- 事件 ----------
  root.querySelectorAll("#sw-tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.tab;
    root.querySelectorAll("#sw-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    for (const k of ["seg", "brk", "atk"]) root.querySelector("#sw-" + k).style.display = k === tab ? "" : "none";
    if (tab !== "seg") stopRun();
    paint();
  }));
  root.querySelector("#sw-tol").addEventListener("input", (e) => { tol = +e.target.value; measure(); paintSeg(); });
  root.querySelector("#sw-step").addEventListener("click", () => { stopRun(); step(); paintSeg(); });
  root.querySelector("#sw-run").addEventListener("click", toggleRun);
  root.querySelector("#sw-reset").addEventListener("click", () => { stopRun(); resetGrid(); paintSeg(); });

  root.querySelectorAll("[data-brk]").forEach((inp) => inp.addEventListener("change", () => {
    const v = parseFloat(inp.value);
    if (!isFinite(v)) { inp.value = brk[inp.dataset.brk]; return; }
    brk[inp.dataset.brk] = v; paintBrink();
  }));
  root.querySelector("#sw-r").addEventListener("input", (e) => { brk.r = +e.target.value; paintBrink(); });

  const bind = (id, key, isAtk) => root.querySelector(id).addEventListener("input", (e) => { atk[key] = +e.target.value; paintAtk(); });
  bind("#sw-a", "a"); bind("#sw-c", "c"); bind("#sw-pa", "pA"); bind("#sw-pb", "pB");
  root.querySelector("#sw-second").addEventListener("click", () => { atk.a = 0.5; root.querySelector("#sw-a").value = "0.5"; paintAtk(); });
  root.querySelector("#sw-suspicion").addEventListener("click", () => { atk.pA = 0.8; atk.pB = 0.8; root.querySelector("#sw-pa").value = "0.8"; root.querySelector("#sw-pb").value = "0.8"; paintAtk(); });

  function paint() { if (tab === "seg") paintSeg(); else if (tab === "brk") paintBrink(); else paintAtk(); }

  resetGrid();
  paintSeg(); paintBrink(); paintAtk();
}
