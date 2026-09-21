// 交互演示：投票沙盘——编辑 3–5 个选民群体的规模与排序，切换五种投票规则（相对多数 / 博尔达 / 即时决选 /
// 孔多塞 / 批准投票），看赢家怎么变；“寻找操纵”按钮穷举单个群体的所有假报告，找出能改变赢家且对该群体更有利的谎言
// （吉伯德–萨特斯维特）；“IIA 检查”按钮删掉一个落选者，看其余候选的相对名次是否翻转（阿罗的 IIA）。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  const LETTERS = ["A", "B", "C", "D"];
  const presets = {
    cycle: {
      name: T("孔多塞循环", "Condorcet cycle"),
      cands: ["A", "B", "C"],
      groups: [{ size: 35, rank: [0, 1, 2] }, { size: 33, rank: [1, 2, 0] }, { size: 32, rank: [2, 0, 1] }],
    },
    four: {
      name: T("五种规则四个赢家", "Five rules, four winners"),
      cands: ["A", "B", "C", "D"],
      groups: [{ size: 32, rank: [2, 1, 3, 0] }, { size: 21, rank: [0, 2, 1, 3] }, { size: 29, rank: [3, 1, 0, 2] }, { size: 18, rank: [0, 3, 2, 1] }],
    },
    spoiler: {
      name: T("搅局者", "Spoiler"),
      cands: [T("左派 L", "Left L"), T("右派 R", "Right R"), T("绿党 G", "Green G")],
      groups: [{ size: 47, rank: [1, 0, 2] }, { size: 45, rank: [0, 2, 1] }, { size: 8, rank: [2, 0, 1] }],
    },
    peaked: {
      name: T("单峰（州府选址）", "Single-peaked (state capital)"),
      cands: [T("西端", "West"), T("中西", "Center-west"), T("中东", "Center-east"), T("东端", "East")],
      groups: [{ size: 42, rank: [0, 1, 2, 3] }, { size: 26, rank: [1, 2, 3, 0] }, { size: 15, rank: [2, 3, 1, 0] }, { size: 17, rank: [3, 2, 1, 0] }],
    },
    features: {
      name: T("功能排期投票", "Feature vote"),
      cands: ["API", T("移动端", "Mobile"), "SSO", T("深色模式", "Dark mode")],
      groups: [
        { size: 30, rank: [2, 0, 1, 3], name: T("销售", "Sales") },
        { size: 25, rank: [0, 3, 2, 1], name: T("工程", "Engineering") },
        { size: 20, rank: [3, 1, 0, 2], name: T("设计", "Design") },
        { size: 25, rank: [1, 2, 3, 0], name: T("客服", "Support") },
      ],
    },
  };
  const RULES = [
    ["plurality", T("相对多数", "Plurality")],
    ["borda", T("博尔达", "Borda")],
    ["irv", T("即时决选", "Instant-runoff")],
    ["condorcet", T("孔多塞", "Condorcet")],
    ["approval", T("批准投票", "Approval")],
  ];

  let cands = [...presets.cycle.cands];
  let groups = presets.cycle.groups.map((g) => ({ size: g.size, rank: [...g.rank], name: g.name }));
  let rule = "plurality";
  let k = 2;            // 批准投票：每人批准前 k 名
  let shown = null;     // "manip" | "iia" | null：日志里展开哪种检查

  // ---------- 计算引擎 ----------
  const m = () => cands.length;
  const gname = (i) => groups[i].name || T("第 " + (i + 1) + " 组", "Group " + (i + 1));
  const rankStr = (r) => r.map((c) => cands[c]).join(" > ");

  function perms(arr) {
    if (arr.length <= 1) return [arr.slice()];
    const out = [];
    arr.forEach((x, i) => perms(arr.slice(0, i).concat(arr.slice(i + 1))).forEach((p) => out.push([x, ...p])));
    return out;
  }
  function pairwise(gs, n) {
    const P = Array.from({ length: n }, () => Array(n).fill(0));
    for (const g of gs) {
      const pos = []; g.rank.forEach((c, i) => (pos[c] = i));
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && pos[i] < pos[j]) P[i][j] += g.size;
    }
    return P;
  }
  const order = (hi, n) => [...Array(n).keys()].sort((a, b) => hi[b] - hi[a] || a - b);

  function tally(r, gs, n, kk) {
    const all = [...Array(n).keys()];
    const total = gs.reduce((s, g) => s + g.size, 0);
    if (r === "plurality") { const s = Array(n).fill(0); gs.forEach((g) => (s[g.rank[0]] += g.size)); const o = order(s, n); return { scores: s, ranking: o, winner: o[0] }; }
    if (r === "borda") { const s = Array(n).fill(0); gs.forEach((g) => g.rank.forEach((c, i) => (s[c] += g.size * (n - 1 - i)))); const o = order(s, n); return { scores: s, ranking: o, winner: o[0] }; }
    if (r === "approval") { const s = Array(n).fill(0); gs.forEach((g) => g.rank.slice(0, kk).forEach((c) => (s[c] += g.size))); const o = order(s, n); return { scores: s, ranking: o, winner: o[0] }; }
    if (r === "irv") {
      let alive = all.slice(); const rounds = []; const elim = [];
      const first = Array(n).fill(0); gs.forEach((g) => (first[g.rank[0]] += g.size));
      while (alive.length > 1) {
        const s = Array(n).fill(0);
        gs.forEach((g) => { const c = g.rank.find((x) => alive.includes(x)); if (c !== undefined) s[c] += g.size; });
        rounds.push(s.slice());
        const top = alive.slice().sort((a, b) => s[b] - s[a] || a - b)[0];
        if (s[top] * 2 > total) {
          const rest = alive.filter((c) => c !== top).sort((a, b) => s[b] - s[a] || a - b);
          return { scores: first, rounds, ranking: [top, ...rest, ...elim.slice().reverse()], winner: top, eliminated: elim.slice() };
        }
        const loser = alive.slice().sort((a, b) => s[a] - s[b] || b - a)[0];
        elim.push(loser); alive = alive.filter((c) => c !== loser);
      }
      return { scores: first, rounds, ranking: [alive[0], ...elim.slice().reverse()], winner: alive[0], eliminated: elim };
    }
    // 孔多塞：有孔多塞赢家就选它；否则用极小极大（最惨败差最小者）补全
    const P = pairwise(gs, n);
    const wins = all.map((i) => all.filter((j) => j !== i && P[i][j] > P[j][i]).length);
    const worst = all.map((i) => Math.max(...all.filter((j) => j !== i).map((j) => P[j][i] - P[i][j])));
    const o = [...all].sort((a, b) => worst[a] - worst[b] || wins[b] - wins[a] || a - b);
    return { scores: wins, ranking: o, winner: o[0], worst };
  }
  function condorcetWinner(gs, n) {
    const P = pairwise(gs, n); const all = [...Array(n).keys()];
    const cw = all.find((i) => all.every((j) => j === i || P[i][j] > P[j][i]));
    return cw === undefined ? null : cw;
  }
  function hasCycle(gs, n) {
    const P = pairwise(gs, n); const all = [...Array(n).keys()];
    const color = Array(n).fill(0); let cyc = false;
    const dfs = (u) => { color[u] = 1; for (const v of all) { if (v !== u && P[u][v] > P[v][u]) { if (color[v] === 1) cyc = true; else if (color[v] === 0) dfs(v); } } color[u] = 2; };
    all.forEach((u) => { if (color[u] === 0) dfs(u); });
    return cyc;
  }
  // 单群体操纵：穷举该群体的全部假排序，找能把赢家换成它更喜欢的人的报告（取对它最有利的；同样有利时取更小的群体）
  function findManip(r, gs, n, kk) {
    const base = tally(r, gs, n, kk).winner;
    let best = null;
    gs.forEach((g, gi) => {
      if (g.size === 0) return;
      const pos = []; g.rank.forEach((c, i) => (pos[c] = i));
      for (const p of perms(g.rank)) {
        if (p.every((c, i) => c === g.rank[i])) continue;
        const alt = gs.map((h, j) => (j === gi ? { size: h.size, rank: p } : h));
        const w = tally(r, alt, n, kk).winner;
        if (w !== base && pos[w] < pos[base] && (!best || pos[w] < best.gain || (pos[w] === best.gain && g.size < gs[best.gi].size))) best = { gi, report: p, from: base, to: w, gain: pos[w], was: pos[base] };
      }
    });
    return best;
  }
  // IIA 检查：逐个删掉落选者，看其余候选的相对名次是否翻转
  function iiaCheck(r, gs, n, kk) {
    const t = tally(r, gs, n, kk);
    for (const removed of t.ranking.slice().reverse()) {   // 从末位（最“无关”的）开始删
      if (removed === t.winner) continue;
      const remain = [...Array(n).keys()].filter((c) => c !== removed);
      const map = new Map(remain.map((c, i) => [c, i]));
      const alt = gs.map((g) => ({ size: g.size, rank: g.rank.filter((c) => c !== removed).map((c) => map.get(c)) }));
      const t2 = tally(r, alt, remain.length, Math.min(kk, remain.length - 1));
      const r2 = t2.ranking.map((i) => remain[i]);
      const r1 = t.ranking.filter((c) => c !== removed);
      for (let a = 0; a < r1.length; a++) for (let b = a + 1; b < r1.length; b++) {
        if (r2.indexOf(r1[a]) > r2.indexOf(r1[b])) return { removed, x: r1[a], y: r1[b], before: r1, after: r2 };
      }
    }
    return null;
  }

  // ---------- 界面 ----------
  const SEL = "font:inherit;font-size:13px;padding:4px 6px;border:1px solid var(--line);border-radius:6px;background:var(--surface-2);color:var(--ink)";
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🗳️ 投票沙盘：同一份偏好，换一条规则就换一个赢家——然后找出谁能靠撒谎翻盘", "🗳️ The voting sandbox: same preferences, different rule, different winner — then find who can flip it by lying")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("预设偏好", "Preset profiles")}</label>
        <div class="demo-btns">${Object.entries(presets).map(([key, p]) => `<button class="demo-btn ${key === "cycle" ? "active" : ""}" data-preset="${key}">${p.name}</button>`).join("")}</div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("投票规则", "Voting rule")}</label>
        <div class="demo-row">
          <div class="demo-seg" id="vm-rule">${RULES.map(([id, n]) => `<button data-rule="${id}" class="${id === rule ? "on" : ""}">${n}</button>`).join("")}</div>
          <div class="demo-seg" id="vm-nc"><button data-nc="3" class="on">${T("3 个候选", "3 candidates")}</button><button data-nc="4">${T("4 个候选", "4 candidates")}</button></div>
        </div>
        <div id="vm-kbox" style="display:none;margin-top:8px"><label class="demo-label">${T("批准投票：每人批准自己排名前", "Approval: each voter approves their top")} <b id="vm-k">${k}</b> ${T("名", "candidates")}</label><input class="demo-slider" type="range" min="1" max="2" step="1" value="${k}" id="vm-k-in" /></div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("选民群体（拖规模、改排序）", "Voter groups (drag size, edit ranking)")}</label>
          <div id="vm-groups"></div>
          <div class="demo-btns"><button class="demo-btn" id="vm-add">${T("+ 加一个群体", "+ Add group")}</button><button class="demo-btn" id="vm-del">${T("− 删最后一个", "− Remove last")}</button></div>
        </div>
        <div class="demo-block">
          <label class="demo-label" id="vm-tally-label"></label>
          <div id="vm-bars"></div>
          <div class="demo-meta" id="vm-meta"></div>
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("成对多数矩阵（行候选击败列候选的票数；高亮 = 行胜）", "Pairwise matrix (votes for row over column; highlighted = row wins)")}</label>
          <div id="vm-pm"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("检查", "Checks")}</label>
          <div class="demo-btns"><button class="demo-btn" id="vm-manip">${T("🔍 寻找操纵", "🔍 Find a manipulation")}</button><button class="demo-btn" id="vm-iia">${T("✂️ IIA 检查", "✂️ IIA check")}</button></div>
          <div class="demo-log" id="vm-log"></div>
        </div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("赢家", "Winner")}</div><div class="v acc" id="vm-s-win">–</div></div>
        <div class="stat"><div class="k">${T("可被单群体操纵？", "Manipulable by one group?")}</div><div class="v" id="vm-s-manip">–</div></div>
        <div class="stat"><div class="k">${T("孔多塞赢家", "Condorcet winner")}</div><div class="v" id="vm-s-cw">–</div></div>
        <div class="stat"><div class="k">${T("IIA 被违反？", "IIA violated?")}</div><div class="v" id="vm-s-iia">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "先用“五种规则四个赢家”预设，把五种规则挨个点一遍：<strong>同一份偏好，相对多数选 A、博尔达选 C、孔多塞选 D、批准投票选 B</strong>——规则本身就是一种立场。再按“寻找操纵”：在你最喜欢的那条规则下，总有某个群体能靠改报排序把赢家换成自己更喜欢的人（吉伯德–萨特斯维特）。然后切到“单峰”预设选孔多塞规则：中位数赢，而且没有任何群体能靠撒谎翻盘——限制领域是逃生通道。最后按“IIA 检查”看博尔达：删掉一个落选者，其余候选的名次居然会变。",
        "Start with the “Five rules, four winners” preset and click through every rule: <strong>from the same preferences, plurality picks A, Borda picks C, Condorcet picks D and approval picks B</strong> — the rule itself is a stance. Then hit “Find a manipulation”: under whichever rule you like best, some group can change the winner to someone it prefers by misreporting its ranking (Gibbard–Satterthwaite). Switch to the “Single-peaked” preset with the Condorcet rule: the median wins and no group can profit from lying — restricting the domain is the escape hatch. Finally run the “IIA check” on Borda: removing a losing candidate reorders the rest."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);

  function paintGroups() {
    $("vm-groups").innerHTML = groups.map((g, gi) => `
      <div class="demo-block" style="margin:10px 0">
        <label class="demo-label"><b>${gname(gi)}</b> · <span id="vm-size-${gi}">${g.size}</span> ${T("人", "voters")}</label>
        <input class="demo-slider" type="range" min="0" max="60" step="1" value="${g.size}" data-g="${gi}" />
        <div class="demo-row" style="justify-content:flex-start;gap:4px">${g.rank.map((c, pos) => `<select data-g="${gi}" data-pos="${pos}" style="${SEL}" aria-label="rank ${pos + 1}">${cands.map((n, ci) => `<option value="${ci}" ${ci === c ? "selected" : ""}>${n}</option>`).join("")}</select>${pos < g.rank.length - 1 ? "<span>&gt;</span>" : ""}`).join("")}</div>
      </div>`).join("");
    root.querySelectorAll("#vm-groups input[type=range]").forEach((inp) => inp.addEventListener("input", () => {
      const gi = +inp.dataset.g; groups[gi].size = +inp.value; $("vm-size-" + gi).textContent = inp.value; paintResults();
    }));
    root.querySelectorAll("#vm-groups select").forEach((sel) => sel.addEventListener("change", () => {
      const gi = +sel.dataset.g, pos = +sel.dataset.pos, want = +sel.value;
      const r = groups[gi].rank; const other = r.indexOf(want);
      r[other] = r[pos]; r[pos] = want;   // 交换，保持排列
      paintGroups(); paintResults();
    }));
    $("vm-del").disabled = groups.length <= 3;
    $("vm-add").disabled = groups.length >= 5;
  }

  function paintResults() {
    const n = m(), kk = Math.min(k, n - 1);
    const t = tally(rule, groups, n, kk);
    const P = pairwise(groups, n);
    const cw = condorcetWinner(groups, n);
    const cyc = hasCycle(groups, n);
    const mp = findManip(rule, groups, n, kk);
    const ii = iiaCheck(rule, groups, n, kk);
    const total = groups.reduce((s, g) => s + g.size, 0);
    const ruleName = RULES.find(([id]) => id === rule)[1];

    // 计票条
    const unit = { plurality: T("张第一名票", "first-place votes"), borda: T("分", "points"), irv: T("张第一轮票", "first-round votes"), condorcet: T("场成对胜利", "pairwise wins"), approval: T("个批准", "approvals") }[rule];
    $("vm-tally-label").textContent = ruleName + T("：计票（", ": tally (") + unit + T("）", ")");
    const mx = Math.max(1, ...t.scores);
    $("vm-bars").innerHTML = t.ranking.map((c) => `<div class="bar2"><div class="lab">${cands[c]}</div><div class="track"><div class="fill" style="width:${(100 * t.scores[c] / mx).toFixed(1)}%;background:${c === t.winner ? "var(--orange)" : "var(--blue)"}"></div></div><div class="val">${t.scores[c]}${rule === "condorcet" ? " · " + (t.worst[c] > 0 ? T("最惨败 ", "worst loss ") + t.worst[c] : T("全胜", "unbeaten")) : ""}</div></div>`).join("");
    let meta = T("总人数 ", "Total voters ") + total + T("。平局按候选列表顺序裁决。", ". Ties go to the candidate listed first.");
    if (rule === "irv" && t.rounds) meta += " " + T("各轮票数：", "Rounds: ") + t.rounds.map((s, i) => T("第 " + (i + 1) + " 轮 ", "R" + (i + 1) + " ") + s.map((v, c) => v > 0 || i === 0 ? cands[c] + " " + v : null).filter(Boolean).join(", ")).join(T("；", "; ")) + (t.eliminated.length ? T("；淘汰顺序：", "; eliminated: ") + t.eliminated.map((c) => cands[c]).join(" → ") : "") + T("。", ".");
    if (rule === "condorcet") meta += " " + T("有孔多塞赢家就选它；出现循环时用极小极大法（最惨败差最小者胜）补全。", "The Condorcet winner is chosen when one exists; in a cycle the minimax completion (smallest worst defeat) decides.");
    if (rule === "approval") meta += " " + T("每人批准自己排名前 " + kk + " 名。", "Each voter approves their top " + kk + ".");
    $("vm-meta").textContent = meta;

    // 成对矩阵
    $("vm-pm").innerHTML = `<table class="pm"><tr><th></th>${cands.map((c) => `<th>${c}</th>`).join("")}</tr>${cands.map((ri, i) => `<tr><th>${ri}</th>${cands.map((cj, j) => i === j ? `<td style="color:var(--muted)">–</td>` : `<td class="${P[i][j] > P[j][i] ? "hl" : ""}">${P[i][j]}</td>`).join("")}</tr>`).join("")}</table>`;

    // 统计行
    $("vm-s-win").textContent = cands[t.winner];
    const sm = $("vm-s-manip"); sm.className = "v " + (mp ? "neg" : "pos"); sm.textContent = mp ? T("是", "Yes") : T("否", "No");
    const sc = $("vm-s-cw"); sc.className = "v " + (cw === null ? "neg" : "pos"); sc.textContent = cw !== null ? cands[cw] : (cyc ? T("无（循环）", "None (cycle)") : T("无（平局）", "None (ties)"));
    const si = $("vm-s-iia"); si.className = "v " + (ii ? "neg" : "pos"); si.textContent = ii ? T("是", "Yes") : T("否", "No");

    // 日志
    const lines = [];
    lines.push(`<div><b>${ruleName}</b>${T("：赢家 ", ": winner ")}<b>${cands[t.winner]}</b>${T("，完整排序 ", ", full ranking ")}${t.ranking.map((c) => cands[c]).join(" > ")}${cw !== null && cw !== t.winner ? T("——注意孔多塞赢家其实是 ", " — note the Condorcet winner is actually ") + cands[cw] + T("，这条规则没选它。", ", which this rule did not pick.") : ""}</div>`);
    if (cw === null) lines.push(`<div class="warn">${cyc ? T("成对多数出现循环：没有谁能击败所有对手，任何补全规则都得违反 IIA 或别的公理（阿罗）。", "Pairwise majority cycles: nobody beats everyone, so any completion must violate IIA or another axiom (Arrow).") : T("没有严格的孔多塞赢家（存在成对平局）。", "No strict Condorcet winner (there are pairwise ties).")}</div>`);
    if (shown === "manip") {
      if (mp) {
        const g = groups[mp.gi];
        lines.push(`<div class="bad"><b>${T("找到操纵：", "Manipulation found: ")}</b>${gname(mp.gi)}${T("（", " (")}${g.size}${T(" 人）真实排序 ", " voters) truly ranks ")}<b>${rankStr(g.rank)}</b>${T("；改报 ", "; by reporting ")}<b>${rankStr(mp.report)}</b>${T("，赢家从 ", " it changes the winner from ")}<b>${cands[mp.from]}</b>${T("（它的第 " + (mp.was + 1) + " 名）变成 ", " (its #" + (mp.was + 1) + ") to ")}<b>${cands[mp.to]}</b>${T("（它的第 " + (mp.gain + 1) + " 名）——说真话不是占优策略。", " (its #" + (mp.gain + 1) + ") — truth-telling is not a dominant strategy.")}</div>`);
      } else {
        lines.push(`<div class="ok">${T("这个偏好组合下，没有任何单个群体能靠改报排序得到更好的结果。吉伯德–萨特斯维特只保证“存在某个可操纵的局面”，不保证每个局面都能操纵——拖动规模或换个预设再试。", "In this profile no single group can gain by misreporting. Gibbard–Satterthwaite only guarantees that some manipulable profile exists, not that every profile is — drag a size or switch presets and try again.")}</div>`);
      }
    }
    if (shown === "iia") {
      if (ii) {
        lines.push(`<div class="bad"><b>${T("IIA 被违反：", "IIA violated: ")}</b>${T("删掉落选者 ", "remove the losing candidate ")}<b>${cands[ii.removed]}</b>${T("，其余候选的排序从 ", ", and the ranking of the rest changes from ")}<b>${ii.before.map((c) => cands[c]).join(" > ")}</b>${T(" 变成 ", " to ")}<b>${ii.after.map((c) => cands[c]).join(" > ")}</b>${T("——", " — ")}${cands[ii.x]}${T(" 与 ", " versus ")}${cands[ii.y]}${T(" 的相对名次被一个“无关选项”翻转了（搅局者效应）。", " was flipped by an “irrelevant” alternative (the spoiler effect).")}</div>`);
      } else {
        lines.push(`<div class="ok">${T("删掉任何一个落选者，其余候选的相对名次都不变——这个偏好组合下 IIA 成立（规则本身在别的组合下仍可能违反）。", "Removing any losing candidate leaves the ranking of the rest unchanged — IIA holds for this profile (the rule may still violate it on other profiles).")}</div>`);
      }
    }
    $("vm-log").innerHTML = lines.join("");
  }

  function loadPreset(key) {
    const p = presets[key];
    cands = [...p.cands];
    groups = p.groups.map((g) => ({ size: g.size, rank: [...g.rank], name: g.name }));
    k = Math.min(k, cands.length - 1);
    root.querySelectorAll("[data-preset]").forEach((b) => b.classList.toggle("active", b.dataset.preset === key));
    root.querySelectorAll("#vm-nc button").forEach((b) => b.classList.toggle("on", +b.dataset.nc === cands.length));
    syncK(); paintGroups(); paintResults();
  }
  function syncK() {
    const inp = $("vm-k-in"); inp.max = String(cands.length - 1); inp.value = String(k); $("vm-k").textContent = String(k);
    $("vm-kbox").style.display = rule === "approval" ? "" : "none";
  }

  // ---------- 事件 ----------
  root.querySelectorAll("[data-preset]").forEach((b) => b.addEventListener("click", () => loadPreset(b.dataset.preset)));
  root.querySelectorAll("#vm-rule button").forEach((b) => b.addEventListener("click", () => {
    rule = b.dataset.rule;
    root.querySelectorAll("#vm-rule button").forEach((x) => x.classList.toggle("on", x === b));
    syncK(); paintResults();
  }));
  root.querySelectorAll("#vm-nc button").forEach((b) => b.addEventListener("click", () => {
    const nc = +b.dataset.nc;
    if (nc === cands.length) return;
    cands = LETTERS.slice(0, nc);
    groups.forEach((g) => { g.rank = g.rank.filter((c) => c < nc); if (nc === 4) g.rank.push(3); });
    k = Math.min(k, nc - 1);
    root.querySelectorAll("#vm-nc button").forEach((x) => x.classList.toggle("on", x === b));
    root.querySelectorAll("[data-preset]").forEach((x) => x.classList.remove("active"));
    syncK(); paintGroups(); paintResults();
  }));
  $("vm-k-in").addEventListener("input", (e) => { k = +e.target.value; $("vm-k").textContent = String(k); paintResults(); });
  $("vm-add").addEventListener("click", () => {
    if (groups.length >= 5) return;
    groups.push({ size: 10, rank: [...Array(cands.length).keys()].reverse() });
    root.querySelectorAll("[data-preset]").forEach((x) => x.classList.remove("active"));
    paintGroups(); paintResults();
  });
  $("vm-del").addEventListener("click", () => {
    if (groups.length <= 3) return;
    groups.pop();
    root.querySelectorAll("[data-preset]").forEach((x) => x.classList.remove("active"));
    paintGroups(); paintResults();
  });
  $("vm-manip").addEventListener("click", () => { shown = "manip"; paintResults(); });
  $("vm-iia").addEventListener("click", () => { shown = "iia"; paintResults(); });

  syncK(); paintGroups(); paintResults();
}
