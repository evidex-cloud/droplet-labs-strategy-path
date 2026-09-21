// 交互演示：组合拍卖搭建台——两件物品 A、B，三个竞拍者，各自对 {A}、{B}、{AB} 有可编辑的估值。
// 四套机制并排比较：(1) 分开的二价拍卖（组合竞拍者面临暴露问题）、(2) VCG 组合拍卖（枚举全部分配、算枢纽支付）、
// (3) 简化 SMRA（每件物品一个时钟，逐轮上涨，竞拍者按“当前价格下最划算的包”出价，站上高位后不能撤）、
// (4) 核心选择（VCG-nearest：把 VCG 支付抬到“没有任何落选联盟能出更高价”的最低水平，穷举联盟）。
// 输出：分配、支付、效率、收入，以及暴露亏损 / 门槛问题 / VCG 收入塌陷等旗标。
const P = "pab-";
const ITEMS = ["A", "B"];
// bundle 位掩码：bit0 = A, bit1 = B（0 = 空、1 = A、2 = B、3 = AB）

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  const PRESETS = {
    exposure: { name: T("暴露问题", "Exposure problem"), v: [[20, 20, 100], [40, 40, 80], [0, 55, 55]],
      note: T("竞拍者 1 只想要整对（A、B 单件各值 20，一起值 100）；竞拍者 2 两件各值 40；竞拍者 3 只要 B、值 55。效率最高的分配是把整对给 1（100 > 40 + 55）。", "Bidder 1 wants the pair (20 for A or B alone, 100 together); bidder 2 values each at 40; bidder 3 wants only B, at 55. The efficient allocation gives the pair to bidder 1 (100 > 40 + 55).") },
    stranded: { name: T("暴露（搁浅版）", "Exposure (stranded)"), v: [[20, 20, 100], [40, 40, 80], [0, 85, 85]],
      note: T("同上，但竞拍者 3 对 B 的估值升到 85。现在分开卖更有效率（40 + 85 = 125 > 100）——组合竞拍者本不该赢，可他在时钟里先握住了 A，就再也放不下。", "Same as above, but bidder 3 now values B at 85. Selling separately is now efficient (40 + 85 = 125 > 100) — the package bidder should not win, yet once it leads on A inside the clock it cannot let go.") },
    threshold: { name: T("门槛问题", "Threshold problem"), v: [[0, 0, 90], [50, 0, 50], [0, 50, 50]],
      note: T("竞拍者 1 只对整对出价 90；两个小竞拍者各只要一件、各值 50。分开卖（50 + 50 = 100）比整对（90）更有效率，但两个小的必须“合力”压过 90。", "Bidder 1 bids only for the pair, at 90; two small bidders each want one item at 50. Selling separately (50 + 50 = 100) beats the package (90), but the two small bidders must jointly out-bid 90.") },
    substitutes: { name: T("替代品", "Substitutes"), v: [[60, 60, 70], [50, 30, 80], [30, 45, 75]],
      note: T("竞拍者 1 把 A、B 看成替代品（各值 60，两件一起只值 70——第二件几乎多余）。分开拍卖时他可能两件都赢下，为一个只值 70 的包付 95。", "Bidder 1 sees A and B as substitutes (60 each, only 70 together — the second one is nearly redundant). In separate auctions he may win both and pay 95 for a pair worth 70.") },
  };

  let preset = "exposure";
  let V = PRESETS.exposure.v.map((r) => [...r]); // V[i] = [vA, vB, vAB]
  let mech = "separate";
  let aggressive = true;
  let inc = 5;

  const fmt = (x) => (Number.isInteger(x) ? String(x) : (Math.round(x * 100) / 100).toFixed(2).replace(/\.?0+$/, ""));
  const bName = (b) => (b === 0 ? "—" : b === 3 ? "AB" : b === 1 ? "A" : "B");
  const val = (i, b) => (b === 0 ? 0 : b === 1 ? V[i][0] : b === 2 ? V[i][1] : V[i][2]);
  const who = (i) => T("竞拍者 ", "Bidder ") + (i + 1);

  // ---------- 通用：分配枚举与福利 ----------
  // 分配 = [bundleOf1, bundleOf2, bundleOf3]，位掩码互不重叠
  function allAllocations(active) {
    const out = [];
    const owners = [-1, 0, 1, 2];
    for (const a of owners) for (const b of owners) {
      if (a >= 0 && !active.includes(a)) continue;
      if (b >= 0 && !active.includes(b)) continue;
      const x = [0, 0, 0];
      if (a >= 0) x[a] |= 1;
      if (b >= 0) x[b] |= 2;
      out.push(x);
    }
    return out;
  }
  const welfare = (x) => x.reduce((s, b, i) => s + val(i, b), 0);
  function efficient(active) {
    let best = null, bw = -Infinity;
    for (const x of allAllocations(active)) { const w = welfare(x); if (w > bw + 1e-9) { bw = w; best = x; } }
    return { x: best, w: bw };
  }

  // ---------- (1) 分开的二价拍卖 ----------
  function separate() {
    const bids = V.map((v, i) => {
      const syn = v[2] - v[0] - v[1];
      if (aggressive && syn > 0) return [v[0] + syn / 2, v[1] + syn / 2, true];
      return [v[0], v[1], false];
    });
    const x = [0, 0, 0], pay = [0, 0, 0];
    const detail = [];
    ITEMS.forEach((it, k) => {
      const order = [0, 1, 2].map((i) => ({ i, b: bids[i][k] })).sort((p, q) => q.b - p.b || p.i - q.i);
      if (order[0].b <= 0) { detail.push({ item: it, winner: -1, price: 0, bids: order }); return; }
      x[order[0].i] |= (1 << k);
      pay[order[0].i] += order[1].b;
      detail.push({ item: it, winner: order[0].i, price: order[1].b, bids: order });
    });
    return { x, pay, detail, bids };
  }

  // ---------- (2) VCG ----------
  function vcg() {
    const eff = efficient([0, 1, 2]);
    const x = eff.x;
    const pay = [0, 1, 2].map((i) => {
      if (x[i] === 0) return 0;
      const others = [0, 1, 2].filter((j) => j !== i);
      const wWithout = efficient(others).w;
      const wOthersWith = others.reduce((s, j) => s + val(j, x[j]), 0);
      return wWithout - wOthersWith;
    });
    return { x, pay, w: eff.w };
  }

  // ---------- (4) 核心选择：VCG-nearest ----------
  function core() {
    const base = vcg();
    const x = base.x;
    const pay = [...base.pay];
    const winners = [0, 1, 2].filter((i) => x[i] > 0);
    const coalitions = [[], [0], [1], [2], [0, 1], [0, 2], [1, 2], [0, 1, 2]];
    // 联盟 S（含卖家）能阻止的条件：w(S) > Σ_{j∉S} p_j + Σ_{j∈S} v_j(x_j)
    const deficit = (S) => {
      const wS = efficient(S).w;
      const rhs = [0, 1, 2].reduce((s, j) => s + (S.includes(j) ? val(j, x[j]) : pay[j]), 0);
      return wS - rhs;
    };
    let raisedFrom = base.pay.reduce((s, p) => s + p, 0);
    for (let iter = 0; iter < 200; iter++) {
      let worst = null, wd = 1e-9;
      for (const S of coalitions) { const d = deficit(S); if (d > wd) { wd = d; worst = S; } }
      if (!worst) break;
      const targets = winners.filter((i) => !worst.includes(i) && pay[i] < val(i, x[i]) - 1e-9);
      if (!targets.length) break;
      const step = wd / targets.length;
      targets.forEach((i) => { pay[i] = Math.min(val(i, x[i]), pay[i] + step); });
    }
    const total = pay.reduce((s, p) => s + p, 0);
    return { x, pay, w: base.w, vcgPay: base.pay, raised: total - raisedFrom > 1e-9, blockers: coalitions.filter((S) => S.length && S.length < 3 && (efficient(S).w - [0, 1, 2].reduce((s, j) => s + (S.includes(j) ? val(j, x[j]) : base.pay[j]), 0)) > 1e-9) };
  }

  // ---------- (3) 简化 SMRA ----------
  function smra() {
    const price = [0, 0], holder = [-1, -1];
    const rounds = [];
    let r = 0;
    for (; r < 400; r++) {
      const newBids = [[], []]; // 每件物品本轮的新出价 {i, surplus}
      for (let i = 0; i < 3; i++) {
        // 我对每件物品的“买入价”：已是高位者用当前价，否则当前价 + 增量
        const cost = [0, 1].map((k) => (holder[k] === i ? price[k] : price[k] + inc));
        // 已站上高位的物品不能撤：基准是“只拿着手里这些”的剩余（可能为负），只考虑包含它们的包
        const held = (holder[0] === i ? 1 : 0) | (holder[1] === i ? 2 : 0);
        let bestB = held, bestS = val(i, held) - ((held & 1) ? cost[0] : 0) - ((held & 2) ? cost[1] : 0);
        for (let b = 1; b < 4; b++) {
          if ((b & held) !== held || b === held) continue;
          let c = 0; if (b & 1) c += cost[0]; if (b & 2) c += cost[1];
          const s = val(i, b) - c;
          if (s > bestS + 1e-9) { bestS = s; bestB = b; }
        }
        for (let k = 0; k < 2; k++) if ((bestB & (1 << k)) && holder[k] !== i) newBids[k].push({ i, s: bestS });
      }
      let any = false;
      for (let k = 0; k < 2; k++) {
        if (!newBids[k].length) continue;
        any = true;
        newBids[k].sort((p, q) => q.s - p.s || p.i - q.i);
        holder[k] = newBids[k][0].i;
        price[k] += inc;
      }
      rounds.push({ price: [...price], holder: [...holder], moved: [newBids[0].length > 0, newBids[1].length > 0] });
      if (!any) break;
    }
    const x = [0, 0, 0], pay = [0, 0, 0];
    for (let k = 0; k < 2; k++) if (holder[k] >= 0) { x[holder[k]] |= (1 << k); pay[holder[k]] += price[k]; }
    return { x, pay, rounds, price, holder };
  }

  // ---------- 结果评估与旗标 ----------
  function evaluate(res) {
    const eff = efficient([0, 1, 2]);
    const w = welfare(res.x);
    const revenue = res.pay.reduce((s, p) => s + p, 0);
    const surplus = [0, 1, 2].map((i) => val(i, res.x[i]) - res.pay[i]);
    return { w, wStar: eff.w, xStar: eff.x, effPct: eff.w > 0 ? (100 * w) / eff.w : 100, revenue, surplus };
  }

  // ---------- 渲染 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧩 组合拍卖搭建台：两件物品、三个竞拍者、四套规则", "🧩 Package auction builder: two items, three bidders, four rule sets")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("预设场景", "Preset scenarios")}</label>
        <div class="demo-btns" id="${P}presets">
          ${Object.entries(PRESETS).map(([k, p]) => `<button class="demo-btn ${k === preset ? "active" : ""}" data-preset="${k}">${p.name}</button>`).join("")}
        </div>
        <div class="demo-meta" id="${P}note"></div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("估值表（每格可改：该竞拍者对 {A}、{B}、{AB} 的估值）", "Valuations (editable: each bidder's value for {A}, {B}, {AB})")}</label>
          <div id="${P}vals"></div>
          <div class="demo-meta" id="${P}eff"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("机制", "Mechanism")}</label>
          <div class="demo-seg" id="${P}mech">
            <button data-m="separate" class="on">${T("分开二价", "Separate 2nd-price")}</button>
            <button data-m="vcg">${T("VCG 组合", "VCG package")}</button>
            <button data-m="smra">${T("SMRA", "SMRA")}</button>
            <button data-m="core">${T("核心选择", "Core-selecting")}</button>
          </div>
          <div id="${P}opts" style="margin-top:10px"></div>
          <div class="demo-meta" id="${P}mechnote"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("结果", "Outcome")}</label>
        <div id="${P}rounds"></div>
        <div id="${P}table"></div>
        <div class="stat-row">
          <div class="stat"><div class="k">${T("总福利", "Welfare")}</div><div class="v" id="${P}w">–</div></div>
          <div class="stat"><div class="k">${T("效率（占最优福利）", "Efficiency (vs. optimum)")}</div><div class="v" id="${P}effpct">–</div></div>
          <div class="stat"><div class="k">${T("卖家收入", "Seller revenue")}</div><div class="v acc" id="${P}rev">–</div></div>
          <div class="stat"><div class="k">${T("竞拍者总剩余", "Total bidder surplus")}</div><div class="v" id="${P}sur">–</div></div>
        </div>
        <div class="demo-log" id="${P}log" style="margin-top:12px"></div>
      </div>
      <p class="demo-tip">${T(
        "先载入“暴露问题”并跑<strong>分开二价</strong>：组合竞拍者要么整对都输掉（保守出价），要么赢下一件却亏钱（激进出价）。切到 <strong>VCG 组合</strong>，暴露问题消失、分配有效率——但看看卖家收入，再切到“门槛问题”看 VCG 的收入怎么塌到低于落选者的出价。<strong>核心选择</strong>就是真实拍卖用的折中：把支付抬到没有任何落选联盟能翻盘的最低水平。最后看 <strong>SMRA</strong> 的逐轮时钟：它没有门槛问题，却把暴露风险留给了竞拍者——载入“暴露（搁浅版）”，看组合竞拍者握着 A 眼睁睁看 B 涨走。",
        "Load “Exposure problem” and run <strong>Separate 2nd-price</strong>: the package bidder either loses the pair (cautious bids) or wins one piece at a loss (aggressive bids). Switch to <strong>VCG package</strong>: the exposure vanishes and the allocation is efficient — but check the seller's revenue, then load “Threshold problem” and watch VCG revenue collapse below what the losing bidder offered. <strong>Core-selecting</strong> is the compromise real auctions use: raise payments just enough that no losing coalition could top them. Finally watch the <strong>SMRA</strong> clock round by round: it has no threshold problem, but leaves the exposure risk with the bidders — load “Exposure (stranded)” and watch the package bidder, stuck holding A, lose B as its price climbs away."
      )}</p>
    </div>`;

  function paintVals() {
    const cell = (i, k) => `<td><input class="pm-in" data-i="${i}" data-k="${k}" value="${fmt(V[i][k])}" aria-label="value" /></td>`;
    root.querySelector(`#${P}vals`).innerHTML = `<table class="pm">
      <tr><th></th><th>{A}</th><th>{B}</th><th>{AB}</th><th>${T("类型", "Type")}</th></tr>
      ${[0, 1, 2].map((i) => {
        const syn = V[i][2] - V[i][0] - V[i][1];
        const typ = syn > 1e-9 ? `<span class="p1">${T("互补 +", "complements +")}${fmt(syn)}</span>` : syn < -1e-9 ? `<span class="p2">${T("替代 ", "substitutes ")}${fmt(syn)}</span>` : `<span style="color:var(--muted)">${T("可加", "additive")}</span>`;
        return `<tr><th>${who(i)}</th>${cell(i, 0)}${cell(i, 1)}${cell(i, 2)}<td>${typ}</td></tr>`;
      }).join("")}
    </table>`;
    root.querySelectorAll(`#${P}vals input`).forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value);
      if (!isFinite(v) || v < 0) { inp.value = fmt(V[+inp.dataset.i][+inp.dataset.k]); return; }
      V[+inp.dataset.i][+inp.dataset.k] = v;
      preset = null;
      root.querySelectorAll(`[data-preset]`).forEach((b) => b.classList.remove("active"));
      root.querySelector(`#${P}note`).textContent = T("自定义估值。", "Custom valuations.");
      paint();
    }));
    const eff = efficient([0, 1, 2]);
    const parts = [0, 1, 2].filter((i) => eff.x[i] > 0).map((i) => `${bName(eff.x[i])} → ${who(i)}`);
    root.querySelector(`#${P}eff`).innerHTML = `${T("效率最高的分配", "Efficient allocation")}${T("：", ": ")}<b>${parts.join(T("，", ", ")) || "—"}</b>${T("，总福利 ", ", welfare ")}<b>${fmt(eff.w)}</b>${T("（在 16 种分配里穷举）", " (found by enumerating all 16 allocations)")}`;
  }

  function paintOpts() {
    const box = root.querySelector(`#${P}opts`);
    const note = root.querySelector(`#${P}mechnote`);
    if (mech === "separate") {
      box.innerHTML = `<div class="demo-btns"><button class="demo-btn ${!aggressive ? "active" : ""}" data-agg="0">${T("互补型竞拍者保守出价（按单件估值）", "Complement bidders bid cautiously (stand-alone values)")}</button><button class="demo-btn ${aggressive ? "active" : ""}" data-agg="1">${T("互补型竞拍者激进出价（把协同价值平摊到两件）", "Complement bidders bid aggressively (split the synergy across items)")}</button></div>`;
      box.querySelectorAll("[data-agg]").forEach((b) => b.addEventListener("click", () => { aggressive = b.dataset.agg === "1"; paintOpts(); paintResult(); }));
      note.textContent = T("A、B 各开一场二价密封拍卖，互不知情。非互补型竞拍者按单件估值出价；互补型竞拍者必须猜要在每件上出多少——这就是暴露问题。", "A and B are sold in two independent second-price sealed-bid auctions. Non-complement bidders bid their stand-alone values; complement bidders must guess how much to bid on each piece — that is the exposure problem.");
    } else if (mech === "smra") {
      box.innerHTML = `<label class="demo-label">${T("每轮加价 = ", "Bid increment = ")}<b id="${P}incv">${inc}</b></label><input class="demo-slider" type="range" min="1" max="20" step="1" value="${inc}" id="${P}inc" />`;
      box.querySelector(`#${P}inc`).addEventListener("input", (e) => { inc = +e.target.value; box.querySelector(`#${P}incv`).textContent = inc; paintResult(); });
      note.textContent = T("两件物品同时开拍，逐轮加价。每轮每个竞拍者按“当前价格下最划算的包”对自己还没站上高位的物品出价；一旦成为某件的高位者，不能撤回——这正是暴露风险的来源。没有新出价则收盘。", "Both items open at once and rise in discrete rounds. Each round every bidder bids on the items in the bundle that is most profitable at current prices and that it does not already lead; a standing high bid cannot be withdrawn — which is where the exposure risk comes from. The auction closes when no new bids arrive.");
    } else if (mech === "vcg") {
      box.innerHTML = "";
      note.textContent = T("每个竞拍者一次性提交对 {A}、{B}、{AB} 的出价（说真话是占优策略）。拍卖人穷举 16 种分配挑福利最高的，每个赢家付“他给别人造成的代价”＝没有他时别人的最优福利 − 有他时别人得到的福利。", "Each bidder submits bids for {A}, {B} and {AB} at once (truth-telling is dominant). The auctioneer enumerates all 16 allocations, picks the welfare-maximizing one, and each winner pays the harm it imposes on others: the others' best welfare without it minus what they get with it.");
    } else {
      box.innerHTML = "";
      note.textContent = T("先算 VCG，再穷举 8 个竞拍者联盟：若某个联盟（加上卖家）能凑出比当前更高的总价值，就把不在该联盟里的赢家的支付平均抬高，直到没有联盟能翻盘。这是 Day–Milgrom 的“离 VCG 最近的核心点”。", "Start from VCG, then enumerate all 8 bidder coalitions: whenever a coalition (with the seller) could generate more value than the current outcome gives it, raise the payments of winners outside that coalition equally until no coalition can block. This is the Day–Milgrom “VCG-nearest core point.”");
    }
  }

  function paintResult() {
    let res, extra = "";
    if (mech === "separate") res = separate();
    else if (mech === "vcg") res = vcg();
    else if (mech === "smra") res = smra();
    else res = core();
    const ev = evaluate(res);

    // 轮次条（SMRA）
    const rbox = root.querySelector(`#${P}rounds`);
    if (mech === "smra") {
      const strip = (k) => res.rounds.map((rd, r) => `<div class="strip-cell ${rd.moved[k] ? (rd.holder[k] === 0 ? "on" : rd.holder[k] === 1 ? "win" : "lose") : ""}" title="${T("第 ", "Round ")}${r + 1}${T("：", ": ")}${ITEMS[k]} = ${fmt(rd.price[k])}${rd.holder[k] >= 0 ? T("，高位者 ", ", leader ") + who(rd.holder[k]) : ""}"></div>`).join("");
      const last = res.rounds.slice(-8).map((rd, j) => `r${res.rounds.length - Math.min(8, res.rounds.length) + j + 1} A${fmt(rd.price[0])}${rd.holder[0] >= 0 ? "(" + (rd.holder[0] + 1) + ")" : ""} B${fmt(rd.price[1])}${rd.holder[1] >= 0 ? "(" + (rd.holder[1] + 1) + ")" : ""}`).join(" · ");
      rbox.innerHTML = `
        <div style="display:flex;gap:8px;align-items:center"><span style="width:20px;font-size:12px;color:var(--muted)">A</span><div class="strip" style="margin:4px 0">${strip(0)}</div></div>
        <div style="display:flex;gap:8px;align-items:center"><span style="width:20px;font-size:12px;color:var(--muted)">B</span><div class="strip" style="margin:4px 0">${strip(1)}</div></div>
        <div class="demo-meta">${T("每格一轮；有颜色 = 该轮有人新出价（青 = 竞拍者 1 领先，绿 = 2，红 = 3）。共 ", "One cell per round; a colored cell means a new bid that round (teal = bidder 1 leads, green = 2, red = 3). ")}<b>${res.rounds.length}</b>${T(" 轮收盘。最后几轮：", " rounds to close. Last rounds: ")}<span style="font-family:var(--mono);font-size:12px">${last}</span></div>`;
    } else rbox.innerHTML = "";

    // 结果表
    const rows = [0, 1, 2].map((i) => {
      const s = ev.surplus[i];
      const cls = s < -1e-9 ? "neg" : s > 1e-9 ? "pos" : "";
      let bidTxt = "";
      if (mech === "separate") bidTxt = `<td>${fmt(res.bids[i][0])} / ${fmt(res.bids[i][1])}${res.bids[i][2] ? " *" : ""}</td>`;
      if (mech === "core") bidTxt = `<td>${fmt(res.vcgPay[i])} → <b>${fmt(res.pay[i])}</b></td>`;
      return `<tr><th>${who(i)}</th><td>${res.x[i] ? `<b>${bName(res.x[i])}</b>` : "—"}</td><td>${fmt(val(i, res.x[i]))}</td><td>${fmt(res.pay[i])}</td><td><span class="${cls === "neg" ? "pill bad" : cls === "pos" ? "pill ok" : ""}">${s > 0 ? "+" : ""}${fmt(s)}</span></td>${bidTxt}</tr>`;
    }).join("");
    const hdrX = mech === "separate" ? `<th>${T("出价 A / B", "Bids A / B")}</th>` : mech === "core" ? `<th>${T("VCG → 核心", "VCG → core")}</th>` : "";
    root.querySelector(`#${P}table`).innerHTML = `<table class="pm"><tr><th></th><th>${T("赢得", "Wins")}</th><th>${T("价值", "Value")}</th><th>${T("支付", "Pays")}</th><th>${T("剩余", "Surplus")}</th>${hdrX}</tr>${rows}</table>` + (mech === "separate" && res.bids.some((b) => b[2]) ? `<div class="demo-meta">${T("* 互补型竞拍者的激进出价：单件估值 + 协同价值的一半。", "* Aggressive bid by a complement bidder: stand-alone value + half the synergy.")}</div>` : "");

    const set = (id, v, cls) => { const el = root.querySelector(`#${P}${id}`); el.textContent = v; el.className = "v" + (cls ? " " + cls : ""); };
    set("w", fmt(ev.w) + " / " + fmt(ev.wStar));
    set("effpct", ev.effPct.toFixed(0) + "%", ev.effPct >= 99.99 ? "pos" : "neg");
    set("rev", fmt(ev.revenue), "acc");
    const tot = ev.surplus.reduce((a, b) => a + b, 0);
    set("sur", fmt(tot), tot < -1e-9 ? "neg" : "");

    // 旗标
    const lines = [];
    const losers = [0, 1, 2].filter((i) => ev.surplus[i] < -1e-9);
    if (ev.effPct >= 99.99) lines.push(`<div class="ok">${T("分配有效率：物品落在了估值最高的组合手里。", "Efficient: the items went where their combined value is highest.")}</div>`);
    else lines.push(`<div class="bad">${T("分配无效率：损失了 ", "Inefficient: welfare lost = ")}<b>${fmt(ev.wStar - ev.w)}</b>${T("（最优是 ", " (optimum ")}${[0, 1, 2].filter((i) => ev.xStar[i] > 0).map((i) => bName(ev.xStar[i]) + " → " + (i + 1)).join(", ")}${T("）。", ").")}</div>`);
    for (const i of losers) {
      const b = res.x[i];
      const syn = V[i][2] - V[i][0] - V[i][1];
      if (b !== 3 && syn > 0) lines.push(`<div class="bad"><b>${T("暴露亏损", "Exposure loss")}</b>${T("：", ": ")}${who(i)}${T(" 只赢到 ", " won only ")}${bName(b)}${T("，付了 ", ", paid ")}${fmt(res.pay[i])}${T("，而单件只值 ", " for a stand-alone value of ")}${fmt(val(i, b))}${T("——他为了整对出的价，被拆成一半兑现了。", " — the bid it made for the pair got cashed in on one piece.")}</div>`);
      else if (b === 3 && syn < 0) lines.push(`<div class="bad"><b>${T("替代品的反向暴露", "Substitutes' mirror-image exposure")}</b>${T("：", ": ")}${who(i)}${T(" 两件都赢了，付 ", " won both, paying ")}${fmt(res.pay[i])}${T("，但两件一起只值 ", " for a pair worth only ")}${fmt(V[i][2])}${T("。他本该只追一件。", ". It should have chased just one.")}</div>`);
      else lines.push(`<div class="bad">${who(i)}${T(" 亏损 ", " loses ")}${fmt(-ev.surplus[i])}${T("：付的价格超过了赢得包的价值。", ": paid more than the bundle is worth to it.")}</div>`);
    }
    if (mech === "separate") {
      const pk = [0, 1, 2].filter((i) => V[i][2] > V[i][0] + V[i][1] + 1e-9);
      for (const i of pk) {
        if (res.x[i] === 0 && ev.xStar[i] === 3) lines.push(`<div class="warn"><b>${T("暴露问题（保守版）", "Exposure (cautious version)")}</b>${T("：", ": ")}${who(i)}${T(" 按单件估值出价，整对都没拿到——虽然整对在他手里最值钱。分开卖，没人替他“打包”。", " bid its stand-alone values and got nothing — although the pair is worth most in its hands. Sold separately, nobody bundles for it.")}</div>`);
      }
    }
    if (mech === "vcg" || mech === "core") {
      // 门槛问题：某个落选者对整对的出价高于每个赢家单独的价值，但低于赢家合计
      const win = [0, 1, 2].filter((i) => res.x[i] > 0);
      if (win.length === 2) {
        const k = [0, 1, 2].find((i) => res.x[i] === 0);
        const big = V[k][2];
        if (big > V[k][0] + V[k][1] + 1e-9 && big > Math.max(...win.map((i) => val(i, res.x[i]))) && big <= ev.w) lines.push(`<div class="warn"><b>${T("门槛问题", "Threshold problem")}</b>${T("：", ": ")}${who(k)}${T(" 对整对出 ", " offers ")}${fmt(big)}${T("，两个小赢家各自都不够（", " for the pair; neither small winner alone reaches it (")}${win.map((i) => fmt(val(i, res.x[i]))).join(" / ")}${T("），必须合力才压得过——真实拍卖里谁也不想多出那一份，这是阶段 12.1 的搭便车。", ") — they win only jointly, and in a real auction each would rather the other put up the extra money: the free-rider problem of Stage 12.1.")}</div>`);
      }
      const c = mech === "core" ? res : core();
      const vcgRev = c.vcgPay.reduce((a, b) => a + b, 0);
      if (c.blockers.length) {
        const S = c.blockers[0];
        lines.push(`<div class="${mech === "vcg" ? "bad" : "warn"}"><b>${T("VCG 收入塌陷", "VCG revenue collapse")}</b>${T("：", ": ")}${T("VCG 只收 ", "VCG collects only ")}<b>${fmt(vcgRev)}</b>${T("，而联盟 {", ", while coalition {")}${S.map((i) => i + 1).join(", ")}${T("} 本可以给卖家更多（", "} could offer the seller more (")}${fmt(efficient(S).w)}${T("）——结果不在核心里，落选者会抱怨“我出的更高”。", ") — the outcome is not in the core, and the losers can say “we offered more.”")}${mech === "core" ? T(" 核心选择把支付抬到 ", " Core-selecting raises payments to ") + "<b>" + fmt(ev.revenue) + "</b>" + T("，刚好堵住这个漏洞。", ", just enough to close the gap.") : ""}</div>`);
      } else if (mech === "core") lines.push(`<div class="ok">${T("VCG 支付本身已在核心里：没有任何落选联盟能出更高价，核心选择不需要抬价。", "The VCG payments are already in the core: no losing coalition could top them, so nothing needs raising.")}</div>`);
      if (mech === "core" && c.raised) lines.push(`<div class="warn">${T("代价：抬价之后说真话不再是占优策略——赢家有轻微压价动机（Day–Milgrom 2008 证明这是最小的偏离）。", "The price of this: after raising payments, truth-telling is no longer dominant — winners have a mild incentive to shade (Day–Milgrom 2008 show this is the smallest possible deviation).")}</div>`);
    }
    if (mech === "smra") {
      const stuck = [0, 1, 2].filter((i) => res.x[i] && res.x[i] !== 3 && V[i][2] > V[i][0] + V[i][1] + 1e-9 && ev.surplus[i] <= 1e-9);
      if (stuck.length) lines.push(`<div class="warn">${T("时钟里的暴露：", "Exposure inside the clock: ")}${stuck.map(who).join(", ")}${T(" 先站上了一件的高位、不能撤，只能眼看另一件涨过自己能接受的价。", " took the lead on one item, could not withdraw, and watched the other item climb past what the pair could justify.")}</div>`);
      const chased = [0, 1, 2].filter((i) => res.x[i] === 3 && V[i][2] > V[i][0] + V[i][1] + 1e-9);
      for (const i of chased) lines.push(`<div class="${ev.surplus[i] < 1e-9 ? "warn" : ""}">${who(i)}${T(" 拿到了整对，总价 ", " got the pair for ")}${fmt(res.pay[i])}${T("：一旦握住一件，另一件他愿意一直追到“整对价值 − 已握那件的价格”，远高于那件的单件估值 ", ": once it held one item it was willing to chase the other up to “pair value − price of the held item”, far above that item's stand-alone value of ")}${fmt(Math.max(V[i][0], V[i][1]))}${T("。", ".")}</div>`);
      lines.push(`<div>${T("SMRA 没有门槛问题（没有整包出价可供小竞拍者“合力对抗”），价格发现是逐轮公开的；代价就是上面的暴露风险。", "SMRA has no threshold problem (there is no package bid for small bidders to gang up against) and price discovery is public, round by round; the cost is the exposure risk above.")}</div>`);
    }
    root.querySelector(`#${P}log`).innerHTML = lines.join("");
  }

  function paint() { paintVals(); paintOpts(); paintResult(); }

  root.querySelectorAll(`[data-preset]`).forEach((btn) => btn.addEventListener("click", () => {
    preset = btn.dataset.preset;
    V = PRESETS[preset].v.map((r) => [...r]);
    root.querySelectorAll(`[data-preset]`).forEach((b) => b.classList.toggle("active", b === btn));
    root.querySelector(`#${P}note`).textContent = PRESETS[preset].note;
    paint();
  }));
  root.querySelectorAll(`#${P}mech button`).forEach((btn) => btn.addEventListener("click", () => {
    mech = btn.dataset.m;
    root.querySelectorAll(`#${P}mech button`).forEach((b) => b.classList.toggle("on", b === btn));
    paintOpts(); paintResult();
  }));
  root.querySelector(`#${P}note`).textContent = PRESETS.exposure.note;
  paint();
}
