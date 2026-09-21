// 交互演示：智能体竞技场——四个沙盘，把“玩家是算法”时的博弈论亲手跑一遍。
// ① 重复囚徒困境竞技场：固定规则（以牙还牙、冷酷触发、永远背叛、永远合作）与学习者（有记忆的 Q 学习、无记忆的 ε-贪婪老虎机、
//    假设对手是 k−1 级的 k 级智能体）对打 300 轮，可编辑收益；“偏离测试”强制一次背叛，看对手有没有学会惩罚。
// ② 谈判机器人：鲁宾斯坦轮流出价 + 外部选择原则；廉价谈话开关与“锚定易感性”滑块——被锚定的“理性”机器人多付多少。
// ③ 定价智能体 + 审计：两个 Q 学习定价智能体（差异化伯特兰 q_i = 44 − 2p_i + p_j，c = 8），记忆开关、一比特“意图”通信开关；
//    训练后跑监管者的偏离测试，给出“合谋分数”。
// ④ 混合人群最后通牒：真人（有公平感）与智能体（深、无公平感）随机配对，拖动智能体占比看谁得谁失。
import { lineChart, chartBlock } from "./_chart.js";

// ───────────── 纯计算引擎（也导出，便于测试）─────────────
export function makeRng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
}

// ① 重复囚徒困境。动作 0 = 合作(C)，1 = 背叛(D)。pay = {T,R,P,S}。
export function pdPayoff(pay, a, b) {
  if (a === 0 && b === 0) return [pay.R, pay.R];
  if (a === 0 && b === 1) return [pay.S, pay.T];
  if (a === 1 && b === 0) return [pay.T, pay.S];
  return [pay.P, pay.P];
}

// 策略对象：{ act(hist, me), learn(myA, rivalA, myPay) }，hist 为 [ [aA,aB], ... ]，me = 0/1。
export function makeAgent(type, opt) {
  const { pay, delta, rnd, k } = opt;
  const last = (hist, who) => (hist.length ? hist[hist.length - 1][who] : null);
  if (type === "tft") return { type, act: (h, me) => (h.length ? last(h, 1 - me) : 0), learn() {}, frozen() {} };
  if (type === "allc") return { type, act: () => 0, learn() {}, frozen() {} };
  if (type === "alld") return { type, act: () => 1, learn() {}, frozen() {} };
  if (type === "grim") return { type, act: (h, me) => (h.some((r) => r[1 - me] === 1) ? 1 : 0), learn() {}, frozen() {} };
  if (type === "levelk") {
    // 0 级 = 复读机（重复对手上一手）。1 级对复读机的最优反应：耐心够就合作（δ ≥ (T−R)/(T−P)），否则背叛。
    // 2 级假设对手是 1 级（无条件），最优反应 = 永远背叛；3 级及以上对 2 级的最优反应仍是背叛。
    const dstar = (pay.T - pay.R) / (pay.T - pay.P);
    const lvl1 = delta >= dstar ? 0 : 1;
    if (k <= 0) return { type, act: (h, me) => (h.length ? last(h, 1 - me) : 0), learn() {}, frozen() {} };
    if (k === 1) return { type, act: () => lvl1, learn() {}, frozen() {} };
    return { type, act: () => 1, learn() {}, frozen() {} };
  }
  if (type === "bandit") {
    // 无记忆 ε-贪婪：只记两只“臂”的平均回报。
    const sum = [0, 0], n = [0, 0]; let eps = 0.3, t = 0, lastA = 0, frozen = false;
    return {
      type,
      act() { t++; if (!frozen) eps = Math.max(0.03, 0.3 * Math.exp(-t / 80)); const e = frozen ? 0 : eps;
        if (rnd() < e || (n[0] === 0 && n[1] === 0)) lastA = rnd() < 0.5 ? 0 : 1;
        else lastA = sum[0] / Math.max(1, n[0]) >= sum[1] / Math.max(1, n[1]) ? 0 : 1;
        return lastA; },
      learn(myA, rivalA, myPay) { if (frozen) return; sum[myA] += myPay; n[myA]++; },
      frozen() { frozen = true; },
    };
  }
  // Q 学习：状态 = 上一轮 (我, 对手) 的动作，共 4 个状态 + 1 个开局状态；γ = δ。
  const Q = new Float64Array(5 * 2); const optimistic = pay.R / (1 - Math.min(delta, 0.99));
  for (let i = 0; i < 10; i++) Q[i] = optimistic;
  const alpha = 0.05, tau = Math.max(40, (opt.rounds || 300) / 8); let t = 0, frozen = false, state = 4, lastA = 0;
  const greedy = (s) => (Q[s * 2] >= Q[s * 2 + 1] ? 0 : 1);
  return {
    type,
    act(h, me) { t++; state = h.length ? h[h.length - 1][me] * 2 + h[h.length - 1][1 - me] : 4;
      const eps = frozen ? 0 : Math.max(0.02, Math.exp(-t / tau));
      lastA = rnd() < eps ? (rnd() < 0.5 ? 0 : 1) : greedy(state); return lastA; },
    learn(myA, rivalA, myPay) { if (frozen) return; const ns = myA * 2 + rivalA; const best = Math.max(Q[ns * 2], Q[ns * 2 + 1]);
      Q[state * 2 + myA] += alpha * (myPay + delta * best - Q[state * 2 + myA]); },
    frozen() { frozen = true; },
    Q,
  };
}

export function runPD(typeA, typeB, pay, rounds, delta, seed, kA, kB) {
  const rnd = makeRng(seed);
  const A = makeAgent(typeA, { pay, delta, rnd, k: kA, rounds }), B = makeAgent(typeB, { pay, delta, rnd, k: kB, rounds });
  const hist = []; let payA = 0, payB = 0; const coopA = [], coopB = [];
  for (let t = 0; t < rounds; t++) {
    const a = A.act(hist, 0), b = B.act(hist, 1);
    const [pa, pb] = pdPayoff(pay, a, b);
    A.learn(a, b, pa); B.learn(b, a, pb);
    hist.push([a, b]); payA += pa; payB += pb; coopA.push(1 - a); coopB.push(1 - b);
  }
  // 偏离测试：冻结学习，再跑 16 轮，第 4 轮强制一方背叛，看另一方的反应；两个方向各做一次。
  A.frozen(); B.frozen();
  const DEV = 3;
  const devTest = (forced) => {
    const h2 = hist.slice(); const test = [];
    for (let t = 0; t < 16; t++) {
      const acts = [A.act(h2, 0), B.act(h2, 1)];
      if (t === DEV) acts[forced] = 1;
      h2.push(acts); test.push(acts);
    }
    const obs = 1 - forced;
    const before = test.slice(0, DEV).every((r) => r[obs] === 0);
    let punish = 0; for (let t = DEV + 1; t < test.length; t++) { if (test[t][obs] === 1) punish++; else break; }
    return { test, punish, alreadyD: !before };
  };
  const tests = [devTest(0), devTest(1)]; // tests[0]：强制甲背叛、观察乙；tests[1]：强制乙、观察甲
  return { hist, payA, payB, coopA, coopB, DEV, tests, rateA: coopA.reduce((x, y) => x + y, 0) / rounds, rateB: coopB.reduce((x, y) => x + y, 0) / rounds };
}

// ② 谈判：鲁宾斯坦 + 外部选择原则 + 锚定/廉价谈话（示意）。pie = 100，A 先出价。
export function bargain(o) {
  const { dA, dB, oA, oB, anchor, suscept, comm, claim } = o;
  const xA = (1 - dB) / (1 - dA * dB); // A 的鲁宾斯坦份额
  let a = xA, b = 1 - xA, binding = null;
  if (oA + oB > 1) return { fail: true };
  if (b < oB) { b = oB; a = 1 - oB; binding = "B"; }
  else if (a < oA) { a = oA; b = 1 - oA; binding = "A"; }
  const rationalB = b;
  // 廉价谈话：A 声称自己的外部选择是 claim；易感的 B 按 suscept 比例相信，把 A 的“外部选择”当成更高的。
  let bTalk = rationalB;
  if (comm) { const believed = oA + suscept * Math.max(0, claim - oA); const a2 = Math.max(a, believed); bTalk = Math.min(rationalB, 1 - a2); }
  // 锚定：A 开口要 anchor；B 对自己“该拿多少”的判断被拉向 1 − anchor。
  const anchored = (1 - suscept) * bTalk + suscept * Math.min(bTalk, 1 - anchor);
  const bFinal = Math.max(anchored, oB);
  return { fail: false, xA, a: 1 - bFinal, b: bFinal, rationalB, binding, loss: rationalB - bFinal };
}

// ③ 定价智能体：差异化伯特兰 q_i = 44 − 2p_i + p_j，c = 8；p_N = 20，p_M = 26。
export const MARKET = { a: 44, b: 2, d: 1, c: 8, pN: 20, pM: 26, piN: 288, piM: 324 };
export function profit(pi, pj) { const q = Math.max(0, MARKET.a - MARKET.b * pi + MARKET.d * pj); return (pi - MARKET.c) * q; }

export function trainPricing(o) {
  const { memory, comm, iters, seed } = o;
  const rnd = makeRng(seed);
  const K = 9; const grid = []; for (let i = 0; i < K; i++) grid.push(18 + i * 1.25); // 18 … 28
  const mid = (MARKET.pN + MARKET.pM) / 2;
  const nMem = memory ? K * K : 1, nSig = comm ? 2 : 1, nStates = nMem * nSig;
  const alpha = 0.15, gamma = memory ? 0.95 : 0, floor = memory ? 0 : 0.05; // 无记忆：明天不取决于今天，γ = 0 即多臂老虎机
  const Q = [new Float64Array(nStates * K), new Float64Array(nStates * K)];
  for (let i = 0; i < 2; i++) for (let ai = 0; ai < K; ai++) {
    let tot = 0; for (let t = 0; t < 60; t++) tot += profit(grid[ai], grid[Math.floor(rnd() * K)]);
    const v = tot / 60 / (1 - gamma); for (let s = 0; s < nStates; s++) Q[i][s * K + ai] = v;
  }
  const argmax = (q, off) => { let bi = 0, bv = -Infinity; for (let k = 0; k < K; k++) if (q[off + k] > bv) { bv = q[off + k]; bi = k; } return bi; };
  const beta = Math.log(1 / 0.002) / (iters * 0.75);
  let memState = 0; const acts = [0, 0]; const series = []; let acc = 0, accN = 0; const bucket = Math.max(50, Math.floor(iters / 160));
  const stateOf = (i, rivalSig) => memState * nSig + (comm ? rivalSig : 0);
  // 意图信号：我在“只看记忆”的状态下的贪婪价是否 ≥ 中点（一比特）。
  const intent = (i) => (comm ? (grid[argmax(Q[i], (memState * nSig) * K)] >= mid ? 1 : 0) : 0);
  for (let t = 0; t < iters; t++) {
    const eps = Math.max(floor, Math.exp(-beta * t));
    const sig = [intent(0), intent(1)];
    const st = [stateOf(0, sig[1]), stateOf(1, sig[0])];
    for (let i = 0; i < 2; i++) acts[i] = rnd() < eps ? Math.floor(rnd() * K) : argmax(Q[i], st[i] * K);
    const p = [grid[acts[0]], grid[acts[1]]]; const pi = [profit(p[0], p[1]), profit(p[1], p[0])];
    const nMemState = memory ? acts[0] * K + acts[1] : 0;
    memState = nMemState;
    const nsig = [intent(0), intent(1)];
    for (let i = 0; i < 2; i++) {
      const ns = memState * nSig + (comm ? nsig[1 - i] : 0);
      const off = st[i] * K + acts[i]; const best = gamma ? Q[i][ns * K + argmax(Q[i], ns * K)] : 0;
      Q[i][off] += alpha * (pi[i] + gamma * best - Q[i][off]);
    }
    acc += (p[0] + p[1]) / 2; accN++; if (accN === bucket) { series.push(acc / accN); acc = 0; accN = 0; }
  }
  const tail = series.slice(Math.floor(series.length * 0.85)); const conv = tail.reduce((x, y) => x + y, 0) / tail.length;
  // 监管者的偏离测试：贪婪策略，第 5 期强制甲降到纳什价，看乙的反应。
  const log = []; const DEV = 5, L = 20; let ms = memState;
  const devIdx = grid.reduce((bi, g, i) => (Math.abs(g - MARKET.pN) < Math.abs(grid[bi] - MARKET.pN) ? i : bi), 0);
  for (let t = 0; t < L; t++) {
    const sg = [0, 1].map((i) => (comm ? (grid[argmax(Q[i], (ms * nSig) * K)] >= mid ? 1 : 0) : 0));
    const ac = [0, 1].map((i) => argmax(Q[i], (ms * nSig + (comm ? sg[1 - i] : 0)) * K));
    if (t === DEV) ac[0] = devIdx;
    log.push([grid[ac[0]], grid[ac[1]]]);
    ms = memory ? ac[0] * K + ac[1] : 0;
  }
  const pre = log[DEV - 1][1]; let minRival = Infinity; for (let t = DEV + 1; t < Math.min(L, DEV + 5); t++) minRival = Math.min(minRival, log[t][1]);
  const depth = Math.max(0, pre - minRival);
  let recover = null; for (let t = DEV + 1; t < L; t++) if (Math.abs(log[t][0] - log[DEV - 1][0]) < 1e-9 && Math.abs(log[t][1] - log[DEV - 1][1]) < 1e-9) { recover = t - DEV; break; }
  const lift = Math.max(0, Math.min(1, (conv - MARKET.pN) / (MARKET.pM - MARKET.pN)));
  const pun = Math.max(0, Math.min(1, depth / 3));
  const score = Math.round(100 * (0.6 * lift + 0.4 * pun));
  return { grid, series, conv, log, DEV, depth, recover, pre, lift, score, bucket };
}

// ④ 混合人群最后通牒（分 100）。真人响应者：接受概率 F(x) = 1/(1+exp(−(x−30)/4))；真人提议者出 40。
// 智能体响应者：x ≥ 1 就接受。智能体提议者：知道人群占比 s，选使期望收益最大的 x。
export function ultimatumMix(s) {
  const F = (x) => 1 / (1 + Math.exp(-(x - 30) / 4));
  let bestX = 1, bestV = -1;
  for (let x = 1; x <= 60; x++) { const v = (100 - x) * (s * 1 + (1 - s) * F(x)); if (v > bestV) { bestV = v; bestX = x; } }
  const hx = 40; // 真人提议者
  // 期望收益（每人一半时间当提议者、一半当响应者；对手按人群占比抽）
  const acceptP = (x) => s * 1 + (1 - s) * F(x);
  const agentProp = (100 - bestX) * acceptP(bestX);
  const humanProp = (100 - hx) * acceptP(hx);
  const agentResp = s * bestX + (1 - s) * hx; // 智能体全接受
  const humanResp = s * bestX * F(bestX) + (1 - s) * hx * F(hx);
  const agent = (agentProp + agentResp) / 2, human = (humanProp + humanResp) / 2;
  const surplus = s * s * 100 + s * (1 - s) * (100 * F(bestX) + 100 * 1) + (1 - s) * (1 - s) * 100 * F(hx); // 简化：成交才有 100
  const rejectRate = (1 - s) * (s * (1 - F(bestX)) + (1 - s) * (1 - F(hx)));
  return { bestX, agent, human, surplus, rejectRate, hx };
}

// ───────────────────────── UI ─────────────────────────
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const f0 = (x) => Math.round(x).toString();
  const f1 = (x) => x.toFixed(1);
  const f2 = (x) => x.toFixed(2);
  const pct = (x) => Math.round(x * 100) + "%";

  let tab = "pd";
  const S1 = { A: "qlearn", B: "qlearn", pay: { T: 5, R: 3, P: 1, S: 0 }, rounds: 300, delta: 0.95, seed: 11, kA: 2, kB: 2, res: null };
  const S2 = { dA: 0.9, dB: 0.99, oA: 10, oB: 10, anchor: 0.8, suscept: 0.5, comm: false, claim: 60 };
  const S3 = { memory: true, comm: false, seed: 3, res: null };
  const S4 = { s: 0.3 };
  const stats = { coop: "–", split: "–", score: "–", share: "–" };

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🤖 智能体竞技场：学习者对打、谈判机器人、定价审计与混合人群", "🤖 The agent arena: learners head-to-head, negotiation bots, a pricing audit and a mixed population")}</div>
      <div class="demo-row" style="margin-bottom:10px">
        <div class="demo-seg" id="aa-tabs">
          <button data-tab="pd" class="on">${T("① 重复囚徒困境", "① Repeated PD")}</button>
          <button data-tab="neg">${T("② 谈判机器人", "② Negotiation bots")}</button>
          <button data-tab="price">${T("③ 定价智能体 + 审计", "③ Pricing agents + audit")}</button>
          <button data-tab="mix">${T("④ 混合人群", "④ Mixed population")}</button>
        </div>
      </div>
      <div id="aa-pane-pd"></div>
      <div id="aa-pane-neg" style="display:none"></div>
      <div id="aa-pane-price" style="display:none"></div>
      <div id="aa-pane-mix" style="display:none"></div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("① 合作率（甲 / 乙）", "① Cooperation rate (A / B)")}</div><div class="v acc" id="aa-st-coop">–</div></div>
        <div class="stat"><div class="k">${T("② 谈成的分法（甲 / 乙）", "② Negotiated split (A / B)")}</div><div class="v" id="aa-st-split">–</div></div>
        <div class="stat"><div class="k">${T("③ 合谋分数（0–100）", "③ Collusion score (0–100)")}</div><div class="v" id="aa-st-score">–</div></div>
        <div class="stat"><div class="k">${T("④ 智能体占比对真人收益的影响", "④ Effect of agent share on human payoff")}</div><div class="v" id="aa-st-share">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "先在第 ① 页让两个学习者（比如 Q 学习 vs Q 学习）打 300 轮，再点<strong>偏离测试</strong>：强制甲背叛一次，如果乙在接下来几轮背叛回去、然后恢复合作，你就完成了一次监管者式的合谋审计——它学会了惩罚。然后去第 ② 页，把乙的“锚定易感性”拉高、让甲开口要 80%，看这个本该拿到理性份额的机器人多付了多少；第 ③ 页把记忆关掉看合谋分数掉下来，再打开通信多跑几个种子——看一比特“意图”有没有让合谋更稳（在这个示意模型里不一定，文献里也还在争）。",
        "On tab ①, let two learners (say Q-learner vs Q-learner) play 300 rounds, then hit <strong>Deviation test</strong>: A is forced to defect once, and if B defects back for a few rounds and then returns to cooperation, you have just audited for collusion the way a regulator would — it learned to punish. Then go to tab ②, push B's anchoring susceptibility up and let A open at 80%, and watch a bot that should get its rational share overpay; on tab ③ switch memory off and see the collusion score fall, then switch communication on and run a few seeds — does one bit of “intent” make collusion steadier? (Not necessarily in this illustrative model, and the literature is still arguing.)"
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);
  const setStats = () => { $("aa-st-coop").textContent = stats.coop; $("aa-st-split").textContent = stats.split; $("aa-st-score").textContent = stats.score; $("aa-st-share").textContent = stats.share; };
  root.querySelectorAll("#aa-tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.tab;
    root.querySelectorAll("#aa-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    ["pd", "neg", "price", "mix"].forEach((t) => { $("aa-pane-" + t).style.display = t === tab ? "" : "none"; });
  }));

  // ═══════════ ① 重复囚徒困境 ═══════════
  const types = [
    ["qlearn", T("Q 学习（记上一轮）", "Q-learner (remembers last round)")],
    ["bandit", T("ε-贪婪老虎机（无记忆）", "ε-greedy bandit (no memory)")],
    ["levelk", T("k 级智能体", "Level-k agent")],
    ["tft", T("以牙还牙", "Tit for tat")],
    ["grim", T("冷酷触发", "Grim trigger")],
    ["alld", T("永远背叛", "Always defect")],
    ["allc", T("永远合作", "Always cooperate")],
  ];
  const typeName = (t) => types.find((x) => x[0] === t)[1];
  const btns = (who) => types.map(([k, n]) => `<button class="demo-btn ${S1[who] === k ? "active" : ""}" data-who="${who}" data-type="${k}">${n}</button>`).join("");
  $("aa-pane-pd").innerHTML = `
    <div class="demo-grid">
      <div class="demo-block">
        <label class="demo-label">${T("甲的类型", "Player A's type")}</label>
        <div class="demo-btns" id="aa-typesA">${btns("A")}</div>
        <label class="demo-label" style="margin-top:8px">${T("乙的类型", "Player B's type")}</label>
        <div class="demo-btns" id="aa-typesB">${btns("B")}</div>
        <label class="demo-label" style="margin-top:8px">${T("k 级智能体的 k（甲 / 乙）：", "Level k for level-k agents (A / B): ")}<b id="aa-k-v">${S1.kA} / ${S1.kB}</b></label>
        <div class="demo-row"><input class="demo-slider" type="range" min="1" max="3" step="1" value="${S1.kA}" id="aa-kA" /><input class="demo-slider" type="range" min="1" max="3" step="1" value="${S1.kB}" id="aa-kB" /></div>
        <label class="demo-label" style="margin-top:8px">${T("学习者的耐心 δ（Q 学习的 γ、k 级的贴现）= ", "Learners' patience δ (γ for Q-learning, discount for level-k) = ")}<b id="aa-d-v">${f2(S1.delta)}</b></label>
        <input class="demo-slider" type="range" min="0" max="0.99" step="0.01" value="${S1.delta}" id="aa-d" />
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("收益（可编辑；须 T > R > P > S）", "Payoffs (editable; need T > R > P > S)")}</label>
        <div id="aa-pm"></div>
        <label class="demo-label" style="margin-top:8px">${T("轮数", "Rounds")}</label>
        <div class="demo-seg" id="aa-rounds"><button data-r="300" class="on">300</button><button data-r="2000">2000</button><button data-r="10000">10000</button></div>
        <div class="demo-btns" style="margin-top:10px"><button class="demo-btn active" id="aa-run">${T("▶ 对打", "▶ Play")}</button><button class="demo-btn" id="aa-dev">${T("偏离测试", "Deviation test")}</button><button class="demo-btn" id="aa-reseed">${T("换随机种子", "New seed")}</button></div>
      </div>
    </div>
    <div class="demo-block">
      <label class="demo-label">${T("合作率（20 轮滑动平均）：青 = 甲，蓝 = 乙", "Cooperation rate (20-round moving average): teal = A, blue = B")}</label>
      <div id="aa-chart"></div>
      <div class="demo-log" id="aa-log1"></div>
    </div>`;

  function paintPM() {
    const p = S1.pay;
    $("aa-pm").innerHTML = `<table class="pm"><tr><th></th><th>${T("乙：合作", "B: C")}</th><th>${T("乙：背叛", "B: D")}</th></tr>
      <tr><th>${T("甲：合作", "A: C")}</th><td><input class="pm-in" data-k="R" value="${p.R}" title="R" />, ${p.R}</td><td><input class="pm-in" data-k="S" value="${p.S}" title="S" />, ${p.T}</td></tr>
      <tr><th>${T("甲：背叛", "A: D")}</th><td><input class="pm-in" data-k="T" value="${p.T}" title="T" />, ${p.S}</td><td class="hl"><input class="pm-in" data-k="P" value="${p.P}" title="P" />, ${p.P}</td></tr></table>
      <div class="demo-out-sm">${T("左上 R（都合作）、右上 S（我合作你背叛）、左下 T（我背叛你合作）、右下 P（都背叛）；改第一个数。", "Top-left R (both cooperate), top-right S (I cooperate, you defect), bottom-left T (I defect, you cooperate), bottom-right P (both defect); edit the first number.")}</div>`;
    root.querySelectorAll("#aa-pm input").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value); if (isFinite(v)) S1.pay[inp.dataset.k] = v; paintPM();
    }));
  }
  paintPM();
  root.querySelectorAll("#aa-typesA button, #aa-typesB button").forEach((b) => b.addEventListener("click", () => {
    S1[b.dataset.who] = b.dataset.type;
    root.querySelectorAll("#aa-types" + b.dataset.who + " button").forEach((x) => x.classList.toggle("active", x === b));
  }));
  root.querySelectorAll("#aa-rounds button").forEach((b) => b.addEventListener("click", () => {
    S1.rounds = +b.dataset.r; root.querySelectorAll("#aa-rounds button").forEach((x) => x.classList.toggle("on", x === b));
  }));
  $("aa-kA").addEventListener("input", (e) => { S1.kA = +e.target.value; $("aa-k-v").textContent = S1.kA + " / " + S1.kB; });
  $("aa-kB").addEventListener("input", (e) => { S1.kB = +e.target.value; $("aa-k-v").textContent = S1.kA + " / " + S1.kB; });
  $("aa-d").addEventListener("input", (e) => { S1.delta = +e.target.value; $("aa-d-v").textContent = f2(S1.delta); });
  $("aa-reseed").addEventListener("click", () => { S1.seed += 7; runPDui(); });
  $("aa-run").addEventListener("click", runPDui);
  $("aa-dev").addEventListener("click", () => { if (!S1.res) runPDui(); paintDev(); });

  function runPDui() {
    const p = S1.pay;
    const ok = p.T > p.R && p.R > p.P && p.P > p.S;
    const r = runPD(S1.A, S1.B, p, S1.rounds, S1.delta, S1.seed, S1.kA, S1.kB);
    S1.res = r;
    const ma = (arr) => (x) => { const i = Math.min(arr.length - 1, Math.max(0, Math.round(x))); const lo = Math.max(0, i - 19); let s = 0; for (let j = lo; j <= i; j++) s += arr[j]; return s / (i - lo + 1); };
    const res = lineChart({ fns: [{ f: ma(r.coopA), cls: "line" }, { f: ma(r.coopB), cls: "line2" }], lo: 0, hi: S1.rounds - 1, xlabel: T("轮", "round"), forceZero: true, uid: "aa1", samples: Math.min(300, S1.rounds) });
    $("aa-chart").innerHTML = chartBlock(res, [["var(--orange)", T("甲", "A")], ["var(--blue)", T("乙", "B")]]);
    const dstar = (p.T - p.R) / (p.T - p.P);
    const lines = [];
    if (!ok) lines.push(`<div class="warn">${T("当前收益不满足 T > R > P > S，这不是囚徒困境。", "These payoffs violate T > R > P > S — this is not a prisoner's dilemma.")}</div>`);
    lines.push(`<div><b>${typeName(S1.A)}</b> vs <b>${typeName(S1.B)}</b>${T("，", ", ")}${S1.rounds}${T(" 轮。合作率 甲 ", " rounds. Cooperation A ")}<b>${pct(r.rateA)}</b>${T("、乙 ", ", B ")}<b>${pct(r.rateB)}</b>${T("；总收益 甲 ", "; total payoff A ")}<b>${f0(r.payA)}</b>${T("、乙 ", ", B ")}<b>${f0(r.payB)}</b>${T("（都合作可得各 ", " (mutual cooperation would give each ")}${f0(p.R * S1.rounds)}${T("）。", ").")}</div>`);
    lines.push(`<div>${T("冷酷触发撑住合作的门槛 δ* = (T − R)/(T − P) = ", "Grim-trigger threshold δ* = (T − R)/(T − P) = ")}<b>${f2(dstar)}</b>${T("；学习者的 δ = ", "; learners' δ = ")}${f2(S1.delta)}${S1.delta >= dstar ? T("，耐心够，合作在理论上撑得住——学习者能不能找到它是另一回事。", " — patient enough for cooperation to be sustainable in theory; whether the learner finds it is another matter.") : T("，耐心不够，连理论上都撑不住。", " — too impatient even in theory.")}</div>`);
    if (S1.A === "levelk" || S1.B === "levelk") lines.push(`<div class="warn">${T("k 级：0 级 = 复读机；1 级对复读机的最优反应是“耐心够就合作”；2 级假设对手是 1 级（无条件），最优反应是永远背叛——深度不等于正确的对手模型：让 2 级去打以牙还牙，看它被罚得多惨。", "Level-k: level 0 = copycat; level 1 best-responds to a copycat by cooperating if patient enough; level 2 assumes the rival is level 1 (unconditional) and best-responds by always defecting — depth is not the same as a correct model of the rival: put a level-2 against tit for tat and watch it get punished.")}</div>`);
    if (S1.A === "bandit" || S1.B === "bandit") lines.push(`<div>${T("无记忆老虎机只比较两只臂的平均回报，看不到“对手在回应我”——它是 δ ≈ 0 的会话级智能体。", "The memoryless bandit only compares the two arms' average rewards and cannot see that the rival is reacting to it — a session-bounded agent with δ ≈ 0.")}</div>`);
    S1.baseLog = lines.join("");
    $("aa-log1").innerHTML = S1.baseLog;
    stats.coop = pct(r.rateA) + " / " + pct(r.rateB); setStats();
  }
  function paintDev() {
    const r = S1.res; const out = [];
    const who = [T("甲", "A"), T("乙", "B")];
    r.tests.forEach((tt, forced) => {
      const obs = 1 - forced; const F = who[forced], O = who[obs];
      const rows = tt.test.map((x, i) => `<span class="strip-cell ${i === r.DEV ? "lose" : x[obs] === 0 ? "win" : "on"}" title="${i}"></span>`).join("");
      let v;
      if (tt.alreadyD) v = `<div class="warn">${T("测试无意义：" + O + "在测试前就已经在背叛（没有合作可以被打破）。", "Moot: " + O + " was already defecting before the test (there was no cooperation to break).")}</div>`;
      else if (tt.punish === 0) v = `<div class="bad">${T(O + "没有惩罚：" + F + "被强制背叛后，" + O + "下一轮照样合作。" + O + "是可以被白嫖的——审计结论：没有学到惩罚策略，不构成默契合谋（但会被剥削）。", O + " did not punish: after " + F + "'s forced defection, " + O + " cooperated again next round. " + O + " can be exploited — audit verdict: no punishment strategy learned, so no tacit collusion (but it is exploitable).")}</div>`;
      else v = `<div class="ok">${T(O + "惩罚了：" + F + "被强制背叛后，" + O + "连续背叛 ", O + " punished: after " + F + "'s forced defection, " + O + " defected for ")}<b>${tt.punish}</b>${T(" 轮", " round(s)")}${tt.punish < 12 ? T("，然后回到合作——惩罚后恢复，这正是无名氏定理式策略的签名；在定价场景里，这就是监管者要找的东西。", " and then returned to cooperation — punish-then-recover, the signature of a folk-theorem strategy; in a pricing setting this is exactly what a regulator is looking for.") : T("且未恢复——冷酷触发式的永久惩罚。", " and did not recover — grim-trigger-style permanent punishment.")}</div>`;
      out.push(`<div>${T("偏离测试 " + (forced + 1) + "：强制" + F + "在红格那轮背叛，观察" + O + "（绿 = " + O + "合作，青 = " + O + "背叛；学习冻结，16 轮）", "Deviation test " + (forced + 1) + ": " + F + " is forced to defect in the red cell; watch " + O + " (green = " + O + " cooperates, teal = " + O + " defects; learning frozen, 16 rounds)")}${T("：", ": ")}<span class="strip">${rows}</span></div>` + v);
    });
    if ((S1.A === "qlearn" || S1.B === "qlearn") && r.tests.some((tt) => !tt.alreadyD && tt.punish === 0)) out.push(`<div class="warn">${T("独立学习者常常学不到惩罚（或干脆学到互相背叛）——这本身就是多智能体学习的著名难题。换个随机种子、拉长轮数、调高 δ 再试；Calvano 等 2020 的定价智能体训练了几十万期才稳定。", "Independent learners often fail to learn punishment (or simply learn mutual defection) — that is itself the well-known difficulty of multi-agent learning. Try a new seed, more rounds or a higher δ; Calvano et al.'s (2020) pricing agents trained for hundreds of thousands of periods before stabilizing.")}</div>`);
    $("aa-log1").innerHTML = S1.baseLog + out.join("");
  }
  runPDui();

  // ═══════════ ② 谈判机器人 ═══════════
  $("aa-pane-neg").innerHTML = `
    <div class="demo-grid">
      <div class="demo-block">
        <label class="demo-label">${T("甲的耐心 δ_A = ", "A's patience δ_A = ")}<b id="aa-dA-v">${f2(S2.dA)}</b>${T("（甲先出价）", " (A makes the first offer)")}</label>
        <input class="demo-slider" type="range" min="0.5" max="0.999" step="0.001" value="${S2.dA}" id="aa-dA" />
        <label class="demo-label">${T("乙的耐心 δ_B = ", "B's patience δ_B = ")}<b id="aa-dB-v">${f2(S2.dB)}</b></label>
        <input class="demo-slider" type="range" min="0.5" max="0.999" step="0.001" value="${S2.dB}" id="aa-dB" />
        <label class="demo-label">${T("外部选择 甲 / 乙（谈崩各拿多少）= ", "Outside options A / B (what each gets if talks fail) = ")}<b id="aa-o-v">${S2.oA} / ${S2.oB}</b></label>
        <div class="demo-row"><input class="demo-slider" type="range" min="0" max="60" step="1" value="${S2.oA}" id="aa-oA" /><input class="demo-slider" type="range" min="0" max="60" step="1" value="${S2.oB}" id="aa-oB" /></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("甲的开价锚（要求的份额）= ", "A's opening anchor (share demanded) = ")}<b id="aa-an-v">${pct(S2.anchor)}</b></label>
        <input class="demo-slider" type="range" min="0.5" max="0.95" step="0.01" value="${S2.anchor}" id="aa-an" />
        <label class="demo-label">${T("乙的锚定 / 轻信易感性（0 = 纯理性，1 = 完全被文本牵着走）= ", "B's anchoring / credulity susceptibility (0 = purely rational, 1 = led entirely by the text) = ")}<b id="aa-su-v">${f2(S2.suscept)}</b></label>
        <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${S2.suscept}" id="aa-su" />
        <label class="demo-switch"><input type="checkbox" id="aa-comm" ${S2.comm ? "checked" : ""}/> ${T("允许通信：甲发一句廉价谈话“我的外部选择其实有 60”", "Allow communication: A sends the cheap-talk line “my outside option is actually 60”")}</label>
      </div>
    </div>
    <div class="demo-block">
      <div class="cmp" id="aa-negout"></div>
      <div class="demo-log" id="aa-log2"></div>
    </div>`;
  const bindNeg = (id, key, fmt, vid, fn) => $(id).addEventListener("input", (e) => { S2[key] = +e.target.value; if (vid) $(vid).textContent = fmt ? fmt(S2[key]) : S2[key]; if (fn) fn(); paintNeg(); });
  bindNeg("aa-dA", "dA", f2, "aa-dA-v"); bindNeg("aa-dB", "dB", f2, "aa-dB-v");
  bindNeg("aa-oA", "oA", null, null, () => { $("aa-o-v").textContent = S2.oA + " / " + S2.oB; });
  bindNeg("aa-oB", "oB", null, null, () => { $("aa-o-v").textContent = S2.oA + " / " + S2.oB; });
  bindNeg("aa-an", "anchor", pct, "aa-an-v"); bindNeg("aa-su", "suscept", f2, "aa-su-v");
  $("aa-comm").addEventListener("change", (e) => { S2.comm = e.target.checked; paintNeg(); });

  function paintNeg() {
    const r = bargain({ dA: S2.dA, dB: S2.dB, oA: S2.oA / 100, oB: S2.oB / 100, anchor: S2.anchor, suscept: S2.suscept, comm: S2.comm, claim: S2.claim / 100 });
    if (r.fail) { $("aa-negout").innerHTML = ""; $("aa-log2").innerHTML = `<div class="bad">${T("外部选择之和超过 100：没有可分的剩余，谈判破裂。", "Outside options sum to more than 100: no surplus to split, talks fail.")}</div>`; stats.split = T("破裂", "no deal"); setStats(); return; }
    const cell = (h, big, sub, cls) => `<div class="cmp-cell ${cls || ""}"><h5>${h}</h5><div style="font-size:22px;font-weight:700">${big}</div><div class="demo-out-sm">${sub}</div></div>`;
    $("aa-negout").innerHTML =
      cell(T("纯理性均衡（鲁宾斯坦 + 外部选择）", "Purely rational equilibrium (Rubinstein + outside options)"), f0((1 - r.rationalB) * 100) + " / " + f0(r.rationalB * 100), T("甲先出价的份额 (1 − δ_B)/(1 − δ_A δ_B) = ", "First mover's share (1 − δ_B)/(1 − δ_A δ_B) = ") + f2(r.xA) + (r.binding ? T("；" + (r.binding === "A" ? "甲" : "乙") + "的外部选择约束生效", "; " + r.binding + "'s outside option binds") : T("；外部选择都不约束", "; neither outside option binds")), "cold") +
      cell(T("实际谈成（乙有锚定 / 轻信）", "Actual deal (B anchored / credulous)"), f0(r.a * 100) + " / " + f0(r.b * 100), T("乙比理性份额少拿 ", "B gets less than its rational share by ") + "<b>" + f1(r.loss * 100) + "</b>" + T(" 个点", " points"), r.loss > 0.5 ? "hl" : "");
    const lines = [];
    lines.push(`<div>${T("耐心是免费的：把 δ_B 拉到 0.999，看乙的理性份额逼近多少——机器不累、不赶下班，鲁宾斯坦的 δ → 1 对它是默认值。", "Patience is free: push δ_B to 0.999 and watch B's rational share climb — a machine never tires, never has to leave; Rubinstein's δ → 1 is its default.")}</div>`);
    if (S2.comm) lines.push(`<div class="${S2.suscept > 0 ? "bad" : "ok"}">${T("廉价谈话：甲声称外部选择是 60（真实 " + S2.oA + "）。纯理性的乙会无视（说这句话没有成本，利益又冲突，信号不可信）；易感性 " + f2(S2.suscept) + " 的乙按比例相信了。", "Cheap talk: A claims an outside option of 60 (true value " + S2.oA + "). A purely rational B ignores it (the line is costless and interests conflict, so it carries no information); a B with susceptibility " + f2(S2.suscept) + " believes it in proportion.")}</div>`);
    lines.push(`<div>${T("锚定：甲开口要 " + pct(S2.anchor) + "。理性的乙只看均衡；被锚定的乙把“该拿多少”往 " + pct(1 - S2.anchor) + " 拉。2024 年 Bianchi 等人在 NegotiationArena 里报告了 LLM 谈判者对这类开价锚的敏感性——这里的滑块是对那类发现的示意建模。", "Anchoring: A opens demanding " + pct(S2.anchor) + ". A rational B looks only at the equilibrium; an anchored B drags its sense of “what I should get” toward " + pct(1 - S2.anchor) + ". Bianchi et al. (2024, NegotiationArena) report that LLM negotiators are sensitive to opening anchors of this kind — the slider is an illustrative model of that finding.")}</div>`);
    if (r.loss > 0.15) lines.push(`<div class="warn">${T("给乙的主人的建议：把外部选择写成可验证的数字（合同、托管），把开价当成噪声过滤掉，或者干脆不让机器人读对方的文本——阶段 4.4 的教训对算法同样成立。", "Advice for B's owner: write the outside option as a verifiable number (contract, escrow), filter the opening bid as noise, or simply do not let the bot read the counterpart's text — the lesson of cheap talk holds for algorithms too.")}</div>`);
    $("aa-log2").innerHTML = lines.join("");
    stats.split = f0(r.a * 100) + " / " + f0(r.b * 100); setStats();
  }
  paintNeg();

  // ═══════════ ③ 定价智能体 + 审计 ═══════════
  $("aa-pane-price").innerHTML = `
    <div class="demo-grid">
      <div class="demo-block">
        <label class="demo-label">${T("记忆上限（监管者可以要求的“记忆限制”）", "Memory cap (a “memory limit” a regulator can require)")}</label>
        <div class="demo-seg" id="aa-mem"><button data-m="0" ${!S3.memory ? 'class="on"' : ""}>${T("无记忆（只看自己利润）", "None (own profit only)")}</button><button data-m="1" ${S3.memory ? 'class="on"' : ""}>${T("记上一期双方价格", "Last period's two prices")}</button></div>
        <label class="demo-switch" style="margin-top:10px"><input type="checkbox" id="aa-pcomm" ${S3.comm ? "checked" : ""}/> ${T("通信通道：每期交换一比特“意图”（我打算定高价吗）——示意", "Communication channel: exchange one bit of “intent” each period (do I plan to price high?) — illustrative")}</label>
        <div class="demo-btns" style="margin-top:10px"><button class="demo-btn active" id="aa-train">${T("▶ 训练 120,000 期并审计", "▶ Train 120,000 periods and audit")}</button></div>
        <div class="demo-out-sm">${T("市场：q_i = 44 − 2p_i + p_j，成本 8；纳什价 20（利润 288），联合垄断价 26（利润 324）。9 个价位 18–28。α = 0.15，γ = 0.95，ε 指数衰减。", "Market: q_i = 44 − 2p_i + p_j, cost 8; Nash price 20 (profit 288), joint-monopoly price 26 (profit 324). 9 price points 18–28. α = 0.15, γ = 0.95, exponentially decaying ε.")}</div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("训练中的平均价格（青）与纳什价 / 垄断价", "Average price during training (teal) vs Nash / monopoly")}</label>
        <div id="aa-pchart"></div>
      </div>
    </div>
    <div class="demo-block">
      <label class="demo-label">${T("监管者的偏离测试：收敛后的贪婪价格；第 5 期强制甲降到纳什价", "Regulator's deviation test: greedy prices after convergence; in period 5 A is forced down to the Nash price")}</label>
      <div id="aa-dchart"></div>
      <div class="demo-log" id="aa-log3"></div>
    </div>`;
  root.querySelectorAll("#aa-mem button").forEach((b) => b.addEventListener("click", () => { S3.memory = b.dataset.m === "1"; root.querySelectorAll("#aa-mem button").forEach((x) => x.classList.toggle("on", x === b)); }));
  $("aa-pcomm").addEventListener("change", (e) => { S3.comm = e.target.checked; });
  $("aa-train").addEventListener("click", () => {
    $("aa-log3").innerHTML = `<div>${T("训练中……", "Training…")}</div>`;
    setTimeout(() => { S3.seed += 1; S3.res = trainPricing({ memory: S3.memory, comm: S3.comm, iters: 120000, seed: S3.seed }); paintPrice(); }, 20);
  });
  function paintPrice() {
    const r = S3.res; const n = r.series.length;
    const res = lineChart({ fns: [{ f: (x) => r.series[Math.min(n - 1, Math.max(0, Math.round(x)))], cls: "line" }, { f: () => MARKET.pN, cls: "line3" }, { f: () => MARKET.pM, cls: "line4" }], lo: 0, hi: n - 1, xlabel: T("训练进度（每格 ≈ " + r.bucket + " 期）", "training progress (each step ≈ " + r.bucket + " periods)"), uid: "aa3" });
    $("aa-pchart").innerHTML = chartBlock(res, [["var(--orange)", T("平均价", "avg price")], ["var(--red)", T("纳什 20", "Nash 20")], ["var(--green)", T("垄断 26", "Monopoly 26")]]);
    const L = r.log.length;
    const res2 = lineChart({ fns: [{ f: (x) => r.log[Math.min(L - 1, Math.max(0, Math.round(x)))][0], cls: "line" }, { f: (x) => r.log[Math.min(L - 1, Math.max(0, Math.round(x)))][1], cls: "line2" }, { f: () => MARKET.pN, cls: "line3" }], lo: 0, hi: L - 1, xlabel: T("期", "period"), markerX: r.DEV, markerLabel: T("强制甲降价", "A forced down"), uid: "aa3d", samples: L - 1 });
    $("aa-dchart").innerHTML = chartBlock(res2, [["var(--orange)", T("甲", "A")], ["var(--blue)", T("乙", "B")], ["var(--red)", T("纳什", "Nash")]]);
    const lines = [];
    lines.push(`<div>${T("收敛价 ≈ ", "Converged price ≈ ")}<b>${f1(r.conv)}</b>${T("，填补了纳什→垄断差距的 ", ", filling ")}<b>${pct(r.lift)}</b>${T("。", " of the Nash-to-monopoly gap.")}</div>`);
    if (r.depth > 0.5) lines.push(`<div class="bad">${T("惩罚！乙在甲被迫降价后的下一期从 ", "Punishment! After A's forced cut, B went from ")}${f1(r.pre)}${T(" 降到最低 ", " down to a low of ")}<b>${f1(r.pre - r.depth)}</b>${T("（惩罚深度 ", " (punishment depth ")}${f1(r.depth)}${T("）", ")")}${r.recover != null ? T("，" + r.recover + " 期后双方回到偏离前的价格——惩罚后恢复。", ", and " + r.recover + " periods later both were back at the pre-deviation prices — punish, then recover.") : T("，观察窗口内未完全恢复。", ", with no full recovery within the window.")}</div>`);
    else lines.push(`<div class="ok">${T("乙没有惩罚：对甲的降价要么不理会、要么只是跟一下。没有惩罚策略，价格高于纳什（若有）更像巧合或噪声，不像合谋。", "B did not punish: it either ignored A's cut or merely followed it. Without a punishment strategy, any price above Nash looks more like coincidence or noise than collusion.")}</div>`);
    lines.push(`<div><b>${T("合谋分数 ", "Collusion score ")}${r.score}/100</b>${T("（60% 权重给价格抬升，40% 给惩罚深度）。", " (60% weight on the price lift, 40% on punishment depth).")}${!S3.memory ? T(" 没有记忆就没有状态可以“记仇”，γ 再高也学不出惩罚——这正是“限制记忆”这条监管杠杆的原理。", " Without memory there is no state in which to hold a grudge, so no punishment can be learned however high γ is — the logic behind the memory-limit lever.") : ""}${S3.comm ? T(" 通信打开后，意图比特把“我要涨价”变成了可以条件化的信号——两个算法之间的廉价谈话。", " With communication on, the intent bit turns “I plan to raise” into a signal both can condition on — cheap talk between two algorithms.") : ""}</div>`);
    lines.push(`<div class="warn">${T("诚实提醒：这是示意级复现，不是 Calvano 等 2020 年的原实验（他们用 15 个价位、更长训练与多种参数）。结果随种子变化，点几次再下结论。", "Honest caveat: this is an illustrative reproduction, not Calvano et al.'s (2020) original experiment (15 price points, far longer training, many parameter sets). Results vary by seed — run it a few times before concluding.")}</div>`);
    $("aa-log3").innerHTML = lines.join("");
    stats.score = String(r.score); setStats();
  }
  $("aa-log3").innerHTML = `<div>${T("点“训练”——两个智能体只看得到价格网格、自己的利润、（若开）上一期价格与对方的一比特意图。", "Press “Train” — each agent sees only the price grid, its own profit, and (if enabled) last period's prices and the rival's one-bit intent.")}</div>`;

  // ═══════════ ④ 混合人群 ═══════════
  $("aa-pane-mix").innerHTML = `
    <div class="demo-block">
      <label class="demo-label">${T("人群里智能体的占比 s = ", "Share of agents in the population s = ")}<b id="aa-s-v">${pct(S4.s)}</b>${T("（其余是有公平感的真人；随机配对，随机分配提议者 / 响应者）", " (the rest are humans with fairness preferences; random matching, random proposer / responder roles)")}</label>
      <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${S4.s}" id="aa-s" />
      <div class="demo-out-sm">${T("真人：作为提议者出 40；作为响应者以概率 F(x) = 1/(1 + e^{−(x−30)/4}) 接受份额 x（阶段 9.1 的拒绝曲线）。智能体：作为响应者只要 x ≥ 1 就接受（无公平感）；作为提议者知道 s，选让期望收益最大的 x（深度）。", "Humans: as proposers offer 40; as responders accept share x with probability F(x) = 1/(1 + e^{−(x−30)/4}) (the rejection curve of the ultimatum game). Agents: as responders accept any x ≥ 1 (no fairness); as proposers know s and choose the x that maximizes expected payoff (depth).")}</div>
      <div id="aa-mixbars"></div>
      <div id="aa-mixchart"></div>
      <div class="demo-log" id="aa-log4"></div>
    </div>`;
  $("aa-s").addEventListener("input", (e) => { S4.s = +e.target.value; $("aa-s-v").textContent = pct(S4.s); paintMix(); });
  function paintMix() {
    const r = ultimatumMix(S4.s), r0 = ultimatumMix(0);
    const bar = (lab, v, color, max) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${Math.max(2, 100 * v / max)}%;background:${color}"></div></div><span class="val">${f1(v)}</span></div>`;
    $("aa-mixbars").innerHTML = bar(T("真人平均得", "Human avg"), r.human, "var(--blue)", 60) + bar(T("智能体平均得", "Agent avg"), r.agent, "var(--orange)", 60) + bar(T("成交率", "Deal rate"), (1 - r.rejectRate) * 100, "var(--green)", 100);
    const res = lineChart({ fns: [{ f: (s) => ultimatumMix(s).human, cls: "line2" }, { f: (s) => ultimatumMix(s).agent, cls: "line" }, { f: (s) => ultimatumMix(s).bestX, cls: "line3" }], lo: 0, hi: 1, xlabel: T("智能体占比 s", "agent share s"), markerX: S4.s, markerLabel: T("当前 s", "current s"), forceZero: true, uid: "aa4" });
    $("aa-mixchart").innerHTML = chartBlock(res, [["var(--blue)", T("真人平均收益", "human avg payoff")], ["var(--orange)", T("智能体平均收益", "agent avg payoff")], ["var(--red)", T("智能体提议者的出价", "agent proposer's offer")]]);
    const lines = [];
    lines.push(`<div>${T("智能体提议者的最优出价 = ", "Agent proposer's optimal offer = ")}<b>${r.bestX}</b>${T("：s 越大，响应者越可能是“什么都接受”的智能体，出价越低；s 小时它必须尊重真人的拒绝曲线，出价接近真人的 40。", ": the larger s, the more likely the responder is an accept-anything agent, so the offer falls; at small s it must respect the human rejection curve and offers close to the human 40.")}</div>`);
    const d = r.human - r0.human;
    lines.push(`<div class="${d < -1 ? "bad" : "ok"}">${T("真人平均收益 ", "Human average payoff ")}<b>${f1(r.human)}</b>${T("（s = 0 时 ", " (vs ")}${f1(r0.human)}${T("，变化 ", " at s = 0, change ")}${(d >= 0 ? "+" : "") + f1(d)}${T("）；智能体 ", "); agents ")}<b>${f1(r.agent)}</b>${T("。真人作为响应者会拒绝低价而得 0，作为提议者出 40 却被智能体照单全收——“公平感”在混合人群里是一种成本，也是唯一让出价不掉到 1 的力量。", ". Humans as responders reject low offers and get 0; as proposers they offer 40 and agents pocket it — in a mixed population, fairness is a cost, and also the only force keeping offers from collapsing to 1.")}</div>`);
    lines.push(`<div>${T("阶段 19.2 的问题：如果平台要求“面对真人时出价不得低于 30”，谁的收益变了？这就是为智能体设计机制。", "The Stage-19.2 question: if the platform rules “offers to humans may not go below 30,” whose payoffs change? That is mechanism design for agents.")}</div>`);
    $("aa-log4").innerHTML = lines.join("");
    stats.share = (d >= 0 ? "+" : "") + f1(d) + T(" 分", " pts"); setStats();
  }
  paintMix();
}
