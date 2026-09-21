// 交互演示：投票规则实验室——同一群选民、七种规则（简单多数 / 两轮 / 即时复选 / 波达 / 孔多塞排序对 / 认可 / 计分）
// 各自选出谁；中位选民定理的最优反应收敛（含二维循环）；二次方投票 vs 一人一票 vs 功利最优（含女巫分身）。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "vr-";

  // ---------- 状态 ----------
  const CAND_NAMES = en ? ["A", "B", "C", "D"] : ["甲", "乙", "丙", "丁"];
  let nCand = 3;
  // 每个阵营：人数、排序（候选人下标数组）、认可前 k 名、每个候选人的 0–10 分
  let blocs = [
    { n: 35, rank: [0, 1, 2, 3], k: 1, score: [10, 3, 0, 2] },
    { n: 33, rank: [2, 1, 0, 3], k: 2, score: [0, 6, 10, 1] },
    { n: 22, rank: [1, 2, 0, 3], k: 2, score: [0, 10, 9, 1] },
    { n: 10, rank: [1, 0, 2, 3], k: 2, score: [8, 10, 0, 1] },
  ];
  let tab = 1;

  // 中位选民
  let voters = [1, 3, 4, 7, 9];
  let posL = 2, posR = 8;
  let twoD = false;
  let sq = [0.55, 0.55]; // 二维现状点
  let sqPath = [];
  const V2 = [[0.15, 0.2], [0.85, 0.25], [0.45, 0.85]]; // 三个二维选民

  // 二次方投票
  let intens = [-9, 4, 1];
  let budget = 0; // 0 = 无预算上限
  let sybil = { who: -1, k: 1 };

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🗳️ 投票规则实验室：同一群人，不同规则，不同赢家", "🗳️ Voting-rules lab: same voters, different rules, different winners")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="${P}tabs">
          <button class="on" data-tab="1">${T("① 同一群选民，七种规则", "① Same voters, seven rules")}</button>
          <button data-tab="2">${T("② 中位选民", "② Median voter")}</button>
          <button data-tab="3">${T("③ 二次方投票", "③ Quadratic voting")}</button>
        </div>
      </div>
      <div id="${P}body"></div>
      <div class="stat-row" id="${P}stats"></div>
      <p class="demo-tip">${T(
        "先别改选票，只在第 ① 页数一数：七种规则一共选出了几个不同的赢家？（默认选票里简单多数选甲、两轮/即时复选选丙、波达/孔多塞/认可/计分选乙。）再到第 ③ 页：给少数派一个很高的强度，看它在二次方投票下<strong>合法地</strong>赢；然后把某个选民拆成 10 个身份，看它<strong>非法地</strong>赢——同一个机制，差别只在“身份能不能伪造”。",
        "Don't touch the ballots yet — just count on tab ①: how many different winners do the seven rules produce? (With the default ballots plurality picks A, runoff and IRV pick C, Borda/Condorcet/approval/score pick B.) Then go to tab ③: give the minority a very high intensity and watch it win <strong>legitimately</strong> under quadratic voting; then split one voter into 10 identities and watch it win <strong>illegitimately</strong> — same mechanism, the only difference is whether identity can be faked."
      )}</p>
    </div>`;

  const body = root.querySelector(`#${P}body`);
  const stats = root.querySelector(`#${P}stats`);
  const fmt = (x, d = 1) => (Number.isInteger(x) ? String(x) : x.toFixed(d));
  const nm = (i) => CAND_NAMES[i];

  // ---------- 规则计算 ----------
  function activeBlocs() {
    return blocs.filter((b) => b.n > 0).map((b) => ({ n: b.n, rank: b.rank.filter((c) => c < nCand), k: Math.min(b.k, nCand), score: b.score.slice(0, nCand) }));
  }
  function pairwise(bs) {
    const M = Array.from({ length: nCand }, () => Array(nCand).fill(0));
    for (const b of bs) for (let i = 0; i < nCand; i++) for (let j = i + 1; j < nCand; j++) {
      const a = b.rank[i], c = b.rank[j];
      M[a][c] += b.n; // a 排在 c 之前
    }
    return M;
  }
  function tally(bs, alive) {
    const t = Array(nCand).fill(0);
    for (const b of bs) { const top = b.rank.find((c) => alive.includes(c)); if (top !== undefined) t[top] += b.n; }
    return t;
  }
  function argmax(arr, alive) {
    let best = -1;
    for (const i of alive) if (best < 0 || arr[i] > arr[best]) best = i;
    return best;
  }
  function argmin(arr, alive) {
    let best = -1;
    for (const i of alive) if (best < 0 || arr[i] < arr[best]) best = i;
    return best;
  }
  function allC() { return Array.from({ length: nCand }, (_, i) => i); }

  function rulePlurality(bs) { const t = tally(bs, allC()); return { winner: argmax(t, allC()), detail: t.map((v, i) => `${nm(i)} ${v}`).join(T("｜", " | ")) }; }
  function ruleRunoff(bs) {
    const t = tally(bs, allC());
    const sorted = allC().sort((a, b) => t[b] - t[a]);
    const top2 = [sorted[0], sorted[1]];
    const t2 = tally(bs, top2);
    return { winner: argmax(t2, top2), detail: T("第一轮 ", "Round 1: ") + t.map((v, i) => `${nm(i)} ${v}`).join(" / ") + T("；决选 ", "; final: ") + top2.map((c) => `${nm(c)} ${t2[c]}`).join(T(" 对 ", " vs ")) };
  }
  function ruleIRV(bs) {
    let alive = allC(); const rounds = [];
    while (alive.length > 1) {
      const t = tally(bs, alive);
      const total = t.reduce((s, v) => s + v, 0);
      const lead = argmax(t, alive);
      rounds.push(alive.map((c) => `${nm(c)} ${t[c]}`).join(" / "));
      if (t[lead] * 2 > total) return { winner: lead, detail: rounds.join(T(" → ", " → ")) };
      const out = argmin(t, alive);
      alive = alive.filter((c) => c !== out);
    }
    return { winner: alive[0], detail: rounds.join(" → ") };
  }
  function ruleBorda(bs) {
    const s = Array(nCand).fill(0);
    for (const b of bs) b.rank.forEach((c, pos) => { s[c] += b.n * (nCand - 1 - pos); });
    return { winner: argmax(s, allC()), detail: s.map((v, i) => `${nm(i)} ${v}`).join(T("｜", " | ")) };
  }
  function condorcetWinner(M) {
    for (let i = 0; i < nCand; i++) { let ok = true; for (let j = 0; j < nCand; j++) if (i !== j && M[i][j] <= M[j][i]) ok = false; if (ok) return i; }
    return -1;
  }
  function ruleRankedPairs(bs, M) {
    const pairs = [];
    for (let i = 0; i < nCand; i++) for (let j = 0; j < nCand; j++) if (i !== j && M[i][j] > M[j][i]) pairs.push({ w: i, l: j, m: M[i][j] - M[j][i] });
    pairs.sort((a, b) => b.m - a.m);
    // 依次锁定，跳过会成环的
    const reach = Array.from({ length: nCand }, () => Array(nCand).fill(false));
    const locked = [];
    for (const p of pairs) {
      if (reach[p.l][p.w]) continue; // 加入会形成 w→l→…→w 的环
      locked.push(p); reach[p.w][p.l] = true;
      // 传递闭包（Floyd–Warshall，候选人最多 4 个）
      for (let k = 0; k < nCand; k++) for (let a = 0; a < nCand; a++) for (let b = 0; b < nCand; b++) if (reach[a][k] && reach[k][b]) reach[a][b] = true;
    }
    const hasIn = Array(nCand).fill(false); locked.forEach((p) => { hasIn[p.l] = true; });
    const winner = allC().find((c) => !hasIn[c]);
    return { winner: winner === undefined ? 0 : winner, detail: locked.map((p) => `${nm(p.w)}>${nm(p.l)} (+${p.m})`).join(", ") };
  }
  function ruleApproval(bs) {
    const s = Array(nCand).fill(0);
    for (const b of bs) b.rank.slice(0, b.k).forEach((c) => { s[c] += b.n; });
    return { winner: argmax(s, allC()), detail: s.map((v, i) => `${nm(i)} ${v}`).join(T("｜", " | ")) };
  }
  function ruleScore(bs) {
    const s = Array(nCand).fill(0);
    for (const b of bs) b.score.forEach((v, c) => { s[c] += b.n * v; });
    return { winner: argmax(s, allC()), detail: s.map((v, i) => `${nm(i)} ${v}`).join(T("｜", " | ")) };
  }
  function computeAll() {
    const bs = activeBlocs();
    const M = pairwise(bs);
    const rules = [
      [T("简单多数（相对多数）", "Plurality"), rulePlurality(bs)],
      [T("两轮决选", "Two-round runoff"), ruleRunoff(bs)],
      [T("即时复选（IRV）", "Instant-runoff (IRV)"), ruleIRV(bs)],
      [T("波达计数", "Borda count"), ruleBorda(bs)],
      [T("孔多塞（排序对）", "Condorcet (ranked pairs)"), ruleRankedPairs(bs, M)],
      [T("认可投票", "Approval"), ruleApproval(bs)],
      [T("计分投票（0–10）", "Score (0–10)"), ruleScore(bs)],
    ];
    return { bs, M, rules, cw: condorcetWinner(M), distinct: new Set(rules.map((r) => r[1].winner)).size };
  }

  // ---------- 页 ①：渲染 ----------
  function renderTab1() {
    const R = computeAll();
    const total = R.bs.reduce((s, b) => s + b.n, 0);
    const blocRows = blocs.map((b, bi) => {
      const rankSel = Array.from({ length: nCand }, (_, pos) => `<select class="pm-in" data-b="${bi}" data-pos="${pos}" style="width:auto">${allC().map((c) => `<option value="${c}" ${b.rank[pos] === c ? "selected" : ""}>${nm(c)}</option>`).join("")}</select>`).join(" › ");
      const scores = allC().map((c) => `${nm(c)}<input class="pm-in" type="number" min="0" max="10" step="1" data-b="${bi}" data-sc="${c}" value="${b.score[c]}" aria-label="score" />`).join(" ");
      return `<tr><th>${T("阵营", "Bloc")} ${bi + 1}</th><td><input class="pm-in" type="number" min="0" max="500" data-b="${bi}" data-n="1" value="${b.n}" aria-label="size" /></td><td>${rankSel}</td><td><input class="pm-in" type="number" min="0" max="${nCand}" data-b="${bi}" data-k="1" value="${Math.min(b.k, nCand)}" aria-label="approve top k" /></td><td>${scores}</td></tr>`;
    }).join("");
    const resRows = R.rules.map(([name, r]) => `<tr><th>${name}</th><td class="${r.winner === R.cw ? "hl" : ""}"><b>${nm(r.winner)}</b></td><td style="text-align:left;font-weight:400">${r.detail}</td></tr>`).join("");
    const pm = `<table class="pm"><tr><th>${T("行胜列", "row beats col")}</th>${allC().map((c) => `<th>${nm(c)}</th>`).join("")}</tr>${allC().map((i) => `<tr><th>${nm(i)}</th>${allC().map((j) => i === j ? "<td>–</td>" : `<td class="${R.M[i][j] > R.M[j][i] ? "br" : ""}">${R.M[i][j]}</td>`).join("")}</tr>`).join("")}</table>`;
    body.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("候选人数", "Number of candidates")}</label>
        <div class="demo-seg" id="${P}ncand"><button class="${nCand === 3 ? "on" : ""}" data-nc="3">3</button><button class="${nCand === 4 ? "on" : ""}" data-nc="4">4</button></div>
        <span class="demo-meta" style="margin-left:10px">${T("总人数", "Total voters")}${T("：", ": ")}<b>${total}</b></span>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("选票（可直接改：人数、完整排序、认可前 k 名、每人 0–10 分）", "Ballots (edit freely: bloc size, full ranking, approve top k, 0–10 score per candidate)")}</label>
        <table class="pm"><tr><th></th><th>${T("人数", "Size")}</th><th>${T("排序（高 › 低）", "Ranking (high › low)")}</th><th>${T("认可前 k", "Approve top k")}</th><th>${T("计分", "Scores")}</th></tr>${blocRows}</table>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("七种规则的赢家", "Winners under seven rules")}</label>
          <table class="pm"><tr><th>${T("规则", "Rule")}</th><th>${T("赢家", "Winner")}</th><th>${T("计票明细", "Tally")}</th></tr>${resRows}</table>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("两两对决矩阵（格中数字 = 认为“行”优于“列”的人数）", "Pairwise matrix (cell = voters ranking row above column)")}</label>
          ${pm}
          <div class="demo-log" style="margin-top:10px">
            ${R.cw >= 0 ? `<div class="ok">${T("存在孔多塞赢家：", "Condorcet winner exists: ")}<b>${nm(R.cw)}</b>${T("（两两对决全胜；表格里高亮的规则选出了它）", " (beats every rival head-to-head; highlighted rules pick it)")}</div>` : `<div class="warn">${T("没有孔多塞赢家——两两对决出现循环（孔多塞悖论），排序对法靠“先锁定优势最大的对决”打破循环。", "No Condorcet winner — head-to-head results cycle (Condorcet's paradox); ranked pairs breaks the cycle by locking the largest margins first.")}</div>`}
            <div class="${R.distinct > 1 ? "bad" : "ok"}">${T("七种规则一共选出 ", "The seven rules produce ")}<b>${R.distinct}</b>${T(" 个不同的赢家。", " distinct winner(s).")}</div>
          </div>
        </div>
      </div>`;
    body.querySelectorAll(`#${P}ncand button`).forEach((btn) => btn.addEventListener("click", () => { nCand = +btn.dataset.nc; renderTab1(); }));
    body.querySelectorAll("input[data-n]").forEach((inp) => inp.addEventListener("change", () => { blocs[+inp.dataset.b].n = Math.max(0, Math.round(+inp.value) || 0); renderTab1(); }));
    body.querySelectorAll("input[data-k]").forEach((inp) => inp.addEventListener("change", () => { blocs[+inp.dataset.b].k = Math.min(nCand, Math.max(0, Math.round(+inp.value) || 0)); renderTab1(); }));
    body.querySelectorAll("input[data-sc]").forEach((inp) => inp.addEventListener("change", () => { blocs[+inp.dataset.b].score[+inp.dataset.sc] = Math.min(10, Math.max(0, Math.round(+inp.value) || 0)); renderTab1(); }));
    body.querySelectorAll("select[data-pos]").forEach((sel) => sel.addEventListener("change", () => {
      // 交换：把选中的候选人放到该位置，原来在该位置的候选人换到它原来的位置
      const b = blocs[+sel.dataset.b], pos = +sel.dataset.pos, c = +sel.value;
      const old = b.rank.indexOf(c); const tmp = b.rank[pos]; b.rank[pos] = c; b.rank[old] = tmp; renderTab1();
    }));
    paintStats();
  }

  // ---------- 页 ②：中位选民 ----------
  function shares(L, Rr) {
    let l = 0, r = 0;
    for (const v of voters) { const dl = Math.abs(v - L), dr = Math.abs(v - Rr); if (dl < dr) l++; else if (dr < dl) r++; else { l += 0.5; r += 0.5; } }
    return [l, r];
  }
  function median() { const s = [...voters].sort((a, b) => a - b); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }
  function bestResponse(mine, other) {
    // 在 0–10 网格上搜最大票数；同分取离中位数最近者
    const med = median(); let best = mine, bestV = -1, bestD = Infinity;
    for (let x = 0; x <= 10.0001; x += 0.1) {
      const xx = Math.round(x * 10) / 10;
      const v = mine === "L" ? shares(xx, other)[0] : shares(other, xx)[1];
      const d = Math.abs(xx - med);
      if (v > bestV + 1e-9 || (Math.abs(v - bestV) < 1e-9 && d < bestD)) { bestV = v; best = xx; bestD = d; }
    }
    return best;
  }
  // 二维：欧氏距离偏好，多数规则
  const dist2 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function beats2(x, y) { let c = 0; for (const v of V2) if (dist2(v, x) < dist2(v, y)) c++; return c >= 2; }
  function agendaStep() {
    // 找一个能击败现状、且离三人重心更远的点（议程设置者把结果一步步拖远）
    const cen = [(V2[0][0] + V2[1][0] + V2[2][0]) / 3, (V2[0][1] + V2[1][1] + V2[2][1]) / 3];
    let best = null, bestD = dist2(sq, cen);
    for (let t = 0; t < 4000; t++) {
      const cand = [Math.random() * 1.6 - 0.3, Math.random() * 1.6 - 0.3];
      if (beats2(cand, sq)) { const d = dist2(cand, cen); if (d > bestD) { bestD = d; best = cand; } }
    }
    if (best) { sqPath.push(sq); sq = best; }
    return !!best;
  }
  function renderTab2() {
    const [sl, sr] = shares(posL, posR);
    const med = median();
    const X = (p) => 40 + p * 56;
    const dots = voters.map((v) => `<circle cx="${X(v)}" cy="120" r="6" fill="${v === med ? "var(--green)" : "var(--ink)"}" opacity="${v === med ? 1 : 0.7}"/>`).join("");
    const ticks = Array.from({ length: 11 }, (_, i) => `<line x1="${X(i)}" y1="115" x2="${X(i)}" y2="125" stroke="var(--line)"/><text x="${X(i)}" y="142" text-anchor="middle" font-size="10" fill="var(--muted)">${i}</text>`).join("");
    const mid = (posL + posR) / 2;
    const svg1 = `<svg viewBox="0 0 640 170" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif" style="width:100%;height:auto">
      <line x1="40" y1="120" x2="600" y2="120" stroke="var(--line)" stroke-width="1.5"/>${ticks}
      <line x1="${X(mid)}" y1="60" x2="${X(mid)}" y2="128" stroke="var(--muted)" stroke-dasharray="3 3"/>
      <text x="${X(mid)}" y="52" text-anchor="middle" font-size="10" fill="var(--muted)">${T("分界线", "cut-point")} ${fmt(mid)}</text>
      <line x1="${X(med)}" y1="95" x2="${X(med)}" y2="112" stroke="var(--green)" stroke-width="2"/>
      <text x="${X(med)}" y="90" text-anchor="middle" font-size="10.5" fill="var(--green)" font-weight="700">${T("中位数", "median")} ${fmt(med)}</text>
      ${dots}
      <rect x="${X(posL) - 12}" y="150" width="24" height="16" rx="4" fill="var(--orange)"/><text x="${X(posL)}" y="162" text-anchor="middle" font-size="10.5" fill="var(--surface)" font-weight="700">L</text>
      <rect x="${X(posR) - 12}" y="150" width="24" height="16" rx="4" fill="var(--blue)"/><text x="${X(posR)}" y="162" text-anchor="middle" font-size="10.5" fill="var(--surface)" font-weight="700">R</text>
      <text x="40" y="24" font-size="12" fill="var(--orange-ink)" font-weight="700">L ${T("得票", "votes")} ${fmt(sl)}</text>
      <text x="600" y="24" text-anchor="end" font-size="12" fill="var(--blue)" font-weight="700">R ${T("得票", "votes")} ${fmt(sr)}</text>
    </svg>`;
    const brL = bestResponse("L", posR), brR = bestResponse("R", posL);
    // 二维图
    const S = (p) => [70 + p[0] * 300, 260 - p[1] * 230];
    const pts = V2.map((v, i) => { const [x, y] = S(v); return `<circle cx="${x}" cy="${y}" r="7" fill="var(--ink)"/><text x="${x + 10}" y="${y + 4}" font-size="11" fill="var(--muted)">${T("选民", "voter")} ${i + 1}</text>`; }).join("");
    const cen = [(V2[0][0] + V2[1][0] + V2[2][0]) / 3, (V2[0][1] + V2[1][1] + V2[2][1]) / 3];
    const path = [...sqPath, sq].map((p) => S(p).join(",")).join(" ");
    const [sx, sy] = S(sq); const [cx, cy] = S(cen);
    const svg2 = `<svg viewBox="0 0 440 290" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif" style="width:100%;height:auto;max-width:440px">
      <rect x="70" y="30" width="300" height="230" fill="var(--surface-2)" stroke="var(--line)"/>
      <polyline points="${path}" fill="none" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="4 3"/>
      ${pts}
      <circle cx="${cx}" cy="${cy}" r="4" fill="var(--green)"/><text x="${cx + 8}" y="${cy - 6}" font-size="10" fill="var(--green)">${T("重心", "centroid")}</text>
      <circle cx="${sx}" cy="${sy}" r="7" fill="var(--red)"/><text x="${sx + 10}" y="${sy - 8}" font-size="11" fill="var(--red)" font-weight="700">${T("现状", "status quo")}</text>
      <text x="220" y="282" text-anchor="middle" font-size="10.5" fill="var(--muted)">${T("两个议题维度；每个提案都能被某个多数击败", "Two issue dimensions; every proposal can be beaten by some majority")}</text>
    </svg>`;
    body.innerHTML = `
      <div class="demo-block">
        <div class="demo-row" style="flex-wrap:wrap;gap:10px;align-items:center">
          <label class="demo-label" style="margin:0">${T("选民人数", "Voters")} <b id="${P}nv">${voters.length}</b></label>
          <input class="demo-slider" style="max-width:220px" type="range" min="5" max="15" step="1" value="${voters.length}" id="${P}nv-in" />
          <button class="demo-btn" id="${P}rand">${T("🎲 随机理想点", "🎲 Randomize ideal points")}</button>
          <button class="demo-btn ${twoD ? "active" : ""}" id="${P}2d">${T("二维：麦凯尔维混沌", "Two dimensions: McKelvey chaos")}</button>
        </div>
        <div class="demo-meta">${T("理想点", "Ideal points")}${T("：", ": ")}${[...voters].sort((a, b) => a - b).map((v) => fmt(v)).join(", ")}</div>
      </div>
      ${twoD ? `
      <div class="demo-grid">
        <div class="demo-block">${svg2}</div>
        <div class="demo-block">
          <label class="demo-label">${T("议程设置者的游戏", "The agenda-setter's game")}</label>
          <div class="demo-btns"><button class="demo-btn" id="${P}agenda">${T("再提一个能击败现状的提案", "Propose something that beats the status quo")}</button><button class="demo-btn" id="${P}reset2">${T("重置到重心附近", "Reset near the centroid")}</button></div>
          <div class="demo-log" id="${P}log2" style="margin-top:10px">
            <div>${T("三个选民、两个维度、欧氏距离偏好。任意现状点，都能找到一个被 2 人偏好的新提案——而且可以越走越远。走了 ", "Three voters, two dimensions, Euclidean preferences. From any status quo there is a proposal two of three prefer — and it can drift ever farther out. Steps so far: ")}<b>${sqPath.length}</b>${T(" 步，离重心 ", ", distance from centroid ")}<b>${fmt(dist2(sq, cen), 2)}</b>${T("。一维时中位数是终点；二维时没有终点，谁控制议程谁决定结果（阶段 5.4 的议程设置者）。", ". In one dimension the median is the endpoint; in two there is no endpoint — whoever controls the agenda decides the outcome.")}</div>
          </div>
        </div>
      </div>` : `
      <div class="demo-block">${svg1}</div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">L ${T("的位置", "position")} = <b id="${P}pl">${fmt(posL)}</b></label>
          <input class="demo-slider" type="range" min="0" max="10" step="0.1" value="${posL}" id="${P}pl-in" />
          <label class="demo-label">R ${T("的位置", "position")} = <b id="${P}pr">${fmt(posR)}</b></label>
          <input class="demo-slider" type="range" min="0" max="10" step="0.1" value="${posR}" id="${P}pr-in" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("最优反应", "Best responses")}</label>
          <div class="demo-log">
            <div>${T("给定 R 在 ", "Given R at ")}${fmt(posR)}${T("，L 的最优位置是 ", ", L's best position is ")}<b>${fmt(brL)}</b>${T("；给定 L 在 ", "; given L at ")}${fmt(posL)}${T("，R 的最优位置是 ", ", R's best position is ")}<b>${fmt(brR)}</b>${T("。", ".")}</div>
            <div class="${Math.abs(posL - med) < 0.05 && Math.abs(posR - med) < 0.05 ? "ok" : "warn"}">${Math.abs(posL - med) < 0.05 && Math.abs(posR - med) < 0.05 ? T("两人都站在中位数上——没有人能靠移动多拿一票：这就是均衡。", "Both stand at the median — nobody gains a vote by moving: equilibrium.") : T("还有人能靠移动多拿票。点“走一步”看谁往哪挪。", "Someone can still gain by moving. Click “step” to watch.")}</div>
          </div>
          <div class="demo-btns" style="margin-top:10px"><button class="demo-btn" id="${P}step">${T("▶ 最优反应走一步", "▶ One best-response step")}</button><button class="demo-btn" id="${P}run">${T("▶▶ 一直走到收敛", "▶▶ Run to convergence")}</button></div>
        </div>
      </div>`}`;
    body.querySelector(`#${P}nv-in`).addEventListener("input", (e) => {
      const n = +e.target.value;
      while (voters.length < n) voters.push(Math.round(Math.random() * 100) / 10);
      voters.length = n; renderTab2();
    });
    body.querySelector(`#${P}rand`).addEventListener("click", () => { voters = voters.map(() => Math.round(Math.random() * 100) / 10); renderTab2(); });
    body.querySelector(`#${P}2d`).addEventListener("click", () => { twoD = !twoD; renderTab2(); });
    if (twoD) {
      body.querySelector(`#${P}agenda`).addEventListener("click", () => { agendaStep(); renderTab2(); });
      body.querySelector(`#${P}reset2`).addEventListener("click", () => { sq = [0.5, 0.45]; sqPath = []; renderTab2(); });
    } else {
      body.querySelector(`#${P}pl-in`).addEventListener("input", (e) => { posL = +e.target.value; renderTab2(); });
      body.querySelector(`#${P}pr-in`).addEventListener("input", (e) => { posR = +e.target.value; renderTab2(); });
      let turn = Math.abs(posL - med) >= Math.abs(posR - med) ? "L" : "R";
      const step = () => {
        if (turn === "L") posL = bestResponse("L", posR); else posR = bestResponse("R", posL);
        turn = turn === "L" ? "R" : "L";
      };
      body.querySelector(`#${P}step`).addEventListener("click", () => { step(); renderTab2(); });
      body.querySelector(`#${P}run`).addEventListener("click", () => {
        let i = 0;
        const tick = () => { step(); renderTab2(); if (++i < 12 && (Math.abs(posL - med) > 0.05 || Math.abs(posR - med) > 0.05)) setTimeout(tick, 450); };
        tick();
      });
    }
    paintStats();
  }

  // ---------- 页 ③：二次方投票 ----------
  function qvCompute() {
    // 每个身份：max u·v − v²  ⇒ v = u/2（若有预算 B，|v| ≤ √B）
    const rows = [];
    intens.forEach((u, i) => {
      const k = sybil.who === i ? sybil.k : 1;
      let v = u / 2;
      if (budget > 0) v = Math.sign(v) * Math.min(Math.abs(v), Math.sqrt(budget));
      rows.push({ i, u, k, vEach: v, vTot: v * k, cost: v * v * k });
    });
    const qvSum = rows.reduce((s, r) => s + r.vTot, 0);
    const majYes = rows.reduce((s, r) => s + (r.u > 0 ? r.k : 0), 0), majNo = rows.reduce((s, r) => s + (r.u < 0 ? r.k : 0), 0);
    const util = intens.reduce((s, u) => s + u, 0); // 真实福利：分身不改变真实的人
    const utilSybilFree = util;
    return { rows, qvSum, majYes, majNo, util: utilSybilFree };
  }
  function renderTab3() {
    const Q = qvCompute();
    const sign = (x) => (x > 0 ? T("赞成", "Yes") : x < 0 ? T("反对", "No") : T("平局", "Tie"));
    const cls = (x, ref) => (Math.sign(x) === Math.sign(ref) ? "ok" : "bad");
    const trs = Q.rows.map((r) => `<tr><th>${T("选民", "Voter")} ${r.i + 1}${r.k > 1 ? ` <span class="pill bad">×${r.k} ${T("分身", "Sybil")}</span>` : ""}</th><td><input class="pm-in" type="number" step="1" min="-20" max="20" data-u="${r.i}" value="${r.u}" aria-label="intensity" /></td><td>${r.u > 0 ? "+1" : r.u < 0 ? "−1" : "0"}${r.k > 1 ? ` → ${r.u > 0 ? "+" : "−"}${r.k}` : ""}</td><td>${fmt(r.vEach, 2)}${r.k > 1 ? ` × ${r.k} = <b>${fmt(r.vTot, 2)}</b>` : ""}</td><td>${fmt(r.cost, 2)}</td></tr>`).join("");
    const maxAbs = Math.max(1, ...Q.rows.map((r) => Math.abs(r.vTot)));
    const bars = Q.rows.map((r) => `<div class="bar2"><span class="lab">${T("选民", "Voter")} ${r.i + 1}</span><div class="track"><div class="fill" style="width:${(Math.abs(r.vTot) / maxAbs) * 100}%;background:${r.vTot >= 0 ? "var(--green)" : "var(--red)"}"></div></div><span class="val">${r.vTot >= 0 ? "+" : ""}${fmt(r.vTot, 2)}</span></div>`).join("");
    body.innerHTML = `
      <div class="demo-block">
        <div class="demo-row" style="flex-wrap:wrap;gap:10px;align-items:center">
          <label class="demo-label" style="margin:0">${T("选民人数", "Voters")} <b>${intens.length}</b></label>
          <input class="demo-slider" style="max-width:200px" type="range" min="3" max="6" step="1" value="${intens.length}" id="${P}nq" />
          <label class="demo-label" style="margin:0">${T("每人积分预算（0 = 不限）", "Credit budget per identity (0 = none)")} <b>${budget || "∞"}</b></label>
          <input class="demo-slider" style="max-width:200px" type="range" min="0" max="30" step="1" value="${budget}" id="${P}bud" />
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("强度 u（正 = 赞成、负 = 反对；单位：愿付的积分）。每个身份选 v 使 u·v − v² 最大 ⇒ v = u/2，花 v² 积分", "Intensity u (positive = yes, negative = no; in credits). Each identity picks v to maximize u·v − v² ⇒ v = u/2, paying v² credits")}</label>
          <table class="pm"><tr><th></th><th>u</th><th>${T("一人一票", "1p1v")}</th><th>${T("QV 票数 v", "QV votes v")}</th><th>${T("花费 v²", "Cost v²")}</th></tr>${trs}</table>
          <div class="demo-btns" style="margin-top:10px">
            <label class="demo-label" style="margin:0">${T("女巫攻击：让选民", "Sybil attack: split voter")}</label>
            <select class="pm-in" id="${P}who" style="width:auto">${intens.map((_, i) => `<option value="${i}" ${sybil.who === i ? "selected" : ""}>${i + 1}</option>`).join("")}</select>
            <label class="demo-label" style="margin:0">${T("拆成", "into")}</label>
            <select class="pm-in" id="${P}k" style="width:auto">${[1, 2, 3, 5, 10].map((k) => `<option value="${k}" ${sybil.k === k ? "selected" : ""}>${k}</option>`).join("")}</select>
            <label class="demo-label" style="margin:0">${T("个身份", "identities")}</label>
            <button class="demo-btn" id="${P}nosyb">${T("撤销分身", "Undo Sybil")}</button>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("买到的票（净）", "Votes bought (net)")}</label>
          ${bars}
          <div class="demo-log" style="margin-top:10px">
            <div>${T("功利最优（真实强度之和 ", "Utilitarian optimum (sum of true intensities ")}${Q.util > 0 ? "+" : ""}${fmt(Q.util, 1)}${T("）：", "): ")}<b>${sign(Q.util)}</b></div>
            <div class="${cls(Q.majYes - Q.majNo, Q.util)}">${T("一人一票（", "One person, one vote (")}${Q.majYes}${T(" 赞成 : ", " yes : ")}${Q.majNo}${T(" 反对）：", " no): ")}<b>${sign(Q.majYes - Q.majNo)}</b></div>
            <div class="${cls(Q.qvSum, Q.util)}">${T("二次方投票（净票 ", "Quadratic voting (net votes ")}${Q.qvSum > 0 ? "+" : ""}${fmt(Q.qvSum, 2)}${T("）：", "): ")}<b>${sign(Q.qvSum)}</b>${sybil.k > 1 ? T("——注意：分身的票数被算了进去，但真实福利没变。", " — note: Sybil votes are counted, but real welfare has not changed.") : ""}</div>
            ${sybil.k > 1 ? `<div class="bad">${T("分身把 ", "Splitting turns ")}${fmt(intens[sybil.who] / 2, 2)}${T(" 票变成了 ", " votes into ")}${fmt(Q.rows[sybil.who].vTot, 2)}${T(" 票，总花费只有 ", " votes for a total cost of only ")}${fmt(Q.rows[sybil.who].cost, 2)}${T(" 积分；若用单一身份买这么多票要花 ", " credits; buying that many votes with one identity would cost ")}${fmt(Q.rows[sybil.who].vTot ** 2, 2)}${T(" 积分。二次方规则的代价是“身份”——这正是阶段 18.4 的问题。", " credits. The quadratic rule's price is identity — exactly the problem of Sybil resistance.")}</div>` : ""}
          </div>
        </div>
      </div>`;
    body.querySelector(`#${P}nq`).addEventListener("input", (e) => { const n = +e.target.value; while (intens.length < n) intens.push([3, -2, 6, -5][intens.length % 4]); intens.length = n; if (sybil.who >= n) sybil = { who: -1, k: 1 }; renderTab3(); });
    body.querySelector(`#${P}bud`).addEventListener("input", (e) => { budget = +e.target.value; renderTab3(); });
    body.querySelectorAll("input[data-u]").forEach((inp) => inp.addEventListener("change", () => { intens[+inp.dataset.u] = Math.max(-20, Math.min(20, Math.round(+inp.value) || 0)); renderTab3(); }));
    const who = body.querySelector(`#${P}who`), kk = body.querySelector(`#${P}k`);
    const setSyb = () => { sybil = { who: +who.value, k: +kk.value }; renderTab3(); };
    who.addEventListener("change", setSyb); kk.addEventListener("change", setSyb);
    body.querySelector(`#${P}nosyb`).addEventListener("click", () => { sybil = { who: -1, k: 1 }; renderTab3(); });
    paintStats();
  }

  // ---------- 统计条 ----------
  function paintStats() {
    const R = computeAll();
    const Q = qvCompute();
    const med = median();
    const sign = (x) => (x > 0 ? T("赞成", "Yes") : x < 0 ? T("反对", "No") : T("平局", "Tie"));
    stats.innerHTML = `
      <div class="stat"><div class="k">${T("七种规则 → 不同赢家数", "7 rules → distinct winners")}</div><div class="v ${R.distinct > 1 ? "neg" : "pos"}">${R.distinct}</div></div>
      <div class="stat"><div class="k">${T("孔多塞赢家", "Condorcet winner")}</div><div class="v acc">${R.cw >= 0 ? nm(R.cw) : T("无（循环）", "none (cycle)")}</div></div>
      <div class="stat"><div class="k">${T("中位选民位置", "Median voter position")}</div><div class="v">${fmt(med)}</div></div>
      <div class="stat"><div class="k">${T("QV / 一人一票 / 功利最优", "QV / 1p1v / utilitarian")}</div><div class="v ${Math.sign(Q.qvSum) === Math.sign(Q.util) ? "pos" : "neg"}">${sign(Q.qvSum)} / ${sign(Q.majYes - Q.majNo)} / ${sign(Q.util)}</div></div>`;
  }

  // ---------- 切页 ----------
  root.querySelectorAll(`#${P}tabs button`).forEach((btn) => btn.addEventListener("click", () => {
    tab = +btn.dataset.tab;
    root.querySelectorAll(`#${P}tabs button`).forEach((b) => b.classList.toggle("on", b === btn));
    if (tab === 1) renderTab1(); else if (tab === 2) renderTab2(); else renderTab3();
  }));
  renderTab1();
}
