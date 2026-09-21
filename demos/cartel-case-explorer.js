// 交互演示：卡特尔案例探索器——OPEC / 航空 / 矿池三个预设装进同一台引擎：
// n 个成员、成本与耐心的异质性、监控质量、需求波动、互动频率、进入威胁、可执行性、一个先减产的“领导者”。
// 算出（按异质性调整的）δ*，用触发策略 + 领导者吸收 + 格林–波特式误判模拟 60 期，画价格指数与领导者份额，
// 并给出三个案例各自的“加餐”：页岩进入（OPEC）、多市场接触（航空）、自私挖矿计算器（矿池）。
import { lineChart, chartBlock } from "./_chart.js";

// ---------- 纯计算引擎（可被 node 直接调用，不依赖 DOM） ----------
const A0 = 100; // 需求截距：P = A − Q
const C0 = 10;  // 最低成本
const SPARE = 1.0; // 闲置产能：作弊者最多把产量提高到配额的 (1 + SPARE) 倍

// 成员成本：领导者（i=0）成本最低，其余按 spread 均匀拉开
export function memberCosts(n, spread) {
  const cs = [];
  for (let i = 0; i < n; i++) cs.push(C0 + (n > 1 ? spread * (i / (n - 1)) : 0));
  return cs;
}
// 成员的年贴现因子：成本越高、越缺现金、视野越短
export function memberDeltas(costs, spread) {
  return costs.map((c) => Math.max(0.15, 0.92 - (spread > 0 ? 0.9 * (c - C0) / 30 : 0)));
}

// 卡特尔配额：按各自古诺产量分（低成本者配额大——现实卡特尔的常见分法），领导者再乘 2.5（若开启）；
// 总产量 = 按配额加权平均成本的垄断产量
export function cartelPlan(costs, leader) {
  const cq = cournot(costs).q;
  const w = costs.map((_, i) => Math.max(0.5, cq[i]) * (leader && i === 0 ? 2.5 : 1));
  const W = w.reduce((a, b) => a + b, 0);
  const cbar = costs.reduce((s, c, i) => s + c * w[i], 0) / W;
  const Qm = (A0 - cbar) / 2, Pm = A0 - Qm;
  const q = w.map((x) => Qm * x / W);
  return { Qm, Pm, q, cbar };
}

// 异质成本的古诺均衡（截断负产量）
export function cournot(costs, extra) {
  const n = costs.length;
  const active = costs.map(() => true);
  let q = [];
  for (let it = 0; it < 10; it++) {
    const m = active.filter(Boolean).length;
    const S = costs.reduce((s, c, i) => s + (active[i] ? c : 0), 0);
    q = costs.map((c, i) => (active[i] ? (A0 - (extra || 0) - (m + 1) * c + S) / (m + 1) : 0));
    let changed = false;
    q.forEach((x, i) => { if (x < 0) { active[i] = false; changed = true; } });
    if (!changed) break;
  }
  const Q = q.reduce((a, b) => a + b, 0);
  const P = A0 - (extra || 0) - Q;
  return { q, Q, P, pi: q.map((x, i) => (P - costs[i]) * x) };
}

// 单个市场里每个成员的 (守约利润, 作弊利润, 惩罚利润)
function memberTriples(costs, leader, enforce) {
  const plan = cartelPlan(costs, leader);
  const cn = cournot(costs);
  return costs.map((c, i) => {
    const piC = (plan.Pm - c) * plan.q[i];
    const others = plan.Qm - plan.q[i];
    const qDev = Math.min(plan.q[i] * (1 + SPARE), Math.max(plan.q[i], (A0 - c - others) / 2));
    let piDev = (A0 - others - qDev - c) * qDev;
    piDev = piDev - enforce * Math.max(0, piDev - piC); // 可执行合同追回一部分作弊收益
    return { piC, piDev, piN: cn.pi[i] };
  });
}

// δ*：每个成员一条约束；多市场接触 k 把成本排名轮换后的 k 条约束打包；监控延迟 L 期开 L 次方根
export function stability(o) {
  const { n, spread, leader, enforce, monitoring, k, freq } = o;
  const costs = memberCosts(n, spread);
  // 监控延迟按“月”计（差监控 ≈ 12 个月才察觉），再换算成本案例的“期”数：互动越频繁，同样的延迟等于更多期
  const lagMonths = 0.25 + 11.75 * (1 - monitoring);
  const L = Math.max(1, lagMonths * freq / 12);
  const gain = costs.map(() => 0), loss = costs.map(() => 0);
  const single = memberTriples(costs, leader, enforce);
  for (let r = 0; r < Math.max(1, k); r++) {
    // 第 r 条航线：成本排名轮换 r 位（领导者始终是 0 号，只轮换其余成员）
    const rot = costs.map((_, i) => (i === 0 ? 0 : 1 + ((i - 1 + r) % (n - 1))));
    const cr = rot.map((j) => costs[j]);
    const tr = memberTriples(cr, leader, enforce);
    for (let i = 0; i < n; i++) { gain[i] += Math.max(0, tr[i].piDev - tr[i].piC); loss[i] += tr[i].piC - tr[i].piN; }
  }
  const dstar = costs.map((_, i) => {
    if (gain[i] <= 0) return 0;
    if (loss[i] <= 0) return Infinity;
    return Math.pow(gain[i] / (gain[i] + loss[i]), 1 / L);
  });
  const deltasY = memberDeltas(costs, spread);
  const deltas = deltasY.map((d) => Math.pow(d, 1 / freq));
  let bind = 0, worst = -Infinity;
  dstar.forEach((d, i) => { const slack = d - deltas[i]; if (slack > worst) { worst = slack; bind = i; } });
  const holds = dstar.every((d, i) => d <= deltas[i]);
  return { costs, L, dstar, deltas, deltasY, bind, holds, single, plan: cartelPlan(costs, leader), cn: cournot(costs) };
}

// 确定性伪随机（让同一组参数得到同一条曲线）
function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
function gauss(r) { const u = 1 - r(), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

// 60 期模拟
export function simulate(o) {
  const st = stability(o);
  const { costs, plan, dstar, deltas } = st;
  const n = costs.length;
  const T = o.periods || 60, PUN = 4, MAXCUT = 0.65;
  const r = rng(o.seed || 7);
  const fringeC = o.fringeCost, fringeE = o.entry;
  let state = "coop", punLeft = 0, prevP = plan.Pm;
  let leadCost = 0, punPeriods = 0, cheatPeriods = 0, falseAlarms = 0, fringeVol = 0;
  const profit = costs.map(() => 0); // 每个成员的累计实际利润
  const price = [], share = [], fringeQ = [];
  // 作弊倾向：δ 缺口越大，作弊越频繁（每期概率 0.05–0.5）
  const cheatProb = costs.map((_, i) => (i !== 0 && dstar[i] > deltas[i]) ? Math.min(0.5, 0.05 + 3 * (Math.min(dstar[i], 1.2) - deltas[i])) : 0);
  for (let t = 0; t < T; t++) {
    const eps = gauss(r) * o.volatility;
    const qf = fringeE * Math.max(0, prevP - fringeC);
    fringeVol += qf;
    let q, P, cheated = false, alarm = false;
    if (state === "punish") {
      const cn = cournot(costs, qf);
      q = cn.q; P = cn.P + eps;
      punLeft--; punPeriods++;
      if (punLeft <= 0) state = "coop";
    } else {
      q = plan.q.slice();
      for (let i = 1; i < n; i++) {
        if (cheatProb[i] > 0 && r() < cheatProb[i]) {
          const others = plan.Qm - plan.q[i];
          q[i] = Math.min(plan.q[i] * (1 + SPARE), Math.max(plan.q[i], (A0 - costs[i] - others) / 2));
          cheated = true;
        }
      }
      if (cheated) cheatPeriods++;
      const X = q.slice(1).reduce((a, b) => a + b, 0) + qf;
      let floorHit = false;
      if (o.leader) {
        const want = A0 - plan.Pm - X; // 维持目标价所需的领导者产量
        const floor = plan.q[0] * (1 - MAXCUT);
        if (want < floor) { q[0] = floor; floorHit = true; } else q[0] = Math.min(plan.q[0], want);
      }
      const Q = q.reduce((a, b) => a + b, 0) + qf;
      P = A0 + eps - Q;
      leadCost += Math.max(0, plan.q[0] - q[0]) * Math.max(0, P - costs[0]);
      // 触发：领导者吸收耗尽；或被察觉的作弊 + 大幅让份额；或（格林–波特）观察价跌破触发线
      const detected = cheated && r() < o.monitoring;
      const gpTrigger = P < plan.Pm - 20;
      if (floorHit || (detected && plan.q[0] - q[0] > 0.25 * plan.q[0]) || (!o.leader && detected) || gpTrigger) {
        state = "punish"; punLeft = PUN;
        if (gpTrigger && !cheated && !floorHit) { falseAlarms++; alarm = true; }
      }
    }
    const Qtot = q.reduce((a, b) => a + b, 0) + qf;
    q.forEach((x, i) => { profit[i] += (P - costs[i]) * x; });
    price.push(P / plan.Pm * 100);
    share.push(Qtot > 0 ? q[0] / Qtot * 100 : 0);
    fringeQ.push(qf);
    prevP = P;
    void alarm;
  }
  const avgIdx = price.reduce((a, b) => a + b, 0) / T;
  const cnIdx = st.cn.P / plan.Pm * 100;
  const ideal = st.single.map((s) => s.piC * T); // 全程守约的基准
  const shortfall = profit.map((p, i) => ideal[i] - p);
  return { st, price, share, fringeQ, avgIdx, cnIdx, punShare: punPeriods / T, cheatPeriods, falseAlarms, leadCost, fringeAvg: fringeVol / T, T, profit, ideal, shortfall };
}

// 自私挖矿（Eyal & Sirer 2014）：池份额 α、网络连接优势 γ → 相对收益；阈值 α > (1−γ)/(3−2γ)
export function selfishMining(a, g) {
  const num = a * (1 - a) * (1 - a) * (4 * a + g * (1 - 2 * a)) - a * a * a;
  const den = 1 - a * (1 + (2 - a) * a);
  const rev = den > 0 ? num / den : 1;
  const threshold = (1 - g) / (3 - 2 * g);
  return { rev, threshold, profitable: rev > a };
}

// ---------- 演示 ----------
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "ccx-";

  const cases = {
    opec: {
      name: "OPEC", n: 13, spread: 25, monitoring: 0.35, volatility: 12, freq: 4, entry: 0.2, enforce: 0, leader: true, k: 1, shale: false, fringe: 70, alpha: 0.3, gamma: 0.5,
      note: T("13 个主权成员，成本从沙特的极低到委内瑞拉的极高；产量靠油轮跟踪估算；每季度开会；没有法院。", "13 sovereign members, costs from Saudi-low to Venezuela-high; output estimated by tanker tracking; quarterly meetings; no court."),
    },
    air: {
      name: T("航空", "Airlines"), n: 4, spread: 8, monitoring: 0.95, volatility: 14, freq: 12, entry: 0.3, enforce: 0.3, leader: true, k: 6, shale: false, fringe: 45, alpha: 0.3, gamma: 0.5,
      note: T("三四家网络航司，票价在 GDS 里全透明，每天互相看价；需求随经济剧烈波动；联盟与反垄断豁免提供了部分“可执行”的协调。", "Three or four network carriers, fares fully visible in the GDS, daily interaction; demand swings with the economy; alliances with antitrust immunity supply partial enforceability."),
    },
    mine: {
      name: T("矿池", "Mining pools"), n: 5, spread: 5, monitoring: 1, volatility: 20, freq: 52, entry: 1.2, enforce: 0, leader: true, k: 1, shale: false, fringe: 40, alpha: 0.34, gamma: 0.5,
      note: T("四五个大矿池，“配额”是算力份额；链上监控完美，但身份是弱的（女巫）；算力可以随时指向别处；没有惩罚一个“人”的办法。", "Four or five big pools whose “quota” is hash share; on-chain monitoring is perfect but identity is weak (Sybil); hash can be repointed at any time; no way to punish a person."),
    },
  };
  let cur = "opec";
  const S = { ...cases.opec };

  const fmt1 = (x) => (isFinite(x) ? x.toFixed(2) : "> 1");
  const pct = (x) => Math.round(x * 100) + "%";

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🛢️ 卡特尔案例探索器：同一台引擎，三段历史", "🛢️ Cartel case explorer: one engine, three histories")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("加载案例预设", "Load a case preset")}</label>
        <div class="demo-btns" id="${P}cases">
          ${Object.entries(cases).map(([k, c]) => `<button class="demo-btn ${k === cur ? "active" : ""}" data-case="${k}">${c.name}</button>`).join("")}
        </div>
        <div class="demo-meta" id="${P}note"></div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("成员数 n =", "Members n =")} <b id="${P}n-v"></b></label>
          <input class="demo-slider" type="range" min="2" max="24" step="1" id="${P}n" />
          <label class="demo-label">${T("成本与视野的异质性（成本差距）=", "Cost & horizon heterogeneity (cost gap) =")} <b id="${P}spread-v"></b></label>
          <input class="demo-slider" type="range" min="0" max="30" step="1" id="${P}spread" />
          <label class="demo-label">${T("监控质量（察觉作弊的概率；差 → 发现晚 L 期）=", "Monitoring quality (probability of catching a cheat; poor → detection lag L) =")} <b id="${P}mon-v"></b></label>
          <input class="demo-slider" type="range" min="0" max="1" step="0.05" id="${P}mon" />
          <label class="demo-label">${T("需求波动 σ =", "Demand volatility σ =")} <b id="${P}vol-v"></b></label>
          <input class="demo-slider" type="range" min="0" max="25" step="1" id="${P}vol" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("互动频率（每年几期 → δ 更接近 1）=", "Interaction frequency (periods per year → δ closer to 1) =")} <b id="${P}freq-v"></b></label>
          <input class="demo-slider" type="range" min="1" max="52" step="1" id="${P}freq" />
          <label class="demo-label">${T("进入威胁（边缘供给弹性）=", "Entry threat (fringe supply elasticity) =")} <b id="${P}entry-v"></b></label>
          <input class="demo-slider" type="range" min="0" max="1.5" step="0.05" id="${P}entry" />
          <label class="demo-label">${T("可执行性（追回作弊收益的比例；主权国家/矿工 = 0）=", "Enforceability (share of cheating gain clawed back; sovereigns/miners = 0) =")} <b id="${P}enf-v"></b></label>
          <input class="demo-slider" type="range" min="0" max="1" step="0.05" id="${P}enf" />
          <div class="demo-row" style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap;align-items:center">
            <span class="demo-label">${T("领导者（一个低成本大成员先减产）", "Leader (one large low-cost member cuts first)")}</span>
            <div class="demo-seg" id="${P}leader"><button data-v="1">${T("开", "On")}</button><button data-v="0">${T("关", "Off")}</button></div>
          </div>
          <div id="${P}extra"></div>
        </div>
      </div>
      <div class="demo-block">
        <div class="stat-row" id="${P}stats"></div>
        <div id="${P}chart"></div>
        <div class="demo-log" id="${P}log"></div>
      </div>
      <div class="demo-block" id="${P}mining" style="display:none">
        <label class="demo-label">${T("自私挖矿计算器（Eyal–Sirer 2014）：池份额 α =", "Selfish-mining calculator (Eyal–Sirer 2014): pool share α =")} <b id="${P}alpha-v"></b>${T("，连接优势 γ =", ", connectivity γ =")} <b id="${P}gamma-v"></b></label>
        <input class="demo-slider" type="range" min="0.05" max="0.5" step="0.01" id="${P}alpha" />
        <input class="demo-slider" type="range" min="0" max="1" step="0.05" id="${P}gamma" />
        <div id="${P}sm-chart"></div>
        <div class="demo-log" id="${P}sm-log"></div>
      </div>
      <p class="demo-tip">${T(
        "先加载 <strong>OPEC</strong>，打开“页岩进入”：看惩罚期里价格砸到多低、领导者的“领导成本”怎么比作弊者的损失涨得更快——这就是 2014–16 年沙特的账。再加载 <strong>航空</strong>，把“多市场接触”从 1 拉到 8：δ* 往下走，协调变<em>容易</em>了（伯恩海姆–温斯顿）。最后加载 <strong>矿池</strong>，把池份额推过三分之一：这里的“卡特尔”根本不是价格问题，而是谁能靠扣住区块多分一杯羹。",
        "Load <strong>OPEC</strong> and switch on “shale entry”: watch how far price falls in the punishment phase and how the leader's “cost of leadership” climbs faster than the cheaters' losses — that is Saudi Arabia's 2014–16 bill. Then load <strong>Airlines</strong> and drag “multi-market contact” from 1 to 8: δ* falls and coordination gets <em>easier</em> (Bernheim–Whinston). Finally load <strong>Mining pools</strong> and push the pool share past one third: the “cartel” there is not about price at all, but about who can earn extra by withholding blocks."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + P + id);
  const bind = (id, key, fmt) => {
    const el = $(id);
    el.value = S[key];
    $(id + "-v").textContent = fmt ? fmt(S[key]) : S[key];
    el.addEventListener("input", () => { S[key] = +el.value; $(id + "-v").textContent = fmt ? fmt(S[key]) : S[key]; paint(); });
  };

  function paintControls() {
    for (const [id, key, f] of [["n", "n"], ["spread", "spread"], ["mon", "monitoring", (x) => x.toFixed(2)], ["vol", "volatility"], ["freq", "freq"], ["entry", "entry", (x) => x.toFixed(2)], ["enf", "enforce", (x) => x.toFixed(2)]]) {
      const el = $(id); el.value = S[key]; $(id + "-v").textContent = f ? f(S[key]) : S[key];
    }
    $("leader").querySelectorAll("button").forEach((b) => b.classList.toggle("on", (+b.dataset.v === 1) === S.leader));
    $("note").textContent = cases[cur].note;
    const ex = $("extra");
    if (cur === "opec") {
      ex.innerHTML = `<div class="demo-row" style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap;align-items:center"><span class="demo-label">${T("页岩进入（成本 35 的边缘供给，弹性 ×4）", "Shale entry (fringe at cost 35, elasticity ×4)")}</span><div class="demo-seg" id="${P}shale"><button data-v="1" class="${S.shale ? "on" : ""}">${T("开", "On")}</button><button data-v="0" class="${S.shale ? "" : "on"}">${T("关", "Off")}</button></div></div>`;
      $("shale").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { S.shale = b.dataset.v === "1"; paintControls(); paint(); }));
    } else if (cur === "air") {
      ex.innerHTML = `<label class="demo-label" style="margin-top:10px">${T("多市场接触：同时相遇的航线数 k =", "Multi-market contact: routes met on simultaneously k =")} <b id="${P}k-v">${S.k}</b></label><input class="demo-slider" type="range" min="1" max="10" step="1" id="${P}k" value="${S.k}" />`;
      $("k").addEventListener("input", (e) => { S.k = +e.target.value; $("k-v").textContent = S.k; paint(); });
    } else {
      ex.innerHTML = `<div class="demo-meta" style="margin-top:10px">${T("矿池案例：把“价格指数”读成“手续费/出块奖励指数”，把“份额”读成算力份额。真正的问题在下面的自私挖矿计算器。", "Mining case: read “price index” as a fee/block-reward index and “share” as hash share. The real action is in the selfish-mining calculator below.")}</div>`;
    }
    $("mining").style.display = cur === "mine" ? "" : "none";
    $("alpha").value = S.alpha; $("gamma").value = S.gamma;
    $("alpha-v").textContent = S.alpha.toFixed(2); $("gamma-v").textContent = S.gamma.toFixed(2);
  }

  function paint() {
    const fringeCost = cur === "opec" && S.shale ? 35 : S.fringe;
    const entry = cur === "opec" && S.shale ? S.entry * 4 : S.entry;
    const sim = simulate({ n: S.n, spread: S.spread, monitoring: S.monitoring, volatility: S.volatility, freq: S.freq, entry, enforce: S.enforce, leader: S.leader, k: cur === "air" ? S.k : 1, fringeCost, seed: 11 + S.n });
    const st = sim.st;
    const dstar = st.dstar[st.bind];
    const cost = (x) => (isFinite(x) ? Math.round(x).toLocaleString() : "–");
    const stats = [
      [T("δ*（最紧的成员）", "δ* (binding member)"), fmt1(dstar), st.holds ? "pos" : "neg"],
      [T("惩罚期占比", "Periods in punishment"), pct(sim.punShare), sim.punShare > 0.3 ? "neg" : ""],
      [T("平均价格指数（卡特尔=100）", "Avg price index (cartel = 100)"), sim.avgIdx.toFixed(0), "acc"],
      cur === "mine"
        ? [T("自私挖矿阈值 α*", "Selfish-mining threshold α*"), selfishMining(S.alpha, S.gamma).threshold.toFixed(3), "acc"]
        : [T("领导者累计“领导成本”", "Leader's cumulative cost of leadership"), cost(sim.leadCost), sim.leadCost > 0 ? "neg" : ""],
    ];
    $("stats").innerHTML = stats.map(([k, v, c]) => `<div class="stat"><div class="k">${k}</div><div class="v ${c || ""}">${v}</div></div>`).join("");

    const pr = sim.price, sh = sim.share;
    const res = lineChart({
      fns: [
        { f: (x) => pr[Math.max(0, Math.min(pr.length - 1, Math.round(x)))], cls: "line" },
        { f: (x) => sh[Math.max(0, Math.min(sh.length - 1, Math.round(x)))], cls: "line2" },
        { f: () => sim.cnIdx, cls: "line3" },
      ],
      lo: 0, hi: sim.T - 1, samples: sim.T - 1, xlabel: T("期", "period"), forceZero: true, uid: "ccx",
    });
    $("chart").innerHTML = chartBlock(res, [["var(--orange)", T("价格指数（卡特尔价 = 100）", "Price index (cartel price = 100)")], ["var(--blue)", T("领导者市场份额 %", "Leader's market share %")], ["var(--red)", T("古诺价指数", "Cournot price index")]]);

    const bindName = st.bind === 0 ? T("领导者", "the leader") : T("成本第 " + (st.bind + 1) + " 高的成员", "member #" + (st.bind + 1) + " (cost rank)");
    const lines = [];
    lines.push(`<div>${T("卡特尔价", "Cartel price")} ${st.plan.Pm.toFixed(1)}${T("，古诺价", ", Cournot price")} ${st.cn.P.toFixed(1)}${T("；监控延迟 L =", "; detection lag L =")} ${st.L}${T("；最紧的约束来自", "; the tightest constraint belongs to")} <b>${bindName}</b>${T("：它需要 δ ≥", ": it needs δ ≥")} ${fmt1(dstar)}${T("，而它每期的 δ =", " while its per-period δ =")} ${st.deltas[st.bind].toFixed(2)}${T("（年 δ", " (annual δ")} ${st.deltasY[st.bind].toFixed(2)}${T("，每年", ", ")} ${S.freq} ${T("期）。", "periods/yr).")}</div>`);
    lines.push(`<div class="${st.holds ? "ok" : "bad"}">${st.holds ? T("每个成员的 δ 都过线：没有人有动机作弊——价格战只会来自误判（需求噪声）或领导者被压垮。", "Every member clears its δ*: no one has an incentive to cheat — price wars can only come from false alarms (demand noise) or an exhausted leader.") : T("至少一个成员的 δ 不过线：它会间歇作弊，领导者先吸收，吸收耗尽或被察觉后进入 5 期古诺惩罚。", "At least one member fails its δ*: it cheats intermittently; the leader absorbs first, and when absorption runs out or the cheat is caught, a 5-period Cournot punishment follows.")}</div>`);
    lines.push(`<div>${T("60 期里作弊出现", "Across 60 periods, cheating occurred in")} ${sim.cheatPeriods} ${T("期，格林–波特式误判触发", "periods; Green–Porter false alarms triggered")} ${sim.falseAlarms} ${T("次惩罚；边缘供给平均", "punishments; fringe supply averaged")} ${sim.fringeAvg.toFixed(1)}${T("（卡特尔总配额", " (cartel quota")} ${st.plan.Qm.toFixed(1)}${T("）。", ").")}</div>`);
    if (S.leader) {
      const othersShort = sim.shortfall.slice(1).reduce((a, b) => a + b, 0) / Math.max(1, S.n - 1);
      lines.push(`<div class="warn">${T("领导者的“领导成本” = 它为守住价格而少卖的量 × 边际利润，累计", "Cost of leadership = volume the leader withheld to defend price × margin, cumulated:")} ${cost(sim.leadCost)}${T("。把惩罚期也算进去，相对“人人守约”的基准，领导者 60 期总共少赚", ". Counting punishment periods too, relative to the all-comply benchmark the leader earned")} ${cost(sim.shortfall[0])}${T("（基准", " less over 60 periods (benchmark")} ${cost(sim.ideal[0])}${T("），其他成员平均只少赚", "), while the average other member earned only")} ${cost(othersShort)}${T("。领导者吸收越多，其他人作弊越无痛——这就是“摇摆生产者”角色的内在不稳定。", " less. The more the leader absorbs, the more painless cheating becomes for everyone else — the built-in instability of the swing-producer role.")}</div>`);
    }
    if (cur === "air") lines.push(`<div>${T("多市场接触 k =", "Multi-market contact k =")} ${S.k}${T("：把 k 条成本排名不同的航线的激励约束打包后，最紧的 δ* 从", ": pooling incentive constraints across k routes with different cost rankings moves the binding δ* from")} ${fmt1(stability({ n: S.n, spread: S.spread, leader: S.leader, enforce: S.enforce, monitoring: S.monitoring, k: 1, freq: S.freq }).dstar.reduce((a, b) => Math.max(a, b), 0))} ${T("变成", "to")} ${fmt1(dstar)}${T("——在 A 航线想作弊的诱惑，被 B 航线的惩罚压住了。", " — the temptation to cheat on route A is held down by the punishment on route B.")}</div>`);
    if (cur === "opec" && S.shale) lines.push(`<div class="bad">${T("页岩进入后：边缘供给随价格进入，卡特尔要么让份额（领导者的成本飙升），要么打价格战（惩罚期变多、平均价格指数下降）。两条路都在替边缘生产者验证一件事：低成本 + 快速扩产，让在位者的惩罚比进入者的止损更贵。", "With shale: fringe supply enters whenever price rises, so the cartel either yields share (the leader's cost soars) or fights (more punishment periods, lower average price index). Either way the fringe learns the lesson: low cost plus fast scaling makes the incumbent's punishment more expensive than the entrant's break-even.")}</div>`);
    $("log").innerHTML = lines.join("");

    if (cur === "mine") paintMining();
  }

  function paintMining() {
    const a = S.alpha, g = S.gamma;
    const sm = selfishMining(a, g);
    const res = lineChart({
      fns: [
        { f: (x) => selfishMining(x, g).rev, cls: "line" },
        { f: (x) => x, cls: "line2" },
      ],
      lo: 0, hi: 0.5, xlabel: T("池份额 α", "pool share α"), markerX: sm.threshold, markerLabel: "α* = " + sm.threshold.toFixed(3), forceZero: true, uid: "ccxsm",
    });
    $("sm-chart").innerHTML = chartBlock(res, [["var(--orange)", T("自私挖矿的相对收益", "Selfish-mining relative revenue")], ["var(--blue)", T("诚实挖矿 = α", "Honest mining = α")]]);
    const lines = [];
    lines.push(`<div>${T("份额 α =", "Share α =")} ${a.toFixed(2)}${T("，γ =", ", γ =")} ${g.toFixed(2)}${T("：自私挖矿的相对收益", ": selfish-mining relative revenue")} <b>${sm.rev.toFixed(3)}</b>${T("，诚实挖矿", " vs honest")} <b>${a.toFixed(3)}</b>${T("；盈利阈值 α* = (1 − γ)/(3 − 2γ) =", "; profitability threshold α* = (1 − γ)/(3 − 2γ) =")} <b>${sm.threshold.toFixed(3)}</b>${T("。", ".")}</div>`);
    lines.push(`<div class="${sm.profitable ? "bad" : "ok"}">${sm.profitable ? T("超过阈值：扣住区块、迫使其他矿工在孤块上白干，比老实广播更赚——这是对协议“预期均衡”的偏离（阶段 18.1），而且链上人人可见却无人可罚。", "Above the threshold: withholding blocks and making other miners waste work on orphans pays more than honest broadcasting — a defection from the protocol's intended equilibrium (Stage 18.1), visible to everyone on-chain yet punishable by no one.") : T("低于阈值：扣住区块只会让自己的区块被孤立得更多，老实广播更赚。γ 越高（网络越占优），阈值越低。", "Below the threshold: withholding just gets your own blocks orphaned more often; honest broadcasting pays more. Raise γ (network advantage) and the threshold falls.")}</div>`);
    $("sm-log").innerHTML = lines.join("");
  }

  // 事件
  for (const [id, key, f] of [["n", "n"], ["spread", "spread"], ["mon", "monitoring", (x) => x.toFixed(2)], ["vol", "volatility"], ["freq", "freq"], ["entry", "entry", (x) => x.toFixed(2)], ["enf", "enforce", (x) => x.toFixed(2)]]) bind(id, key, f);
  $("leader").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { S.leader = b.dataset.v === "1"; paintControls(); paint(); }));
  $("alpha").addEventListener("input", (e) => { S.alpha = +e.target.value; $("alpha-v").textContent = S.alpha.toFixed(2); paintMining(); });
  $("gamma").addEventListener("input", (e) => { S.gamma = +e.target.value; $("gamma-v").textContent = S.gamma.toFixed(2); paintMining(); });
  root.querySelectorAll("[data-case]").forEach((btn) => btn.addEventListener("click", () => {
    cur = btn.dataset.case;
    Object.assign(S, cases[cur]);
    root.querySelectorAll("[data-case]").forEach((b) => b.classList.toggle("active", b === btn));
    paintControls(); paint();
  }));
  paintControls();
  paint();
}
