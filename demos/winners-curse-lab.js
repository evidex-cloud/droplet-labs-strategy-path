// 交互演示：共同价值拍卖实验室——抽取 n 个带噪声的估计，自己设定压价幅度，对手天真出价或按顺序统计量修正，
// 揭示赢家/成交价/真实价值/利润；模拟 3,000 场看天真 vs 修正竞标者的平均利润随 n 变化；卖方公开信息（联系原理）。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // —— 状态 ——
  let V = 100;          // 真实（共同）价值，揭示前隐藏
  let sigma = 20;       // 估计噪声 σ
  let n = 5;            // 竞标者人数（含“你”）
  let w = 0;            // 私有价值权重（0 = 纯共同价值）
  let shade = 0;        // 你的压价幅度（以 σ 为单位）
  let rivals = "naive"; // 对手策略：naive / corrected
  let fmt = "first";    // 拍卖格式：first / second
  let disclose = false; // 卖方公开信息：σ 减半
  let draws = null;     // 当前抽样：[{s, t, est}]
  let revealed = false;

  const SIGMA_P = 20;   // 私有品味成分的离散度
  const effSigma = () => (disclose ? sigma / 2 : sigma);

  // —— 随机数：Box–Muller ——
  const randn = () => {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };

  // —— 顺序统计量 c(n) = E[max of n 标准正态]，模拟求得并缓存 ——
  const cCache = {};
  function cMax(k) {
    if (k <= 1) return 0;
    if (cCache[k] != null) return cCache[k];
    const R = 20000; let sum = 0;
    for (let r = 0; r < R; r++) { let m = -Infinity; for (let i = 0; i < k; i++) { const z = randn(); if (z > m) m = z; } sum += m; }
    cCache[k] = sum / R;
    return cCache[k];
  }

  // 修正项（保本）：只作用在共同成分上
  const correction = (k, sg) => (1 - w) * cMax(k) * sg;
  // 均衡式出价 = 保本修正 + 一个随 σ 缩放的利润边际（均衡竞标者不会只出到保本价）
  const MARGIN = 0.3;
  const eqShade = (k, sg) => correction(k, sg) + (1 - w) * MARGIN * sg;

  // —— 一场拍卖 ——
  // bidderShades[i]：第 i 位竞标者的压价（货币单位）。返回 {winner, price, profit, bids, values}
  function runAuction(trueV, sg, k, bidderShades, sample) {
    const bids = [], values = [];
    for (let i = 0; i < k; i++) {
      const d = sample ? sample[i] : { s: trueV + sg * randn(), t: 100 + SIGMA_P * randn() };
      const est = (1 - w) * d.s + w * d.t;          // 对自己价值的估计
      const val = (1 - w) * trueV + w * d.t;        // 自己的真实价值
      bids.push(est - bidderShades[i]); values.push(val);
    }
    let win = 0; for (let i = 1; i < k; i++) if (bids[i] > bids[win]) win = i;
    let second = -Infinity; for (let i = 0; i < k; i++) if (i !== win && bids[i] > second) second = bids[i];
    const price = fmt === "first" || k === 1 ? bids[win] : second;
    return { winner: win, price, profit: values[win] - price, bids, values };
  }

  // 全体同策略的模拟：返回平均赢家利润与平均成交价
  function simulate(k, sg, mode, rounds) {
    const sh = mode === "naive" ? 0 : eqShade(k, sg);
    const shades = new Array(k).fill(sh);
    let p = 0, rev = 0;
    for (let r = 0; r < rounds; r++) { const a = runAuction(100, sg, k, shades, null); p += a.profit; rev += a.price; }
    return { profit: p / rounds, revenue: rev / rounds };
  }

  const money = (x) => (x >= 0 ? "" : "−") + Math.abs(x).toFixed(1);

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🛢️ 共同价值拍卖实验室：赢了，才知道自己是最乐观的那个", "🛢️ Common-value auction lab: you only learn you were the optimist by winning")}</div>

      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("真实价值 V（揭示前对竞标者隐藏）=", "True value V (hidden from bidders until reveal) =")} <b id="wc-V">${V}</b></label>
          <input class="demo-slider" type="range" min="60" max="140" step="1" value="${V}" id="wc-V-in" />
          <label class="demo-label">${T("估计噪声 σ =", "Estimate noise σ =")} <b id="wc-sigma">${sigma}</b></label>
          <input class="demo-slider" type="range" min="5" max="40" step="1" value="${sigma}" id="wc-sigma-in" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("竞标者人数 n（含你）=", "Number of bidders n (including you) =")} <b id="wc-n">${n}</b></label>
          <input class="demo-slider" type="range" min="2" max="12" step="1" value="${n}" id="wc-n-in" />
          <label class="demo-label">${T("私有价值权重 w（0 = 纯共同价值）=", "Private-value weight w (0 = pure common value) =")} <b id="wc-w">${w.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${w}" id="wc-w-in" />
        </div>
      </div>

      <div class="demo-block">
        <div class="demo-row" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
          <span class="demo-label" style="margin:0">${T("拍卖格式", "Format")}${T("：", ": ")}</span>
          <div class="demo-seg" id="wc-fmt"><button data-v="first" class="on">${T("一价密封", "First-price sealed")}</button><button data-v="second">${T("二价密封", "Second-price sealed")}</button></div>
          <span class="demo-label" style="margin:0">${T("对手怎么出价", "Rivals bid")}${T("：", ": ")}</span>
          <div class="demo-seg" id="wc-rivals"><button data-v="naive" class="on">${T("天真：按估计出价", "Naively: their estimate")}</button><button data-v="corrected">${T("修正：估计 − c(n)·σ − 0.3σ 边际", "Corrected: estimate − c(n)·σ − 0.3σ margin")}</button></div>
          <label class="demo-check"><input type="checkbox" id="wc-disclose" /> ${T("卖方公开信息（σ 减半）", "Seller discloses information (σ halved)")}</label>
        </div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("你的压价：出价 = 你的估计 − k·σ，k =", "Your shading: bid = your estimate − k·σ, k =")} <b id="wc-shade">${shade.toFixed(2)}</b> <span id="wc-shade-hint" class="demo-meta" style="display:inline"></span></label>
        <input class="demo-slider" type="range" min="0" max="2.5" step="0.05" value="${shade}" id="wc-shade-in" />
      </div>

      <div class="stat-row">
        <div class="stat"><div class="k">${T("E[最高估计] − V", "E[highest estimate] − V")}</div><div class="v acc" id="wc-st-emax">–</div></div>
        <div class="stat"><div class="k">${T("保本修正 c(n)·σ", "Break-even correction c(n)·σ")}</div><div class="v" id="wc-st-shade">–</div></div>
        <div class="stat"><div class="k">${T("天真赢家的期望利润", "Naive winner's expected profit")}</div><div class="v" id="wc-st-naive">–</div></div>
        <div class="stat"><div class="k">${T("修正赢家的期望利润", "Corrected winner's expected profit")}</div><div class="v" id="wc-st-corr">–</div></div>
      </div>

      <div class="demo-block">
        <div class="demo-btns">
          <button class="demo-btn active" id="wc-draw">${T("🎲 抽取估计", "🎲 Draw estimates")}</button>
          <button class="demo-btn" id="wc-reveal" disabled>${T("🔍 揭示真实价值与赢家", "🔍 Reveal true value & winner")}</button>
          <button class="demo-btn" id="wc-sim">${T("📈 模拟 3,000 场（n = 2…12）", "📈 Simulate 3,000 auctions (n = 2…12)")}</button>
        </div>
        <div id="wc-bidders" style="margin-top:10px"></div>
        <div class="demo-log" id="wc-log" style="margin-top:10px"><div>${T("先抽取估计：每位竞标者拿到一个 V + 噪声 的信号；你是第 1 位。", "Draw estimates first: each bidder receives a signal V + noise; you are bidder 1.")}</div></div>
      </div>

      <div class="demo-block" id="wc-chart-block" style="display:none">
        <label class="demo-label" id="wc-chart-label"></label>
        <div id="wc-chart"></div>
        <div class="demo-meta" id="wc-chart-meta"></div>
      </div>

      <p class="demo-tip">${T(
        "把 n 从 2 拖到 12，看<strong>天真赢家的期望利润一路跌到零以下</strong>——在更多人里赢，意味着你错得更多；而修正过的竞标者始终不亏。然后勾上“卖方公开信息”：σ 减半后，修正项缩小，所有人<strong>出得更高而不是更低</strong>，成交价上升——这就是联系原理。最后把 w 拉到 1：诅咒消失，因为没有共同成分可高估。",
        "Drag n from 2 to 12 and watch <strong>the naive winner's expected profit sink below zero</strong> — winning against more people means you were more wrong — while the corrected bidder stays at or above zero. Then tick “Seller discloses information”: with σ halved the correction shrinks and everyone <strong>bids higher, not lower</strong>, so the price rises — the linkage principle. Finally push w to 1: the curse vanishes, because there is no common component left to overestimate."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector(id);

  // —— 统计行 ——
  function paintStats() {
    const sg = effSigma();
    const emax = correction(n, sg);
    $("#wc-st-emax").textContent = "+" + emax.toFixed(1);
    $("#wc-st-shade").textContent = emax.toFixed(1) + T("（k ≈ ", " (k ≈ ") + ((1 - w) * cMax(n)).toFixed(2) + ")";
    const sn = simulate(n, sg, "naive", 1500), sc = simulate(n, sg, "corrected", 1500);
    const a = $("#wc-st-naive"), b = $("#wc-st-corr");
    a.textContent = money(sn.profit); a.className = "v " + (sn.profit < -0.5 ? "neg" : "pos");
    b.textContent = money(sc.profit); b.className = "v " + (sc.profit < -0.5 ? "neg" : "pos");
    $("#wc-shade-hint").textContent = T("（保本 k ≈ ", "(break-even k ≈ ") + ((1 - w) * cMax(n)).toFixed(2) + T("，即 −", ", i.e. −") + emax.toFixed(1) + T("；再多压一点才有利润）", "; shade a little more to earn a profit)");
  }

  // —— 竞标者面板 ——
  function paintBidders() {
    const box = $("#wc-bidders");
    if (!draws) { box.innerHTML = ""; return; }
    const sg = effSigma();
    const shades = draws.map((_, i) => (i === 0 ? shade * sg : rivals === "naive" ? 0 : eqShade(n, sg)));
    const a = runAuction(V, sg, n, shades, draws);
    const lo = 40, hi = 160;
    const pct = (x) => Math.max(0, Math.min(100, ((x - lo) / (hi - lo)) * 100)).toFixed(1);
    box.innerHTML = draws.map((d, i) => {
      const est = (1 - w) * d.s + w * d.t;
      const isWin = revealed && a.winner === i;
      const color = i === 0 ? "var(--orange)" : isWin ? "var(--red)" : "var(--blue)";
      const lab = i === 0 ? T("你", "You") : T("对手 " + i, "Rival " + i);
      return `<div class="bar2"><span class="lab">${lab}${isWin ? " 🏆" : ""}</span><div class="track"><div class="fill" style="width:${pct(a.bids[i])}%;background:${color};opacity:.85"></div></div><span class="val">${T("估 ", "est ")}${est.toFixed(0)} → ${T("出 ", "bid ")}${a.bids[i].toFixed(0)}</span></div>`;
    }).join("");
    return a;
  }

  function paintLog(lines) { $("#wc-log").innerHTML = lines.join(""); }

  function draw() {
    const sg = effSigma();
    draws = []; for (let i = 0; i < n; i++) draws.push({ s: V + sg * randn(), t: 100 + SIGMA_P * randn() });
    revealed = false;
    $("#wc-reveal").disabled = false;
    paintBidders();
    const my = (1 - w) * draws[0].s + w * draws[0].t;
    const rank = 1 + draws.filter((d, i) => i > 0 && ((1 - w) * d.s + w * d.t) > my).length;
    paintLog([
      `<div>${T("你的估计是", "Your estimate is")} <b>${my.toFixed(1)}</b>${T("，在 " + n + " 人里排第 " + rank + "。", ", ranked " + rank + " of " + n + ".")}</div>`,
      `<div>${T("现在用滑块决定压价，再点“揭示”。先问自己：如果我的出价是最高的，这说明什么？", "Now set your shading with the slider, then click Reveal. Ask first: if my bid turns out highest, what does that tell me?")}</div>`,
    ]);
  }

  function reveal() {
    if (!draws) return;
    revealed = true;
    const a = paintBidders();
    const sg = effSigma();
    const youWon = a.winner === 0;
    const maxEst = Math.max(...draws.map((d) => (1 - w) * d.s + w * d.t));
    const lines = [];
    lines.push(`<div>${T("真实价值 V =", "True value V =")} <b>${V}</b>${T("；", "; ")}${T("最高估计 =", "highest estimate =")} <b>${maxEst.toFixed(1)}</b>${T("（高出 V ", " (above V by ")}${(maxEst - V).toFixed(1)}${T("；期望约 +", "; expected about +")}${correction(n, sg).toFixed(1)}${T("）", ")")}</div>`);
    const who = youWon ? T("你", "You") : T("对手 " + a.winner, "Rival " + a.winner);
    lines.push(`<div>${T("赢家：", "Winner: ")}<b>${who}</b>${T("，成交价 ", ", price ")}<b>${a.price.toFixed(1)}</b>${T("，赢家的真实价值 ", ", winner's true value ")}${a.values[a.winner].toFixed(1)}${T("，利润 ", ", profit ")}<b>${money(a.profit)}</b></div>`);
    if (youWon) {
      lines.push(`<div class="${a.profit >= 0 ? "ok" : "bad"}">${a.profit >= 0
        ? T("你赢了且没亏——压价抵消了“我是最乐观的人”这条坏消息。", "You won and did not lose — your shading absorbed the bad news that you were the optimist.")
        : T("你赢了，却亏了：赢意味着你的估计是最高的，而最高的估计平均高出 V 约 " + correction(n, sg).toFixed(1) + "。", "You won — and lost money: winning means your estimate was the highest, and the highest estimate exceeds V by about " + correction(n, sg).toFixed(1) + " on average.")}</div>`);
    } else {
      lines.push(`<div class="${a.profit < 0 ? "warn" : ""}">${a.profit < 0
        ? T("你没赢，但赢家亏了 " + money(-a.profit) + "——今天没赢，可能是好事。", "You did not win, but the winner lost " + money(-a.profit) + " — not winning was the good outcome today.")
        : T("你没赢，赢家小赚——这是修正后的正常结果。", "You did not win, and the winner made a small profit — the normal outcome after correction.")}</div>`);
    }
    paintLog(lines);
  }

  // —— 3,000 场模拟：利润随 n 变化 ——
  function simulateCurve() {
    const btn = $("#wc-sim"); btn.disabled = true;
    const ROUNDS = 3000;
    const sg = effSigma();
    const ns = []; const naive = [], corr = [], revN = [], revC = [], revDisc = [];
    for (let k = 2; k <= 12; k++) {
      ns.push(k);
      const a = simulate(k, sg, "naive", ROUNDS), b = simulate(k, sg, "corrected", ROUNDS);
      naive.push(a.profit); corr.push(b.profit); revN.push(a.revenue); revC.push(b.revenue);
      revDisc.push(simulate(k, sg / 2, "corrected", 1000).revenue);
    }
    const interp = (arr) => (x) => {
      const i = Math.min(Math.max(Math.floor(x) - 2, 0), arr.length - 2);
      const t = x - (i + 2);
      return arr[i] + (arr[i + 1] - arr[i]) * Math.max(0, Math.min(1, t));
    };
    const res = lineChart({ fns: [{ f: interp(naive), cls: "line3" }, { f: interp(corr), cls: "line4" }], lo: 2, hi: 12, xlabel: T("竞标者人数 n", "number of bidders n"), markerX: n, markerLabel: T("当前 n", "current n"), forceZero: true, uid: "wc" });
    $("#wc-chart").innerHTML = chartBlock(res, [["var(--red)", T("全体天真出价：赢家平均利润", "All bid naively: winner's average profit")], ["var(--green)", T("全体修正出价：赢家平均利润", "All bid corrected: winner's average profit")]]);
    $("#wc-chart-label").textContent = T("每个 n 模拟 3,000 场（σ = " + sg + "，w = " + w.toFixed(2) + "，" + (fmt === "first" ? "一价" : "二价") + "）", "3,000 auctions per n (σ = " + sg + ", w = " + w.toFixed(2) + ", " + (fmt === "first" ? "first-price" : "second-price") + ")");
    const i = n - 2;
    $("#wc-chart-meta").innerHTML =
      T("在 n = " + n + "：天真赢家平均 ", "At n = " + n + ": naive winner averages ") + "<b>" + money(naive[i]) + "</b>" +
      T("，修正赢家平均 ", ", corrected winner averages ") + "<b>" + money(corr[i]) + "</b>" +
      T("。卖方收入：天真竞标者 ", ". Seller revenue: naive bidders ") + revN[i].toFixed(1) +
      T("，修正竞标者 ", ", corrected bidders ") + "<b>" + revC[i].toFixed(1) + "</b>" +
      T("，修正竞标者 + 卖方公开信息（σ 减半）", ", corrected bidders + seller disclosure (σ halved)") + " <b>" + revDisc[i].toFixed(1) + "</b>" +
      T("——公开信息让理性的竞标者少压价，收入上升（联系原理）；天真竞标者付得更多，但那是他们的亏损，不是可持续的收入。", " — disclosure lets rational bidders shade less, so revenue rises (linkage principle); naive bidders pay more, but that is their loss, not sustainable revenue.");
    $("#wc-chart-block").style.display = "";
    btn.disabled = false;
  }

  // —— 事件 ——
  const onParam = () => { draws = null; revealed = false; $("#wc-reveal").disabled = true; paintBidders(); paintStats();
    paintLog([`<div>${T("参数已改，请重新抽取估计。", "Parameters changed — draw estimates again.")}</div>`]); };
  $("#wc-V-in").addEventListener("input", (e) => { V = +e.target.value; $("#wc-V").textContent = V; onParam(); });
  $("#wc-sigma-in").addEventListener("input", (e) => { sigma = +e.target.value; $("#wc-sigma").textContent = sigma; onParam(); });
  $("#wc-n-in").addEventListener("input", (e) => { n = +e.target.value; $("#wc-n").textContent = n; onParam(); });
  $("#wc-w-in").addEventListener("input", (e) => { w = +e.target.value; $("#wc-w").textContent = w.toFixed(2); onParam(); });
  $("#wc-shade-in").addEventListener("input", (e) => { shade = +e.target.value; $("#wc-shade").textContent = shade.toFixed(2); if (draws) paintBidders(); });
  $("#wc-disclose").addEventListener("change", (e) => { disclose = e.target.checked; onParam(); });
  root.querySelectorAll("#wc-fmt button").forEach((b) => b.addEventListener("click", () => {
    fmt = b.dataset.v; root.querySelectorAll("#wc-fmt button").forEach((x) => x.classList.toggle("on", x === b)); paintStats(); if (draws) paintBidders();
  }));
  root.querySelectorAll("#wc-rivals button").forEach((b) => b.addEventListener("click", () => {
    rivals = b.dataset.v; root.querySelectorAll("#wc-rivals button").forEach((x) => x.classList.toggle("on", x === b)); if (draws) paintBidders();
  }));
  $("#wc-draw").addEventListener("click", draw);
  $("#wc-reveal").addEventListener("click", reveal);
  $("#wc-sim").addEventListener("click", simulateCurve);

  paintStats();
}
