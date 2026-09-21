// 交互演示：延迟接受（盖尔–沙普利）逐轮动画。可编辑两边偏好、切换谁提议、单步/跑完，
// 完成后自动验证稳定性（扫描所有阻塞对）、对比另一方提议的结果（提议方最优），
// 并提供“截短名单”实验：让一个接受方少报几个人，看撒谎有没有用。支持多对一（B 方每人 2 个席位）。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 状态 ----------
  let n = 3;            // B 方人数（一对一时 A 方也是 n）
  let m2o = false;      // 多对一：B 方每人 2 席，A 方 2n 人
  let proposer = "A";   // 谁提议
  let prefA = [], prefB = []; // prefA[i] = A_i 对 B 的排序（B 的下标数组）；prefB[j] 同理
  let eng = null;       // 当前运行中的引擎

  const nA = () => (m2o ? 2 * n : n);
  const nB = () => n;
  const nameA = (i) => "a" + (i + 1);
  const nameB = (j) => "b" + (j + 1);

  // 默认例子（课文里的 3×3）；其它规模用随机
  function defaultPrefs() {
    if (n === 3 && !m2o) {
      prefA = [[0, 1, 2], [1, 0, 2], [0, 1, 2]];
      prefB = [[1, 0, 2], [0, 1, 2], [0, 1, 2]];
    } else randomize();
  }
  function shuffle(k) { const a = [...Array(k).keys()]; for (let i = k - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function randomize() {
    prefA = [...Array(nA())].map(() => shuffle(nB()));
    prefB = [...Array(nB())].map(() => shuffle(nA()));
  }

  // ---------- 引擎：通用两边延迟接受（提议方/接受方都可有容量） ----------
  // P = 提议方偏好列表数组, R = 接受方偏好列表数组, capP/capR = 容量
  function makeEngine(P, R, capP, capR, pNames, rNames) {
    const np = P.length, nr = R.length;
    const rankR = R.map((lst) => { const m = new Map(); lst.forEach((x, i) => m.set(x, i)); return m; }); // 接受方对提议方的排名（不在名单 = 不可接受）
    const st = { next: Array(np).fill(0), held: [...Array(nr)].map(() => []), round: 0, proposals: 0, rejections: 0, log: [], done: false };
    const heldBy = (p) => st.held.reduce((c, h) => c + (h.includes(p) ? 1 : 0), 0);
    st.step = function () {
      if (st.done) return false;
      const canPropose = [...Array(np).keys()].some((p) => capP - heldBy(p) > 0 && st.next[p] < P[p].length);
      if (!canPropose) { st.done = true; st.log.push({ round: st.round, text: T("没有新的提议——算法停止，所有“暂时保留”转为最终匹配。", "No new proposals — the algorithm stops and every tentative hold becomes final."), cls: "ok" }); return false; }
      st.round++;
      const incoming = [...Array(nr)].map(() => []);
      for (let p = 0; p < np; p++) {
        let slots = capP - heldBy(p);
        while (slots > 0 && st.next[p] < P[p].length) {
          const r = P[p][st.next[p]++];
          incoming[r].push(p); st.proposals++; slots--;
        }
      }
      const parts = [];
      for (let r = 0; r < nr; r++) {
        if (!incoming[r].length) continue;
        const cand = [...st.held[r], ...incoming[r]];
        const ok = cand.filter((p) => rankR[r].has(p)).sort((x, y) => rankR[r].get(x) - rankR[r].get(y));
        const keep = ok.slice(0, capR);
        const rej = cand.filter((p) => !keep.includes(p));
        st.held[r] = keep; st.rejections += rej.length;
        parts.push(`${incoming[r].map(pNames).join(T("、", ", "))} → ${rNames(r)}${T("；", "; ")}${rNames(r)} ${T("保留", "holds")} ${keep.length ? keep.map(pNames).join(T("、", ", ")) : T("（无人）", "(nobody)")}${rej.length ? T("，拒绝 ", ", rejects ") + rej.map(pNames).join(T("、", ", ")) : ""}`);
      }
      st.log.push({ round: st.round, text: parts.join(T("。 ", ". ")), cls: "" });
      return true;
    };
    st.runAll = function () { let g = 0; while (st.step() && g++ < 10000); };
    return st;
  }

  // 按当前设置构造引擎（可带截短）
  function buildEngine(who, truncSpec) {
    let A = prefA.map((l) => [...l]), B = prefB.map((l) => [...l]);
    if (truncSpec) {
      if (truncSpec.side === "A") A[truncSpec.idx] = A[truncSpec.idx].slice(0, truncSpec.k);
      else B[truncSpec.idx] = B[truncSpec.idx].slice(0, truncSpec.k);
    }
    const capB = m2o ? 2 : 1;
    return who === "A"
      ? makeEngine(A, B, 1, capB, nameA, nameB)
      : makeEngine(B, A, capB, 1, nameB, nameA);
  }

  // 从引擎状态得到匹配：matchA[i] = B 下标 或 -1；matchB[j] = A 下标数组
  function matchingOf(st, who) {
    const mA = Array(nA()).fill(-1), mB = [...Array(nB())].map(() => []);
    if (who === "A") st.held.forEach((h, j) => h.forEach((i) => { mA[i] = j; mB[j].push(i); }));
    else st.held.forEach((h, i) => h.forEach((j) => { mA[i] = j; mB[j].push(i); }));
    return { mA, mB };
  }
  const rankIn = (lst, x) => { const r = lst.indexOf(x); return r < 0 ? lst.length + 1 : r + 1; };

  // 用真实偏好扫描阻塞对
  function blockingPairs(m) {
    const out = [];
    const capB = m2o ? 2 : 1;
    for (let i = 0; i < nA(); i++) for (let j = 0; j < nB(); j++) {
      if (m.mA[i] === j) continue;
      const aWants = m.mA[i] < 0 ? true : rankIn(prefA[i], j) < rankIn(prefA[i], m.mA[i]);
      if (!aWants) continue;
      const held = m.mB[j];
      let bWants;
      if (held.length < capB) bWants = true;
      else { const worst = Math.max(...held.map((x) => rankIn(prefB[j], x))); bWants = rankIn(prefB[j], i) < worst; }
      if (bWants) out.push([i, j]);
    }
    return out;
  }
  function avgRanks(m) {
    let sa = 0; for (let i = 0; i < nA(); i++) sa += rankIn(prefA[i], m.mA[i]);
    let sb = 0, cb = 0; for (let j = 0; j < nB(); j++) { if (!m.mB[j].length) { sb += nA() + 1; cb++; } else m.mB[j].forEach((i) => { sb += rankIn(prefB[j], i); cb++; }); }
    return { a: sa / nA(), b: sb / cb };
  }

  // ---------- 页面骨架 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🤝 延迟接受动画：谁提议，谁占便宜", "🤝 Deferred acceptance, step by step: whoever proposes wins")}</div>
      <div class="demo-block">
        <div class="demo-row" style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">
          <span class="demo-label" style="margin:0">${T("每方人数", "Agents per side")}</span>
          <div class="demo-seg" id="da-size">${[3, 4, 5].map((k) => `<button data-n="${k}" class="${k === n ? "on" : ""}">${k}</button>`).join("")}</div>
          <span class="demo-label" style="margin:0">${T("谁提议", "Who proposes")}</span>
          <div class="demo-seg" id="da-who"><button data-w="A" class="on">${T("A 方提议", "Side A proposes")}</button><button data-w="B">${T("B 方提议", "Side B proposes")}</button></div>
          <div class="demo-seg" id="da-m2o"><button data-m="0" class="on">${T("一对一", "One-to-one")}</button><button data-m="1">${T("多对一（B 各 2 席）", "Many-to-one (B has 2 seats)")}</button></div>
          <button class="demo-btn" id="da-rand">${T("随机偏好", "Randomize")}</button>
          <button class="demo-btn" id="da-book">${T("课文例子", "Textbook example")}</button>
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("A 方的偏好（从左到右 = 第 1 志愿到最后；直接改）", "Side A's rankings (left to right = first choice to last; edit freely)")}</label>
          <div id="da-prefA"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("B 方的偏好", "Side B's rankings")}</label>
          <div id="da-prefB"></div>
        </div>
      </div>
      <div class="demo-block">
        <div class="demo-btns">
          <button class="demo-btn" id="da-step">${T("单步：跑一轮", "Step: one round")}</button>
          <button class="demo-btn" id="da-run">${T("跑到底", "Run to end")}</button>
          <button class="demo-btn" id="da-reset">${T("重置", "Reset")}</button>
        </div>
        <label class="demo-label">${T("当前的暂时匹配（青色 = 已被保留；灰色 = 暂时空着）", "Current tentative matching (teal = held; grey = empty for now)")}</label>
        <div id="da-strip"></div>
        <div class="stat-row">
          <div class="stat"><div class="k">${T("轮数", "Rounds")}</div><div class="v" id="da-rounds">0</div></div>
          <div class="stat"><div class="k">${T("提议次数", "Proposals")}</div><div class="v" id="da-props">0</div></div>
          <div class="stat"><div class="k">${T("稳定？", "Stable?")}</div><div class="v" id="da-stable">–</div></div>
          <div class="stat"><div class="k">${T("提议方平均志愿名次", "Proposers' avg rank")}</div><div class="v acc" id="da-rp">–</div></div>
          <div class="stat"><div class="k">${T("接受方平均志愿名次", "Receivers' avg rank")}</div><div class="v" id="da-rr">–</div></div>
        </div>
        <label class="demo-label">${T("轮次日志", "Round log")}</label>
        <div class="demo-log" id="da-log"></div>
      </div>
      <div class="demo-block" id="da-after" style="display:none">
        <label class="demo-label">${T("完成后：稳定性检查与“换一边提议”的对比", "After completion: stability check and the other-side comparison")}</label>
        <div class="demo-log" id="da-check"></div>
        <div class="cmp" id="da-cmp"></div>
        <label class="demo-label" style="margin-top:14px">${T("截短实验：让一个接受方少报几个人，看撒谎有没有用", "Truncation experiment: let one receiver drop names from its list and see whether lying pays")}</label>
        <div class="demo-row" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
          <select id="da-tr-who"></select>
          <span>${T("只申报前", "reports only its top")}</span>
          <select id="da-tr-k"></select>
          <span>${T("位", "names")}</span>
          <button class="demo-btn" id="da-tr-go">${T("重跑并比较", "Re-run and compare")}</button>
        </div>
        <div class="demo-log" id="da-tr-out"></div>
      </div>
      <p class="demo-tip">${T(
        "先用课文例子、A 方提议跑到底，再切到 B 方提议：<strong>同一组偏好，两个不同的稳定匹配</strong>，A 方在前者里平均名次更好、B 方在后者里更好——每一边都偏爱自己提议的那一个。然后做截短实验：让 b1 只申报 1 位，看它能否从第二志愿换到第一志愿；再随机几组偏好试试——你会发现撒谎有时得手、有时落空，而提议方怎么撒谎都不会更好。",
        "Run the textbook example to the end with side A proposing, then switch to side B: <strong>same preferences, two different stable matchings</strong> — side A's average rank is better in the first, side B's in the second, and each side prefers the one where it proposes. Then run the truncation experiment: let b1 report only 1 name and see whether it climbs from its second choice to its first. Randomize a few times — lying sometimes pays and sometimes leaves the liar empty-handed, while a proposer can never gain by lying."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector(id);

  // ---------- 偏好编辑器 ----------
  function paintPrefs() {
    const build = (prefs, names, otherNames, side) => prefs.map((lst, i) => `<div style="display:flex;align-items:center;gap:4px;margin:3px 0;flex-wrap:wrap"><b style="width:28px;font-size:12.5px">${names(i)}</b>${lst.map((x, pos) => `<select data-side="${side}" data-i="${i}" data-pos="${pos}" style="font-size:12px;padding:2px 3px;border:1px solid var(--line);border-radius:6px;background:var(--surface-2);color:var(--ink)">${lst.map((y) => `<option value="${y}" ${y === x ? "selected" : ""}>${otherNames(y)}</option>`).join("")}</select>`).join("")}</div>`).join("");
    $("#da-prefA").innerHTML = build(prefA, nameA, nameB, "A");
    $("#da-prefB").innerHTML = build(prefB, nameB, nameA, "B");
    root.querySelectorAll("#da-prefA select, #da-prefB select").forEach((sel) => sel.addEventListener("change", () => {
      const lst = (sel.dataset.side === "A" ? prefA : prefB)[+sel.dataset.i];
      const pos = +sel.dataset.pos, val = +sel.value, old = lst[pos], j = lst.indexOf(val);
      lst[pos] = val; lst[j] = old; // 交换，保持排列
      reset();
    }));
  }

  // ---------- 渲染 ----------
  function paintStrip(st) {
    const who = proposer;
    const m = matchingOf(st, who);
    const cells = [];
    if (who === "A") {
      for (let i = 0; i < nA(); i++) cells.push(m.mA[i] >= 0 ? [nameA(i) + "–" + nameB(m.mA[i]), true] : [nameA(i) + " · " + T("空", "free"), false]);
    } else {
      for (let j = 0; j < nB(); j++) cells.push(m.mB[j].length ? [nameB(j) + "–" + m.mB[j].map(nameA).join("+"), true] : [nameB(j) + " · " + T("空", "free"), false]);
    }
    $("#da-strip").innerHTML = `<div class="strip">${cells.map(([t, on]) => `<span class="strip-cell ${on ? "on" : ""}" style="width:auto;height:auto;padding:3px 9px;font-size:12px;font-weight:600;${on ? "color:white" : "color:var(--muted)"}">${t}</span>`).join("")}</div>`;
    $("#da-rounds").textContent = st.round;
    $("#da-props").textContent = st.proposals;
    const r = avgRanks(m);
    const rp = who === "A" ? r.a : r.b, rr = who === "A" ? r.b : r.a;
    $("#da-rp").textContent = st.round ? rp.toFixed(2) : "–";
    $("#da-rr").textContent = st.round ? rr.toFixed(2) : "–";
    const stEl = $("#da-stable"); stEl.className = "v";
    if (st.done) { const bp = blockingPairs(m); stEl.textContent = bp.length ? T("否", "No") : T("是", "Yes"); stEl.classList.add(bp.length ? "neg" : "pos"); }
    else stEl.textContent = T("未完成", "running");
  }
  function paintLog(st) {
    $("#da-log").innerHTML = st.log.length ? st.log.map((l) => `<div class="${l.cls}"><b>${l.cls === "ok" ? T("结束", "End") : T("第 " + l.round + " 轮", "Round " + l.round)}</b>${T("：", ": ")}${l.text}</div>`).join("") : `<div>${T("点“单步”开始：提议方各自向第 1 志愿提议。", "Press “Step” to begin: each proposer approaches its first choice.")}</div>`;
  }

  function matchList(m, hlA, hlB) {
    // 每个人：搭档 + 名次；hl = 比另一个匹配更好的人（加粗高亮）
    const rowsA = [...Array(nA())].map((_, i) => { const j = m.mA[i]; const rk = rankIn(prefA[i], j); return `<span style="${hlA.has(i) ? "color:var(--green);font-weight:700" : ""}">${nameA(i)}→${j >= 0 ? nameB(j) : "∅"} (#${j >= 0 ? rk : "–"})</span>`; });
    const rowsB = [...Array(nB())].map((_, j) => { const h = m.mB[j]; return `<span style="${hlB.has(j) ? "color:var(--green);font-weight:700" : ""}">${nameB(j)}→${h.length ? h.map((i) => nameA(i) + " (#" + rankIn(prefB[j], i) + ")").join("+") : "∅"}</span>`; });
    return `<div style="font-size:12.5px;line-height:1.7"><div><b>A</b>${T("：", ": ")}${rowsA.join(T("；", "; "))}</div><div><b>B</b>${T("：", ": ")}${rowsB.join(T("；", "; "))}</div></div>`;
  }
  const better = (m1, m2) => {
    // 在 m1 里比 m2 更好的 A 与 B 集合
    const hA = new Set(), hB = new Set();
    for (let i = 0; i < nA(); i++) if (rankIn(prefA[i], m1.mA[i]) < rankIn(prefA[i], m2.mA[i])) hA.add(i);
    for (let j = 0; j < nB(); j++) {
      const s1 = m1.mB[j].map((i) => rankIn(prefB[j], i)).sort((x, y) => x - y), s2 = m2.mB[j].map((i) => rankIn(prefB[j], i)).sort((x, y) => x - y);
      const v = (s) => s.length ? s.reduce((a, b) => a + b, 0) / s.length : nA() + 1;
      if (v(s1) < v(s2)) hB.add(j);
    }
    return { hA, hB };
  };

  function paintAfter(st) {
    const box = $("#da-after");
    if (!st.done) { box.style.display = "none"; return; }
    box.style.display = "";
    const m = matchingOf(st, proposer);
    const bp = blockingPairs(m);
    const lines = [];
    const pairs = nA() * nB() - nA();
    if (!bp.length) lines.push(`<div class="ok">${T("扫描了全部 " + pairs + " 个“非现任”组合：没有阻塞对——结果是稳定匹配。", "Scanned all " + pairs + " non-matched pairs: no blocking pair — the matching is stable.")}</div>`);
    else lines.push(`<div class="bad">${T("发现阻塞对：", "Blocking pairs found: ")}${bp.map(([i, j]) => "(" + nameA(i) + ", " + nameB(j) + ")").join(T("；", "; "))}${T("（只有在有人截短名单时才会出现——对谎言稳定、对真实偏好不稳定）", " (this only happens when someone truncated a list — stable for the lie, unstable for the truth)")}</div>`);
    // 另一边提议
    const other = proposer === "A" ? "B" : "A";
    const st2 = buildEngine(other, null); st2.runAll();
    const m2 = matchingOf(st2, other);
    const same = m.mA.every((j, i) => j === m2.mA[i]);
    const r1 = avgRanks(m), r2 = avgRanks(m2);
    const b12 = better(m, m2), b21 = better(m2, m);
    if (same) lines.push(`<div>${T("换成 " + other + " 方提议，结果完全一样——这组偏好只有一个稳定匹配（或两端重合）。随机几组试试，多数时候两端不同。", "With side " + other + " proposing the result is identical — these preferences have a unique stable matching (or the two ends coincide). Randomize a few times; usually they differ.")}</div>`);
    else lines.push(`<div class="warn">${T("换成 " + other + " 方提议得到另一个稳定匹配。" + (b12.hA.size + b12.hB.size) + " 人在当前结果里更好，" + (b21.hA.size + b21.hB.size) + " 人在另一个里更好——每一边都偏爱自己提议的那个（提议方最优 / 接受方最差）。", "Side " + other + " proposing yields a different stable matching. " + (b12.hA.size + b12.hB.size) + " agents do better in the current one, " + (b21.hA.size + b21.hB.size) + " in the other — each side prefers the matching where it proposes (proposer-optimal / receiver-pessimal).")}</div>`);
    $("#da-check").innerHTML = lines.join("");
    $("#da-cmp").innerHTML = `
      <div class="cmp-cell hl"><h5>${T(proposer + " 方提议（当前）· A 平均 #", "Side " + proposer + " proposes (current) · A avg #")}${r1.a.toFixed(2)} · B ${T("平均", "avg")} #${r1.b.toFixed(2)}</h5>${matchList(m, b12.hA, b12.hB)}</div>
      <div class="cmp-cell cold"><h5>${T(other + " 方提议 · A 平均 #", "Side " + other + " proposes · A avg #")}${r2.a.toFixed(2)} · B ${T("平均", "avg")} #${r2.b.toFixed(2)}</h5>${matchList(m2, b21.hA, b21.hB)}</div>`;
    // 截短实验选项
    const recv = proposer === "A" ? "B" : "A";
    const cnt = recv === "A" ? nA() : nB();
    const nm = recv === "A" ? nameA : nameB;
    const len = recv === "A" ? nB() : nA();
    $("#da-tr-who").innerHTML = [...Array(cnt)].map((_, i) => `<option value="${i}">${nm(i)}</option>`).join("");
    $("#da-tr-k").innerHTML = [...Array(len - 1)].map((_, k) => `<option value="${k + 1}">${k + 1}</option>`).join("");
    $("#da-tr-out").innerHTML = "";
  }

  function runTruncation() {
    const recv = proposer === "A" ? "B" : "A";
    const idx = +$("#da-tr-who").value, k = +$("#da-tr-k").value;
    const st0 = buildEngine(proposer, null); st0.runAll();
    const st1 = buildEngine(proposer, { side: recv, idx, k }); st1.runAll();
    const m0 = matchingOf(st0, proposer), m1 = matchingOf(st1, proposer);
    const nm = recv === "A" ? nameA : nameB;
    const list = recv === "A" ? prefA[idx] : prefB[idx];
    const partners = (m) => recv === "A" ? (m.mA[idx] >= 0 ? [m.mA[idx]] : []) : m.mB[idx];
    const oth = recv === "A" ? nameB : nameA;
    const desc = (ps) => ps.length ? ps.map((x) => oth(x) + " (#" + rankIn(list, x) + ")").join("+") : T("落空 ∅", "unmatched ∅");
    const score = (ps) => ps.length ? ps.reduce((a, x) => a + rankIn(list, x), 0) / ps.length : list.length + 1;
    const p0 = partners(m0), p1 = partners(m1), s0 = score(p0), s1 = score(p1);
    const bp = blockingPairs(m1);
    let verdict, cls;
    if (s1 < s0) { verdict = T("撒谎得手：截短名单把更喜欢的人“挤”了过来。", "The lie paid off: truncation pushed a preferred partner over."); cls = "warn"; }
    else if (s1 > s0) { verdict = T("撒谎失败：拒掉的人没把想要的人挤过来，自己反而更差。", "The lie backfired: the rejected proposers did not push the preferred one over, and the truncator ended up worse."); cls = "bad"; }
    else { verdict = T("没有变化：这次截短既没帮上忙也没伤到自己。", "No change: this truncation neither helped nor hurt."); cls = ""; }
    $("#da-tr-out").innerHTML = `
      <div><b>${nm(idx)}</b> ${T("真实名单", "true list")}${T("：", ": ")}${list.map(oth).join(" > ")}${T("；申报名单：", "; reported list: ")}${list.slice(0, k).map(oth).join(" > ")}</div>
      <div>${T("说真话得到", "Truthful outcome")}${T("：", ": ")}<b>${desc(p0)}</b>${T("；截短后得到：", "; after truncation: ")}<b>${desc(p1)}</b></div>
      <div class="${cls}">${verdict}</div>
      <div>${bp.length ? T("注意：新结果对真实偏好而言不稳定（阻塞对 " + bp.map(([i, j]) => "(" + nameA(i) + ", " + nameB(j) + ")").join("、") + "）——它只对谎言稳定。", "Note: the new outcome is unstable with respect to the true preferences (blocking pair " + bp.map(([i, j]) => "(" + nameA(i) + ", " + nameB(j) + ")").join(", ") + ") — it is stable only for the lie.") : T("新结果对真实偏好仍然稳定：操纵只能在稳定匹配的格里挪动，挪不出去。", "The new outcome is still stable for the true preferences: manipulation can only move within the lattice of stable matchings.")}</div>`;
  }

  // ---------- 控制 ----------
  function reset() {
    eng = buildEngine(proposer, null);
    paintStrip(eng); paintLog(eng); paintAfter(eng);
  }
  function fullReset() { paintPrefs(); reset(); }

  $("#da-size").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; n = +b.dataset.n; root.querySelectorAll("#da-size button").forEach((x) => x.classList.toggle("on", x === b)); defaultPrefs(); fullReset(); });
  $("#da-who").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; proposer = b.dataset.w; root.querySelectorAll("#da-who button").forEach((x) => x.classList.toggle("on", x === b)); reset(); });
  $("#da-m2o").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; m2o = b.dataset.m === "1"; root.querySelectorAll("#da-m2o button").forEach((x) => x.classList.toggle("on", x === b)); defaultPrefs(); fullReset(); });
  $("#da-rand").addEventListener("click", () => { randomize(); fullReset(); });
  $("#da-book").addEventListener("click", () => { n = 3; m2o = false; root.querySelectorAll("#da-size button").forEach((x) => x.classList.toggle("on", x.dataset.n === "3")); root.querySelectorAll("#da-m2o button").forEach((x) => x.classList.toggle("on", x.dataset.m === "0")); defaultPrefs(); fullReset(); });
  $("#da-step").addEventListener("click", () => { eng.step(); paintStrip(eng); paintLog(eng); paintAfter(eng); });
  $("#da-run").addEventListener("click", () => { eng.runAll(); paintStrip(eng); paintLog(eng); paintAfter(eng); });
  $("#da-reset").addEventListener("click", reset);
  $("#da-tr-go").addEventListener("click", runTruncation);

  defaultPrefs();
  fullReset();
}
