// 交互演示：激励相容检查器（显示原理与激励相容）。
// 标签 1「拍卖」：两个买家（估值滑块），.demo-seg 切换 二价 / 一价 / 一价的直接机制版。买家 2 玩均衡（二价说真话；一价压价 v/2；
//   直接版如实报告，机制替他出 v/2）。买家 1 选择一个“报告”（滑块），对每一个可能的报告算期望收益（对手估值均匀 [0,100]）与
//   针对当前对手的事后收益，画成曲线（真话处竖线），并做占优策略检查：对一组对手出价逐个验证真话是否最优。
// 标签 2「BDM 引出」：真实估值 v 与申报愿付价 w；随机价 p ~ U[0,100]，p ≤ w 则以 p 成交。用同一组 2000 次抽样对每个 w 算平均收益，
//   与解析曲线 (v·w − w²/2)/100 叠画，真话处竖线；可重新抽样。
// 标签 3「发布价即直接机制」：估值均匀 [0,100]，价格与成本滑块；利润、买家剩余、总福利曲线，最优价竖线；再用一个买家估值滑块
//   逐条检查“谎报只能改变是否以固定价成交”，说明它是 DSIC。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ───────── 状态 ─────────
  const S = {
    tab: "auc",
    fmt: "spa", // spa | fpa | dir
    v1: 80, v2: 60, rep: 80,
    // BDM
    bv: 30, bw: 30, seed: 7,
    // 发布价
    price: 50, cost: 0, buyer: 70,
  };
  const N_DRAWS = 2000;

  const f1 = (x) => (Math.abs(x) < 1e-9 ? "0" : Math.abs(x - Math.round(x)) < 1e-9 ? String(Math.round(x)) : x.toFixed(1));
  const f2 = (x) => (Math.abs(x) < 1e-9 ? "0" : x.toFixed(2).replace(/\.?0+$/, ""));
  const $ = (id) => root.querySelector("#" + id);

  // ───────── 拍卖模型 ─────────
  // 对手估值 u ~ U[0,100]，对手玩均衡。买家 1 估值 v，报告 b。返回期望收益（对 u 取期望）。
  function expSurplus(fmt, v, b) {
    if (fmt === "spa") { const bb = Math.min(b, 100); return (v * bb - bb * bb / 2) / 100; }          // 对手出价 u，赢则付 u
    if (fmt === "fpa") { const p = Math.min(2 * b, 100) / 100; return (v - b) * p; }                    // 对手出 u/2，赢则付 b
    const p = Math.min(b, 100) / 100; return (v - b / 2) * p;                                           // 直接版：机制替我出 b/2，赢则付 b/2
  }
  // 事后：对手的“行为”已知——spa/fpa 里是对手出价 r2；dir 里是对手报告 u（机制替他出 u/2）。
  function exPost(fmt, v, b, r2) {
    if (fmt === "spa") return b > r2 ? v - r2 : b === r2 ? (v - r2) / 2 : 0;
    if (fmt === "fpa") return b > r2 ? v - b : b === r2 ? (v - b) / 2 : 0;
    return b > r2 ? v - b / 2 : b === r2 ? (v - b / 2) / 2 : 0; // dir：我报 b → 出 b/2；对手报 r2 → 出 r2/2；赢则付 b/2
  }
  const rivalAction = (fmt, v2) => (fmt === "fpa" ? v2 / 2 : v2); // spa 出真值；fpa 出 v/2；dir 报真值
  // 网格搜索 0..100 的最优报告；若真话（prefer）与最大值打平，则报告真话本身
  function bestReport(fn, prefer) { let best = -Infinity, arg = 0; for (let b = 0; b <= 100; b++) { const y = fn(b); if (y > best + 1e-9) { best = y; arg = b; } } if (prefer != null && fn(prefer) >= best - 1e-9) arg = prefer; return { best, arg }; }

  // ───────── BDM ─────────
  function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  let draws = [];
  function redraw() { const r = rng(S.seed); draws = Array.from({ length: N_DRAWS }, () => r() * 100); }
  const bdmSim = (v, w) => { let s = 0; for (const p of draws) if (p <= w) s += v - p; return s / draws.length; };
  const bdmExact = (v, w) => (v * w - w * w / 2) / 100;

  // ───────── 发布价 ─────────
  const profit = (p, c) => (p - c) * (1 - p / 100);
  const buyerSurplus = (p) => (100 - p) * (100 - p) / 200;
  const firstBest = (c) => (100 - c) * (100 - c) / 200;

  // ───────── 骨架 ─────────
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🔍 激励相容检查器：说真话到底是不是最优？", "🔍 The incentive-compatibility checker: is honesty really optimal?")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="ttc-tabs">
          <button class="on" data-tab="auc">${T("① 拍卖：二价 vs 一价", "① Auction: second- vs first-price")}</button>
          <button data-tab="bdm">${T("② BDM 引出愿付价", "② BDM elicitation")}</button>
          <button data-tab="post">${T("③ 发布价即直接机制", "③ Posted price as a direct mechanism")}</button>
        </div>
      </div>

      <div id="ttc-pane-auc">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("机制", "Mechanism")}</label>
            <div class="demo-seg" id="ttc-fmt">
              <button class="on" data-fmt="spa">${T("二价（维克里）", "Second-price (Vickrey)")}</button>
              <button data-fmt="fpa">${T("一价", "First-price")}</button>
              <button data-fmt="dir">${T("一价的直接机制版", "First-price, made direct")}</button>
            </div>
            <div class="demo-out-sm" id="ttc-fmt-desc"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("买家 1 真实估值 v₁ =", "Bidder 1 true value v₁ =")} <b id="ttc-v1-lab">${S.v1}</b></label>
            <input class="demo-slider" type="range" min="1" max="100" step="1" value="${S.v1}" id="ttc-v1" />
            <label class="demo-label">${T("买家 2 真实估值 v₂ =", "Bidder 2 true value v₂ =")} <b id="ttc-v2-lab">${S.v2}</b> <span id="ttc-r2-lab"></span></label>
            <input class="demo-slider" type="range" min="0" max="100" step="1" value="${S.v2}" id="ttc-v2" />
            <label class="demo-label" id="ttc-rep-title">${T("买家 1 的报告 / 出价 =", "Bidder 1's report / bid =")} <b id="ttc-rep-lab">${S.rep}</b></label>
            <input class="demo-slider" type="range" min="0" max="100" step="1" value="${S.rep}" id="ttc-rep" />
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label" id="ttc-auc-chart-lab"></label>
          <div id="ttc-auc-chart"></div>
          <div class="stat-row">
            <div class="stat"><div class="k">${T("当前报告的期望收益", "Expected surplus, this report")}</div><div class="v" id="ttc-s-cur">–</div></div>
            <div class="stat"><div class="k">${T("真话的期望收益", "Expected surplus, truth")}</div><div class="v" id="ttc-s-truth">–</div></div>
            <div class="stat"><div class="k">${T("期望最优报告", "Best report in expectation")}</div><div class="v acc" id="ttc-s-best">–</div></div>
            <div class="stat"><div class="k">${T("针对当前对手的事后收益", "Ex-post surplus vs this rival")}</div><div class="v" id="ttc-s-post">–</div></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("占优策略检查：把对手的行为一个个换掉，真话还赢吗？", "Dominant-strategy check: swap the rival's action one by one — does truth still win?")}</label>
          <div class="demo-log" id="ttc-auc-log"></div>
        </div>
      </div>

      <div id="ttc-pane-bdm" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("你对物品的真实估值 v =", "Your true value for the item v =")} <b id="ttc-bv-lab">${S.bv}</b></label>
            <input class="demo-slider" type="range" min="0" max="100" step="1" value="${S.bv}" id="ttc-bv" />
            <label class="demo-label">${T("你申报的愿付价 w =", "Your stated willingness to pay w =")} <b id="ttc-bw-lab">${S.bw}</b></label>
            <input class="demo-slider" type="range" min="0" max="100" step="1" value="${S.bw}" id="ttc-bw" />
            <div class="demo-btns"><button class="demo-btn" id="ttc-redraw">${T("重新抽 2000 个随机价", "Redraw 2,000 random prices")}</button></div>
            <div class="demo-out-sm">${T("规则：随机价 p 均匀抽自 [0, 100]。若 p ≤ w，你必须以 p 成交；否则不成交。你付的永远是 p，不是 w。", "Rule: a random price p is drawn uniformly from [0, 100]. If p ≤ w you must buy at p; otherwise no trade. You always pay p, never w.")}</div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("2000 次抽样的平均收益 vs 申报的 w（竖线 = 真话）", "Average surplus over 2,000 draws vs stated w (dashed line = truth)")}</label>
            <div id="ttc-bdm-chart"></div>
          </div>
        </div>
        <div class="demo-block">
          <div class="stat-row">
            <div class="stat"><div class="k">${T("申报 w 的平均收益（模拟）", "Avg surplus at stated w (sim)")}</div><div class="v" id="ttc-b-cur">–</div></div>
            <div class="stat"><div class="k">${T("申报真话 v 的平均收益（模拟）", "Avg surplus at truth v (sim)")}</div><div class="v" id="ttc-b-truth">–</div></div>
            <div class="stat"><div class="k">${T("说谎的期望损失（解析）", "Expected loss from lying (exact)")}</div><div class="v" id="ttc-b-loss">–</div></div>
            <div class="stat"><div class="k">${T("成交概率", "Probability of trade")}</div><div class="v acc" id="ttc-b-prob">–</div></div>
          </div>
          <div class="demo-log" id="ttc-bdm-log"></div>
        </div>
      </div>

      <div id="ttc-pane-post" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("发布价 p =", "Posted price p =")} <b id="ttc-price-lab">${S.price}</b></label>
            <input class="demo-slider" type="range" min="0" max="100" step="1" value="${S.price}" id="ttc-price" />
            <label class="demo-label">${T("卖家成本 c =", "Seller's cost c =")} <b id="ttc-cost-lab">${S.cost}</b></label>
            <input class="demo-slider" type="range" min="0" max="80" step="1" value="${S.cost}" id="ttc-cost" />
            <label class="demo-label">${T("检查某个买家：他的真实估值 =", "Check one buyer: their true value =")} <b id="ttc-buyer-lab">${S.buyer}</b></label>
            <input class="demo-slider" type="range" min="0" max="100" step="1" value="${S.buyer}" id="ttc-buyer" />
            <div class="demo-out-sm">${T("直接机制：买家报估值 v̂；v̂ ≥ p 就以 p 成交，否则不成交。买家估值均匀分布在 [0, 100]。", "Direct mechanism: the buyer reports v̂; if v̂ ≥ p they trade at p, otherwise no trade. Values are uniform on [0, 100].")}</div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("利润、买家剩余与总福利 vs 价格（竖线 = 最优价）", "Profit, buyer surplus and welfare vs price (dashed line = optimal price)")}</label>
            <div id="ttc-post-chart"></div>
          </div>
        </div>
        <div class="demo-block">
          <div class="stat-row">
            <div class="stat"><div class="k">${T("卖家期望利润", "Seller's expected profit")}</div><div class="v" id="ttc-p-prof">–</div></div>
            <div class="stat"><div class="k">${T("买家期望剩余", "Buyer's expected surplus")}</div><div class="v" id="ttc-p-surp">–</div></div>
            <div class="stat"><div class="k">${T("无谓损失", "Deadweight loss")}</div><div class="v neg" id="ttc-p-dwl">–</div></div>
            <div class="stat"><div class="k">${T("最优价 (100 + c)/2", "Optimal price (100 + c)/2")}</div><div class="v acc" id="ttc-p-opt">–</div></div>
          </div>
          <div class="demo-log" id="ttc-post-log"></div>
        </div>
      </div>

      <p class="demo-tip">${T(
        "先看<strong>二价拍卖</strong>：把买家 1 的报告拖到任何位置，收益曲线永远不会高过真话处的竖线——再把对手估值拖来拖去，日志里每一行都是“真话最优”，这就是占优策略激励相容。切到<strong>一价拍卖</strong>：“真话”（出价 = 估值）是你能做的最糟的事，赢了也赚 0，最优出价是估值的一半——所以一价拍卖不能直接谈“说真话”，得先用显示原理把它变成<strong>直接机制版</strong>：切过去看，报真实估值又成了期望最优，但只在期望意义上（日志里针对每个具体对手它仍不是最优：BIC 而非 DSIC）。第二个标签里把 w 拖离 v，看两边的损失怎么长出来；第三个标签里把某个买家的估值拖过价格线，看谎报为什么永远帮不了他。",
        "Start with the <strong>second-price auction</strong>: drag bidder 1's report anywhere — the surplus curve never rises above the dashed line at the truth. Then drag the rival's value around: every line of the log says “truth is optimal.” That is dominant-strategy incentive compatibility. Switch to <strong>first-price</strong>: “truth” (bid = value) is the worst thing you can do — you earn 0 even when you win — and the best bid is half your value. So a first-price auction cannot be discussed in terms of honesty until the revelation principle turns it into its <strong>direct version</strong>: switch over and reporting your true value is optimal again, but only in expectation (the log shows that against each specific rival it is not: BIC, not DSIC). In the second tab drag w away from v and watch the losses grow on both sides; in the third, drag a buyer's value across the price line and see why lying never helps."
      )}</p>
    </div>`;

  // ───────── 标签 1：拍卖 ─────────
  function paintAuction() {
    const { fmt, v1, v2, rep } = S;
    const r2 = rivalAction(fmt, v2);
    $("ttc-v1-lab").textContent = v1; $("ttc-v2-lab").textContent = v2; $("ttc-rep-lab").textContent = rep;
    $("ttc-r2-lab").textContent = fmt === "spa" ? T("（他老实出价 " + v2 + "）", "(bids " + v2 + " truthfully)")
      : fmt === "fpa" ? T("（他压价出 " + f1(r2) + "）", "(shades to " + f1(r2) + ")")
      : T("（他如实报告 " + v2 + "，机制替他出 " + f1(v2 / 2) + "）", "(reports " + v2 + " truthfully; the mechanism bids " + f1(v2 / 2) + " for him)");
    $("ttc-rep-title").firstChild.textContent = fmt === "dir" ? T("买家 1 报告的估值 v̂₁ = ", "Bidder 1's reported value v̂₁ = ") : T("买家 1 的出价 b₁ = ", "Bidder 1's bid b₁ = ");
    $("ttc-fmt-desc").textContent = fmt === "spa"
      ? T("最高出价者得物，付第二高价。对手出价 = 他的真实估值。", "Highest bid wins and pays the second-highest bid. The rival bids his true value.")
      : fmt === "fpa"
        ? T("最高出价者得物，付自己的出价。对手估值均匀分布时，均衡策略是出价 = 估值/2，对手照此行事。", "Highest bid wins and pays its own bid. With uniform values the equilibrium is bid = value/2, which the rival plays.")
        : T("显示原理的产物：每人报告估值，拍卖师替每人出“报告/2”，再按一价规则结算。对手如实报告。", "The revelation principle's product: everyone reports a value, the auctioneer bids report/2 for each, then settles by first-price rules. The rival reports truthfully.");

    const fnExp = (b) => expSurplus(fmt, v1, b);
    const fnPost = (b) => exPost(fmt, v1, b, r2);
    const { best, arg } = bestReport(fnExp, v1);
    const sCur = fnExp(rep), sTruth = fnExp(v1), sPost = fnPost(rep), sPostTruth = fnPost(v1);

    $("ttc-auc-chart-lab").textContent = T("买家 1 的收益 vs 他的报告（对手估值均匀 [0,100] 时的期望；以及针对当前对手的事后收益）。竖线 = 真话（报 " + v1 + "）", "Bidder 1's surplus vs his report (expected over a uniform rival on [0,100], and ex post against the current rival). Dashed line = truth (report " + v1 + ")");
    const res = lineChart({ fns: [{ f: fnExp, cls: "line" }, { f: fnPost, cls: "line2" }], lo: 0, hi: 100, xlabel: T("买家 1 的报告 / 出价", "Bidder 1's report / bid"), markerX: v1, markerLabel: T("真话", "truth"), forceZero: true, uid: "ttc-auc", samples: 200 });
    $("ttc-auc-chart").innerHTML = chartBlock(res, [["var(--orange)", T("期望收益（对手均匀分布）", "Expected surplus (uniform rival)")], ["var(--blue)", T("事后收益（当前对手 v₂ = " + v2 + "）", "Ex-post surplus (this rival, v₂ = " + v2 + ")")]]);

    $("ttc-s-cur").textContent = f2(sCur);
    $("ttc-s-truth").textContent = f2(sTruth);
    $("ttc-s-best").textContent = T("报 ", "report ") + arg + " → " + f2(best);
    const post = $("ttc-s-post"); post.textContent = f2(sPost); post.className = "v " + (sPost > 0 ? "pos" : sPost < 0 ? "neg" : "");

    // 日志：期望层面 + 逐个对手的占优检查
    const lines = [];
    const truthBest = Math.abs(sTruth - best) < 1e-9;
    if (fmt === "fpa") {
      lines.push(`<div class="bad">${T("期望层面：真话（出 " + v1 + "）赢了也赚 0；最优出价是 " + arg + " ≈ 估值/2，期望收益 " + f2(best) + "。一价拍卖不是说真话的机制——它是间接机制。", "In expectation: truth (bid " + v1 + ") earns 0 even when it wins; the best bid is " + arg + " ≈ value/2 with expected surplus " + f2(best) + ". A first-price auction is not a truthful mechanism — it is an indirect one.")}</div>`);
    } else {
      lines.push(`<div class="${truthBest ? "ok" : "bad"}">${T("期望层面：真话的期望收益 " + f2(sTruth) + "，全体报告的最大值 " + f2(best) + "（报 " + arg + "）→ ", "In expectation: truth earns " + f2(sTruth) + "; the maximum over all reports is " + f2(best) + " (report " + arg + ") → ") + (truthBest ? T("<b>真话是期望最优（贝叶斯 IC ✓）</b>", "<b>truth is optimal in expectation (Bayesian IC ✓)</b>") : T("<b>真话不是期望最优</b>", "<b>truth is not optimal in expectation</b>"))}</div>`);
    }
    // 占优检查：对一组对手行为
    const rivals = Array.from(new Set([10, 30, 50, 70, 90, r2].map((x) => Math.round(x * 10) / 10))).sort((a, b) => a - b);
    for (const rr of rivals) {
      const g = (b) => exPost(fmt, v1, b, rr);
      const { best: bb, arg: aa } = bestReport(g, v1);
      const tr = g(v1), ok = tr >= bb - 1e-9;
      const who = fmt === "dir" ? T("对手报 ", "rival reports ") : T("对手出 ", "rival bids ");
      const mine = fmt === "dir" ? T("我报真话 " + v1, "I report truthfully " + v1) : T("我出真话 " + v1, "I bid truthfully " + v1);
      lines.push(`<div class="${ok ? "ok" : "warn"}">${who}<b>${f1(rr)}</b>${T("：", ": ")}${mine} → ${f2(tr)}${T("；最优报告 ", "; best report ")}${aa} → ${f2(bb)}${ok ? T(" ✓ 真话不比任何报告差", " ✓ truth is at least as good as any report") : T(" ✗ 真话被击败", " ✗ truth is beaten")}</div>`);
    }
    if (fmt === "spa") lines.push(`<div class="ok"><b>${T("占优策略激励相容（DSIC）✓", "Dominant-strategy incentive compatible (DSIC) ✓")}</b>${T("：无论对手出多少，出真值都是最优之一。很多出价与它打平（弱占优），但没有一个能赢过它。", ": whatever the rival bids, bidding your value is among the best responses. Many bids tie with it (weak dominance), none beats it.")}</div>`);
    else if (fmt === "dir") lines.push(`<div class="warn"><b>${T("BIC 而非 DSIC", "BIC, not DSIC")}</b>${T("：对手估值均匀分布、且他如实报告时，报真话在期望上最优；但针对每一个具体的对手报告，你都更想“刚好压过他”——这正是一价拍卖直接化后的性质，也是它比二价拍卖脆弱的原因（威尔逊准则）。", ": with a uniform, truthful rival, reporting your value is optimal in expectation; but against each specific rival report you would rather “just beat him” — exactly the property of a first-price auction made direct, and why it is more fragile than the second-price auction (Wilson doctrine).")}</div>`);
    else lines.push(`<div class="bad"><b>${T("不是激励相容的机制", "Not an incentive-compatible mechanism")}</b>${T("：出真值在每种对手行为下都不是最优（赢了赚 0）。要用显示原理分析它：切到“一价的直接机制版”。", ": bidding your value is never optimal (you earn 0 when you win). To analyze it with the revelation principle, switch to “first-price, made direct.”")}</div>`);
    $("ttc-auc-log").innerHTML = lines.join("");
  }

  // ───────── 标签 2：BDM ─────────
  function paintBDM() {
    const { bv, bw } = S;
    $("ttc-bv-lab").textContent = bv; $("ttc-bw-lab").textContent = bw;
    const fnSim = (w) => bdmSim(bv, w), fnEx = (w) => bdmExact(bv, w);
    const res = lineChart({ fns: [{ f: fnEx, cls: "line" }, { f: fnSim, cls: "line2" }], lo: 0, hi: 100, xlabel: T("申报的愿付价 w", "Stated willingness to pay w"), markerX: bv, markerLabel: T("真话 w = v", "truth w = v"), forceZero: true, uid: "ttc-bdm", samples: 100 });
    $("ttc-bdm-chart").innerHTML = chartBlock(res, [["var(--orange)", T("解析期望 (v·w − w²/2)/100", "Exact expectation (v·w − w²/2)/100")], ["var(--blue)", T("2000 次抽样的平均", "Average of 2,000 draws")]]);
    const sCur = fnSim(bw), sTr = fnSim(bv), loss = bdmExact(bv, bv) - bdmExact(bv, bw);
    $("ttc-b-cur").textContent = f2(sCur); $("ttc-b-truth").textContent = f2(sTr);
    const L = $("ttc-b-loss"); L.textContent = f2(loss); L.className = "v " + (loss > 1e-9 ? "neg" : "pos");
    $("ttc-b-prob").textContent = Math.round(bw) + "%";
    const lines = [];
    if (bw < bv) lines.push(`<div class="bad">${T("你报低了：当随机价落在 (" + bw + ", " + bv + "] 时，本来划算的交易被你错过。这段区间出现的概率 " + (bv - bw) + "%，平均错过 " + f2((bv - bw) / 2) + "，期望损失 " + f2(loss) + "。", "You understated: whenever the random price lands in (" + bw + ", " + bv + "] you miss a trade that would have paid. That happens with probability " + (bv - bw) + "%, forfeiting " + f2((bv - bw) / 2) + " on average — expected loss " + f2(loss) + ".")}</div>`);
    else if (bw > bv) lines.push(`<div class="bad">${T("你报高了：当随机价落在 (" + bv + ", " + bw + "] 时，你被迫亏本买。这段区间出现的概率 " + (bw - bv) + "%，平均亏 " + f2((bw - bv) / 2) + "，期望损失 " + f2(loss) + "。", "You overstated: whenever the random price lands in (" + bv + ", " + bw + "] you are forced to buy at a loss. That happens with probability " + (bw - bv) + "%, losing " + f2((bw - bv) / 2) + " on average — expected loss " + f2(loss) + ".")}</div>`);
    else lines.push(`<div class="ok">${T("你说了真话：每一个 p ≤ v 的成交都赚 v − p ≥ 0，每一个 p > v 的不成交都避免了亏损。两头都不亏——这就是 BDM 的激励相容。", "You told the truth: every trade at p ≤ v earns v − p ≥ 0, and every non-trade at p > v avoids a loss. Nothing lost on either side — that is BDM's incentive compatibility.")}</div>`);
    lines.push(`<div>${T("关键：你的申报只决定“在哪些价格上成交”，从不决定“付多少”。付的永远是随机价 p——所以任何一边的谎报都只会让你多做亏本交易或少做划算交易。对比：问卷“你愿付多少”没有任何代价；“按你说的价收费”则让人人压低。", "The key: your statement decides only at which prices you trade, never what you pay — you always pay the random p. So a lie in either direction can only add loss-making trades or remove profitable ones. Contrast: a survey question costs nothing; “we charge what you say” makes everyone understate.")}</div>`);
    $("ttc-bdm-log").innerHTML = lines.join("");
  }

  // ───────── 标签 3：发布价 ─────────
  function paintPosted() {
    const { price, cost, buyer } = S;
    $("ttc-price-lab").textContent = price; $("ttc-cost-lab").textContent = cost; $("ttc-buyer-lab").textContent = buyer;
    const opt = (100 + cost) / 2;
    const fnProf = (p) => profit(p, cost), fnSurp = (p) => buyerSurplus(p), fnWel = (p) => profit(p, cost) + buyerSurplus(p);
    const res = lineChart({ fns: [{ f: fnProf, cls: "line" }, { f: fnSurp, cls: "line2" }, { f: fnWel, cls: "line4" }], lo: 0, hi: 100, xlabel: T("发布价 p", "Posted price p"), markerX: opt, markerLabel: T("最优价 " + f1(opt), "optimum " + f1(opt)), forceZero: true, uid: "ttc-post", samples: 100 });
    $("ttc-post-chart").innerHTML = chartBlock(res, [["var(--orange)", T("卖家利润 (p − c)(1 − p/100)", "Seller profit (p − c)(1 − p/100)")], ["var(--blue)", T("买家剩余 (100 − p)²/200", "Buyer surplus (100 − p)²/200")], ["var(--green)", T("总福利", "Total welfare")]]);
    const pr = fnProf(price), su = fnSurp(price), fb = firstBest(cost), dwl = fb - (pr + su);
    $("ttc-p-prof").textContent = f2(pr); $("ttc-p-surp").textContent = f2(su); $("ttc-p-dwl").textContent = f2(Math.max(0, dwl));
    $("ttc-p-opt").textContent = f1(opt) + T("（利润 ", " (profit ") + f2(fnProf(opt)) + ")";
    const lines = [];
    lines.push(`<div>${T("收入 = 价格 × 成交概率 = (p − c)(1 − p/100)，对 p 求导得最优 p* = (100 + c)/2 = " + f1(opt) + "。成本为 0 时 p* = 50、利润 25，恰好是迈尔森虚拟价值 ψ(v) = 2v − 100 > 0 的区域。", "Revenue = price × probability of sale = (p − c)(1 − p/100); the derivative gives p* = (100 + c)/2 = " + f1(opt) + ". With zero cost p* = 50 and profit 25 — exactly the region where Myerson's virtual value ψ(v) = 2v − 100 is positive.")}</div>`);
    const truthful = Math.max(0, buyer - price);
    if (buyer >= price) {
      lines.push(`<div class="ok">${T("估值 " + buyer + " 的买家如实报告 → 以 " + price + " 成交，赚 " + f2(truthful) + "。谎报 ≥ " + price + " 的任何数：结果不变，还是赚 " + f2(truthful) + "。谎报 < " + price + "：不成交，赚 0，损失 " + f2(truthful) + "。", "A buyer worth " + buyer + " reports truthfully → trades at " + price + ", surplus " + f2(truthful) + ". Any misreport ≥ " + price + ": same outcome, still " + f2(truthful) + ". Any misreport < " + price + ": no trade, surplus 0 — a loss of " + f2(truthful) + ".")}</div>`);
    } else {
      lines.push(`<div class="ok">${T("估值 " + buyer + " 的买家如实报告 → 不成交，赚 0。谎报 < " + price + " 的任何数：结果不变。谎报 ≥ " + price + "：被迫以 " + price + " 买一件值 " + buyer + " 的东西，亏 " + f2(price - buyer) + "。", "A buyer worth " + buyer + " reports truthfully → no trade, surplus 0. Any misreport < " + price + ": same outcome. Any misreport ≥ " + price + ": forced to pay " + price + " for something worth " + buyer + ", a loss of " + f2(price - buyer) + ".")}</div>`);
    }
    lines.push(`<div class="ok"><b>${T("DSIC ✓", "DSIC ✓")}</b>${T("：报告只影响“能否以固定价成交”，从不影响价格。没有人能靠说谎改善——把买家估值拖过价格线，两侧都成立。参与约束也满足：每个类型 ≥ 0。", ": the report only decides whether you trade at the fixed price, never the price itself. Nobody can gain by lying — drag the buyer's value across the price line and it holds on both sides. Participation holds too: every type gets ≥ 0.")}</div>`);
    if (dwl > 1e-9) lines.push(`<div class="warn">${T("代价：估值在 (" + cost + ", " + price + ") 之间的买家本该成交却没有——无谓损失 " + f2(dwl) + "。这是卖家为了收入付出的效率代价，也是阶段 5.5 迈尔森–萨特斯维特定理的影子。", "The cost: buyers with values in (" + cost + ", " + price + ") should trade but don't — deadweight loss " + f2(dwl) + ". That is the efficiency the seller gives up for revenue, and a shadow of the Myerson–Satterthwaite theorem in Stage 5.5.")}</div>`);
    $("ttc-post-log").innerHTML = lines.join("");
  }

  // ───────── 事件 ─────────
  root.querySelectorAll("#ttc-tabs button").forEach((b) => b.addEventListener("click", () => {
    S.tab = b.dataset.tab;
    root.querySelectorAll("#ttc-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    for (const k of ["auc", "bdm", "post"]) $("ttc-pane-" + k).style.display = k === S.tab ? "" : "none";
    paint();
  }));
  root.querySelectorAll("#ttc-fmt button").forEach((b) => b.addEventListener("click", () => {
    S.fmt = b.dataset.fmt;
    root.querySelectorAll("#ttc-fmt button").forEach((x) => x.classList.toggle("on", x === b));
    paintAuction();
  }));
  const bind = (id, key, fn) => $(id).addEventListener("input", (e) => { S[key] = +e.target.value; fn(); });
  bind("ttc-v1", "v1", paintAuction); bind("ttc-v2", "v2", paintAuction); bind("ttc-rep", "rep", paintAuction);
  bind("ttc-bv", "bv", paintBDM); bind("ttc-bw", "bw", paintBDM);
  bind("ttc-price", "price", paintPosted); bind("ttc-cost", "cost", paintPosted); bind("ttc-buyer", "buyer", paintPosted);
  $("ttc-redraw").addEventListener("click", () => { S.seed = (S.seed * 48271 + 11) % 2147483647; redraw(); paintBDM(); });

  function paint() {
    if (S.tab === "auc") paintAuction();
    else if (S.tab === "bdm") paintBDM();
    else paintPosted();
  }
  redraw();
  paint();
}
