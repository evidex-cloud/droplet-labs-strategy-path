// 交互演示：真有人玩纳什吗？三页沙盘——
// ① 预测实验室：选一个经典博弈，对比纳什预测、行为模型（认知层级 τ / 量子反应 λ）的实时计算值与示意性的实验均值，拖"学习轮数"看谁往纳什走；
// ② 认识论阶梯：勾选假设，看哪一个解概念被证成（未被占优 → 可理性化 → 相关均衡 → 两人纳什 → n 人纳什）；
// ③ 无遗憾学习：两个遗憾匹配学习者（哈特–马斯-科莱尔 2000）对局 500–50000 轮，检查经验联合分布离相关均衡 / 纳什均衡有多远。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const fmt = (x, d = 1) => (Number.isFinite(x) ? (Number.isInteger(x) ? String(x) : x.toFixed(d)) : "–");
  const pct = (x) => (x * 100).toFixed(0) + "%";

  // ───────────────────────── 页一：博弈定义 ─────────────────────────
  // 每个博弈：actions、纳什值、单位、量程、payoff 函数（对称：u(a, f) = a 对 n−1 个 iid 按 f 行动的对手的期望收益）
  const games = {
    beauty: {
      name: T("猜数字 p = 2/3", "Beauty contest p = 2/3"),
      unit: T("平均猜测", "mean guess"), lo: 0, hi: 100, nash: 0, scale: 0.1, learns: true,
      lab: (t) => 36 * Math.pow(0.65, t), labSrc: T("内格尔 1995：首轮均值约 36，逐轮下降", "Nagel 1995: round-1 mean roughly 36, falling each round"),
      note: T("可理性化集合只有 {0}，但人只想 1–2 步；反馈让平均数逐轮向 0 滑。", "The rationalizable set is {0}, but people think 1–2 steps; feedback slides the mean toward 0 round by round."),
    },
    td5: {
      name: T("旅行者困境 R = 5", "Traveler's dilemma R = 5"),
      unit: T("平均报数", "mean claim"), lo: 80, hi: 200, nash: 80, scale: 0.1, learns: false, R: 5,
      lab: () => 185, labSrc: T("戈里–霍尔特 2001：约 80% 报 195–200", "Goeree & Holt 2001: roughly 80% claim 195–200"),
      note: T("报 200 比报 80 几乎不亏，噪声把大家推到 190 附近；多轮后行为向 QRE 而非纳什收敛（卡普拉等 1999）。", "Claiming 200 instead of 80 costs almost nothing, so noise pushes everyone near 190; with rounds, play converges toward QRE, not Nash (Capra et al. 1999)."),
    },
    td80: {
      name: T("旅行者困境 R = 80", "Traveler's dilemma R = 80"),
      unit: T("平均报数", "mean claim"), lo: 80, hi: 200, nash: 80, scale: 0.1, learns: true, R: 80,
      lab: (t) => 80 + 8 * Math.pow(0.8, t), labSrc: T("戈里–霍尔特 2001（R = 180 版）：约 80% 报 80", "Goeree & Holt 2001 (R = 180 version): roughly 80% claim 80"),
      note: T("同一个纳什预测，惩罚一大，噪声被压制，三者一起塌到 80。", "Same Nash prediction; with a large penalty the noise is suppressed and all three collapse to 80."),
    },
    mp: {
      name: T("非对称猜硬币", "Asymmetric matching pennies"),
      unit: T("行玩家选“上”", "Row plays Top"), lo: 0, hi: 1, nash: 0.5, scale: 0.05, learns: true, isPct: true,
      lab: (t) => 0.5 + 0.46 * Math.pow(0.97, t), labSrc: T("戈里–霍尔特 2001：行 96% 选上（对称版 48%）", "Goeree & Holt 2001: Row plays Top 96% (48% in the symmetric version)"),
      note: T("纳什说行玩家的混合只由列玩家的收益决定，320 与 80 无关；人对 320 反应强烈。", "Nash says Row's mix depends only on Column's payoffs, so 320 vs 80 should not matter; people react strongly to the 320."),
    },
    ult: {
      name: T("最后通牒", "Ultimatum"),
      unit: T("平均出价占比", "mean offer share"), lo: 0, hi: 0.5, nash: 0, scale: 1, learns: false, isPct: true,
      lab: () => 0.4, labSrc: T("居特等 1982 及后续：平均约 40%，众数 50%", "Güth et al. 1982 and successors: mean roughly 40%, mode 50%"),
      note: T("QRE 把出价推到约 20%，认知层级几乎推不动——剩下的差距是公平偏好（阶段 9.1）。", "QRE lifts offers to about 20%; cognitive hierarchy barely moves them — the remaining gap is fairness (Stage 9.1)."),
    },
    pg: {
      name: T("公共品（4 人，MPCR 0.4）", "Public goods (4 players, MPCR 0.4)"),
      unit: T("平均投入 / 20", "mean contribution / 20"), lo: 0, hi: 20, nash: 0, scale: 1, learns: true,
      lab: (t) => 2 + 8 * Math.pow(0.85, t), labSrc: T("莱迪亚德 1995 综述：首轮约 40–60%，十轮后约 10%", "Ledyard 1995 survey: round 1 roughly 40–60%, roughly 10% by round 10"),
      note: T("投 0 是占优策略，人却先投一半再逐轮减少；一“重启”又弹回。", "Contributing 0 is dominant, yet people start at half and decay; a restart bounces it back up."),
    },
    me: {
      name: T("最小努力协调（14 人）", "Minimum-effort coordination (14 players)"),
      unit: T("平均努力 1–7", "mean effort 1–7"), lo: 1, hi: 7, nash: null, nashLabel: T("1–7 皆可（7 个均衡）", "any of 1–7 (7 equilibria)"), scale: 10, learns: true, n: 14,
      lab: (t) => 1.2 + 3.3 * Math.pow(0.7, t), labSrc: T("范·海克等 1990：大组十轮内滑到 1", "Van Huyck et al. 1990: large groups slide to 1 within ten rounds"),
      note: T("纳什不给点预测；QRE 在大组里选出最差的均衡 1——与数据一致。", "Nash gives no point prediction; in large groups QRE selects the worst equilibrium, 1 — matching the data."),
    },
  };

  // 对称博弈的期望收益 u(a, f)：f 为其他玩家（iid）的行动分布，acts 为行动数组
  function symGame(key, g) {
    if (key === "beauty") {
      const acts = []; for (let x = 0; x <= 100; x++) acts.push(x);
      // 均场近似：目标 = (2/3) × 对手均值；收益 = −|x − 目标|
      return { acts, u: (a, f) => { let m = 0; acts.forEach((x, j) => { m += x * f[j]; }); return -Math.abs(a - (2 / 3) * m); }, agg: (f) => acts.reduce((s, x, j) => s + x * f[j], 0) };
    }
    if (key === "td5" || key === "td80") {
      const acts = []; for (let x = 80; x <= 200; x++) acts.push(x);
      const R = g.R;
      return { acts, u: (a, f) => acts.reduce((s, y, j) => s + f[j] * (a < y ? a + R : a > y ? y - R : a), 0), agg: (f) => acts.reduce((s, x, j) => s + x * f[j], 0) };
    }
    if (key === "pg") {
      const acts = []; for (let c = 0; c <= 20; c++) acts.push(c);
      // 自己投 c：净效果 −0.6c（他人投入只加常数），常数取他人期望投入 × 0.4 × 3
      return { acts, u: (a, f) => { let m = 0; acts.forEach((c, j) => { m += c * f[j]; }); return 20 - a + 0.4 * (a + 3 * m); }, agg: (f) => acts.reduce((s, c, j) => s + c * f[j], 0) };
    }
    if (key === "me") {
      const acts = [1, 2, 3, 4, 5, 6, 7], n = g.n;
      // E[min(e, 其他 13 人的最小值)] = Σ_{k≤e} P(所有其他人 ≥ k) = Σ_{k≤e} S(k)^(n−1)
      return { acts, u: (a, f) => { let exp = 0; for (let k = 1; k <= a; k++) { let S = 0; for (let j = k - 1; j < 7; j++) S += f[j]; exp += Math.pow(S, n - 1); } return 0.2 * exp - 0.1 * a + 0.6; }, agg: (f) => acts.reduce((s, e, j) => s + e * f[j], 0) };
    }
    return null;
  }

  // 对称 logit-QRE：f ∝ exp(λ·u(a,f))，阻尼迭代
  function qreSym(G, lam) {
    const n = G.acts.length; let f = new Array(n).fill(1 / n);
    for (let it = 0; it < 400; it++) {
      const u = G.acts.map((a) => G.u(a, f)); const mx = Math.max(...u);
      let g = u.map((v) => Math.exp(lam * (v - mx))); const Z = g.reduce((s, v) => s + v, 0); g = g.map((v) => v / Z);
      let diff = 0; f = f.map((v, j) => { const nv = 0.6 * v + 0.4 * g[j]; diff += Math.abs(nv - v); return nv; });
      if (diff < 1e-7) break;
    }
    return f;
  }
  // 泊松认知层级（对称）：k 级对 0..k−1 级的归一化混合做最优反应
  function chSym(G, tau, K = 8) {
    const n = G.acts.length; const w = []; let s = 0;
    for (let k = 0; k <= K; k++) { const p = Math.exp(-tau) * Math.pow(tau, k) / fact(k); w.push(p); s += p; }
    const wn = w.map((p) => p / s);
    const dists = [new Array(n).fill(1 / n)];
    for (let k = 1; k <= K; k++) {
      const mix = new Array(n).fill(0); let ws = 0;
      for (let j = 0; j < k; j++) { ws += wn[j]; dists[j].forEach((v, i) => { mix[i] += wn[j] * v; }); }
      const f = mix.map((v) => v / ws);
      const u = G.acts.map((a) => G.u(a, f)); const mx = Math.max(...u);
      const best = u.map((v) => (v >= mx - 1e-9 ? 1 : 0)); const bs = best.reduce((x, y) => x + y, 0);
      dists.push(best.map((v) => v / bs));
    }
    const out = new Array(n).fill(0); dists.forEach((d, k) => d.forEach((v, i) => { out[i] += wn[k] * v; }));
    return out;
  }
  const fact = (k) => (k <= 1 ? 1 : k * fact(k - 1));

  // 非对称猜硬币：行 A、列 B；QRE 用二分法求不动点（阻尼迭代会震荡）
  const MP_A = [[320, 40], [40, 80]], MP_B = [[40, 80], [80, 40]];
  const sig = (x) => 1 / (1 + Math.exp(-x));
  function qreMP(lam) {
    const qOf = (p) => sig(lam * ((p * MP_B[0][0] + (1 - p) * MP_B[1][0]) - (p * MP_B[0][1] + (1 - p) * MP_B[1][1])));
    const pOf = (q) => sig(lam * ((q * MP_A[0][0] + (1 - q) * MP_A[0][1]) - (q * MP_A[1][0] + (1 - q) * MP_A[1][1])));
    let lo = 0, hi = 1;
    for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (pOf(qOf(mid)) - mid > 0) lo = mid; else hi = mid; }
    const p = (lo + hi) / 2; return { p, q: qOf(p) };
  }
  function chMP(tau, K = 8) {
    const w = []; let s = 0; for (let k = 0; k <= K; k++) { const v = Math.exp(-tau) * Math.pow(tau, k) / fact(k); w.push(v); s += v; }
    const wn = w.map((v) => v / s);
    const P = [0.5], Q = [0.5]; // 各级行玩家选上的概率、列玩家选左的概率
    for (let k = 1; k <= K; k++) {
      let ws = 0, pm = 0, qm = 0; for (let j = 0; j < k; j++) { ws += wn[j]; pm += wn[j] * P[j]; qm += wn[j] * Q[j]; }
      pm /= ws; qm /= ws;
      const uT = qm * MP_A[0][0] + (1 - qm) * MP_A[0][1], uB = qm * MP_A[1][0] + (1 - qm) * MP_A[1][1];
      const vL = pm * MP_B[0][0] + (1 - pm) * MP_B[1][0], vR = pm * MP_B[0][1] + (1 - pm) * MP_B[1][1];
      P.push(uT > uB ? 1 : uT < uB ? 0 : 0.5); Q.push(vL > vR ? 1 : vL < vR ? 0 : 0.5);
    }
    let p = 0, q = 0; P.forEach((v, k) => { p += wn[k] * v; q += wn[k] * Q[k]; });
    return { p, q };
  }
  // 最后通牒：分 10，出价 s ∈ {0,1,…,5}；QRE 里回应者以 logit 概率接受，提议者对期望收益做 logit
  function qreUlt(lam) {
    const offers = [0, 1, 2, 3, 4, 5];
    const acc = offers.map((s) => sig(lam * s)); // 接受得 s，拒绝得 0
    const eu = offers.map((s, i) => (10 - s) * acc[i]); const mx = Math.max(...eu);
    let g = eu.map((v) => Math.exp(lam * (v - mx))); const Z = g.reduce((a, b) => a + b, 0);
    return offers.reduce((m, s, i) => m + s * g[i] / Z, 0) / 10;
  }
  function chUlt(tau) { return Math.exp(-tau) * 0.25; } // 0 级均匀出价 0–50%（均值 25%），1 级以上出 0

  // ───────────────────────── 页三：遗憾匹配 ─────────────────────────
  const presets3 = {
    shapley: { name: T("沙普利 3×3 循环博弈", "Shapley 3×3 cycling game"), A: [[0, 0, 1], [1, 0, 0], [0, 1, 0]], B: [[0, 1, 0], [0, 0, 1], [1, 0, 0]], nash: T("唯一纳什：各 1/3（收益 1/3）", "unique Nash: 1/3 each (payoff 1/3)") },
    chicken: { name: T("胆小鬼博弈", "Chicken"), A: [[2, 1], [3, 0]], B: [[2, 3], [1, 0]], nash: T("两个纯纳什 + 混合 50/50（收益 1.5）", "two pure Nash + mixed 50/50 (payoff 1.5)") },
    pd: { name: T("囚徒困境", "Prisoner's dilemma"), A: [[3, 0], [5, 1]], B: [[3, 5], [0, 1]], nash: T("唯一纳什：(背叛, 背叛)", "unique Nash: (Defect, Defect)") },
    pennies: { name: T("猜硬币", "Matching pennies"), A: [[1, -1], [-1, 1]], B: [[-1, 1], [1, -1]], nash: T("唯一纳什：混合 50/50", "unique Nash: mixed 50/50") },
    bos: { name: T("性别之战", "Battle of the sexes"), A: [[2, 0], [0, 1]], B: [[1, 0], [0, 2]], nash: T("两个纯纳什 + 一个混合", "two pure Nash + one mixed") },
  };

  // ───────────────────────── 状态 ─────────────────────────
  let tab = 1;
  let game = "td5", model = "qre", lam = 1.0, tau = 1.5, rounds = 0;
  const assume = { a: true, b: true, c: true, d: false, e: true, f: false, g: false }; let nPlayers = 2;
  let p3 = "shapley", A3 = presets3.shapley.A.map((r) => [...r]), B3 = presets3.shapley.B.map((r) => [...r]), rm = null, rounds3 = 5000;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🔬 纳什证据探索器：什么时候人（和机器）会走到均衡", "🔬 Nash evidence explorer: when people (and machines) reach equilibrium")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="ne-tabs">
          <button class="on" data-tab="1">${T("① 预测实验室", "① Predict the lab")}</button>
          <button data-tab="2">${T("② 认识论阶梯", "② Epistemic ladder")}</button>
          <button data-tab="3">${T("③ 无遗憾学习", "③ No-regret learning")}</button>
        </div>
      </div>
      <div id="ne-page"></div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("纳什预测", "Nash")}</div><div class="v" id="ne-s-nash">–</div></div>
        <div class="stat"><div class="k">${T("行为模型", "Model")}</div><div class="v acc" id="ne-s-model">–</div></div>
        <div class="stat"><div class="k">${T("实验均值（示意）", "Lab (illustrative)")}</div><div class="v" id="ne-s-lab">–</div></div>
        <div class="stat"><div class="k">${T("被证成的概念", "Concept justified")}</div><div class="v" id="ne-s-concept">–</div></div>
        <div class="stat"><div class="k">${T("学习收敛到", "Converged to")}</div><div class="v" id="ne-s-conv">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "先选 <strong>旅行者困境 R = 5</strong>：纳什钉在 80，QRE 预测和真人都在 190 附近；再切到 <strong>R = 80</strong>，三根条一起塌到 80——纳什没错，它是条件性的。第二页把“猜测是相互知识”勾掉，看纳什怎么退回可理性化；第三页跑沙普利博弈，看两个不懂博弈论的学习者停在相关均衡、而不是纳什。",
        "Start with the <strong>traveler's dilemma, R = 5</strong>: Nash sits at 80 while both the QRE prediction and real people sit near 190; then flip to <strong>R = 80</strong> and all three bars collapse to 80 together — Nash is not wrong, it is conditional. On tab 2, untick “conjectures are mutually known” and watch Nash fall back to rationalizability; on tab 3, run the Shapley game and watch two learners who know no game theory settle on a correlated equilibrium, not Nash."
      )}</p>
    </div>`;

  const page = root.querySelector("#ne-page");
  const setStat = (id, v, cls) => { const el = root.querySelector(id); el.textContent = v; el.className = "v" + (cls ? " " + cls : ""); };

  // ───────────────────────── 页一渲染 ─────────────────────────
  function renderTab1() {
    page.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("选一个经典博弈", "Pick a classic game")}</label>
        <div class="demo-btns" id="ne-games">${Object.entries(games).map(([k, g]) => `<button class="demo-btn ${k === game ? "active" : ""}" data-game="${k}">${g.name}</button>`).join("")}</div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("行为模型", "Behavioral model")}</label>
          <div class="demo-seg" id="ne-model">
            <button class="${model === "qre" ? "on" : ""}" data-model="qre">${T("量子反应均衡 QRE", "Quantal response (QRE)")}</button>
            <button class="${model === "ch" ? "on" : ""}" data-model="ch">${T("认知层级 CH", "Cognitive hierarchy (CH)")}</button>
          </div>
          <div id="ne-param" style="margin-top:10px">
            <label class="demo-label" id="ne-param-lab"></label>
            <input class="demo-slider" type="range" id="ne-param-in" />
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("学习轮数（有反馈的重复对局）=", "Learning rounds (repeated play with feedback) =")} <b id="ne-rounds-v">${rounds}</b></label>
          <input class="demo-slider" type="range" min="0" max="20" step="1" value="${rounds}" id="ne-rounds" />
          <div class="demo-out-sm" id="ne-rounds-note"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label" id="ne-bars-lab"></label>
        <div id="ne-bars"></div>
        <div class="demo-log" id="ne-log1"></div>
      </div>`;
    page.querySelectorAll("[data-game]").forEach((b) => b.addEventListener("click", () => { game = b.dataset.game; renderTab1(); }));
    page.querySelectorAll("[data-model]").forEach((b) => b.addEventListener("click", () => { model = b.dataset.model; renderTab1(); }));
    const pin = page.querySelector("#ne-param-in");
    if (model === "qre") { pin.min = 0; pin.max = 3; pin.step = 0.05; pin.value = lam; } else { pin.min = 0; pin.max = 4; pin.step = 0.1; pin.value = tau; }
    pin.addEventListener("input", () => { if (model === "qre") lam = +pin.value; else tau = +pin.value; compute1(); });
    page.querySelector("#ne-rounds").addEventListener("input", (e) => { rounds = +e.target.value; compute1(); });
    compute1();
  }

  function compute1() {
    const g = games[game];
    const mult = g.learns ? 1 + rounds / 4 : 1; // 经验提高 λ（更接近理性）与 τ（想得更深）
    const lamE = lam * mult * g.scale, tauE = tau * mult;
    page.querySelector("#ne-param-lab").innerHTML = model === "qre"
      ? `${T("理性程度 λ（相对该博弈的收益量程）=", "Rationality λ (relative to the game's payoff scale) =")} <b>${lam.toFixed(2)}</b>${rounds > 0 && g.learns ? T("，经验后有效 λ ×", ", effective λ after experience ×") + mult.toFixed(2) : ""}`
      : `${T("平均思考深度 τ（泊松）=", "Average depth τ (Poisson) =")} <b>${tau.toFixed(1)}</b>${rounds > 0 && g.learns ? T("，经验后有效 τ ×", ", effective τ after experience ×") + mult.toFixed(2) : ""}`;
    page.querySelector("#ne-rounds-v").textContent = rounds;
    page.querySelector("#ne-rounds-note").textContent = g.learns
      ? T("这个博弈里学习把行为推向纳什（示意曲线按文献方向设定）。", "In this game learning pushes behavior toward Nash (illustrative curve follows the literature's direction).")
      : T("这个博弈里学习不把行为推向纳什：多轮后停在 QRE / 公平的位置。", "In this game learning does not push behavior toward Nash: play settles at the QRE / fairness position.");

    let modelV, detail = "";
    if (game === "mp") {
      const r = model === "qre" ? qreMP(lamE) : chMP(tauE); modelV = r.p;
      detail = T("模型同时给出列玩家选“右”的概率 ", "The model also gives Column's probability of Right: ") + pct(1 - r.q) + T("（纳什 87.5%，真人约 84%）。", " (Nash 87.5%, people roughly 84%).");
    } else if (game === "ult") {
      modelV = model === "qre" ? qreUlt(lamE) : chUlt(tauE);
      detail = model === "qre" ? T("回应者以 logit 概率拒绝低出价，提议者因此多给一点。", "The responder rejects low offers with logit probability, so the proposer offers a bit more.") : T("1 级以上的提议者面对“随机接受”的 0 级回应者，最优出价是 0。", "Level-1 and higher proposers facing a randomly accepting level-0 responder offer 0.");
    } else {
      const G = symGame(game, g); const f = model === "qre" ? qreSym(G, lamE) : chSym(G, tauE); modelV = G.agg(f);
      if (game === "beauty" && model === "ch") detail = T("0 级均值 50 → 1 级 33.3 → 2 级对混合再乘 2/3……按泊松权重平均。", "Level 0 averages 50 → level 1 picks 33.3 → level 2 takes 2/3 of the mix… averaged with Poisson weights.");
      if (game === "me") detail = T("QRE 里 13 个对手中只要一人手抖选低，努力就白费，所以高努力的期望收益被拉低。", "In QRE one trembling hand among 13 opponents wastes your effort, so high effort's expected payoff is dragged down.");
    }
    const labV = g.lab(rounds);
    const nashV = g.nash;
    const disp = (v) => (v == null ? g.nashLabel : g.isPct ? pct(v) : fmt(v, 1));
    const bar = (lab, v, color) => {
      const w = v == null ? 0 : Math.max(0, Math.min(1, (v - g.lo) / (g.hi - g.lo))) * 100;
      return `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${w.toFixed(1)}%;background:${color}"></div></div><span class="val">${disp(v)}</span></div>`;
    };
    page.querySelector("#ne-bars-lab").textContent = `${g.name}${T("：", ": ")}${g.unit}${T("（量程 ", " (range ")}${g.isPct ? pct(g.lo) + "–" + pct(g.hi) : g.lo + "–" + g.hi}${T("）", ")")}`;
    page.querySelector("#ne-bars").innerHTML = bar(T("纳什", "Nash"), nashV, "var(--red)") + bar(model === "qre" ? "QRE" : "CH", modelV, "var(--orange)") + bar(T("实验（示意）", "Lab (illustr.)"), labV, "var(--blue)");
    const gapModel = nashV == null ? null : Math.abs(modelV - labV), gapNash = nashV == null ? null : Math.abs(nashV - labV);
    const lines = [];
    lines.push(`<div>${T("实验来源：", "Lab source: ")}${g.labSrc}${T("——数值为示意，不是精确统计。", " — values are illustrative, not exact statistics.")}</div>`);
    lines.push(`<div>${g.note}</div>`);
    if (detail) lines.push(`<div>${detail}</div>`);
    if (gapModel != null) {
      const range = g.hi - g.lo;
      if (gapNash / range < 0.08) lines.push(`<div class="ok">${T("纳什在这里是好的点预测：与实验均值的差距只有量程的 ", "Nash is a good point prediction here: it misses the lab mean by only ")}${pct(gapNash / range)}${T("。", " of the range.")}</div>`);
      else if (gapModel < gapNash) lines.push(`<div class="warn">${T("纳什偏离实验均值 ", "Nash misses the lab mean by ")}${pct(gapNash / range)}${T(" 的量程；行为模型把差距缩到 ", " of the range; the behavioral model narrows it to ")}${pct(gapModel / range)}${T("。", ".")}</div>`);
      else lines.push(`<div class="bad">${T("行为模型在这个参数下也不比纳什更接近实验——试着调 λ / τ，或者承认还需要社会偏好。", "At these parameters the behavioral model is no closer than Nash — adjust λ / τ, or admit that social preferences are needed.")}</div>`);
    } else lines.push(`<div class="warn">${T("多重均衡：纳什不给点预测，只能问“会选到哪一个”。", "Multiple equilibria: Nash offers no point prediction, only the question of which one gets selected.")}</div>`);
    page.querySelector("#ne-log1").innerHTML = lines.join("");
    setStat("#ne-s-nash", disp(nashV));
    setStat("#ne-s-model", disp(modelV), "acc");
    setStat("#ne-s-lab", disp(labV));
  }

  // ───────────────────────── 页二渲染 ─────────────────────────
  const assumptions = [
    ["a", T("每个玩家都理性（给定信念做最优反应）", "Each player is rational (best-responds to some belief)")],
    ["b", T("收益函数是相互知识", "Payoff functions are mutually known")],
    ["c", T("理性是相互知识（我知道你理性，你知道我理性）", "Rationality is mutually known (I know you are rational, you know I am)")],
    ["d", T("理性是共同知识（我知道你知道我知道……）", "Rationality is common knowledge (I know you know I know…)")],
    ["e", T("猜测是相互知识（我知道你对我的看法，反之亦然）", "Conjectures are mutually known (I know what you think I'll do, and vice versa)")],
    ["f", T("共同先验", "Common prior")],
    ["g", T("猜测是共同知识", "Conjectures are common knowledge")],
  ];
  function renderTab2() {
    page.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("勾选你愿意假设的条件", "Tick the assumptions you are willing to make")}</label>
          <div id="ne-assume">${assumptions.map(([k, t]) => `<div style="margin:6px 0"><label><input type="checkbox" data-as="${k}" ${assume[k] ? "checked" : ""}/> ${t}</label></div>`).join("")}</div>
          <div style="margin-top:10px"><span class="demo-label">${T("玩家人数", "Number of players")}</span>
            <div class="demo-seg" id="ne-n"><button class="${nPlayers === 2 ? "on" : ""}" data-n="2">${T("2 人", "2 players")}</button><button class="${nPlayers === 3 ? "on" : ""}" data-n="3">${T("n ≥ 3", "n ≥ 3")}</button></div></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("哪个解概念被证成（奥曼–布兰登伯格 1995；奥曼 1987；伯恩海姆／皮尔斯 1984）", "Which solution concept is justified (Aumann–Brandenburger 1995; Aumann 1987; Bernheim / Pearce 1984)")}</label>
          <div class="demo-log" id="ne-log2"></div>
        </div>
      </div>
      <div class="demo-block"><div id="ne-table2"></div></div>`;
    page.querySelectorAll("[data-as]").forEach((cb) => cb.addEventListener("change", () => { assume[cb.dataset.as] = cb.checked; compute2(); }));
    page.querySelectorAll("[data-n]").forEach((b) => b.addEventListener("click", () => { nPlayers = +b.dataset.n; page.querySelectorAll("[data-n]").forEach((x) => x.classList.toggle("on", x === b)); compute2(); }));
    compute2();
  }
  function compute2() {
    const A = { ...assume };
    if (A.d) A.c = true; if (A.g) A.e = true; // 共同知识蕴含相互知识
    const concepts = [
      { key: "und", name: T("未被占优的策略", "Undominated strategies"), need: ["a"], ok: A.a },
      { key: "two", name: T("两步迭代剔除", "Two rounds of iterated elimination"), need: ["a", "b", "c"], ok: A.a && A.b && A.c },
      { key: "rat", name: T("可理性化策略", "Rationalizable strategies"), need: ["a", "b", "d"], ok: A.a && A.b && A.d },
      { key: "ce", name: T("相关均衡", "Correlated equilibrium"), need: ["a", "b", "d", "f"], ok: A.a && A.b && A.d && A.f },
      { key: "nash2", name: T("纳什均衡（2 人，定理 A）", "Nash equilibrium (2 players, Thm A)"), need: ["a", "b", "c", "e"], ok: nPlayers === 2 && A.a && A.b && A.c && A.e },
      { key: "nashn", name: T("纳什均衡（n ≥ 3，定理 B）", "Nash equilibrium (n ≥ 3, Thm B)"), need: ["a", "b", "c", "f", "g"], ok: nPlayers === 3 && A.a && A.b && A.c && A.f && A.g },
    ];
    let best = null; for (const c of concepts) if (c.ok) best = c;
    const lines = [];
    if (!A.a) lines.push(`<div class="bad">${T("连理性都不假设：任何行动都可能，博弈论闭嘴。", "Without even rationality, anything goes — game theory has nothing to say.")}</div>`);
    else lines.push(`<div class="ok">${T("能证成的最强概念：", "Strongest concept justified: ")}<b>${best.name}</b></div>`);
    if (nPlayers === 2 && A.a && A.b && A.c && A.e) lines.push(`<div>${T("定理 A：两人博弈里，收益、理性、猜测三者是相互知识就够了——不需要共同知识、不需要共同先验。", "Theorem A: with two players, mutual knowledge of payoffs, rationality and conjectures suffices — no common knowledge, no common prior.")}</div>`);
    if (nPlayers === 3 && A.a && A.b && A.c && A.e && !(A.f && A.g)) lines.push(`<div class="warn">${T("n ≥ 3 时，猜测的相互知识不够：奥曼–布兰登伯格给出了反例。还需要共同先验 + 猜测的共同知识。", "With n ≥ 3, mutual knowledge of conjectures is not enough — Aumann and Brandenburger give a counterexample. You also need a common prior and common knowledge of conjectures.")}</div>`);
    if (A.a && A.b && A.d && A.f && !(best && best.key.startsWith("nash"))) lines.push(`<div>${T("共同先验 + 理性的共同知识 ⟹ 相关均衡（奥曼 1987）：不需要知道别人的猜测。这也是无遗憾学习自然到达的地方（第三页）。", "Common prior + common knowledge of rationality ⟹ correlated equilibrium (Aumann 1987): no knowledge of others' conjectures needed. It is also where no-regret learning naturally lands (tab 3).")}</div>`);
    if (A.a && A.d && !A.e && !A.f) lines.push(`<div>${T("理性是共同知识但猜测可能互相错：性别之战里一人看球一人看剧，各自都理性，结果不是均衡。", "Rationality is common knowledge but conjectures may be mutually wrong: in the battle of the sexes one goes to the football and one to the theater — both rational, not an equilibrium.")}</div>`);
    if (A.d && !assume.c) lines.push(`<div class="demo-out-sm">${T("（共同知识蕴含相互知识，已自动补上。）", "(Common knowledge implies mutual knowledge — filled in automatically.)")}</div>`);
    page.querySelector("#ne-log2").innerHTML = lines.join("");
    const head = assumptions.map(([k]) => `<th>${k}</th>`).join("");
    const rows = concepts.map((c) => `<tr><th>${c.name}</th>${assumptions.map(([k]) => `<td class="${c.ok && best && best.key === c.key ? "hl" : ""}">${c.need.includes(k) ? "✓" : ""}</td>`).join("")}<td class="${c.ok ? "hl" : ""}">${c.ok ? T("✓ 证成", "✓ justified") : "–"}</td></tr>`).join("");
    page.querySelector("#ne-table2").innerHTML = `<table class="pm"><tr><th>${T("概念 ＼ 需要的假设", "Concept \\ assumptions needed")}</th>${head}<th>${T("状态", "status")}</th></tr>${rows}</table><div class="demo-out-sm">${T("字母对应左侧列表：a 理性 · b 收益 · c 理性相互知识 · d 理性共同知识 · e 猜测相互知识 · f 共同先验 · g 猜测共同知识。", "Letters match the list: a rationality · b payoffs · c mutual knowledge of rationality · d common knowledge of rationality · e mutual knowledge of conjectures · f common prior · g common knowledge of conjectures.")}</div>`;
    setStat("#ne-s-concept", best ? best.name : T("任何行动", "anything"), best && best.key.startsWith("nash") ? "pos" : best && best.key === "ce" ? "acc" : "");
  }

  // ───────────────────────── 页三渲染 ─────────────────────────
  function renderTab3() {
    page.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("预设博弈（可直接改格子里的数字）", "Preset games (edit the cells directly)")}</label>
        <div class="demo-btns" id="ne-p3">${Object.entries(presets3).map(([k, p]) => `<button class="demo-btn ${k === p3 ? "active" : ""}" data-p3="${k}">${p.name}</button>`).join("")}</div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("收益矩阵（行玩家, 列玩家）", "Payoff matrix (Row, Column)")}</label>
          <div id="ne-m3"></div>
          <div style="margin-top:10px"><span class="demo-label">${T("轮数", "Rounds")}</span>
            <div class="demo-seg" id="ne-rounds3">${[500, 5000, 50000].map((n) => `<button class="${n === rounds3 ? "on" : ""}" data-r3="${n}">${n.toLocaleString()}</button>`).join("")}</div></div>
          <div class="demo-btns" style="margin-top:8px"><button class="demo-btn active" id="ne-run">${T("重跑遗憾匹配（新随机种子）", "Re-run regret matching (new random draw)")}</button></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("经验联合分布（跑完后，%；高亮 = 最常出现的格）", "Empirical joint distribution (after the run, %; highlight = most frequent cell)")}</label>
          <div id="ne-z3"></div>
          <div class="demo-log" id="ne-log3"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("离均衡有多远：相关均衡最大违反 ε_CE 与边际分布的纳什偏离 ε_Nash（按轮数）", "Distance from equilibrium: max correlated-equilibrium violation ε_CE and the marginals' Nash gap ε_Nash (by round)")}</label>
        <div id="ne-chart3"></div>
      </div>`;
    page.querySelectorAll("[data-p3]").forEach((b) => b.addEventListener("click", () => { p3 = b.dataset.p3; A3 = presets3[p3].A.map((r) => [...r]); B3 = presets3[p3].B.map((r) => [...r]); renderTab3(); }));
    page.querySelector("#ne-run").addEventListener("click", () => { run3(); });
    page.querySelectorAll("[data-r3]").forEach((b) => b.addEventListener("click", () => { rounds3 = +b.dataset.r3; page.querySelectorAll("[data-r3]").forEach((x) => x.classList.toggle("on", x === b)); run3(); }));
    paintMatrix3();
    run3();
  }
  function paintMatrix3() {
    const R = A3.length, C = A3[0].length;
    const rn = (i) => (R === 2 && p3 === "pd") ? [T("合作", "C"), T("背叛", "D")][i] : (R === 2 && p3 === "chicken") ? [T("让", "Swerve"), T("冲", "Straight")][i] : (en ? "R" : "行") + (i + 1);
    const cn = (j) => (C === 2 && p3 === "pd") ? [T("合作", "C"), T("背叛", "D")][j] : (C === 2 && p3 === "chicken") ? [T("让", "Swerve"), T("冲", "Straight")][j] : (en ? "C" : "列") + (j + 1);
    let h = `<table class="pm"><tr><th></th>${Array.from({ length: C }, (_, j) => `<th>${cn(j)}</th>`).join("")}</tr>`;
    for (let i = 0; i < R; i++) { h += `<tr><th>${rn(i)}</th>`; for (let j = 0; j < C; j++) h += `<td><input class="pm-in" data-i="${i}" data-j="${j}" data-p="0" value="${A3[i][j]}" aria-label="row payoff"/>, <input class="pm-in" data-i="${i}" data-j="${j}" data-p="1" value="${B3[i][j]}" aria-label="column payoff"/></td>`; h += "</tr>"; }
    page.querySelector("#ne-m3").innerHTML = h + "</table>";
    page.querySelectorAll("#ne-m3 input").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value); if (!isFinite(v)) return;
      const i = +inp.dataset.i, j = +inp.dataset.j; if (inp.dataset.p === "0") A3[i][j] = v; else B3[i][j] = v;
      page.querySelectorAll("[data-p3]").forEach((b) => b.classList.remove("active"));
      run3();
    }));
  }
  // 相关均衡最大违反：max_i max_{a,a'} Σ_{a_-i} z(a,a_-i)[u_i(a',a_-i) − u_i(a,a_-i)]
  function epsCE(z) {
    const R = A3.length, C = A3[0].length; let eps = 0;
    for (let a = 0; a < R; a++) for (let a2 = 0; a2 < R; a2++) { let s = 0; for (let j = 0; j < C; j++) s += z[a][j] * (A3[a2][j] - A3[a][j]); eps = Math.max(eps, s); }
    for (let b = 0; b < C; b++) for (let b2 = 0; b2 < C; b2++) { let s = 0; for (let i = 0; i < R; i++) s += z[i][b] * (B3[i][b2] - B3[i][b]); eps = Math.max(eps, s); }
    return eps;
  }
  function epsNash(z) {
    const R = A3.length, C = A3[0].length;
    const p = z.map((r) => r.reduce((s, v) => s + v, 0)), q = Array.from({ length: C }, (_, j) => z.reduce((s, r) => s + r[j], 0));
    let uA = 0, uB = 0; for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) { uA += p[i] * q[j] * A3[i][j]; uB += p[i] * q[j] * B3[i][j]; }
    let bestA = -Infinity, bestB = -Infinity;
    for (let i = 0; i < R; i++) { let s = 0; for (let j = 0; j < C; j++) s += q[j] * A3[i][j]; bestA = Math.max(bestA, s); }
    for (let j = 0; j < C; j++) { let s = 0; for (let i = 0; i < R; i++) s += p[i] * B3[i][j]; bestB = Math.max(bestB, s); }
    let tv = 0; for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) tv += Math.abs(z[i][j] - p[i] * q[j]);
    return { eps: Math.max(bestA - uA, bestB - uB), tv: tv / 2, p, q };
  }
  // 哈特–马斯-科莱尔 2000 的遗憾匹配（条件遗憾 + 惯性）：上一轮选了 j，则下一轮以 R(j,k)/μ 的概率改选 k，其余概率留在 j
  function run3() {
    const R = A3.length, C = A3[0].length, N = rounds3;
    const rng = (M) => { const f = M.flat(); return Math.max(...f) - Math.min(...f) || 1; };
    const muA = 1.05 * (R - 1) * rng(A3), muB = 1.05 * (C - 1) * rng(B3);
    const DA = Array.from({ length: R }, () => new Array(R).fill(0)), DB = Array.from({ length: C }, () => new Array(C).fill(0));
    const cnt = Array.from({ length: R }, () => new Array(C).fill(0));
    let i = Math.floor(Math.random() * R), j = Math.floor(Math.random() * C);
    const next = (D, last, mu, t, m) => {
      const p = new Array(m).fill(0); let s = 0;
      for (let k = 0; k < m; k++) if (k !== last) { p[k] = Math.max(D[last][k] / t, 0) / mu; s += p[k]; }
      p[last] = Math.max(0, 1 - s);
      let u = Math.random(); for (let k = 0; k < m; k++) { u -= p[k]; if (u <= 0) return k; } return last;
    };
    const hist = [], step = Math.max(1, Math.floor(N / 100));
    for (let t = 1; t <= N; t++) {
      cnt[i][j]++;
      for (let k = 0; k < R; k++) DA[i][k] += A3[k][j] - A3[i][j];
      for (let k = 0; k < C; k++) DB[j][k] += B3[i][k] - B3[i][j];
      if (t % step === 0) { const z = cnt.map((r) => r.map((v) => v / t)); hist.push([t, epsCE(z), epsNash(z).eps]); }
      const ni = next(DA, i, muA, t, R), nj = next(DB, j, muB, t, C); i = ni; j = nj;
    }
    const z = cnt.map((r) => r.map((v) => v / N));
    const eC = epsCE(z), nN = epsNash(z);
    const range = Math.max(...A3.flat(), ...B3.flat()) - Math.min(...A3.flat(), ...B3.flat()) || 1;
    // 联合分布表
    const mx = Math.max(...z.flat());
    let h = `<table class="pm"><tr><th></th>${Array.from({ length: C }, (_, j2) => `<th>${(en ? "C" : "列") + (j2 + 1)}</th>`).join("")}</tr>`;
    for (let i2 = 0; i2 < R; i2++) { h += `<tr><th>${(en ? "R" : "行") + (i2 + 1)}</th>`; for (let j2 = 0; j2 < C; j2++) h += `<td class="${z[i2][j2] >= mx - 1e-9 ? "hl" : ""}">${(z[i2][j2] * 100).toFixed(0)}</td>`; h += "</tr>"; }
    page.querySelector("#ne-z3").innerHTML = h + "</table>";
    rm = { eC, nN, range };
    const isCE = eC / range < 0.04, isNash = nN.eps / range < 0.04 && nN.tv < 0.08;
    const lines = [];
    lines.push(`<div>${T("参考纳什：", "Reference Nash: ")}${page.querySelector("[data-p3].active") ? presets3[p3].nash : T("（矩阵已改动，未重算）", "(matrix edited; not recomputed)")}</div>`);
    lines.push(`<div class="${isCE ? "ok" : "warn"}">${T("相关均衡最大违反 ε_CE = ", "Max correlated-equilibrium violation ε_CE = ")}${eC.toFixed(3)}${T("（占收益量程 ", " (")}${pct(eC / range)}${T("）", " of the payoff range)")}${isCE ? T(" —— 经验分布已落在相关均衡集合附近。", " — the empirical distribution is near the correlated-equilibrium set.") : T(" —— 还没到：遗憾匹配以 1/√t 的速度收敛，把轮数调到 5 万再看。", " — not there yet: regret matching converges at rate 1/√t; try 50,000 rounds.")}</div>`);
    lines.push(`<div class="${isNash ? "ok" : "bad"}">${T("边际分布的纳什偏离 ε_Nash = ", "Marginals' Nash gap ε_Nash = ")}${nN.eps.toFixed(3)}${T("；联合分布与“独立乘积”的总变差距离 = ", "; total-variation distance from the product of marginals = ")}${nN.tv.toFixed(2)}${isNash ? T(" —— 这里相关均衡恰好也是纳什。", " — here the correlated equilibrium happens to be Nash as well.") : T(" —— 行为是相关的：两人在“轮流”，不是各自独立随机。这不是纳什，但没人有遗憾。", " — play is correlated: the two take turns rather than randomizing independently. Not Nash, but nobody has regret.")}</div>`);
    lines.push(`<div>${T("行玩家边际：", "Row marginal: ")}${nN.p.map(pct).join(" / ")}${T("；列玩家边际：", "; Column marginal: ")}${nN.q.map(pct).join(" / ")}</div>`);
    page.querySelector("#ne-log3").innerHTML = lines.join("");
    const idx = (t) => Math.min(hist.length - 1, Math.max(0, Math.round(t / step) - 1));
    const ch = lineChart({ fns: [{ f: (t) => hist[idx(t)][1] / range, cls: "line" }, { f: (t) => hist[idx(t)][2] / range, cls: "line2" }], lo: step, hi: N, samples: hist.length - 1, xlabel: T("轮数", "round"), forceZero: true, uid: "nerm" });
    page.querySelector("#ne-chart3").innerHTML = chartBlock(ch, [["var(--orange)", T("ε_CE / 量程（相关均衡违反）", "ε_CE / range (correlated-eq. violation)")], ["var(--blue)", T("ε_Nash / 量程（边际分布的纳什偏离）", "ε_Nash / range (marginals' Nash gap)")]]);
    setStat("#ne-s-conv", isNash ? T("纳什（也是相关均衡）", "Nash (also correlated)") : isCE ? T("相关均衡，非纳什", "Correlated, not Nash") : T("尚未收敛", "not yet converged"), isNash ? "pos" : isCE ? "acc" : "neg");
  }

  // ───────────────────────── 切页 ─────────────────────────
  root.querySelectorAll("#ne-tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = +b.dataset.tab;
    root.querySelectorAll("#ne-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    if (tab === 1) renderTab1(); else if (tab === 2) renderTab2(); else renderTab3();
  }));
  renderTab1();
  // 让另外两页的统计格一开始就有值
  setStat("#ne-s-concept", T("（见第二页）", "(see tab 2)"));
  setStat("#ne-s-conv", T("（见第三页）", "(see tab 3)"));
}
