// 交互演示：AMM、清算与 MEV 沙盘 —— 四个标签页：
// ① 恒定乘积 AMM（价格冲击、手续费、套利与 LVR、集中流动性、200 步随机游走模拟）
// ② 三明治攻击（网格搜索攻击者最优抢跑量；批量拍卖 / 私有内存池开关）
// ③ 清算设计（固定折扣赛跑 vs 英式拍卖 vs 荷式拍卖；网络拥堵开关重现零元中标）
// ④ PBS 区块拍卖（5 个构建者一价/二价竞拍 50 个区块；独家订单流开关看集中度上升）
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 状态 ----------
  const S = {
    tab: "amm",
    x0: 100, p0: 2000, fee: 0.003, trade: 10, ext: 2200, conc: false, width: 1.2, sigma: 0.03, noise: 4000,
    sim: null,
    D: 22222, tol: 0.05, gas: 15, batch: false, priv: false,
    debt: 130000, crash: 0.2, bonus: 0.05, bots: 20, decay: 0.03, margin: 0.01, congest: false,
    second: false, excl: false, seed: 7,
  };

  // 确定性随机数（可重掷）
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const gauss = (r) => { const u = Math.max(r(), 1e-12), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const fmt = (v, d = 0) => (isFinite(v) ? v.toLocaleString(en ? "en-US" : "zh-CN", { maximumFractionDigits: d, minimumFractionDigits: d }) : "–");
  const pct = (v, d = 1) => (isFinite(v) ? (v * 100).toFixed(d) + "%" : "–");

  // ---------- AMM 引擎：统一处理全区间 (CPMM) 与集中流动性 (v3 式区间) ----------
  // 用虚拟储备 xv·yv = L²；真实储备 x = xv − L/√Pb，y = yv − L·√Pa。全区间时 Pa=0, Pb=∞。
  function makePool() {
    const y0 = S.x0 * S.p0, k = S.x0 * y0;
    const sqP0 = Math.sqrt(S.p0);
    let L, sa, sbInv;
    if (S.conc) {
      const w = S.width; // Pa = P0/w, Pb = P0·w
      sa = sqP0 / Math.sqrt(w); sbInv = 1 / (sqP0 * Math.sqrt(w));
      L = S.x0 / (1 / sqP0 - sbInv); // 真实 x0 对应的流动性；同时 y0 = L(√P0 − √Pa) 成立（对称区间）
    } else { L = Math.sqrt(k); sa = 0; sbInv = 0; }
    return { L, sa, sbInv, xv: L / sqP0, yv: L * sqP0, fees: 0, depthMult: L / Math.sqrt(k) };
  }
  const realX = (p) => p.xv - p.L * p.sbInv;
  const realY = (p) => p.yv - p.L * p.sa;
  const price = (p) => p.yv / p.xv;
  const xvMin = (p) => p.L * p.sbInv;            // 价格到上界 Pb 时的虚拟 x（ETH 卖光）
  const xvMax = (p) => (p.sa > 0 ? p.L / p.sa : Infinity); // 价格到下界 Pa 时（USDC 卖光）

  // 买 dx 个 ETH（付 USDC）：返回付出的 USDC（净额）、手续费；dx 会被区间上界截断
  function buyEth(p, dx) {
    const xTarget = Math.max(p.xv - dx, xvMin(p) + 1e-12);
    const got = p.xv - xTarget;
    const dyNet = p.L * p.L / xTarget - p.yv;
    const feeUsd = dyNet * S.fee / (1 - S.fee);
    p.xv = xTarget; p.yv += dyNet; p.fees += feeUsd;
    return { got, paidNet: dyNet, paidGross: dyNet + feeUsd, fee: feeUsd };
  }
  // 卖 dxNet 个 ETH（净额进入池子）：返回收到的 USDC；手续费按 ETH 收，折成 USDC 计
  function sellEth(p, dxNet, pExt) {
    const xTarget = Math.min(p.xv + dxNet, xvMax(p));
    const inNet = xTarget - p.xv;
    const dy = p.yv - p.L * p.L / xTarget;
    const feeEth = inNet * S.fee / (1 - S.fee);
    p.xv = xTarget; p.yv -= dy; p.fees += feeEth * pExt;
    return { sold: inNet, sentGross: inNet + feeEth, received: dy, fee: feeEth * pExt };
  }
  // 套利者把池子价格拉到外部价（考虑手续费无套利带）；返回 {lvr, profit, fee, volume}
  function arb(p, pExt) {
    const P = price(p);
    if (pExt > P / (1 - S.fee)) {
      const target = p.L / Math.sqrt(pExt * (1 - S.fee));
      const r = buyEth(p, p.xv - target);
      return { lvr: r.got * pExt - r.paidNet, profit: r.got * pExt - r.paidGross, fee: r.fee, volume: r.paidGross };
    }
    if (pExt < P * (1 - S.fee)) {
      const target = p.L / Math.sqrt(pExt / (1 - S.fee));
      const r = sellEth(p, target - p.xv, pExt);
      return { lvr: r.received - r.sold * pExt, profit: r.received - r.sentGross * pExt, fee: r.fee, volume: r.received };
    }
    return { lvr: 0, profit: 0, fee: 0, volume: 0 };
  }

  function tradeCalc() {
    const p = makePool();
    const P0 = price(p);
    const want = Math.min(S.trade, 0.9 * realX(p));
    const r = buyEth(p, want);
    const exec = r.paidGross / r.got;
    return { got: r.got, paid: r.paidGross, fee: r.fee, exec, impact: exec / P0 - 1, post: price(p), postX: realX(p), clipped: r.got < S.trade - 1e-6, depth: p.depthMult };
  }
  function arbCalc() {
    const p = makePool();
    const hold = S.x0 * S.ext + S.x0 * S.p0;
    const a = arb(p, S.ext);
    const poolVal = realX(p) * S.ext + realY(p);
    return { ...a, hold, poolVal, il: hold - poolVal, x: realX(p), y: realY(p), outOfRange: S.conc && (S.ext > S.p0 * S.width || S.ext < S.p0 / S.width) };
  }
  function simulate() {
    const r = rng(S.seed * 31 + 1);
    const p = makePool();
    let pExt = S.p0, fees = 0, lvr = 0, arbProfit = 0, vol = 0, steps = 0, outSteps = 0;
    const path = [];
    for (let t = 0; t < 200; t++) {
      pExt *= Math.exp(S.sigma * gauss(r) - S.sigma * S.sigma / 2);
      path.push(pExt);
      // 噪声交易者：随机方向、随机规模（以 USDC 计）
      const u = r() * S.noise;
      if (u > 0) {
        if (r() < 0.5) { const rr = buyEth(p, p.xv - p.L * p.L / (p.yv + u * (1 - S.fee))); fees += rr.fee; vol += rr.paidGross; }
        else { const rr = sellEth(p, u / price(p), pExt); fees += rr.fee; vol += rr.received; }
      }
      const a = arb(p, pExt);
      fees += a.fee; lvr += a.lvr; arbProfit += a.profit; vol += a.volume; steps++;
      if (S.conc && (pExt > S.p0 * S.width || pExt < S.p0 / S.width)) outSteps++;
    }
    const hold = S.x0 * pExt + S.x0 * S.p0;
    const poolVal = realX(p) * pExt + realY(p);
    return { fees, lvr, arbProfit, vol, hold, poolVal, il: hold - poolVal, net: fees - (hold - poolVal), pEnd: pExt, path, outSteps, theory: S.sigma * S.sigma / 8 * 2 * S.x0 * S.p0 * p.depthMult * 200 };
  }

  // ---------- 三明治 ----------
  function sandwich() {
    const y0 = S.x0 * S.p0, k = S.x0 * y0, f = S.fee;
    const quoted = S.x0 - k / (y0 + S.D * (1 - f));
    const need = quoted * (1 - S.tol);
    let best = { a: 0, profit: 0, got: quoted, paid: 0, rec: 0, feesPaid: 0 };
    if (!S.batch && !S.priv) {
      const N = 2400;
      for (let i = 1; i <= N; i++) {
        const a = (S.x0 * 0.6) * i / N;
        const x1 = S.x0 - a, y1 = k / x1, paidNet = y1 - y0, paid = paidNet / (1 - f);
        const y2 = y1 + S.D * (1 - f), x2 = k / y2, got = x1 - x2;
        if (got < need) break;
        const x3 = x2 + a * (1 - f), y3 = k / x3, rec = y2 - y3;
        const profit = rec - paid - 2 * S.gas;
        if (profit > best.profit) best = { a, profit, got, paid, rec, feesPaid: paid - paidNet + (a - a * (1 - f)) * S.p0 };
      }
    }
    const victimLoss = (quoted - best.got) * S.p0;
    return { quoted, need, ...best, victimLoss, attacks: best.a > 0 };
  }

  // ---------- 清算 ----------
  function liquidation() {
    const path = [];
    for (let t = 0; t < 60; t++) {
      let P = 2000;
      if (t >= 15 && t < 30) P = 2000 * (1 - S.crash * (t - 14) / 15);
      else if (t >= 30) P = 2000 * (1 - S.crash) * (1 + 0.004 * Math.sin(t));
      path.push(P);
    }
    const coll = 100, thr = 0.8;
    let trig = -1;
    for (let t = 0; t < 60; t++) if (coll * path[t] * thr < S.debt) { trig = t; break; }
    if (trig < 0) return { path, trig, hf: coll * path[59] * thr / S.debt };
    const Pt = path[trig], repay = S.debt * 0.5;
    // 一、固定折扣赛跑
    const nEff = S.congest ? 1 : S.bots;
    const bounty = repay * S.bonus;
    const fixed = { price: Pt / (1 + S.bonus), loss: bounty, gasWar: bounty * (nEff - 1) / nEff, keeperNet: bounty / nEff, recovered: repay, collSold: repay * (1 + S.bonus) / Pt, when: trig };
    // 二、英式拍卖（10 步窗口）：有竞争 → 接近窗口末市价；拥堵 → 唯一出价者出 0
    const tEnd = Math.min(trig + 10, 59), Pend = path[tEnd];
    const english = S.congest
      ? { price: 0, loss: fixed.collSold * Pt, gasWar: 0, recovered: 0, collSold: fixed.collSold, when: tEnd, zero: true, mkt: Pend }
      : { price: Pend * (1 - S.margin), loss: repay / (Pend * (1 - S.margin)) * Pt - repay, gasWar: 0, recovered: repay, collSold: repay / (Pend * (1 - S.margin)), when: tEnd, zero: false, mkt: Pend };
    // 三、荷式拍卖：起价 1.3×，每步衰减；清算人在 拍卖价 ≤ 市价×(1−margin) 时成交；拥堵时前 12 步无人能出价；跌破起价 40% 则按当前市价重置
    let dutch = null, ap = 1.3 * Pt, resets = 0;
    for (let t = trig; t < 60; t++) {
      const blocked = S.congest && t < trig + 12;
      if (!blocked && ap <= path[t] * (1 - S.margin)) {
        const collSold = Math.min(repay / ap, coll);
        dutch = { price: ap, loss: collSold * Pt - repay, gasWar: 0, recovered: repay, collSold, when: t, resets, mkt: path[t] };
        break;
      }
      ap *= (1 - S.decay);
      if (ap < 0.4 * 1.3 * Pt) { ap = 1.3 * path[t]; resets++; }
    }
    if (!dutch) dutch = { price: NaN, loss: NaN, gasWar: 0, recovered: 0, collSold: 0, when: -1, resets, mkt: NaN };
    return { path, trig, Pt, repay, fixed, english, dutch, hf: coll * Pt * thr / S.debt };
  }

  // ---------- PBS ----------
  function pbs() {
    const r = rng(S.seed * 97 + 3);
    const n = 5, skill = [1.0, 0.9, 0.8, 0.7, 0.6];
    const wins = new Array(n).fill(0), profit = new Array(n).fill(0);
    let revenue = 0, mevTotal = 0;
    for (let b = 0; b < 50; b++) {
      const v = skill.map((s) => 0.05 + s * 0.12 * (-Math.log(Math.max(r(), 1e-9))) );
      if (S.excl) v[0] += 0.15; // 独家订单流：每块多 0.15 ETH 的私有价值
      const bids = S.second ? v.slice() : v.map((x) => x * (n - 1) / n);
      let w = 0; for (let i = 1; i < n; i++) if (bids[i] > bids[w]) w = i;
      const sorted = bids.slice().sort((a, c) => c - a);
      const pay = S.second ? sorted[1] : sorted[0];
      wins[w]++; profit[w] += v[w] - pay; revenue += pay; mevTotal += v[w];
    }
    const shares = wins.map((x) => x / 50);
    const hhi = shares.reduce((s, x) => s + x * x, 0) * 10000;
    return { wins, profit, revenue, mevTotal, shares, hhi };
  }

  // ---------- 渲染 ----------
  const tabs = [["amm", T("① 恒定乘积 AMM", "① Constant-product AMM")], ["sand", T("② 三明治攻击", "② Sandwich attack")], ["liq", T("③ 清算设计", "③ Liquidation designs")], ["pbs", T("④ PBS 区块拍卖", "④ PBS block auction")]];
  const seg = (id, items, cur) => `<div class="demo-seg" id="${id}">${items.map(([k, l]) => `<button data-k="${k}" class="${String(k) === String(cur) ? "on" : ""}">${l}</button>`).join("")}</div>`;
  const slider = (id, label, min, max, step, val, disp) => `<label class="demo-label">${label} <b id="${id}-v">${disp}</b></label><input class="demo-slider" type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" />`;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧪 AMM、清算与 MEV 沙盘：把三种链上机制放到同一个池子里算", "🧪 The AMM, liquidation & MEV sandbox: three on-chain mechanisms, one pool, real arithmetic")}</div>
      <div class="demo-block">${seg("am-tabs", tabs, S.tab)}</div>
      <div id="am-body"></div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("价格冲击", "Price impact")}</div><div class="v acc" id="am-s1">–</div></div>
        <div class="stat"><div class="k">${T("LP 净收益（手续费 − 无常损失）", "LP net (fees − IL)")}</div><div class="v" id="am-s2">–</div></div>
        <div class="stat"><div class="k">${T("三明治利润", "Sandwich profit")}</div><div class="v" id="am-s3">–</div></div>
        <div class="stat"><div class="k">${T("荷式清算：借款人损失", "Dutch liquidation: borrower loss")}</div><div class="v" id="am-s4">–</div></div>
        <div class="stat"><div class="k">${T("构建者 HHI", "Builder HHI")}</div><div class="v" id="am-s5">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "在 ② 里把受害者的滑点容忍从 1% 拉到 10%，看三明治利润怎么跟着长——然后切到“批量拍卖”，它消失了。在 ① 里把每步波动率一路调高，直到 LVR 超过手续费：<strong>那一刻你看到的就是 LP 的真实商业模式</strong>——手续费是收入，被套利者摘走的是成本。在 ③ 里打开“网络拥堵”，看英式拍卖如何零元成交、荷式拍卖如何多跌几步仍能定价。",
        "In ②, drag the victim's slippage tolerance from 1% to 10% and watch the sandwich profit grow — then switch on the batch auction and it vanishes. In ①, raise the per-step volatility until LVR exceeds fees: <strong>that moment is the LP's real business model</strong> — fees are revenue, what arbitrageurs take is the cost. In ③, switch on network congestion and watch the English auction clear at zero while the Dutch auction falls a few extra steps but still finds a price."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);
  const body = () => $("am-body");

  function bindSeg(id, onPick) {
    const el = $(id); if (!el) return;
    el.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { el.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); onPick(b.dataset.k); }));
  }
  function bindSlider(id, key, parse, disp, after) {
    const el = $(id); if (!el) return;
    el.addEventListener("input", () => { S[key] = parse(el.value); $(id + "-v").textContent = disp(S[key]); after(); });
  }

  // ----- Tab ① -----
  function renderAmm() {
    body().innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          ${slider("am-x0", T("池中 ETH 数量 x₀ =", "ETH in pool x₀ ="), 10, 1000, 10, S.x0, fmt(S.x0))}
          ${slider("am-p0", T("初始价格 P₀（USDC/ETH）=", "Initial price P₀ (USDC/ETH) ="), 500, 5000, 50, S.p0, fmt(S.p0))}
          <label class="demo-label">${T("LP 手续费", "LP fee")}</label>
          ${seg("am-fee", [[0.0005, "0.05%"], [0.003, "0.3%"], [0.01, "1%"]], S.fee)}
          <label class="demo-label" style="margin-top:8px">${T("流动性形态", "Liquidity shape")}</label>
          ${seg("am-conc", [["0", T("全区间（v2）", "Full range (v2)")], ["1", T("集中区间（v3）", "Concentrated (v3)")]], S.conc ? "1" : "0")}
          <div id="am-width-wrap" style="${S.conc ? "" : "display:none"}">${slider("am-width", T("区间宽度 ±", "Range width ±"), 1.05, 2, 0.05, S.width, pct(S.width - 1, 0))}</div>
        </div>
        <div class="demo-block">
          ${slider("am-trade", T("买入 ETH 数量 Δx =", "Buy Δx ETH ="), 1, 200, 1, S.trade, fmt(S.trade))}
          <div class="demo-log" id="am-trade-log"></div>
        </div>
      </div>
      <div class="demo-block" id="am-chart"></div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("套利 vs 外部价格（LVR 直觉）", "Arbitrage vs the outside price (the LVR intuition)")}</label>
          ${slider("am-ext", T("外部市场价格 =", "Outside market price ="), Math.round(S.p0 * 0.6), Math.round(S.p0 * 1.5), 10, S.ext, fmt(S.ext))}
          <div class="demo-log" id="am-arb-log"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("200 步随机游走：手续费 vs LVR", "200-step random walk: fees vs LVR")}</label>
          ${slider("am-sigma", T("每步波动率 σ =", "Per-step volatility σ ="), 0, 0.1, 0.005, S.sigma, pct(S.sigma))}
          ${slider("am-noise", T("每步噪声交易量上限（USDC）=", "Max uninformed volume per step (USDC) ="), 0, 40000, 500, S.noise, fmt(S.noise))}
          <div class="demo-btns"><button class="demo-btn" id="am-run">${T("▶ 模拟 200 步", "▶ Simulate 200 steps")}</button><button class="demo-btn" id="am-reroll">${T("⟳ 换一条路径", "⟳ New path")}</button></div>
          <div class="demo-log" id="am-sim-log"></div>
        </div>
      </div>`;
    bindSlider("am-x0", "x0", Number, (v) => fmt(v), paintAmm);
    bindSlider("am-p0", "p0", Number, (v) => fmt(v), () => { const e = $("am-ext"); e.min = Math.round(S.p0 * 0.6); e.max = Math.round(S.p0 * 1.5); S.ext = Math.min(Math.max(S.ext, +e.min), +e.max); e.value = S.ext; $("am-ext-v").textContent = fmt(S.ext); paintAmm(); });
    bindSeg("am-fee", (k) => { S.fee = +k; paintAmm(); });
    bindSeg("am-conc", (k) => { S.conc = k === "1"; $("am-width-wrap").style.display = S.conc ? "" : "none"; paintAmm(); });
    bindSlider("am-width", "width", Number, (v) => pct(v - 1, 0), paintAmm);
    bindSlider("am-trade", "trade", Number, (v) => fmt(v), paintAmm);
    bindSlider("am-ext", "ext", Number, (v) => fmt(v), paintAmm);
    bindSlider("am-sigma", "sigma", Number, (v) => pct(v), () => { S.sim = null; paintAmm(); });
    bindSlider("am-noise", "noise", Number, (v) => fmt(v), () => { S.sim = null; paintAmm(); });
    $("am-run").addEventListener("click", () => { S.sim = simulate(); paintAmm(); });
    $("am-reroll").addEventListener("click", () => { S.seed = (S.seed * 7 + 13) % 1000; S.sim = simulate(); paintAmm(); });
    paintAmm();
  }

  function paintAmm() {
    const t = tradeCalc();
    const P0 = S.p0;
    $("am-trade-log").innerHTML = [
      `<div>${T("交易前边际价", "Pre-trade marginal price")} <b>${fmt(P0)}</b>${S.conc ? T("，区间内深度是全区间的 ", ", in-range depth = ") + "<b>" + t.depth.toFixed(1) + "×</b>" + T(" 倍", "") : ""}</div>`,
      t.clipped ? `<div class="warn">${T("订单超过区间内可卖的 ETH，只成交了 ", "Order exceeds the ETH available in range; only ")}<b>${t.got.toFixed(2)}</b>${T(" 个（价格已到区间上界）。", " ETH filled (price hit the range ceiling).")}</div>` : "",
      `<div>${T("支付", "You pay")} <b>${fmt(t.paid)} USDC</b>${T("，其中手续费", ", of which LP fee")} <b>${fmt(t.fee, 1)}</b></div>`,
      `<div>${T("成交均价", "Execution price")} <b>${fmt(t.exec)}</b>${T("，价格冲击", ", price impact")} <b class="${t.impact > 0.05 ? "bad" : "ok"}">${pct(t.impact)}</b></div>`,
      `<div>${T("交易后边际价", "Post-trade marginal price")} <b>${fmt(t.post)}</b>${T("（涨 ", " (up ")}${pct(t.post / P0 - 1)}${T("）", ")")}</div>`,
    ].join("");
    // 曲线：真实储备 y(x)
    const p = makePool();
    const f = (x) => { const inv = x / p.L + p.sbInv; if (inv <= 0) return NaN; const y = p.L * (1 / inv - p.sa); return y >= 0 ? y : NaN; };
    const xMax = S.conc ? p.L * (1 / p.sa - p.sbInv) : S.x0 * 2;
    const lo = Math.max(xMax * 0.02, S.conc ? 0 : S.x0 * 0.4), hi = S.conc ? xMax : S.x0 * 1.8;
    const res = lineChart({ fns: [{ f, cls: "line" }], lo, hi, xlabel: T("池中 ETH 数量 x", "ETH in pool, x"), markerX: t.postX, markerLabel: T("交易后", "after trade"), forceZero: true, uid: "am" });
    $("am-chart").innerHTML = `<label class="demo-label">${T("储备曲线（横轴 ETH，纵轴 USDC）：交易把池子沿曲线向左上推", "Reserve curve (ETH across, USDC up): the trade pushes the pool up and left along the curve")}</label>` + chartBlock(res, [["var(--orange)", S.conc ? T("集中区间的真实储备曲线", "Real reserves of the concentrated position") : "x · y = k"]]);
    // 套利
    const a = arbCalc();
    $("am-arb-log").innerHTML = [
      a.outOfRange ? `<div class="warn">${T("外部价格已走出区间：LP 手里只剩一种资产，不再成交。", "The outside price left the range: the LP now holds one asset and no longer trades.")}</div>` : "",
      `<div>${T("套利者把池子价格拉到", "The arbitrageur moves the pool to")} <b>${fmt(S.ext)}</b>${T("，交易量", ", trading")} <b>${fmt(a.volume)} USDC</b>${T("，净赚", ", netting")} <b class="${a.profit > 0 ? "bad" : ""}">${fmt(a.profit)} USDC</b>${T("（付手续费 ", " (fees paid ")}${fmt(a.fee, 1)}${T("）", ")")}</div>`,
      `<div>${T("LP：拿着不动值", "LP: holding would be worth")} <b>${fmt(a.hold)}</b>${T("，池中现值", ", the pool is worth")} <b>${fmt(a.poolVal)}</b>${T("，无常损失", ", impermanent loss")} <b class="bad">${fmt(a.il)}</b>${T(" = 套利者的毛利（LVR）", " = the arbitrageur's gross gain (LVR)")} <b>${fmt(a.lvr)}</b></div>`,
      `<div class="${a.fee >= a.lvr ? "ok" : "warn"}">${a.fee >= a.lvr ? T("这一笔的手续费覆盖了 LVR。", "This trade's fee covers the LVR.") : T("手续费没有覆盖 LVR：LP 在补贴知情者。", "The fee does not cover the LVR: the LP is subsidizing the informed trader.")}</div>`,
    ].join("");
    // 模拟
    const sim = S.sim;
    $("am-sim-log").innerHTML = sim ? [
      `<div>${T("终点价格", "End price")} <b>${fmt(sim.pEnd)}</b>${T("，总交易量", ", total volume")} <b>${fmt(sim.vol)}</b>${sim.outSteps ? T("，价格在区间外 ", ", out of range for ") + sim.outSteps + T(" 步", " steps") : ""}</div>`,
      `<div>${T("手续费收入", "Fee income")} <b class="ok">${fmt(sim.fees)}</b> ${T("vs LVR（套利者毛利）", "vs LVR (arbitrageurs' gross gain)")} <b class="bad">${fmt(sim.lvr)}</b>${T("；纯波动理论值 σ²V/8 × 200 步 ≈ ", "; pure-volatility theory σ²V/8 × 200 steps ≈ ")}${fmt(sim.theory)}</div>`,
      `<div>${T("LVR − 无常损失 = ", "LVR − IL = ")}<b>${fmt(sim.lvr - sim.il)}</b>${T("：噪声交易者付出的价格冲击被 LP 收进来了（他们推偏价格，套利者再拉回）。", ": the price impact paid by uninformed traders, captured by the LP (they push the price off, arbitrageurs pull it back).")}</div>`,
      `<div>${T("相对拿着不动的无常损失", "Impermanent loss vs holding")} <b>${fmt(sim.il)}</b>${T("；LP 净收益 = 手续费 − 无常损失 = ", "; LP net = fees − IL = ")}<b class="${sim.net >= 0 ? "ok" : "bad"}">${fmt(sim.net)}</b></div>`,
      `<div class="${sim.fees >= sim.lvr ? "ok" : "bad"}">${sim.fees >= sim.lvr ? T("换手率够高，做市是赚钱的生意。", "Turnover is high enough: market making pays.") : T("波动吃掉了手续费：LP 是在给套利者打工。", "Volatility ate the fees: the LP is working for the arbitrageurs.")}</div>`,
    ].join("") : `<div>${T("点“模拟 200 步”：外部价格随机游走，噪声交易者付费、套利者摘 LVR。", "Press “Simulate 200 steps”: the outside price random-walks, uninformed traders pay fees, arbitrageurs collect LVR.")}</div>`;
    paintStats();
  }

  // ----- Tab ② -----
  function renderSand() {
    body().innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("池子沿用 ① 的 x₀、P₀ 与手续费（全区间）", "Pool uses x₀, P₀ and the fee from ① (full range)")}</label>
          ${slider("am-D", T("受害者买入金额（USDC）=", "Victim's buy (USDC) ="), 1000, 100000, 500, S.D, fmt(S.D))}
          ${slider("am-tol", T("受害者滑点容忍 =", "Victim's slippage tolerance ="), 0.001, 0.1, 0.001, S.tol, pct(S.tol))}
          ${slider("am-gas", T("攻击者每笔交易 Gas 成本（USDC）=", "Attacker's gas per transaction (USDC) ="), 0, 200, 5, S.gas, fmt(S.gas))}
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("撮合机制", "Settlement mechanism")}</label>
          ${seg("am-mech", [["open", T("公开内存池，逐笔撮合", "Public mempool, one by one")], ["batch", T("批量拍卖（统一价）", "Batch auction (uniform price)")], ["priv", T("私有内存池", "Private mempool")]], S.batch ? "batch" : S.priv ? "priv" : "open")}
          <div class="demo-log" id="am-sand-log" style="margin-top:10px"></div>
        </div>
      </div>
      <div class="demo-block" id="am-sand-bars"></div>`;
    bindSlider("am-D", "D", Number, (v) => fmt(v), paintSand);
    bindSlider("am-tol", "tol", Number, (v) => pct(v), paintSand);
    bindSlider("am-gas", "gas", Number, (v) => fmt(v), paintSand);
    bindSeg("am-mech", (k) => { S.batch = k === "batch"; S.priv = k === "priv"; paintSand(); });
    paintSand();
  }
  function paintSand() {
    const s = sandwich();
    const lines = [];
    lines.push(`<div>${T("无攻击时受害者应得", "Unattacked, the victim would get")} <b>${s.quoted.toFixed(3)} ETH</b>${T("；容忍度允许最少 ", "; tolerance allows as little as ")}<b>${s.need.toFixed(3)}</b></div>`);
    if (S.batch) lines.push(`<div class="ok">${T("批量统一价：攻击者的买与卖以同一价格成交，利润 = 0 − 手续费 − Gas。攻击者不动手。", "Uniform clearing price: the attacker's buy and sell settle at one price; profit = 0 − fees − gas. The attacker abstains.")}</div>`);
    else if (S.priv) lines.push(`<div class="ok">${T("私有内存池：攻击者看不到这笔交易，无法针对性抢跑（但要信任中继，且挡不住盲抢跑）。", "Private mempool: the attacker cannot see the trade and cannot target it (but you must trust the relay, and blind front-running remains).")}</div>`);
    else if (!s.attacks) lines.push(`<div class="ok">${T("在这个容忍度与 Gas 下，任何抢跑量都不赚钱——攻击者放弃。", "At this tolerance and gas, no front-run size is profitable — the attacker walks away.")}</div>`);
    else {
      lines.push(`<div class="bad">${T("攻击者最优抢跑：先买 ", "Attacker's optimal front-run: buy ")}<b>${s.a.toFixed(3)} ETH</b>${T("（付 ", " (paying ")}${fmt(s.paid)}${T("），受害者只拿到 ", "), the victim receives only ")}<b>${s.got.toFixed(3)} ETH</b>${T("，攻击者再卖回收 ", ", then sell back for ")}${fmt(s.rec)}</div>`);
      lines.push(`<div>${T("攻击者净利润", "Attacker's net profit")} <b class="bad">${fmt(s.profit)} USDC</b>${T("（已扣两笔 Gas ", " (after two gas payments of ")}${fmt(2 * S.gas)}${T("，付给 LP 的手续费 ", ", fees paid to LPs ")}${fmt(s.feesPaid)}${T("）", ")")}</div>`);
      lines.push(`<div>${T("受害者损失", "Victim's loss")} <b class="bad">${fmt(s.victimLoss)} USDC</b>${T("——正好被推到容忍边缘。", " — pushed exactly to the edge of the tolerance.")}</div>`);
    }
    $("am-sand-log").innerHTML = lines.join("");
    const maxV = Math.max(s.quoted, 1e-9);
    const bar = (lab, v, max, cls, val) => `<div class="bar2"><div class="lab">${lab}</div><div class="track"><div class="fill" style="width:${Math.max(0, Math.min(100, v / max * 100)).toFixed(1)}%;background:${cls}"></div></div><div class="val">${val}</div></div>`;
    $("am-sand-bars").innerHTML = `<label class="demo-label">${T("谁拿到了什么", "Who ends up with what")}</label>`
      + bar(T("受害者应得", "Victim, fair"), s.quoted, maxV, "var(--blue)", s.quoted.toFixed(3) + " ETH")
      + bar(T("受害者实得", "Victim, actual"), s.got, maxV, "var(--blue)", s.got.toFixed(3) + " ETH")
      + bar(T("攻击者利润", "Attacker profit"), Math.max(0, s.profit), Math.max(1, s.victimLoss, s.profit), "var(--red)", fmt(Math.max(0, s.profit)) + " USDC")
      + bar(T("受害者损失", "Victim loss"), s.victimLoss, Math.max(1, s.victimLoss, s.profit), "var(--orange)", fmt(s.victimLoss) + " USDC");
    paintStats();
  }

  // ----- Tab ③ -----
  function renderLiq() {
    body().innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("贷款：抵押 100 ETH（起价 2,000），清算阈值 80%", "Loan: 100 ETH collateral (starting at 2,000), liquidation threshold 80%")}</label>
          ${slider("am-debt", T("借款（DAI）=", "Debt (DAI) ="), 50000, 160000, 1000, S.debt, fmt(S.debt))}
          ${slider("am-crash", T("崩盘深度 =", "Crash depth ="), 0.05, 0.6, 0.01, S.crash, pct(S.crash, 0))}
          <label class="demo-label">${T("网络状态", "Network")}</label>
          ${seg("am-cong", [["0", T("正常", "Normal")], ["1", T("拥堵（黑色星期四）", "Congested (Black Thursday)")]], S.congest ? "1" : "0")}
        </div>
        <div class="demo-block">
          ${slider("am-bonus", T("固定折扣赏金 =", "Fixed-discount bounty ="), 0.01, 0.15, 0.005, S.bonus, pct(S.bonus))}
          ${slider("am-bots", T("竞争的清算机器人数 n =", "Competing liquidation bots n ="), 1, 50, 1, S.bots, fmt(S.bots))}
          ${slider("am-decay", T("荷式拍卖每步降价 =", "Dutch auction decay per step ="), 0.005, 0.06, 0.005, S.decay, pct(S.decay))}
          ${slider("am-margin", T("清算人要求的利润率 =", "Keeper's required margin ="), 0.005, 0.05, 0.005, S.margin, pct(S.margin))}
        </div>
      </div>
      <div class="demo-block" id="am-liq-chart"></div>
      <div id="am-liq-cmp"></div>`;
    bindSlider("am-debt", "debt", Number, (v) => fmt(v), paintLiq);
    bindSlider("am-crash", "crash", Number, (v) => pct(v, 0), paintLiq);
    bindSeg("am-cong", (k) => { S.congest = k === "1"; paintLiq(); });
    bindSlider("am-bonus", "bonus", Number, (v) => pct(v), paintLiq);
    bindSlider("am-bots", "bots", Number, (v) => fmt(v), paintLiq);
    bindSlider("am-decay", "decay", Number, (v) => pct(v), paintLiq);
    bindSlider("am-margin", "margin", Number, (v) => pct(v), paintLiq);
    paintLiq();
  }
  function paintLiq() {
    const L = liquidation();
    const res = lineChart({ fns: [{ f: (t) => L.path[Math.max(0, Math.min(59, Math.round(t)))], cls: "line2" }, { f: () => S.debt / 80, cls: "line3" }], lo: 0, hi: 59, xlabel: T("时间（步）", "time (steps)"), markerX: L.trig >= 0 ? L.trig : null, markerLabel: L.trig >= 0 ? T("触发清算", "liquidation") : "", forceZero: true, uid: "amliq" });
    $("am-liq-chart").innerHTML = `<label class="demo-label">${T("ETH 价格路径与清算线（价格 < 债务/80 时健康因子 < 1）", "ETH price path and the liquidation line (health factor < 1 when price < debt/80)")}</label>` + chartBlock(res, [["var(--blue)", T("ETH 价格", "ETH price")], ["var(--red)", T("清算价 = 债务/80", "Liquidation price = debt/80")]]);
    if (L.trig < 0) { $("am-liq-cmp").innerHTML = `<div class="demo-log"><div class="ok">${T("崩盘不够深，健康因子始终 ≥ 1（终点 ", "The crash is too shallow: the health factor stays ≥ 1 (final ")}${L.hf.toFixed(2)}${T("），没有清算。", "). No liquidation.")}</div></div>`; paintStats(); return; }
    const cell = (title, d, hl, extra) => `<div class="cmp-cell ${hl}"><h5>${title}</h5>
      <div>${T("成交价", "Clearing price")}${T("：", ": ")}<b>${isFinite(d.price) ? fmt(d.price) : "–"}</b>${T("（触发时市价 ", " (market at trigger ")}${fmt(L.Pt)}${d.mkt !== undefined && isFinite(d.mkt) ? T("，成交时市价 ", ", at fill ") + fmt(d.mkt) : ""}${T("）", ")")}</div>
      <div>${T("借款人损失（按触发时市价计）", "Borrower's loss (at trigger-time price)")}${T("：", ": ")}<b>${isFinite(d.loss) ? fmt(d.loss) + " DAI" : "–"}</b></div>
      <div>${T("Gas 战争耗散给出块者", "Dissipated to block producers in gas")}${T("：", ": ")}<b>${fmt(d.gasWar)}</b></div>
      <div>${T("协议收回", "Protocol recovers")}${T("：", ": ")}<b>${fmt(d.recovered)}</b> / ${fmt(L.repay)} DAI</div>
      <div style="margin-top:6px">${extra}</div></div>`;
    const F = L.fixed, E = L.english, D = L.dutch;
    const nEff = S.congest ? 1 : S.bots;
    $("am-liq-cmp").innerHTML = `<div class="cmp-3">
      ${cell(T("固定折扣赛跑（Aave/Compound 式）", "Fixed-discount race (Aave/Compound style)"), F, "", `<span class="pill ${nEff > 1 ? "bad" : "ok"}">${nEff > 1 ? T("塔洛克竞赛：", "Tullock contest: ") + pct((nEff - 1) / nEff, 0) + T(" 的赏金烧成 Gas", " of the bounty burned as gas") : T("只有一个机器人：赏金全归它", "One bot: it keeps the whole bounty")}</span> ${T("清算人各净得 ", "Each keeper nets ")}${fmt(F.keeperNet)}`)}
      ${cell(T("英式拍卖（MakerDAO v1 flip）", "English auction (MakerDAO v1 flip)"), E, E.zero ? "cold" : "", E.zero ? `<span class="pill bad">${T("零元中标：拥堵让其他出价者挤不进来", "Zero-bid win: congestion kept other bidders out")}</span> ${T("协议坏账 ", "Protocol bad debt ")}${fmt(L.repay)}` : `<span class="pill ok">${T("竞争充分：成交接近市价", "Thick competition: clears near market")}</span> ${T("但等了 10 步，价格已从 ", "but it waited 10 steps while the price went from ")}${fmt(L.Pt)}${T(" 走到 ", " to ")}${fmt(L.path[E.when])}`)}
      ${cell(T("荷式拍卖（Liquidations 2.0）", "Dutch auction (Liquidations 2.0)"), D, isFinite(D.price) ? "hl" : "cold", isFinite(D.price) ? `<span class="pill ok">${T("第 ", "Filled at step ")}${D.when - L.trig}${T(" 步成交，单个清算人即可定价", " after trigger; one keeper suffices")}</span>${S.congest ? T(" 拥堵多跌了几步，借款人多亏一点，但没有零元。", " Congestion cost a few extra steps, but no zero bid.") : ""}` : `<span class="pill bad">${T("价格跌得比拍卖降得快，拍卖被重置——协议追不上市场", "Market fell faster than the auction decayed; auction reset — the protocol can't catch up")}</span>`)}
    </div>`;
    paintStats();
  }

  // ----- Tab ④ -----
  function renderPbs() {
    body().innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("拍卖格式（构建者用 MEV bundle 的私有价值出价，提议者卖出出块权）", "Format (builders bid from private MEV-bundle values; the proposer sells the block)")}</label>
          ${seg("am-fmt", [["first", T("一价（MEV-Boost 式）", "First-price (MEV-Boost style)")], ["second", T("二价", "Second-price")]], S.second ? "second" : "first")}
          <label class="demo-label" style="margin-top:8px">${T("订单流", "Order flow")}</label>
          ${seg("am-excl", [["0", T("公开订单流", "Public order flow")], ["1", T("构建者 A 有独家订单流协议", "Builder A has an exclusive order-flow deal")]], S.excl ? "1" : "0")}
          <div class="demo-btns" style="margin-top:8px"><button class="demo-btn" id="am-pbs-reroll">${T("⟳ 重跑 50 个区块", "⟳ Re-run 50 blocks")}</button></div>
        </div>
        <div class="demo-block"><div class="demo-log" id="am-pbs-log"></div></div>
      </div>
      <div class="demo-block" id="am-pbs-bars"></div>`;
    bindSeg("am-fmt", (k) => { S.second = k === "second"; paintPbs(); });
    bindSeg("am-excl", (k) => { S.excl = k === "1"; paintPbs(); });
    $("am-pbs-reroll").addEventListener("click", () => { S.seed = (S.seed * 7 + 13) % 1000; paintPbs(); });
    paintPbs();
  }
  function paintPbs() {
    const R = pbs();
    const names = ["A", "B", "C", "D", "E"];
    $("am-pbs-log").innerHTML = [
      `<div>${T("50 个区块的 MEV 总值", "Total MEV in 50 blocks")} <b>${R.mevTotal.toFixed(2)} ETH</b>${T("，提议者（验证者）收入", "; proposer (validator) revenue")} <b class="ok">${R.revenue.toFixed(2)} ETH</b>${T("（", " (")}${pct(R.revenue / R.mevTotal, 0)}${T("）", ")")}</div>`,
      `<div>${T("构建者留存利润", "Builders' retained profit")} <b>${(R.mevTotal - R.revenue).toFixed(2)} ETH</b>${T("；HHI = ", "; HHI = ")}<b class="${R.hhi > 2500 ? "bad" : "ok"}">${fmt(R.hhi)}</b>${T("（>2,500 视为高度集中）", " (>2,500 counts as highly concentrated)")}</div>`,
      `<div>${S.second ? T("二价拍卖里出价 = 估值，提议者拿次高估值；", "In the second-price auction bids equal values and the proposer gets the second-highest value; ") : T("一价拍卖里构建者压价出价，提议者收入略低；", "In the first-price auction builders shade their bids, so proposer revenue is a little lower; ")}${S.excl ? T("独家订单流让 A 几乎每块都赢——集中度与审查风险随之上升（阶段 15.6）。", "the exclusive order flow lets A win almost every block — concentration and censorship risk rise with it (Stage 15.6).") : T("公开订单流下最会榨取的构建者赢得更多，但份额仍分散。", "with public order flow the best extractor wins more often, but shares stay dispersed.")}</div>`,
    ].join("");
    $("am-pbs-bars").innerHTML = `<label class="demo-label">${T("50 个区块里各构建者的胜率（份额）", "Each builder's share of the 50 blocks")}</label>` + R.shares.map((s, i) => `<div class="bar2"><div class="lab">${T("构建者 ", "Builder ")}${names[i]}</div><div class="track"><div class="fill" style="width:${(s * 100).toFixed(1)}%;background:${i === 0 && S.excl ? "var(--red)" : "var(--blue)"}"></div></div><div class="val">${pct(s, 0)}</div></div>`).join("");
    paintStats();
  }

  // ----- 全局统计行 -----
  function paintStats() {
    const t = tradeCalc(); const s = sandwich(); const L = liquidation(); const R = pbs();
    $("am-s1").textContent = pct(t.impact);
    const s2 = $("am-s2"); s2.className = "v"; if (S.sim) { s2.textContent = fmt(S.sim.net); s2.classList.add(S.sim.net >= 0 ? "pos" : "neg"); } else s2.textContent = T("未模拟", "not run");
    const s3 = $("am-s3"); s3.className = "v " + (s.attacks && !S.batch && !S.priv ? "neg" : "pos"); s3.textContent = s.attacks && !S.batch && !S.priv ? fmt(s.profit) : "0";
    const s4 = $("am-s4"); s4.className = "v"; s4.textContent = L.trig < 0 ? T("无清算", "none") : isFinite(L.dutch.loss) ? fmt(L.dutch.loss) : T("拍卖重置", "reset");
    const s5 = $("am-s5"); s5.className = "v " + (R.hhi > 2500 ? "neg" : "pos"); s5.textContent = fmt(R.hhi);
  }

  const render = { amm: renderAmm, sand: renderSand, liq: renderLiq, pbs: renderPbs };
  bindSeg("am-tabs", (k) => { S.tab = k; render[k](); });
  render[S.tab]();
}
