// 交互演示：拍卖设计压力测试——三个场景：
//  1) 3G 牌照：牌照数 L、在位者 I、潜在进入者 E 与进入成本 c；进入者只在预期剩余 > c 时进场；
//     蒙特卡洛比较 上升 / 密封一价 / 英荷混合式 的收入，密封阶段的出价系数用“最优反应迭代”求出；可开启投标圈子。
//  2) 卖公司：请几家买家、公开竞价 vs 密封终价、Bulow–Klemperer 对比。
//  3) eBay 狙击：硬截止 vs 软截止，加价式投标人 vs 狙击者，模拟 500 场。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 确定性随机数（同一参数下结果可复现） ----------
  function rng(seed) {
    let s = seed >>> 0 || 1;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  let scenario = "3g";
  const S = {
    L: 5, I: 5, E: 3, c: 4, ring: false, ringSize: 5,
    nBid: 4, reserve: 60,
    naive: 3, snipers: 1,
  };
  const last = { rev: "–", entrants: "–", loss: "–", snipe: "–" };

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧪 设计压力测试：同一批投标人，换一条规则，收入怎么变", "🧪 Design stress test: same bidders, different rule, different revenue")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("场景", "Scenario")}</label>
        <div class="demo-btns" id="afm-scn">
          <button class="demo-btn active" data-s="3g">${T("3G 牌照拍卖", "3G license auction")}</button>
          <button class="demo-btn" data-s="sale">${T("卖公司", "Selling a company")}</button>
          <button class="demo-btn" data-s="ebay">${T("eBay 狙击", "eBay sniping")}</button>
        </div>
      </div>
      <div id="afm-ctl"></div>
      <div id="afm-out"></div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("收入指数（上升拍卖）", "Revenue index (ascending)")}</div><div class="v acc" id="afm-s-rev">–</div></div>
        <div class="stat"><div class="k">${T("进场的进入者", "Entrants who entered")}</div><div class="v" id="afm-s-ent">–</div></div>
        <div class="stat"><div class="k">${T("圈子造成的收入损失", "Collusion loss")}</div><div class="v neg" id="afm-s-loss">–</div></div>
        <div class="stat"><div class="k">${T("狙击者优势", "Sniper advantage")}</div><div class="v" id="afm-s-snipe">–</div></div>
      </div>
      <div class="demo-log" id="afm-log" style="margin-top:12px"></div>
      <p class="demo-tip">${T(
        "先把<strong>牌照数调成等于在位者数</strong>（比如 5 对 5）：看上升拍卖的收入塌到起拍价，而密封与英荷混合式还活着——这就是 2000 年荷兰与英国的差别。再打开“投标圈子”：上升拍卖里圈子稳稳分赃，密封出价却让圈子自己瓦解。切到“卖公司”看多请一家买家值多少钱；切到 eBay 看硬截止如何让估值更低的狙击者赢。",
        "First set <strong>licenses equal to incumbents</strong> (say 5 and 5): watch ascending revenue collapse to the reserve while sealed and Anglo-Dutch designs survive — the Netherlands vs the UK in 2000. Then switch on the bidding ring: it divides the spoils comfortably in the ascending auction but falls apart under sealed bids. Switch to “Selling a company” to price one more buyer, and to eBay to see how a hard close lets a lower-value sniper win."
      )}</p>
    </div>`;

  const $ = (sel) => root.querySelector(sel);
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  const pct = (x) => (x * 100).toFixed(0) + "%";

  // =====================================================================
  // 3G 模型
  // =====================================================================
  const R3 = 10; // 起拍价（指数）
  const INC = [60, 100], ENT = [30, 80];

  // 生成样本：每个样本 = 在位者值数组 + 进入者值数组
  function draw3g(nI, nE, n, seed) {
    const r = rng(seed);
    const out = [];
    for (let k = 0; k < n; k++) {
      const inc = [], ent = [];
      for (let i = 0; i < nI; i++) inc.push(INC[0] + (INC[1] - INC[0]) * r());
      for (let i = 0; i < nE; i++) ent.push(ENT[0] + (ENT[1] - ENT[0]) * r());
      out.push({ inc, ent });
    }
    return out;
  }

  // 上升拍卖（统一价 = 第 L+1 高的活跃出价，不足则起拍价）。ring: 在位者圈子——只有圈内最高的 min(size,L) 个人出价。
  function ascending(sample, L, ring, ringSize) {
    let bids = [];
    const incSorted = [...sample.inc].sort((a, b) => b - a);
    if (ring) {
      const size = Math.min(ringSize, incSorted.length);
      const members = incSorted.slice(0, size);          // 圈子 = 估值最高的 size 个在位者
      const outsiders = incSorted.slice(size);
      const designated = members.slice(0, Math.min(size, L)); // 圈子只让 L 个人举手
      bids = [...designated, ...outsiders];
    } else bids = incSorted;
    const all = [...bids.map((v) => ({ v, e: false })), ...sample.ent.map((v) => ({ v, e: true }))].filter((b) => b.v >= R3).sort((a, b) => b.v - a.v);
    const winners = all.slice(0, L);
    const price = all.length > L ? Math.max(R3, all[L].v) : R3;
    const entSurplus = winners.filter((w) => w.e).reduce((s, w) => s + (w.v - price), 0);
    return { revenue: price * winners.length, price, entSurplus, entWins: winners.filter((w) => w.e).length };
  }

  // 密封一价（多单位、各付所出）。出价 = floor + k_type·(v − floor)。k 由最优反应迭代得到。
  // finalistsFn(sample) → { bidders:[{v,e}], floor }   （英荷混合式先做上升阶段筛到 L+1 人）
  function sealedPayoff(samples, L, kI, kE, finalistsFn) {
    let rev = 0, entS = 0, incS = 0, entWins = 0;
    for (const s of samples) {
      const { bidders, floor } = finalistsFn(s);
      const bids = bidders.map((b) => ({ ...b, bid: floor + (b.e ? kE : kI) * Math.max(0, b.v - floor) })).sort((a, b) => b.bid - a.bid);
      const winners = bids.slice(0, L);
      for (const w of winners) { rev += w.bid; if (w.e) { entS += w.v - w.bid; entWins++; } else incS += w.v - w.bid; }
    }
    const n = samples.length;
    return { revenue: rev / n, entSurplus: entS / n, incSurplus: incS / n, entWins: entWins / n };
  }
  const KGRID = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1];
  function solveSealed(samples, L, finalistsFn, nE) {
    let kI = 0.7, kE = 0.7;
    for (let it = 0; it < 5; it++) {
      let best = -Infinity, bk = kI;
      for (const k of KGRID) { const p = sealedPayoff(samples, L, k, kE, finalistsFn); if (p.incSurplus > best + 1e-9) { best = p.incSurplus; bk = k; } }
      kI = bk;
      if (nE > 0) {
        best = -Infinity; bk = kE;
        for (const k of KGRID) { const p = sealedPayoff(samples, L, kI, k, finalistsFn); if (p.entSurplus > best + 1e-9) { best = p.entSurplus; bk = k; } }
        kE = bk;
      }
    }
    return { kI, kE, ...sealedPayoff(samples, L, kI, kE, finalistsFn) };
  }
  const allBidders = (s) => ({ bidders: [...s.inc.map((v) => ({ v, e: false })), ...s.ent.map((v) => ({ v, e: true }))], floor: R3 });
  const angloDutch = (L) => (s) => {
    const all = [...s.inc.map((v) => ({ v, e: false })), ...s.ent.map((v) => ({ v, e: true }))].sort((a, b) => b.v - a.v);
    if (all.length <= L + 1) return { bidders: all, floor: R3 };
    return { bidders: all.slice(0, L + 1), floor: Math.max(R3, all[L + 1].v) }; // 第 L+2 人退出时的价格成为终局底价
  };

  // 进入决策：进入者一个个进场，直到边际进入者的预期剩余 < c
  function entryCount(fmt, L, I, E, c, ring, ringSize) {
    let n = 0, info = null;
    for (let e = 1; e <= E; e++) {
      const samples = draw3g(I, e, 160, 7 + e * 13 + L * 101 + I * 7);
      let perEnt;
      if (fmt === "asc") { let s = 0; for (const smp of samples) s += ascending(smp, L, ring, ringSize).entSurplus; perEnt = s / samples.length / e; }
      else { const sol = solveSealed(samples, L, fmt === "sealed" ? allBidders : angloDutch(L), e); perEnt = sol.entSurplus / e; }
      if (perEnt >= c) { n = e; info = perEnt; } else { if (info === null) info = perEnt; break; }
    }
    return { n, marginal: info };
  }

  function run3g() {
    const { L, I, E, c, ring, ringSize } = S;
    const res = {};
    for (const fmt of ["asc", "sealed", "ad"]) {
      const ent = entryCount(fmt, L, I, E, c, ring, ringSize);
      const samples = draw3g(I, ent.n, 240, 991 + L * 3 + I * 17 + ent.n);
      let revenue, extra = "";
      if (fmt === "asc") {
        let s = 0; for (const smp of samples) s += ascending(smp, L, ring, ringSize).revenue; revenue = s / samples.length;
        if (ring) { let s0 = 0; for (const smp of samples) s0 += ascending(smp, L, false, ringSize).revenue; res.ascNoRing = s0 / samples.length; }
      } else {
        const sol = solveSealed(samples, L, fmt === "sealed" ? allBidders : angloDutch(L), ent.n);
        revenue = sol.revenue;
        extra = T("在位者出价系数 ", "incumbent shading k = ") + sol.kI.toFixed(1) + (ent.n ? T("，进入者 ", ", entrant k = ") + sol.kE.toFixed(1) : "");
      }
      res[fmt] = { revenue, perLicense: revenue / L, entered: ent.n, marginal: ent.marginal, extra };
    }
    return res;
  }

  function paint3gControls() {
    $("#afm-ctl").innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("牌照数 L =", "Licenses L =")} <b id="afm-L">${S.L}</b></label>
          <input class="demo-slider" type="range" min="1" max="8" step="1" value="${S.L}" data-k="L" />
          <label class="demo-label">${T("在位者数 I（估值 60–100）=", "Incumbents I (values 60–100) =")} <b id="afm-I">${S.I}</b></label>
          <input class="demo-slider" type="range" min="0" max="8" step="1" value="${S.I}" data-k="I" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("潜在进入者 E（估值 30–80）=", "Potential entrants E (values 30–80) =")} <b id="afm-E">${S.E}</b></label>
          <input class="demo-slider" type="range" min="0" max="6" step="1" value="${S.E}" data-k="E" />
          <label class="demo-label">${T("进入成本 c（尽调、团队、沉没）=", "Entry cost c (diligence, team, sunk) =")} <b id="afm-c">${S.c}</b></label>
          <input class="demo-slider" type="range" min="0" max="15" step="0.5" value="${S.c}" data-k="c" />
        </div>
      </div>
      <div class="demo-row">
        <div class="demo-seg" id="afm-ring"><button class="${S.ring ? "" : "on"}" data-r="0">${T("无串通", "No ring")}</button><button class="${S.ring ? "on" : ""}" data-r="1">${T("在位者结成投标圈子", "Incumbents form a ring")}</button></div>
        <div style="flex:1;min-width:180px"><label class="demo-label">${T("圈子人数 =", "Ring size =")} <b id="afm-rs">${S.ringSize}</b><input class="demo-slider" type="range" min="2" max="8" step="1" value="${S.ringSize}" data-k="ringSize" /></label></div>
      </div>
      <div class="demo-meta">${T("模型：起拍价 10；上升拍卖 = 统一价（第 L+1 高的估值）；密封 = 各付所出，出价系数按“对对方系数的最优反应”迭代 5 轮求出；英荷混合式 = 上升到只剩 L+1 人，再密封一轮。进入者逐个决定：预期剩余 ≥ c 才进场。圈子 = 估值最高的若干在位者，在上升拍卖里只派 L 人举手；在密封与英荷混合式里圈子无法自我实施（罗宾逊 1985），故这两栏按竞争出价。",
        "Model: reserve 10; ascending = uniform price (the L+1-th highest value); sealed = pay-your-bid, with shading coefficients found by 5 rounds of best-response iteration; Anglo-Dutch = ascend until L+1 remain, then one sealed round. Entrants decide one by one: enter only if expected surplus ≥ c. Ring = the highest-value incumbents, who let only L members bid in the ascending auction; under sealed and Anglo-Dutch rules the ring cannot enforce itself (Robinson 1985), so those two columns use competitive bids.")}</div>`;
    $("#afm-ctl").querySelectorAll("input[data-k]").forEach((inp) => inp.addEventListener("input", (e) => {
      S[e.target.dataset.k] = +e.target.value;
      const lab = { L: "#afm-L", I: "#afm-I", E: "#afm-E", c: "#afm-c", ringSize: "#afm-rs" }[e.target.dataset.k];
      $(lab).textContent = e.target.value;
      paint3g();
    }));
    $("#afm-ring").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      S.ring = b.dataset.r === "1";
      $("#afm-ring").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
      paint3g();
    }));
  }

  function paint3g() {
    const r = run3g();
    const maxRev = Math.max(r.asc.revenue, r.sealed.revenue, r.ad.revenue, 1);
    const cell = (key, name, cls) => {
      const x = r[key];
      const bar = Math.max(2, (x.revenue / maxRev) * 100);
      return `<div class="cmp-cell ${cls}"><h5>${name}</h5>
        <div style="font-size:22px;font-weight:700">${f1(x.perLicense)}<span style="font-size:12px;color:var(--muted)"> ${T("/牌照", "/license")}</span></div>
        <div class="demo-bar"><span style="width:${bar.toFixed(0)}%"></span></div>
        <div class="demo-meta">${T("总收入", "Total")} ${f1(x.revenue)} · ${T("进场进入者", "entrants in")} <b>${x.entered}/${S.E}</b>${x.extra ? "<br/>" + x.extra : ""}</div></div>`;
    };
    const best = ["asc", "sealed", "ad"].sort((a, b) => r[b].revenue - r[a].revenue)[0];
    $("#afm-out").innerHTML = `<div class="cmp-3">
      ${cell("asc", T("上升拍卖", "Ascending"), best === "asc" ? "hl" : "")}
      ${cell("sealed", T("密封一价", "Sealed first-price"), best === "sealed" ? "hl" : "")}
      ${cell("ad", T("英荷混合式", "Anglo-Dutch"), best === "ad" ? "hl" : "")}
    </div>`;

    const lines = [];
    const atReserve = r.asc.perLicense <= R3 + 0.5;
    if (S.L >= S.I + S.E) lines.push(`<div class="bad">${T("牌照比所有可能的投标人还多——任何格式都只能拿到起拍价。先想办法请人来。", "More licenses than possible bidders — every format sells at the reserve. Get people in the room first.")}</div>`);
    if (r.asc.entered === 0 && S.E > 0) lines.push(`<div class="bad">${T("上升拍卖：", "Ascending: ")}${S.E}${T(" 个潜在进入者一个都没来——边际进入者的预期剩余约 ", " potential entrants, none entered — the marginal entrant's expected surplus is about ")}${f1(r.asc.marginal || 0)}${T("，低于进入成本 ", ", below the entry cost ")}${S.c}${T("。它们算得清楚：在位者总能多喊一口。", ". They can do the arithmetic: an incumbent can always top them.")}${atReserve ? T(" 结果 L ≤ I，收入塌到起拍价——这就是荷兰 2000。", " With L ≤ I the price collapses to the reserve — the Netherlands, 2000.") : ""}</div>`);
    else if (S.E > 0) lines.push(`<div class="ok">${T("上升拍卖：", "Ascending: ")}${r.asc.entered}${T(" 个进入者进场（边际者预期剩余约 ", " entrants came in (marginal surplus about ")}${f1(r.asc.marginal || 0)}${T("）。", ").")}</div>`);
    if (r.sealed.entered > r.asc.entered && r.sealed.revenue >= r.asc.revenue - 0.5) lines.push(`<div class="ok">${T("密封一价：", "Sealed: ")}${r.sealed.entered}${T(" 个进入者进场——在位者压价，弱者有翻盘机会，所以愿意付进入成本。进入又逼在位者认真出价：收入 ", " entrants came in — incumbents shade, so the weak have a chance and pay the entry cost. Their entry forces incumbents to bid seriously: revenue ")}${f1(r.sealed.perLicense)}${T(" vs 上升 ", " vs ascending ")}${f1(r.asc.perLicense)}${T("。", ".")}</div>`);
    else if (r.sealed.entered > r.asc.entered) lines.push(`<div class="warn">${T("密封一价吸引了 ", "Sealed bids attracted ")}${r.sealed.entered}${T(" 个进入者，但在位者足够多、足够强，公开竞价的价格发现仍然赢过密封的压价。进入不是万灵药——它在 L 接近 I 时最值钱。", " entrants, yet with this many strong incumbents open price discovery still beats sealed-bid shading. Entry is not a cure-all — it matters most when L is close to I.")}</div>`);
    else if (r.sealed.revenue < r.asc.revenue - 0.5) lines.push(`<div>${T("这里上升拍卖收入更高：进入者足够多时，公开竞价的价格发现赢过密封的压价——收入等价的世界。", "Here the ascending auction earns more: with enough entrants, open price discovery beats sealed-bid shading — revenue equivalence's world.")}</div>`);
    if (r.ad.revenue >= Math.max(r.asc.revenue, r.sealed.revenue) - 0.5) lines.push(`<div class="ok">${T("英荷混合式拿到最高（或并列最高）收入：上升阶段发现价格，密封终局留住进入者。", "Anglo-Dutch earns the highest (or tied) revenue: the open stage discovers prices, the sealed final keeps entrants in.")}</div>`);
    if (S.ring) {
      const loss = (r.ascNoRing || r.asc.revenue) - r.asc.revenue;
      if (loss > 0.5) lines.push(`<div class="bad">${T("圈子在上升拍卖里少付了 ", "The ring saves ")}${f1(loss)}${T("（占无圈子收入的 ", " in the ascending auction (")}${pct(loss / (r.ascNoRing || 1))}${T("）：圈内只派 L 人举手，其余成员坐下，价格失去竞争。密封一价里指定赢家只出底价，任何圈员偷偷多出 1 就能独吞——圈子自我瓦解，所以密封栏的收入没有变。", " of no-ring revenue): only L members raise a hand, the rest sit down, and the price loses its competition. Under sealed bids the designated winner would bid the floor and any member could steal the prize by bidding 1 more — the ring self-destructs, so the sealed column is unchanged.")}</div>`);
      else lines.push(`<div class="warn">${T("圈子在这个参数下没省到钱：圈子人数 ≤ 牌照数时，成员之间本来就不互相竞价；或外面的竞争者已经把价格顶住了。把圈子人数调到大于 L 试试。", "The ring saves nothing here: with ring size ≤ L its members never competed with each other anyway, or outsiders already hold the price up. Try a ring larger than L.")}</div>`);
      last.loss = f1(loss);
    } else last.loss = "0";
    last.rev = f1(r.asc.perLicense); last.entrants = r.asc.entered + "/" + S.E;
    paintStats();
    $("#afm-log").innerHTML = lines.join("");
  }

  // =====================================================================
  // 卖公司
  // =====================================================================
  function runSale() {
    const n = S.nBid, res = S.reserve, N = 4000, r = rng(4242 + n * 7 + res);
    const draw = () => 50 + 100 * r();
    let asc = 0, ascN1 = 0, ascRes = 0, sealed = 0, noSale = 0;
    for (let k = 0; k < N; k++) {
      const raw = Array.from({ length: n + 1 }, draw);
      const vn = raw.slice(0, n).sort((a, b) => b - a);   // 原来的 n 家
      const v = [...raw].sort((a, b) => b - a);           // 多请一家后的 n+1 家
      asc += n >= 2 ? vn[1] : 50;                            // 无保留价上升：第二高估值（单人时按最低估值成交）
      ascN1 += v[1];                                         // 多一个买家、无保留价
      if (vn[0] >= res) { ascRes += Math.max(res, n >= 2 ? vn[1] : 50); } else noSale++;   // 保留价
      const shade = (x) => 50 + (x - 50) * (n - 1) / n;      // 对称一价均衡（均匀分布）
      sealed += n >= 2 ? shade(vn[0]) : 50;
    }
    return { asc: asc / N, ascN1: ascN1 / N, ascRes: ascRes / N, sealed: sealed / N, noSale: noSale / N };
  }
  function paintSaleControls() {
    $("#afm-ctl").innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("请几家买家 n（估值均匀分布 50–150）=", "Buyers invited n (values uniform 50–150) =")} <b id="afm-n">${S.nBid}</b></label>
          <input class="demo-slider" type="range" min="1" max="10" step="1" value="${S.nBid}" data-k="nBid" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("底价（低于此不卖）=", "Walk-away reserve =")} <b id="afm-res">${S.reserve}</b></label>
          <input class="demo-slider" type="range" min="50" max="140" step="5" value="${S.reserve}" data-k="reserve" />
        </div>
      </div>
      <div class="demo-meta">${T("上升拍卖成交价 = 第二高估值；密封终价 = 最高估值者的均衡出价 50 + (v − 50)(n − 1)/n；带底价的上升拍卖 = max(底价, 第二高)，最高估值低于底价则流拍。4000 次模拟。",
        "Ascending price = second-highest value; sealed final offer = the top bidder's equilibrium bid 50 + (v − 50)(n − 1)/n; ascending with reserve = max(reserve, second-highest), no sale if the top value is below the reserve. 4,000 simulations.")}</div>`;
    $("#afm-ctl").querySelectorAll("input[data-k]").forEach((inp) => inp.addEventListener("input", (e) => {
      S[e.target.dataset.k] = +e.target.value;
      $(e.target.dataset.k === "nBid" ? "#afm-n" : "#afm-res").textContent = e.target.value;
      paintSale();
    }));
  }
  function paintSale() {
    const r = runSale();
    const cell = (name, v, sub, cls) => `<div class="cmp-cell ${cls}"><h5>${name}</h5><div style="font-size:22px;font-weight:700">${f1(v)}</div><div class="demo-meta">${sub}</div></div>`;
    $("#afm-out").innerHTML = `<div class="cmp-3">
      ${cell(T("公开竞价，n 家，无底价", "Open bidding, n buyers, no reserve"), r.asc, T("期望价 = 第二高估值", "expected price = 2nd-highest value"), "")}
      ${cell(T("密封终价，n 家", "Sealed final offers, n buyers"), r.sealed, T("买家压价，平均与公开竞价相同（收入等价）", "buyers shade; same on average (revenue equivalence)"), "cold")}
      ${cell(T("公开竞价 + 底价 ", "Open bidding + reserve ") + S.reserve, r.ascRes, T("流拍概率 ", "no-sale probability ") + pct(r.noSale), "")}
    </div>
    <div class="cmp" style="margin-top:10px">
      ${cell(T("多请一家（n+1），无底价", "One more buyer (n+1), no reserve"), r.ascN1, T("Bulow–Klemperer：多一个买家 vs 最优底价", "Bulow–Klemperer: one more buyer vs the best reserve"), r.ascN1 >= r.ascRes ? "hl" : "")}
      ${cell(T("多请一家的价值", "Value of one more buyer"), r.ascN1 - r.asc, T("比任何谈判技巧都值钱", "worth more than any negotiating trick"), "")}
    </div>`;
    const lines = [];
    lines.push(`<div>${T("从 n 到 n+1 家买家，期望成交价从 ", "Going from n to n+1 buyers lifts the expected price from ")}<b>${f1(r.asc)}</b>${T(" 升到 ", " to ")}<b>${f1(r.ascN1)}</b>${T("。", ".")}</div>`);
    if (r.ascN1 >= r.ascRes) lines.push(`<div class="ok">${T("多请一家买家（无底价）胜过用底价 ", "One more buyer with no reserve beats the reserve of ")}${S.reserve}${T(" 对付原来的 n 家——Bulow–Klemperer 在起作用。", " applied to the original n — Bulow–Klemperer at work.")}</div>`);
    else lines.push(`<div class="warn">${T("在这个底价下，底价略胜多请一家——但代价是 ", "At this reserve the reserve edges out one more buyer — at the cost of a ")}${pct(r.noSale)}${T(" 的流拍概率。底价是赌注，买家是保险。", " chance of no sale. A reserve is a bet; a buyer is insurance.")}</div>`);
    lines.push(`<div>${T("密封终价与公开竞价平均相同，但对进入者更友好、对串通更不友好；投行的两轮流程（广撒网 → 3–5 家密封终价）正是这两者的组合。", "Sealed final offers match open bidding on average, but are friendlier to entrants and hostile to collusion; the banker's two-round process (wide net → 3–5 sealed finals) combines the two.")}</div>`);
    if (S.nBid <= 2) lines.push(`<div class="bad">${T("只有 1–2 家买家时，你几乎是在谈判而不是拍卖：成交价靠近买家的最低估值。先找人。", "With only 1–2 buyers you are negotiating, not auctioning: the price sits near the buyers' low end. Find more people first.")}</div>`);
    last.rev = f1(r.asc);
    paintStats();
    $("#afm-log").innerHTML = lines.join("");
  }

  // =====================================================================
  // eBay 狙击
  // =====================================================================
  // 每场：naive 个加价式投标人（每被超过就在下一刻加价 5，直到估值），snipers 个狙击者在最后一刻出真实估值。
  // 硬截止：最后一刻后不再有反应；软截止：只要最后一刻有新出价就延长，直到无人再出价。二价代理规则（价格 = 第二高站立出价 + 增量）。
  function runEbay(soft, seed) {
    const r = rng(seed), N = 500, INCR = 5;
    let sniperWins = 0, sniperSurplus = 0, price = 0, ineff = 0;
    for (let k = 0; k < N; k++) {
      const naive = Array.from({ length: S.naive }, () => ({ v: 50 + 50 * r(), bid: 0, e: false }));
      const snip = Array.from({ length: S.snipers }, () => ({ v: 50 + 50 * r(), bid: 0, e: true }));
      const all = [...naive, ...snip];
      // 常规阶段：加价式投标人轮流反应 T 个时刻（有限时间，可能还没追到估值）
      const ticks = 6;
      const standing = () => { const s = [...all].sort((a, b) => b.bid - a.bid); return { top: s[0], second: s[1] ? s[1].bid : 0 }; };
      for (let t = 0; t < ticks; t++) {
        for (const b of naive) { const st = standing(); if (st.top !== b && b.bid < b.v) b.bid = Math.min(b.v, Math.max(b.bid, st.second, st.top.bid) + INCR); }
      }
      // 最后一刻：狙击者出真实估值
      for (const s of snip) s.bid = s.v;
      // 软截止：加价者可以继续反应直到没人想加
      if (soft) {
        let changed = true, guard = 0;
        while (changed && guard++ < 60) {
          changed = false;
          for (const b of naive) { const st = standing(); if (st.top !== b && b.bid < b.v) { b.bid = Math.min(b.v, Math.max(b.bid, st.top.bid) + INCR); changed = true; } }
        }
      }
      const s = [...all].sort((a, b) => b.bid - a.bid);
      const w = s[0], p = Math.min(w.bid, (s[1] ? s[1].bid : 0) + INCR);
      price += p;
      if (w.e) { sniperWins++; sniperSurplus += w.v - p; }
      const maxV = Math.max(...all.map((b) => b.v));
      if (w.v < maxV - 1e-9) ineff++;
    }
    return { winRate: sniperWins / N, surplus: sniperSurplus / N, price: price / N, ineff: ineff / N };
  }
  function paintEbayControls() {
    $("#afm-ctl").innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("加价式投标人（被超过就加 5）=", "Incremental bidders (raise by 5 when outbid) =")} <b id="afm-nv">${S.naive}</b></label>
          <input class="demo-slider" type="range" min="1" max="6" step="1" value="${S.naive}" data-k="naive" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("狙击者（最后一秒出真实估值）=", "Snipers (bid true value in the last second) =")} <b id="afm-ns">${S.snipers}</b></label>
          <input class="demo-slider" type="range" min="1" max="4" step="1" value="${S.snipers}" data-k="snipers" />
        </div>
      </div>
      <div class="demo-meta">${T("估值均匀分布 50–100；二价代理规则（成交价 = 第二高出价 + 5）。硬截止 = eBay：最后一秒之后没人能反应；软截止 = 亚马逊：最后时刻有新出价就延长，加价者追到估值为止。每种规则模拟 500 场。",
        "Values uniform 50–100; second-price proxy rule (price = second-highest bid + 5). Hard close = eBay: nobody can react after the last second; soft close = Amazon: a late bid extends the auction until incremental bidders reach their values. 500 auctions per rule.")}</div>`;
    $("#afm-ctl").querySelectorAll("input[data-k]").forEach((inp) => inp.addEventListener("input", (e) => {
      S[e.target.dataset.k] = +e.target.value;
      $(e.target.dataset.k === "naive" ? "#afm-nv" : "#afm-ns").textContent = e.target.value;
      paintEbay();
    }));
  }
  function paintEbay() {
    const hard = runEbay(false, 777 + S.naive * 3 + S.snipers), soft = runEbay(true, 777 + S.naive * 3 + S.snipers);
    const fair = S.snipers / (S.naive + S.snipers);
    const cell = (name, rr, cls) => `<div class="cmp-cell ${cls}"><h5>${name}</h5>
      <div style="font-size:22px;font-weight:700">${pct(rr.winRate)}<span style="font-size:12px;color:var(--muted)"> ${T("狙击者胜率", "sniper win rate")}</span></div>
      <div class="demo-meta">${T("狙击者平均剩余", "avg sniper surplus")} <b>${f1(rr.surplus)}</b> · ${T("成交价", "price")} <b>${f1(rr.price)}</b><br/>${T("估值最高者没赢的比例", "highest value loses in")} <b>${pct(rr.ineff)}</b></div></div>`;
    $("#afm-out").innerHTML = `<div class="cmp">
      ${cell(T("硬截止（eBay）", "Hard close (eBay)"), hard, "hl")}
      ${cell(T("软截止（亚马逊式）", "Soft close (Amazon-style)"), soft, "cold")}
    </div>`;
    const adv = hard.winRate - soft.winRate;
    const lines = [];
    lines.push(`<div>${T("按估值应得的狙击者胜率约 ", "By value alone snipers should win about ")}<b>${pct(fair)}</b>${T("。硬截止下实际 ", ". Under a hard close they win ")}<b>${pct(hard.winRate)}</b>${T("，软截止下 ", "; under a soft close ")}<b>${pct(soft.winRate)}</b>${T("。", ".")}</div>`);
    if (adv > 0.02) lines.push(`<div class="bad">${T("硬截止给了狙击者 ", "The hard close hands snipers an extra ")}${pct(adv)}${T(" 的额外胜率，而且价格更低（", " win rate, at a lower price (")}${f1(hard.price)}${T(" vs ", " vs ")}${f1(soft.price)}${T("）：加价者还没追到自己的估值，最后一秒就结束了——估值更低的人赢了、还付得少。这就是罗斯–奥肯费尔斯 2002 的 eBay。", "): incremental bidders never reach their values before the clock stops — a lower-value bidder wins and pays less. Roth–Ockenfels 2002, on eBay.")}</div>`);
    else lines.push(`<div class="ok">${T("两种规则差别不大：加价者足够多、足够快时，价格在截止前已接近第二高估值。", "Little difference: with enough fast incremental bidders the price is already near the second-highest value before the close.")}</div>`);
    lines.push(`<div class="ok">${T("软截止下估值最高者几乎总能赢（低效率比例 ", "Under the soft close the highest value almost always wins (inefficiency ")}${pct(soft.ineff)}${T("）——同一个二价机制，换一条截止规则，均衡就变了。", ") — same second-price mechanism, different closing rule, different equilibrium.")}</div>`);
    last.snipe = (adv >= 0 ? "+" : "") + pct(adv);
    paintStats();
    $("#afm-log").innerHTML = lines.join("");
  }

  function paintStats() {
    $("#afm-s-rev").textContent = last.rev;
    $("#afm-s-ent").textContent = last.entrants;
    $("#afm-s-loss").textContent = last.loss;
    $("#afm-s-snipe").textContent = last.snipe;
  }

  function paintScenario() {
    if (scenario === "3g") { paint3gControls(); paint3g(); }
    else if (scenario === "sale") { paintSaleControls(); paintSale(); }
    else { paintEbayControls(); paintEbay(); }
  }
  $("#afm-scn").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    scenario = b.dataset.s;
    $("#afm-scn").querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    paintScenario();
  }));
  paintScenario();
}
