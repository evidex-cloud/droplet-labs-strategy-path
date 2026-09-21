// 交互演示：计划者 vs 机制 vs 市场——同一个经济（N 个生产者、N 个消费者、私有且会变的成本/估值），
// 三种配置制度并排跑 30 期：调研式中央计划（有滞后、可策略性报告）、VCG 式机制（真话但受算力上限约束）、
// 试探性调价的市场（无需任何报告）。画出每期实现的福利，并统计每种制度每期需要传递多少信息。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  const PERIODS = 30;
  const NEW_GOOD_AT = 15;
  const NEW_GOOD_SURPLUS = 40;
  const BITS_PER_REPORT = 7;

  const st = { N: 20, shock: 0.2, lag: 3, budget: 30, strategic: false, tacit: false, newGood: false, seed: 7 };

  // 可复现的伪随机数（同一 seed 下三种制度面对完全相同的冲击序列）
  function rng(seed) {
    let s = seed >>> 0 || 1;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🎯 计划者 vs 机制 vs 市场：谁需要知道什么、什么时候知道", "🎯 Planner vs mechanism vs market: who has to know what, and when")}</div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("生产者 / 消费者数量 N =", "Producers / consumers N =")} <b id="pvm-n-v">${st.N}</b></label>
          <input class="demo-slider" type="range" min="5" max="50" step="1" value="${st.N}" id="pvm-n" />
          <label class="demo-label">${T("每期成本冲击的比例 =", "Share of producers hit by a cost shock each period =")} <b id="pvm-shock-v">${Math.round(st.shock * 100)}%</b></label>
          <input class="demo-slider" type="range" min="0" max="0.6" step="0.05" value="${st.shock}" id="pvm-shock" />
          <label class="demo-label">${T("计划者的调研周期（滞后 L，期）=", "Planner's survey cycle (lag L, periods) =")} <b id="pvm-lag-v">${st.lag}</b></label>
          <input class="demo-slider" type="range" min="1" max="10" step="1" value="${st.lag}" id="pvm-lag" />
          <label class="demo-label">${T("机制的算力预算（可精确求解的参与者数）=", "Mechanism's compute budget (agents it can solve exactly) =")} <b id="pvm-budget-v">${st.budget}</b></label>
          <input class="demo-slider" type="range" min="10" max="100" step="2" value="${st.budget}" id="pvm-budget" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("向计划者报告成本时", "How producers report costs to the planner")}</label>
          <div class="demo-seg" id="pvm-rep">
            <button class="on" data-v="0">${T("如实报告", "Truthful")}</button>
            <button data-v="1">${T("策略性虚报（多报 10–40% 留余地）", "Strategic (pad by 10–40% for slack)")}</button>
          </div>
          <label class="demo-label" style="margin-top:12px">${T("默会知识：成本里有一部分（±15）报不出来，只能在行动中体现", "Tacit knowledge: part of each cost (±15) cannot be reported, only acted on")}</label>
          <div class="demo-seg" id="pvm-tacit">
            <button class="on" data-v="0">${T("关", "Off")}</button>
            <button data-v="1">${T("开", "On")}</button>
          </div>
          <label class="demo-label" style="margin-top:12px">${T("第 15 期出现新产品（每期 +40 剩余；计划者/机制要等下一次调研才认识它）", "A new product appears in period 15 (+40 surplus per period; planner/mechanism only learn of it at the next survey)")}</label>
          <div class="demo-seg" id="pvm-new">
            <button class="on" data-v="0">${T("关", "Off")}</button>
            <button data-v="1">${T("开", "On")}</button>
          </div>
          <div class="demo-btns"><button class="demo-btn" id="pvm-reroll">${T("换一组随机成本与冲击", "Re-draw costs and shocks")}</button></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("每期实现的总剩余（30 期）", "Realized total surplus per period (30 periods)")}</label>
        <div id="pvm-chart"></div>
      </div>
      <div class="stat-row" id="pvm-stats"></div>
      <div class="demo-block">
        <label class="demo-label">${T("每期传递的信息量（比特）：计划者与机制收数字报告（每份约 7 比特），市场只广播 1 个价格、每人回 1 比特的行动", "Information transmitted per period (bits): planner and mechanism collect numeric reports (about 7 bits each); the market broadcasts 1 price and each agent answers with a 1-bit action")}</label>
        <div id="pvm-bars"></div>
        <div class="demo-meta" id="pvm-meta"></div>
      </div>
      <p class="demo-tip">${T(
        "先把冲击拉到 0%、滞后设为 1、如实报告：<strong>计划者与机制都贴着绿色的效率上限，市场线在下面慢慢爬</strong>——信息充分时，设计者赢。然后打开冲击、把滞后拉到 5、打开默会知识：看青色的市场线拉到前面去。再把算力预算压到 20 以下：连真话的 VCG 机制也开始掉。最后打开“新产品”：只有市场在第 15 期立刻跳上去。市场的优势不是聪明，而是<strong>谁需要知道什么、什么时候知道</strong>——它几乎什么都不用被告知。",
        "Start with shocks at 0%, lag 1 and truthful reports: <strong>the planner and the mechanism hug the green efficiency ceiling while the market line crawls up from below</strong> — with full information, the designer wins. Now turn on shocks, push the lag to 5 and switch on tacit knowledge: watch the teal market line pull ahead. Then squeeze the compute budget below 20: even the truthful VCG mechanism starts to sag. Finally switch on the new product: only the market jumps at period 15. The market's advantage is not intelligence but <strong>who has to know what, and when</strong> — it barely has to be told anything."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);
  const f0 = (x) => Math.round(x).toString();

  // 有效配置：按报告/真实值排序，只要 v > c 就配对；返回配对的 (生产者索引, 消费者索引) 列表
  function efficientPairs(costs, vals, prodIdx, consIdx) {
    const P = prodIdx.slice().sort((a, b) => costs[a] - costs[b]);
    const C = consIdx.slice().sort((a, b) => vals[b] - vals[a]);
    const pairs = [];
    for (let k = 0; k < Math.min(P.length, C.length); k++) {
      if (vals[C[k]] > costs[P[k]]) pairs.push([P[k], C[k]]); else break;
    }
    return pairs;
  }
  const realized = (pairs, trueCost, vals) => pairs.reduce((s, [p, c]) => s + vals[c] - trueCost[p], 0);

  function simulate(s, forceTruthful) {
    const N = s.N, rand = rng(s.seed * 7919 + N * 31);
    const strategic = forceTruthful ? false : s.strategic;
    // 私有信息：显性成本 e_i、默会分量 h_i（开关关闭时为 0）、消费者估值 v_j、虚报比例 m_i
    const e = [], h = [], v = [], m = [];
    for (let i = 0; i < N; i++) {
      e.push(20 + 60 * rand()); h.push(s.tacit ? (rand() * 30 - 15) : 0); m.push(0.1 + 0.3 * rand());
      v.push(30 + 70 * rand());
    }
    const trueCost = () => e.map((x, i) => Math.max(5, x + h[i]));
    const idx = Array.from({ length: N }, (_, i) => i);
    const out = { opt: [], planner: [], vcg: [], market: [], lagObs: [], planMsgs: 0, imbalance: 0 };
    // 市场状态
    let price = 50;
    // 计划者状态：最近一次调研的配置与调研时间
    let planPairs = [], lastSurvey = -Infinity, planKnowsNew = false, vcgKnowsNew = false;
    // 冲击对三种制度完全相同（同一随机流），所以先生成每期的冲击表
    const shockTable = [];
    for (let t = 0; t < PERIODS; t++) { const row = []; for (let i = 0; i < N; i++) row.push(rand() < s.shock ? 20 + 60 * rand() : null); shockTable.push(row); }
    // 随机配给用的独立流
    const rat = rng(s.seed * 104729 + 17);
    let sinceShock = -1;

    for (let t = 0; t < PERIODS; t++) {
      let shocked = false;
      for (let i = 0; i < N; i++) if (shockTable[t][i] != null) { e[i] = shockTable[t][i]; if (s.tacit) h[i] = rat() * 30 - 15; shocked = true; }
      if (shocked && sinceShock < 0) sinceShock = 0;
      const c = trueCost();
      const newGoodLive = s.newGood && t >= NEW_GOOD_AT;

      // 0) 效率上限（全知全能）
      out.opt.push(realized(efficientPairs(c, v, idx, idx), c, v) + (newGoodLive ? NEW_GOOD_SURPLUS : 0));

      // 1) 调研式计划者：每 L 期调研一次，按报告算配置，沿用到下次调研
      if (t - lastSurvey >= s.lag) {
        const rep = e.map((x, i) => strategic ? x * (1 + m[i]) : x); // 默会分量 h 报不出来
        planPairs = efficientPairs(rep, v, idx, idx);
        lastSurvey = t; out.planMsgs += 2 * N;
        planKnowsNew = newGoodLive;
      }
      out.planner.push(realized(planPairs, c, v) + (planKnowsNew ? NEW_GOOD_SURPLUS : 0));

      // 2) VCG 式机制：每期收真话报告（默会分量仍报不出），算力预算内精确求解，超出则只处理前 K 个参与者
      const K = s.budget;
      let pIdx = idx, cIdx = idx;
      if (2 * N > K) { const half = Math.max(1, Math.floor(K / 2)); pIdx = idx.slice(0, half); cIdx = idx.slice(0, half); }
      const vcgPairs = efficientPairs(e, v, pIdx, cIdx);
      if (t - (lastSurvey) === 0) vcgKnowsNew = newGoodLive; // 消息空间与计划者同一节奏重新设计
      out.vcg.push(realized(vcgPairs, c, v) + (vcgKnowsNew ? NEW_GOOD_SURPLUS : 0));

      // 3) 市场：试探性调价。生产者 c ≤ p 供货，消费者 v ≥ p 购买；短边全成交，长边随机配给
      const sellers = idx.filter((i) => c[i] <= price), buyers = idx.filter((j) => v[j] >= price);
      const q = Math.min(sellers.length, buyers.length);
      const pick = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rat() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, q); };
      const S = sellers.length > q ? pick(sellers) : sellers, B = buyers.length > q ? pick(buyers) : buyers;
      let w = 0; for (let k = 0; k < q; k++) w += v[B[k]] - c[S[k]];
      out.market.push(w + (newGoodLive ? NEW_GOOD_SURPLUS : 0));
      const excess = buyers.length - sellers.length;
      out.imbalance += Math.abs(excess);
      if (sinceShock >= 0) { if (Math.abs(excess) <= Math.max(1, 0.1 * N)) { out.lagObs.push(sinceShock); sinceShock = -1; } else sinceShock++; }
      price = Math.max(1, Math.min(99, price + Math.max(-12, Math.min(12, excess * 1.5 * 20 / N))));
    }
    return out;
  }

  function paint() {
    const r = simulate(st, false);
    const rTruth = st.strategic ? simulate(st, true) : r;
    const sum = (a) => a.reduce((x, y) => x + y, 0);
    const tot = { opt: sum(r.opt), planner: sum(r.planner), vcg: sum(r.vcg), market: sum(r.market) };
    const pct = (x) => (100 * x / tot.opt).toFixed(0) + "%";
    const at = (arr) => (x) => arr[Math.max(0, Math.min(PERIODS - 1, Math.round(x) - 1))];
    const res = lineChart({
      fns: [
        { f: at(r.opt), cls: "line4" },
        { f: at(r.planner), cls: "line2" },
        { f: at(r.vcg), cls: "line3" },
        { f: at(r.market), cls: "line" },
      ],
      lo: 1, hi: PERIODS, samples: PERIODS - 1, xlabel: T("期", "period"), forceZero: true, uid: "pvm",
      markerX: st.newGood ? NEW_GOOD_AT : null, markerLabel: st.newGood ? T("新产品", "new product") : "",
    });
    $("pvm-chart").innerHTML = chartBlock(res, [
      ["var(--green)", T("效率上限（全知）", "Efficiency ceiling (omniscient)")],
      ["var(--blue)", T("调研式计划者", "Survey planner")],
      ["var(--red)", T("VCG 式机制", "VCG-style mechanism")],
      ["var(--orange)", T("市场（试探性调价）", "Market (tâtonnement)")],
    ]);

    const N = st.N;
    const bitsPlan = (2 * N * BITS_PER_REPORT) / st.lag;
    const bitsVcg = 2 * N * BITS_PER_REPORT;
    const bitsMkt = BITS_PER_REPORT + 2 * N;
    const mx = Math.max(bitsPlan, bitsVcg, bitsMkt);
    const bar = (lab, val, col) => `<div class="bar2"><div class="lab">${lab}</div><div class="track"><div class="fill" style="width:${Math.max(2, 100 * val / mx).toFixed(1)}%;background:${col}"></div></div><div class="val">${f0(val)} ${T("比特", "bits")}</div></div>`;
    $("pvm-bars").innerHTML = bar(T("计划者", "Planner"), bitsPlan, "var(--blue)") + bar(T("机制", "Mechanism"), bitsVcg, "var(--red)") + bar(T("市场", "Market"), bitsMkt, "var(--orange)");

    const mktLag = r.lagObs.length ? (r.lagObs.reduce((a, b) => a + b, 0) / r.lagObs.length) : 0;
    const stratLoss = sum(rTruth.planner) - sum(r.planner);
    const winner = tot.planner >= tot.vcg && tot.planner >= tot.market ? T("计划者", "planner") : tot.vcg >= tot.market ? T("机制", "mechanism") : T("市场", "market");
    const stat = (k, v, cls) => `<div class="stat"><div class="k">${k}</div><div class="v ${cls || ""}">${v}</div></div>`;
    $("pvm-stats").innerHTML =
      stat(T("计划者福利（占上限）", "Planner welfare (% of ceiling)"), pct(tot.planner), tot.planner >= tot.market ? "pos" : "") +
      stat(T("机制福利（占上限）", "Mechanism welfare (% of ceiling)"), pct(tot.vcg), tot.vcg >= tot.market ? "pos" : "") +
      stat(T("市场福利（占上限）", "Market welfare (% of ceiling)"), pct(tot.market), tot.market >= tot.planner && tot.market >= tot.vcg ? "pos" : "") +
      stat(T("适应滞后：计划者 / 市场", "Adaptation lag: planner / market"), `${st.lag} / ${mktLag.toFixed(1)} ${T("期", "p")}`, "acc") +
      stat(T("策略性报告造成的损失", "Loss from strategic reports"), st.strategic ? ("−" + f0(stratLoss)) : "0", st.strategic ? "neg" : "");

    const K = st.budget;
    $("pvm-meta").innerHTML = [
      `${T("本轮赢家", "Winner this run")}${T("：", ": ")}<b>${winner}</b>${T("。", ".")}`,
      2 * N > K ? T(`机制的算力预算 ${K} < 参与者 ${2 * N}：它只精确处理前 ${Math.floor(K / 2)} 对，其余交给启发式（这里：直接忽略）。`, `Mechanism's compute budget ${K} < ${2 * N} agents: it solves only the first ${Math.floor(K / 2)} pairs exactly and hands the rest to a heuristic (here: ignored).`) : T("机制的算力预算够用：每期精确求解。", "Mechanism's compute budget suffices: exact solution every period."),
      st.tacit ? T("默会知识开启：计划者与机制按显性成本排序，真实成本里的 ±15 只有生产者自己在行动时“知道”。", "Tacit knowledge on: planner and mechanism sort by explicit cost; the ±15 in true cost is “known” only by the producer, in action.") : "",
      T("市场每期只需要 1 个价格加每人 1 比特；它的代价是价格发现要几期，而且长边被随机配给。", "The market needs one price plus one bit per agent each period; its cost is that price discovery takes a few periods and the long side is rationed at random."),
    ].filter(Boolean).join(" ");
  }

  const bind = (id, key, fmt, vid) => $(id).addEventListener("input", (e) => { st[key] = +e.target.value; $(vid).textContent = fmt(st[key]); paint(); });
  bind("pvm-n", "N", (x) => x, "pvm-n-v");
  bind("pvm-shock", "shock", (x) => Math.round(x * 100) + "%", "pvm-shock-v");
  bind("pvm-lag", "lag", (x) => x, "pvm-lag-v");
  bind("pvm-budget", "budget", (x) => x, "pvm-budget-v");
  const seg = (id, key) => $(id).querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    $(id).querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    st[key] = b.dataset.v === "1"; paint();
  }));
  seg("pvm-rep", "strategic"); seg("pvm-tacit", "tacit"); seg("pvm-new", "newGood");
  $("pvm-reroll").addEventListener("click", () => { st.seed = (st.seed * 13 + 5) % 100003 + 1; paint(); });
  paint();
}
