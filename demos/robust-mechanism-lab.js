// 交互演示：稳健机制实验室——三页：
//  1) 时钟 vs 密封：设定投标人人群（理性 / 困惑者 / 抄一价逻辑的压价者），模拟 3,000 场单物品拍卖，
//     比较密封二价与上升式时钟的配置效率、收入与“亏损成交”频率；并画出一个困惑投标人在决策节点上看到的
//     “如实的最差 vs 偏离的最好”（Li 2017 的 OSP 判据）。
//  2) 稳健的价格：假设分布 vs 真实分布，比较贝叶斯最优保留价（按假设算）、单样本免先验机制与无保留价的收入。
//  3) 现时偏差用户的契约：健身房式月费 vs 单次付费，β、天真型比例、监管开关；算厂商利润与消费者福利。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 确定性随机数 ----------
  function rng(seed) {
    let s = seed >>> 0 || 1;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  const S = {
    tab: "auction",
    // tab 1
    confused: 0.3, shader: 0.1, mag: 0.15, n: 4, clockPrice: 105,
    // tab 2
    assumed: "uniform", wrong: false, trueKey: "low", n2: 2,
    // tab 3
    beta: 0.7, naive: 0.6, fee: 80, pv: 10, regulated: false,
  };
  const stats = {};

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧪 稳健机制实验室：同一个均衡，换一群真人，规则还站得住吗", "🧪 Robust mechanism lab: same equilibrium, real people — does the rule still stand?")}</div>
      <div class="demo-block">
        <div class="demo-btns" id="rml-tabs">
          <button class="demo-btn active" data-tab="auction">${T("① 时钟 vs 密封", "① Clock vs sealed")}</button>
          <button class="demo-btn" data-tab="robust">${T("② 稳健的价格", "② Price of robustness")}</button>
          <button class="demo-btn" data-tab="contract">${T("③ 现时偏差用户的契约", "③ Contract for present-biased users")}</button>
        </div>
      </div>
      <div id="rml-panel"></div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("效率：密封 / 时钟", "Efficiency: sealed / clock")}</div><div class="v acc" id="rml-s-eff">–</div></div>
        <div class="stat"><div class="k">${T("收入：密封 / 时钟", "Revenue: sealed / clock")}</div><div class="v" id="rml-s-rev">–</div></div>
        <div class="stat"><div class="k">${T("稳健差距（单样本 − 假设保留价）", "Robustness gap (single-sample − assumed reserve)")}</div><div class="v" id="rml-s-gap">–</div></div>
        <div class="stat"><div class="k">${T("福利：月费 / 单次", "Welfare: flat / per-visit")}</div><div class="v" id="rml-s-wel">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "第 ① 页：把<strong>困惑者比例</strong>往上拉，看密封二价的效率和“亏损成交”一路变差，而时钟拍卖几乎不动——同一个均衡，不同的明显度；再拖动时钟价格，看“留下的最差”何时跌到“退出的最好”之下。第 ② 页：先在假设正确时看单样本机制比最优保留价少赚多少（稳健的价格），再打开“假设错了”，看你更愿意在不知道分布时部署哪一个。第 ③ 页：拉低 β、拉高天真型比例，看月费对厂商多赚多少、对用户多亏多少，再打开监管。",
        "Tab ①: raise the <strong>confused share</strong> and watch the sealed auction's efficiency and loss trades deteriorate while the clock barely moves — same equilibrium, different obviousness; then drag the clock price to see when “worst of staying” drops below “best of quitting.” Tab ②: with the assumption right, see how much the single-sample mechanism gives up versus the optimal reserve (the price of robustness), then switch on “the assumption was wrong” and ask which one you'd rather have deployed blind. Tab ③: lower β and raise the naïve share to see how much the flat fee earns the firm and costs the users, then switch on regulation."
      )}</p>
    </div>`;

  const $ = (sel) => root.querySelector(sel);
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  const pct = (x) => (x * 100).toFixed(0) + "%";
  const pct1 = (x) => (x * 100).toFixed(1) + "%";
  const bar = (lab, frac, val, color) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${Math.max(0, Math.min(1, frac)) * 100}%;background:${color}"></div></div><span class="val">${val}</span></div>`;
  const slider = (id, lab, min, max, step, val, show) => `
    <div class="demo-block">
      <label class="demo-label">${lab} <b id="${id}-v">${show}</b></label>
      <input class="demo-slider" type="range" min="${min}" max="${max}" step="${step}" value="${val}" id="${id}" />
    </div>`;

  // =====================================================================
  // ① 时钟 vs 密封
  // =====================================================================
  const NA = 3000;
  function simAuctions() {
    const r = rng(20170 + Math.round(S.confused * 100) * 7 + Math.round(S.shader * 100) * 13 + Math.round(S.mag * 100) * 17 + S.n);
    const res = { sealed: { eff: 0, rev: 0, loss: 0 }, clock: { eff: 0, rev: 0, loss: 0 } };
    const shade = (S.n - 1) / S.n; // 一价拍卖均匀分布均衡出价系数，被误用到二价格式
    for (let k = 0; k < NA; k++) {
      const vals = [], types = [];
      for (let i = 0; i < S.n; i++) {
        vals.push(100 * r());
        const u = r();
        types.push(u < S.confused ? "c" : u < S.confused + S.shader ? "s" : "r");
      }
      const best = vals.indexOf(Math.max(...vals));
      // 密封二价
      const bids = vals.map((v, i) => types[i] === "c" ? v * (1 + S.mag * r()) : types[i] === "s" ? v * shade : v);
      tally(res.sealed, vals, bids, best);
      // 上升式时钟：退出价 = 估值；困惑者残余误差为密封误差的 1/8（Li 2017：时钟里错误极少但非零）
      const drops = vals.map((v, i) => types[i] === "c" ? v * (1 + (S.mag / 8) * r()) : v);
      tally(res.clock, vals, drops, best);
    }
    for (const f of ["sealed", "clock"]) { res[f].eff /= NA; res[f].rev /= NA; res[f].loss /= NA; }
    return res;
  }
  function tally(acc, vals, bids, best) {
    let w = 0, second = -1;
    for (let i = 1; i < bids.length; i++) if (bids[i] > bids[w]) w = i;
    for (let i = 0; i < bids.length; i++) if (i !== w && bids[i] > second) second = bids[i];
    const price = Math.max(0, second);
    if (w === best) acc.eff += 1;
    acc.rev += price;
    if (price > vals[w] + 1e-9) acc.loss += 1;
  }

  function paintAuction() {
    const panel = $("#rml-panel");
    panel.innerHTML = `
      <div class="demo-grid">
        <div>
          ${slider("rml-conf", T("困惑者比例（密封里出价高于估值，时钟里基本正确）", "Confused share (overbid in sealed; near-correct in the clock)"), 0, 0.8, 0.05, S.confused, pct(S.confused))}
          ${slider("rml-shad", T("压价者比例（把一价逻辑抄到二价格式，出价 v×(n−1)/n）", "Shader share (apply first-price logic to the second-price format: bid v×(n−1)/n)"), 0, 0.5, 0.05, S.shader, pct(S.shader))}
        </div>
        <div>
          ${slider("rml-mag", T("困惑者的过度出价幅度（最多高出估值）", "Confused overbid magnitude (up to, above value)"), 0, 0.5, 0.05, S.mag, pct(S.mag))}
          ${slider("rml-n", T("每场拍卖的投标人数 n", "Bidders per auction n"), 2, 8, 1, S.n, S.n)}
        </div>
      </div>
      <div class="cmp" id="rml-cmp"></div>
      <div class="demo-block" style="margin-top:12px">
        <label class="demo-label">${T("一个估值 100 的困惑投标人在决策节点上看到什么（Li 2017 的判据：如实的最差 vs 偏离的最好）", "What a confused bidder with value 100 sees at the decision node (Li 2017: worst of truth vs best of deviation)")}</label>
        <div class="cmp" id="rml-osp"></div>
        ${slider("rml-cp", T("时钟当前价格", "Current clock price"), 50, 140, 1, S.clockPrice, S.clockPrice)}
      </div>`;
    const hook = (id, key, fmt, scale = 1) => {
      $("#" + id).addEventListener("input", (e) => { S[key] = +e.target.value * scale; $("#" + id + "-v").textContent = fmt(S[key]); if (key === "clockPrice") paintOSP(); else runAuction(); });
    };
    hook("rml-conf", "confused", pct); hook("rml-shad", "shader", pct); hook("rml-mag", "mag", pct); hook("rml-n", "n", (x) => x); hook("rml-cp", "clockPrice", (x) => x);
    runAuction();
  }

  function runAuction() {
    // 困惑者 + 压价者不能超过 100%
    if (S.confused + S.shader > 1) { S.shader = Math.max(0, 1 - S.confused); const el = $("#rml-shad"); if (el) { el.value = S.shader; $("#rml-shad-v").textContent = pct(S.shader); } }
    const res = simAuctions();
    stats.auction = res;
    const cell = (title, d, cls) => `
      <div class="cmp-cell ${cls}">
        <h5>${title}</h5>
        ${bar(T("效率", "Efficiency"), d.eff, pct1(d.eff), "var(--green)")}
        ${bar(T("收入", "Revenue"), d.rev / 100, f1(d.rev), "var(--orange)")}
        ${bar(T("亏损成交", "Loss trades"), d.loss, pct1(d.loss), "var(--red)")}
      </div>`;
    $("#rml-cmp").innerHTML =
      cell(T("密封二价（维克里）——策略防伪，但不是 OSP", "Sealed second-price (Vickrey) — strategy-proof, not OSP"), res.sealed, "cold") +
      cell(T("上升式时钟——同一均衡，明显防策略", "Ascending clock — same equilibrium, obviously strategy-proof"), res.clock, "hl");
    paintOSP();
    paintStats();
  }

  function paintOSP() {
    const m = S.mag, p = S.clockPrice;
    const devBest = 100, devWorst = -100 * m; // 偏离出 100(1+m)：最好 = 对手几乎不出价、赚约 100；最差 = 对手出到 100(1+m)、亏 100m
    const stayWorst = Math.min(0, 100 - p), quitBest = 0;
    const row = (lab, v, color) => `<div class="stage-bar"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${Math.min(100, Math.abs(v))}%;background:${color}"></div></div><span class="val">${Math.abs(v) < 1e-9 ? "0" : (v > 0 ? "+" : "−") + f1(Math.abs(v))}</span></div>`;
    $("#rml-osp").innerHTML = `
      <div class="cmp-cell cold">
        <h5>${T("密封：节点“出多少？”", "Sealed: node “what to bid?”")}</h5>
        <div class="stages">
          ${row(T("如实出 100 · 最差", "Truthful 100 · worst"), 0, "var(--orange)")}
          ${row(T("偏离出 " + Math.round(100 * (1 + m)) + " · 最好", "Deviate " + Math.round(100 * (1 + m)) + " · best"), devBest, "var(--blue)")}
          ${row(T("偏离出 " + Math.round(100 * (1 + m)) + " · 最差", "Deviate " + Math.round(100 * (1 + m)) + " · worst"), devWorst, "var(--red)")}
        </div>
        <div class="demo-meta">${T("偏离的最好（+100）高于如实的最差（0）：要看出偏离总体不划算，必须想象对手出价的各种情形——<b>不是 OSP</b>。", "The best deviation (+100) beats the worst truthful outcome (0): seeing that deviation doesn't pay requires imagining the rival's bids — <b>not OSP</b>.")}</div>
      </div>
      <div class="cmp-cell hl">
        <h5>${T("时钟：节点“价格 " + p + "，留还是退？”", "Clock: node “price " + p + ", stay or quit?”")}</h5>
        <div class="stages">
          ${row(T("留下 · 最差", "Stay · worst"), stayWorst, stayWorst < 0 ? "var(--red)" : "var(--orange)")}
          ${row(T("退出 · 最好", "Quit · best"), quitBest, "var(--orange)")}
        </div>
        <div class="demo-meta">${p <= 100
          ? T("价格 ≤ 估值：留下的最差是 0，退出的最好也是 0——留下不差，不用想象对手。<b>OSP</b>。", "Price ≤ value: worst of staying is 0, best of quitting is 0 — staying is no worse, no rival to imagine. <b>OSP</b>.")
          : T("价格 > 估值：留下的最差是 −" + f1(p - 100) + "，退出的最好是 0——退出<b>明显</b>更好。", "Price > value: worst of staying is −" + f1(p - 100) + ", best of quitting is 0 — quitting is <b>obviously</b> better.")}
        </div>
      </div>`;
  }

  // =====================================================================
  // ② 稳健的价格
  // =====================================================================
  const DIST = {
    uniform: { name: T("均匀 U[0,100]", "Uniform U[0,100]"), draw: (r) => 100 * r() },
    low: { name: T("偏低的均匀 U[0,60]", "Low uniform U[0,60]"), draw: (r) => 60 * r() },
    expo: { name: T("指数型（均值约 40，截断于 100）", "Exponential-like (mean ≈ 40, capped at 100)"), draw: (r) => Math.min(100, -40 * Math.log(1 - r() + 1e-12)) },
    bimodal: { name: T("双峰（一半 U[10,30]，一半 U[70,90]）", "Bimodal (half U[10,30], half U[70,90])"), draw: (r) => (r() < 0.5 ? 10 + 20 * r() : 70 + 20 * r()) },
  };
  const ALT = { uniform: "low", low: "uniform", expo: "low", bimodal: "low" };
  const NR = 6000;

  // 分层抽样：第一位投标人的均匀数按 (k + u)/NR 分层，降低蒙特卡洛噪声（n = 1 时保留价曲线几乎精确）
  function sample(distKey, n, seed) {
    const r = rng(seed);
    const out = [];
    for (let k = 0; k < NR; k++) {
      const v = [];
      let first = true;
      const rs = () => { if (first) { first = false; return (k + r()) / NR; } return r(); };
      v.push(DIST[distKey].draw(rs));
      for (let i = 1; i < n; i++) v.push(DIST[distKey].draw(r));
      out.push(v);
    }
    return out;
  }
  // 二价拍卖 + 保留价 r 的收入
  function spaRevenue(vals, reserve) {
    let w = 0, second = -Infinity;
    for (let i = 1; i < vals.length; i++) if (vals[i] > vals[w]) w = i;
    for (let i = 0; i < vals.length; i++) if (i !== w && vals[i] > second) second = vals[i];
    if (vals[w] < reserve) return 0;
    return Math.max(reserve, second === -Infinity ? 0 : second);
  }
  function meanRevenue(samples, reserve) { let s = 0; for (const v of samples) s += spaRevenue(v, reserve); return s / samples.length; }
  function bestReserve(samples) {
    let best = 0, bestRev = -1;
    for (let r = 0; r <= 100; r += 1) { const rev = meanRevenue(samples, r); if (rev > bestRev) { bestRev = rev; best = r; } }
    return { r: best, rev: bestRev };
  }
  // 单样本机制：n ≥ 2 时随机牺牲一位投标人当保留价；n = 1 时从市场另抽一个样本当保留价
  function singleSample(trueKey, n, seed) {
    const r = rng(seed);
    let s = 0;
    for (let k = 0; k < NR; k++) {
      const v = []; for (let i = 0; i < n; i++) v.push(DIST[trueKey].draw(r));
      if (n === 1) { const smp = DIST[trueKey].draw(r); s += v[0] >= smp ? smp : 0; }
      else { const smp = v[0]; s += spaRevenue(v.slice(1), smp); }
    }
    return s / NR;
  }

  function paintRobust() {
    const panel = $("#rml-panel");
    const seg = (id, cur) => `<div class="demo-seg" id="${id}">${Object.entries(DIST).map(([k, d]) => `<button class="${k === cur ? "on" : ""}" data-d="${k}">${d.name}</button>`).join("")}</div>`;
    panel.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("你假设的估值分布（用它算贝叶斯最优保留价）", "The value distribution you assume (used to compute the Bayesian-optimal reserve)")}</label>
        ${seg("rml-assumed", S.assumed)}
      </div>
      <div class="demo-grid">
        ${slider("rml-n2", T("投标人数 n", "Bidders n"), 1, 6, 1, S.n2, S.n2)}
        <div class="demo-block">
          <div class="demo-btns"><button class="demo-btn ${S.wrong ? "active" : ""}" id="rml-wrong">${T("假设错了：真实分布其实是另一个", "The assumption was wrong: the true distribution is different")}</button></div>
          <div id="rml-truewrap" style="margin-top:8px;${S.wrong ? "" : "display:none"}">
            <label class="demo-label">${T("真实分布（现实）", "True distribution (reality)")}</label>
            ${seg("rml-true", S.trueKey)}
          </div>
          <div class="demo-meta" id="rml-truenote"></div>
        </div>
      </div>
      <div class="cmp-3" id="rml-rob"></div>
      <div class="demo-log" id="rml-roblog" style="margin-top:12px"></div>`;
    const wire = (id, key) => $("#" + id).querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { S[key] = b.dataset.d; $("#" + id).querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); if (key === "assumed" && S.wrong) { S.trueKey = ALT[S.assumed]; $("#rml-true").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x.dataset.d === S.trueKey)); } runRobust(); }));
    wire("rml-assumed", "assumed"); wire("rml-true", "trueKey");
    $("#rml-n2").addEventListener("input", (e) => { S.n2 = +e.target.value; $("#rml-n2-v").textContent = S.n2; runRobust(); });
    $("#rml-wrong").addEventListener("click", () => {
      S.wrong = !S.wrong; $("#rml-wrong").classList.toggle("active", S.wrong);
      if (S.wrong) { S.trueKey = ALT[S.assumed]; $("#rml-true").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x.dataset.d === S.trueKey)); }
      $("#rml-truewrap").style.display = S.wrong ? "" : "none";
      runRobust();
    });
    runRobust();
  }

  function computeRobust() {
    const trueKey = S.wrong ? S.trueKey : S.assumed;
    const assumedS = sample(S.assumed, S.n2, 777 + S.n2);
    const trueS = sample(trueKey, S.n2, 991 + S.n2);
    const bayes = bestReserve(assumedS);                 // 按假设算出的保留价
    const bayesOnTrue = meanRevenue(trueS, bayes.r);      // 该保留价在现实里的收入
    const oracle = bestReserve(trueS);                    // 若知道真实分布的最优
    const noRes = meanRevenue(trueS, 0);
    const plusOne = meanRevenue(sample(trueKey, S.n2 + 1, 555 + S.n2), 0); // Bulow–Klemperer：多一个投标人、不设保留价
    const single = singleSample(trueKey, S.n2, 1313 + S.n2);
    return { trueKey, bayes, bayesOnTrue, oracle, noRes, plusOne, single };
  }

  function runRobust() {
    const R = computeRobust();
    stats.robust = R;
    $("#rml-truenote").innerHTML = T("真实分布：", "True distribution: ") + "<b>" + DIST[R.trueKey].name + "</b>" + (S.wrong ? T("（与假设不同）", " (differs from the assumption)") : T("（与假设相同）", " (same as assumed)"));
    const top = Math.max(R.oracle.rev, R.bayesOnTrue, R.noRes, R.single, 1);
    const cell = (title, rev, cls, note) => `
      <div class="cmp-cell ${cls}">
        <h5>${title}</h5>
        <div class="v" style="font-size:22px;font-weight:700">${f1(rev)}</div>
        ${bar(T("占真实最优", "of true optimum"), rev / Math.max(R.oracle.rev, 1e-9), pct(rev / Math.max(R.oracle.rev, 1e-9)), "var(--orange)")}
        <div class="demo-meta">${note}</div>
      </div>`;
    $("#rml-rob").innerHTML =
      cell(T("贝叶斯最优保留价（按假设）", "Bayesian-optimal reserve (per assumption)"), R.bayesOnTrue, S.wrong ? "cold" : "hl",
        T("保留价 r = " + R.bayes.r + "。假设正确时它就是最优；假设错了时收入 " + f1(R.bayesOnTrue) + "，而知道真相本可拿 " + f1(R.oracle.rev) + "。", "Reserve r = " + R.bayes.r + ". Optimal when the assumption is right; when wrong it earns " + f1(R.bayesOnTrue) + " against " + f1(R.oracle.rev) + " had you known.")) +
      cell(T("单样本机制（免先验）", "Single-sample mechanism (prior-free)"), R.single, S.wrong ? "hl" : "",
        S.n2 === 1 ? T("从市场另抽一个样本当保留价。DRY 2015：对正则分布保证 ≥ 最优的 1/2。", "One extra market sample as the reserve. DRY 2015: ≥ 1/2 of optimal for regular distributions.")
          : T("随机牺牲一位投标人，把他的估值当其余人的保留价——不需要知道任何分布。", "Sacrifice one random bidder and use his value as the reserve for the rest — no distribution needed.")) +
      cell(T("无保留价二价拍卖", "Second-price, no reserve"), R.noRes, "",
        T("不依赖任何假设。Bulow–Klemperer：多请一个投标人（n+1 人、无保留价）能拿 " + f1(R.plusOne) + "，不低于 n 人的最优机制 " + f1(R.oracle.rev) + "。", "Assumption-free. Bulow–Klemperer: one more bidder (n+1, no reserve) earns " + f1(R.plusOne) + ", at least the n-bidder optimum of " + f1(R.oracle.rev) + "."));
    const gap = R.single - R.bayesOnTrue;
    const lines = [];
    lines.push(`<div>${T("真实分布下的最优保留价 r* = ", "Optimal reserve under the true distribution r* = ")}<b>${R.oracle.r}</b>${T("，最优收入 ", ", optimal revenue ")}<b>${f1(R.oracle.rev)}</b>${T("。", ".")}</div>`);
    if (!S.wrong) lines.push(`<div class="warn">${T("假设正确：稳健的价格 = 单样本比最优少赚 ", "Assumption right: the price of robustness = the single-sample mechanism earns ")}<b>${f1(-gap)}</b>${T("（占最优的 " + pct(-gap / Math.max(R.oracle.rev, 1e-9)) + "）。买家少时尤其贵。", " less than the optimum (" + pct(-gap / Math.max(R.oracle.rev, 1e-9)) + " of it). Especially expensive with few bidders.")}</div>`);
    else lines.push(`<div class="${gap > 0 ? "ok" : "warn"}">${T("假设错了：按假设定的保留价收入掉到 ", "Assumption wrong: the assumed reserve's revenue falls to ")}<b>${f1(R.bayesOnTrue)}</b>${T("，单样本机制拿到 ", "; the single-sample mechanism earns ")}<b>${f1(R.single)}</b>${T("——差距 " + (gap >= 0 ? "+" : "") + f1(gap) + "。这就是你在不知道分布时买的保险。", " — a gap of " + (gap >= 0 ? "+" : "") + f1(gap) + ". That is the insurance you bought by not relying on the distribution.")}</div>`);
    if (R.noRes > R.single) lines.push(`<div>${T("注意：n 小时，无保留价甚至胜过单样本——牺牲一个投标人太贵。与其猜分布，不如多拉一个买家：n+1 人无保留价 = " + f1(R.plusOne) + "。", "Note: with small n, no reserve even beats single-sample — sacrificing a bidder is costly. Rather than guessing the distribution, recruit one more buyer: n+1 bidders with no reserve = " + f1(R.plusOne) + ".")}</div>`);
    $("#rml-roblog").innerHTML = lines.join("");
    paintStats();
  }

  // =====================================================================
  // ③ 现时偏差用户的契约
  // =====================================================================
  const B = 30, CMAX = 30, OPP = 12, K = 3, MONTHS = 6; // 长期收益、当下成本上限、每月机会数、厂商边际成本、月数
  // 当下成本 c 的密度递增：f(c) = 2c/C²（“难去的日子比好去的日子多”），F(c) = (c/C)²
  // 门槛 t：当下成本 c ≤ t 时去；实际门槛 = β·B − p；天真型预期门槛 = B − p；清醒型预期门槛 = 实际
  const thr = (beta, p) => Math.max(0, Math.min(CMAX, beta * B - p));
  const prob = (t) => (t / CMAX) * (t / CMAX);
  const surplus = (t, p) => ((B - p) * t * t - (2 / 3) * t * t * t) / (CMAX * CMAX); // 每次机会的长期福利
  function monthly(betaActual, betaPerceived, contract) {
    const p = contract === "flat" ? 0 : S.pv, fee = contract === "flat" ? S.fee : 0;
    const tA = thr(betaActual, p), tP = thr(betaPerceived, p);
    const visits = OPP * prob(tA);
    return {
      perceived: OPP * surplus(tP, p) - fee,           // 签约时以为的月福利
      welfare: OPP * surplus(tA, p) - fee,             // 实际月福利（长期视角）
      profit: fee + visits * (p - K),
      visits,
    };
  }
  // 一个类型在“只提供某契约”或“菜单”下的选择与结果
  function evalType(naive, offer) {
    const bP = naive ? 1 : S.beta;
    const flat = monthly(S.beta, bP, "flat"), pv = monthly(S.beta, bP, "pv");
    const pick = (m) => { // m: 可选契约集合
      let best = null;
      for (const c of m) { const x = c === "flat" ? flat : pv; if (x.perceived >= 0 && (!best || x.perceived > best.perceived)) best = Object.assign({ c }, x); }
      return best; // null = 不签
    };
    const opts = offer === "menu" ? ["flat", "pv"] : [offer];
    const first = pick(opts);
    // 6 个月：不监管 → 锁定第一个月的选择；监管 → 天真型第 2 个月起变清醒（可取消/换约）
    let profit = 0, welfare = 0, visits = 0;
    for (let mth = 0; mth < MONTHS; mth++) {
      let ch = first;
      if (naive && S.regulated && mth >= 1) { const sflat = monthly(S.beta, S.beta, "flat"), spv = monthly(S.beta, S.beta, "pv"); let best = null; for (const c of opts) { const x = c === "flat" ? sflat : spv; if (x.perceived >= 0 && (!best || x.perceived > best.perceived)) best = Object.assign({ c }, x); } ch = best; }
      if (ch) { profit += ch.profit; welfare += ch.welfare; visits += ch.visits; }
    }
    return { first: first ? first.c : null, profit, welfare, visits };
  }

  function paintContract() {
    const panel = $("#rml-panel");
    panel.innerHTML = `
      <div class="demo-grid">
        <div>
          ${slider("rml-beta", T("现时偏差 β（1 = 理性；越小越冲动）", "Present bias β (1 = rational; lower = more impulsive)"), 0.4, 1, 0.05, S.beta, S.beta.toFixed(2))}
          ${slider("rml-naive", T("天真型比例（以为自己 β = 1）", "Naïve share (believe their β = 1)"), 0, 1, 0.1, S.naive, pct(S.naive))}
        </div>
        <div>
          ${slider("rml-fee", T("月费（不限次）", "Flat monthly fee (unlimited visits)"), 20, 140, 5, S.fee, S.fee)}
          ${slider("rml-pv", T("单次价格", "Per-visit price"), 2, 20, 1, S.pv, S.pv)}
        </div>
      </div>
      <div class="demo-block">
        <div class="demo-btns"><button class="demo-btn ${S.regulated ? "active" : ""}" id="rml-reg">${T("监管：冷静期 + 取消和注册一样容易（天真型第 2 个月起按真实行为重新选择）", "Regulated: cooling-off + cancellation as easy as sign-up (naïfs re-choose from month 2 on their real behavior)")}</button></div>
        <div class="demo-meta">${T("模型：每月 12 次机会，每次长期收益 30，当下成本 c 在 [0,30] 上密度递增（难去的日子更多）；执行时只在 c ≤ β×30 − 价格 时去；厂商每次服务成本 3；共 6 个月。", "Model: 12 opportunities a month, long-run benefit 30 each, immediate cost c on [0,30] with increasing density (hard days are more common); you go only when c ≤ β×30 − price; the firm's cost per visit is 3; horizon 6 months.")}</div>
      </div>
      <div class="cmp-3" id="rml-con"></div>
      <div class="demo-log" id="rml-conlog" style="margin-top:12px"></div>`;
    const hook = (id, key, fmt) => $("#" + id).addEventListener("input", (e) => { S[key] = +e.target.value; $("#" + id + "-v").textContent = fmt(S[key]); runContract(); });
    hook("rml-beta", "beta", (x) => x.toFixed(2)); hook("rml-naive", "naive", pct); hook("rml-fee", "fee", (x) => x); hook("rml-pv", "pv", (x) => x);
    $("#rml-reg").addEventListener("click", () => { S.regulated = !S.regulated; $("#rml-reg").classList.toggle("active", S.regulated); runContract(); });
    runContract();
  }

  function runContract() {
    const offers = ["flat", "pv", "menu"];
    const out = {};
    for (const o of offers) {
      const nv = evalType(true, o), so = evalType(false, o);
      out[o] = {
        profit: S.naive * nv.profit + (1 - S.naive) * so.profit,
        welfare: S.naive * nv.welfare + (1 - S.naive) * so.welfare,
        nv, so,
      };
    }
    stats.contract = out;
    const maxAbs = Math.max(1, ...offers.flatMap((o) => [Math.abs(out[o].profit), Math.abs(out[o].welfare)]));
    const name = { flat: T("只卖月费", "Flat fee only"), pv: T("只卖单次", "Per-visit only"), menu: T("菜单：两种都卖", "Menu: both offered") };
    const pickName = (c) => c === "flat" ? T("月费", "flat") : c === "pv" ? T("单次", "per-visit") : T("不签", "none");
    const cell = (o) => `
      <div class="cmp-cell ${o === "menu" ? "hl" : ""}">
        <h5>${name[o]}</h5>
        ${bar(T("厂商利润", "Firm profit"), out[o].profit / maxAbs, f1(out[o].profit), "var(--orange)")}
        ${bar(T("用户福利", "User welfare"), Math.max(0, out[o].welfare) / maxAbs, f1(out[o].welfare), out[o].welfare >= 0 ? "var(--green)" : "var(--red)")}
        <div class="demo-meta">${T("天真型选：", "Naïfs pick: ")}<b>${pickName(out[o].nv.first)}</b>${T("；清醒型选：", "; sophisticates pick: ")}<b>${pickName(out[o].so.first)}</b>${T("。人均 6 个月到访 ", ". Visits over 6 months per person: ")}${f1(S.naive * out[o].nv.visits + (1 - S.naive) * out[o].so.visits)}</div>
      </div>`;
    $("#rml-con").innerHTML = offers.map(cell).join("");
    // 解读
    const tA = thr(S.beta, 0), tP = thr(1, 0);
    const lines = [];
    lines.push(`<div>${T("月费下：天真型签约时以为每月去 ", "Under the flat fee a naïf expects ")}<b>${f1(OPP * prob(tP))}</b>${T(" 次，实际去 ", " visits a month and makes ")}<b>${f1(OPP * prob(tA))}</b>${T(" 次；折合每次 ", "; implied price per visit ")}<b>${OPP * prob(tA) > 0 ? f1(S.fee / (OPP * prob(tA))) : "∞"}</b>${T("，而单次票只要 " + S.pv + "。这正是 DellaVigna–Malmendier 的“付钱不去健身房”。", " against a per-visit ticket of " + S.pv + " — DellaVigna–Malmendier's “paying not to go to the gym.”")}</div>`);
    const premN = monthly(S.beta, 1, "flat").perceived + S.fee - monthly(S.beta, 1, "pv").perceived;
    const premS = monthly(S.beta, S.beta, "flat").perceived + S.fee - monthly(S.beta, S.beta, "pv").perceived;
    lines.push(`<div>${T("“月费比单次多值多少”——天真型以为 ", "“How much more is the flat fee worth than per-visit?” — a naïf believes ")}<b>${f1(premN)}</b>${T("，清醒型（= 真实）", ", a sophisticate (= truth) ")}<b>${f1(premS)}</b>${T("。厂商把月费定在两者之间（当前 " + S.fee + "），就只有天真型会买——菜单成了甄别天真的工具。", ". Set the fee between them (now " + S.fee + ") and only naïfs buy — the menu screens for naïveté.")}</div>`);
    const nvFlat = out.menu.nv, soMenu = out.menu.so;
    if (nvFlat.first === "flat" && soMenu.first !== "flat") lines.push(`<div class="bad">${T("菜单把人群分开了：天真型被月费吸走，清醒型选单次——厂商靶向的正是“想象中的自己”与“真实的自己”之间的差距。", "The menu screens the population: naïfs are drawn to the flat fee, sophisticates take per-visit — the firm is targeting the gap between the imagined self and the real one.")}</div>`);
    else if (nvFlat.first === "flat" && soMenu.first === "flat") lines.push(`<div>${T("月费足够便宜，连清醒型也买——这时月费不是剥削，而是把单次价格压到边际成本以下的高效定价。", "The flat fee is cheap enough that even sophisticates buy — here it is not exploitation but efficient pricing that pushes the marginal price below cost.")}</div>`);
    if (S.regulated) lines.push(`<div class="ok">${T("监管开启：天真型从第 2 个月起按真实行为重新选择，厂商从月费里赚的“自我误判租”只剩第 1 个月。比较关掉监管时的利润与福利。", "Regulation on: naïfs re-choose from month 2 on their real behavior, so the firm's “misprediction rent” from the flat fee lasts only one month. Compare profit and welfare with regulation off.")}</div>`);
    else lines.push(`<div class="warn">${T("未监管：天真型被锁在第 1 个月的选择里 6 个月。打开监管，看利润与福利怎么此消彼长。", "Unregulated: naïfs are locked into their month-1 choice for 6 months. Switch on regulation to see profit and welfare trade places.")}</div>`);
    $("#rml-conlog").innerHTML = lines.join("");
    paintStats();
  }

  // =====================================================================
  // 全局统计条
  // =====================================================================
  function paintStats() {
    if (stats.auction) {
      $("#rml-s-eff").textContent = pct1(stats.auction.sealed.eff) + " / " + pct1(stats.auction.clock.eff);
      $("#rml-s-rev").textContent = f1(stats.auction.sealed.rev) + " / " + f1(stats.auction.clock.rev);
    }
    if (stats.robust) {
      const g = stats.robust.single - stats.robust.bayesOnTrue;
      const el = $("#rml-s-gap"); el.textContent = (g >= 0 ? "+" : "") + f1(g); el.className = "v " + (g >= 0 ? "pos" : "neg");
    }
    if (stats.contract) {
      $("#rml-s-wel").textContent = f1(stats.contract.flat.welfare) + " / " + f1(stats.contract.pv.welfare);
    }
  }

  // 首次载入：三页都先算一遍，让统计条完整
  stats.auction = simAuctions();
  stats.robust = computeRobust();
  (function initContract() {
    const offers = ["flat", "pv", "menu"], out = {};
    for (const o of offers) { const nv = evalType(true, o), so = evalType(false, o); out[o] = { profit: S.naive * nv.profit + (1 - S.naive) * so.profit, welfare: S.naive * nv.welfare + (1 - S.naive) * so.welfare, nv, so }; }
    stats.contract = out;
  })();

  const paint = { auction: paintAuction, robust: paintRobust, contract: paintContract };
  root.querySelectorAll("#rml-tabs button").forEach((b) => b.addEventListener("click", () => {
    S.tab = b.dataset.tab;
    root.querySelectorAll("#rml-tabs button").forEach((x) => x.classList.toggle("active", x === b));
    paint[S.tab]();
  }));
  paint[S.tab]();
}
