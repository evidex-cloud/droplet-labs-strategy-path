// 交互演示：共识即博弈——四个沙盘。
// ① 挖矿博弈：诚实 / 自私挖矿（Eyal–Sirer 状态机，含连通度 γ）/ 51% 双花攻击（中本聪追赶公式 + Budish 流量 vs 存量检查）
// ② 权益证明与罚没：双签的期望收益 vs 被罚没的质押；“无利害关系”；与 PoW 的等预算安全性比较
// ③ 分叉协调：矿工 / 用户 / 交易所 / 开发者四类玩家在网络效应下 30 轮内向一条链倾斜；公开聚焦信号怎么改结局
// ④ 手续费市场：一价拍卖 vs EIP-1559（基础费 + 小费）在需求尖峰下的多付、波动与销毁
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 状态 ----------
  const S = {
    tab: "mine",
    alpha: 0.30, gamma: 0.5, reward: 200, strat: "honest", z: 6, V: 1500,
    stake: 320, slash: 1.0, gain: 0.5, detect: 0.9, budget: 1000, yieldPct: 4,
    pref: { miners: 0.3, users: -0.2, exchanges: 0.1, devs: -0.5 }, k: 1.2, signal: 0, signalRound: 5,
    margin: 0.4, spike: 3,
  };
  const others = [0.5, 0.3, 0.2]; // 其余算力在三位诚实矿工间的相对比例

  // 确定性伪随机（同一参数每次结果一致，便于对照）
  function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }

  const f0 = (x) => (Math.abs(x) >= 100 ? x.toFixed(0) : x.toFixed(1));
  const pct = (x) => (100 * x).toFixed(1) + "%";
  const money = (x) => "$" + (Math.abs(x) >= 1e6 ? (x / 1e6).toFixed(2) + "M" : Math.abs(x) >= 1e4 ? (x / 1e3).toFixed(0) + "k" : x.toFixed(0));

  // ---------- ① 挖矿博弈 ----------
  const eyalSirer = (a, g) => (a * (1 - a) ** 2 * (4 * a + g * (1 - 2 * a)) - a ** 3) / (1 - a * (1 + (2 - a) * a));
  const threshold = (g) => (1 - g) / (3 - 2 * g);

  // 中本聪 2008：攻击者算力份额 q，落后 z 块时最终追上的概率
  function nakamoto(q, z) {
    const p = 1 - q;
    if (q >= p) return 1;
    const lam = z * q / p;
    let sum = 0, fact = 1;
    for (let k = 0; k <= z; k++) { if (k > 0) fact *= k; sum += Math.pow(lam, k) * Math.exp(-lam) / fact * (1 - Math.pow(q / p, z - k)); }
    return Math.max(0, 1 - sum);
  }

  function simulateMining() {
    const a = S.alpha, g = S.gamma, N = 2000, rand = rng(12345);
    let att = 0, hon = 0, orphans = 0, lead = 0, tie = false; // tie: 公开分叉、双方各一块
    for (let i = 0; i < N; i++) {
      const mine = rand() < a;
      if (S.strat !== "selfish") { if (mine) att++; else hon++; continue; }
      if (tie) {
        if (mine) { att += 2; orphans += 1; }                       // 自私矿工在自己分支上再挖一块：赢下两块，诚实那块作废
        else if (rand() < g) { att += 1; hon += 1; orphans += 1; }  // 诚实矿工在自私分支上接块：各得一块
        else { hon += 2; orphans += 1; }                            // 诚实矿工在诚实分支上接块：自私那块作废
        tie = false; lead = 0; continue;
      }
      if (mine) { lead++; continue; }
      // 诚实矿工出块
      if (lead === 0) { hon++; }
      else if (lead === 1) { tie = true; lead = 0; }
      else if (lead === 2) { att += 2; orphans += 1; lead = 0; }
      else { att += 1; orphans += 1; lead -= 1; }
    }
    if (lead > 0) att += lead;
    const total = att + hon;
    const attShare = att / total;
    const honestShares = others.map((o) => (1 - a) * o);
    const rows = [{ name: T("矿工 A（你选的策略）", "Miner A (your strategy)"), hash: a, rev: attShare }]
      .concat(honestShares.map((h, i) => ({ name: T("诚实矿工 ", "Honest miner ") + "BCD"[i], hash: h, rev: (hon / total) * others[i] })));
    return { rows, gain: attShare - a, theory: S.strat === "selfish" ? eyalSirer(a, g) : a, orphanRate: orphans / (total + orphans), blocks: total };
  }

  function simulateAttack() {
    // 双花：商家等 z 个确认；攻击者从交易入块起秘密挖矿；每个“出块事件”攻击者以概率 q 得块；
    // 私链严格长于公链且公链已有 z 块 → 成功；落后超过 z+6 块 → 放弃。成本 = 事件数 × q × R（自由进入下，每块算力成本 ≈ 期望奖励）。
    const q = S.alpha, z = S.z, R = S.reward, V = S.V, rand = rng(777), trials = 2000;
    let wins = 0, cost = 0, blocksWon = 0;
    for (let t = 0; t < trials; t++) {
      let pub = 0, priv = 0, events = 0;
      while (true) {
        events++;
        if (rand() < q) priv++; else pub++;
        if (pub >= z && priv > pub) { wins++; blocksWon += priv; break; }
        if (pub - priv > z + 6 || events > 400) break;
      }
      cost += events * q * R;
    }
    const pWin = wins / trials, expCost = cost / trials;
    const expGain = pWin * (V + blocksWon / Math.max(wins, 1) * R);
    return { pWin, pTheory: nakamoto(q, z), expCost, expGain, profit: expGain - expCost, flowCost: z * R };
  }

  // ---------- ② PoS ----------
  function posCalc() {
    const s = S.stake, f = S.slash, G = S.gain / 100 * s, d = S.detect;
    const expLoss = d * f * s, net = G - expLoss;
    const B = S.budget * 1e6, y = S.yieldPct / 100, stakeTotal = B / y; // 年安全预算 B = 质押总量 × 收益率
    const posAttack = f * stakeTotal / 3;         // 打破最终性需 ≥ 1/3 质押被罚没
    const powAttack1h = B / 8760 * 1.0;           // 同预算的 PoW：1 小时多数算力的流量成本 ≈ 一小时的区块奖励
    const powAttack1d = B / 365;
    return { G, expLoss, net, stakeTotal, posAttack, powAttack1h, powAttack1d };
  }

  // ---------- ③ 分叉协调 ----------
  const groups = [
    { id: "miners", w: 0.30, name: T("矿工 / 验证者", "Miners / validators") },
    { id: "users", w: 0.30, name: T("用户", "Users") },
    { id: "exchanges", w: 0.20, name: T("交易所", "Exchanges") },
    { id: "devs", w: 0.20, name: T("核心开发者", "Core developers") },
  ];
  function forkDynamics() {
    const rounds = 30, beta = 3;
    const x = {}; groups.forEach((g) => { x[g.id] = 0.5; });
    const path = [];
    for (let t = 0; t <= rounds; t++) {
      let X = 0; groups.forEach((g) => { X += g.w * x[g.id]; });
      path.push(X);
      const shock = t >= S.signalRound ? S.signal : 0; // 公开信号：从第 signalRound 轮起持续存在的共同知识
      const nx = {};
      groups.forEach((g) => {
        const u = S.pref[g.id] + S.k * (2 * X - 1) + shock;
        nx[g.id] = 1 / (1 + Math.exp(-beta * u));
      });
      Object.assign(x, nx);
    }
    const final = path[path.length - 1];
    return { path, final, winner: final > 0.6 ? "A" : final < 0.4 ? "B" : "split", x };
  }

  // ---------- ④ 手续费市场 ----------
  function feeMarket() {
    const blocks = 40, K = 15, rand = rng(4242);
    const demand = (t) => Math.round(30 * (t >= 12 && t < 22 ? S.spike : 1));
    // 一价拍卖：出价 = min(v, 上一块清算价 × (1 + margin))；容量 K；多付 = 实付 − 以第 K+1 高估值为统一价的应付；错配 = 挤进区块但估值低于第 K 高估值的交易数
    let fpPaid = 0, fpBench = 0, fpN = 0, fpUnfilled = 0, lastClear = 20; const fpPrices = [];
    // EIP-1559：基础费 b，目标 K，上限 2K，每块最多调 12.5%；小费 1
    let b = 20, burned = 0, tipRev = 0, eipPaid = 0, eipN = 0; const eipPrices = [];
    for (let t = 0; t < blocks; t++) {
      const n = demand(t);
      const vals = []; for (let i = 0; i < n; i++) vals.push(rand() * 100);
      vals.sort((p, q2) => q2 - p);
      // first-price
      const bids = vals.map((v) => Math.min(v, lastClear * (1 + S.margin)) - rand() * 1e-3).map((bd, i) => ({ bd, v: vals[i] })).sort((p, q2) => q2.bd - p.bd); // 同价随机排序：被上限卡住的出价谁先上链是运气
      const winners = bids.slice(0, K).filter((o) => o.bd > 0);
      const uniform = vals[K] !== undefined ? vals[K] : 0;
      winners.forEach((o) => { fpPaid += o.bd; fpBench += Math.min(uniform, o.v); });
      fpN += winners.length; const kth = vals[Math.min(K, n) - 1]; fpUnfilled += winners.filter((o) => o.v < kth).length;
      lastClear = winners.length ? winners[winners.length - 1].bd : lastClear * 0.9;
      fpPrices.push(lastClear);
      // 1559
      const inc = vals.filter((v) => v >= b + 1).slice(0, 2 * K);
      inc.forEach(() => { burned += b; tipRev += 1; eipPaid += b + 1; });
      eipN += inc.length; eipPrices.push(b);
      b = Math.max(1, b * (1 + 0.125 * (inc.length - K) / K));
    }
    const sd = (arr) => { const m = arr.reduce((p, q2) => p + q2, 0) / arr.length; return Math.sqrt(arr.reduce((p, q2) => p + (q2 - m) ** 2, 0) / arr.length); };
    return { fpAvg: fpPaid / Math.max(fpN, 1), fpOver: fpPaid - fpBench, fpOverPct: (fpPaid - fpBench) / Math.max(fpBench, 1), fpVol: sd(fpPrices), fpUnfilled,
      eipAvg: eipPaid / Math.max(eipN, 1), eipVol: sd(eipPrices), burned, tipRev, fpPrices, eipPrices, eipN, fpN };
  }

  // ---------- 骨架 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("⛓️ 共识即博弈：挖矿、罚没、分叉与手续费四个沙盘", "⛓️ Consensus as a game: four sandboxes — mining, slashing, forks and fees")}</div>
      <div class="stat-row" id="cg-stats">
        <div class="stat"><div class="k">${T("自私挖矿的超额收益", "Selfish-mining gain")}</div><div class="v" id="cg-s1">–</div></div>
        <div class="stat"><div class="k">${T("双花攻击期望利润", "Double-spend expected profit")}</div><div class="v" id="cg-s2">–</div></div>
        <div class="stat"><div class="k">${T("罚没裁决", "Slashing verdict")}</div><div class="v" id="cg-s3">–</div></div>
        <div class="stat"><div class="k">${T("分叉赢家", "Fork winner")}</div><div class="v" id="cg-s4">–</div></div>
        <div class="stat"><div class="k">${T("一价拍卖多付", "First-price overpayment")}</div><div class="v" id="cg-s5">–</div></div>
      </div>
      <div class="demo-block">
        <div class="demo-seg" id="cg-tabs">
          <button data-tab="mine" class="on">${T("① 挖矿博弈", "① Mining game")}</button>
          <button data-tab="pos">${T("② PoS 与罚没", "② PoS with slashing")}</button>
          <button data-tab="fork">${T("③ 分叉协调", "③ Fork coordination")}</button>
          <button data-tab="fee">${T("④ 手续费市场", "④ Fee market")}</button>
        </div>
      </div>
      <div id="cg-panel"></div>
      <p class="demo-tip">${T(
        "先在 ① 把矿工 A 切到“自私挖矿”，把算力份额从 25% 拖过三分之一：<strong>它的收入份额开始超过算力份额</strong>——诚实不再是最优反应；再把连通度 γ 拉高，看门槛怎么往下掉。然后到 ② 把罚没比例拖到 0：双签变成占优策略，这就是“无利害关系”问题为什么必须解决。共识是一套激励设计，激励本身就是产品。",
        "Start in ① by switching miner A to “selfish mining” and dragging its hash share from 25% past one third: <strong>its revenue share starts to exceed its hash share</strong> — honesty is no longer a best response; raise connectivity γ and watch the threshold fall. Then in ② drag the slashing fraction to 0: double-signing becomes dominant, which is exactly why “nothing at stake” had to be solved. Consensus is an incentive design, and the incentive is the product."
      )}</p>
    </div>`;

  const panel = root.querySelector("#cg-panel");
  const slider = (id, label, min, max, step, val, fmt) => `
    <label class="demo-label">${label}${T("：", ": ")}<b id="${id}-v">${fmt(val)}</b></label>
    <input class="demo-slider" type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" />`;

  // ---------- 面板渲染 ----------
  function renderMine() {
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("矿工 A 的策略", "Miner A's strategy")}</label>
          <div class="demo-seg" id="cg-strat">
            <button data-s="honest" class="${S.strat === "honest" ? "on" : ""}">${T("诚实挖矿", "Honest")}</button>
            <button data-s="selfish" class="${S.strat === "selfish" ? "on" : ""}">${T("自私挖矿", "Selfish mining")}</button>
            <button data-s="attack" class="${S.strat === "attack" ? "on" : ""}">${T("51% 双花攻击", "Double-spend attack")}</button>
          </div>
          ${slider("cg-alpha", T("矿工 A 的算力份额 α", "Miner A's hash share α"), 0.05, 0.49, 0.01, S.alpha, pct)}
          ${slider("cg-gamma", T("连通度 γ（分叉时跟随 A 的诚实算力比例）", "Connectivity γ (honest hash that follows A in a tie)"), 0, 1, 0.05, S.gamma, pct)}
          ${slider("cg-reward", T("每块奖励 R（补贴 + 手续费，千美元）", "Block reward R (subsidy + fees, $k)"), 20, 600, 10, S.reward, (v) => "$" + v + "k")}
          <div id="cg-attack-ctrl" style="${S.strat === "attack" ? "" : "display:none"}">
            ${slider("cg-z", T("商家等待的确认数 z", "Confirmations the merchant waits for, z"), 1, 12, 1, S.z, (v) => String(v))}
            ${slider("cg-V", T("双花金额 V（千美元）", "Double-spend value V ($k)"), 100, 20000, 100, S.V, (v) => "$" + v + "k")}
          </div>
          <div class="demo-btns"><button class="demo-btn" id="cg-rand">${T("随机化其余矿工的份额", "Randomize the other miners' shares")}</button></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("2,000 个区块后：收入份额 vs 算力份额", "After 2,000 blocks: revenue share vs hash share")}</label>
          <div id="cg-mine-bars"></div>
          <div class="demo-log" id="cg-mine-log"></div>
        </div>
      </div>
      <div class="demo-block"><label class="demo-label">${T("Eyal–Sirer 曲线：自私矿工的收入份额随 α 变化（当前 γ）", "Eyal–Sirer curve: the selfish miner's revenue share as a function of α (current γ)")}</label><div id="cg-mine-chart"></div></div>`;
    panel.querySelector("#cg-strat").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return; S.strat = b.dataset.s;
      panel.querySelectorAll("#cg-strat button").forEach((x) => x.classList.toggle("on", x === b));
      panel.querySelector("#cg-attack-ctrl").style.display = S.strat === "attack" ? "" : "none";
      updateMine();
    });
    bind("cg-alpha", "alpha", pct); bind("cg-gamma", "gamma", pct); bind("cg-reward", "reward", (v) => "$" + v + "k");
    bind("cg-z", "z", (v) => String(v)); bind("cg-V", "V", (v) => "$" + v + "k");
    panel.querySelector("#cg-rand").addEventListener("click", () => {
      const r = [Math.random(), Math.random(), Math.random()], s = r[0] + r[1] + r[2];
      others.splice(0, 3, r[0] / s, r[1] / s, r[2] / s); updateMine();
    });
    updateMine();
  }

  function bind(id, key, fmt) {
    const el = panel.querySelector("#" + id); if (!el) return;
    el.addEventListener("input", () => { S[key] = +el.value; panel.querySelector("#" + id + "-v").textContent = fmt(+el.value); update(); });
  }

  function updateMine() {
    const m = simulateMining();
    const bars = m.rows.map((r) => `
      <div class="bar2"><div class="lab">${r.name}</div><div class="track"><div class="fill" style="width:${(100 * r.rev).toFixed(1)}%;background:${r.rev > r.hash + 0.01 ? "var(--red)" : "var(--orange)"}"></div></div><div class="val">${pct(r.rev)} / ${pct(r.hash)}</div></div>`).join("");
    panel.querySelector("#cg-mine-bars").innerHTML = bars + `<div class="demo-meta">${T("条形 = 收入份额；右侧“收入 / 算力”。红色 = 收入份额显著高于算力份额。", "Bar = revenue share; right side shows “revenue / hash”. Red = revenue share clearly above hash share.")}</div>`;
    const lines = [];
    const thr = threshold(S.gamma);
    if (S.strat === "honest") {
      lines.push(`<div class="ok">${T("诚实挖矿：每个人的收入份额 ≈ 算力份额（抽样噪声之内）。这就是中本聪设想的均衡：算力即选票，选票按成本计价。", "Honest mining: everyone's revenue share ≈ hash share (within sampling noise). This is the equilibrium Nakamoto had in mind: hash power is the vote, and votes are priced at cost.")}</div>`);
      lines.push(`<div>${T("当前 γ 下自私挖矿的门槛 α* = (1−γ)/(3−2γ) = ", "At the current γ the selfish-mining threshold is α* = (1−γ)/(3−2γ) = ")}<b>${pct(thr)}</b>${T("。切到“自私挖矿”看 A 越过它之后发生什么。", ". Switch to “selfish mining” to see what happens once A crosses it.")}</div>`);
    } else if (S.strat === "selfish") {
      lines.push(`<div class="${m.gain > 0.005 ? "bad" : "ok"}">${T("自私挖矿（Eyal–Sirer 2014）：A 的收入份额 ", "Selfish mining (Eyal–Sirer 2014): A's revenue share ")}<b>${pct(m.rows[0].rev)}</b>${T(" vs 算力份额 ", " vs hash share ")}<b>${pct(S.alpha)}</b>${T("，理论值 ", "; theory ")}<b>${pct(Math.max(m.theory, 0))}</b>${T("；门槛 α* = ", "; threshold α* = ")}<b>${pct(thr)}</b>${S.alpha > thr ? T(" —— 已越过：扣块比诚实赚得更多，诚实不是最优反应。", " — crossed: withholding beats honesty, so honesty is not a best response.") : T(" —— 未越过：扣块反而亏，诚实仍是最优反应。", " — not crossed: withholding loses, honesty is still the best response.")}</div>`);
      lines.push(`<div class="warn">${T("孤块率 ", "Orphan rate ")}<b>${pct(m.orphanRate)}</b>${T("：被作废的诚实区块是自私矿工的武器——它不是自己多挖，而是让别人白挖。Sapirshtein–Sompolinsky–Zohar 2016 证明最优扣块策略能把 γ=0 时的门槛压到约 23%。", ": orphaned honest blocks are the selfish miner's weapon — it does not mine more, it makes others mine for nothing. Sapirshtein–Sompolinsky–Zohar 2016 show optimal withholding pushes the γ=0 threshold down to roughly 23%.")}</div>`);
    } else {
      const a = simulateAttack();
      lines.push(`<div>${T("中本聪追赶公式（落后 z=", "Nakamoto's catch-up formula (z=")}${S.z}${T(" 块、算力 q=", " blocks behind, q=")}${pct(S.alpha)}${T("）：成功概率 ", "): success probability ")}<b>${(100 * a.pTheory).toFixed(a.pTheory < 0.01 ? 3 : 1)}%</b>${T("；2,000 次模拟中的成功率 ", "; simulated success rate over 2,000 attempts ")}<b>${pct(a.pWin)}</b>${T("（模拟里攻击者落后超过 z+6 块就放弃，公式假设永不放弃，所以略低）。", " (in the simulation the attacker gives up once more than z+6 blocks behind; the formula assumes it never quits, hence slightly lower).")}</div>`);
      lines.push(`<div class="${a.profit > 0 ? "bad" : "ok"}">${T("期望收益（双花 V + 替换掉的区块奖励）", "Expected gain (double-spend V + replaced block rewards)")} <b>${money(a.expGain * 1e3)}</b>${T(" − 期望算力成本 ", " − expected hash cost ")}<b>${money(a.expCost * 1e3)}</b>${T(" = ", " = ")}<b>${money(a.profit * 1e3)}</b>${a.profit > 0 ? T(" —— 攻击有利可图：安全预算相对于单笔可双花金额太薄。", " — the attack pays: the security budget is thin relative to what one transaction can double-spend.") : T(" —— 攻击亏损：在这个 z 与 α 下，诚实挖矿是最优反应。", " — the attack loses: at this z and α, honest mining is the best response.")}</div>`);
      lines.push(`<div class="warn">${T("Budish 检查（流量 vs 存量）：z 块窗口内的区块奖励流量 ≈ ", "Budish check (flow vs stock): block-reward flow over the z-block window ≈ ")}<b>${money(a.flowCost * 1e3)}</b>${T("，而一笔可双花的存量 V = ", ", while the double-spendable stock V = ")}<b>${money(S.V * 1e3)}</b>${S.V > a.flowCost ? T("。V 超过了流量成本——若算力可租、且攻击不砸价，这条链“便宜得可以攻击”。", ". V exceeds the flow cost — if hash can be rented and the attack does not crash the price, this chain is “cheap enough to attack.”") : T("。V 小于流量成本——单笔交易不值得为之租下多数算力。", ". V is below the flow cost — one transaction is not worth renting majority hash for.")}</div>`);
    }
    panel.querySelector("#cg-mine-log").innerHTML = lines.join("");
    const g = S.gamma;
    const res = lineChart({ fns: [{ f: (x) => Math.max(eyalSirer(x, g), 0), cls: "line3" }, { f: (x) => x, cls: "line2" }], lo: 0, hi: 0.45, xlabel: "α", markerX: thr, markerLabel: "α* = " + pct(thr), forceZero: true, uid: "cgm" });
    panel.querySelector("#cg-mine-chart").innerHTML = chartBlock(res, [["var(--red)", T("自私挖矿收入份额", "Selfish revenue share")], ["var(--blue)", T("诚实（收入 = 算力）", "Honest (revenue = hash)")]]);
    refreshStats();
  }

  function renderPos() {
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("一个验证者考虑双签（同时给两个冲突的区块投票）", "A validator considers double-signing (voting for two conflicting blocks)")}</label>
          ${slider("cg-stake", T("它的质押 s（ETH）", "Its bonded stake s (ETH)"), 32, 3200, 32, S.stake, (v) => v + " ETH")}
          ${slider("cg-gain", T("双签可得的额外收益（占质押的 %）", "Extra gain from double-signing (% of stake)"), 0, 5, 0.1, S.gain, (v) => v + "%")}
          ${slider("cg-slash", T("罚没比例 f", "Slashing fraction f"), 0, 1, 0.05, S.slash, pct)}
          ${slider("cg-detect", T("被发现并举报的概率 d", "Probability of detection and reporting, d"), 0, 1, 0.05, S.detect, pct)}
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("裁决", "Verdict")}</label>
          <div class="demo-log" id="cg-pos-log"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("同一笔年安全预算 B（发行 + 手续费），PoW 与 PoS 各买到多少“攻击成本”？", "Same annual security budget B (issuance + fees): how much “attack cost” does each mechanism buy?")}</label>
        <div class="demo-grid">
          <div>${slider("cg-budget", T("年安全预算 B（百万美元）", "Annual security budget B ($M)"), 50, 5000, 50, S.budget, (v) => "$" + v + "M")}</div>
          <div>${slider("cg-yield", T("质押收益率 y（决定质押总量 = B / y）", "Staking yield y (total stake = B / y)"), 1, 12, 0.5, S.yieldPct, (v) => v + "%")}</div>
        </div>
        <div id="cg-pos-cmp"></div>
      </div>`;
    bind("cg-stake", "stake", (v) => v + " ETH"); bind("cg-gain", "gain", (v) => v + "%"); bind("cg-slash", "slash", pct); bind("cg-detect", "detect", pct);
    bind("cg-budget", "budget", (v) => "$" + v + "M"); bind("cg-yield", "yieldPct", (v) => v + "%");
    updatePos();
  }

  function updatePos() {
    const p = posCalc();
    const lines = [];
    lines.push(`<div>${T("双签的期望净收益 = 额外收益 − d × f × s = ", "Expected net gain from double-signing = extra gain − d × f × s = ")}${f0(p.G)} − ${pct(S.detect)} × ${pct(S.slash)} × ${S.stake} = <b>${f0(p.net)} ETH</b></div>`);
    if (S.slash === 0) lines.push(`<div class="bad"><b>${T("无利害关系（nothing at stake）", "Nothing at stake")}</b>${T("：罚没为 0，双签在每一个分支上都不亏、还可能多赚——它是占优策略。理性验证者会给所有分叉投票，共识永远无法收敛。这是早期 PoS 设计的根本漏洞，Casper 用罚没堵上了它。", ": with zero slashing, voting on every branch never loses and may gain — it is a dominant strategy. Rational validators vote on all forks and consensus never converges. This was the fundamental hole in early PoS designs; Casper closed it with slashing.")}</div>`);
    else if (p.net > 0) lines.push(`<div class="bad">${T("双签仍然划算：要么罚没太轻，要么检测太不可靠。惩罚必须让 d × f × s 大于任何可得的偏离收益——这正是阶段 5.1 “把偏离变得不划算”的设计要求。", "Double-signing still pays: either the penalty is too light or detection too unreliable. The punishment must make d × f × s exceed any available deviation gain — the design requirement from mechanism design: make deviation unprofitable.")}</div>`);
    else lines.push(`<div class="ok">${T("双签亏损：罚没让偏离不划算。注意惩罚者几乎零成本（举报者还能拿到奖励），被罚者却损失惨重——这是好惩罚机制的特征。", "Double-signing loses: slashing makes deviation unprofitable. Note that punishing is nearly free for the punisher (the whistleblower is even rewarded) while the deviator loses heavily — the hallmark of a good punishment mechanism.")}</div>`);
    lines.push(`<div class="warn">${T("以太坊的实际设计还有“相关性惩罚”：同时被罚没的质押越多，每个人的罚没比例越高（最多全额）。单个失误罚得轻，协同攻击罚得重——这是阶段 12.2 奥斯特罗姆“分级制裁”的代码版。", "Ethereum's design adds a “correlation penalty”: the more stake is slashed at the same time, the larger the fraction each loses (up to everything). Lone mistakes are punished lightly, coordinated attacks heavily — Ostrom's graduated sanctions in code.")}</div>`);
    panel.querySelector("#cg-pos-log").innerHTML = lines.join("");
    panel.querySelector("#cg-pos-cmp").innerHTML = `
      <div class="cmp">
        <div class="cmp-cell cold"><h5>${T("PoW：攻击成本是流量", "PoW: attack cost is a flow")}</h5>
          <div>${T("租下多数算力一小时 ≈ 一小时的区块奖励 ≈ ", "Renting majority hash for one hour ≈ one hour of block rewards ≈ ")}<b>${money(p.powAttack1h)}</b></div>
          <div>${T("持续一天 ≈ ", "For a full day ≈ ")}<b>${money(p.powAttack1d)}</b></div>
          <div class="demo-meta">${T("攻击结束后算力还在，可以再用。这就是 Budish 的“流量 vs 存量”：安全只和窗口内的奖励一样厚。", "After the attack the hardware is still there and reusable. That is Budish's flow-vs-stock point: security is only as thick as the rewards inside the window.")}</div></div>
        <div class="cmp-cell hl"><h5>${T("PoS：攻击成本是存量", "PoS: attack cost is a stock")}</h5>
          <div>${T("质押总量 = B / y = ", "Total stake = B / y = ")}<b>${money(p.stakeTotal)}</b></div>
          <div>${T("打破最终性需 ≥ 1/3 被罚没 ≈ ", "Breaking finality needs ≥ 1/3 slashed ≈ ")}<b>${money(p.posAttack)}</b>${T("（罚没比例 f = ", " (slashing fraction f = ")}${pct(S.slash)}）</div>
          <div class="demo-meta">${T("比 PoW 一天的攻击成本高约 ", "About ")}<b>${(p.posAttack / Math.max(p.powAttack1d, 1)).toFixed(0)}×</b>${T("——但前提是罚没能被检测与执行，以及社会层愿意在被攻击后协调恢复。", " the cost of a one-day PoW attack — provided slashing can be detected and enforced, and the social layer will coordinate a recovery after an attack.")}</div></div>
      </div>`;
    refreshStats();
  }

  function renderFork() {
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("各方对链 A 的内在偏好（−1 = 强烈偏好 B，+1 = 强烈偏好 A）", "Each group's intrinsic preference for chain A (−1 = strongly prefers B, +1 = strongly prefers A)")}</label>
          ${groups.map((g) => slider("cg-p-" + g.id, g.name + T("（权重 ", " (weight ") + pct(g.w) + ")", -1, 1, 0.05, S.pref[g.id], (v) => (+v).toFixed(2))).join("")}
        </div>
        <div class="demo-block">
          ${slider("cg-k", T("网络效应权重 k（大家在哪条链，对我有多重要）", "Network-effect weight k (how much it matters where everyone else is)"), 0, 3, 0.1, S.k, (v) => (+v).toFixed(1))}
          ${slider("cg-signal", T("公开聚焦信号（第 5 轮起：交易所上线 / 开发者声明；负值 = 支持 B）", "Public focal signal (from round 5: exchange listing / developer statement; negative = for B)"), -1, 1, 0.05, S.signal, (v) => (+v).toFixed(2))}
          <div class="demo-log" id="cg-fork-log"></div>
        </div>
      </div>
      <div class="demo-block"><label class="demo-label">${T("30 轮内加权支持率 X(t)：链 A 的份额", "Weighted support for chain A, X(t), over 30 rounds")}</label><div id="cg-fork-chart"></div></div>`;
    groups.forEach((g) => {
      const el = panel.querySelector("#cg-p-" + g.id);
      el.addEventListener("input", () => { S.pref[g.id] = +el.value; panel.querySelector("#cg-p-" + g.id + "-v").textContent = (+el.value).toFixed(2); update(); });
    });
    bind("cg-k", "k", (v) => (+v).toFixed(1)); bind("cg-signal", "signal", (v) => (+v).toFixed(2));
    updateFork();
  }

  function updateFork() {
    const f = forkDynamics();
    const res = lineChart({ fns: [{ f: (t) => f.path[Math.max(0, Math.min(30, Math.round(t)))], cls: "line" }, { f: () => 0.5, cls: "line2" }], lo: 0, hi: 30, xlabel: T("轮次", "round"), markerX: S.signal !== 0 ? S.signalRound : null, markerLabel: S.signal !== 0 ? T("公开信号", "public signal") : "", forceZero: true, uid: "cgf" });
    panel.querySelector("#cg-fork-chart").innerHTML = chartBlock(res, [["var(--orange)", T("链 A 的加权支持率", "Weighted support for A")], ["var(--blue)", T("50% 分界", "50% line")]]);
    const lines = [];
    const w = f.winner === "A" ? T("链 A 胜出", "Chain A wins") : f.winner === "B" ? T("链 B 胜出", "Chain B wins") : T("僵持 / 长期分裂", "Stalemate / persistent split");
    lines.push(`<div class="${f.winner === "split" ? "warn" : "ok"}"><b>${w}</b>${T("：第 30 轮链 A 的加权支持率 ", ": weighted support for A at round 30 is ")}<b>${pct(f.final)}</b>${T("。分组：", ". By group: ")}${groups.map((g) => g.name + " " + pct(f.x[g.id])).join(T("；", "; "))}</div>`);
    const sumPref = groups.reduce((p, g) => p + g.w * S.pref[g.id], 0);
    if (S.k >= 1 && f.winner !== "split" && Math.sign(sumPref) !== (f.winner === "A" ? 1 : -1) && sumPref !== 0)
      lines.push(`<div class="bad">${T("注意：赢的那条链并不是加权内在偏好更高的那条——网络效应 + 信号把大家推到了“次优的聚焦点”。这是阶段 2.2 协调博弈的经典结局。", "Note: the winning chain is not the one with the higher weighted intrinsic preference — network effects plus the signal tipped everyone onto an inferior focal point. The classic outcome of a coordination game.")}</div>`);
    lines.push(`<div>${T("把 k 拉到 0：各方各走各的，结果只由内在偏好决定，链会永久分裂（2017 年 BCH 就是这样活下来的）。把 k 拉高、再给一个小小的公开信号：一个 0.2 的信号就能翻盘——这就是 2017 年交易所“把哪条链叫 BTC”的威力。", "Set k to 0: each group goes its own way, intrinsic preferences alone decide, and the chain splits permanently (that is how BCH survived in 2017). Raise k and add a small public signal: a 0.2 nudge can flip the outcome — the power of exchanges deciding which chain to call “BTC” in 2017.")}</div>`);
    panel.querySelector("#cg-fork-log").innerHTML = lines.join("");
    refreshStats();
  }

  function renderFee() {
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          ${slider("cg-spike", T("需求尖峰倍数（第 12–21 块，NFT 铸造 / 清算潮）", "Demand-spike multiplier (blocks 12–21: an NFT mint / liquidation cascade)"), 1, 6, 0.5, S.spike, (v) => v + "×")}
          ${slider("cg-margin", T("一价拍卖里用户的“保险加价”幅度（怕落选而多报）", "Safety margin users add in the first-price auction (overbidding for fear of exclusion)"), 0, 1, 0.05, S.margin, pct)}
          <div class="demo-log" id="cg-fee-log"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("两种机制对比（40 块，每块目标 15 笔）", "Two mechanisms compared (40 blocks, target 15 tx per block)")}</label>
          <div id="cg-fee-cmp"></div>
        </div>
      </div>
      <div class="demo-block"><label class="demo-label">${T("每块清算价：一价拍卖 vs 1559 基础费", "Clearing price per block: first-price vs 1559 base fee")}</label><div id="cg-fee-chart"></div></div>`;
    bind("cg-spike", "spike", (v) => v + "×"); bind("cg-margin", "margin", pct);
    updateFee();
  }

  function updateFee() {
    const f = feeMarket();
    const res = lineChart({ fns: [{ f: (t) => f.fpPrices[Math.max(0, Math.min(39, Math.round(t)))], cls: "line3" }, { f: (t) => f.eipPrices[Math.max(0, Math.min(39, Math.round(t)))], cls: "line" }], lo: 0, hi: 39, xlabel: T("区块", "block"), markerX: 12, markerLabel: T("尖峰开始", "spike starts"), forceZero: true, uid: "cgfee" });
    panel.querySelector("#cg-fee-chart").innerHTML = chartBlock(res, [["var(--red)", T("一价拍卖清算价", "First-price clearing bid")], ["var(--orange)", T("EIP-1559 基础费", "EIP-1559 base fee")]]);
    panel.querySelector("#cg-fee-cmp").innerHTML = `
      <div class="cmp">
        <div class="cmp-cell cold"><h5>${T("一价拍卖（2021 年前的以太坊）", "First-price auction (Ethereum before 2021)")}</h5>
          <div>${T("平均实付 ", "Average paid ")}<b>${f.fpAvg.toFixed(1)}</b></div>
          <div>${T("多付（相对统一清算价）", "Overpayment (vs a uniform clearing price)")} <b>${f.fpOver.toFixed(0)}</b>${T("，即 ", ", i.e. ")}<b>${pct(f.fpOverPct)}</b></div>
          <div>${T("清算价波动（标准差）", "Price volatility (s.d.)")} <b>${f.fpVol.toFixed(1)}</b></div>
          <div>${T("出价过时导致的错配（低估值挤掉高估值）", "Misallocations from stale bids (low value displacing high)")} <b>${f.fpUnfilled}</b></div></div>
        <div class="cmp-cell hl"><h5>${T("EIP-1559：基础费（销毁）+ 小费", "EIP-1559: base fee (burned) + tip")}</h5>
          <div>${T("平均实付 ", "Average paid ")}<b>${f.eipAvg.toFixed(1)}</b></div>
          <div>${T("销毁的基础费合计 ", "Base fee burned in total ")}<b>${f.burned.toFixed(0)}</b>${T("，矿工 / 验证者只拿小费 ", "; miners / validators keep only tips ")}<b>${f.tipRev.toFixed(0)}</b></div>
          <div>${T("基础费波动（标准差）", "Base-fee volatility (s.d.)")} <b>${f.eipVol.toFixed(1)}</b></div>
          <div>${T("尖峰时块容量弹到 30 笔，价格按每块 ≤12.5% 平滑上调", "During the spike blocks stretch to 30 tx while the price ramps ≤12.5% per block")}</div></div>
      </div>`;
    const lines = [];
    lines.push(`<div>${T("一价拍卖要求用户猜清算价：猜低了落选，猜高了多付（阶段 6.1 的一价密封拍卖，只是这里没人知道对手的估值分布）。需求尖峰时上一块的价格是过时信息，于是先是一批人落选，然后是一批人狂加价。", "A first-price auction makes users guess the clearing price: guess low and you are excluded, guess high and you overpay (the first-price sealed-bid auction of Stage 6.1, except nobody knows the value distribution). In a demand spike last block's price is stale information, so first a wave is excluded, then a wave overbids.")}</div>`);
    lines.push(`<div class="ok">${T("1559 把“猜价”换成“看牌价”：基础费由协议公布，用户只需回答“这个价我要不要”。Roughgarden 2021 证明在不拥堵时诚实出价（小费 = 极小值）是最优的。基础费销毁而不给出块者，是为了不让出块者有动机塞假交易抬价或与用户场外勾结。", "1559 replaces “guess the price” with “read the posted price”: the protocol publishes the base fee and users only answer “do I want it at this price?”. Roughgarden 2021 shows that outside congestion honest bidding (tip ≈ minimal) is optimal. The base fee is burned rather than paid to the block producer so producers have no incentive to stuff fake transactions to raise it or to collude with users off-chain.")}</div>`);
    panel.querySelector("#cg-fee-log").innerHTML = lines.join("");
    refreshStats();
  }

  // ---------- 全局统计行 ----------
  function refreshStats() {
    const set = (id, txt, cls) => { const el = root.querySelector(id); el.textContent = txt; el.className = "v" + (cls ? " " + cls : ""); };
    const saved = S.strat; S.strat = "selfish"; const m = simulateMining(); S.strat = saved;
    set("#cg-s1", (m.gain >= 0 ? "+" : "") + pct(m.gain) + T("（α=", " (α=") + pct(S.alpha) + T("）", ")"), m.gain > 0.005 ? "neg" : "pos");
    const a = simulateAttack();
    set("#cg-s2", money(a.profit * 1e3), a.profit > 0 ? "neg" : "pos");
    const p = posCalc();
    set("#cg-s3", S.slash === 0 ? T("无利害关系：偏离占优", "Nothing at stake: deviate") : p.net > 0 ? T("双签划算", "Double-sign pays") : T("罚没有效", "Slashing holds"), p.net > 0 ? "neg" : "pos");
    const f = forkDynamics();
    set("#cg-s4", f.winner === "A" ? T("链 A", "Chain A") : f.winner === "B" ? T("链 B", "Chain B") : T("分裂", "Split"), "acc");
    const fee = feeMarket();
    set("#cg-s5", "+" + pct(fee.fpOverPct), fee.fpOverPct > 0.05 ? "neg" : "pos");
  }

  function update() {
    if (S.tab === "mine") updateMine(); else if (S.tab === "pos") updatePos(); else if (S.tab === "fork") updateFork(); else updateFee();
  }
  function render() {
    if (S.tab === "mine") renderMine(); else if (S.tab === "pos") renderPos(); else if (S.tab === "fork") renderFork(); else renderFee();
  }
  root.querySelector("#cg-tabs").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    S.tab = b.dataset.tab;
    root.querySelectorAll("#cg-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    render();
  });
  render();
}
