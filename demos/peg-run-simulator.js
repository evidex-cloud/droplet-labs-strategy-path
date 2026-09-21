// 交互演示：挂钩与挤兑模拟器——① 戴蒙德–迪布维格银行（等 vs 跑的收益曲线、临界比例、存款保险 / 暂停兑付 / 全局博弈门槛），
// ② 三类稳定币在需求冲击下的 60 期模拟（法币储备 / 超额抵押 / 算法型的反身性螺旋），③ 你的产品的挤兑阈值（倒闭线、临界比例、耗尽天数）。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "pr-";

  // ---------- 状态 ----------
  const S = {
    tab: "dd",
    // ① D–D
    N: 100, r1: 1.0, R: 1.5, L: 0.8, pi: 0.2, insurance: false, suspension: false, gg: false, sigma: 0.05,
    // ② 稳定币
    design: "fiat", shock: 0.25, liq: 0.92, bankFail: false, cr: 1.6, eff: 0.85, capMult: 2.2, yieldSub: 0.2,
    // ③ 产品
    liquid: 3, claims: 10, illiquid: 7, recovery: 0.4, uplift: 1.3, cap: 0.02, speed: 3, queueRule: false,
  };

  const f2 = (x) => (isFinite(x) ? x.toFixed(2) : "–");
  const pct = (x) => (isFinite(x) ? (x * 100).toFixed(0) + "%" : "–");
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  // ---------- ① 戴蒙德–迪布维格：收益函数 ----------
  // 跑：f ≤ L/r1 时拿 r1；否则银行倒闭，拿到钱的概率 L/(r1 f)，期望 L/f
  // 等：f < L/r1 时 R(1 − f r1/L)/(1 − f)；否则 0
  function ddPayoffs(o) {
    const { r1, R, L, pi } = o;
    const failLine = L / r1;
    const runRaw = (f) => (f <= failLine ? r1 : L / f);
    const waitRaw = (f) => {
      if (f >= failLine) return 0;
      const ff = Math.min(f, 0.995);
      return (R * (1 - (ff * r1) / L)) / (1 - ff);
    };
    let run = runRaw, wait = waitRaw;
    if (o.suspension) {
      // 事先宣布：只付 π 份额，之后关门；等的人拿固定收益
      const W = pi * r1 < L ? (R * (1 - (pi * r1) / L)) / (1 - pi) : 0;
      wait = () => W;
      run = (f) => (f <= pi ? r1 : (r1 * pi) / f);
    }
    if (o.insurance) {
      // 存款保险：等的人至少拿 r1（不管 f 多大）
      const w0 = wait;
      wait = (f) => Math.max(w0(f), r1);
    }
    return { run, wait, failLine };
  }

  // 临界比例 f*：wait(f) = run(f) 的解（数值二分，区间 [π, 1]）
  function criticalF(o) {
    const { run, wait } = ddPayoffs(o);
    const g = (f) => wait(f) - run(f);
    const lo0 = o.pi, hi0 = 0.999;
    if (g(lo0) <= 0) return 0; // 即使只有急用钱的人取，等也不划算：跑占优
    if (g(hi0) >= 0) return Infinity; // 任何 f 下等都不差：跑的均衡不存在
    let lo = lo0, hi = hi0;
    for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (g(m) > 0) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }

  // 全局博弈门槛 L*：边际储户认为 f ~ U[π,1]，等与跑的平均收益相等
  function ggCutoff(o) {
    const D = (L) => {
      const { run, wait } = ddPayoffs({ ...o, L });
      let s = 0; const n = 400;
      for (let i = 0; i < n; i++) { const f = o.pi + (1 - o.pi) * ((i + 0.5) / n); s += wait(f) - run(f); }
      return s / n;
    };
    if (D(0.05) > 0) return 0; // 任何 L 都不跑
    if (D(3) <= 0) return Infinity; // 任何 L 都跑
    let lo = 0.05, hi = 3;
    for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (D(m) > 0) hi = m; else lo = m; }
    return (lo + hi) / 2;
  }
  const Phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2));
  function erf(x) { const s = Math.sign(x), a = Math.abs(x), t = 1 / (1 + 0.3275911 * a); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a); return s * y; }

  // ---------- ② 稳定币 60 期模拟 ----------
  function simulateCoin(o) {
    const Tn = 60, shockAt = 30;
    const price = [], backing = [], token = [], minted = [];
    let supply = 100; // 稳定币流通量（面值 100）
    let p = 1;
    if (o.design === "fiat") {
      // 储备 = 现金/短期国债（liq）+ 银行存款（1 − liq）；银行倒闭时市场按 5 折给未受保部分定价，第 36 期存款保险宣布全额保障
      let cash = o.liq * 100, other = (1 - o.liq) * 100, mark = 1;
      for (let t = 0; t <= Tn; t++) {
        if (o.bankFail && t >= shockAt && t < shockAt + 6) mark = 0.5;
        if (o.bankFail && t >= shockAt + 6) mark = 1;
        const B = supply > 0.01 ? (cash + other * mark) / supply : 1;
        p = B >= 1 ? 1 : Math.max(0, 1 - (1 - B) * 2.5); // 储备率跌破 1 时，市场按“还会更糟”定价（折价被放大）
        let red = 0;
        if (t >= shockAt && t < shockAt + 3) red += (o.shock * 100) / 3; // 需求冲击
        if (p < 1) red += supply * (1 - p) * 0.5; // 折价越大，赎回越多（自我实现）
        red = Math.min(red, supply);
        // 按面值赎回：只用现金；现金付完，其余赎回排队（不甩卖被冻结的存款）
        const paid = Math.min(cash, red); cash -= paid; supply -= paid;
        price.push(p); backing.push(Math.min(2, B)); token.push(1); minted.push(0);
      }
      return { price, backing, token, minted, kind: "fiat" };
    }
    if (o.design === "collat") {
      // 每 1 单位稳定币背后锁 cr 单位抵押物；抵押物价格在第 30 期起 3 期内下跌 shock；抵押率 < 1.25 时清算到 1.5
      let colPrice = 1, colUnits = o.cr * 100, debt = 100, badDebt = 0;
      const liqTh = 1.25;
      for (let t = 0; t <= Tn; t++) {
        if (t >= shockAt && t < shockAt + 3) colPrice *= Math.pow(1 - o.shock, 1 / 3);
        if (t >= shockAt + 3) colPrice = Math.min(1, colPrice * 1.01); // 之后缓慢回升
        let colValue = colUnits * colPrice;
        const ratio = debt > 0 ? colValue / debt : 9;
        if (debt > 0 && ratio < liqTh) {
          // 抵押率越低，跌破清算线的仓位越多：清算比例 q 的仓位，卖出其抵押物（回收率 eff）还债，回收不够的部分成为坏账
          const q = clamp((liqTh - ratio) / (liqTh - 1), 0.05, 1);
          const liqDebt = q * debt, recovered = q * colValue * o.eff;
          badDebt += Math.max(0, liqDebt - recovered);
          supply -= Math.min(liqDebt, recovered); debt -= liqDebt; colUnits -= q * colUnits;
          colValue = colUnits * colPrice;
        }
        const B = supply > 0.01 ? colValue / supply : (debt > 0 ? colValue / debt : 1);
        p = Math.max(0, 1 - badDebt / 100); // 坏账由系统承担，按初始供给稀释到价格上
        price.push(p); backing.push(Math.min(2.5, B)); token.push(colPrice); minted.push(badDebt / 100);
      }
      return { price, backing, token, minted, kind: "collat" };
    }
    // 算法型：储备 = 自家代币市值；赎回即铸币；代币市值随赎回按倍数收缩（反身性）；收益补贴吸引热钱
    let cap = o.capMult * 100, tokSupply = 100, tokPrice = cap / tokSupply;
    const tokP0 = tokPrice;
    let cumMint = 0;
    const hot = 1 + 3 * o.yieldSub; // 热钱倍数：补贴越高，走得越快
    for (let t = 0; t <= Tn; t++) {
      if (t < shockAt) { supply *= 1 + o.yieldSub / 24; cap *= 1 + o.yieldSub / 40; } // 补贴期：供给膨胀，代币市值也在涨（但更慢）
      const B = supply > 0.01 ? cap / supply : 0;
      p = B >= 1 ? 1 : Math.max(0, B);
      let red = 0;
      if (t >= shockAt && t < shockAt + 3) red += (o.shock * supply) / 3;
      if (t >= shockAt) red += supply * (1 - p) * 3 * hot; // 折价 → 赎回（热钱更快）
      if (t >= shockAt) red += supply * o.yieldSub * 0.03 * hot; // 补贴预期消失，热钱持续撤退
      red = Math.min(red, supply);
      const share = supply > 0.01 ? red / supply : 0;
      // 反身性：每赎回 1 美元，铸出并抛售 1 美元的代币（稀释），同时市场对生态的信心按倍数收缩
      const mintUnits = tokPrice > 1e-9 ? red / tokPrice : 0;
      tokSupply += mintUnits; cumMint += red;
      cap = Math.max(0, cap * (1 - 0.8 * hot * share) - red);
      tokPrice = tokSupply > 0 ? cap / tokSupply : 0;
      supply -= red;
      price.push(p); backing.push(Math.min(3, B)); token.push(tokP0 > 0 ? Math.min(1.5, tokPrice / tokP0) : 0); minted.push(Math.min(3, cumMint / 100));
    }
    return { price, backing, token, minted, kind: "algo" };
  }

  // ---------- ③ 产品的挤兑 ----------
  function productRun(o) {
    const D = o.claims, Lq = o.liquid, Oa = o.illiquid;
    const L = D > 0 ? (Lq + Oa * o.recovery) / D : 0; // 倒闭线：能按面值付的比例
    const R = D > 0 ? (Lq + Oa * o.uplift) / D : 0; // 到期时资产/负债
    const fstar = criticalF({ r1: 1, R, L, pi: 0.02, insurance: false, suspension: false });
    // 谣言传播：aware 按 logistic 增长，速度由 speed 控制；排队本身会加速传播（除非规则事先公布）
    let aware = 0.02, cash = Lq, fire = Oa * o.recovery, queue = 0, requested = 0, days = Infinity, cashOutDay = Infinity, fireSelling = false;
    const k = 0.15 * o.speed;
    const u0 = o.queueRule ? 0.25 : 0.4; // 知道谣言的人里想退的比例（规则事先公布，等的人知道钱跑不掉）
    for (let day = 1; day <= 365; day++) {
      const accel = queue > 0 && !o.queueRule ? 2 : 1;
      aware = clamp(aware + k * accel * aware * (1 - aware), 0, 1);
      const urgency = fireSelling ? 1 : u0; // 一旦开始甩卖，等的收益低于面值，所有知情者都跑
      const want = Math.max(0, urgency * aware * D - requested);
      requested += want; queue += want;
      const pay = Math.min(queue, o.cap * D);
      let rest = pay;
      const c = Math.min(cash, rest); cash -= c; rest -= c;
      if (rest > 0) {
        if (o.queueRule) { rest = 0; } // 规则：只用现金付，其余排队等资产到期，不甩卖
        else { fireSelling = true; const f = Math.min(fire, rest); fire -= f; rest -= f; }
      }
      if (cash <= 1e-9 && !isFinite(cashOutDay)) cashOutDay = day;
      queue -= pay - rest;
      if (!o.queueRule && rest > 1e-9) { days = day; break; }
      if (queue <= 1e-9 && aware > 0.99) break;
    }
    return { L, R, fstar, days, cashOutDay, queued: queue, requestedShare: D > 0 ? requested / D : 0 };
  }

  // ---------- 骨架 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🏦 挂钩与挤兑模拟器：两个均衡、一条门槛、一次螺旋", "🏦 Peg & run simulator: two equilibria, one threshold, one spiral")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="${P}tabs">
          <button data-tab="dd" class="on">${T("① 戴蒙德–迪布维格", "① Diamond–Dybvig")}</button>
          <button data-tab="coin">${T("② 稳定币设计", "② Stablecoin designs")}</button>
          <button data-tab="prod">${T("③ 你的产品的挤兑阈值", "③ Your product's run threshold")}</button>
        </div>
      </div>
      <div id="${P}pane"></div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("临界比例 f*（超过它，跑是最优反应）", "Run threshold f* (above it, running is best)")}</div><div class="v acc" id="${P}s-fstar">–</div></div>
        <div class="stat"><div class="k">${T("全局博弈唯一门槛 L*", "Unique cutoff L* (global games)")}</div><div class="v" id="${P}s-cut">–</div></div>
        <div class="stat"><div class="k">${T("第 60 期的挂钩价格", "Peg at period 60")}</div><div class="v" id="${P}s-peg">–</div></div>
        <div class="stat"><div class="k">${T("谣言到倒闭的天数", "Days to failure under a rumor")}</div><div class="v" id="${P}s-days">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "在 ① 里先看两条线在 f*≈0.57 相交——右边是“跑”的最优反应区。打开<strong>存款保险</strong>：跑的线在任何地方都不再高于等的线，坏均衡消失了。再开<strong>全局博弈</strong>：多重均衡塌成一个 L*，把清算价值 L 拖到 L* 以下，挤兑就是唯一结果。然后到 ② 选<strong>算法型</strong>，把收益补贴和需求冲击都拉高：价格、储备率、代币价格一起坠落——这个螺旋不是代码的 bug，它就是代码造出来的均衡。最后在 ③ 填你自己的数字。",
        "In ① watch the two lines cross at f*≈0.57 — to the right, running is the best response. Turn on <strong>deposit insurance</strong>: the run line is no longer above the wait line anywhere, and the bad equilibrium vanishes. Turn on <strong>global games</strong>: the multiplicity collapses to one L*; drag the liquidation value L below it and a run becomes the only outcome. Then in ② pick <strong>algorithmic</strong> and raise both the yield subsidy and the demand shock: price, backing and token price fall together — the spiral is not a bug in the code, it is the equilibrium the code built. Finally, enter your own numbers in ③."
      )}</p>
    </div>`;

  const pane = root.querySelector("#" + P + "pane");
  const $ = (id) => root.querySelector("#" + P + id);
  const slider = (id, label, min, max, step, val, fmt) => `
    <label class="demo-label">${label} <b id="${P}${id}-v">${fmt(val)}</b></label>
    <input class="demo-slider" type="range" min="${min}" max="${max}" step="${step}" value="${val}" id="${P}${id}" />`;
  const toggle = (id, label, on) => `<button class="demo-btn ${on ? "active" : ""}" id="${P}${id}">${label}</button>`;
  const arrFn = (arr) => (x) => arr[clamp(Math.round(x), 0, arr.length - 1)];

  // ---------- ① ----------
  function renderDD() {
    pane.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          ${slider("N", T("储户人数 N =", "Depositors N ="), 20, 1000, 10, S.N, (v) => v)}
          ${slider("r1", T("提前取款每人拿 r₁ =", "Early withdrawal pays r₁ ="), 1, 1.3, 0.01, S.r1, f2)}
          ${slider("R", T("长期资产到期价值 R =", "Long-asset return R ="), 1, 2, 0.01, S.R, f2)}
          ${slider("L", T("提前清算价值 L =", "Liquidation value L ="), 0.3, 1.1, 0.01, S.L, f2)}
          ${slider("pi", T("必须取钱的“急用钱”比例 π =", "Share of impatient depositors π ="), 0.05, 0.5, 0.01, S.pi, pct)}
          <div class="demo-btns" style="margin-top:8px">
            ${toggle("ins", T("存款保险", "Deposit insurance"), S.insurance)}
            ${toggle("sus", T("暂停兑付（事先宣布只付 π）", "Suspension (pay π, then close)"), S.suspension)}
            ${toggle("gg", T("全局博弈模式", "Global-games mode"), S.gg)}
          </div>
          <div id="${P}ggbox" style="${S.gg ? "" : "display:none"};margin-top:8px">
            ${slider("sigma", T("私人信号噪声 σ =", "Private-signal noise σ ="), 0.01, 0.3, 0.01, S.sigma, f2)}
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label" id="${P}ddtitle"></label>
          <div id="${P}ddchart"></div>
          <div class="demo-log" id="${P}ddlog"></div>
        </div>
      </div>`;
    const bind = (id, key, after) => $(id).addEventListener("input", (e) => { S[key] = +e.target.value; $(id + "-v").textContent = after(S[key]); paintDD(); });
    bind("N", "N", (v) => v); bind("r1", "r1", f2); bind("R", "R", f2); bind("L", "L", f2); bind("pi", "pi", pct); bind("sigma", "sigma", f2);
    $("ins").addEventListener("click", () => { S.insurance = !S.insurance; $("ins").classList.toggle("active", S.insurance); paintDD(); });
    $("sus").addEventListener("click", () => { S.suspension = !S.suspension; $("sus").classList.toggle("active", S.suspension); paintDD(); });
    $("gg").addEventListener("click", () => { S.gg = !S.gg; $("gg").classList.toggle("active", S.gg); $("ggbox").style.display = S.gg ? "" : "none"; paintDD(); });
    paintDD();
  }

  function paintDD() {
    const o = S;
    const { run, wait, failLine } = ddPayoffs(o);
    const fstar = criticalF(o);
    const cut = ggCutoff(o);
    const lines = [];
    const nImp = Math.round(o.pi * o.N);
    const goodWait = wait(o.pi);
    lines.push(`<div class="ok">${T("好均衡：只有", "Good equilibrium: only the")} <b>${nImp}</b> ${T("个急用钱的人取，等的人各拿", "impatient withdraw; each waiter gets")} <b>${f2(goodWait)}</b>${T("。", ".")}</div>`);
    if (fstar === 0) lines.push(`<div class="bad">${T("跑是占优策略：即使只有急用钱的人取，等也拿不到 r₁——银行从一开始就资不抵债（R 太低或 L 太低）。", "Running is dominant: even if only the impatient withdraw, waiting pays less than r₁ — the bank is insolvent from the start (R or L too low).")}</div>`);
    else if (!isFinite(fstar)) lines.push(`<div class="ok">${T("跑的均衡不存在：无论多少人取钱，等都不比跑差。", "No run equilibrium: whatever share withdraws, waiting is never worse than running.")}${o.insurance ? T(" 这是存款保险的效果——它改写了等的收益。", " That is deposit insurance at work — it rewrote the payoff to waiting.") : o.suspension ? T(" 这是暂停兑付的效果——承诺让等的人拿到固定收益。", " That is suspension at work — the commitment fixes the waiters' payoff.") : T(" 因为 L ≥ r₁：银行不必贱卖就能付清所有人。", " Because L ≥ r₁: the bank can pay everyone without a fire sale.")}</div>`);
    else {
      lines.push(`<div class="warn">${T("临界比例", "Threshold")} <b>f* = ${pct(fstar)}</b>${T("：相信来取钱的人超过它，跑就是最优反应。", ": if you believe more than this share will withdraw, running is your best response.")}</div>`);
      const bankFailN = Math.round(failLine * o.N);
      lines.push(`<div class="bad">${T("坏均衡：所有人都跑，只有前", "Bad equilibrium: everyone runs; only the first")} <b>${Math.min(o.N, bankFailN)}</b> ${T("人拿到 r₁，其余", "get r₁, the other")} <b>${Math.max(0, o.N - bankFailN)}</b> ${T("人拿 0；人均期望", "get 0; expected payoff")} <b>${f2(run(1))}</b>${T("。", ".")}</div>`);
    }
    if (o.gg) {
      if (!isFinite(cut)) lines.push(`<div class="bad">${T("全局博弈：任何 L 下边际储户都选择跑——门槛不存在（挤兑必然）。", "Global games: the marginal depositor runs at every L — no finite cutoff (a run is certain).")}</div>`);
      else if (cut === 0) lines.push(`<div class="ok">${T("全局博弈：任何 L 下都不跑。", "Global games: no run at any L.")}</div>`);
      else lines.push(`<div class="${o.L < cut ? "bad" : "ok"}">${T("全局博弈：唯一门槛", "Global games: unique cutoff")} <b>L* = ${f2(cut)}</b>${T("。当前 L = ", ". Current L = ")}${f2(o.L)}${o.L < cut ? T("，低于门槛——挤兑是唯一均衡。", " — below the cutoff: the run is the unique equilibrium.") : T("，高于门槛——没有挤兑。", " — above the cutoff: no run.")} ${T("噪声 σ 越小，所有人越在同一点同时行动。", "The smaller the noise σ, the more everyone acts at the same point at once.")}</div>`);
    }
    $("ddlog").innerHTML = lines.join("");
    // 图
    if (!o.gg) {
      $("ddtitle").textContent = T("等（绿）vs 跑（红）的收益，横轴 = 来取钱的比例 f", "Payoff to waiting (green) vs running (red); x = share f withdrawing");
      const res = lineChart({ fns: [{ f: wait, cls: "line4" }, { f: run, cls: "line3" }], lo: o.pi, hi: 0.99, xlabel: "f", forceZero: true, samples: 160, uid: P + "c1",
        markerX: isFinite(fstar) && fstar > 0 ? fstar : null, markerLabel: isFinite(fstar) && fstar > 0 ? "f* = " + pct(fstar) : "" });
      $("ddchart").innerHTML = chartBlock(res, [["var(--green)", T("等的收益", "wait")], ["var(--red)", T("跑的收益", "run")]]);
    } else {
      $("ddtitle").textContent = T("全局博弈：横轴 = 真实清算价值 L，纵轴 = 会跑的储户比例", "Global games: x = true liquidation value L, y = share of depositors who run");
      const share = (L) => (!isFinite(cut) ? 1 : cut === 0 ? 0 : Phi((cut - L) / o.sigma));
      const res = lineChart({ fns: [{ f: share, cls: "line" }], lo: 0.3, hi: 1.2, xlabel: "L", forceZero: true, samples: 180, uid: P + "c2",
        markerX: isFinite(cut) && cut > 0 ? cut : null, markerLabel: isFinite(cut) && cut > 0 ? "L* = " + f2(cut) : "" });
      $("ddchart").innerHTML = chartBlock(res, [["var(--orange)", T("会跑的比例", "share running")]]);
    }
    paintStats();
  }

  // ---------- ② ----------
  function renderCoin() {
    pane.innerHTML = `
      <div class="demo-block">
        <div class="demo-seg" id="${P}design">
          <button data-d="fiat" class="${S.design === "fiat" ? "on" : ""}">${T("法币全额储备（USDC 型）", "Fiat-reserved (USDC-type)")}</button>
          <button data-d="collat" class="${S.design === "collat" ? "on" : ""}">${T("加密超额抵押（DAI 型）", "Over-collateralized (DAI-type)")}</button>
          <button data-d="algo" class="${S.design === "algo" ? "on" : ""}">${T("算法型（Terra 型）", "Algorithmic (Terra-type)")}</button>
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block" id="${P}coinctl"></div>
        <div class="demo-block">
          <label class="demo-label">${T("60 期模拟，第 30 期发生需求冲击", "60 periods; the demand shock hits at period 30")}</label>
          <div id="${P}coinchart"></div>
          <div class="demo-log" id="${P}coinlog"></div>
        </div>
      </div>`;
    root.querySelectorAll("#" + P + "design button").forEach((b) => b.addEventListener("click", () => {
      S.design = b.dataset.d;
      root.querySelectorAll("#" + P + "design button").forEach((x) => x.classList.toggle("on", x === b));
      renderCoinCtl(); paintCoin();
    }));
    renderCoinCtl(); paintCoin();
  }

  function renderCoinCtl() {
    const ctl = $("coinctl");
    let html = slider("shock", T("第 30 期的需求冲击（赎回 / 抵押物跌幅）=", "Demand shock at period 30 (redemptions / collateral drop) ="), 0, 0.7, 0.01, S.shock, pct);
    if (S.design === "fiat") {
      html += slider("liq", T("储备中现金与短期国债的比例（其余存在银行）=", "Share of reserves in cash & T-bills (rest in bank deposits) ="), 0.5, 1, 0.01, S.liq, pct);
      html += `<div class="demo-btns" style="margin-top:8px">${toggle("bank", T("储备银行在第 30 期倒闭（第 36 期存款保险宣布保障）", "Reserve bank fails at period 30 (deposit guarantee at 36)"), S.bankFail)}</div>`;
    } else if (S.design === "collat") {
      html += slider("cr", T("抵押率 =", "Collateral ratio ="), 1.1, 2.5, 0.05, S.cr, (v) => pct(v));
      html += slider("eff", T("清算效率（清算时回收的价值比例）=", "Liquidation efficiency (value recovered in liquidation) ="), 0.4, 1, 0.01, S.eff, pct);
    } else {
      html += slider("capMult", T("自家代币市值 / 稳定币供给（“抵押率”）=", "Own-token market cap / stablecoin supply (“collateral ratio”) ="), 1, 4, 0.1, S.capMult, (v) => pct(v));
      html += slider("yieldSub", T("收益补贴（年化，吸引热钱）=", "Yield subsidy (annual, attracts hot money) ="), 0, 0.3, 0.01, S.yieldSub, pct);
    }
    ctl.innerHTML = html;
    const bind = (id, key, fmt) => { const el = $(id); if (el) el.addEventListener("input", (e) => { S[key] = +e.target.value; $(id + "-v").textContent = fmt(S[key]); paintCoin(); }); };
    bind("shock", "shock", pct); bind("liq", "liq", pct); bind("cr", "cr", pct); bind("eff", "eff", pct); bind("capMult", "capMult", pct); bind("yieldSub", "yieldSub", pct);
    const bk = $("bank"); if (bk) bk.addEventListener("click", () => { S.bankFail = !S.bankFail; bk.classList.toggle("active", S.bankFail); paintCoin(); });
  }

  function paintCoin() {
    const sim = simulateCoin(S);
    const fns = [{ f: arrFn(sim.price), cls: "line" }, { f: arrFn(sim.backing), cls: "line2" }];
    const legend = [["var(--orange)", T("挂钩价格", "peg price")], ["var(--blue)", T("储备率（储备 / 供给）", "backing ratio")]];
    if (sim.kind === "algo") {
      fns.push({ f: arrFn(sim.token), cls: "line3" }, { f: arrFn(sim.minted), cls: "line4" });
      legend.push(["var(--red)", T("代币价格（初值 = 1）", "token price (start = 1)")], ["var(--green)", T("累计铸币 / 初始供给", "cumulative minting / initial supply")]);
    } else if (sim.kind === "collat") {
      fns.push({ f: arrFn(sim.token), cls: "line3" });
      legend.push(["var(--red)", T("抵押物价格（初值 = 1）", "collateral price (start = 1)")]);
    }
    const res = lineChart({ fns, lo: 0, hi: 60, xlabel: T("期", "period"), forceZero: true, samples: 60, uid: P + "c3", markerX: 30, markerLabel: T("冲击", "shock") });
    $("coinchart").innerHTML = chartBlock(res, legend);
    const p60 = sim.price[60], minP = Math.min(...sim.price);
    const lines = [];
    lines.push(`<div class="${p60 > 0.98 ? "ok" : p60 > 0.7 ? "warn" : "bad"}">${T("第 60 期价格", "Price at period 60")} <b>${f2(p60)}</b>${T("；最低点", "; low point")} <b>${f2(minP)}</b>${T("。", ".")}</div>`);
    if (sim.kind === "fiat") {
      lines.push(`<div>${S.bankFail
        ? T("储备银行倒闭：未受保部分被市场按 5 折定价，储备率跌破 1，折价引来更多赎回——按面值赎回又在消耗现金。第 36 期存款保险宣布全额保障，储备率回到 1，挂钩恢复。这就是 2023 年 3 月 USDC 的形状：跑的是储备的银行，不是稳定币自己。", "Reserve bank fails: the market prices the uninsured portion at 50 cents, backing dips below 1, the discount draws more redemptions — and redeeming at par burns cash. At period 36 the deposit guarantee is announced, backing returns to 1 and the peg recovers. That is the shape of USDC in March 2023: the run was on the reserve's bank, not the coin.")
        : T("储备真的流动、真的在：无论冲击多大，赎回只是把储备与供给同比例缩小，储备率不变，价格钉在 1。挤兑不了——因为 L = 1。", "Reserves truly liquid and truly there: however large the shock, redemptions shrink reserves and supply in proportion, backing is unchanged and the price stays at 1. Run-proof — because L = 1.")}</div>`);
    } else if (sim.kind === "collat") {
      const ok = S.cr * (1 - S.shock) * S.eff >= 1;
      lines.push(`<div class="${ok ? "ok" : "bad"}">${T("抵押率 × (1 − 跌幅) × 清算效率 = ", "Collateral ratio × (1 − drop) × efficiency = ")}<b>${f2(S.cr * (1 - S.shock) * S.eff)}</b>${ok ? T("≥ 1：清算拍卖回收的价值足以覆盖债务，挂钩守住。", " ≥ 1: liquidation recovers enough to cover the debt; the peg holds.") : T("< 1：清算拍卖（阶段 18.3 的“资产贱卖”）回收不够，出现坏账——2020 年 3 月 12 日 DAI 的处境。", " < 1: liquidations (the fire sale of Stage 18.3) recover too little and bad debt appears — DAI's position on 12 March 2020.")}</div>`);
    } else {
      const spiral = p60 < 0.5;
      lines.push(`<div class="${spiral ? "bad" : "warn"}">${spiral
        ? T("反身性螺旋：赎回 → 铸币 → 代币供给暴增 → 代币价格下跌 → 储备（自家代币市值）缩水 → 更多赎回。储备是同一系统的股权，L 是 f 的减函数——挤兑均衡从第一天就在那里。", "The reflexive spiral: redemptions → minting → token supply explodes → token price falls → the reserve (own-token market cap) shrinks → more redemptions. The reserve is the system's own equity, so L falls as f rises — the run equilibrium was there from day one.")
        : T("冲击不够大、补贴不够高时挂钩还能撑住——但注意储备率已经下降；再加一点冲击试试。", "With a small shock and a modest subsidy the peg survives — but note that backing has already fallen; add a little more shock.")}</div>`);
      lines.push(`<div>${T("收益补贴 = ", "Yield subsidy = ")}<b>${pct(S.yieldSub)}</b>${T("：补贴期间稳定币供给膨胀（热钱涌入），冲击一来热钱最先撤——它抬高了 r₁，也放大了赎回。", ": during the subsidy the supply balloons (hot money flows in); when the shock hits, hot money leaves first — it raised r₁ and amplified the redemptions.")}</div>`);
    }
    $("coinlog").innerHTML = lines.join("");
    paintStats();
  }

  // ---------- ③ ----------
  function renderProd() {
    const num = (id, label, val, step) => `<label class="demo-label">${label}</label><input class="pm-in" type="number" step="${step}" min="0" value="${val}" id="${P}${id}" style="width:110px" />`;
    pane.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          ${num("liquid", T("流动储备（现金等，百万）", "Liquid reserves (cash etc., millions)"), S.liquid, 0.1)}
          ${num("claims", T("可随时按面值兑付的负债（预付余额 / 托管资金 / 积分，百万）", "Demandable claims at par (prepaid balances / escrow / points, millions)"), S.claims, 0.1)}
          ${num("illiquid", T("已投入的非流动资产（账面，百万）", "Illiquid assets (book value, millions)"), S.illiquid, 0.1)}
          ${slider("recovery", T("非流动资产的紧急变现比例 =", "Fire-sale recovery on illiquid assets ="), 0, 1, 0.05, S.recovery, pct)}
          ${slider("uplift", T("非流动资产到期 / 持续经营价值（账面倍数）=", "Illiquid assets' going-concern value (× book) ="), 0.8, 2, 0.05, S.uplift, (v) => v.toFixed(2) + "×")}
          ${slider("cap", T("每日可处理的提现（占负债比例）=", "Daily withdrawal capacity (share of claims) ="), 0.005, 0.2, 0.005, S.cap, (v) => (v * 100).toFixed(1) + "%")}
          ${slider("speed", T("谣言传播速度（社交媒体 1 = 慢，10 = 秒级）=", "Rumor speed (social media: 1 = slow, 10 = instant) ="), 1, 10, 1, S.speed, (v) => v)}
          <div class="demo-btns" style="margin-top:8px">${toggle("queue", T("事先公布排队 / 暂停规则", "Pre-announced queue / suspension rule"), S.queueRule)}</div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("你的银行", "Your bank")}</label>
          <div id="${P}prodbars"></div>
          <div class="demo-log" id="${P}prodlog"></div>
        </div>
      </div>`;
    ["liquid", "claims", "illiquid"].forEach((k) => $(k).addEventListener("change", (e) => { const v = parseFloat(e.target.value); if (isFinite(v) && v >= 0) S[k] = v; else e.target.value = S[k]; paintProd(); }));
    const bind = (id, key, fmt) => $(id).addEventListener("input", (e) => { S[key] = +e.target.value; $(id + "-v").textContent = fmt(S[key]); paintProd(); });
    bind("recovery", "recovery", pct); bind("uplift", "uplift", (v) => v.toFixed(2) + "×"); bind("cap", "cap", (v) => (v * 100).toFixed(1) + "%"); bind("speed", "speed", (v) => v);
    $("queue").addEventListener("click", () => { S.queueRule = !S.queueRule; $("queue").classList.toggle("active", S.queueRule); paintProd(); });
    paintProd();
  }

  function paintProd() {
    const r = productRun(S);
    const bar = (lab, v, txt, cls) => `<div class="bar2"><span class="lab">${lab}</span><span class="track"><span class="fill ${cls || ""}" style="width:${clamp(v, 0, 1) * 100}%"></span></span><span class="val">${txt}</span></div>`;
    $("prodbars").innerHTML =
      bar(T("倒闭线 L（能按面值付清的比例）", "Failure line L (share payable at par)"), r.L, pct(Math.min(r.L, 1))) +
      bar(T("临界比例 f*（跑成为最优反应）", "Critical share f* (running becomes best)"), isFinite(r.fstar) ? r.fstar : 1, isFinite(r.fstar) ? pct(r.fstar) : T("无挤兑均衡", "none")) +
      bar(T("到期资产 / 负债 R", "Assets at maturity / claims R"), r.R / 2, f2(r.R)) +
      bar(T("谣言下最终要求提现的比例", "Share eventually demanding withdrawal"), r.requestedShare, pct(r.requestedShare));
    const lines = [];
    if (r.L >= 1) lines.push(`<div class="ok">${T("L ≥ 1：你不是银行，是仓库——任何比例的提现都付得出。", "L ≥ 1: you are a warehouse, not a bank — any share of withdrawals can be paid.")}</div>`);
    else lines.push(`<div class="warn">${T("你是一家戴蒙德–迪布维格银行：", "You are a Diamond–Dybvig bank: ")}<b>${pct(r.L)}</b>${T(" 的用户同时提现你就付不出；而只要用户相信超过 ", " of users withdrawing at once breaks you; and once users believe more than ")}<b>${isFinite(r.fstar) ? pct(r.fstar) : "–"}</b>${T(" 的人会提，提现就是他们的最优反应。", " will withdraw, withdrawing is their best response.")}</div>`);
    if (r.R < 1) lines.push(`<div class="bad">${T("R < 1：即使没人跑，到期资产也不够——这不是流动性问题，是偿付能力问题。", "R < 1: even with no run, assets at maturity fall short — a solvency problem, not a liquidity problem.")}</div>`);
    if (isFinite(r.days)) lines.push(`<div class="bad">${T("谣言开始后约", "About")} <b>${r.days}</b> ${T("天倒闭（现金在第", "days after the rumor starts you fail (cash runs out on day")} ${isFinite(r.cashOutDay) ? r.cashOutDay : "–"} ${T("天耗尽，之后开始甩卖——甩卖一开始，等的收益低于面值，所有知情者都跑）。", "; then fire sales begin — and once they do, waiting pays less than par and everyone who has heard runs).")}</div>`);
    else lines.push(`<div class="ok">${S.queueRule
      ? T("规则事先公布：只用现金按日额付款、其余排队等资产到期、不甩卖——等的人知道钱跑不掉，要求提现的比例下降，", "Rule pre-announced: pay from cash at the daily cap, queue the rest until assets mature, no fire sales — those who wait know their money is safe, the share demanding withdrawal falls,")
      : T("在这组参数下谣言自己消退了——", "With these parameters the rumor burns out — ")}${T("没有倒闭。", "no failure.")}${r.queued > 0.01 ? T(" 仍在排队的负债：", " Still queued: ") + r.queued.toFixed(1) + T(" 百万。", " million.") : ""}</div>`);
    lines.push(`<div>${T("传播速度", "Rumor speed")} ${S.speed}/10${T("：速度只改变“几天”，不改变“会不会”——会不会取决于 L、R 与规则。", ": speed changes how many days, not whether — whether depends on L, R and the rules.")}</div>`);
    $("prodlog").innerHTML = lines.join("");
    paintStats();
  }

  // ---------- 统计行（跨标签，始终按当前状态算） ----------
  function paintStats() {
    const fstar = criticalF(S), cut = ggCutoff(S);
    const sim = simulateCoin(S), r = productRun(S);
    const set = (id, v, cls) => { const el = $(id); el.textContent = v; el.className = "v" + (cls ? " " + cls : ""); };
    set("s-fstar", fstar === 0 ? T("0（跑占优）", "0 (run dominant)") : isFinite(fstar) ? pct(fstar) : T("无（跑的均衡消失）", "none (no run eq.)"), fstar === 0 ? "neg" : isFinite(fstar) ? "acc" : "pos");
    set("s-cut", cut === 0 ? T("无挤兑", "never") : isFinite(cut) ? f2(cut) + (S.L < cut ? T("（当前 L 低于门槛）", " (L below)") : T("（当前 L 高于门槛）", " (L above)")) : T("总是挤兑", "always"), isFinite(cut) && cut > 0 ? (S.L < cut ? "neg" : "pos") : cut === 0 ? "pos" : "neg");
    const p60 = sim.price[60];
    set("s-peg", f2(p60), p60 > 0.98 ? "pos" : p60 > 0.7 ? "" : "neg");
    set("s-days", isFinite(r.days) ? r.days + T(" 天", " days") : T("不倒闭", "survives"), isFinite(r.days) ? "neg" : "pos");
  }

  // ---------- 标签切换 ----------
  root.querySelectorAll("#" + P + "tabs button").forEach((b) => b.addEventListener("click", () => {
    S.tab = b.dataset.tab;
    root.querySelectorAll("#" + P + "tabs button").forEach((x) => x.classList.toggle("on", x === b));
    render();
  }));
  function render() { if (S.tab === "dd") renderDD(); else if (S.tab === "coin") renderCoin(); else renderProd(); }
  render();
}
