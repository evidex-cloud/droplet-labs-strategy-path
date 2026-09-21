// 交互演示：古巴导弹危机三合一沙盘。
// Tab 1「博弈树」：预置的危机扩展式博弈（苏联部署/不部署 → 美国不作为/封锁/空袭 → 苏联撤走/升级 → 美国接受/升级），
//   终点收益可编辑，逆向归纳逐步动画；赫鲁晓夫类型切换（谨慎/赌徒）+ 先验滑块 → 封锁 vs 空袭的期望收益与临界先验。
// Tab 2「边缘政策」：风险不断上升的消耗战（不完全信息）：每天失控概率 r、决心（退让成本）、灾难成本、面子台阶（土耳其）→
//   均衡的对峙时长、灾难概率、双方“再挺到第 t 天”的期望收益曲线。
// Tab 3「体面的退路」：胆小鬼收益矩阵 + 私下让步滑块 → 混合均衡的相撞概率下降。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "cmc-";
  const fmt = (x, d = 2) => (Number.isInteger(x) ? String(x) : (+x).toFixed(d).replace(/\.?0+$/, ""));
  const pct = (x, d = 1) => (100 * x).toFixed(d) + "%";
  const signed = (x) => (x > 0 ? "+" + fmt(x) : fmt(x));

  // ---------- Tab 1 state: the tree ----------
  // 终点：us = 美国收益；su = { c: 谨慎型, g: 赌徒型 }
  const TERM = [
    { id: "t0", label: T("维持现状", "Status quo"), us: 0, su: { c: 0, g: 0 } },
    { id: "t1", label: T("导弹留下，美国失信", "Missiles stay, US loses face"), us: -4, su: { c: 4, g: 4 } },
    { id: "t2", label: T("撤走导弹（史实）", "Missiles withdrawn (history)"), us: 2, su: { c: -2, g: -4 } },
    { id: "t3", label: T("美国接受既成事实", "US accepts fait accompli"), us: -7, su: { c: 5, g: 5 } },
    { id: "t4", label: T("升级螺旋、战争风险", "Escalation spiral, war risk"), us: -6, su: { c: -8, g: -3 }, bad: true },
    { id: "t5", label: T("导弹被毁，苏军伤亡", "Missiles destroyed, Soviet dead"), us: 1, su: { c: -5, g: -5 } },
    { id: "t6", label: T("失去柏林，导弹已毁", "Berlin lost, missiles gone"), us: -3, su: { c: 1, g: 1 } },
    { id: "t7", label: T("全面战争", "General war"), us: -9, su: { c: -9, g: -9 }, bad: true },
  ];
  const tById = Object.fromEntries(TERM.map((t) => [t.id, t]));
  // 决策节点：p = 0 美国 / 1 苏联；kids = [{act, to}]
  const NODES = {
    root: { p: 1, x: 40, y: 190, kids: [{ act: T("不部署", "Not deploy"), to: "t0" }, { act: T("部署", "Deploy"), to: "n1" }] },
    n1: { p: 0, x: 160, y: 210, kids: [{ act: T("不作为", "Ignore"), to: "t1" }, { act: T("封锁", "Blockade"), to: "n2" }, { act: T("空袭", "Strike"), to: "n3" }] },
    n2: { p: 1, x: 280, y: 190, kids: [{ act: T("撤走", "Withdraw"), to: "t2" }, { act: T("闯封锁", "Run blockade"), to: "n4" }] },
    n4: { p: 0, x: 390, y: 205, kids: [{ act: T("接受", "Accept"), to: "t3" }, { act: T("升级", "Escalate"), to: "t4" }] },
    n3: { p: 1, x: 280, y: 298, kids: [{ act: T("忍下", "Acquiesce"), to: "t5" }, { act: T("柏林报复", "Berlin reprisal"), to: "n5" }] },
    n5: { p: 0, x: 390, y: 320, kids: [{ act: T("接受", "Accept"), to: "t6" }, { act: T("升级", "Escalate"), to: "t7" }] },
  };
  const ORDER = ["n4", "n5", "n2", "n3", "n1", "root"]; // 逆向归纳顺序
  const TY = (i) => 34 + i * 44;
  const TX = 470;
  let ktype = "c"; // 赫鲁晓夫类型
  let kennedy = "res"; // 肯尼迪：res 坚决 / acc 通融（只改 t3 的美国收益）
  let prior = 0.3; // P(赌徒)
  let solvedCount = 0; // 已解节点数（按 ORDER）
  let timer = null;

  function payoff(tid, type) { const t = tById[tid]; return [t.us, t.su[type]]; }
  // 逆向归纳：返回 { value[node] = [us, su], choice[node] = kidIndex }
  function solveTree(type) {
    const value = {}, choice = {};
    const val = (id) => (id[0] === "t" ? payoff(id, type) : value[id]);
    for (const id of ORDER) {
      const n = NODES[id];
      let best = -1, bv = -Infinity;
      n.kids.forEach((k, i) => { const v = val(k.to)[n.p]; if (v > bv) { bv = v; best = i; } });
      choice[id] = best; value[id] = val(n.kids[best].to);
    }
    return { value, choice };
  }
  // 给定类型，美国在 n1 各行动的收益（苏联按该类型最优反应，美国后续按自身收益）
  function usValues(type) {
    const s = solveTree(type);
    const val = (id) => (id[0] === "t" ? payoff(id, type) : s.value[id]);
    return NODES.n1.kids.map((k) => val(k.to)[0]);
  }

  // ---------- Tab 2 state: brinkmanship ----------
  let r = 0.02, D = 100, V = 10, Cb = 30, cUS = 15, cSU = 12, turkey = 0;

  // ---------- Tab 3 state: chicken with private concession ----------
  // m[r*2+c] = [US, SU]；行 = 美国（0 让步 / 1 坚持），列 = 苏联
  let cm = [[2, 2], [1, 4], [4, 1], [-10, -10]];
  let sUS = 0, sSU = 0;

  let tab = 0;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🎯 危机沙盘：博弈树、边缘政策与体面的退路", "🎯 Crisis sandbox: the game tree, the brinkmanship dial and the face-saving exit")}</div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("子博弈完美路径（当前类型）", "SPE path (current type)")}</div><div class="v acc" id="${P}st-path">–</div></div>
        <div class="stat"><div class="k">${T("空袭变“理性”的临界先验 π*", "Threshold prior π* for the strike")}</div><div class="v" id="${P}st-prior">–</div></div>
        <div class="stat"><div class="k">${T("对峙中的灾难概率", "P(disaster) in the standoff")}</div><div class="v neg" id="${P}st-pd">–</div></div>
        <div class="stat"><div class="k">${T("胆小鬼混合均衡的相撞概率", "Chicken: collision probability")}</div><div class="v" id="${P}st-crash">–</div></div>
      </div>
      <div class="demo-row" style="margin:10px 0">
        <div class="demo-seg" id="${P}tabs">
          <button class="on" data-tab="0">${T("① 博弈树", "① The tree")}</button>
          <button data-tab="1">${T("② 边缘政策拨盘", "② Brinkmanship dial")}</button>
          <button data-tab="2">${T("③ 体面的退路", "③ Face-saving exit")}</button>
        </div>
      </div>
      <div id="${P}pane"></div>
      <p class="demo-tip">${T(
        "第 ① 页：先点“逐步求解”，看逆向归纳怎样从最后一步倒推出“封锁 → 撤走”；再把赫鲁晓夫切成<strong>赌徒</strong>，看封锁怎么失败；然后拖先验 π，找到空袭变得“理性”的那一点（默认数字下是 5/8）——并记住 1962 年的 ExComm 不知道 π 是多少。第 ② 页：把每天的失控概率 r 拉高，对峙变短，但<strong>灾难总概率几乎不动</strong>；再拉“土耳其台阶”，看它同时缩短对峙、降低灾难概率。第 ③ 页：一点小小的私下让步，对和平的贡献超过任何威胁。",
        "Tab ①: click “Solve step by step” and watch backward induction work back from the last move to “blockade → withdraw”; switch Khrushchev to <strong>gambler</strong> and watch the blockade fail; then drag the prior π to the point where the strike becomes “rational” (5/8 with the default numbers) — and remember that ExComm in 1962 did not know π. Tab ②: raise the daily risk r — the standoff shortens but the <strong>total probability of disaster barely moves</strong>; then raise the “Turkey step” and watch it shorten the standoff and lower the disaster probability at once. Tab ③: a small private concession does more for peace than any threat."
      )}</p>
    </div>`;

  const pane = root.querySelector("#" + P + "pane");
  root.querySelectorAll("#" + P + "tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = +b.dataset.tab;
    root.querySelectorAll("#" + P + "tabs button").forEach((x) => x.classList.toggle("on", x === b));
    stopTimer();
    paint();
  }));
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

  // ======================= Tab 1 =======================
  function treeSVG() {
    const s = solveTree(ktype);
    const solved = new Set(ORDER.slice(0, solvedCount));
    const typeName = ktype === "c" ? T("谨慎型", "cautious") : T("赌徒型", "gambler");
    let edges = "", labels = "", nodes = "", terms = "";
    const pos = (id) => (id[0] === "t" ? { x: TX, y: TY(+id.slice(1)) } : { x: NODES[id].x, y: NODES[id].y });
    // 沿 SPE 路径（从 root 出发的选择链）
    const onPath = new Set();
    if (solvedCount === ORDER.length) { let cur = "root"; while (cur && cur[0] !== "t") { onPath.add(cur); const k = NODES[cur].kids[s.choice[cur]]; onPath.add(cur + ">" + k.to); cur = k.to; } onPath.add(cur); }
    for (const [id, n] of Object.entries(NODES)) {
      n.kids.forEach((k, i) => {
        const a = pos(id), b = pos(k.to);
        const isSolved = solved.has(id);
        const chosen = isSolved && s.choice[id] === i;
        const stroke = chosen ? "var(--orange)" : "var(--line)";
        const w = chosen ? 3.5 : 1.5;
        const dash = isSolved && !chosen ? ' stroke-dasharray="5 4"' : "";
        edges += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${stroke}" stroke-width="${w}"${dash}/>`;
        const mx = a.x + (b.x - a.x) * 0.5, my = a.y + (b.y - a.y) * 0.5;
        const dy = b.y < a.y ? -6 : (b.y > a.y ? 13 : -6);
        labels += `<text x="${mx}" y="${my + dy}" text-anchor="middle" font-size="10" font-weight="${chosen ? 700 : 400}" fill="${chosen ? "var(--orange-ink)" : "var(--muted)"}">${k.act}</text>`;
      });
    }
    for (const [id, n] of Object.entries(NODES)) {
      const us = n.p === 0;
      const fill = us ? "var(--orange-soft)" : "var(--blue-soft)", stroke = us ? "var(--orange)" : "var(--blue)", ink = us ? "var(--orange-ink)" : "var(--blue)";
      const v = solved.has(id) ? s.value[id] : null;
      nodes += `<circle cx="${n.x}" cy="${n.y}" r="11" fill="${fill}" stroke="${stroke}" stroke-width="${solved.has(id) ? 3 : 2}"/><text x="${n.x}" y="${n.y + 3.5}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${ink}">${us ? T("美", "US") : T("苏", "SU")}</text>`;
      if (v) nodes += `<text x="${n.x}" y="${n.y - 15}" text-anchor="middle" font-size="9.5" fill="var(--ink)">(${signed(v[0])}, ${signed(v[1])})</text>`;
    }
    TERM.forEach((t, i) => {
      const y = TY(i);
      const on = onPath.has(t.id);
      const col = t.bad ? "var(--red)" : (on ? "var(--orange-ink)" : "var(--ink)");
      terms += `<text x="${TX + 10}" y="${y + 4}" font-size="10.5" font-weight="${on ? 700 : 400}" fill="${col}">${t.label} (${signed(t.us)}, ${signed(t.su[ktype])})</text>`;
    });
    return `<svg viewBox="0 0 640 372" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif" role="img" style="width:100%;height:auto">
      <text x="320" y="14" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${T("危机博弈树（收益：美国, 苏联；赫鲁晓夫 = ", "Crisis tree (payoffs: US, USSR; Khrushchev = ")}${typeName}${T("）", ")")}</text>
      ${edges}${labels}${nodes}${terms}
      <text x="34" y="366" font-size="10" fill="var(--muted)">${T("青色粗线 = 该节点玩家会选的分支；灰色虚线 = 被剪掉的分支；节点上方 = 该子博弈的均衡收益。", "Thick line = branch the mover picks; dashed = pruned; above a node = that subgame's equilibrium payoffs.")}</text>
    </svg>`;
  }

  function paintTab1() {
    const s = solveTree(ktype);
    const acts = NODES.n1.kids.map((k) => k.act);
    const vc = usValues("c"), vg = usValues("g");
    const ev = acts.map((_, i) => (1 - prior) * vc[i] + prior * vg[i]);
    const bestI = ev.indexOf(Math.max(...ev));
    // 临界先验：封锁 vs 空袭
    const dB = vc[1] - vc[2], dG = vg[1] - vg[2]; // (封锁−空袭) 在两类型下
    let thr = null, thrTxt;
    if (dB > 0 && dG < 0) { thr = dB / (dB - dG); thrTxt = T("π > ", "π > ") + thr.toFixed(3) + T(" 时空袭更优", ": strike preferred"); }
    else if (dB < 0 && dG > 0) { thr = dB / (dB - dG); thrTxt = T("π < ", "π < ") + thr.toFixed(3) + T(" 时空袭更优", ": strike preferred"); }
    else if (dB >= 0 && dG >= 0) thrTxt = T("任何 π 下封锁都不差于空袭", "Blockade ≥ strike for every π");
    else thrTxt = T("任何 π 下空袭都不差于封锁", "Strike ≥ blockade for every π");
    // 路径文字
    let cur = "root", path = [];
    while (cur[0] !== "t") { const k = NODES[cur].kids[s.choice[cur]]; path.push(k.act); cur = k.to; }
    const pathTxt = path.join(" → ");
    root.querySelector("#" + P + "st-path").textContent = pathTxt;
    root.querySelector("#" + P + "st-prior").textContent = thr == null ? "–" : thr.toFixed(3);

    const rows = TERM.map((t, i) => `<tr><th style="text-align:left;font-weight:500">${t.label}</th><td><input class="pm-in" data-t="${i}" data-p="us" value="${fmt(t.us)}" aria-label="US payoff"/></td><td><input class="pm-in" data-t="${i}" data-p="su" value="${fmt(t.su[ktype])}" aria-label="USSR payoff"/></td></tr>`).join("");
    pane.innerHTML = `
      <div class="demo-row" style="gap:10px;flex-wrap:wrap;margin-bottom:8px">
        <span class="demo-label" style="margin:0">${T("赫鲁晓夫", "Khrushchev")}${T("：", ": ")}</span>
        <div class="demo-seg" id="${P}ktype"><button class="${ktype === "c" ? "on" : ""}" data-k="c">${T("谨慎型", "Cautious")}</button><button class="${ktype === "g" ? "on" : ""}" data-k="g">${T("赌徒型", "Gambler")}</button></div>
        <span class="demo-label" style="margin:0 0 0 12px">${T("肯尼迪", "Kennedy")}${T("：", ": ")}</span>
        <div class="demo-seg" id="${P}kennedy"><button class="${kennedy === "res" ? "on" : ""}" data-k="res">${T("坚决（接受 = −7）", "Resolute (accept = −7)")}</button><button class="${kennedy === "acc" ? "on" : ""}" data-k="acc">${T("通融（接受 = −5）", "Accommodating (accept = −5)")}</button></div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <div id="${P}svg">${treeSVG()}</div>
          <div class="demo-btns" style="margin-top:8px">
            <button class="demo-btn" id="${P}step">${T("逐步求解（下一节点）", "Solve step by step (next node)")}</button>
            <button class="demo-btn" id="${P}anim">${T("动画求解", "Animate solve")}</button>
            <button class="demo-btn" id="${P}all">${T("一次解完", "Solve all")}</button>
            <button class="demo-btn" id="${P}reset">${T("重置", "Reset")}</button>
          </div>
          <div class="demo-log" id="${P}tlog" style="margin-top:8px"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("终点收益（前 = 美国，后 = 苏联，当前类型；直接改）", "Terminal payoffs (US, then USSR for the current type; edit freely)")}</label>
          <table class="pm" id="${P}pm"><tr><th></th><th><span class="p1">${T("美国", "US")}</span></th><th><span class="p2">${T("苏联", "USSR")}</span></th></tr>${rows}</table>
          <label class="demo-label" style="margin-top:12px">${T("ExComm 的先验：赫鲁晓夫是赌徒的概率 π =", "ExComm's prior that Khrushchev is a gambler, π =")} <b id="${P}prior-v">${prior.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0" max="1" step="0.01" value="${prior}" id="${P}prior"/>
          <div class="stat-row">
            ${acts.map((a, i) => `<div class="stat"><div class="k">E[${a}]</div><div class="v ${i === bestI ? "acc" : ""}">${signed(+ev[i].toFixed(2))}</div></div>`).join("")}
          </div>
          <div class="demo-out" id="${P}thr">${T("对谨慎型：封锁 = ", "vs cautious: blockade = ")}${signed(vc[1])}${T("，空袭 = ", ", strike = ")}${signed(vc[2])}${T("；对赌徒型：封锁 = ", "; vs gambler: blockade = ")}${signed(vg[1])}${T("，空袭 = ", ", strike = ")}${signed(vg[2])}${T("。", ". ")}<b>${thrTxt}</b>${T("。给定 π = ", ". At π = ")}${prior.toFixed(2)}${T("，期望收益最高的是", " the best action is ")}<b>${acts[bestI]}</b>${T("。", ".")}</div>
        </div>
      </div>`;

    const log = pane.querySelector("#" + P + "tlog");
    const writeLog = () => {
      const lines = [];
      for (let i = 0; i < solvedCount; i++) {
        const id = ORDER[i], n = NODES[id], ch = s.choice[id], k = n.kids[ch];
        const who = n.p === 0 ? T("美国", "US") : T("苏联", "USSR");
        const opts = n.kids.map((kk) => `${kk.act} (${signed((kk.to[0] === "t" ? payoff(kk.to, ktype) : s.value[kk.to])[n.p])})`).join(T("、", ", "));
        lines.push(`<div class="${i === solvedCount - 1 ? "ok" : ""}">${who}${T("在此节点比较", " compares ")}${opts}${T(" → 选 ", " → picks ")}<b>${k.act}</b></div>`);
      }
      if (solvedCount === ORDER.length) {
        const rootV = s.value.root;
        lines.push(`<div class="${rootV[1] >= 0 && s.choice.root === 1 ? "warn" : "ok"}">${T("均衡路径：", "Equilibrium path: ")}<b>${pathTxt}</b>${T("；苏联在根节点得 ", "; the USSR gets ")}${signed(rootV[1])}${s.choice.root === 0 ? T("——预见到后面的结局，这个类型的赫鲁晓夫不该部署。他部署了，说明他赌的是另一种肯尼迪（切换肯尼迪类型试试）。", " — foreseeing the ending, this Khrushchev should not deploy. That he did means he was betting on a different Kennedy (try the Kennedy toggle).") : T("——部署划算。", " — deploying pays.")}</div>`);
      } else if (solvedCount === 0) lines.push(`<div>${T("点“逐步求解”：逆向归纳从最深的决策节点开始。", "Click “Solve step by step”: backward induction starts at the deepest decision nodes.")}</div>`);
      log.innerHTML = lines.join("");
    };
    writeLog();

    const refresh = () => { pane.querySelector("#" + P + "svg").innerHTML = treeSVG(); writeLog(); paintTab1Stats(); };
    pane.querySelector("#" + P + "step").addEventListener("click", () => { stopTimer(); if (solvedCount < ORDER.length) solvedCount++; refresh(); });
    pane.querySelector("#" + P + "all").addEventListener("click", () => { stopTimer(); solvedCount = ORDER.length; refresh(); });
    pane.querySelector("#" + P + "reset").addEventListener("click", () => { stopTimer(); solvedCount = 0; refresh(); });
    pane.querySelector("#" + P + "anim").addEventListener("click", () => {
      stopTimer(); solvedCount = 0; refresh();
      timer = setInterval(() => { if (solvedCount >= ORDER.length) { stopTimer(); return; } solvedCount++; refresh(); }, 650);
    });
    pane.querySelectorAll("#" + P + "ktype button").forEach((b) => b.addEventListener("click", () => { stopTimer(); ktype = b.dataset.k; solvedCount = ORDER.length; paint(); }));
    pane.querySelectorAll("#" + P + "kennedy button").forEach((b) => b.addEventListener("click", () => { stopTimer(); kennedy = b.dataset.k; tById.t3.us = kennedy === "res" ? -7 : -5; solvedCount = ORDER.length; paint(); }));
    pane.querySelector("#" + P + "prior").addEventListener("input", (e) => { prior = +e.target.value; paint(); });
    pane.querySelectorAll("#" + P + "pm input").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value); const t = TERM[+inp.dataset.t];
      if (!isFinite(v)) { inp.value = fmt(inp.dataset.p === "us" ? t.us : t.su[ktype]); return; }
      if (inp.dataset.p === "us") t.us = v; else t.su[ktype] = v;
      stopTimer(); solvedCount = ORDER.length; paint();
    }));
  }
  function paintTab1Stats() {
    const s = solveTree(ktype);
    let cur = "root", path = [];
    while (cur[0] !== "t") { const k = NODES[cur].kids[s.choice[cur]]; path.push(k.act); cur = k.to; }
    root.querySelector("#" + P + "st-path").textContent = path.join(" → ");
  }

  // ======================= Tab 2 =======================
  // 对称信念：双方都认为对方的退让成本 c ~ U[0, C]。边际类型 c(t) 满足 c' = (C − c)·r(D − c)/(V + c)。
  function attrition() {
    const dt = 0.02, H = 40, N = Math.round(H / dt);
    const ts = new Array(N + 1), cs = new Array(N + 1), hs = new Array(N + 1);
    let c = 0;
    for (let i = 0; i <= N; i++) {
      const t = i * dt; ts[i] = t; cs[i] = c; hs[i] = r * (D - c) / (V + c);
      c += (Cb - c) * hs[i] * dt; if (c > Cb) c = Cb;
    }
    // T(c)：类型 c 退出的日子
    const Tof = (cc) => { if (cc <= 0) return 0; for (let i = 0; i <= N; i++) if (cs[i] >= cc) return ts[i]; return Infinity; };
    // 事前（不知道类型）：P(灾难) = ∫ r S² e^{−rt}，E[T] = ∫ S² e^{−rt}
    let pdEx = 0, etEx = 0;
    for (let i = 0; i < N; i++) { const S = 1 - cs[i] / Cb; const g = S * S * Math.exp(-r * ts[i]); pdEx += r * g * dt; etEx += g * dt; }
    // 某一类型 c_i 挺到第 t 天再退的期望收益 U(t)：对手风险 h(τ) 来自均衡路径
    const Ucurve = (ci) => {
      const U = new Array(N + 1); let G = 1, acc = 0;
      for (let i = 0; i <= N; i++) { U[i] = acc - G * ci; acc += G * (hs[i] * V - r * D) * dt; G *= Math.exp(-(r + hs[i]) * dt); }
      return (t) => { const i = Math.min(N, Math.max(0, Math.round(t / dt))); return U[i]; };
    };
    return { Tof, pdEx, etEx, Ucurve, dt, N };
  }

  function paintTab2() {
    const A = attrition();
    const cS = Math.max(0, cSU - turkey);
    const tU = A.Tof(cUS), tS = A.Tof(cS);
    const tStar = Math.min(tU, tS);
    const finite = isFinite(tStar);
    const pd = finite ? 1 - Math.exp(-r * tStar) : 1;
    const dur = finite ? (1 - Math.exp(-r * tStar)) / r : 1 / r;
    const yielder = tS <= tU ? T("苏联", "USSR") : T("美国", "US");
    const fU = A.Ucurve(cUS), fS = A.Ucurve(cS);
    const hi = 30;
    const res = lineChart({ fns: [{ f: fU, cls: "line" }, { f: fS, cls: "line2" }], lo: 0, hi, xlabel: T("挺到第 t 天再退让", "hold until day t, then back down"), markerX: finite && tStar <= hi ? tStar : null, markerLabel: finite && tStar <= hi ? T("对峙结束 ≈ 第 ", "standoff ends ≈ day ") + tStar.toFixed(1) + T(" 天", "") : null, uid: P + "att" });
    root.querySelector("#" + P + "st-pd").textContent = pct(pd);

    const sl = (id, lab, min, max, step, val, disp) => `<label class="demo-label">${lab} = <b id="${P}${id}-v">${disp}</b></label><input class="demo-slider" type="range" min="${min}" max="${max}" step="${step}" value="${val}" id="${P}${id}"/>`;
    pane.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          ${sl("r", T("每天失控（意外战争）的概率 r", "Daily probability of losing control, r"), 0.005, 0.10, 0.005, r, pct(r))}
          ${sl("D", T("灾难的代价 D", "Cost of disaster, D"), 50, 200, 5, D, fmt(D))}
          ${sl("V", T("对方先退时的奖赏 V", "Prize when the other side yields first, V"), 2, 20, 1, V, fmt(V))}
          ${sl("Cb", T("信念：对方的退让成本在 0 到 C 之间均匀分布，C", "Belief: the other side's cost of backing down is uniform on [0, C], C"), 10, 40, 1, Cb, fmt(Cb))}
          ${sl("cUS", T("肯尼迪的真实决心（退让成本）", "Kennedy's true resolve (cost of backing down)"), 1, 40, 1, cUS, fmt(cUS))}
          ${sl("cSU", T("赫鲁晓夫的真实决心（退让成本）", "Khrushchev's true resolve (cost of backing down)"), 1, 40, 1, cSU, fmt(cSU))}
          ${sl("turkey", T("面子台阶（土耳其导弹）：降低苏联的退让成本", "Face-saving step (Turkey missiles): lowers the Soviet cost of backing down"), 0, 15, 1, turkey, fmt(turkey))}
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("“再挺到第 t 天再退”的期望收益（给定真实决心）——峰值 = 均衡里该退出的那天", "Expected payoff of “hold until day t, then back down” (given true resolve) — the peak is the equilibrium exit day")}</label>
          ${chartBlock(res, [["var(--orange)", T("美国（肯尼迪）", "US (Kennedy)")], ["var(--blue)", T("苏联（赫鲁晓夫）", "USSR (Khrushchev)")]])}
          <div class="stat-row">
            <div class="stat"><div class="k">${T("对峙持续（若不出事）", "Standoff length (if no accident)")}</div><div class="v acc">${finite ? tStar.toFixed(1) + T(" 天", " days") : "> 40"}</div></div>
            <div class="stat"><div class="k">${T("谁先退", "Who yields first")}</div><div class="v">${yielder}</div></div>
            <div class="stat"><div class="k">${T("这场对峙的灾难概率", "P(disaster), this standoff")}</div><div class="v neg">${pct(pd)}</div></div>
            <div class="stat"><div class="k">${T("事前灾难概率（不知类型）", "P(disaster) ex ante (types unknown)")}</div><div class="v">${pct(A.pdEx)}</div></div>
          </div>
          <div class="demo-out">${T("均衡逻辑：只有对方“可能马上退”才值得再挺一天。边际类型 c(t) 的无差异条件给出对方的退出速率 h = r(D − c)/(V + c)。决心越强挺得越久：肯尼迪退出于第 ", "Equilibrium logic: holding one more day pays only because the other side might quit. The marginal type's indifference pins the other side's quitting rate, h = r(D − c)/(V + c). More resolve, longer hold: Kennedy exits on day ")}<b>${isFinite(tU) ? tU.toFixed(1) : "> 40"}</b>${T("，赫鲁晓夫退出于第 ", ", Khrushchev on day ")}<b>${isFinite(tS) ? tS.toFixed(1) : "> 40"}</b>${T("（台阶后有效成本 ", " (effective cost after the step: ")}${fmt(cS)}${T("）。事前期望对峙时长 ≈ ", "). Ex-ante expected standoff ≈ ")}<b>${A.etEx.toFixed(1)}</b>${T(" 天。注意：拉高 r 会缩短对峙，但事前灾难概率几乎不变——它由退让成本与奖赏决定；拉“土耳其台阶”才同时缩短对峙并降低灾难概率。", " days. Note: raising r shortens the standoff but hardly moves the ex-ante disaster probability — that is set by the cost of yielding and the prize; only the “Turkey step” shortens the standoff and lowers the disaster probability at once.")}</div>
        </div>
      </div>`;
    const bind = (id, fn) => pane.querySelector("#" + P + id).addEventListener("input", (e) => { fn(+e.target.value); paintTab2(); });
    bind("r", (v) => { r = v; }); bind("D", (v) => { D = v; }); bind("V", (v) => { V = v; }); bind("Cb", (v) => { Cb = v; });
    bind("cUS", (v) => { cUS = v; }); bind("cSU", (v) => { cSU = v; }); bind("turkey", (v) => { turkey = v; });
  }

  // ======================= Tab 3 =======================
  function chickenSolve(a, b) {
    // a[r][c] 美国收益，b[r][c] 苏联收益；行 0 = 美国让步，列 0 = 苏联让步
    const brA = [[0, 0], [0, 0]], brB = [[0, 0], [0, 0]];
    for (let c = 0; c < 2; c++) { const mx = Math.max(a[0][c], a[1][c]); for (let rr = 0; rr < 2; rr++) if (a[rr][c] === mx) brA[rr][c] = 1; }
    for (let rr = 0; rr < 2; rr++) { const mx = Math.max(b[rr][0], b[rr][1]); for (let c = 0; c < 2; c++) if (b[rr][c] === mx) brB[rr][c] = 1; }
    const ne = [];
    for (let rr = 0; rr < 2; rr++) for (let c = 0; c < 2; c++) if (brA[rr][c] && brB[rr][c]) ne.push([rr, c]);
    const dp = b[0][0] - b[1][0] - b[0][1] + b[1][1], dq = a[0][0] - a[0][1] - a[1][0] + a[1][1];
    let mixed = null;
    if (dp !== 0 && dq !== 0) { const p = (b[1][1] - b[1][0]) / dp, q = (a[1][1] - a[0][1]) / dq; if (p > 0 && p < 1 && q > 0 && q < 1) mixed = { pHoldUS: 1 - p, qHoldSU: 1 - q }; }
    return { brA, brB, ne, mixed };
  }
  function effMatrix(su, ss) {
    const a = [[cm[0][0] + su, cm[1][0] + su], [cm[2][0], cm[3][0]]]; // 美国让步（行 0）+ s_US
    const b = [[cm[0][1] + ss, cm[1][1]], [cm[2][1] + ss, cm[3][1]]]; // 苏联让步（列 0）+ s_SU
    return { a, b };
  }
  function crashOf(su, ss) { const { a, b } = effMatrix(su, ss); const s = chickenSolve(a, b); return s.mixed ? s.mixed.pHoldUS * s.mixed.qHoldSU : (s.ne.some(([rr, c]) => rr === 1 && c === 1) ? 1 : 0); }

  function paintTab3() {
    const { a, b } = effMatrix(sUS, sSU);
    const s = chickenSolve(a, b);
    const crash = s.mixed ? s.mixed.pHoldUS * s.mixed.qHoldSU : null;
    root.querySelector("#" + P + "st-crash").textContent = crash == null ? (s.ne.length ? T("0（纯策略）", "0 (pure)") : "–") : pct(crash, 2);
    const rows = [T("让步", "Yield"), T("坚持", "Hold")];
    const cell = (rr, c) => {
      const ne = s.ne.some(([x, y]) => x === rr && y === c);
      const cls = [ne ? "hl" : "", s.brA[rr][c] ? "br" : "", s.brB[rr][c] ? "br2" : ""].join(" ");
      const idx = rr * 2 + c;
      const extraA = rr === 0 && sUS ? ` <small style="color:var(--green)">+${fmt(sUS)}</small>` : "";
      const extraB = c === 0 && sSU ? ` <small style="color:var(--green)">+${fmt(sSU)}</small>` : "";
      return `<td class="${cls}"><input class="pm-in" data-i="${idx}" data-p="0" value="${fmt(cm[idx][0])}" aria-label="US"/>${extraA}, <input class="pm-in" data-i="${idx}" data-p="1" value="${fmt(cm[idx][1])}" aria-label="USSR"/>${extraB}</td>`;
    };
    const res = lineChart({ fns: [{ f: (x) => 100 * crashOf(sUS, x), cls: "line3" }], lo: 0, hi: 3, xlabel: T("给苏联“让步”格的私下加分 s", "private bonus s added to the USSR's “yield” cells"), markerX: sSU, markerLabel: T("当前 s", "current s"), forceZero: true, uid: P + "ch" });
    pane.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("胆小鬼矩阵（行 = 美国，列 = 苏联；前一个数是美国的收益）——绿色小字是私下让步加上去的分", "Chicken matrix (rows = US, columns = USSR; first number is the US payoff) — the small green numbers are the private concession")}</label>
          <table class="pm" id="${P}cm">
            <tr><th></th><th><span class="p2">${T("苏联", "USSR")}</span>${T("：", ": ")}${rows[0]}</th><th><span class="p2">${T("苏联", "USSR")}</span>${T("：", ": ")}${rows[1]}</th></tr>
            <tr><th><span class="p1">${T("美国", "US")}</span>${T("：", ": ")}${rows[0]}</th>${cell(0, 0)}${cell(0, 1)}</tr>
            <tr><th><span class="p1">${T("美国", "US")}</span>${T("：", ": ")}${rows[1]}</th>${cell(1, 0)}${cell(1, 1)}</tr>
          </table>
          <div class="pm-legend"><span><i style="background:var(--blue)"></i>${T("美国的最优反应", "US best response")}</span><span><i style="background:var(--red)"></i>${T("苏联的最优反应", "USSR best response")}</span><span><i style="background:var(--orange);border-radius:2px"></i>${T("纯策略纳什均衡", "Pure Nash equilibrium")}</span></div>
          <label class="demo-label" style="margin-top:10px">${T("给苏联的私下让步（土耳其导弹）：苏联“让步”时的收益 +", "Private concession to the USSR (Turkey missiles): USSR payoff when it yields, +")} <b>${fmt(sSU)}</b></label>
          <input class="demo-slider" type="range" min="0" max="3" step="0.25" value="${sSU}" id="${P}sSU"/>
          <label class="demo-label">${T("给美国的让步（可核查的拆除、不入侵承诺被接受）：美国“让步”时的收益 +", "Concession to the US (verifiable dismantling, the no-invasion pledge accepted): US payoff when it yields, +")} <b>${fmt(sUS)}</b></label>
          <input class="demo-slider" type="range" min="0" max="3" step="0.25" value="${sUS}" id="${P}sUS"/>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("混合均衡的相撞概率（%）随苏联的私下加分 s 变化", "Collision probability (%) in the mixed equilibrium as the USSR's private bonus s rises")}</label>
          ${chartBlock(res, [["var(--red)", T("P(双方都坚持)", "P(both hold)")]])}
          <div class="stat-row">
            <div class="stat"><div class="k">${T("美国坚持的概率", "P(US holds)")}</div><div class="v">${s.mixed ? pct(s.mixed.pHoldUS) : "–"}</div></div>
            <div class="stat"><div class="k">${T("苏联坚持的概率", "P(USSR holds)")}</div><div class="v">${s.mixed ? pct(s.mixed.qHoldSU) : "–"}</div></div>
            <div class="stat"><div class="k">${T("相撞概率", "Collision probability")}</div><div class="v neg">${crash == null ? "–" : pct(crash, 2)}</div></div>
            <div class="stat"><div class="k">${T("纯策略均衡数", "Pure equilibria")}</div><div class="v">${s.ne.length}</div></div>
          </div>
          <div class="demo-log">${s.mixed
            ? `<div>${T("无差异条件：苏联“让步”格每加 1 分，美国维持均衡所需的“坚持”概率就下降——这是<b>对方</b>的让步成本在改变<b>你</b>的行为。默认数字下 P(美国坚持) = (2 − s)/13。", "Indifference: every point added to the USSR's “yield” cells lowers the holding probability the US needs — <b>their</b> cost of yielding changes <b>your</b> behaviour. With the default numbers P(US holds) = (2 − s)/13.")}</div><div class="ok">${T("当前相撞概率 ", "Current collision probability ")}<b>${pct(crash, 2)}</b>${T("；没有任何让步时是 ", "; with no concession it is ")}<b>${pct(crashOf(0, 0), 2)}</b>${T("。", ".")}</div>`
            : `<div class="ok">${T("让步已经（弱）占优：胆小鬼博弈消失了，不再需要混合策略，相撞概率为 0。", "Yielding is now (weakly) dominant: the chicken game has dissolved, no mixing is needed, and the collision probability is 0.")}</div>`}
          </div>
        </div>
      </div>`;
    pane.querySelector("#" + P + "sSU").addEventListener("input", (e) => { sSU = +e.target.value; paintTab3(); });
    pane.querySelector("#" + P + "sUS").addEventListener("input", (e) => { sUS = +e.target.value; paintTab3(); });
    pane.querySelectorAll("#" + P + "cm input").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value); const i = +inp.dataset.i, p = +inp.dataset.p;
      if (!isFinite(v)) { inp.value = fmt(cm[i][p]); return; }
      cm[i][p] = v; paintTab3();
    }));
  }

  // ---------- 顶部统计（三页共享） ----------
  function paintStats() {
    paintTab1Stats();
    const vc = usValues("c"), vg = usValues("g");
    const dB = vc[1] - vc[2], dG = vg[1] - vg[2];
    const thr = (dB > 0 && dG < 0) || (dB < 0 && dG > 0) ? dB / (dB - dG) : null;
    root.querySelector("#" + P + "st-prior").textContent = thr == null ? "–" : thr.toFixed(3);
    const A = attrition();
    const tStar = Math.min(A.Tof(cUS), A.Tof(Math.max(0, cSU - turkey)));
    root.querySelector("#" + P + "st-pd").textContent = pct(isFinite(tStar) ? 1 - Math.exp(-r * tStar) : 1);
    const c0 = crashOf(sUS, sSU);
    root.querySelector("#" + P + "st-crash").textContent = pct(c0, 2);
  }

  function paint() {
    paintStats();
    if (tab === 0) paintTab1(); else if (tab === 1) paintTab2(); else paintTab3();
  }
  solvedCount = 0;
  paint();
}
