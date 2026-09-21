// 交互演示：双边交易实验室——均匀 [0,100] 的买家估值 v 与卖家成本 c，四种机制（天真效率规则 / Chatterjee–Samuelson
// 双向拍卖 / 挂牌价 / 补贴 VCG）。拖滑块看单笔成交与否，画 (c, v) 方格上的成交区域，一键模拟 10,000 对买卖双方，
// 比较效率、预算、买卖双方剩余；并在效率规则里让买家谎报，亲眼看到“说真话不划算”。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "mst-";

  let mech = "da";           // eff | da | post | vcg
  let v = 70, c = 30;        // 买家估值 / 卖家成本
  let p = 50;                // 挂牌价
  let r = 60;                // 效率规则下买家的报告
  let sim = null;            // 模拟结果缓存

  const FIRST_BEST = 100 / 6; // 期望交易剩余
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  const f2 = (x) => (Math.round(x * 100) / 100).toFixed(2);
  const pct = (x) => (x * 100).toFixed(1) + "%";

  const MECHS = {
    eff:  { name: T("① 效率规则（中点价）", "① Efficient rule (midpoint)"), short: T("效率规则", "Efficient rule") },
    da:   { name: T("② 双向拍卖", "② Double auction"), short: T("双向拍卖", "Double auction") },
    post: { name: T("③ 挂牌价", "③ Posted price"), short: T("挂牌价", "Posted price") },
    vcg:  { name: T("④ 补贴 VCG", "④ Subsidized VCG"), short: T("补贴 VCG", "Subsidized VCG") },
  };

  // ---------- 机制的单笔结果 ----------
  // 返回 { trade, price, bPay, sGet, designer, bid, ask, bSurplus, sSurplus }
  function outcome(m, vv, cc, opt) {
    const o = { trade: false, price: null, bPay: 0, sGet: 0, designer: 0, bid: null, ask: null, bSurplus: 0, sSurplus: 0 };
    if (m === "eff") {
      const rb = opt && opt.report != null ? opt.report : vv; // 买家报告（卖家如实）
      o.bid = rb; o.ask = cc;
      if (rb > cc) { o.trade = true; o.price = (rb + cc) / 2; o.bPay = o.price; o.sGet = o.price; }
    } else if (m === "da") {
      o.bid = (2 * vv) / 3 + 100 / 12; o.ask = (2 * cc) / 3 + 25;
      if (o.bid >= o.ask) { o.trade = true; o.price = (o.bid + o.ask) / 2; o.bPay = o.price; o.sGet = o.price; }
    } else if (m === "post") {
      const pp = opt && opt.p != null ? opt.p : p;
      if (vv >= pp && cc <= pp) { o.trade = true; o.price = pp; o.bPay = pp; o.sGet = pp; }
    } else if (m === "vcg") {
      if (vv > cc) { o.trade = true; o.price = null; o.bPay = cc; o.sGet = vv; o.designer = cc - vv; }
    }
    if (o.trade) { o.bSurplus = vv - o.bPay; o.sSurplus = o.sGet - cc; }
    return o;
  }

  // 效率规则下买家报 rb 的期望收益（卖家如实、c ~ U[0,100]）：(v·rb − 3rb²/4)/100
  const effEU = (vv, rb) => (vv * rb - (3 * rb * rb) / 4) / 100;

  // 解析值：效率 %、期望预算、IC、IR
  function analytic(m) {
    if (m === "eff") return { eff: 1, budget: 0, ic: false, ir: true, icNote: T("买家最优谎报 2v/3", "buyer's best lie: 2v/3") };
    if (m === "da") return { eff: 27 / 32, budget: 0, ic: true, ir: true, icNote: T("贝叶斯均衡", "Bayesian equilibrium") };
    if (m === "post") { const q = p / 100; return { eff: 3 * q * (1 - q), budget: 0, ic: true, ir: true, icNote: T("占优策略", "dominant strategy") }; }
    return { eff: 1, budget: -FIRST_BEST, ic: true, ir: true, icNote: T("占优策略", "dominant strategy") };
  }

  // ---------- 渲染骨架 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🤝 双边交易实验室：四种机制，哪一种能把该成的交易都做成？", "🤝 Bilateral trade lab: which of four mechanisms closes every deal that should close?")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("选择机制（买家估值 v 与卖家成本 c 各自均匀分布在 0–100）", "Pick a mechanism (buyer's value v and seller's cost c each uniform on 0–100)")}</label>
        <div class="demo-seg" id="${P}seg">
          ${Object.entries(MECHS).map(([k, m]) => `<button data-m="${k}" class="${k === mech ? "on" : ""}">${m.name}</button>`).join("")}
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("买家估值 v =", "Buyer's value v =")} <b id="${P}v">${v}</b></label>
          <input class="demo-slider" type="range" min="0" max="100" step="1" value="${v}" id="${P}v-in" />
          <label class="demo-label">${T("卖家成本 c =", "Seller's cost c =")} <b id="${P}c">${c}</b></label>
          <input class="demo-slider" type="range" min="0" max="100" step="1" value="${c}" id="${P}c-in" />
          <div id="${P}extra"></div>
          <div class="demo-log" id="${P}log"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("(c, v) 方格：这个机制在哪些点成交", "The (c, v) square: where this mechanism trades")}</label>
          <div id="${P}svg"></div>
          <div class="stat-row">
            <div class="stat"><div class="k">${T("期望效率（占第一最优）", "Expected efficiency (% of first best)")}</div><div class="v acc" id="${P}s-eff">–</div></div>
            <div class="stat"><div class="k">${T("设计者期望预算 / 对", "Designer's expected budget / pair")}</div><div class="v" id="${P}s-bud">–</div></div>
            <div class="stat"><div class="k">${T("激励相容？", "Incentive compatible?")}</div><div class="v" id="${P}s-ic">–</div></div>
            <div class="stat"><div class="k">${T("参与自愿？", "Individually rational?")}</div><div class="v" id="${P}s-ir">–</div></div>
          </div>
        </div>
      </div>
      <div class="demo-block">
        <div class="demo-row">
          <label class="demo-label">${T("蒙特卡洛：随机抽 10,000 对 (c, v)，四种机制各跑一遍", "Monte Carlo: draw 10,000 random (c, v) pairs and run all four mechanisms")}</label>
          <div class="demo-btns"><button class="demo-btn active" id="${P}sim">${T("模拟 10,000 对", "Simulate 10,000 pairs")}</button></div>
        </div>
        <div class="cmp" id="${P}cmp"></div>
      </div>
      <p class="demo-tip">${T(
        "先拖滑块：在<strong>双向拍卖</strong>里把 v − c 调到 24 和 26 之间来回看——楔子就在 25。再切到<strong>效率规则</strong>，拖动“买家报告”，看谎报的期望收益怎么超过说真话。最后点“模拟”：<strong>挂牌价与双向拍卖怎么调都到不了 100%，唯一到 100% 的机制需要有人往里贴钱</strong>——那笔缺的钱，就是迈尔森–萨特斯维特定理。",
        "Drag the sliders first: in the <strong>double auction</strong>, move v − c back and forth between 24 and 26 — the wedge sits at 25. Then switch to the <strong>efficient rule</strong> and drag the buyer's report to watch a lie out-earn the truth in expectation. Finally hit “Simulate”: <strong>no setting of the posted price or the double auction reaches 100%, and the one mechanism that does needs someone to pay in</strong> — that missing money is the Myerson–Satterthwaite theorem."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + P + id);

  // ---------- 额外控件（挂牌价滑块 / 买家报告滑块） ----------
  function paintExtra() {
    const box = $("extra");
    if (mech === "post") {
      box.innerHTML = `<label class="demo-label">${T("挂牌价 p =", "Posted price p =")} <b id="${P}p">${p}</b></label>
        <input class="demo-slider" type="range" min="0" max="100" step="1" value="${p}" id="${P}p-in" />`;
      $("p-in").addEventListener("input", (e) => { p = +e.target.value; $("p").textContent = p; if (sim) sim = simulate(); paint(); });
    } else if (mech === "eff") {
      box.innerHTML = `<label class="demo-label">${T("买家的报告 r（卖家如实报 c）=", "Buyer's report r (seller reports c truthfully) =")} <b id="${P}r">${r}</b></label>
        <input class="demo-slider" type="range" min="0" max="100" step="1" value="${r}" id="${P}r-in" />`;
      $("r-in").addEventListener("input", (e) => { r = +e.target.value; $("r").textContent = r; paint(); });
    } else {
      box.innerHTML = "";
    }
  }

  // ---------- 单笔结果日志 ----------
  function paintLog() {
    const lines = [];
    const gain = v - c;
    const effLine = gain > 0
      ? `<div>${T("这笔交易", "This trade")} <b>${T("应该成交", "should happen")}</b>${T("：v − c = ", ": v − c = ")}${gain} > 0${T("，潜在剩余 ", ", potential surplus ")}${gain}${T("。", ".")}</div>`
      : `<div>${T("这笔交易", "This trade")} <b>${T("不该成交", "should not happen")}</b>${T("：v − c = ", ": v − c = ")}${gain} ≤ 0${T("。", ".")}</div>`;
    lines.push(effLine);

    if (mech === "eff") {
      const truth = outcome("eff", v, c, { report: v });
      const lie = outcome("eff", v, c, { report: r });
      const euT = effEU(v, v), euR = effEU(v, r), rStar = (2 * v) / 3, euS = effEU(v, rStar);
      lines.push(`<div>${T("如实报 v = ", "Truthful report v = ")}${v}${T("：", ": ")}${truth.trade ? T("成交，价格 ", "trade at ") + f1(truth.price) + T("，买家赚 ", ", buyer gains ") + f1(truth.bSurplus) : T("不成交", "no trade")}${T("。", ".")}</div>`);
      lines.push(`<div>${T("谎报 r = ", "Report r = ")}${r}${T("：", ": ")}${lie.trade ? T("成交，价格 ", "trade at ") + f1(lie.price) + T("，买家赚 ", ", buyer gains ") + f1(lie.bSurplus) : T("不成交（买家赚 0）", "no trade (buyer gains 0)")}${T("。", ".")}</div>`);
      lines.push(`<div class="${euR > euT + 1e-9 ? "bad" : "ok"}">${T("对所有可能的 c 取平均：说真话的期望收益 ", "Averaged over all possible c: truth earns ")}<b>${f2(euT)}</b>${T("，报 ", ", reporting ")}${r}${T(" 的期望收益 ", " earns ")}<b>${f2(euR)}</b>${euR > euT + 1e-9 ? T("——谎报更划算。", " — lying pays.") : T("。", ".")}</div>`);
      lines.push(`<div class="warn">${T("买家的最优谎报是 2v/3 = ", "The buyer's best lie is 2v/3 = ")}<b>${f1(rStar)}</b>${T("，期望收益 ", ", worth ")}<b>${f2(euS)}</b>${T("；卖家同理会把成本抬到 (100 + 2c)/3 = ", "; the seller likewise inflates cost to (100 + 2c)/3 = ")}<b>${f1((100 + 2 * c) / 3)}</b>${T("。规则有效率，但没人会说实话。", ". The rule is efficient, but nobody tells the truth.")}</div>`);
    } else if (mech === "da") {
      const o = outcome("da", v, c);
      lines.push(`<div>${T("买家出价 b = 2v/3 + 8.33 = ", "Buyer bids b = 2v/3 + 8.33 = ")}<b>${f1(o.bid)}</b>${T("；卖家要价 s = 2c/3 + 25 = ", "; seller asks s = 2c/3 + 25 = ")}<b>${f1(o.ask)}</b>${T("。", ".")}</div>`);
      if (o.trade) lines.push(`<div class="ok">b ≥ s${T("：成交，价格 ", ": trade at ")}<b>${f1(o.price)}</b>${T("；买家赚 ", "; buyer gains ")}${f1(o.bSurplus)}${T("，卖家赚 ", ", seller gains ")}${f1(o.sSurplus)}${T("。", ".")}</div>`);
      else lines.push(`<div class="${gain > 0 ? "bad" : ""}">b &lt; s${T("：不成交。", ": no trade.")}${gain > 0 ? T(" 有 " + gain + " 的剩余摆在桌上，却谈崩了。", " " + gain + " units of surplus were on the table, and the deal collapsed.") : ""}</div>`);
      lines.push(`<div class="warn">${T("成交条件等价于 ", "Trade condition is equivalent to ")}<b>v − c ≥ 25</b>${T("；现在 v − c = ", "; now v − c = ")}${gain}${T("。这道 25 的楔子就是私有信息的价格。", ". That wedge of 25 is the price of private information.")}</div>`);
    } else if (mech === "post") {
      const o = outcome("post", v, c);
      if (o.trade) lines.push(`<div class="ok">v ≥ p ≥ c${T("：成交，价格 ", ": trade at ")}<b>${p}</b>${T("；买家赚 ", "; buyer gains ")}${f1(o.bSurplus)}${T("，卖家赚 ", ", seller gains ")}${f1(o.sSurplus)}${T("。", ".")}</div>`);
      else lines.push(`<div class="${gain > 0 ? "bad" : ""}">${v < p ? T("买家不愿买（v < p）", "Buyer won't buy (v < p)") : T("卖家不愿卖（c > p）", "Seller won't sell (c > p)")}${T("：不成交。", ": no trade.")}${gain > 0 ? T(" 有 " + gain + " 的剩余被错过。", " " + gain + " units of surplus missed.") : ""}</div>`);
      const q = p / 100;
      lines.push(`<div class="warn">${T("挂牌价 ", "Posted price ")}${p}${T("：成交概率 ", ": trade probability ")}${pct(q * (1 - q))}${T("，捕获第一最优剩余的 ", ", captures ")}<b>${pct(3 * q * (1 - q))}</b>${T("（p = 50 时最高，75%）。", " of first-best surplus (max 75% at p = 50).")}</div>`);
    } else {
      const o = outcome("vcg", v, c);
      if (o.trade) lines.push(`<div class="ok">v > c${T("：成交。买家付卖家的成本 ", ": trade. Buyer pays the seller's cost ")}<b>${c}</b>${T("，卖家收买家的估值 ", ", seller receives the buyer's value ")}<b>${v}</b>${T("；买家赚 ", "; buyer gains ")}${f1(o.bSurplus)}${T("，卖家赚 ", ", seller gains ")}${f1(o.sSurplus)}${T("，设计者倒贴 ", ", designer pays in ")}<b>${f1(-o.designer)}</b>${T("。", ".")}</div>`);
      else lines.push(`<div>v ≤ c${T("：不成交，谁也不付钱。", ": no trade, nobody pays.")}</div>`);
      lines.push(`<div class="warn">${T("说真话是占优策略、每笔该成的都成、谁也不亏——但设计者平均每对要贴 100/6 ≈ 16.67，恰好等于全部期望交易剩余。", "Truth is dominant, every worthwhile deal closes, nobody loses — but the designer pays in 100/6 ≈ 16.67 per pair on average, exactly the entire expected gains from trade.")}</div>`);
    }
    $("log").innerHTML = lines.join("");
  }

  // ---------- (c, v) 方格 SVG ----------
  function paintSvg() {
    const L = 40, Tp = 14, S = 200; // 左边距、上边距、边长
    const X = (cc) => L + (cc / 100) * S, Y = (vv) => Tp + S - (vv / 100) * S;
    let shade = "";
    const effTri = `${X(0)},${Y(0)} ${X(0)},${Y(100)} ${X(100)},${Y(100)}`;
    if (mech === "eff" || mech === "vcg") {
      shade += `<polygon points="${effTri}" fill="var(--green-soft)"/>`;
    } else if (mech === "da") {
      shade += `<polygon points="${effTri}" fill="var(--red-soft)"/>`;
      shade += `<polygon points="${X(0)},${Y(25)} ${X(0)},${Y(100)} ${X(75)},${Y(100)}" fill="var(--green-soft)"/>`;
      shade += `<line x1="${X(0)}" y1="${Y(25)}" x2="${X(75)}" y2="${Y(100)}" stroke="var(--green)" stroke-width="1.5"/>`;
    } else {
      shade += `<polygon points="${effTri}" fill="var(--red-soft)"/>`;
      shade += `<rect x="${X(0)}" y="${Y(100)}" width="${X(p) - X(0)}" height="${Y(p) - Y(100)}" fill="var(--green-soft)" stroke="var(--blue)" stroke-width="1.2" stroke-dasharray="4 3"/>`;
    }
    const legend = mech === "eff" || mech === "vcg"
      ? T("绿：v > c 全部成交", "green: every v > c trades")
      : mech === "da" ? T("绿：v − c ≥ 25 成交；红：有效但谈崩", "green: v − c ≥ 25 trades; red: efficient but lost")
      : T("绿：v ≥ p ≥ c 成交；红：有效但错过", "green: v ≥ p ≥ c trades; red: efficient but missed");
    $("svg").innerHTML = `<svg viewBox="0 0 290 250" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif" style="width:100%;max-width:340px;display:block">
      <rect x="${X(0)}" y="${Y(100)}" width="${S}" height="${S}" fill="var(--surface-2)" stroke="var(--line)"/>
      ${shade}
      <line x1="${X(0)}" y1="${Y(0)}" x2="${X(100)}" y2="${Y(100)}" stroke="var(--ink)" stroke-width="1.4"/>
      <text x="${X(72)}" y="${Y(20)}" font-size="9.5" fill="var(--muted)" text-anchor="middle">v &lt; c</text>
      <text x="${X(0) - 4}" y="${Y(100) + 4}" font-size="9" fill="var(--muted)" text-anchor="end">100</text>
      <text x="${X(0) - 4}" y="${Y(0) + 4}" font-size="9" fill="var(--muted)" text-anchor="end">0</text>
      <text x="${X(100)}" y="${Y(0) + 12}" font-size="9" fill="var(--muted)" text-anchor="middle">100</text>
      <text x="${X(50)}" y="${Y(0) + 12}" font-size="9" fill="var(--muted)" text-anchor="middle">c →</text>
      <text x="${X(0) - 14}" y="${Y(50)}" font-size="9" fill="var(--muted)" text-anchor="middle" transform="rotate(-90 ${X(0) - 14} ${Y(50)})">v ↑</text>
      <circle cx="${X(c)}" cy="${Y(v)}" r="5" fill="var(--orange)" stroke="var(--ink)" stroke-width="1.2"/>
      <text x="${X(0)}" y="${Y(0) + 26}" font-size="9" fill="var(--muted)">${legend}</text>
    </svg>`;
  }

  // ---------- 解析统计行 ----------
  function paintStats() {
    const a = analytic(mech);
    $("s-eff").textContent = pct(a.eff);
    const bud = $("s-bud"); bud.textContent = (a.budget < 0 ? "−" : "") + f2(Math.abs(a.budget)); bud.className = "v " + (a.budget < 0 ? "neg" : "pos");
    const ic = $("s-ic"); ic.textContent = a.ic ? T("是（" + a.icNote + "）", "yes (" + a.icNote + ")") : T("否（" + a.icNote + "）", "no (" + a.icNote + ")"); ic.className = "v " + (a.ic ? "pos" : "neg");
    const ir = $("s-ir"); ir.textContent = a.ir ? T("是", "yes") : T("否", "no"); ir.className = "v " + (a.ir ? "pos" : "neg");
  }

  // ---------- 蒙特卡洛 ----------
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function simulate() {
    const N = 10000, rnd = mulberry32(20071983);
    const keys = ["eff", "da", "post", "vcg"];
    const acc = {}; keys.forEach((k) => { acc[k] = { effTrades: 0, gains: 0, budget: 0, bS: 0, sS: 0 }; });
    let effCount = 0, fbGains = 0;
    for (let i = 0; i < N; i++) {
      const vv = rnd() * 100, cc = rnd() * 100;
      if (vv > cc) { effCount++; fbGains += vv - cc; }
      for (const k of keys) {
        const o = outcome(k, vv, cc, { report: vv, p });
        const a = acc[k];
        if (o.trade) { if (vv > cc) a.effTrades++; a.gains += vv - cc; a.budget += o.designer; a.bS += o.bSurplus; a.sS += o.sSurplus; }
      }
    }
    const res = {};
    for (const k of keys) {
      const a = acc[k];
      res[k] = { fracEff: a.effTrades / effCount, gainsPct: a.gains / fbGains, budget: a.budget / N, bS: a.bS / N, sS: a.sS / N };
    }
    return { res, fb: fbGains / N, N };
  }

  function bar(label, val, max, cls, txt) {
    const w = Math.max(0, Math.min(100, (val / max) * 100));
    return `<div class="bar2"><div class="lab">${label}</div><div class="track"><div class="fill" style="width:${w.toFixed(1)}%;background:${cls}"></div></div><div class="val">${txt}</div></div>`;
  }

  function paintCmp() {
    const box = $("cmp");
    if (!sim) { box.innerHTML = `<div class="demo-meta" style="grid-column:1/-1">${T("点“模拟 10,000 对”，比较四种机制：实现了多少该成的交易、拿到了多少剩余、设计者贴了多少钱。", "Click “Simulate 10,000 pairs” to compare the four mechanisms: how many worthwhile trades happen, how much surplus is captured, how much the designer pays in.")}</div>`; return; }
    const { res, fb } = sim;
    box.innerHTML = Object.keys(MECHS).map((k) => {
      const x = res[k];
      const hl = k === mech ? " hl" : "";
      const budTxt = (x.budget < -0.005 ? "−" : x.budget > 0.005 ? "+" : "") + f2(Math.abs(x.budget));
      return `<div class="cmp-cell${hl}"><h5>${MECHS[k].name}${k === "eff" ? T("（假设都说真话）", " (assuming truthful reports)") : k === "post" ? " p = " + p : ""}</h5>
        ${bar(T("有效交易实现", "Efficient trades"), x.fracEff, 1, "var(--orange)", pct(x.fracEff))}
        ${bar(T("剩余捕获", "Surplus captured"), x.gainsPct, 1, "var(--green)", pct(x.gainsPct))}
        ${bar(T("买家平均剩余", "Avg buyer surplus"), x.bS, fb, "var(--blue)", f2(x.bS))}
        ${bar(T("卖家平均剩余", "Avg seller surplus"), x.sS, fb, "var(--blue)", f2(x.sS))}
        <div class="demo-meta">${T("设计者净预算 / 对：", "Designer's net budget / pair: ")}<b style="color:${x.budget < -0.005 ? "var(--red)" : "var(--green)"}">${budTxt}</b>${k === "vcg" ? T("（≈ 第一最优剩余 " + f2(fb) + "，全部贴进去）", " (≈ first-best surplus " + f2(fb) + ", all paid in)") : ""}</div>
      </div>`;
    }).join("");
  }

  function paint() {
    paintLog(); paintSvg(); paintStats(); paintCmp();
  }

  // ---------- 事件 ----------
  $("seg").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    mech = b.dataset.m;
    $("seg").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    paintExtra(); paint();
  }));
  $("v-in").addEventListener("input", (e) => { v = +e.target.value; $("v").textContent = v; paint(); });
  $("c-in").addEventListener("input", (e) => { c = +e.target.value; $("c").textContent = c; paint(); });
  $("sim").addEventListener("click", () => { sim = simulate(); paintCmp(); });

  paintExtra();
  paint();
}
