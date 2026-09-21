// 交互演示：博弈树求解器——四个预设（进入博弈、连锁店、三步蜈蚣、迷你最后通牒），终点收益可编辑，
// “逐步求解”按逆向归纳一次处理一个决策节点（青色粗线 = 会选的分支，灰色虚线 = 被剪掉的分支），
// “一次解完”给出子博弈完美均衡路径；进入博弈还能打开“承诺”开关（砍掉“容忍”分支 + 承诺成本 c），
// 并把标准式的纳什均衡数与子博弈完美均衡数真算出来（进入博弈：2 vs 1）。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 预设博弈树 ----------
  // 决策节点 { id, p: 0|1, kids: [{ act, node }] }；终点 { id, pay: [p0, p1] }
  const mk = {
    entry: () => ({
      name: T("进入博弈", "Entry game"),
      players: [T("进入者", "Entrant"), T("在位者", "Incumbent")],
      short: ["E", "I"],
      tree: { id: "r", p: 0, kids: [
        { act: T("不进入", "Stay out"), node: { id: "t0", pay: [0, 10] } },
        { act: T("进入", "Enter"), node: { id: "n1", p: 1, kids: [
          { act: T("容忍", "Accommodate"), node: { id: "t1", pay: [5, 5] }, acc: true },
          { act: T("开战", "Fight"), node: { id: "t2", pay: [-2, 2] } },
        ] } },
      ] },
    }),
    chain: () => ({
      name: T("连锁店（单个进入者）", "Chain store (one entrant)"),
      players: [T("进入者", "Entrant"), T("连锁店", "Chain store")],
      short: ["E", "C"],
      tree: { id: "r", p: 0, kids: [
        { act: T("不进入", "Stay out"), node: { id: "t0", pay: [1, 5] } },
        { act: T("进入", "Enter"), node: { id: "n1", p: 1, kids: [
          { act: T("合作", "Cooperate"), node: { id: "t1", pay: [2, 2] } },
          { act: T("打压", "Fight"), node: { id: "t2", pay: [0, 0] } },
        ] } },
      ] },
    }),
    centipede: () => ({
      name: T("三步蜈蚣博弈", "3-move centipede"),
      players: [T("甲", "A"), T("乙", "B")],
      short: [T("甲", "A"), T("乙", "B")],
      tree: { id: "r", p: 0, kids: [
        { act: T("拿", "Take"), node: { id: "t0", pay: [2, 0] } },
        { act: T("传", "Pass"), node: { id: "n1", p: 1, kids: [
          { act: T("拿", "Take"), node: { id: "t1", pay: [1, 3] } },
          { act: T("传", "Pass"), node: { id: "n2", p: 0, kids: [
            { act: T("拿", "Take"), node: { id: "t2", pay: [4, 2] } },
            { act: T("传", "Pass"), node: { id: "t3", pay: [3, 5] } },
          ] } },
        ] } },
      ] },
    }),
    ultimatum: () => ({
      name: T("迷你最后通牒", "Mini ultimatum"),
      players: [T("提议者", "Proposer"), T("回应者", "Responder")],
      short: ["P", "R"],
      tree: { id: "r", p: 0, kids: [20, 50, 80].map((o, i) => ({
        act: T("给 " + o, "Offer " + o),
        node: { id: "n" + i, p: 1, kids: [
          { act: T("接受", "Accept"), node: { id: "ta" + i, pay: [100 - o, o] } },
          { act: T("拒绝", "Reject"), node: { id: "tr" + i, pay: [0, 0] } },
        ] },
      })) },
    }),
  };

  let cur = "entry";
  let G = mk[cur]();
  let commit = false;   // 进入博弈的承诺开关
  let cost = 2;         // 承诺成本 c（从在位者所有收益里扣）
  let solved = {};      // nodeId -> { choice: kidIndex, val: [p0, p1] }
  let lastSolved = null;
  let logLines = [];

  const fmt = (x) => {
    const s = Number.isInteger(x) ? String(x) : x.toFixed(2).replace(/\.?0+$/, "");
    return s.replace("-", "−");
  };
  const payStr = (v) => "(" + fmt(v[0]) + ", " + fmt(v[1]) + ")";

  // ---------- 有效树（应用承诺：砍掉 acc 分支、在位者收益减 c） ----------
  function effective() {
    const useCommit = commit && cur === "entry";
    const clone = (n) => {
      if (n.pay) return { id: n.id, pay: [n.pay[0], useCommit ? n.pay[1] - cost : n.pay[1]] };
      return { id: n.id, p: n.p, kids: n.kids.map((k) => ({ act: k.act, off: !!(useCommit && k.acc), node: clone(k.node) })) };
    };
    return clone(G.tree);
  }
  const live = (n) => n.kids.filter((k) => !k.off);

  // 后序列出决策节点（先子后父）= 逆向归纳的处理顺序
  function postOrder(n, out = []) {
    if (n.pay) return out;
    for (const k of live(n)) postOrder(k.node, out);
    out.push(n);
    return out;
  }
  const terminals = (n, out = []) => { if (n.pay) out.push(n); else n.kids.forEach((k) => terminals(k.node, out)); return out; };
  const nodeVal = (n, S) => (n.pay ? n.pay : (S[n.id] ? S[n.id].val : null));

  // 处理一个决策节点：比较各分支给该玩家的值，选最大
  function solveNode(n, S) {
    const ks = live(n);
    const vals = ks.map((k) => nodeVal(k.node, S));
    let best = 0;
    for (let i = 1; i < ks.length; i++) if (vals[i][n.p] > vals[best][n.p]) best = i;
    const tie = ks.some((k, i) => i !== best && vals[i][n.p] === vals[best][n.p]);
    S[n.id] = { choice: best, val: vals[best] };
    return { ks, vals, best, tie };
  }
  function fullSolve(tree) {
    const S = {};
    for (const n of postOrder(tree)) solveNode(n, S);
    return S;
  }
  function spePath(tree, S) {
    const acts = [];
    let n = tree;
    while (!n.pay) { const k = live(n)[S[n.id].choice]; acts.push(k.act); n = k.node; }
    return { acts, pay: n.pay };
  }

  // ---------- 标准式：枚举纯策略，数纳什均衡与子博弈完美均衡 ----------
  function normalForm(tree) {
    const nodes = []; // 先序（根在前，从左到右），策略标签按这个顺序列出
    (function pre(n) { if (n.pay) return; nodes.push(n); live(n).forEach((k) => pre(k.node)); })(tree);
    const byP = [nodes.filter((n) => n.p === 0), nodes.filter((n) => n.p === 1)];
    const strats = byP.map((list) => {
      let out = [[]];
      for (const n of list) { const next = []; for (const s of out) for (let i = 0; i < live(n).length; i++) next.push(s.concat(i)); out = next; }
      return out.map((choices) => { const m = {}; list.forEach((n, i) => { m[n.id] = choices[i]; }); return { m, label: list.map((n, i) => live(n)[choices[i]].act).join(T("/", "/")) }; });
    });
    const play = (n, prof) => { while (!n.pay) n = live(n)[prof[n.p].m[n.id]].node; return n.pay; };
    const ne = [], spe = [];
    for (const s0 of strats[0]) for (const s1 of strats[1]) {
      const prof = [s0, s1];
      const u = play(tree, prof);
      let isNE = true;
      for (let p = 0; p < 2 && isNE; p++) for (const alt of strats[p]) {
        const q = prof.slice(); q[p] = alt;
        if (play(tree, q)[p] > u[p]) { isNE = false; break; }
      }
      if (!isNE) continue;
      ne.push(prof);
      // 子博弈完美：在每个决策节点，按该策略组合在子树里继续走，所选行动必须是最优的
      let isSPE = true;
      for (const n of nodes) {
        const ks = live(n);
        const vals = ks.map((k) => play(k.node, prof)[n.p]);
        if (vals[prof[n.p].m[n.id]] < Math.max(...vals)) { isSPE = false; break; }
      }
      if (isSPE) spe.push(prof);
    }
    return { ne, spe, nStrats: [strats[0].length, strats[1].length] };
  }

  // ---------- 布局与绘制 ----------
  function layout(tree) {
    const leaves = [];
    let maxD = 0;
    const walk = (n, d) => { maxD = Math.max(maxD, d); if (n.pay) { leaves.push(n); return; } n.kids.forEach((k) => walk(k.node, d + 1)); };
    walk(tree, 0);
    const W = 640, L = 50, R = 590, top = 48, lh = 84;
    const pos = {}, parent = {};
    let li = 0;
    const place = (n, d) => {
      if (n.pay) { pos[n.id] = { x: L + ((li++) + 0.5) * ((R - L) / leaves.length), y: top + d * lh }; return pos[n.id].x; }
      const xs = n.kids.map((k) => { parent[k.node.id] = n.id; return place(k.node, d + 1); });
      pos[n.id] = { x: xs.reduce((a, b) => a + b, 0) / xs.length, y: top + d * lh };
      return pos[n.id].x;
    };
    place(tree, 0);
    return { pos, parent, W, H: top + maxD * lh + 34 };
  }

  function drawTree(tree, S) {
    const { pos, parent, W, H } = layout(tree);
    const done = postOrder(tree).every((n) => S[n.id]);
    const onPath = {};
    if (done) { let n = tree; onPath[n.id] = true; while (!n.pay) { n = live(n)[S[n.id].choice].node; onPath[n.id] = true; } }
    const parts = [];
    parts.push('<text x="' + W / 2 + '" y="18" text-anchor="middle" font-size="12" fill="var(--muted)">' + T("收益写作（", "Payoffs are (") + '<tspan fill="var(--orange-ink)" font-weight="700">' + G.players[0] + "</tspan>, " + '<tspan fill="var(--blue)" font-weight="700">' + G.players[1] + "</tspan>" + T("）", ")") + "</text>");
    // 边
    const edges = (n) => {
      if (n.pay) return;
      const a = pos[n.id];
      n.kids.forEach((k, i) => {
        const b = pos[k.node.id];
        const liveIdx = live(n).indexOf(k);
        const s = S[n.id];
        let stroke = "var(--line)", width = 2, dash = "", op = 1, lab = "var(--ink)", bold = "";
        if (k.off) { stroke = "var(--red)"; dash = ' stroke-dasharray="3 5"'; op = 0.55; lab = "var(--red)"; }
        else if (s) {
          if (s.choice === liveIdx) { stroke = "var(--orange)"; width = 4; lab = "var(--orange-ink)"; bold = ' font-weight="700"'; }
          else { dash = ' stroke-dasharray="6 4"'; op = 0.6; lab = "var(--muted)"; }
        }
        parts.push('<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + stroke + '" stroke-width="' + width + '"' + dash + ' opacity="' + op + '" stroke-linecap="round"/>');
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        const anchor = b.x < a.x - 4 ? "end" : b.x > a.x + 4 ? "start" : "middle";
        const dx = anchor === "end" ? -7 : anchor === "start" ? 7 : 0;
        const dy = anchor === "middle" ? -6 : -3;
        const txt = k.off ? "✕ " + k.act + T("（已砍掉）", " (removed)") : k.act;
        parts.push('<text x="' + (mx + dx) + '" y="' + (my + dy) + '" text-anchor="' + anchor + '" font-size="12.5" fill="' + lab + '"' + bold + ">" + txt + "</text>");
        edges(k.node);
      });
    };
    edges(tree);
    // 节点
    const nodes = (n) => {
      const q = pos[n.id];
      if (n.pay) {
        const hl = done && onPath[n.id];
        parts.push('<rect x="' + (q.x - 34) + '" y="' + (q.y - 12) + '" width="68" height="24" rx="6" fill="' + (hl ? "var(--orange-soft)" : "var(--surface-2)") + '" stroke="' + (hl ? "var(--orange)" : "var(--line)") + '" stroke-width="' + (hl ? 2 : 1) + '"/>');
        parts.push('<text x="' + q.x + '" y="' + (q.y + 4) + '" text-anchor="middle" font-size="11.5" fill="' + (hl ? "var(--orange-ink)" : "var(--ink)") + '"' + (hl ? ' font-weight="700"' : "") + ">" + payStr(n.pay) + "</text>");
        return;
      }
      const s = S[n.id];
      const col = n.p === 0 ? "var(--orange)" : "var(--blue)", soft = n.p === 0 ? "var(--orange-soft)" : "var(--blue-soft)", ink = n.p === 0 ? "var(--orange-ink)" : "var(--blue)";
      if (lastSolved === n.id) parts.push('<circle cx="' + q.x + '" cy="' + q.y + '" r="21" fill="none" stroke="var(--orange)" stroke-width="2" opacity="0.5"/>');
      parts.push('<circle cx="' + q.x + '" cy="' + q.y + '" r="14" fill="' + soft + '" stroke="' + col + '" stroke-width="2"/>');
      parts.push('<text x="' + q.x + '" y="' + (q.y + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + ink + '">' + G.short[n.p] + "</text>");
      if (s) { const right = !parent[n.id] || pos[parent[n.id]].x <= q.x; parts.push('<text x="' + (q.x + (right ? 19 : -19)) + '" y="' + (q.y - 11) + '" text-anchor="' + (right ? "start" : "end") + '" font-size="11" font-weight="700" fill="var(--orange-ink)">→ ' + payStr(s.val) + "</text>"); }
      n.kids.forEach((k) => nodes(k.node));
    };
    nodes(tree);
    return '<svg class="tree-svg" viewBox="0 0 ' + W + " " + H + '" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:680px;height:auto;display:block;margin:0 auto" role="img">' + parts.join("") + "</svg>";
  }

  // ---------- DOM ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🌳 博弈树求解器：从最后一步往回剪，看哪些威胁是空的", "🌳 Game-tree solver: prune from the last move backwards and see which threats are empty")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("预设博弈树", "Preset game trees")}</label>
        <div class="demo-btns" id="gt-presets">
          ${Object.keys(mk).map((k) => '<button class="demo-btn ' + (k === cur ? "active" : "") + '" data-preset="' + k + '">' + mk[k]().name + "</button>").join("")}
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label" id="gt-tree-label"></label>
        <div id="gt-tree"></div>
        <div class="demo-btns">
          <button class="demo-btn" id="gt-step">${T("逐步求解 ▸", "Solve step ▸")}</button>
          <button class="demo-btn" id="gt-all">${T("一次解完 ▸▸", "Solve all ▸▸")}</button>
          <button class="demo-btn" id="gt-reset">${T("重置", "Reset")}</button>
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("终点收益（直接改数字；改完会自动重置求解）", "Terminal payoffs (edit freely; solving resets automatically)")}</label>
          <div id="gt-pay"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("逆向归纳日志", "Backward-induction log")}</label>
          <div class="demo-log" id="gt-log"></div>
        </div>
      </div>
      <div class="demo-block" id="gt-commit-block">
        <label class="demo-label">${T("承诺装置（仅进入博弈）：在位者事先砍掉“容忍”这条分支——例如提前投入产能、签下违约赔付合同——并为此付出成本 c", "Commitment device (entry game only): the incumbent removes its own “accommodate” branch in advance — e.g. sinks capacity, signs a penalty contract — at a cost c")}</label>
        <div class="demo-row">
          <div class="demo-seg" id="gt-commit-seg">
            <button data-c="0" class="on">${T("无承诺", "No commitment")}</button>
            <button data-c="1">${T("承诺：砍掉“容忍”", "Commit: burn “accommodate”")}</button>
          </div>
          <span>${T("承诺成本 c =", "Commitment cost c =")} <b id="gt-cost">${fmt(cost)}</b></span>
        </div>
        <input class="demo-slider" type="range" min="0" max="10" step="0.5" value="${cost}" id="gt-cost-in" />
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("子博弈完美均衡结果", "SPE outcome")}</div><div class="v acc" id="gt-spe">–</div></div>
        <div class="stat"><div class="k">${T("标准式的纳什均衡数", "Nash equilibria (normal form)")}</div><div class="v" id="gt-ne-n">–</div></div>
        <div class="stat"><div class="k">${T("子博弈完美均衡数", "Subgame-perfect equilibria")}</div><div class="v" id="gt-spe-n">–</div></div>
        <div class="stat"><div class="k">${T("承诺的效果", "Effect of commitment")}</div><div class="v" id="gt-flip">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "看哪些分支被剪掉：<strong>一个威胁只有在“被剪掉的分支恰好是威胁者自己会选的那条”时才算数</strong>——进入博弈里被剪掉的是“开战”，所以威胁是空的；把“开战”的在位者收益改成 6 试试，威胁立刻可信。再打开承诺开关、拖动成本 c：砍掉“容忍”让进入者转身离开，但在位者只有在 c < 5 时才划算——找出让承诺仍然值得的最大成本。最后切到蜈蚣与最后通牒，看逆向归纳给出多么“不近人情”的答案。",
        "Watch which branches get pruned: <strong>a threat only counts if the pruned branch is the one the threatener would actually choose</strong> — in the entry game the pruned branch is “fight,” so the threat is empty; change the incumbent's fight payoff to 6 and the threat becomes credible at once. Then switch on commitment and drag the cost c: burning “accommodate” turns the entrant away, but it only pays for the incumbent while c < 5 — find the largest cost at which commitment is still worth it. Finally switch to the centipede and the ultimatum to see how unforgiving backward induction's answers are."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);

  function paintPay() {
    const ts = terminals(G.tree);
    const pathTo = (n, target, acc) => {
      if (n === target) return acc;
      if (n.pay) return null;
      for (const k of n.kids) { const r = pathTo(k.node, target, acc.concat(k.act)); if (r) return r; }
      return null;
    };
    $("gt-pay").innerHTML = '<table class="pm"><tr><th>' + T("终点", "Terminal") + '</th><th><span class="p1">' + G.players[0] + '</span></th><th><span class="p2">' + G.players[1] + "</span></th></tr>" +
      ts.map((t) => '<tr><th>' + pathTo(G.tree, t, []).join(" → ") + '</th><td><input class="pm-in" data-t="' + t.id + '" data-p="0" value="' + String(t.pay[0]) + '" aria-label="payoff" /></td><td><input class="pm-in" data-t="' + t.id + '" data-p="1" value="' + String(t.pay[1]) + '" aria-label="payoff" /></td></tr>').join("") + "</table>";
    $("gt-pay").querySelectorAll("input").forEach((inp) => inp.addEventListener("change", () => {
      const t = terminals(G.tree).find((x) => x.id === inp.dataset.t);
      const v = parseFloat(inp.value);
      if (!isFinite(v)) { inp.value = String(t.pay[+inp.dataset.p]); return; }
      t.pay[+inp.dataset.p] = v;
      resetSolve();
      paint();
    }));
  }

  function resetSolve() { solved = {}; lastSolved = null; logLines = []; }

  function stepOnce(tree) {
    const order = postOrder(tree);
    const n = order.find((x) => !solved[x.id]);
    if (!n) return false;
    const r = solveNode(n, solved);
    lastSolved = n.id;
    const who = G.players[n.p];
    const parts = r.ks.map((k, i) => k.act + (/\d$/.test(k.act) && !en ? " " : "") + T("得 ", " gives ") + fmt(r.vals[i][n.p]));
    logLines.push("<div>" + who + T("：", ": ") + parts.join(T("，", ", ")) + " → <b>" + r.ks[r.best].act + "</b>" + (r.tie ? T("（平局，取先列出的那条）", " (tie — taking the first listed)") : "") + (r.ks.length === 1 ? T("（只剩这一条路）", " (the only branch left)") : "") + "</div>");
    return true;
  }

  function paintStats(tree) {
    const S = fullSolve(tree);
    const sp = spePath(tree, S);
    const nf = normalForm(tree);
    $("gt-spe").textContent = sp.acts.join(" → ") + " " + payStr(sp.pay);
    $("gt-ne-n").textContent = String(nf.ne.length);
    $("gt-spe-n").textContent = String(nf.spe.length);
    const flip = $("gt-flip");
    flip.className = "v";
    if (cur !== "entry") { flip.textContent = "–"; return { S, sp, nf }; }
    // 比较有/无承诺时进入者的第一步与在位者的收益
    const base = mk.entry(); base.tree = JSON.parse(JSON.stringify(G.tree));
    const t0 = base.tree; const S0 = fullSolve(t0); const sp0 = spePath(t0, S0);
    const saveC = commit; commit = true; const t1 = effective(); commit = saveC;
    const S1 = fullSolve(t1); const sp1 = spePath(t1, S1);
    const flipped = sp0.acts[0] !== sp1.acts[0];
    const gain = sp1.pay[1] - sp0.pay[1];
    if (!commit) { flip.textContent = T("未开启", "off"); return { S, sp, nf }; }
    if (flipped && gain > 0) { flip.textContent = T("进入者转为“", "Entrant switches to “") + sp1.acts[0] + T("”，在位者 ", "”; incumbent ") + fmt(sp0.pay[1]) + " → " + fmt(sp1.pay[1]); flip.classList.add("pos"); }
    else if (flipped) { flip.textContent = T("进入者转身，但成本太高：在位者 ", "Entrant turns away, but too costly: incumbent ") + fmt(sp0.pay[1]) + " → " + fmt(sp1.pay[1]); flip.classList.add("neg"); }
    else { flip.textContent = T("没有改变进入者的决定", "does not change the entrant's move"); flip.classList.add("neg"); }
    return { S, sp, nf };
  }

  function paint() {
    const tree = effective();
    $("gt-tree-label").textContent = G.name + T("：", ": ") + G.players[0] + T(" 先动，", " moves first, ") + G.players[1] + T(" 后动", " moves second");
    $("gt-tree").innerHTML = drawTree(tree, solved);
    $("gt-commit-block").style.display = cur === "entry" ? "" : "none";
    $("gt-cost").textContent = fmt(cost);
    const st = paintStats(tree);
    const order = postOrder(tree);
    const done = order.every((n) => solved[n.id]);
    $("gt-step").disabled = done;
    $("gt-all").disabled = done;
    const lines = logLines.slice();
    if (!lines.length) lines.push('<div class="warn">' + T("还没开始。点“逐步求解”：从最后一个决策节点开始，每次处理一个节点。", "Nothing solved yet. Click “Solve step”: start at the last decision node, one node at a time.") + "</div>");
    if (done) {
      lines.push('<div class="ok"><b>' + T("子博弈完美均衡路径：", "Subgame-perfect path: ") + st.sp.acts.join(" → ") + " " + payStr(st.sp.pay) + "</b></div>");
      const lab = (prof) => "(" + prof[0].label + ", " + prof[1].label + ")";
      const neList = st.nf.ne.slice(0, 6).map(lab).join(T("；", "; ")) + (st.nf.ne.length > 6 ? T("……", " …") : "");
      lines.push("<div>" + T("标准式：", "Normal form: ") + G.players[0] + " " + st.nf.nStrats[0] + T(" 个策略 × ", " strategies × ") + G.players[1] + " " + st.nf.nStrats[1] + T(" 个策略；纳什均衡 ", " strategies; Nash equilibria ") + st.nf.ne.length + T(" 个：", ": ") + neList + "</div>");
      if (st.nf.ne.length > st.nf.spe.length) lines.push('<div class="bad">' + T("其中 ", "Of these, ") + (st.nf.ne.length - st.nf.spe.length) + T(" 个靠空洞威胁撑着——在没走到的分支上不是最优反应——被子博弈完美剔除；只剩 ", " rest on empty threats — not best responses on unreached branches — and are eliminated by subgame perfection; ") + st.nf.spe.length + T(" 个存活。", st.nf.spe.length === 1 ? " survives." : " survive.") + "</div>");
      else lines.push('<div class="ok">' + T("所有纳什均衡都是子博弈完美的：这棵树里没有空洞威胁可藏身。", "Every Nash equilibrium is subgame perfect: there is nowhere in this tree for an empty threat to hide.") + "</div>");
      if (cur === "entry" || cur === "chain") {
        const inc = tree.kids.find((k) => !k.node.pay);
        if (inc) {
          const ks = live(inc.node);
          const vals = ks.map((k) => k.node.pay[1]);
          const fightIdx = ks.length - 1;
          const cred = ks.length === 1 || vals[fightIdx] > Math.max(...vals.slice(0, fightIdx));
          lines.push("<div" + (cred ? ' class="warn"' : "") + ">" + (cred
            ? T("“", "“") + ks[fightIdx].act + T("”的威胁是可信的：真到了那个节点，它就是", "” is a credible threat: at that node it is the ") + G.players[1] + T("自己的最优选择。", "'s own best move.")
            : T("“", "“") + ks[fightIdx].act + T("”的威胁是空的：真到了那个节点，", "” is an empty threat: at that node the ") + G.players[1] + T("会选收益更高的“", " would rather take “") + ks[solved[inc.node.id].choice].act + T("”。", ".”")) + "</div>");
        }
      }
    }
    $("gt-log").innerHTML = lines.join("");
  }

  // ---------- 事件 ----------
  root.querySelectorAll("[data-preset]").forEach((btn) => btn.addEventListener("click", () => {
    cur = btn.dataset.preset;
    G = mk[cur]();
    root.querySelectorAll("[data-preset]").forEach((b) => b.classList.toggle("active", b === btn));
    resetSolve();
    paintPay();
    paint();
  }));
  $("gt-step").addEventListener("click", () => { stepOnce(effective()); paint(); });
  $("gt-all").addEventListener("click", () => { const t = effective(); while (stepOnce(t)) { /* run to the root */ } paint(); });
  $("gt-reset").addEventListener("click", () => { resetSolve(); paint(); });
  root.querySelectorAll("#gt-commit-seg button").forEach((b) => b.addEventListener("click", () => {
    commit = b.dataset.c === "1";
    root.querySelectorAll("#gt-commit-seg button").forEach((x) => x.classList.toggle("on", x === b));
    resetSolve();
    paint();
  }));
  $("gt-cost-in").addEventListener("input", (e) => { cost = +e.target.value; resetSolve(); paint(); });

  paintPay();
  paint();
}
