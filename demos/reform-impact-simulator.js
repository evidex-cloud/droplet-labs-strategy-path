// 交互演示：改革影响模拟器——“先模拟，再上线”。
// 生成一座合成城市（N 名学生、M 所学校，偏好 = 共同质量 + 个人口味 − 距离；学校有容量与兄弟姐妹/步行区优先级 + 抽签），
// 在同一组真实偏好上跑三种机制：波士顿式即时接受（老练家庭会算计）、学生提议的延迟接受（可设志愿数上限）、顶级交易循环（TTC），
// 报告未分配人数、前三志愿命中率、老练 vs 天真家庭的差距（公平指标）、稳定性违规数；
// 另有 单一/多重抽签、步行区保留席位处理顺序、以及“沟通：请照实填志愿”三个开关。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 参数 ----------
  const P = {
    N: 200, M: 8, soph: 0.4, cap: 8, seed: 7,
    mech: "da",          // boston | da | ttc
    tie: "single",       // single | multiple
    walk: "none",        // none | walkFirst | openFirst
    comm: false,
  };

  // ---------- 随机数 ----------
  function rng(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const gauss = (r) => { const u = 1 - r(), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

  // ---------- 合成城市 ----------
  function makeCity() {
    const r = rng(P.seed * 1000003 + P.N * 131 + P.M * 17);
    const M = P.M, N = P.N;
    const schools = [];
    for (let s = 0; s < M; s++) schools.push({ x: r(), y: r(), q: gauss(r) });
    // 容量：总量约 1.05N；质量越高，席位越少（热门校拥挤）
    const w = schools.map((s) => Math.exp(-0.45 * s.q) * (0.7 + 0.6 * r()));
    const wsum = w.reduce((a, b) => a + b, 0);
    let total = 0;
    schools.forEach((s, i) => { s.cap = Math.max(3, Math.round((1.05 * N * w[i]) / wsum)); total += s.cap; });
    const students = [];
    for (let i = 0; i < N; i++) {
      const x = r(), y = r();
      let zone = 0, best = 1e9;
      schools.forEach((s, k) => { const d = Math.hypot(s.x - x, s.y - y); if (d < best) { best = d; zone = k; } });
      const sibling = r() < 0.1 ? Math.floor(r() * M) : -1;
      const u = schools.map((s) => s.q + 0.9 * gauss(r) - 1.6 * Math.hypot(s.x - x, s.y - y));
      const pref = u.map((v, k) => k).sort((a, b) => u[b] - u[a]);
      const lotM = schools.map(() => r());
      students.push({ i, x, y, zone, sibling, pref, u, lot: r(), lotM, soph: false });
    }
    // 老练家庭：按份额指定；按抽签号分层交错抽取，让两类家庭的运气分布一样（减少纯抽签噪音）
    const order = students.map((s) => s.i).sort((a, b) => students[a].lot - students[b].lot);
    let acc = 0.5;
    order.forEach((i) => { acc += P.soph; if (acc >= 1) { acc -= 1; students[i].soph = true; } });
    return { schools, students, total };
  }

  // 优先级：兄弟姐妹 > 步行区 > 其他；同级按抽签号（越小越优）
  const tier = (st, s) => (st.sibling === s ? 2 : st.zone === s ? 1 : 0);
  const lotOf = (st, s) => (P.tie === "single" ? st.lot : st.lotM[s]);
  const better = (a, b, s) => { const ta = tier(a, s), tb = tier(b, s); return ta !== tb ? ta > tb : lotOf(a, s) < lotOf(b, s); };
  const cmpAt = (s) => (a, b) => (better(a, b, s) ? -1 : 1);

  // ---------- 报告的志愿（真实 vs 策略性） ----------
  function demandEstimates(city) {
    // 每所学校：多少人把它当真实第一志愿；其中多少有优先级
    const { schools, students } = city;
    const top = schools.map(() => 0), topPri = schools.map(() => 0), pri = schools.map(() => 0);
    students.forEach((st) => { const s = st.pref[0]; top[s]++; if (tier(st, s) > 0) topPri[s]++; schools.forEach((sc, k) => { if (tier(st, k) > 0) pri[k]++; }); });
    return schools.map((sc, s) => {
      const openSeats = Math.max(0, sc.cap - topPri[s]);
      const others = Math.max(0, top[s] - topPri[s]);
      return { pOpen: others === 0 ? 1 : Math.min(1, openSeats / others), pPri: topPri[s] <= sc.cap ? 1 : sc.cap / topPri[s], safe: top[s] <= 0.5 * sc.cap, priSafe: pri[s] <= sc.cap };
    });
  }

  function reports(city, mech, cap) {
    const est = demandEstimates(city);
    const M = P.M;
    return city.students.map((st) => {
      const truth = st.pref.slice();
      if (!st.soph) {
        // 天真家庭：没人解释规则时，照搬邻居的民间攻略——“第一志愿填一所你肯定能进的（步行区学校）”；
        // 打开“沟通”开关后，改为照实填满
        if (P.comm) return truth.slice(0, cap);
        return [st.zone, ...truth.filter((s) => s !== st.zone)].slice(0, cap);
      }
      const isSafe = (s) => est[s].safe || (tier(st, s) > 0 && est[s].priSafe);
      if (mech === "boston") {
        // 老练家庭（西区家长会的攻略）：第一志愿填“有把握进”的最高真实志愿，第二志愿填保底校，其余照真实顺序
        let first = truth[0];
        for (const s of truth) { const p = tier(st, s) > 0 ? est[s].pPri : est[s].pOpen; if (p >= 0.5) { first = s; break; } }
        const rest = truth.filter((s) => s !== first);
        const second = rest.find(isSafe);
        const list = second === undefined ? [first, ...rest] : [first, second, ...rest.filter((s) => s !== second)];
        return list.slice(0, cap);
      }
      // DA / TTC：志愿数不设上限时说真话是占优策略；有上限时确保最后一格是“保底校”
      if (cap >= M) return truth;
      const head = truth.slice(0, cap);
      if (head.some(isSafe)) return head;
      const safe = truth.find(isSafe);
      if (safe === undefined) return head;
      return [...truth.slice(0, cap - 1), safe];
    });
  }

  // ---------- 三种机制 ----------
  function boston(city, lists) {
    const { schools, students } = city;
    const left = schools.map((s) => s.cap);
    const asg = students.map(() => -1);
    const rounds = Math.max(...lists.map((l) => l.length));
    for (let k = 0; k < rounds; k++) {
      const applicants = schools.map(() => []);
      students.forEach((st) => { if (asg[st.i] === -1 && lists[st.i][k] !== undefined) applicants[lists[st.i][k]].push(st); });
      applicants.forEach((arr, s) => {
        arr.sort(cmpAt(s));
        for (const st of arr) { if (left[s] > 0) { left[s]--; asg[st.i] = s; } }
      });
    }
    return asg;
  }

  // 学生提议 DA，通用“席位”版：slots = [{school, cap, cmp}]；studentSlots[i] = 席位索引序列
  function daSlots(students, slots, studentSlots) {
    const next = students.map(() => 0);
    const held = slots.map(() => []);
    let free = students.map((s) => s.i);
    while (free.length) {
      const changed = [];
      const bumped = [];
      for (const i of free) {
        const L = studentSlots[i];
        if (next[i] >= L.length) continue;
        const k = L[next[i]++];
        held[k].push(students[i]);
        changed.push(k);
      }
      for (const k of new Set(changed)) {
        const sl = slots[k];
        held[k].sort(sl.cmp);
        while (held[k].length > sl.cap) bumped.push(held[k].pop().i);
      }
      free = bumped;
    }
    const asg = students.map(() => -1);
    held.forEach((arr, k) => arr.forEach((st) => { asg[st.i] = slots[k].school; }));
    return asg;
  }

  function da(city, lists) {
    const { schools, students } = city;
    if (P.walk === "none") {
      const slots = schools.map((sc, s) => ({ school: s, cap: sc.cap, cmp: cmpAt(s) }));
      return daSlots(students, slots, lists);
    }
    // 50% 步行区保留席位：每校拆成 W（步行区优先）与 O（只看抽签）两个席位池，处理顺序由开关决定
    const slots = [];
    const idx = schools.map(() => ({ w: 0, o: 0 }));
    schools.forEach((sc, s) => {
      const wcap = Math.floor(sc.cap / 2), ocap = sc.cap - wcap;
      idx[s].w = slots.length; slots.push({ school: s, cap: wcap, cmp: cmpAt(s) }); // W：兄弟姐妹 > 步行区 > 其他
      idx[s].o = slots.length; slots.push({ school: s, cap: ocap, cmp: (a, b) => { const ta = a.sibling === s ? 1 : 0, tb = b.sibling === s ? 1 : 0; return ta !== tb ? (ta > tb ? -1 : 1) : lotOf(a, s) < lotOf(b, s) ? -1 : 1; } });
    });
    const studentSlots = lists.map((L) => L.flatMap((s) => (P.walk === "walkFirst" ? [idx[s].w, idx[s].o] : [idx[s].o, idx[s].w])));
    return daSlots(students, slots, studentSlots);
  }

  function ttc(city, lists) {
    const { schools, students } = city;
    const left = schools.map((s) => s.cap);
    const asg = students.map(() => -1);
    const ptr = students.map(() => 0);
    let active = new Set(students.map((s) => s.i));
    const ranked = schools.map((sc, s) => students.slice().sort(cmpAt(s)).map((st) => st.i));
    const rp = schools.map(() => 0);
    while (active.size) {
      // 学生指向清单上第一所仍有席位的学校；没有则出局
      const sPoint = new Map();
      for (const i of active) {
        const L = lists[i];
        while (ptr[i] < L.length && left[L[ptr[i]]] === 0) ptr[i]++;
        if (ptr[i] >= L.length) { active.delete(i); continue; }
        sPoint.set(i, L[ptr[i]]);
      }
      if (!active.size) break;
      // 学校指向仍活跃的最高优先级学生
      const cPoint = schools.map((sc, s) => {
        if (left[s] === 0) return -1;
        while (rp[s] < ranked[s].length && !active.has(ranked[s][rp[s]])) rp[s]++;
        return rp[s] < ranked[s].length ? ranked[s][rp[s]] : -1;
      });
      // 从任一学生出发走图找环
      const start = active.values().next().value;
      const seen = new Map();
      let cur = start, step = 0;
      while (!seen.has(cur)) { seen.set(cur, step++); const s = sPoint.get(cur); cur = cPoint[s]; if (cur === -1) break; }
      if (cur === -1) { // 极端情形：断链——把起点分配到它指向的学校（有席位）
        const s = sPoint.get(start); asg[start] = s; left[s]--; active.delete(start); continue;
      }
      const from = seen.get(cur);
      for (const [i, st] of seen) if (st >= from) { const s = sPoint.get(i); asg[i] = s; left[s]--; active.delete(i); }
    }
    return asg;
  }

  // ---------- 评估 ----------
  function evaluate(city, asg) {
    const { schools, students } = city;
    const M = P.M;
    const rankOf = (st) => (asg[st.i] === -1 ? M + 1 : st.pref.indexOf(asg[st.i]) + 1);
    const ranks = students.map(rankOf);
    const dist = [0, 0, 0, 0, 0, 0]; // 1,2,3,4-5,6+,未分配
    ranks.forEach((r) => { if (r === M + 1) dist[5]++; else if (r === 1) dist[0]++; else if (r === 2) dist[1]++; else if (r === 3) dist[2]++; else if (r <= 5) dist[3]++; else dist[4]++; });
    const unassigned = dist[5];
    const top3 = (dist[0] + dist[1] + dist[2]) / students.length;
    const avgRank = ranks.reduce((a, b) => a + b, 0) / students.length;
    const grp = (f) => { const arr = students.filter(f); if (!arr.length) return { n: 0, rank: NaN, top3: NaN, un: 0 }; const rs = arr.map(rankOf); return { n: arr.length, rank: rs.reduce((a, b) => a + b, 0) / arr.length, top3: rs.filter((r) => r <= 3).length / arr.length, un: rs.filter((r) => r === M + 1).length }; };
    const S = grp((s) => s.soph), Nv = grp((s) => !s.soph);
    const gap = S.n && Nv.n ? Nv.rank - S.rank : 0;
    // 正当嫉妒：i 真实更想去 s，而 s 有空位或录了优先级比 i 低的人
    const admitted = schools.map(() => []);
    students.forEach((st) => { if (asg[st.i] !== -1) admitted[asg[st.i]].push(st); });
    const worst = schools.map((sc, s) => (admitted[s].length < sc.cap ? null : admitted[s].reduce((w, st) => (better(w, st, s) ? st : w), admitted[s][0])));
    let envy = 0;
    students.forEach((st) => {
      const r = rankOf(st);
      for (let k = 0; k < r - 1 && k < M; k++) {
        const s = st.pref[k];
        if (worst[s] === null || better(st, worst[s], s)) { envy++; break; }
      }
    });
    const zoneHit = students.filter((st) => asg[st.i] === st.zone).length / students.length;
    return { dist, unassigned, top3, avgRank, S, Nv, gap, envy, zoneHit };
  }

  function runAll(city) {
    const out = {};
    out.boston = evaluate(city, boston(city, reports(city, "boston", 5)));
    out.da = evaluate(city, da(city, reports(city, "da", P.cap)));
    out.ttc = evaluate(city, ttc(city, reports(city, "ttc", P.cap)));
    // 步行区处理顺序的对照：另一种顺序下的步行区命中率
    if (P.walk !== "none") {
      const save = P.walk; P.walk = save === "walkFirst" ? "openFirst" : "walkFirst";
      out.daAlt = evaluate(city, da(city, reports(city, "da", P.cap)));
      P.walk = save;
    }
    return out;
  }

  // ---------- 界面 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🏗️ 改革影响模拟器：先在合成城市里跑一遍，再决定上线哪种机制", "🏗️ Reform impact simulator: run it on a synthetic city before you deploy")}</div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("学生数 N =", "Students N =")} <b id="ris-N">${P.N}</b></label>
          <input class="demo-slider" type="range" min="50" max="400" step="10" value="${P.N}" id="ris-N-in" />
          <label class="demo-label">${T("学校数 M =", "Schools M =")} <b id="ris-M">${P.M}</b></label>
          <input class="demo-slider" type="range" min="5" max="12" step="1" value="${P.M}" id="ris-M-in" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("老练家庭份额（会算计志愿）=", "Share of sophisticated families (who game the list) =")} <b id="ris-soph">${Math.round(P.soph * 100)}%</b></label>
          <input class="demo-slider" type="range" min="0" max="100" step="5" value="${Math.round(P.soph * 100)}" id="ris-soph-in" />
          <label class="demo-label">${T("延迟接受 / TTC 的志愿数上限 =", "List cap under DA / TTC =")} <b id="ris-cap">${P.cap}</b></label>
          <input class="demo-slider" type="range" min="1" max="12" step="1" value="${P.cap}" id="ris-cap-in" />
        </div>
      </div>
      <div class="demo-block">
        <div class="demo-row" style="flex-wrap:wrap;gap:10px;align-items:center">
          <label class="demo-label" style="margin:0">${T("机制", "Mechanism")}</label>
          <div class="demo-seg" id="ris-mech">
            <button data-v="boston">${T("波士顿式即时接受（5 志愿）", "Boston-style immediate acceptance (5 choices)")}</button>
            <button data-v="da" class="on">${T("学生提议延迟接受", "Student-proposing DA")}</button>
            <button data-v="ttc">${T("顶级交易循环 TTC", "Top trading cycles (TTC)")}</button>
          </div>
          <button class="demo-btn" id="ris-reseed">${T("🎲 换一座城市", "🎲 New city")}</button>
        </div>
        <div class="demo-row" style="flex-wrap:wrap;gap:10px;align-items:center;margin-top:10px">
          <label class="demo-label" style="margin:0">${T("抽签", "Tie-breaking")}</label>
          <div class="demo-seg" id="ris-tie">
            <button data-v="single" class="on">${T("单一抽签", "Single lottery")}</button>
            <button data-v="multiple">${T("每校各抽", "Per-school lotteries")}</button>
          </div>
          <label class="demo-label" style="margin:0">${T("步行区 50% 保留席位（仅 DA）", "50% walk-zone reserve (DA only)")}</label>
          <div class="demo-seg" id="ris-walk">
            <button data-v="none" class="on">${T("无", "Off")}</button>
            <button data-v="walkFirst">${T("先处理步行区席位", "Walk-zone seats first")}</button>
            <button data-v="openFirst">${T("先处理开放席位", "Open seats first")}</button>
          </div>
          <button class="demo-btn" id="ris-comm">${T("📣 沟通：“请照实填、填满志愿”", "📣 Communication: “rank truthfully, fill the list”")}</button>
        </div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("未分配（需行政安置）", "Unassigned (administrative placement)")}</div><div class="v" id="ris-un">–</div></div>
        <div class="stat"><div class="k">${T("进入真实前三志愿", "Placed in true top-3")}</div><div class="v acc" id="ris-top3">–</div></div>
        <div class="stat"><div class="k">${T("老练 − 天真：平均志愿名次差", "Sophisticated − naive: avg rank gap")}</div><div class="v" id="ris-gap">–</div></div>
        <div class="stat"><div class="k">${T("稳定性违规（正当嫉妒人数）", "Stability violations (students with justified envy)")}</div><div class="v" id="ris-envy">–</div></div>
      </div>
      <div class="cmp-3" id="ris-cmp"></div>
      <div class="demo-grid" style="margin-top:12px">
        <div class="demo-block">
          <label class="demo-label" id="ris-dist-lab"></label>
          <div id="ris-dist"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("公平指标：两类家庭各自进入前三志愿的比例", "Fairness: top-3 share by family type")}</label>
          <div id="ris-fair"></div>
          <div class="demo-log" id="ris-log"></div>
        </div>
      </div>
      <p class="demo-tip">${T(
        "先切到<strong>波士顿式机制</strong>，看“老练 − 天真”那个数字：老练家庭平均领先好几个志愿名次——这就是 2005 年在波士顿赢下辩论的公平论证。再切到<strong>延迟接受</strong>、把志愿上限拉满：差距归零，因为说真话成了占优策略；打开“沟通”开关，天真家庭填满真实志愿，两类家庭的结果收敛。然后<strong>把 DA 的上限压到 3</strong>：老练家庭又开始塞“保底校”，差距悄悄回来。最后开步行区保留席位，对比两种处理顺序下步行区学生的命中率——顺序不是技术细节，是政策本身。原则只有一句：<strong>先模拟，再上线。</strong>",
        "Switch to the <strong>Boston-style mechanism</strong> first and watch “sophisticated − naive”: sophisticated families land several list positions ahead — that number is the fairness argument that won in Boston in 2005. Switch to <strong>DA</strong> with the list cap at its maximum: the gap collapses to zero because truth-telling is dominant; flip on “communication” and naive families fill in their true lists, so the two groups converge. Then <strong>cap the DA list at 3</strong>: sophisticated families start planting a safe school and the gap creeps back. Finally turn on the walk-zone reserve and compare who gets their zone school under the two processing orders — order is not a technical detail, it is the policy. One rule: <strong>simulate first, deploy second.</strong>"
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);
  const pct = (x) => (isFinite(x) ? Math.round(x * 100) + "%" : "–");
  const mechName = { boston: T("波士顿式", "Boston-style"), da: T("延迟接受", "DA"), ttc: T("TTC", "TTC") };

  function bar(label, val, max, color, txt, wide) {
    const w = max > 0 ? Math.round((100 * val) / max) : 0;
    return `<div class="bar2"><div class="lab">${label}</div><div class="track"><div class="fill" style="width:${w}%;background:${color}"></div></div><div class="val"${wide ? ' style="width:auto;min-width:70px"' : ""}>${txt}</div></div>`;
  }

  let city = makeCity();

  function paint() {
    const res = runAll(city);
    const cur = res[P.mech];
    const N = city.students.length;
    $("ris-un").textContent = cur.unassigned + T(" 人", "");
    $("ris-un").className = "v " + (cur.unassigned > 0.05 * N ? "neg" : "pos");
    $("ris-top3").textContent = pct(cur.top3);
    const g = $("ris-gap");
    g.textContent = (cur.gap >= 0 ? "+" : "") + cur.gap.toFixed(2) + T(" 位", " places");
    g.className = "v " + (Math.abs(cur.gap) < 0.15 ? "pos" : cur.gap > 0.5 ? "neg" : "");
    const e = $("ris-envy");
    e.textContent = cur.envy + T(" 人", "");
    e.className = "v " + (cur.envy === 0 ? "pos" : "neg");

    // 三机制对比卡
    $("ris-cmp").innerHTML = ["boston", "da", "ttc"].map((m) => {
      const r = res[m];
      const cls = m === P.mech ? "hl" : m === "boston" ? "cold" : "";
      return `<div class="cmp-cell ${cls}"><h5>${mechName[m]}${m === "boston" ? T("（5 志愿，老练家庭算计）", " (5 choices, gaming)") : T("（上限 " + P.cap + "）", " (cap " + P.cap + ")")}</h5>
        <div>${T("未分配", "Unassigned")}${T("：", ": ")}<b>${r.unassigned}</b></div>
        <div>${T("前三志愿", "Top-3")}${T("：", ": ")}<b>${pct(r.top3)}</b></div>
        <div>${T("平均名次", "Avg rank")}${T("：", ": ")}<b>${r.avgRank.toFixed(2)}</b></div>
        <div>${T("老练 − 天真", "Soph − naive")}${T("：", ": ")}<b>${(r.gap >= 0 ? "+" : "") + r.gap.toFixed(2)}</b></div>
        <div>${T("正当嫉妒", "Justified envy")}${T("：", ": ")}<b>${r.envy}</b></div></div>`;
    }).join("");

    // 名次分布
    $("ris-dist-lab").textContent = T("真实志愿名次分布 · ", "Distribution of true rank received · ") + mechName[P.mech];
    const labels = [T("第 1 志愿", "1st"), T("第 2 志愿", "2nd"), T("第 3 志愿", "3rd"), T("第 4–5", "4th–5th"), T("第 6+", "6th+"), T("未分配", "Unassigned")];
    const cols = ["var(--orange)", "var(--orange)", "var(--orange)", "var(--blue)", "var(--blue)", "var(--red)"];
    $("ris-dist").innerHTML = cur.dist.map((v, k) => bar(labels[k], v, N, cols[k], v + T(" 人", "") + " · " + pct(v / N))).join("");

    // 公平条
    const S = cur.S, Nv = cur.Nv;
    const gtxt = (G) => pct(G.top3) + " · n=" + G.n + T("，未分配 ", ", unassigned ") + G.un;
    let fair = bar(T("老练家庭", "Sophisticated"), isFinite(S.top3) ? S.top3 : 0, 1, "var(--blue)", gtxt(S), true)
      + bar(T("天真家庭", "Naive"), isFinite(Nv.top3) ? Nv.top3 : 0, 1, "var(--green)", gtxt(Nv), true);
    if (P.walk !== "none" && P.mech === "da" && res.daAlt) {
      fair += bar(T("步行区命中", "Got zone school"), cur.zoneHit, 1, "var(--orange)", pct(cur.zoneHit) + T("（当前顺序）", " (this order)"), true)
        + bar(T("另一顺序", "Other order"), res.daAlt.zoneHit, 1, "var(--muted)", pct(res.daAlt.zoneHit), true);
    }
    $("ris-fair").innerHTML = fair;

    // 文字结论
    const lines = [];
    if (P.mech === "boston") {
      lines.push(`<div class="${cur.gap > 0.3 ? "bad" : ""}">${T("即时接受下，第一志愿没进就会被“挤到后面”，所以会算的家庭把第一志愿换成保底校。老练家庭平均领先", "Under immediate acceptance, missing your first choice pushes you to the back of the line, so families who understand this list a safe school first. Sophisticated families lead by")} <b>${cur.gap.toFixed(2)}</b> ${T("个志愿名次——帕塔克–索恩梅兹 2008 所说的“拉平赛场”问题。", "list positions — the “leveling the playing field” problem of Pathak & Sönmez 2008.")}</div>`);
      lines.push(`<div class="warn">${P.comm
        ? T("沟通开关已开：天真家庭照实填了，可这个机制不保护诚实——他们中有 " + Nv.un + " 人第一志愿落空后被一路挤到未分配，差距仍是 +" + cur.gap.toFixed(2) + "。教育局没法对家长说“照实填”，这本身就是换机制的理由。", "Communication is on: naive families now rank truthfully, but this mechanism does not protect honesty — " + Nv.un + " of them missed their first choice and slid all the way to unassigned, and the gap is still +" + cur.gap.toFixed(2) + ". A district that cannot tell parents “be honest” has a reason to change the mechanism.")
        : T("沟通开关关闭：天真家庭照搬民间攻略（“第一志愿填步行区学校”），差距来自攻略的粗糙。打开开关看看“照实填”是不是更好。", "Communication is off: naive families copy folk advice (“list your walk-zone school first”), and the gap comes from how crude that advice is. Flip the switch to see whether “rank truthfully” does better.")}</div>`);
    } else if (P.mech === "da") {
      if (P.cap >= P.M) lines.push(`<div class="ok">${T("志愿数不设上限的延迟接受：说真话是占优策略，老练家庭无从算计。剩下的差距只来自天真家庭还在照搬旧攻略——这正是“沟通”要解决的事。", "Uncapped DA: truth-telling is dominant, so there is nothing to game. Whatever gap remains comes from naive families still following old folk advice — exactly what communication is for.")}</div>`);
      else lines.push(`<div class="warn">${T("志愿上限 ", "A list cap of ")}${P.cap}${T(" 让“说真话”不再安全：老练家庭把最后一格换成保底校，未分配集中在天真家庭——Haeringer–Klijn 2009 的结论。", " makes truth-telling unsafe again: sophisticated families plant a safe school in the last slot and the unassigned pile up among the naive — Haeringer & Klijn 2009.")}</div>`);
      if (P.comm) lines.push(`<div class="ok">${T("沟通开关开启：天真家庭照实填满，机制性质替他们兜底——差距 " + (cur.gap >= 0 ? "+" : "") + cur.gap.toFixed(2) + (P.cap >= P.M ? " 只是抽签噪音，两类家庭的结果收敛。" : "；但上限仍在，老练家庭的保底校仍有价值。"), "Communication on: naive families fill in true lists and the mechanism's properties back them up — the gap of " + (cur.gap >= 0 ? "+" : "") + cur.gap.toFixed(2) + (P.cap >= P.M ? " is lottery noise; the two groups converge." : "; but the cap remains, so the sophisticated safe-school trick still pays."))}</div>`);
      if (P.walk !== "none" && res.daAlt) lines.push(`<div>${T("步行区保留席位：当前顺序下 ", "Walk-zone reserve: under this order ")}<b>${pct(cur.zoneHit)}</b>${T(" 的学生进了步行区学校，另一种顺序是 ", " of students got their zone school, versus ")}<b>${pct(res.daAlt.zoneHit)}</b>${T("。先处理步行区席位会让步行区学生“用掉”优先席位、再在开放席位里被抽签淘汰——Dur–Kominers–Pathak–Sönmez 2018。（此时“正当嫉妒”按原始优先级计算，保留席位本身就会制造违规。）", ". Processing walk-zone seats first makes zone students “use up” their reserved seats and then lose lotteries for open seats — Dur, Kominers, Pathak & Sönmez 2018. (Justified envy here is measured against the base priorities, so the reserve itself creates violations.)")}</div>`);
      lines.push(`<div>${T("抽签方式：", "Tie-breaking: ")}${P.tie === "single" ? T("单一抽签——同一个号码走到底，效率略高、上诉少。", "single lottery — one number everywhere; slightly more efficient, fewer appeals.") : T("每校各抽——更多人“第二志愿抽到、第一志愿没抽到”，纽约 2009 年的模拟选择了单一抽签。", "per-school lotteries — more students win a lottery at their 2nd choice but lose at their 1st; the 2009 NYC simulations chose a single lottery.")}</div>`);
    } else {
      lines.push(`<div class="${cur.envy > 0 ? "bad" : "ok"}">${T("TTC 帕累托有效且防策略性操作，但不保证稳定：有 ", "TTC is Pareto efficient and strategy-proof but not stable: ")}<b>${cur.envy}</b>${T(" 名学生有正当嫉妒——“优先级比我低的人进了我想去的学校”。新奥尔良 2012 年用了一年就为此改回 DA。", " students have justified envy — “someone with lower priority than me got my school.” New Orleans dropped it for DA after one year for exactly this reason.")}</div>`);
    }
    $("ris-log").innerHTML = lines.join("");
  }

  // ---------- 事件 ----------
  const seg = (id, key, after) => {
    $(id).querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      P[key] = b.dataset.v;
      $(id).querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
      if (after) after();
      paint();
    }));
  };
  seg("ris-mech", "mech");
  seg("ris-tie", "tie");
  seg("ris-walk", "walk");
  $("ris-comm").addEventListener("click", () => { P.comm = !P.comm; $("ris-comm").classList.toggle("active", P.comm); paint(); });
  $("ris-reseed").addEventListener("click", () => { P.seed = (P.seed * 37 + 11) % 9973; city = makeCity(); paint(); });
  $("ris-N-in").addEventListener("input", (e) => { P.N = +e.target.value; $("ris-N").textContent = P.N; city = makeCity(); paint(); });
  $("ris-M-in").addEventListener("input", (e) => { P.M = +e.target.value; $("ris-M").textContent = P.M; if (P.cap > P.M) { P.cap = P.M; $("ris-cap-in").value = P.cap; $("ris-cap").textContent = P.cap; } city = makeCity(); paint(); });
  $("ris-soph-in").addEventListener("input", (e) => { P.soph = +e.target.value / 100; $("ris-soph").textContent = Math.round(P.soph * 100) + "%"; city = makeCity(); paint(); });
  $("ris-cap-in").addEventListener("input", (e) => { P.cap = Math.min(+e.target.value, P.M); e.target.value = P.cap; $("ris-cap").textContent = P.cap; paint(); });
  paint();
}
