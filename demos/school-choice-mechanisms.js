// 交互演示：择校机制实验室——同一组学生志愿与学校优先级，分别跑波士顿机制（立即接受）、
// 学生提议的延迟接受算法、顶级交易循环（TTC）；检查稳定性（正当嫉妒/浪费席位）、帕累托效率
// （搜索学生间的改进再分配）、可操纵性（对选中学生穷举所有可提交名单），以及志愿数上限 k 对
// 延迟接受算法防策略性操作的破坏。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  const S_NAMES = en ? ["Ann", "Ben", "Cai", "Dee", "Eve", "Fay", "Gus", "Hal"] : ["安", "贝", "辰", "丹", "恩", "方", "桂", "何"];
  const C_NAMES = en ? ["Elm", "Oak", "Pine", "Ash"] : ["甲校", "乙校", "丙校", "丁校"];

  // 状态：prefs[i] = 学生 i 的学校序（学校下标）；prios[s] = 学校 s 的优先级序（学生下标）；quotas[s]
  let n = 4, m = 3;
  let prefs, prios, quotas;
  let mech = "boston";
  let cap = 3; // 志愿数上限 k（= m 表示不限）
  let sel = 1; // 选中学生（默认贝/Ben）

  function textbook() {
    n = 4; m = 3;
    prefs = [[1, 0, 2], [0, 1, 2], [0, 1, 2], [1, 2, 0]];
    prios = [[0, 2, 1, 3], [1, 0, 3, 2], [2, 3, 0, 1]];
    quotas = [1, 1, 2];
    cap = m; sel = 1;
  }
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function randomInstance(nn, mm) {
    n = nn; m = mm;
    prefs = Array.from({ length: n }, () => shuffle([...Array(m).keys()]));
    prios = Array.from({ length: m }, () => shuffle([...Array(n).keys()]));
    quotas = Array(m).fill(1);
    for (let k = m; k < n; k++) quotas[Math.floor(Math.random() * m)]++;
    cap = m; sel = 0;
  }
  textbook();

  // ---------- 三种机制（输入：提交名单 lists，输出：asg[i] = 学校下标或 -1） ----------
  const prioRank = (s, i) => prios[s].indexOf(i);

  function boston(lists) {
    const asg = Array(n).fill(-1), left = [...quotas];
    const maxLen = Math.max(0, ...lists.map((l) => l.length));
    for (let r = 0; r < maxLen; r++) {
      const apps = Array.from({ length: m }, () => []);
      for (let i = 0; i < n; i++) if (asg[i] < 0 && lists[i][r] !== undefined) apps[lists[i][r]].push(i);
      for (let s = 0; s < m; s++) {
        apps[s].sort((a, b) => prioRank(s, a) - prioRank(s, b));
        for (const i of apps[s]) if (left[s] > 0) { asg[i] = s; left[s]--; }
      }
    }
    return asg;
  }

  function da(lists) {
    const next = Array(n).fill(0), held = Array.from({ length: m }, () => []);
    const asg = Array(n).fill(-1);
    let free = [...Array(n).keys()];
    while (free.length) {
      const apps = Array.from({ length: m }, () => []);
      const stillFree = [];
      for (const i of free) {
        if (next[i] < lists[i].length) apps[lists[i][next[i]++]].push(i);
        // 名单用尽 → 永久未分配
      }
      for (let s = 0; s < m; s++) {
        if (!apps[s].length) continue;
        const pool = held[s].concat(apps[s]).sort((a, b) => prioRank(s, a) - prioRank(s, b));
        held[s] = pool.slice(0, quotas[s]);
        for (const i of pool.slice(quotas[s])) stillFree.push(i);
      }
      free = stillFree.filter((i) => next[i] < lists[i].length);
    }
    for (let s = 0; s < m; s++) for (const i of held[s]) asg[i] = s;
    return asg;
  }

  function ttc(lists) {
    const asg = Array(n).fill(-1), left = [...quotas];
    let R = new Set([...Array(n).keys()]);
    while (R.size) {
      // 学生指向：名单里第一所还有空位的学校；没有 → 移出（未分配）
      const p = {};
      for (const i of R) { const s = lists[i].find((x) => left[x] > 0); if (s === undefined) R.delete(i); else p[i] = s; }
      if (!R.size) break;
      // 学校指向：优先级最高的剩余学生
      const q = {};
      for (let s = 0; s < m; s++) if (left[s] > 0) q[s] = prios[s].find((i) => R.has(i));
      // 从任意学生出发沿 i → p[i] → q[p[i]] 走，必进入环
      let i = R.values().next().value; const seen = new Map(); let step = 0;
      while (!seen.has(i)) { seen.set(i, step++); i = q[p[i]]; }
      const start = seen.get(i); const cycle = [...seen.entries()].filter(([, k]) => k >= start).map(([x]) => x);
      for (const x of cycle) { asg[x] = p[x]; left[p[x]]--; R.delete(x); }
    }
    return asg;
  }

  const MECHS = { boston, da, ttc };
  const mechName = (k) => ({ boston: T("波士顿（立即接受）", "Boston (immediate acceptance)"), da: T("延迟接受（学生提议）", "Deferred acceptance (student-proposing)"), ttc: T("顶级交易循环 TTC", "Top trading cycles (TTC)") })[k];

  // ---------- 评估 ----------
  const rankOf = (i, s) => (s < 0 ? m + 1 : prefs[i].indexOf(s) + 1); // 真实志愿名次；未分配 = m+1
  const truthfulLists = () => prefs.map((p) => p.slice(0, cap));

  function stability(asg) {
    const viol = [];
    const filled = Array(m).fill(0); for (const s of asg) if (s >= 0) filled[s]++;
    for (let i = 0; i < n; i++) {
      for (const s of prefs[i]) {
        if (asg[i] >= 0 && rankOf(i, s) >= rankOf(i, asg[i])) break;
        if (filled[s] < quotas[s]) { viol.push({ type: "waste", i, s }); continue; }
        for (let j = 0; j < n; j++) if (asg[j] === s && prioRank(s, j) > prioRank(s, i)) viol.push({ type: "envy", i, j, s });
      }
    }
    return viol;
  }

  // 帕累托改进搜索：每个学生只能换到自己弱偏好的学校（或维持），满足配额，至少一人严格更好
  function paretoImprovement(asg) {
    const opts = prefs.map((p, i) => { const r = rankOf(i, asg[i]); const o = p.filter((s) => rankOf(i, s) < r); if (asg[i] >= 0) o.push(asg[i]); else o.push(-1); return o; });
    const cnt = Array(m).fill(0); const cur = Array(n).fill(-1);
    let found = null;
    (function dfs(i, strict) {
      if (found) return;
      if (i === n) { if (strict) found = [...cur]; return; }
      for (const s of opts[i]) {
        if (s >= 0 && cnt[s] >= quotas[s]) continue;
        cur[i] = s; if (s >= 0) cnt[s]++;
        dfs(i + 1, strict || rankOf(i, s) < rankOf(i, asg[i]));
        if (s >= 0) cnt[s]--;
        if (found) return;
      }
    })(0, false);
    return found;
  }

  // 穷举学生 i 的所有可提交名单（长度 1..cap 的有序子集）
  function allLists() {
    const out = [];
    (function rec(cur, used) {
      if (cur.length) out.push([...cur]);
      if (cur.length >= cap) return;
      for (let s = 0; s < m; s++) if (!used.has(s)) { used.add(s); cur.push(s); rec(cur, used); cur.pop(); used.delete(s); }
    })([], new Set());
    return out;
  }
  function manipulation(fn, i) {
    const base = truthfulLists(); const truth = fn(base)[i]; const tr = rankOf(i, truth);
    let best = null;
    for (const L of allLists()) {
      const lists = base.map((l, k) => (k === i ? L : l));
      const got = fn(lists)[i]; const r = rankOf(i, got);
      if (r < tr && (!best || r < best.r)) best = { list: L, got, r };
    }
    return { truth, tr, best };
  }

  function evaluate(fn) {
    const asg = fn(truthfulLists());
    const viol = stability(asg);
    const pareto = paretoImprovement(asg);
    let manip = null;
    for (let i = 0; i < n && !manip; i++) { const r = manipulation(fn, i); if (r.best) manip = { i, ...r }; }
    const avg = asg.reduce((a, s, i) => a + rankOf(i, s), 0) / n;
    return { asg, viol, pareto, manip, avg };
  }

  // ---------- UI ----------
  const sName = (i) => S_NAMES[i], cName = (s) => (s < 0 ? T("未分配", "unassigned") : C_NAMES[s]);
  const selStyle = 'style="font-family:inherit;font-size:12.5px;padding:2px 4px;border:1px solid var(--line);border-radius:6px;background:var(--surface);color:var(--ink)"';

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🏫 择校实验室：同一组志愿，三种算法，谁在说谎时占便宜？", "🏫 School-choice lab: same preferences, three algorithms — who profits from lying?")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("实例", "Instance")}</label>
        <div class="demo-row" style="flex-wrap:wrap;gap:10px;align-items:center">
          <div class="demo-btns"><button class="demo-btn active" id="sc-preset">${T("教科书例子（4 生 3 校）", "Textbook (4 students, 3 schools)")}</button><button class="demo-btn" id="sc-random">${T("随机生成", "Random instance")}</button></div>
          <span class="demo-meta">${T("学生数", "Students")} <b id="sc-nv">${n}</b></span><input class="demo-slider" style="width:110px;margin:0" type="range" min="4" max="8" step="1" value="${n}" id="sc-n" />
          <span class="demo-meta">${T("学校数", "Schools")} <b id="sc-mv">${m}</b></span><input class="demo-slider" style="width:80px;margin:0" type="range" min="3" max="4" step="1" value="${m}" id="sc-m" />
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("学生的真实志愿（可改，自动保持为排列）", "Students' true preferences (editable; kept a permutation)")}</label>
          <div id="sc-prefs"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("学校的优先级与名额（可改）", "School priorities and quotas (editable)")}</label>
          <div id="sc-prios"></div>
        </div>
      </div>
      <div class="demo-block">
        <div class="demo-row" style="flex-wrap:wrap;gap:12px;align-items:center">
          <div class="demo-seg" id="sc-mech"><button data-m="boston" class="on">${T("波士顿", "Boston")}</button><button data-m="da">${T("延迟接受", "Deferred acceptance")}</button><button data-m="ttc">TTC</button></div>
          <span class="demo-meta">${T("志愿数上限 k =", "List cap k =")} <b id="sc-capv">${cap}</b> <span id="sc-capnote"></span></span><input class="demo-slider" style="width:140px;margin:0" type="range" min="1" max="${m}" step="1" value="${cap}" id="sc-cap" />
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("分配结果（真实志愿；高亮 = 分到的学校）", "Assignment (true preferences; highlighted = school received)")}</label>
          <div id="sc-table"></div>
          <div class="stat-row" id="sc-stats"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("诊断", "Diagnostics")}</label>
          <div class="demo-log" id="sc-log"></div>
          <label class="demo-label" style="margin-top:10px">${T("防策略性操作测试：选中学生", "Strategy-proofness test: pick a student")} <select id="sc-sel" ${selStyle}></select></label>
          <div class="demo-log" id="sc-manip"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("三种机制并排（同一实例、同一上限 k）", "Three mechanisms side by side (same instance, same cap k)")}</label>
        <div class="cmp-3" id="sc-cmp"></div>
      </div>
      <p class="demo-tip">${T(
        "教科书例子里，先选波士顿、选中<strong>贝</strong>：他诚实地把甲填第一，没进，第二志愿乙已被占满，掉到丙；改填乙第一就能进乙——<strong>诚实的代价是丢掉第二志愿</strong>。切到延迟接受：贝再怎么改名单都进不了甲，操纵消失。然后把上限 k 拖到 2、选中<strong>辰</strong>：诚实的“甲、乙”让他落空，改填“甲、丙”能进丙——截断名单让延迟接受算法也不再防操纵。最后看 TTC：平均名次最好，但辰对甲有正当嫉妒。",
        "In the textbook instance pick Boston and select <strong>Ben</strong>: he honestly lists Elm first, misses it, finds Oak already full, and lands at Pine; listing Oak first would get him Oak — <strong>honesty costs him his second choice</strong>. Switch to deferred acceptance: no list gets Ben into Elm, and the manipulation vanishes. Now drag the cap k to 2 and select <strong>Cai</strong>: an honest “Elm, Oak” leaves him unassigned while “Elm, Pine” gets him Pine — truncation breaks strategy-proofness. Finally look at TTC: best average rank, but Cai has justified envy at Elm."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);

  function paintEditors() {
    const opt = (names, v) => names.map((nm, k) => `<option value="${k}" ${k === v ? "selected" : ""}>${nm}</option>`).join("");
    $("sc-prefs").innerHTML = `<table class="pm"><tr><th></th>${Array.from({ length: m }, (_, r) => `<th>${r + 1}</th>`).join("")}</tr>${prefs.map((p, i) => `<tr><th>${sName(i)}</th>${p.map((s, r) => `<td><select data-i="${i}" data-r="${r}" ${selStyle}>${opt(C_NAMES.slice(0, m), s)}</select></td>`).join("")}</tr>`).join("")}</table>`;
    $("sc-prios").innerHTML = `<table class="pm"><tr><th></th><th>${T("名额", "Seats")}</th>${Array.from({ length: n }, (_, r) => `<th>${r + 1}</th>`).join("")}</tr>${prios.map((p, s) => `<tr><th>${cName(s)}</th><td><select data-q="${s}" ${selStyle}>${[1, 2, 3, 4].map((q) => `<option value="${q}" ${q === quotas[s] ? "selected" : ""}>${q}</option>`).join("")}</select></td>${p.map((i, r) => `<td><select data-s="${s}" data-r="${r}" ${selStyle}>${opt(S_NAMES.slice(0, n), i)}</select></td>`).join("")}</tr>`).join("")}</table>`;
    root.querySelectorAll("#sc-prefs select").forEach((el) => el.addEventListener("change", () => {
      const i = +el.dataset.i, r = +el.dataset.r, v = +el.value; const r2 = prefs[i].indexOf(v);
      [prefs[i][r], prefs[i][r2]] = [prefs[i][r2], prefs[i][r]]; unpreset(); paintAll();
    }));
    root.querySelectorAll("#sc-prios select[data-s]").forEach((el) => el.addEventListener("change", () => {
      const s = +el.dataset.s, r = +el.dataset.r, v = +el.value; const r2 = prios[s].indexOf(v);
      [prios[s][r], prios[s][r2]] = [prios[s][r2], prios[s][r]]; unpreset(); paintAll();
    }));
    root.querySelectorAll("#sc-prios select[data-q]").forEach((el) => el.addEventListener("change", () => { quotas[+el.dataset.q] = +el.value; unpreset(); paintAll(); }));
    $("sc-sel").innerHTML = S_NAMES.slice(0, n).map((nm, i) => `<option value="${i}" ${i === sel ? "selected" : ""}>${nm}</option>`).join("");
    $("sc-cap").max = m; $("sc-cap").value = cap; $("sc-nv").textContent = n; $("sc-mv").textContent = m; $("sc-n").value = n; $("sc-m").value = m;
  }
  function unpreset() { $("sc-preset").classList.remove("active"); $("sc-random").classList.remove("active"); }

  const ordinal = (r) => (en ? (r + 1) + (r === 0 ? "st" : r === 1 ? "nd" : r === 2 ? "rd" : "th") : "第 " + (r + 1) + " 志愿");
  const yn = (bad) => (bad ? `<span class="pill bad">${T("否", "no")}</span>` : `<span class="pill ok">${T("是", "yes")}</span>`);
  const violText = (v) => v.type === "waste"
    ? `${sName(v.i)} ${T("更想去", "prefers")} ${cName(v.s)}${T("，而那里还有空位（浪费席位）", ", which still has an empty seat (wasteful)")}`
    : `${sName(v.i)} ${T("更想去", "prefers")} ${cName(v.s)}${T("，且在那里的优先级高于被录取的", " and outranks admitted")} ${sName(v.j)}${T("（正当嫉妒）", " (justified envy)")}`;

  function paintResult() {
    const ev = evaluate(MECHS[mech]);
    const rows = prefs.map((p, i) => `<tr><th>${sName(i)}</th>${p.map((s, r) => `<td class="${ev.asg[i] === s ? "hl" : ""} ${r >= cap ? "" : ""}" style="${r >= cap ? "opacity:.4" : ""}">${cName(s)}</td>`).join("")}<td>${ev.asg[i] < 0 ? `<span class="pill bad">${T("未分配", "none")}</span>` : `<b>${rankOf(i, ev.asg[i])}</b>`}</td></tr>`).join("");
    $("sc-table").innerHTML = `<table class="pm"><tr><th></th>${Array.from({ length: m }, (_, r) => `<th>${ordinal(r)}</th>`).join("")}<th>${T("名次", "Rank")}</th></tr>${rows}</table>`;
    $("sc-stats").innerHTML = `
      <div class="stat"><div class="k">${T("稳定？", "Stable?")}</div><div class="v">${yn(ev.viol.length)}</div></div>
      <div class="stat"><div class="k">${T("帕累托有效？", "Pareto-efficient?")}</div><div class="v">${yn(ev.pareto)}</div></div>
      <div class="stat"><div class="k">${T("可操纵？", "Manipulable?")}</div><div class="v">${ev.manip ? `<span class="pill bad">${T("是", "yes")}</span>` : `<span class="pill ok">${T("否", "no")}</span>`}</div></div>
      <div class="stat"><div class="k">${T("平均名次", "Avg rank")}</div><div class="v acc">${ev.avg.toFixed(2)}</div></div>`;
    const lines = [];
    lines.push(`<div><b>${mechName(mech)}</b>${T("：", ": ")}${ev.asg.map((s, i) => `${sName(i)}→${cName(s)}`).join(T("，", ", "))}</div>`);
    if (!ev.viol.length) lines.push(`<div class="ok">${T("稳定：没有正当嫉妒，也没有浪费的席位。", "Stable: no justified envy and no wasted seat.")}</div>`);
    else lines.push(`<div class="bad">${T("不稳定（", "Unstable (")}${ev.viol.length}${T(" 处）：", "): ")}${ev.viol.slice(0, 3).map(violText).join(T("；", "; "))}${ev.viol.length > 3 ? "…" : ""}</div>`);
    if (!ev.pareto) lines.push(`<div class="ok">${T("帕累托有效：找不到让所有学生不更差、至少一人更好的再分配。", "Pareto-efficient: no reassignment makes everyone weakly better and someone strictly better.")}</div>`);
    else {
      const ch = ev.pareto.map((s, i) => (s !== ev.asg[i] ? `${sName(i)}: ${cName(ev.asg[i])}→${cName(s)}` : null)).filter(Boolean);
      const v2 = stability(ev.pareto);
      lines.push(`<div class="warn">${T("不是帕累托有效：", "Not Pareto-efficient: ")}${ch.join(T("，", ", "))}${T(" 让所有人不更差、有人更好。", " leaves nobody worse off and someone better off.")}${v2.length ? T(" 但这个改进会制造正当嫉妒（", " But that improvement creates justified envy (") + violText(v2[0]) + T("）——稳定性挡住了效率。", ") — stability blocks efficiency.") : ""}</div>`);
    }
    if (ev.manip) lines.push(`<div class="bad">${T("可操纵：", "Manipulable: ")}${sName(ev.manip.i)} ${T("提交", "submitting")} “${ev.manip.best.list.map(cName).join(" > ")}” ${T("可从", "moves from")} ${cName(ev.manip.truth)}${ev.manip.truth >= 0 ? T("（第 " + ev.manip.tr + " 志愿）", " (rank " + ev.manip.tr + ")") : ""}${T(" 换到 ", " to ")}${cName(ev.manip.best.got)}${T("（第 ", " (rank ")}${ev.manip.best.r}${T(" 志愿）。", ").")}</div>`);
    else lines.push(`<div class="ok">${T("防策略性操作（此实例、此上限下）：没有任何学生能靠谎报名单改善结果。", "Strategy-proof (for this instance and cap): no student improves by misreporting.")}</div>`);
    $("sc-log").innerHTML = lines.join("");
    // 选中学生的详细测试
    const r = manipulation(MECHS[mech], sel);
    const N = allLists().length;
    const ml = [`<div>${sName(sel)} ${T("照实提交", "truthfully submits")} “${truthfulLists()[sel].map(cName).join(" > ")}” → <b>${cName(r.truth)}</b>${r.truth >= 0 ? T("（第 " + r.tr + " 志愿）", " (rank " + r.tr + ")") : ""}${T("。穷举了 ", ". Searched all ")}${N}${T(" 种可提交名单。", " possible submitted lists.")}</div>`];
    if (r.best) ml.push(`<div class="bad">${T("有利可图的谎报：", "Profitable misreport: ")}“${r.best.list.map(cName).join(" > ")}” → <b>${cName(r.best.got)}</b>${T("（第 ", " (rank ")}${r.best.r}${T(" 志愿）。诚实在这里是被惩罚的。", "). Honesty is punished here.")}</div>`);
    else ml.push(`<div class="ok">${T("没有任何谎报能改善结果——照实填是", "No misreport improves the outcome — telling the truth is a")} ${T("占优策略。", "dominant strategy.")}</div>`);
    $("sc-manip").innerHTML = ml.join("");
    $("sc-capv").textContent = cap; $("sc-capnote").textContent = cap >= m ? T("（不限）", "(no cap)") : T("（名单被截断）", "(lists truncated)");
    // 并排比较
    $("sc-cmp").innerHTML = Object.keys(MECHS).map((k) => { const e = evaluate(MECHS[k]); return `<div class="cmp-cell ${k === mech ? "hl" : ""}"><h5>${mechName(k)}</h5><div class="demo-meta">${T("稳定", "Stable")} ${yn(e.viol.length)} · ${T("帕累托", "Pareto")} ${yn(e.pareto)} · ${T("可操纵", "Manipulable")} ${e.manip ? `<span class="pill bad">${T("是", "yes")}</span>` : `<span class="pill ok">${T("否", "no")}</span>`}<br>${T("平均名次", "Avg rank")} <b>${e.avg.toFixed(2)}</b> · ${T("未分配", "Unassigned")} <b>${e.asg.filter((s) => s < 0).length}</b></div></div>`; }).join("");
  }

  function paintAll() { paintEditors(); paintResult(); }

  $("sc-preset").addEventListener("click", () => { textbook(); $("sc-preset").classList.add("active"); $("sc-random").classList.remove("active"); paintAll(); });
  $("sc-random").addEventListener("click", () => { randomInstance(+$("sc-n").value, +$("sc-m").value); $("sc-random").classList.add("active"); $("sc-preset").classList.remove("active"); paintAll(); });
  $("sc-n").addEventListener("input", (e) => { $("sc-nv").textContent = e.target.value; });
  $("sc-m").addEventListener("input", (e) => { $("sc-mv").textContent = e.target.value; });
  $("sc-mech").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; mech = b.dataset.m; root.querySelectorAll("#sc-mech button").forEach((x) => x.classList.toggle("on", x === b)); paintResult(); });
  $("sc-cap").addEventListener("input", (e) => { cap = +e.target.value; paintResult(); });
  $("sc-sel").addEventListener("change", (e) => { sel = +e.target.value; paintResult(); });
  paintAll();
}
