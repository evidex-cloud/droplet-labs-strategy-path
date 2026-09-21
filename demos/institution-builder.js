// 交互演示：制度模拟器。标签 1 = 马格里布设定（商人雇远方代理人）：算出维持诚实的最低酬金在
// 双边声誉 / 联盟 / 法院三种体制下各是多少，并模拟 100 期雇佣与欺骗；“商法法官”开关加一个中央登记处。
// 标签 2 = 自我执行的宪法（温加斯特）：统治者 vs N 个公民的协调博弈，看聚焦规则如何让统治者自己守规矩。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 状态 ----------
  const s1 = { M: 10, A: 12, w: 300, theft: 1000, w0: 100, delta: 0.9, share: 0, court: 0, courtCost: 60, law: false, queryCost: 5 };
  const s2 = { N: 100, theta: 0.4, c: 10, b: 30, G: 100, L: 300, phi: 0.2 };
  let tab = 1;

  const fmt = (x) => (Math.abs(x) >= 100 ? Math.round(x).toString() : (Math.round(x * 10) / 10).toString());
  const pct = (x) => Math.round(x * 100) + "%";

  // ---------- 核心计算：维持诚实的最低酬金 ----------
  // p = 下一个雇主知道我骗过人的概率；Teff = 欺骗的期望所得。w* = [(1−δ)Teff + δ p w0] / (1−δ+δp)
  const wStar = (p, Teff, d, w0) => ((1 - d) * Teff + d * p * w0) / (1 - d + d * p);
  const pBilateral = () => 1 / s1.M;
  const pCoalition = () => s1.share + (1 - s1.share) / s1.M;
  const pCurrent = () => (s1.law ? 1 : pCoalition());
  const teffCurrent = () => (1 - s1.court) * s1.theft;

  // ---------- 布局 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🏛️ 制度搭建器：让诚实与守规矩成为每个人的最优反应", "🏛️ The institution builder: make honesty and restraint everyone's best response")}</div>
      <div class="demo-seg" id="ib-tabs">
        <button class="on" data-tab="1">${T("① 商人与远方代理人（马格里布）", "① Merchants & distant agents (Maghribi)")}</button>
        <button data-tab="2">${T("② 自我执行的宪法（温加斯特）", "② A self-enforcing constitution (Weingast)")}</button>
      </div>

      <div id="ib-tab1">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("商人数 M =", "Merchants M =")} <b id="ib-M-v">${s1.M}</b></label>
            <input class="demo-slider" type="range" min="2" max="50" step="1" value="${s1.M}" id="ib-M" />
            <label class="demo-label">${T("代理人数 A =", "Agents A =")} <b id="ib-A-v">${s1.A}</b></label>
            <input class="demo-slider" type="range" min="2" max="50" step="1" value="${s1.A}" id="ib-A" />
            <label class="demo-label">${T("每期酬金 w =", "Fee per period w =")} <b id="ib-w-v">${s1.w}</b></label>
            <input class="demo-slider" type="range" min="50" max="1200" step="10" value="${s1.w}" id="ib-w" />
            <label class="demo-label">${T("一次欺骗可得 T =", "One-time theft payoff T =")} <b id="ib-theft-v">${s1.theft}</b></label>
            <input class="demo-slider" type="range" min="200" max="3000" step="50" value="${s1.theft}" id="ib-theft" />
            <label class="demo-label">${T("外部酬金 w₀ =", "Outside fee w₀ =")} <b id="ib-w0-v">${s1.w0}</b></label>
            <input class="demo-slider" type="range" min="0" max="500" step="10" value="${s1.w0}" id="ib-w0" />
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("贴现因子 δ =", "Discount factor δ =")} <b id="ib-delta-v">${s1.delta.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0.5" max="0.99" step="0.01" value="${s1.delta}" id="ib-delta" />
            <label class="demo-label">${T("商人之间的信息共享（0 = 只有双边记忆 … 1 = 完全联盟）=", "Information sharing among merchants (0 = bilateral memory only … 1 = full coalition) =")} <b id="ib-share-v">${s1.share.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.01" value="${s1.share}" id="ib-share" />
            <label class="demo-label">${T("法院效力（欺骗被外部惩罚、货款追回的概率）=", "Court effectiveness (probability a cheat is punished and the cargo recovered) =")} <b id="ib-court-v">${s1.court.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.01" value="${s1.court}" id="ib-court" />
            <label class="demo-label">${T("每起诉讼的成本（商人承担）=", "Cost per court case (borne by the merchant) =")} <b id="ib-cc-v">${s1.courtCost}</b></label>
            <input class="demo-slider" type="range" min="0" max="300" step="10" value="${s1.courtCost}" id="ib-cc" />
            <div class="demo-btns" style="margin-top:8px">
              <button class="demo-btn" id="ib-law">${T("商法法官：中央登记处（每次雇佣查询费 5）", "Law Merchant: central registry (query fee 5 per hire)")}</button>
            </div>
          </div>
        </div>

        <div class="demo-block">
          <label class="demo-label">${T("维持诚实所需的最低酬金 w*（三种体制各算一遍；当前酬金 w 够不够，看颜色）", "Minimum fee w* that sustains honesty (computed for each regime; color shows whether your current w suffices)")}</label>
          <div class="cmp cmp-3" id="ib-cmp"></div>
          <div class="demo-out" id="ib-formula"></div>
        </div>

        <div class="demo-block">
          <label class="demo-label">${T("模拟 100 期：每期每个商人雇一个（他不知道骗过人的）代理人；代理人若 w 低于他自己的 w* 就骗", "Simulating 100 periods: each period every merchant hires an agent not known to him as a cheat; an agent cheats when w is below his own w*")}</label>
          <div id="ib-chart"></div>
          <div class="demo-log" id="ib-log"></div>
        </div>
      </div>

      <div id="ib-tab2" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("公民数 N =", "Citizens N =")} <b id="ib-N-v">${s2.N}</b></label>
            <input class="demo-slider" type="range" min="10" max="500" step="10" value="${s2.N}" id="ib-N" />
            <label class="demo-label">${T("协调门槛 θ（抵抗成功所需的参与比例，= 宪法有多“难”）=", "Coordination threshold θ (share who must resist for it to succeed = how demanding the constitution is) =")} <b id="ib-theta-v">${s2.theta.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0.05" max="0.95" step="0.01" value="${s2.theta}" id="ib-theta" />
            <label class="demo-label">${T("公民抵抗的平均成本 c =", "Citizens' average cost of resisting c =")} <b id="ib-c-v">${s2.c}</b></label>
            <input class="demo-slider" type="range" min="1" max="40" step="1" value="${s2.c}" id="ib-c" />
            <label class="demo-label">${T("抵抗成功后每个公民挽回 b =", "Each citizen recovers b if resistance succeeds =")} <b id="ib-b-v">${s2.b}</b></label>
            <input class="demo-slider" type="range" min="2" max="80" step="1" value="${s2.b}" id="ib-b" />
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("统治者越权可得 G =", "Ruler's gain from transgressing G =")} <b id="ib-G-v">${s2.G}</b></label>
            <input class="demo-slider" type="range" min="10" max="400" step="10" value="${s2.G}" id="ib-G" />
            <label class="demo-label">${T("抵抗成功时统治者的损失 L =", "Ruler's loss if resistance succeeds L =")} <b id="ib-L-v">${s2.L}</b></label>
            <input class="demo-slider" type="range" min="10" max="600" step="10" value="${s2.L}" id="ib-L" />
            <label class="demo-label">${T("公开聚焦规则的强度 φ（公民一开始预期会有多大比例的人一起动）=", "Strength of the public focal rule φ (the share citizens initially expect to move together) =")} <b id="ib-phi-v">${s2.phi.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.01" value="${s2.phi}" id="ib-phi" />
            <div class="demo-out" id="ib-c2out"></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("均衡抵抗比例 x* 与统治者的期望损失，随协调门槛 θ 变化（竖线 = 当前 θ）", "Equilibrium resistance share x* and the ruler's expected loss, as the threshold θ varies (vertical line = current θ)")}</label>
          <div id="ib-chart2"></div>
          <div class="demo-log" id="ib-log2"></div>
        </div>
      </div>

      <div class="stat-row">
        <div class="stat"><div class="k">${T("当前体制的最低诚实酬金 w*", "Min honesty fee w*, current regime")}</div><div class="v acc" id="ib-st-w">–</div></div>
        <div class="stat"><div class="k">${T("欺骗率（最后 20 期）", "Cheating rate (last 20 periods)")}</div><div class="v" id="ib-st-cheat">–</div></div>
        <div class="stat"><div class="k">${T("统治者守规矩？", "Ruler respects?")}</div><div class="v" id="ib-st-ruler">–</div></div>
        <div class="stat"><div class="k">${T("制度运行成本（每期，全体商人）", "Institution cost (per period, all merchants)")}</div><div class="v" id="ib-st-cost">–</div></div>
      </div>

      <p class="demo-tip">${T(
        "先别动别的，只看第一块的三个格子：<strong>只有双边声誉时，买到诚实要付的酬金大得离谱</strong>。把“信息共享”从 0 拉到 1，看 w* 一路掉下来——红格和绿格之间的差，就是马格里布联盟（以及之后每一个评分平台）值多少钱。再打开“商法法官”：不需要商人们互相认识，一个只做记录的登记处就把 w* 压到了联盟水平。然后切到标签 ②：把协调门槛 θ 降低、或者把聚焦规则 φ 调高，看统治者什么时候开始自己守规矩——而抵抗从来不需要真的发生。",
        "Before touching anything, look at the three cells in the first block: <strong>with bilateral reputation alone, the fee that buys honesty is absurd</strong>. Drag information sharing from 0 to 1 and watch w* fall — the gap between the red cell and the green one is what the Maghribi coalition (and every rating platform since) is worth. Then switch on the Law Merchant: merchants need not know each other; a registry that only keeps records pushes w* down to coalition level. Then go to tab ②: lower the coordination threshold θ, or raise the focal rule φ, and watch the moment the ruler starts behaving on his own — while resistance never actually has to happen."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);

  // ---------- 标签 1：三体制比较 ----------
  function paintCmp() {
    const d = s1.delta, w0 = s1.w0, Tt = s1.theft;
    const wB = wStar(pBilateral(), Tt, d, w0);
    const wC = wStar(pCoalition(), Tt, d, w0);
    const wCourt = wStar(pBilateral(), (1 - s1.court) * Tt, d, w0);
    const wCur = wStar(pCurrent(), teffCurrent(), d, w0);
    const cell = (title, val, sub, ok) => `<div class="cmp-cell ${ok ? "hl" : "cold"}"><h5>${title}</h5><div style="font-size:22px;font-weight:700">${fmt(val)}</div><div class="demo-meta">${sub}${T("；", "; ")}${ok ? T("当前 w 够", "current w suffices") : T("当前 w 不够", "current w falls short")}</div></div>`;
    $("ib-cmp").innerHTML =
      cell(T("双边声誉（p = 1/M）", "Bilateral reputation (p = 1/M)"), wB, T("只有被骗的商人记得；p = ", "only the victim remembers; p = ") + pBilateral().toFixed(2), s1.w >= wB) +
      cell(T("联盟（按信息共享滑块）", "Coalition (per info-sharing slider)"), wC, T("p = 共享 + (1 − 共享)/M = ", "p = share + (1 − share)/M = ") + pCoalition().toFixed(2), s1.w >= wC) +
      cell(T("法院（双边记忆 + 外部惩罚）", "Court (bilateral memory + external punishment)"), wCourt, T("欺骗期望所得 (1 − 效力)·T = ", "expected theft (1 − effectiveness)·T = ") + fmt((1 - s1.court) * Tt), s1.w >= wCourt);
    $("ib-formula").innerHTML =
      `<div><b>w* = [(1 − δ)·T<sub>eff</sub> + δ·p·w₀] / (1 − δ + δ·p)</b> ${T("——诚实的终身价值 w/(1 − δ) 必须 ≥ 骗一次拿 T，再加上以后每期以概率 p 被拒（拿 w₀）、以概率 1 − p 照常受雇（拿 w）的现值。", "— the lifetime value of honesty w/(1 − δ) must be ≥ T from cheating once, plus the present value of being refused with probability p (earning w₀) and hired as usual with probability 1 − p (earning w) in every later period.")}</div>
       <div>${T("当前组合（共享 + 法院", "Current combination (sharing + court")}${s1.law ? T(" + 商法法官", " + Law Merchant") : ""}${T("）：p = ", "): p = ")}<b>${pCurrent().toFixed(2)}</b>${T("，T<sub>eff</sub> = ", ", T<sub>eff</sub> = ")}<b>${fmt(teffCurrent())}</b>${T("，所以 w* = ", ", so w* = ")}<b>${fmt(wCur)}</b>${T("；你付的 w = ", "; you pay w = ")}<b>${s1.w}</b> → ${s1.w >= wCur ? `<span class="pill ok">${T("一个理性代理人会诚实", "a rational agent stays honest")}</span>` : `<span class="pill bad">${T("理性代理人会骗——差 ", "a rational agent cheats — short by ")}${fmt(wCur - s1.w)}</span>`}</div>`;
    return wCur;
  }

  // ---------- 标签 1：100 期模拟 ----------
  // 每个代理人有私人诱惑系数 k_i ∈ [0.6, 1.4]：他自己的 w*_i 用 k_i·T_eff 算。
  // 骗了之后：受害商人记住；其他每个商人以概率 share 得知；商法法官开着则登记处记录（所有人查得到）。
  function simulate() {
    let seed = 12345 + s1.M * 7 + s1.A * 13;
    const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    const agents = Array.from({ length: s1.A }, () => ({ k: 0.6 + 0.8 * rnd() }));
    const known = Array.from({ length: s1.M }, () => new Set()); // 每个商人知道的骗子
    const registry = new Set();
    const d = s1.delta, w0 = s1.w0;
    const p = pCurrent(), Teff = teffCurrent();
    const rate = [], volume = [];
    let totalCost = 0, cases = 0;
    for (let t = 0; t < 100; t++) {
      let hires = 0, cheats = 0, cost = 0;
      for (let m = 0; m < s1.M; m++) {
        // 候选：本商人不知道是骗子的代理人（若开商法法官，登记处也算）
        const cand = [];
        for (let a = 0; a < s1.A; a++) if (!known[m].has(a) && !(s1.law && registry.has(a))) cand.push(a);
        if (s1.law) cost += s1.queryCost;
        if (!cand.length) continue;
        const a = cand[Math.floor(rnd() * cand.length)];
        hires++;
        const wi = wStar(p, agents[a].k * Teff, d, w0);
        if (s1.w < wi) {
          cheats++;
          known[m].add(a);
          if (s1.law) registry.add(a);
          for (let m2 = 0; m2 < s1.M; m2++) if (m2 !== m && rnd() < s1.share) known[m2].add(a);
          if (s1.court > 0) { cases++; cost += s1.courtCost; }
        }
      }
      // 联盟的通信成本：每个商人每期与 share·(M−1) 个同行通信，每条 1
      cost += s1.share * s1.M * (s1.M - 1) * 1;
      totalCost += cost;
      rate.push(hires ? cheats / hires : 0);
      volume.push(hires / s1.M);
    }
    return { rate, volume, avgCost: totalCost / 100, cases };
  }

  function paintSim() {
    const r = simulate();
    const f = (x) => r.rate[Math.max(0, Math.min(99, Math.round(x)))];
    const g = (x) => r.volume[Math.max(0, Math.min(99, Math.round(x)))];
    const res = lineChart({ fns: [{ f, cls: "line3" }, { f: g, cls: "line2" }], lo: 0, hi: 99, xlabel: T("期", "period"), forceZero: true, uid: "ib1" });
    $("ib-chart").innerHTML = chartBlock(res, [["var(--red)", T("欺骗率（本期被骗的雇佣占比）", "cheating rate (share of hires cheated)")], ["var(--blue)", T("成交率（找得到可雇代理人的商人占比）", "trade rate (share of merchants who found an agent)")]]);
    const last20 = r.rate.slice(80).reduce((a, b) => a + b, 0) / 20;
    const first10 = r.rate.slice(0, 10).reduce((a, b) => a + b, 0) / 10;
    const vol20 = r.volume.slice(80).reduce((a, b) => a + b, 0) / 20;
    const lines = [];
    lines.push(`<div>${T("前 10 期欺骗率 ", "Cheating rate, first 10 periods: ")}<b>${pct(first10)}</b>${T("，最后 20 期 ", "; last 20: ")}<b>${pct(last20)}</b>${T("，最后 20 期成交率 ", "; trade rate, last 20: ")}<b>${pct(vol20)}</b>${T("。", ".")}</div>`);
    if (last20 > 0.3) lines.push(`<div class="bad">${T("欺骗持续：酬金低于多数代理人的 w*，而且骗子没有被有效地排除——要么加酬金，要么提高信息共享 / 开登记处。", "Cheating persists: the fee is below most agents' w*, and cheats are not being excluded effectively — raise the fee, or raise information sharing / open the registry.")}</div>`);
    else if (first10 > 0.3 && last20 <= 0.3) lines.push(`<div class="warn">${T("欺骗率在下降，但那是因为骗子被一个个筛出去了（成交率也在掉），不是因为诚实成了最优反应。", "The cheating rate is falling, but only because cheats are being weeded out one by one (the trade rate is falling too) — not because honesty became a best response.")}</div>`);
    else lines.push(`<div class="ok">${T("诚实是均衡：酬金 ≥ 几乎所有代理人的 w*，欺骗从一开始就不划算。", "Honesty is the equilibrium: the fee is ≥ almost every agent's w*, so cheating never pays.")}</div>`);
    if (s1.law) lines.push(`<div>${T("商法法官：登记处让每个商人在雇佣前都查得到所有骗子（p = 1），代价是每次雇佣 5 的查询费——它替代了“大家互相认识”这个昂贵的条件。", "Law Merchant: the registry lets every merchant see every cheat before hiring (p = 1), at a query fee of 5 per hire — it substitutes for the expensive condition that everyone knows everyone.")}</div>`);
    $("ib-log").innerHTML = lines.join("");
    return { last20, vol20, avgCost: r.avgCost };
  }

  // ---------- 标签 2：统治者与公民 ----------
  // N 个公民，公民 i 的成本 c_i = 2c·(i+0.5)/N（均匀铺在 [0, 2c]）；感知的成功概率 P(x) = 1/(1+exp(−(x−θ)/0.04))；
  // 公民抵抗 iff b·P(x) ≥ c_i → 参与比例 F(x) = #{i: c_i ≤ b·P(x)}/N。从初始预期 x0 = φ 迭代到不动点。
  function solve2(theta, phi) {
    const P = (x) => 1 / (1 + Math.exp(-(x - theta) / 0.04));
    const F = (gain) => { let n = 0; for (let i = 0; i < s2.N; i++) if (2 * s2.c * (i + 0.5) / s2.N <= gain) n++; return n / s2.N; };
    let x = phi;
    for (let i = 0; i < 60; i++) x = F(s2.b * P(x));
    const succ = P(x);
    const expLoss = s2.L * succ;
    return { x, succ, expLoss, respects: expLoss >= s2.G };
  }

  function paintTab2() {
    const cur = solve2(s2.theta, s2.phi);
    // 让统治者守规矩所需的最低 φ
    let phiMin = null;
    for (let f = 0; f <= 1.0001; f += 0.01) { if (solve2(s2.theta, f).respects) { phiMin = f; break; } }
    const res = lineChart({
      fns: [{ f: (th) => solve2(th, s2.phi).x, cls: "line" }, { f: (th) => solve2(th, s2.phi).expLoss / Math.max(s2.L, 1), cls: "line3" }],
      lo: 0.05, hi: 0.95, xlabel: T("协调门槛 θ", "coordination threshold θ"), markerX: s2.theta, markerLabel: T("当前 θ", "current θ"), forceZero: true, uid: "ib2",
    });
    $("ib-chart2").innerHTML = chartBlock(res, [["var(--orange)", T("均衡抵抗比例 x*", "equilibrium resistance share x*")], ["var(--red)", T("统治者期望损失 / L（= 抵抗成功概率）", "ruler's expected loss / L (= probability resistance succeeds)")]]);
    const out = [];
    out.push(`<div>${T("从公民预期 x₀ = φ 出发迭代：每个公民在 b·P(成功) ≥ 自己的成本时抵抗。均衡参与比例 x* = ", "Iterating from citizens' expectation x₀ = φ: each citizen resists when b·P(success) ≥ his own cost. Equilibrium share x* = ")}<b>${pct(cur.x)}</b>${T("，抵抗成功概率 ≈ ", ", probability resistance succeeds ≈ ")}<b>${pct(cur.succ)}</b>${T("。", ".")}</div>`);
    out.push(`<div>${T("统治者：越权得 G = ", "Ruler: gain from transgressing G = ")}${s2.G}${T("，期望损失 L·P = ", ", expected loss L·P = ")}<b>${fmt(cur.expLoss)}</b> → ${cur.respects ? `<span class="pill ok">${T("守规矩（而且没人需要真的抵抗）", "respects (and nobody actually has to resist)")}</span>` : `<span class="pill bad">${T("越权", "transgresses")}</span>`}</div>`);
    out.push(`<div>${T("参与率上限 F(b) = min(1, b/2c) = ", "Participation ceiling F(b) = min(1, b/2c) = ")}<b>${pct(Math.min(1, s2.b / (2 * s2.c)))}</b>${T("——即使人人都相信会成功，也只有成本低于 b 的公民会动；门槛 θ 高于这个数，宪法就写得再漂亮也没用。", " — even if everyone believes it will succeed, only citizens whose cost is below b move; if θ exceeds this ceiling no constitution, however elegant, can help.")}</div>`);
    $("ib-c2out").innerHTML = out.join("");
    const log = [];
    if (phiMin === null) log.push(`<div class="bad">${T("在当前 θ、c、b、G、L 下，无论聚焦规则多强，统治者都会越权：要么门槛太高、要么抵抗成本太高、要么 L 比 G 小。", "With the current θ, c, b, G and L the ruler transgresses no matter how strong the focal rule: the threshold is too high, resisting is too costly, or L is smaller than G.")}</div>`);
    else log.push(`<div class="${cur.respects ? "ok" : "warn"}">${T("让统治者守规矩所需的最低 φ = ", "Minimum φ that makes the ruler respect: ")}<b>${phiMin.toFixed(2)}</b>${T("（当前 φ = ", " (current φ = ")}${s2.phi.toFixed(2)}${T("）。一份公开的、人人知道人人知道的宪法，做的就是把 φ 推过这条线。", "). A public constitution that everyone knows everyone knows is precisely what pushes φ past this line.")}</div>`);
    log.push(`<div>${T("两个均衡：x* ≈ 0（没人动，统治者随意越权）与 x* = F(b)（大家一起动，统治者不敢）。θ 越低、φ 越高，社会越容易落在好的那个上。", "Two equilibria: x* ≈ 0 (nobody moves, the ruler does as he likes) and x* = F(b) (everyone moves, the ruler does not dare). The lower θ and the higher φ, the more easily society lands on the good one.")}</div>`);
    $("ib-log2").innerHTML = log.join("");
    return cur;
  }

  // ---------- 汇总 ----------
  function paintAll() {
    const wCur = paintCmp();
    const sim = paintSim();
    const r2 = paintTab2();
    $("ib-st-w").textContent = fmt(wCur);
    const ch = $("ib-st-cheat");
    const collapsed = sim.vol20 < 0.5;
    ch.textContent = pct(sim.last20) + (collapsed ? T("（成交率仅 ", " (trade only ") + pct(sim.vol20) + T("）", ")") : "");
    ch.className = "v " + (collapsed ? "neg" : sim.last20 < 0.1 ? "pos" : sim.last20 > 0.4 ? "neg" : "");
    const ru = $("ib-st-ruler"); ru.textContent = r2.respects ? T("是", "yes") : T("否", "no"); ru.className = "v " + (r2.respects ? "pos" : "neg");
    $("ib-st-cost").textContent = fmt(sim.avgCost);
  }

  // ---------- 事件 ----------
  const bind = (id, key, store, fmtFn) => {
    const el = $(id);
    el.addEventListener("input", () => {
      store[key] = +el.value;
      $(id + "-v").textContent = fmtFn ? fmtFn(store[key]) : String(store[key]);
      paintAll();
    });
  };
  bind("ib-M", "M", s1); bind("ib-A", "A", s1); bind("ib-w", "w", s1); bind("ib-theft", "theft", s1); bind("ib-w0", "w0", s1);
  bind("ib-delta", "delta", s1, (v) => v.toFixed(2)); bind("ib-share", "share", s1, (v) => v.toFixed(2)); bind("ib-court", "court", s1, (v) => v.toFixed(2)); bind("ib-cc", "courtCost", s1);
  bind("ib-N", "N", s2); bind("ib-theta", "theta", s2, (v) => v.toFixed(2)); bind("ib-c", "c", s2); bind("ib-b", "b", s2); bind("ib-G", "G", s2); bind("ib-L", "L", s2); bind("ib-phi", "phi", s2, (v) => v.toFixed(2));

  $("ib-law").addEventListener("click", () => { s1.law = !s1.law; $("ib-law").classList.toggle("active", s1.law); paintAll(); });

  root.querySelectorAll("#ib-tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = +b.dataset.tab;
    root.querySelectorAll("#ib-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    $("ib-tab1").style.display = tab === 1 ? "" : "none";
    $("ib-tab2").style.display = tab === 2 ? "" : "none";
  }));

  paintAll();
}
