// 交互演示：理性 vs 行为的三个沙盘——
// ① 贝克尔的市场：2,000 个随机/惯性/理性消费者在预算线上选择，看总需求曲线是否向下；
// ② 套利的极限（施莱弗–维什尼）：做空一个被高估的资产，噪音交易者随机推价，算 500 次模拟里套利者在价格回归前被追缴保证金的概率；
// ③ 隐藏费用（加百列–莱布森）：两家企业、天真/老练顾客比例，算“遮蔽”是不是均衡、谁补贴了谁。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "rvb-";

  // —— 可复现的随机数（mulberry32）——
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
  const gauss = (r) => {
    let u = 0, v = 0;
    while (u === 0) u = r();
    while (v === 0) v = r();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  const fmt = (x, d = 1) => (isFinite(x) ? x.toFixed(d) : "–");
  const pct = (x) => (isFinite(x) ? (100 * x).toFixed(0) + "%" : "–");

  // —— 状态 ——
  let tab = 1;
  const s1 = { p: 1.5, mode: "random", overlay: true, seed: 7 };
  const s2 = { K: 100, L: 5, H: 40, sigma: 6, m0: 20, Hc: 60, seed: 10 };
  const s3 = { alpha: 0.6, abar: 40, e: 10, t: 20, forced: false };
  const stats = { elasticity: NaN, pCall: NaN, shroud: null, harm: NaN };

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("⚖️ 理性 vs 行为的竞技场：市场什么时候替人理性，什么时候不", "⚖️ The rational-vs-behavioral arena: when markets do the rational work, and when they don't")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="${P}tabs">
          <button class="on" data-tab="1">${T("① 贝克尔的市场", "① Becker's market")}</button>
          <button data-tab="2">${T("② 套利的极限", "② Limits of arbitrage")}</button>
          <button data-tab="3">${T("③ 隐藏费用", "③ Shrouded fees")}</button>
        </div>
      </div>

      <div id="${P}tab1">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("消费者类型（2,000 人，每人收入 50–150 元，两种商品：苹果与“其他”）", "Consumer type (2,000 people, income 50–150 each, two goods: apples and “everything else”)")}</label>
            <div class="demo-btns" id="${P}modes">
              <button class="demo-btn active" data-mode="random">${T("随机（在预算线上乱选）", "Random (anywhere on the budget line)")}</button>
              <button class="demo-btn" data-mode="inert">${T("惯性（重复上次，除非买不起）", "Inert (repeat last time unless unaffordable)")}</button>
              <button class="demo-btn" data-mode="rational">${T("理性（固定偏好，最大化效用）", "Rational (stable tastes, maximize utility)")}</button>
            </div>
            <label class="demo-label">${T("苹果价格 p =", "Apple price p =")} <b id="${P}p">${s1.p.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0.5" max="4" step="0.05" value="${s1.p}" id="${P}p-in" />
            <div class="demo-btns">
              <button class="demo-btn ${s1.overlay ? "active" : ""}" id="${P}overlay">${T("叠加理性消费者的曲线作对照", "Overlay the rational curve for comparison")}</button>
              <button class="demo-btn" id="${P}redraw1">${T("重抽一批消费者", "Redraw the consumers")}</button>
            </div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("总需求 Q(p)：2,000 人在每个价格下的购买量之和", "Aggregate demand Q(p): total apples bought by 2,000 people at each price")}</label>
            <div id="${P}chart1"></div>
            <div class="demo-log" id="${P}log1"></div>
          </div>
        </div>
      </div>

      <div id="${P}tab2" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("套利者的资本 K（万元）=", "Arbitrageur's capital K (thousands) =")} <b id="${P}K">${s2.K}</b></label>
            <input class="demo-slider" type="range" min="20" max="300" step="10" value="${s2.K}" id="${P}K-in" />
            <label class="demo-label">${T("杠杆倍数 L =", "Leverage L =")} <b id="${P}L">${s2.L}</b></label>
            <input class="demo-slider" type="range" min="1" max="8" step="0.5" value="${s2.L}" id="${P}L-in" />
            <label class="demo-label">${T("资金期限 H（期；到期必须平仓）=", "Horizon H (periods; must close at H) =")} <b id="${P}H">${s2.H}</b></label>
            <input class="demo-slider" type="range" min="5" max="100" step="5" value="${s2.H}" id="${P}H-in" />
            <label class="demo-label">${T("噪音交易者波动 σ（每期价格随机游走的标准差）=", "Noise-trader volatility σ (std. dev. of the price's random walk per period) =")} <b id="${P}sig">${s2.sigma}</b></label>
            <input class="demo-slider" type="range" min="1" max="12" step="0.5" value="${s2.sigma}" id="${P}sig-in" />
            <label class="demo-label">${T("入场时高估幅度 m₀（%）=", "Initial overpricing m₀ (%) =")} <b id="${P}m0">${s2.m0}</b></label>
            <input class="demo-slider" type="range" min="5" max="50" step="5" value="${s2.m0}" id="${P}m0-in" />
            <label class="demo-label">${T("基本面揭示的平均等待期（价格回归 V 的预期时间）=", "Expected periods until fundamentals are revealed (price snaps to V) =")} <b id="${P}Hc">${s2.Hc}</b></label>
            <input class="demo-slider" type="range" min="10" max="100" step="5" value="${s2.Hc}" id="${P}Hc-in" />
            <div class="demo-btns"><button class="demo-btn" id="${P}redraw2">${T("换一条样本路径", "Another sample path")}</button></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("一条样本路径：价格 vs 基本面 V = 100，红线是空头的保证金线", "One sample path: price vs fundamental V = 100; the red line is the short seller's margin line")}</label>
            <div id="${P}chart2"></div>
            <div class="demo-log" id="${P}log2"></div>
          </div>
        </div>
      </div>

      <div id="${P}tab3" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("天真型顾客比例 α（只看房价、到店照付附加费）=", "Naive share α (see only the base price, pay the add-on at checkout) =")} <b id="${P}alpha">${s3.alpha.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${s3.alpha}" id="${P}alpha-in" />
            <label class="demo-label">${T("附加费上限 ā（元）=", "Maximum add-on fee ā =")} <b id="${P}abar">${s3.abar}</b></label>
            <input class="demo-slider" type="range" min="0" max="60" step="5" value="${s3.abar}" id="${P}abar-in" />
            <label class="demo-label">${T("老练型顾客躲避附加费的成本 e（元）=", "Sophisticates' cost of avoiding the add-on e =")} <b id="${P}e">${s3.e}</b></label>
            <input class="demo-slider" type="range" min="0" max="30" step="1" value="${s3.e}" id="${P}e-in" />
            <label class="demo-label">${T("顾客偏好差异 t（霍特林；决定竞争均衡的毛利）=", "Taste differentiation t (Hotelling; sets the competitive margin) =")} <b id="${P}t">${s3.t}</b></label>
            <input class="demo-slider" type="range" min="5" max="40" step="1" value="${s3.t}" id="${P}t-in" />
            <div class="demo-btns"><button class="demo-btn ${s3.forced ? "active" : ""}" id="${P}forced">${T("强制在总价上竞争（全价展示规则）", "Force competition on the total price (all-in price rule)")}</button></div>
            <div class="demo-meta">${T("房间成本 c = 100 元，市场 1,000 名顾客，附加费成本为 0。", "Room cost c = 100, market of 1,000 guests, add-on costs nothing to provide.")}</div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("均衡与谁补贴了谁", "Equilibrium, and who subsidizes whom")}</label>
            <div id="${P}cmp3"></div>
            <div id="${P}bars3"></div>
            <div class="demo-log" id="${P}log3"></div>
          </div>
        </div>
      </div>

      <div class="stat-row">
        <div class="stat"><div class="k">${T("① 需求弹性（当前价格）", "① Demand elasticity (at current p)")}</div><div class="v" id="${P}st1">–</div></div>
        <div class="stat"><div class="k">${T("② 500 次模拟中被追缴保证金的概率", "② Margin-call probability (500 runs)")}</div><div class="v" id="${P}st2">–</div></div>
        <div class="stat"><div class="k">${T("③ 遮蔽是均衡吗", "③ Is shrouding an equilibrium?")}</div><div class="v" id="${P}st3">–</div></div>
        <div class="stat"><div class="k">${T("③ 消费者总损失（vs 透明定价）", "③ Total consumer harm (vs transparent pricing)")}</div><div class="v" id="${P}st4">–</div></div>
      </div>

      <p class="demo-tip">${T(
        "先看 ①：<strong>完全随机的消费者也画出一条向下的需求曲线</strong>，和理性曲线几乎重合——贝克尔说对了市场。再看 ②：杠杆 5 倍、期限 40 期，<strong>套利者在价格回归之前爆仓的概率往往超过一半</strong>——塞勒说对了“哪些”市场。最后看 ③：把天真型比例 α 从 0.15 拉到 0.6，看诚实的那家酒店的利润怎么从领先变成落后——市场不修复顾客的错误，它给错误定价。",
        "Start with ①: <strong>even purely random consumers trace a downward-sloping demand curve</strong>, nearly on top of the rational one — Becker was right about markets. Then ②: at leverage 5 and a horizon of 40 periods, <strong>the arbitrageur is margin-called before the price converges more than half the time</strong> — Thaler was right about which markets. Finally ③: drag the naive share α from 0.15 to 0.6 and watch the honest hotel's profit go from ahead to behind — the market does not fix customers' mistakes, it prices them."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + P + id);

  // ============ ① 贝克尔的市场 ============
  const N1 = 2000;
  const PGRID = [];
  for (let i = 0; i <= 35; i++) PGRID.push(0.5 + 3.5 * (i / 35));

  function drawConsumers(seed) {
    const r = rng(seed);
    const cs = [];
    for (let i = 0; i < N1; i++) {
      const I = 50 + 100 * r();
      cs.push({ I, share: 0.2 + 0.6 * r(), x0: r() * I }); // x0：在参考价 p = 1 时的历史购买量
    }
    return cs;
  }
  let consumers = drawConsumers(s1.seed);

  function aggDemand(mode, p, seedShift) {
    const r = rng(s1.seed * 7919 + seedShift);
    let Q = 0;
    for (const c of consumers) {
      if (mode === "random") Q += r() * (c.I / p);
      else if (mode === "rational") Q += c.share * c.I / p;
      else Q += (p * c.x0 <= c.I) ? c.x0 : c.I / p;
    }
    return Q;
  }
  function demandTable(mode) {
    return PGRID.map((p, k) => aggDemand(mode, p, k + 1));
  }
  const interp = (tbl) => (p) => {
    const u = (p - PGRID[0]) / (PGRID[PGRID.length - 1] - PGRID[0]) * (PGRID.length - 1);
    const k = Math.max(0, Math.min(PGRID.length - 2, Math.floor(u)));
    const w = u - k;
    return tbl[k] * (1 - w) + tbl[k + 1] * w;
  };

  function paint1() {
    $("p").textContent = s1.p.toFixed(2);
    const tbl = demandTable(s1.mode);
    const f = interp(tbl);
    const fns = [{ f, cls: "line" }];
    let fr = null;
    if (s1.overlay && s1.mode !== "rational") { fr = interp(demandTable("rational")); fns.push({ f: fr, cls: "line2" }); }
    const res = lineChart({ fns, lo: 0.5, hi: 4, xlabel: T("苹果价格 p", "apple price p"), markerX: s1.p, markerLabel: T("当前价格", "current p"), forceZero: true, uid: P + "c1" });
    const legend = [["var(--orange)", { random: T("随机消费者", "random consumers"), inert: T("惯性消费者", "inert consumers"), rational: T("理性消费者", "rational consumers") }[s1.mode]]];
    if (fr) legend.push(["var(--blue)", T("理性消费者（对照）", "rational (comparison)")]);
    $("chart1").innerHTML = chartBlock(res, legend);

    // 弧弹性：在 p ± 5% 处
    const dp = 0.05 * s1.p;
    const q1 = f(Math.max(0.5, s1.p - dp)), q2 = f(Math.min(4, s1.p + dp));
    const el = ((q2 - q1) / ((q1 + q2) / 2)) / ((2 * dp) / s1.p);
    stats.elasticity = el;
    const Qnow = f(s1.p);
    const lines = [];
    lines.push(`<div>${T("当前价格下的总需求 Q ≈", "Aggregate demand at the current price Q ≈")} <b>${Math.round(Qnow).toLocaleString()}</b>${T("；每人平均", "; average per person")} <b>${fmt(Qnow / N1, 1)}</b>${T(" 个苹果。", " apples.")}</div>`);
    lines.push(`<div>${T("需求的价格弹性 ≈", "Price elasticity of demand ≈")} <b>${fmt(el, 2)}</b>${el < -0.05 ? `<span class="ok"> ${T("——曲线向下倾斜。", " — the curve slopes down.")}</span>` : `<span class="warn"> ${T("——几乎平坦。", " — nearly flat.")}</span>`}</div>`);
    if (s1.mode === "random") lines.push(`<div class="ok">${T("没有一个人在权衡，但每人最多只能买 I/p 个：价格翻倍，随机选择的平均值也减半。弹性恰好约 −1——和理性的柯布–道格拉斯消费者一模一样。这就是贝克尔 1962 的定理：约束替人理性。", "Nobody deliberates, yet each person can buy at most I/p: double the price and the average random choice halves. Elasticity is about −1 — identical to rational Cobb–Douglas consumers. Becker 1962: the constraint does the rational work.")}</div>`);
    if (s1.mode === "inert") lines.push(`<div class="ok">${T("惯性消费者只在买不起时才改变——所以低价时曲线平坦，价格越高被预算线“推”着减少购买的人越多。仍然向下，只是更平：贝克尔的第二种非理性。", "Inert consumers change only when they can no longer afford last time's bundle — so the curve is flat at low prices and steepens as more people are pushed by the budget line. Still downward, just flatter: Becker's second kind of irrationality.")}</div>`);
    if (s1.mode === "rational") lines.push(`<div>${T("理性消费者把固定比例的收入花在苹果上：Q = Σ αᵢ Iᵢ / p，弹性正好 −1。把它和随机消费者叠在一起看：市场层面几乎分不出来。", "Rational consumers spend a fixed share of income on apples: Q = Σ αᵢ Iᵢ / p, elasticity exactly −1. Overlay the random consumers: at the market level you can barely tell them apart.")}</div>`);
    lines.push(`<div class="warn">${T("但注意条件：错误独立、有预算约束。资产市场两条都不满足（错误相关、可加杠杆）——切到 ② 看会发生什么。", "But note the conditions: independent errors and a budget constraint. Asset markets fail both (correlated errors, leverage) — switch to ② to see what happens.")}</div>`);
    $("log1").innerHTML = lines.join("");
    paintStats();
  }

  // ============ ② 套利的极限 ============
  const V = 100, MAINT = 0.10, TMAX = 100;
  function simulate(seed, withPath) {
    const r = rng(seed);
    const p0 = V * (1 + s2.m0 / 100);
    const S = s2.L * s2.K / p0; // 做空的股数
    const callPrice = (s2.K + S * p0) / ((1 + MAINT) * S); // 权益 = K + S(p0 − p) < MAINT·S·p ⇒ 追缴
    let m = p0 - V, converged = false, exit = null, path = withPath ? [p0] : null;
    for (let t = 1; t <= TMAX; t++) {
      if (!converged && r() < 1 / s2.Hc) converged = true;
      if (converged) m = 0; else m += s2.sigma * gauss(r);
      const p = V + m;
      if (withPath) path.push(p);
      if (exit === null) {
        if (converged) exit = { t, p, why: "conv" };
        else if (p >= callPrice) exit = { t, p, why: "call" };
        else if (t >= s2.H) exit = { t, p, why: "horizon" };
      }
      if (exit && !withPath) break;
    }
    if (!exit) exit = { t: TMAX, p: V + m, why: "horizon" };
    const pnl = S * (p0 - exit.p);
    return { p0, S, callPrice, exit, pnl, path };
  }

  function paint2() {
    $("K").textContent = s2.K; $("L").textContent = s2.L; $("H").textContent = s2.H;
    $("sig").textContent = s2.sigma; $("m0").textContent = s2.m0; $("Hc").textContent = s2.Hc;
    const RUNS = 500;
    let calls = 0, convs = 0, sumPnl = 0, sumCall = 0;
    for (let i = 0; i < RUNS; i++) {
      const o = simulate(s2.seed * 1000 + i + 1, false);
      if (o.exit.why === "call") { calls++; sumCall += o.pnl; }
      if (o.exit.why === "conv") convs++;
      sumPnl += o.pnl;
    }
    const pCall = calls / RUNS, pConv = convs / RUNS, meanPnl = sumPnl / RUNS;
    stats.pCall = pCall;
    const sample = simulate(s2.seed * 1000, true);
    const path = sample.path;
    const fPath = (t) => { const k = Math.max(0, Math.min(TMAX - 1, Math.floor(t))); const w = t - k; return path[k] * (1 - w) + path[k + 1] * w; };
    const res = lineChart({
      fns: [{ f: fPath, cls: "line2" }, { f: () => V, cls: "line4" }, { f: () => sample.callPrice, cls: "line3" }],
      lo: 0, hi: TMAX, xlabel: T("时间（期）", "time (periods)"), markerX: sample.exit.t,
      markerLabel: { call: T("爆仓", "margin call"), conv: T("回归，获利平仓", "converged, profit taken"), horizon: T("到期平仓", "closed at horizon") }[sample.exit.why],
      uid: P + "c2",
    });
    $("chart2").innerHTML = chartBlock(res, [["var(--blue)", T("市场价格", "market price")], ["var(--green)", T("基本面 V = 100", "fundamental V = 100")], ["var(--red)", T("保证金线", "margin line")]]);

    const fullGain = sample.S * (sample.p0 - V);
    const lines = [];
    lines.push(`<div>${T("入场：价格", "Entry: price")} <b>${fmt(sample.p0, 0)}</b>${T("，做空", ", short")} <b>${fmt(sample.S, 2)}</b> ${T("股（名义仓位", "shares (notional")} ${fmt(sample.S * sample.p0, 0)}${T("）。价格一旦涨过", "). A margin call hits once the price exceeds")} <b>${fmt(sample.callPrice, 1)}</b>${T("（+", " (+")}${fmt(100 * (sample.callPrice / sample.p0 - 1), 1)}%${T("）就被追缴保证金。", ").")}</div>`);
    lines.push(`<div>${T("若活到价格回归：赚", "If you survive to convergence: gain")} <b>${fmt(fullGain, 0)}</b>${T("（资本的", " (")}${fmt(100 * fullGain / s2.K, 0)}%${T("）。", " of capital).")}</div>`);
    const why = sample.exit.why;
    lines.push(`<div class="${why === "conv" ? "ok" : "bad"}">${T("这条路径：第", "This path: period")} ${sample.exit.t}${T("期", "")} ${{ call: T("触到保证金线，被迫在", "hit the margin line and was forced out at"), conv: T("基本面揭示，价格回到 100，在", "fundamentals revealed, price back to 100, closed at"), horizon: T("到期，按市价", "horizon reached, closed at the market price") }[why]} ${fmt(sample.exit.p, 1)} ${T("平仓，盈亏", "for a P&L of")} <b>${sample.pnl >= 0 ? "+" : ""}${fmt(sample.pnl, 0)}</b>${T("。", ".")}</div>`);
    lines.push(`<div>${T("500 次模拟：", "500 runs: ")}<b class="${pCall > 0.3 ? "bad" : "ok"}">${pct(pCall)}</b> ${T("被追缴保证金（平均亏", "margin-called (average loss")} ${fmt(calls ? sumCall / calls : 0, 0)}${T("）；", "); ")}<b>${pct(pConv)}</b> ${T("等到了价格回归；", "survived to convergence; ")}${T("期望盈亏", "expected P&L")} <b class="${meanPnl >= 0 ? "ok" : "bad"}">${meanPnl >= 0 ? "+" : ""}${fmt(meanPnl, 0)}</b>${T("。", ".")}</div>`);
    lines.push(`<div class="warn">${T("施莱弗–维什尼 1997：方向看对了，也可能死在路上。杠杆越高、噪音越大、回归越慢，“正确”越不值钱。试试把 L 降到 1.5：爆仓概率降了，但回报也只剩零头——这就是套利者不去碰最大错误定价的原因。", "Shleifer–Vishny 1997: right about the direction, dead on the way there. Higher leverage, louder noise, slower convergence — each makes being right worth less. Try L = 1.5: the margin-call risk drops, but so does the payoff — which is exactly why arbitrageurs leave the largest mispricings alone.")}</div>`);
    $("log2").innerHTML = lines.join("");
    paintStats();
  }

  // ============ ③ 隐藏费用 ============
  const C3 = 100, N3 = 1000;
  function solve3() {
    const { alpha: a, abar, e, t, forced } = s3;
    const d = a * abar - e; // 天真者带来的附加费收入 − 老练者的躲避成本
    const shroudEq = !forced && d > 0;
    // 遮蔽均衡
    const pShroud = C3 + t - a * abar;
    const naivePay = pShroud + abar, sophPay = pShroud + e;
    const profitShroud = (t / 2) * N3;
    // 单边诚实（另一家仍遮蔽）
    const share = Math.max(0, Math.min(1, 0.5 - d / (4 * t)));
    const pHonest = C3 + t - d / 2;
    const profitHonest = Math.max(0, (pHonest - C3) * share * N3);
    // 透明竞争
    const pTransparent = C3 + t;
    // 消费者损失（相对透明定价）：天真者多付 (1−α)ā，老练者少付 αā − e；合计 = N(1−α)e 的浪费
    const naiveLoss = (1 - a) * abar, sophGain = a * abar - e;
    const harm = shroudEq ? N3 * (1 - a) * e : 0;
    return { d, shroudEq, pShroud, naivePay, sophPay, profitShroud, share, pHonest, profitHonest, pTransparent, naiveLoss, sophGain, harm };
  }

  function paint3() {
    $("alpha").textContent = s3.alpha.toFixed(2); $("abar").textContent = s3.abar; $("e").textContent = s3.e; $("t").textContent = s3.t;
    const o = solve3();
    stats.shroud = s3.forced ? "forced" : (o.shroudEq ? "yes" : "no");
    stats.harm = o.harm;
    const money = (x) => (en ? "$" + fmt(x, 1) : fmt(x, 1) + " 元");
    $("cmp3").innerHTML = `<div class="cmp">
      <div class="cmp-cell ${o.shroudEq ? "hl" : ""}"><h5>${T("继续遮蔽（对手也遮蔽）", "Keep shrouding (rival shrouds too)")}</h5>
        <div>${T("房价", "Base price")} <b>${money(o.pShroud)}</b>${o.pShroud < C3 ? ` <span class="pill bad">${T("低于成本", "below cost")}</span>` : ""}</div>
        <div>${T("市场份额 50%，利润", "Share 50%, profit")} <b>${money(o.profitShroud)}</b></div></div>
      <div class="cmp-cell ${!o.shroudEq && !s3.forced ? "hl" : "cold"}"><h5>${s3.forced ? T("强制透明：总价竞争", "Forced transparency: all-in price") : T("单方面诚实（公开附加费）", "Unilateral honesty (disclose the add-on)")}</h5>
        ${s3.forced
          ? `<div>${T("总价", "All-in price")} <b>${money(o.pTransparent)}</b>${T("，无附加费", ", no add-on")}</div><div>${T("份额 50%，利润", "Share 50%, profit")} <b>${money(o.profitShroud)}</b></div>`
          : `<div>${T("最优总价", "Best all-in price")} <b>${money(o.pHonest)}</b></div><div>${T("份额", "Share")} <b>${pct(o.share)}</b>${T("，利润", ", profit")} <b>${money(o.profitHonest)}</b> ${o.profitHonest >= o.profitShroud ? `<span class="pill ok">${T("诚实更赚", "honesty pays")}</span>` : `<span class="pill bad">${T("诚实亏", "honesty loses")} ${pct(1 - o.profitHonest / o.profitShroud)}</span>`}</div>`}
      </div></div>`;

    const maxPay = Math.max(o.naivePay, o.sophPay, o.pTransparent) * 1.05;
    const bar = (lab, v, color) => `<div class="bar2"><div class="lab">${lab}</div><div class="track"><div class="fill" style="width:${Math.max(0, Math.min(100, 100 * v / maxPay)).toFixed(1)}%;background:${color}"></div></div><div class="val">${money(v)}</div></div>`;
    $("bars3").innerHTML = o.shroudEq
      ? bar(T("天真者付", "Naive pay"), o.naivePay, "var(--red)") + bar(T("老练者付", "Sophisticates pay"), o.sophPay, "var(--blue)") + bar(T("透明价格", "Transparent price"), o.pTransparent, "var(--green)")
      : bar(T("所有人付", "Everyone pays"), o.pTransparent, "var(--green)") + bar(T("透明价格", "Transparent price"), o.pTransparent, "var(--green)");

    const lines = [];
    if (s3.forced) {
      lines.push(`<div class="ok">${T("规则强迫双方在总价上竞争：α 被强制归零，附加费无处可藏。价格 = c + t =", "The rule forces both firms to compete on the all-in price: α is forced to zero and the add-on has nowhere to hide. Price = c + t =")} ${money(o.pTransparent)}${T("，企业利润不变（还是 t/2 每客），老练者不再浪费躲避成本，消费者总损失为 0。这是美国交通部 2012 年全价机票规则的逻辑。", ", firm profits unchanged (still t/2 per guest), sophisticates stop wasting effort on avoidance, total consumer harm is 0. This is the logic of the 2012 U.S. all-in airfare rule.")}</div>`);
    } else if (o.shroudEq) {
      lines.push(`<div class="bad">${T("遮蔽是均衡（αā =", "Shrouding is an equilibrium (αā =")} ${fmt(s3.alpha * s3.abar, 1)} > e = ${s3.e}${T("）。天真者每人多付", "). Each naive guest overpays by")} <b>${money(o.naiveLoss)}</b>${T("，老练者每人少付", ", each sophisticate underpays by")} <b>${money(o.sophGain)}</b>${T("——附加费不是企业的利润，是天真者对老练者的补贴。", " — the add-on is not firm profit; it is a subsidy from the naive to the sophisticated.")}</div>`);
      lines.push(`<div>${T("“教育的诅咒”：诚实酒店把顾客教精明后，精明顾客跑去对手那里享受被补贴的房价", "The curse of debiasing: once the honest hotel makes customers savvy, they walk to the rival for the subsidized base price")} ${money(o.pShroud)} ${T("再花", "and spend")} ${money(s3.e)} ${T("躲掉附加费——总共", "dodging the fee — a total of")} ${money(o.sophPay)}${T("，比诚实酒店的", ", less than the honest hotel's")} ${money(o.pHonest)} ${T("便宜。诚实酒店份额只剩", "The honest hotel keeps only")} ${pct(o.share)}${T("。", " of the market.")}</div>`);
      lines.push(`<div class="warn">${T("社会浪费 = 老练者的躲避成本 N(1−α)e =", "Social waste = sophisticates' avoidance effort N(1−α)e =")} <b>${money(o.harm)}</b>${T("。要打破均衡，要么把 α 压到 e/ā =", ". To break the equilibrium, push α below e/ā =")} ${pct(s3.abar > 0 ? s3.e / s3.abar : 1)} ${T("以下（比价工具、AI 购物助手），要么强制总价竞争。", "(comparison tools, AI shopping agents) or force all-in pricing.")}</div>`);
    } else {
      lines.push(`<div class="ok">${T("遮蔽不是均衡（αā =", "Shrouding is not an equilibrium (αā =")} ${fmt(s3.alpha * s3.abar, 1)} ≤ e = ${s3.e}${T("）。天真者太少，附加费收入撑不起足够低的房价；一家诚实酒店公开总价", "). Too few naive guests: add-on revenue can't fund a low enough base price, so an honest hotel posting an all-in price of")} ${money(o.pHonest)} ${T("就能拿到", "wins")} ${pct(o.share)} ${T("的份额、", "of the market and")} ${money(o.profitHonest)} ${T("的利润，多于遮蔽的", "in profit, more than the")} ${money(o.profitShroud)}${T("。双方最终都会公开——市场自己修复了。", " from shrouding. Both end up disclosing — the market fixes itself.")}</div>`);
      lines.push(`<div>${T("这就是芝加哥说对的那一半：当被隐藏的属性上也能竞争时，竞争会磨掉利用偏差的定价。把 α 拉高，看它在哪个点上失效。", "This is the half Chicago got right: when competition on the hidden attribute is possible, it grinds away bias-exploiting prices. Raise α and watch where that stops being true.")}</div>`);
    }
    $("log3").innerHTML = lines.join("");
    paintStats();
  }

  // ============ 统计行 ============
  function paintStats() {
    const s1v = $("st1"); s1v.textContent = isFinite(stats.elasticity) ? fmt(stats.elasticity, 2) : "–"; s1v.className = "v" + (stats.elasticity < -0.05 ? " acc" : "");
    const s2v = $("st2"); s2v.textContent = isFinite(stats.pCall) ? pct(stats.pCall) : "–"; s2v.className = "v" + (isFinite(stats.pCall) ? (stats.pCall > 0.3 ? " neg" : " pos") : "");
    const s3v = $("st3");
    s3v.textContent = stats.shroud === null ? "–" : stats.shroud === "forced" ? T("被规则禁止", "banned by rule") : stats.shroud === "yes" ? T("是：诚实不划算", "yes: honesty loses") : T("否：诚实获胜", "no: honesty wins");
    s3v.className = "v" + (stats.shroud === "yes" ? " neg" : stats.shroud === null ? "" : " pos");
    const s4v = $("st4"); s4v.textContent = isFinite(stats.harm) ? (en ? "$" + fmt(stats.harm, 0) : fmt(stats.harm, 0) + " 元") : "–"; s4v.className = "v" + (stats.harm > 0 ? " neg" : isFinite(stats.harm) ? " pos" : "");
  }

  // ============ 事件 ============
  $("tabs").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    tab = +b.dataset.tab;
    $("tabs").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    for (const k of [1, 2, 3]) $("tab" + k).style.display = k === tab ? "" : "none";
  }));
  $("modes").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    s1.mode = b.dataset.mode;
    $("modes").querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    paint1();
  }));
  $("p-in").addEventListener("input", (e) => { s1.p = +e.target.value; paint1(); });
  $("overlay").addEventListener("click", () => { s1.overlay = !s1.overlay; $("overlay").classList.toggle("active", s1.overlay); paint1(); });
  $("redraw1").addEventListener("click", () => { s1.seed += 1; consumers = drawConsumers(s1.seed); paint1(); });

  const bind2 = (id, key) => $(id).addEventListener("input", (e) => { s2[key] = +e.target.value; paint2(); });
  bind2("K-in", "K"); bind2("L-in", "L"); bind2("H-in", "H"); bind2("sig-in", "sigma"); bind2("m0-in", "m0"); bind2("Hc-in", "Hc");
  $("redraw2").addEventListener("click", () => { s2.seed += 1; paint2(); });

  const bind3 = (id, key) => $(id).addEventListener("input", (e) => { s3[key] = +e.target.value; paint3(); });
  bind3("alpha-in", "alpha"); bind3("abar-in", "abar"); bind3("e-in", "e"); bind3("t-in", "t");
  $("forced").addEventListener("click", () => { s3.forced = !s3.forced; $("forced").classList.toggle("active", s3.forced); paint3(); });

  paint1();
  paint2();
  paint3();
}
