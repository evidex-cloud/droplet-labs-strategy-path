// 交互演示：肾脏交换沙盘——随机生成 n 对“患者–供者”，按血型规则 + 组织交叉配型算出兼容图，
// 用位掩码动态规划精确求出最多移植数（2 环 / 2+3 环 / 加一位利他供者的非同步链），
// 并模拟“医院把容易配的对子留在院内”会让总移植数掉多少（Ashlagi–Roth 的医院激励问题）。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 参数 ----------
  let n = 6;
  let mode = "c2"; // c2 | c3 | chain
  let withhold = false;
  let seed = 25;

  // 美国大致血型频率（约）：O 45%、A 40%、B 11%、AB 4%
  const TYPES = ["O", "A", "B", "AB"];
  const FREQ = [0.45, 0.4, 0.11, 0.04];
  const bloodOK = (donor, patient) => donor === "O" || donor === patient || patient === "AB";

  // 可复现的伪随机
  function rng(s) {
    let x = (s * 2654435761) >>> 0 || 1;
    return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; };
  }
  const pick = (r) => { const u = r(); let acc = 0; for (let i = 0; i < 4; i++) { acc += FREQ[i]; if (u < acc) return TYPES[i]; } return "AB"; };

  let pairs = [], edges = [], altruist = null;
  let bank = [], bankX = [], bankAlt = null; // 一批固定抽好的 12 对；n 只决定取前几对

  function generateBank() {
    const r = rng(seed * 101 + 13);
    for (let k = 0; k < 12; k++) r(); // 预热
    bank = [];
    let guard = 0;
    while (bank.length < 12 && guard++ < 4000) {
      const p = pick(r), d = pick(r);
      const sens = r() < 0.25 ? 0.8 : 0.1; // 约 1/4 的患者是高敏患者
      const ownX = r() < sens;             // 与自家供者交叉配型阳性？
      if (bloodOK(d, p) && !ownX) continue;  // 自家就能移植的，不进交换池
      bank.push({ p, d, sens, ownX });
    }
    // 每对患者对每位外来供者的交叉配型（患者敏感度决定阳性概率）
    bankX = bank.map((pj) => bank.map(() => r() < pj.sens));
    bankAlt = { d: pick(r), x: bank.map((pj) => r() < pj.sens) };
  }

  function generate() {
    pairs = bank.slice(0, n).map((b, i) => ({ ...b, i, hosp: i % 2 }));
    edges = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      if (i !== j && bloodOK(pairs[i].d, pairs[j].p) && !bankX[j][i]) edges.push([i, j]);
    }
    altruist = { d: bankAlt.d, x: bankAlt.x.slice(0, n) };
  }

  const adj = () => { const A = Array.from({ length: n }, () => new Set()); for (const [i, j] of edges) A[i].add(j); return A; };

  // ---------- 精确求解：位掩码 DP ----------
  // f(mask) = 只用长度 ≤ L 的环、在 mask 内最多能移植多少；h(mask, last) = 链尾供者 last 还能继续接多少 + 之后的环
  function solve(nodeSet, maxLen, useChain) {
    const A = adj();
    const inSet = (i) => nodeSet.includes(i);
    const fm = new Map(), fc = new Map();
    const lowest = (mask) => { let i = 0; while (!((mask >> i) & 1)) i++; return i; };
    function cyclesAt(a, mask) {
      const out = [];
      for (const b of A[a]) {
        if (b <= a || !((mask >> b) & 1)) continue;
        if (A[b].has(a)) out.push([a, b]);
        if (maxLen >= 3) for (const c of A[b]) {
          if (c <= a || c === b || !((mask >> c) & 1)) continue;
          if (A[c].has(a)) out.push([a, b, c]);
        }
      }
      return out;
    }
    function f(mask) {
      if (mask === 0) return 0;
      if (fm.has(mask)) return fm.get(mask);
      const a = lowest(mask);
      let best = f(mask & ~(1 << a)), choice = null;
      for (const cyc of cyclesAt(a, mask)) {
        let m2 = mask; for (const v of cyc) m2 &= ~(1 << v);
        const val = cyc.length + f(m2);
        if (val > best) { best = val; choice = cyc; }
      }
      fm.set(mask, best); fc.set(mask, choice);
      return best;
    }
    const hm = new Map(), hc = new Map();
    const altOK = (j) => inSet(j) && bloodOK(altruist.d, pairs[j].p) && !altruist.x[j];
    function h(mask, last) {
      const key = mask * 16 + (last + 1);
      if (hm.has(key)) return hm.get(key);
      let best = f(mask), choice = -1; // 链在这里停下：尾供者的肾进等待名单
      for (let j = 0; j < n; j++) {
        if (!((mask >> j) & 1)) continue;
        const ok = last < 0 ? altOK(j) : A[last].has(j);
        if (!ok) continue;
        const val = 1 + h(mask & ~(1 << j), j);
        if (val > best) { best = val; choice = j; }
      }
      hm.set(key, best); hc.set(key, choice);
      return best;
    }
    let mask = 0; for (const i of nodeSet) mask |= 1 << i;
    const chain = [];
    let total;
    if (useChain) {
      total = h(mask, -1);
      let last = -1, m = mask;
      for (;;) { const j = hc.get(m * 16 + (last + 1)); if (j === undefined || j < 0) break; chain.push(j); m &= ~(1 << j); last = j; }
      mask = m;
      f(mask);
    } else total = f(mask);
    const cycles = [];
    let m = mask;
    while (m) { const c = fc.get(m); if (c) { cycles.push(c); for (const v of c) m &= ~(1 << v); } else m &= ~(1 << lowest(m)); }
    return { total, cycles, chain };
  }

  // ---------- 界面骨架 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🫘 肾脏交换沙盘：不能用钱的市场，靠环和链清算", "🫘 Kidney-exchange sandbox: clearing a market with cycles and chains instead of prices")}</div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("患者–供者对数 n =", "Patient–donor pairs n =")} <b id="kx-n">${n}</b></label>
          <input class="demo-slider" type="range" min="4" max="12" step="1" value="${n}" id="kx-n-in" />
          <div class="demo-row">
            <div class="demo-seg" id="kx-mode">
              <button class="on" data-m="c2">${T("只许 2 环", "2-cycles only")}</button>
              <button data-m="c3">${T("2 环 + 3 环", "2- and 3-cycles")}</button>
              <button data-m="chain">${T("+ 一位利他供者（链）", "+ one altruistic donor (chain)")}</button>
            </div>
          </div>
          <div class="demo-btns">
            <button class="demo-btn" id="kx-regen">${T("重新抽一批对子", "Draw a new batch of pairs")}</button>
            <button class="demo-btn" id="kx-withhold">${T("医院留私：容易配的对子不提交", "Hospitals withhold easy pairs")}</button>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("兼容图（箭头 i→j：第 i 对的供者能给第 j 对的患者）", "Compatibility graph (arrow i→j: pair i's donor can give to pair j's patient)")}</label>
          <div id="kx-svg"></div>
        </div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("对子", "Pairs")}</div><div class="v" id="kx-s-pairs">–</div></div>
        <div class="stat"><div class="k">${T("兼容边", "Compatible edges")}</div><div class="v" id="kx-s-edges">–</div></div>
        <div class="stat"><div class="k">${T("移植数", "Transplants")}</div><div class="v acc" id="kx-s-tx">–</div></div>
        <div class="stat"><div class="k">${T("O 型患者被匹配比例", "O patients matched")}</div><div class="v" id="kx-s-o">–</div></div>
        <div class="stat"><div class="k">${T("链长", "Chain length")}</div><div class="v" id="kx-s-chain">–</div></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("清算结果", "Clearing result")}</label>
        <div class="demo-log" id="kx-log"></div>
      </div>
      <p class="demo-tip">${T(
        "先把 n 从 4 拖到 12，看<strong>移植数比对子数长得更快</strong>——这就是市场厚度：多一个对子，不只多一个患者，还多出一条条可能的边。然后切到“2 环 + 3 环”，看被新加进来的往往是谁（多半是 O 型患者或高敏患者）；再加一位利他供者，看链怎么伸到任何环都碰不到的对子。最后按“医院留私”：两家医院各自先把容易配的对子在院内做掉，只把难配的送进公共池——总移植数掉了多少？这就是 Ashlagi–Roth 的医院激励问题。",
        "First drag n from 4 to 12 and watch <strong>transplants grow faster than the number of pairs</strong> — that is market thickness: each new pair adds not just one patient but many potential edges. Then switch to “2- and 3-cycles” and see who gets added (usually an O patient or a highly sensitized one). Add one altruistic donor and watch the chain reach pairs no cycle could touch. Finally press “Hospitals withhold easy pairs”: two hospitals each match their easy pairs in-house and send only the hard ones to the shared pool — how many transplants disappear? That is the Ashlagi–Roth hospital-incentive problem."
      )}</p>
    </div>`;

  // ---------- 绘图 ----------
  function drawGraph(res, hidden) {
    const W = 380, H = 380, cx = 190, cy = 190, R = n <= 6 ? 110 : 135, r = n <= 8 ? 24 : 20;
    const pos = pairs.map((_, i) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / n; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
    const status = Array(n).fill("none");
    const inCycle = new Set();
    res.cycles.forEach((c) => c.forEach((v) => { status[v] = "cycle"; inCycle.add(v); }));
    res.chain.forEach((v) => { status[v] = "chain"; });
    hidden.forEach((v) => { status[v] = "hidden"; });
    const chosen = new Set();
    for (const c of res.cycles) for (let k = 0; k < c.length; k++) chosen.add(c[k] + ">" + c[(k + 1) % c.length]);
    for (let k = 0; k + 1 < res.chain.length; k++) chosen.add(res.chain[k] + ">" + res.chain[k + 1]);

    const arrow = (i, j, cls) => {
      const [x1, y1] = pos[i], [x2, y2] = pos[j];
      const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      // 向右侧微弯，让 i→j 与 j→i 分开
      const bend = 0.16 * L;
      const mx = (x1 + x2) / 2 - uy * bend, my = (y1 + y2) / 2 + ux * bend;
      const sx = x1 + ux * (r + 2), sy = y1 + uy * (r + 2);
      const ex = x2 - ux * (r + 7), ey = y2 - uy * (r + 7);
      const strong = cls !== "faint";
      const color = cls === "cycle" ? "var(--orange)" : cls === "chain" ? "var(--green)" : "var(--line)";
      return `<path d="M${sx.toFixed(1)} ${sy.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${strong ? 2.6 : 1}" opacity="${strong ? 1 : 0.9}" marker-end="url(#kxArrow${strong ? (cls === "chain" ? "G" : "O") : "F"})"/>`;
    };
    const parts = [];
    for (const [i, j] of edges) {
      if (status[i] === "hidden" || status[j] === "hidden") continue;
      if (!chosen.has(i + ">" + j)) parts.push(arrow(i, j, "faint"));
    }
    for (const [i, j] of edges) {
      if (chosen.has(i + ">" + j)) parts.push(arrow(i, j, status[j] === "chain" && status[i] === "chain" ? "chain" : "cycle"));
    }
    // 利他供者
    let altSvg = "";
    if (mode === "chain") {
      const ax = 40, ay = 40;
      altSvg += `<circle cx="${ax}" cy="${ay}" r="18" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/>`;
      altSvg += `<text x="${ax}" y="${ay - 2}" text-anchor="middle" font-size="9" fill="var(--ink)">${T("利他", "Altru.")}</text>`;
      altSvg += `<text x="${ax}" y="${ay + 9}" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">${altruist.d}</text>`;
      if (res.chain.length) {
        const [x2, y2] = pos[res.chain[0]];
        const dx = x2 - ax, dy = y2 - ay, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
        altSvg += `<line x1="${(ax + ux * 20).toFixed(1)}" y1="${(ay + uy * 20).toFixed(1)}" x2="${(x2 - ux * (r + 7)).toFixed(1)}" y2="${(y2 - uy * (r + 7)).toFixed(1)}" stroke="var(--green)" stroke-width="2.6" marker-end="url(#kxArrowG)"/>`;
        // 链尾 → 等待名单
        const last = res.chain[res.chain.length - 1];
        const [lx, ly] = pos[last];
        const tx = lx > cx ? W - 8 : 8, anchor = lx > cx ? "end" : "start";
        const ty = ly > cy ? H - 10 : 22;
        altSvg += `<line x1="${lx.toFixed(1)}" y1="${(ly + (ly > cy ? r + 2 : -(r + 2))).toFixed(1)}" x2="${(lx > cx ? lx + 18 : lx - 18).toFixed(1)}" y2="${(ly > cy ? ly + 50 : ly - 50).toFixed(1)}" stroke="var(--green)" stroke-width="1.6" stroke-dasharray="4 3"/>`;
        altSvg += `<text x="${tx}" y="${ty}" text-anchor="${anchor}" font-size="9.5" fill="var(--green)">${T("链尾供者 → 等待名单", "Last donor → waiting list")}</text>`;
      } else {
        altSvg += `<text x="${ax + 24}" y="${ay + 4}" font-size="9.5" fill="var(--muted)">${T("与谁都不兼容 → 直接给等待名单", "compatible with nobody → gives to the list")}</text>`;
      }
    }
    const nodes = pairs.map((p, i) => {
      const [x, y] = pos[i];
      const st = status[i];
      const stroke = st === "cycle" ? "var(--orange)" : st === "chain" ? "var(--green)" : st === "hidden" ? "var(--line)" : "var(--red)";
      const fill = st === "cycle" ? "var(--orange-soft)" : st === "chain" ? "var(--green-soft)" : st === "hidden" ? "var(--surface-2)" : "var(--red-soft)";
      const op = st === "hidden" ? 0.45 : 1;
      return `<g opacity="${op}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>` +
        `<text x="${x.toFixed(1)}" y="${(y - 4).toFixed(1)}" text-anchor="middle" font-size="${r > 20 ? 10 : 9}" fill="var(--ink)" font-weight="700">${i + 1}${p.sens > 0.5 ? "*" : ""} ${T("患", "P")} ${p.p}</text>` +
        `<text x="${x.toFixed(1)}" y="${(y + 9).toFixed(1)}" text-anchor="middle" font-size="${r > 20 ? 10 : 9}" fill="var(--muted)">${T("供", "D")} ${p.d}${withhold ? (p.hosp ? " ·乙" : " ·甲") : ""}</text></g>`;
    }).join("");
    const legend = `<g font-size="9.5"><rect x="8" y="${H - 34}" width="10" height="10" rx="2" fill="var(--orange-soft)" stroke="var(--orange)"/><text x="22" y="${H - 26}" fill="var(--muted)">${T("环", "cycle")}</text>` +
      `<rect x="60" y="${H - 34}" width="10" height="10" rx="2" fill="var(--green-soft)" stroke="var(--green)"/><text x="74" y="${H - 26}" fill="var(--muted)">${T("链", "chain")}</text>` +
      `<rect x="112" y="${H - 34}" width="10" height="10" rx="2" fill="var(--red-soft)" stroke="var(--red)"/><text x="126" y="${H - 26}" fill="var(--muted)">${T("未匹配", "unmatched")}</text>` +
      `<text x="8" y="${H - 8}" fill="var(--muted)">${T("* = 高敏患者（多数供者交叉配型阳性）", "* = highly sensitized patient (positive crossmatch with most donors)")}</text></g>`;
    root.querySelector("#kx-svg").innerHTML = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif" style="width:100%;max-width:${W}px;display:block;margin:0 auto">
      <defs>
        <marker id="kxArrowF" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 Z" fill="var(--line)"/></marker>
        <marker id="kxArrowO" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 Z" fill="var(--orange)"/></marker>
        <marker id="kxArrowG" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 Z" fill="var(--green)"/></marker>
      </defs>${parts.join("")}${altSvg}${nodes}${legend}</svg>`;
  }

  // ---------- 文字解释 ----------
  function whyUnmatched(i, A, matchedSet) {
    const p = pairs[i];
    const donorsO = pairs.filter((q, j) => j !== i && q.d === "O").length;
    const inbound = pairs.filter((q, j) => j !== i && A[j].has(i)).length;
    const outbound = A[i].size;
    if (p.p === "O" && donorsO === 0) return T("O 型患者只能接受 O 型肾，而池里没有别的 O 型供者。", "an O patient can only take an O kidney, and the pool has no other O donor.");
    if (p.p === "O" && inbound === 0) return T("O 型患者：池里的 O 型供者都和他交叉配型阳性。", "O patient: every O donor in the pool is crossmatch-positive with them.");
    if (p.sens > 0.5 && inbound === 0) return T("高敏患者：和池里每一位供者都交叉配型阳性——需要更大的池。", "highly sensitized: crossmatch-positive with every donor in the pool — needs a bigger pool.");
    if (inbound === 0) return T("没有任何供者能给这位患者（血型或交叉配型）。", "no donor in the pool can give to this patient (blood type or crossmatch).");
    if (outbound === 0) return T("有人能给他，但他家的供者（" + p.d + " 型）给不了任何人——只有链能救他。", "someone can give to them, but their own donor (type " + p.d + ") can give to nobody — only a chain can reach them.");
    if (inbound > 0 && outbound > 0) return T("能给他的人，他家供者回赠不了；能收他家肾的人，又给不了他——缺一个闭合的环（更长的环或链才够）。", "those who can give to them cannot be repaid by their donor, and those their donor can give to cannot give back — no closed cycle of the allowed length (a longer cycle or a chain would do it).");
    return T("在当前规则下没有能闭合的环。", "no cycle closes under the current rule.");
  }

  function paint() {
    root.querySelector("#kx-n").textContent = n;
    root.querySelector("#kx-withhold").classList.toggle("active", withhold);
    const A = adj();
    const maxLen = mode === "c2" ? 2 : 3;
    const useChain = mode === "chain";
    const all = pairs.map((_, i) => i);
    const full = solve(all, maxLen, useChain);
    let res = full, hidden = [], internal = [], lines = [];

    if (withhold) {
      // 每家医院先在院内做掉自己能做的环，只把剩下的送进公共池
      const pool = [];
      for (const hsp of [0, 1]) {
        const mine = all.filter((i) => pairs[i].hosp === hsp);
        const inr = solve(mine, maxLen, false);
        const used = new Set(inr.cycles.flat());
        internal.push({ hsp, cycles: inr.cycles, count: inr.total });
        mine.forEach((i) => { if (used.has(i)) hidden.push(i); else pool.push(i); });
      }
      const pr = solve(pool, maxLen, useChain);
      const intCount = internal.reduce((s, x) => s + x.count, 0);
      res = { total: pr.total + intCount, cycles: pr.cycles, chain: pr.chain, poolOnly: pr.total, intCount };
    }

    // 统计
    const matched = new Set([...res.cycles.flat(), ...res.chain, ...hidden]);
    const oPat = pairs.filter((p) => p.p === "O");
    const oMatched = oPat.filter((p) => matched.has(p.i)).length;
    root.querySelector("#kx-s-pairs").textContent = n;
    root.querySelector("#kx-s-edges").textContent = edges.length;
    root.querySelector("#kx-s-tx").textContent = res.total + (useChain && res.chain.length ? T(" (+1 给名单)", " (+1 to list)") : "");
    root.querySelector("#kx-s-o").textContent = oPat.length ? `${oMatched}/${oPat.length}` : T("无 O 型患者", "no O patients");
    root.querySelector("#kx-s-chain").textContent = useChain ? String(res.chain.length) : "–";

    // 日志
    const name = (i) => `<b>${i + 1}</b>(${T("患", "P")}${pairs[i].p}/${T("供", "D")}${pairs[i].d})`;
    if (withhold) {
      for (const x of internal) {
        const hn = x.hsp ? T("医院乙", "Hospital B") : T("医院甲", "Hospital A");
        lines.push(`<div class="warn">${hn}${T("在院内自己做掉：", " matches in-house: ")}${x.cycles.length ? x.cycles.map((c) => c.map(name).join(" → ")).join(T("；", "; ")) : T("没有能在院内闭合的环", "no cycle closes inside")}${T("，共 ", " — ")}${x.count}${T(" 例。", " transplants.")}</div>`);
      }
      lines.push(`<div class="bad">${T("公共池只剩下难配的对子：池内 ", "The shared pool receives only the hard pairs: ")}${res.poolOnly}${T(" 例 + 院内 ", " in the pool + ")}${res.intCount}${T(" 例 = ", " in-house = ")}<b>${res.total}</b>${T("；若全部提交，本来能做 ", ". Had everyone submitted everything, the pool could do ")}<b>${full.total}</b>${T(" 例。", ".")}${full.total - res.total > 0 ? T("损失：", "Lost: ") + "<b>" + (full.total - res.total) + "</b>" + T(" 例——留私对每家医院都“理性”，对患者整体却是净损失。", " — withholding is “rational” for each hospital and a net loss for patients.") : T("这一批恰好没有损失——但只要院内能配的对子多起来（加大 n 或换一批），公共池就会被抽空。", "No loss in this batch — but as soon as hospitals have easy pairs to keep (raise n or draw again), the shared pool gets drained.")}</div>`);
    }
    if (res.cycles.length) {
      for (const c of res.cycles) {
        lines.push(`<div class="ok">${c.length === 2 ? T("2 环（两台手术同时进行）：", "2-cycle (two surgeries at once): ") : T("3 环（六间手术室同时开）：", "3-cycle (six operating rooms at once): ")}${c.map(name).join(" → ")} → ${c[0] + 1}</div>`);
      }
    }
    if (useChain) {
      if (res.chain.length) {
        lines.push(`<div class="ok">${T("利他链（可分批做，不必同步）：利他供者 ", "Altruistic chain (can be staged, not simultaneous): altruist ")}${altruist.d} → ${res.chain.map(name).join(" → ")} → ${T("等待名单", "waiting list")}${T("。链长 ", ". Length ")}${res.chain.length}${T("，链尾供者的肾再救一位名单患者。", "; the last donor's kidney goes to a patient on the deceased-donor list.")}</div>`);
      } else lines.push(`<div class="warn">${T("这位利他供者（", "This altruist (type ")}${altruist.d}${T(" 型）和池里的每位患者都不兼容，他的肾直接进等待名单。换一批对子再试。", ") is compatible with no patient in the pool; the kidney goes straight to the list. Draw another batch.")}</div>`);
    }
    const unmatched = all.filter((i) => !matched.has(i));
    for (const i of unmatched) lines.push(`<div class="bad">${T("未匹配 ", "Unmatched ")}${name(i)}${T("：", ": ")}${whyUnmatched(i, A, matched)}</div>`);
    if (!withhold && mode === "c2") {
      const c3 = solve(all, 3, false);
      if (c3.total > full.total) lines.push(`<div>${T("提示：允许 3 环可以再多做 ", "Hint: allowing 3-cycles would add ")}${c3.total - full.total}${T(" 例。", " transplants.")}</div>`);
    }
    if (n >= 4) {
      const dens = (edges.length / (n * (n - 1))).toFixed(2);
      lines.push(`<div>${T("边密度 ", "Edge density ")}${dens}${T("：n 个对子有 n(n−1) 条可能的边——对子翻倍，边约翻四倍。这就是厚度的算术。", ": n pairs have n(n−1) possible edges — double the pairs and you roughly quadruple the edges. That is the arithmetic of thickness.")}</div>`);
    }
    root.querySelector("#kx-log").innerHTML = lines.join("");
    drawGraph(res, hidden);
  }

  // ---------- 事件 ----------
  root.querySelector("#kx-n-in").addEventListener("input", (e) => { n = +e.target.value; generate(); paint(); });
  root.querySelectorAll("#kx-mode button").forEach((b) => b.addEventListener("click", () => {
    mode = b.dataset.m;
    root.querySelectorAll("#kx-mode button").forEach((x) => x.classList.toggle("on", x === b));
    paint();
  }));
  root.querySelector("#kx-regen").addEventListener("click", () => { seed = (seed * 7 + 3) % 1000 + 1; generateBank(); generate(); paint(); });
  root.querySelector("#kx-withhold").addEventListener("click", () => { withhold = !withhold; paint(); });

  generateBank();
  generate();
  paint();
}
