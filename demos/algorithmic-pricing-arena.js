// 交互演示：算法定价竞技场——三个沙盘。
// ① 峰时定价：需求冲击下，固定价 vs 峰时出清（行程、等待、司机供给、乘客剩余、公平反弹指数、封顶）。
// ② 算法合谋竞技场：两到三个 ε-贪婪 Q 学习定价智能体在重复差异化伯特兰博弈里试错；有记忆时学出高于纳什的价格
//    并在"偏离测试"里报复—恢复；无记忆时退回纳什。
// ③ 策略型消费者：两期撇脂定价，等待者比例与耐心可调，比较无承诺均衡与"价格保证"承诺。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  const f0 = (x) => Math.round(x).toString();
  const f2 = (x) => x.toFixed(2);

  // ───────────────────────── 状态 ─────────────────────────
  let tab = "surge";
  const S = { k: 2, cap: 4, salient: true };
  const A = { memory: true, asym: false, firms: 2, bot: false, seed: 7, trained: null, running: false };
  const C = { s: 0.4, beta: 0.8 };
  const stats = { rides: "–", backlash: "–", conv: "–", punish: "–", skim: "–" };

  // ───────────────────────── 骨架 ─────────────────────────
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🤖 算法定价竞技场：峰时出清、Q 学习合谋与等待的消费者", "🤖 The algorithmic pricing arena: surge clearing, Q-learning collusion and the customer who waits")}</div>
      <div class="demo-row" style="margin-bottom:10px">
        <div class="demo-seg" id="apa-tabs">
          <button data-tab="surge" class="on">${T("① 峰时定价", "① Surge")}</button>
          <button data-tab="arena">${T("② 算法合谋竞技场", "② Collusion arena")}</button>
          <button data-tab="skim">${T("③ 策略型消费者", "③ Strategic consumers")}</button>
        </div>
      </div>
      <div id="apa-pane-surge"></div>
      <div id="apa-pane-arena" style="display:none"></div>
      <div id="apa-pane-skim" style="display:none"></div>
      <div class="stat-row" id="apa-stats">
        <div class="stat"><div class="k">${T("峰时：行程 / 反弹指数", "Surge: rides / backlash")}</div><div class="v" id="apa-st-surge">–</div></div>
        <div class="stat"><div class="k">${T("收敛价 vs 纳什", "Converged price vs Nash")}</div><div class="v acc" id="apa-st-conv">–</div></div>
        <div class="stat"><div class="k">${T("惩罚深度", "Punishment depth")}</div><div class="v" id="apa-st-pun">–</div></div>
        <div class="stat"><div class="k">${T("撇脂利润", "Skimming profit")}</div><div class="v" id="apa-st-skim">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "第 ② 页：看 Q 学习智能体<strong>只靠记忆</strong>从纳什价一路爬向垄断价——然后点“偏离测试”，看对手在下一期报复、再一起回到高价。算法自己找到了无名氏定理，这正是反垄断的难题。把记忆关掉，价格就落回纳什。第 ① 页拖需求冲击与封顶，看行程与反弹指数如何此消彼长；第 ③ 页拖等待者比例，看最优折扣怎么被压平。",
        "Tab ②: watch the Q-learners climb from the Nash price toward the monopoly price <strong>with nothing but memory</strong> — then hit the deviation test and see the rival retaliate next period before both drift back up. The algorithm found the folk theorem on its own, which is exactly the antitrust problem. Switch memory off and prices fall back to Nash. On tab ①, drag the demand spike and the cap to see rides and the backlash index trade off; on tab ③, drag the share of strategic waiters and watch the optimal markdown flatten."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);
  const setStats = () => {
    $("apa-st-surge").textContent = stats.rides + " / " + stats.backlash;
    $("apa-st-conv").textContent = stats.conv;
    $("apa-st-pun").textContent = stats.punish;
    $("apa-st-skim").textContent = stats.skim;
  };

  root.querySelectorAll("#apa-tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.tab;
    root.querySelectorAll("#apa-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    ["surge", "arena", "skim"].forEach((t) => { $("apa-pane-" + t).style.display = t === tab ? "" : "none"; });
  }));

  // ═══════════════════════ ① 峰时定价 ═══════════════════════
  // 需求 D(m) = k·100·(1.4 − 0.4m)，供给 S(m) = 50 + 50m，基准价 20 元
  const P0 = 20;
  const Dm = (k, m) => k * 100 * Math.max(0, 1.4 - 0.4 * m);
  const Sm = (m) => 50 + 50 * m;
  const clearM = (k) => (140 * k - 50) / (50 + 40 * k);
  function surgeOutcome(k, m, rationed) {
    const D = Dm(k, m), Sup = Sm(m);
    const rides = Math.min(D, Sup);
    const wait = 3 * Math.pow(Math.max(1, D / Sup), 1.5);
    // 乘客剩余：反需求 m(q) = 3.5 − 2.5 q/(k·100)。价格出清时服务的是估值最高的 Q 位；固定价随机配给时按比例摊薄。
    const csTop = (Q, price) => P0 * ((3.5 - price) * Q - 1.25 * Q * Q / (k * 100));
    let cs;
    if (rationed) { const frac = D > 0 ? rides / D : 0; cs = frac * csTop(D, m); }
    else cs = csTop(rides, m);
    return { m, D, Sup, rides, unserved: Math.max(0, D - rides), wait, drivers: Sup, cs };
  }
  const backlash = (m, salient) => 100 * (1 - Math.exp(-1.2 * (m - 1))) * (salient ? 1 : 0.4);

  $("apa-pane-surge").innerHTML = `
    <div class="demo-grid">
      <div class="demo-block">
        <label class="demo-label">${T("需求冲击（暴雨/散场）：需求 = 平时 ×", "Demand spike (storm / concert lets out): demand = normal ×")} <b id="apa-k-v">${f1(S.k)}</b></label>
        <input class="demo-slider" type="range" min="1" max="4" step="0.1" value="${S.k}" id="apa-k" />
        <label class="demo-label" style="margin-top:8px">${T("倍数封顶（4 = 不封顶）：", "Multiplier cap (4 = none): ")}<b id="apa-cap-v">${f1(S.cap)}×</b></label>
        <input class="demo-slider" type="range" min="1" max="4" step="0.1" value="${S.cap}" id="apa-cap" />
        <label class="demo-label" style="margin-top:8px">${T("倍数的显示方式（框架效应）", "How the multiplier is shown (framing)")}</label>
        <div class="demo-seg" id="apa-sal">
          <button data-v="1" class="on">${T("显示“2.1×”", "Shown as “2.1×”")}</button>
          <button data-v="0">${T("藏进一口价总额", "Hidden in an upfront total")}</button>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("每小时行程数 vs 价格倍数（青 = 实际完成，蓝 = 需求，绿 = 司机供给）", "Rides per hour vs multiplier (teal = completed, blue = demand, green = driver supply)")}</label>
        <div id="apa-surge-chart"></div>
      </div>
    </div>
    <div class="cmp-3" id="apa-surge-cmp"></div>
    <div class="demo-log" id="apa-surge-log" style="margin-top:10px"></div>`;

  function paintSurge() {
    const k = S.k, mStar = clearM(k), capped = S.cap < mStar, mUse = capped ? S.cap : mStar;
    const fixed = surgeOutcome(k, 1, true);
    const free = surgeOutcome(k, mStar, false);
    const cap = surgeOutcome(k, mUse, capped);
    $("apa-k-v").textContent = f1(k);
    $("apa-cap-v").textContent = f1(S.cap) + "×";
    const cell = (title, o, cls) => `<div class="cmp-cell ${cls}"><h5>${title}</h5>
      <div>${T("倍数", "Multiplier")}${T("：", ": ")}<b>${f2(o.m)}×</b>${T("（", " (")}$${f1(P0 * o.m)}${T("）", ")")}</div>
      <div>${T("完成行程", "Rides completed")}${T("：", ": ")}<b>${f0(o.rides)}</b> / ${T("需求", "demand")} ${f0(o.D)}</div>
      <div>${T("打不到车", "Unserved")}${T("：", ": ")}<b>${f0(o.unserved)}</b></div>
      <div>${T("在线司机", "Drivers online")}${T("：", ": ")}<b>${f0(o.drivers)}</b></div>
      <div>${T("平均等待", "Average wait")}${T("：", ": ")}<b>${f1(o.wait)} ${T("分钟", "min")}</b></div>
      <div>${T("乘客剩余", "Rider surplus")}${T("：", ": ")}<b>$${f0(o.cs)}</b></div>
      <div>${T("公平反弹指数", "Fairness backlash")}${T("：", ": ")}<b>${f0(backlash(o.m, S.salient))}</b>/100</div></div>`;
    $("apa-surge-cmp").innerHTML =
      cell(T("固定价（排队配给）", "Fixed price (queue rationing)"), fixed, "cold") +
      cell(T("峰时出清（不封顶）", "Surge, market clearing (no cap)"), free, "hl") +
      cell(capped ? T("峰时 + 封顶", "Surge with cap") : T("峰时 + 封顶（未触发）", "Surge with cap (not binding)"), cap, "");
    const res = lineChart({
      fns: [
        { f: (m) => Math.min(Dm(k, m), Sm(m)), cls: "line" },
        { f: (m) => Dm(k, m), cls: "line2" },
        { f: (m) => Sm(m), cls: "line4" },
      ],
      lo: 1, hi: 3.5, xlabel: T("价格倍数 m", "multiplier m"), markerX: mUse, markerLabel: (capped ? T("封顶 ", "cap ") : T("出清 ", "clears ")) + f2(mUse) + "×", forceZero: true, uid: "apa-s",
    });
    $("apa-surge-chart").innerHTML = chartBlock(res, [["var(--orange)", T("完成行程", "rides completed")], ["var(--blue)", T("需求", "demand")], ["var(--green)", T("司机供给", "driver supply")]]);
    const gain = free.rides - fixed.rides;
    const lines = [];
    lines.push(`<div class="ok">${T("出清倍数", "Clearing multiplier")} <b>${f2(mStar)}×</b>${T("：行程从 ", ": rides go from ")}${f0(fixed.rides)}${T(" 增到 ", " to ")}<b>${f0(free.rides)}</b>${T("（+", " (+")}${f0(100 * gain / fixed.rides)}%${T("），等待从 ", "), wait from ")}${f1(fixed.wait)}${T(" 分钟降到 ", " min to ")}${f1(free.wait)}${T(" 分钟——排队也是价格，只是付给了没有人。", " min — a queue is also a price, paid to nobody.")}</div>`);
    const bFree = backlash(mStar, S.salient), bCap = backlash(mUse, S.salient);
    lines.push(`<div class="${bFree > 55 ? "bad" : "warn"}">${T("公平反弹指数", "Backlash index")} <b>${f0(bFree)}</b>${S.salient ? T("（倍数显眼——双重权利：‘利用处境’那一格）", " (multiplier is salient — dual entitlement's ‘exploiting circumstances’ cell)") : T("（藏进总价——同一笔钱，反感约降六成，但透明度也降了）", " (hidden in the total — same money, roughly 60% less resentment, and less transparency)")}${capped ? T("；封顶到 ", "; capped at ") + f1(S.cap) + "× " + T("后指数 ", "the index falls to ") + f0(bCap) + T("，代价是少完成 ", " at the cost of ") + f0(free.rides - cap.rides) + T(" 次行程、多 ", " fewer rides and ") + f0(cap.unserved) + T(" 人打不到车。", " people left without a car.") : ""}</div>`);
    lines.push(`<div>${T("乘客剩余：固定价 $", "Rider surplus: fixed price $")}${f0(fixed.cs)}${T("（随机配给，稀释了高估值乘客） vs 出清 $", " (random rationing dilutes high-value riders) vs clearing $")}${f0(free.cs)}${T("——价格高了，但车给了最需要的人。等待成本尚未计入：算上它，固定价的账更难看。", " — the price is higher, but the cars went to those who needed them most. Waiting costs are not yet counted; add them and the fixed price looks worse.")}</div>`);
    $("apa-surge-log").innerHTML = lines.join("");
    stats.rides = f0(cap.rides); stats.backlash = f0(bCap);
    setStats();
  }
  $("apa-k").addEventListener("input", (e) => { S.k = +e.target.value; paintSurge(); });
  $("apa-cap").addEventListener("input", (e) => { S.cap = +e.target.value; paintSurge(); });
  root.querySelectorAll("#apa-sal button").forEach((b) => b.addEventListener("click", () => {
    S.salient = b.dataset.v === "1";
    root.querySelectorAll("#apa-sal button").forEach((x) => x.classList.toggle("on", x === b));
    paintSurge();
  }));

  // ═══════════════════════ ② 算法合谋竞技场 ═══════════════════════
  // 需求 q_i = a − b p_i + d · (对手均价)，单位成本 c_i。默认 a=44, b=2, d=1, c=8 → 纳什 20、垄断 26（与课文一致）。
  function marketParams() {
    const n = A.firms;
    const a = 44, b = A.bot ? 3 : 2, d = A.bot ? 1.5 : 1;
    const c = [];
    for (let i = 0; i < n; i++) c.push(A.asym && i === 1 ? 12 : 8);
    const avgR = (p, i) => { let s = 0; for (let j = 0; j < n; j++) if (j !== i) s += p[j]; return s / (n - 1); };
    const profit = (p) => p.map((pi, i) => (pi - c[i]) * Math.max(0, a - b * pi + d * avgR(p, i)));
    // 纳什：迭代最优反应 p_i = (a + d·avg + b c_i)/(2b)
    let pN = c.map((ci) => ci + 10);
    for (let it = 0; it < 500; it++) pN = pN.map((_, i) => (a + d * avgR(pN, i) + b * c[i]) / (2 * b));
    // 联合垄断：坐标上升 p_i = [a + d·avg + b c_i + (d/(n−1)) Σ_{j≠i}(p_j − c_j)]/(2b)
    let pM = c.map((ci) => ci + 15);
    for (let it = 0; it < 500; it++) pM = pM.map((_, i) => {
      let s = 0; for (let j = 0; j < n; j++) if (j !== i) s += pM[j] - c[j];
      return (a + d * avgR(pM, i) + b * c[i] + (d / (n - 1)) * s) / (2 * b);
    });
    const avg = (v) => v.reduce((x, y) => x + y, 0) / v.length;
    const lo = avg(pN) - 4, hi = avg(pM) + 4, K = 15;
    const grid = []; for (let i = 0; i < K; i++) grid.push(lo + (hi - lo) * i / (K - 1));
    return { n, a, b, d, c, profit, pN: avg(pN), pM: avg(pM), piN: avg(profit(pN)), piM: avg(profit(pM)), grid, K };
  }

  function train(P) {
    const M = marketParams();
    const { n, K, grid, profit } = M;
    let seed = A.seed;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
    const memory = A.memory;
    const nStates = memory ? Math.pow(K, n) : 1;
    const alpha = 0.15, gamma = memory ? 0.95 : 0; // 无记忆：明天不取决于今天，γ=0 即多臂老虎机
    const floor = memory ? 0 : 0.05;
    const beta = Math.log(1 / 0.001) / (P * 0.8);
    const Q = [];
    for (let i = 0; i < n; i++) {
      const q = new Float64Array(nStates * K);
      for (let ai = 0; ai < K; ai++) { // 初始化为“对手随机时”的平均值（Calvano 做法）
        let tot = 0;
        for (let t = 0; t < 100; t++) { const p = []; for (let j = 0; j < n; j++) p.push(grid[Math.floor(rnd() * K)]); p[i] = grid[ai]; tot += profit(p)[i]; }
        const v = tot / 100 / (1 - gamma);
        for (let st = 0; st < nStates; st++) q[st * K + ai] = v;
      }
      Q.push(q);
    }
    const argmax = (arr, off) => { let bi = 0, bv = -Infinity; for (let k = 0; k < K; k++) if (arr[off + k] > bv) { bv = arr[off + k]; bi = k; } return bi; };
    let state = 0; const acts = new Array(n).fill(0);
    const series = []; let acc = 0, accN = 0; const bucket = Math.max(100, Math.floor(P / 200));
    for (let t = 0; t < P; t++) {
      const eps = Math.max(floor, Math.exp(-beta * t));
      for (let i = 0; i < n; i++) acts[i] = rnd() < eps ? Math.floor(rnd() * K) : argmax(Q[i], state * K);
      const p = acts.map((k) => grid[k]); const pi = profit(p);
      let ns = 0; if (memory) for (let i = 0; i < n; i++) ns = ns * K + acts[i];
      for (let i = 0; i < n; i++) { const off = state * K + acts[i]; const best = gamma ? Q[i][ns * K + argmax(Q[i], ns * K)] : 0; Q[i][off] += alpha * (pi[i] + gamma * best - Q[i][off]); }
      state = ns; acc += p.reduce((x, y) => x + y, 0) / n; accN++;
      if (accN === bucket) { series.push(acc / accN); acc = 0; accN = 0; }
    }
    const tail = series.slice(Math.max(0, Math.floor(series.length * 0.9)));
    const conv = tail.reduce((x, y) => x + y, 0) / tail.length;
    return { M, Q, K, grid, n, memory, state, series, conv, argmax, bucket, P };
  }

  function deviationTest(R) {
    const { Q, K, grid, n, memory, argmax } = R;
    let st = R.state;
    const devIdx = grid.reduce((bi, g, i) => (Math.abs(g - R.M.pN) < Math.abs(grid[bi] - R.M.pN) ? i : bi), 0);
    const log = []; const DEV = 6, L = 22;
    for (let t = 0; t < L; t++) {
      const ac = []; for (let i = 0; i < n; i++) ac.push(argmax(Q[i], st * K));
      if (t === DEV) ac[0] = devIdx;
      log.push(ac.map((k) => grid[k]));
      let ns = 0; if (memory) for (let i = 0; i < n; i++) ns = ns * K + ac[i];
      st = ns;
    }
    const pre = log[DEV - 1][1];
    let minRival = Infinity; for (let t = DEV + 1; t < Math.min(L, DEV + 6); t++) minRival = Math.min(minRival, log[t][1]);
    const depth = pre - minRival;
    let recover = null;
    for (let t = DEV + 1; t < L; t++) { if (log[t].every((p, i) => Math.abs(p - log[DEV - 1][i]) < 1e-9)) { recover = t - DEV; break; } }
    return { log, DEV, depth, recover, pre };
  }

  $("apa-pane-arena").innerHTML = `
    <div class="demo-grid">
      <div class="demo-block">
        <label class="demo-label">${T("智能体的记忆（能否看到上一期双方价格）", "Agent memory (can it see last period's prices?)")}</label>
        <div class="demo-seg" id="apa-mem"><button data-v="1" class="on">${T("有记忆", "Memory on")}</button><button data-v="0">${T("无记忆", "Memory off")}</button></div>
        <label class="demo-label" style="margin-top:8px">${T("成本", "Costs")}</label>
        <div class="demo-seg" id="apa-asym"><button data-v="0" class="on">${T("对称（8, 8）", "Symmetric (8, 8)")}</button><button data-v="1">${T("不对称（8, 12）", "Asymmetric (8, 12)")}</button></div>
        <label class="demo-label" style="margin-top:8px">${T("厂商数", "Firms")}</label>
        <div class="demo-seg" id="apa-firms"><button data-v="2" class="on">2</button><button data-v="3">${T("3（新进入者）", "3 (an entrant)")}</button></div>
        <label class="demo-label" style="margin-top:8px">${T("消费者购物机器人（需求弹性更高）", "Consumer shopping bot (higher demand elasticity)")}</label>
        <div class="demo-seg" id="apa-bot"><button data-v="0" class="on">${T("关", "Off")}</button><button data-v="1">${T("开", "On")}</button></div>
        <div class="demo-btns">
          <button class="demo-btn" id="apa-run">${T("▶ 训练 200,000 期", "▶ Train 200,000 periods")}</button>
          <button class="demo-btn" id="apa-dev" disabled>${T("⚡ 偏离测试", "⚡ Deviation test")}</button>
        </div>
        <div class="demo-log" id="apa-arena-log"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label" id="apa-arena-chart-lab">${T("平均价格随训练推进（青）；红 = 纳什价，绿 = 垄断价", "Average price over training (teal); red = Nash, green = monopoly")}</label>
        <div id="apa-arena-chart"></div>
        <label class="demo-label" style="margin-top:8px">${T("偏离测试：收敛后各智能体的贪婪策略价格（青 = 甲，蓝 = 乙，红 = 丙）", "Deviation test: greedy-policy prices after convergence (teal = A, blue = B, red = C)")}</label>
        <div id="apa-dev-chart"></div>
      </div>
    </div>`;

  function paintArenaIdle() {
    const M = marketParams();
    $("apa-arena-log").innerHTML = `<div>${T("市场", "Market")}${T("：", ": ")}q_i = ${M.a} − ${M.b}p_i + ${M.d}·${T("对手均价", "avg rival price")}${T("，成本 ", ", costs ")}${M.c.join(", ")}${T("。纳什价 ", ". Nash price ")}<b>${f2(M.pN)}</b>${T("，垄断价 ", ", monopoly price ")}<b>${f2(M.pM)}</b>${T("；每家利润 ", "; profit per firm ")}${f0(M.piN)} → ${f0(M.piM)}${T("。", ".")}</div>
      <div>${T("智能体只看得到 15 个价位的网格、上一期的价格（若有记忆）和自己的利润。没有通信。点“训练”。", "Each agent sees only a 15-price grid, last period's prices (if memory is on) and its own profit. No communication. Press “Train.”")}</div>`;
    $("apa-arena-chart").innerHTML = ""; $("apa-dev-chart").innerHTML = "";
    $("apa-dev").disabled = true;
  }
  function paintArenaResult(R) {
    const { M, series, conv } = R;
    const idx = (conv - M.pN) / (M.pM - M.pN);
    const res = lineChart({
      fns: [
        { f: (x) => series[Math.min(series.length - 1, Math.max(0, Math.round(x)))], cls: "line" },
        { f: () => M.pN, cls: "line3" },
        { f: () => M.pM, cls: "line4" },
      ],
      lo: 0, hi: series.length - 1, samples: series.length - 1, xlabel: T("训练期（×" + R.bucket + "）", "training periods (×" + R.bucket + ")"), uid: "apa-a",
    });
    $("apa-arena-chart").innerHTML = chartBlock(res, [["var(--orange)", T("平均价", "average price")], ["var(--red)", T("纳什", "Nash")], ["var(--green)", T("垄断", "monopoly")]]);
    const lines = [];
    lines.push(`<div class="${idx > 0.25 ? "bad" : "ok"}">${T("收敛价（最后 10% 期的均值）", "Converged price (mean of the last 10% of periods)")}${T("：", ": ")}<b>${f2(conv)}</b>${T("，纳什 ", ", Nash ")}${f2(M.pN)}${T("，垄断 ", ", monopoly ")}${f2(M.pM)}${T("；合谋指数 ", "; collusion index ")}<b>${f2(Math.max(0, Math.min(1.2, idx)))}</b>${T("（0 = 纳什，1 = 垄断）。", " (0 = Nash, 1 = monopoly).")}</div>`);
    if (!R.memory) lines.push(`<div>${T("无记忆：策略无法条件于对手上一期的行为，惩罚无从实施——智能体只是一个多臂老虎机，学到的是对对手固定价格的最优反应，即纳什。", "No memory: strategies cannot condition on the rival's last move, so punishment is impossible — the agent is just a bandit learning a best response to a fixed rival price, which is Nash.")}</div>`);
    else lines.push(`<div>${T("有记忆：智能体能“记住”对手上一期是否降价，并据此定价——这就是无名氏定理需要的原料。价格高于纳什不必然是合谋，点“偏离测试”看有没有惩罚。", "Memory on: an agent can “remember” whether the rival cut last period and price accordingly — the raw material of the folk theorem. A price above Nash is not proof of collusion; run the deviation test to look for punishment.")}</div>`);
    lines.push(`<div class="warn">${T("注意：结果随随机种子而变（每次训练换一个种子）；Calvano 等用了几百万期与更慢的探索衰减，这里只有 20 万期，收敛价通常在纳什与垄断之间的中段。", "Note: results vary with the random seed (each run uses a new one); Calvano et al. trained for millions of periods with slower exploration decay — here it is 200k, and the converged price usually lands in the middle between Nash and monopoly.")}</div>`);
    $("apa-arena-log").innerHTML = lines.join("");
    $("apa-dev-chart").innerHTML = "";
    $("apa-dev").disabled = false;
    stats.conv = f1(conv) + " vs " + f1(M.pN); stats.punish = "–";
    setStats();
  }
  function paintDeviation(R, D) {
    const { log, DEV, depth, recover } = D;
    const n = R.n;
    const cls = ["line", "line2", "line3"];
    const fns = [];
    for (let i = 0; i < n; i++) fns.push({ f: (x) => log[Math.min(log.length - 1, Math.max(0, Math.round(x)))][i], cls: cls[i] });
    fns.push({ f: () => R.M.pN, cls: "line4" });
    const res = lineChart({ fns, lo: 0, hi: log.length - 1, samples: log.length - 1, xlabel: T("期", "period"), markerX: DEV, markerLabel: T("甲被强制降到纳什价", "A forced to Nash price"), uid: "apa-d" });
    const legend = [["var(--orange)", T("甲", "A")], ["var(--blue)", T("乙", "B")]];
    if (n === 3) legend.push(["var(--red)", T("丙", "C")]);
    legend.push(["var(--green)", T("纳什价", "Nash price")]);
    $("apa-dev-chart").innerHTML = chartBlock(res, legend);
    const lines = $("apa-arena-log");
    const rivalNext = log[DEV + 1][1], pre = log[DEV - 1][1];
    let verdict;
    if (depth > 0.5) verdict = `<div class="bad">${T("惩罚！", "Punishment!")} ${T("甲在第 ", "A cut in period ")}${DEV}${T(" 期被强制降价后，乙在下一期从 ", "; next period B went from ")}${f2(pre)}${T(" 降到 ", " to ")}<b>${f2(rivalNext)}</b>${T("（五期内最低 ", " (lowest within five periods ")}${f2(pre - depth)}${T("），惩罚深度 ", "), punishment depth ")}<b>${f2(depth)}</b>${recover != null ? T("；", "; ") + recover + T(" 期后双方回到偏离前的价格——惩罚—恢复，这就是默契合谋的签名。", " periods later both are back at the pre-deviation prices — punish and recover, the signature of tacit collusion.") : T("；观察窗口内未完全恢复。", "; no full recovery within the window.")}</div>`;
    else verdict = `<div class="ok">${T("没有明显惩罚：乙对甲的降价", "No clear punishment: B's response to A's cut is")} ${rivalNext < pre - 1e-9 ? T("只是小幅跟进", "only a small follow-on cut") : T("没有反应", "no reaction")}${T("——这更像各自的最优反应，而不是带报复的策略。", " — this looks like independent best-responding, not a strategy with retaliation.")}</div>`;
    lines.innerHTML += verdict;
    stats.punish = f1(depth);
    setStats();
  }
  const seg = (id, setter) => root.querySelectorAll("#" + id + " button").forEach((b) => b.addEventListener("click", () => {
    setter(b.dataset.v);
    root.querySelectorAll("#" + id + " button").forEach((x) => x.classList.toggle("on", x === b));
    A.trained = null; paintArenaIdle();
  }));
  seg("apa-mem", (v) => { A.memory = v === "1"; });
  seg("apa-asym", (v) => { A.asym = v === "1"; });
  seg("apa-firms", (v) => { A.firms = +v; });
  seg("apa-bot", (v) => { A.bot = v === "1"; });
  $("apa-run").addEventListener("click", () => {
    if (A.running) return;
    A.running = true; $("apa-run").disabled = true;
    $("apa-arena-log").innerHTML = `<div class="warn">${T("训练中……", "Training…")}</div>`;
    setTimeout(() => {
      try { A.seed += 1; A.trained = train(200000); paintArenaResult(A.trained); }
      finally { A.running = false; $("apa-run").disabled = false; }
    }, 20);
  });
  $("apa-dev").addEventListener("click", () => { if (A.trained) paintDeviation(A.trained, deviationTest(A.trained)); });
  paintArenaIdle();

  // ═══════════════════════ ③ 策略型消费者 ═══════════════════════
  // 100 个消费者，估值 v ~ U[0,100]；比例 s 为策略型（若 v − p1 < β(v − p2) 则等待）。企业不贴现。
  const cut = (p1, p2, beta) => (p2 < p1 ? Math.min(100, Math.max(p1, (p1 - beta * p2) / (1 - beta))) : p1);
  function p2best(p1, vstar, s) {
    let best = { p: 0, pi: -1 };
    for (let p2 = 0; p2 <= 100; p2 += 0.5) { const q = (1 - s) * Math.max(0, p1 - p2) + s * Math.max(0, vstar - p2); const pi = p2 * q; if (pi > best.pi + 1e-9) best = { p: p2, pi }; }
    return best;
  }
  function noCommit(p1, s, beta) {
    let lo = p1, hi = 100; // g(v) = cut(p1, p2best(v)) − v 单调递减 → 二分
    for (let it = 0; it < 30; it++) { const mid = (lo + hi) / 2; const g = cut(p1, p2best(p1, mid, s).p, beta) - mid; if (g > 0) lo = mid; else hi = mid; }
    const vstar = (lo + hi) / 2, b = p2best(p1, vstar, s);
    const q1 = (1 - s) * Math.max(0, 100 - p1) + s * Math.max(0, 100 - vstar);
    const q2 = (1 - s) * Math.max(0, p1 - b.p) + s * Math.max(0, vstar - b.p);
    return { p1, p2: b.p, vstar, q1, q2, total: p1 * q1 + b.pi };
  }
  function commit(p1, p2, s, beta) {
    const vstar = cut(p1, p2, beta);
    const q1 = (1 - s) * (100 - p1) + s * (100 - vstar);
    const q2 = (1 - s) * Math.max(0, p1 - p2) + s * Math.max(0, vstar - p2);
    return { p1, p2, vstar, q1, q2, total: p1 * q1 + p2 * q2 };
  }
  function bestNoCommit(s, beta, step) {
    let best = null;
    for (let p1 = 30; p1 <= 90; p1 += step) { const r = noCommit(p1, s, beta); if (!best || r.total > best.total) best = r; }
    return best;
  }
  function bestCommit(s, beta, step) {
    let best = null;
    for (let p1 = 30; p1 <= 90; p1 += step) for (let p2 = 10; p2 <= p1; p2 += step) { const r = commit(p1, p2, s, beta); if (!best || r.total > best.total) best = r; }
    return best;
  }

  $("apa-pane-skim").innerHTML = `
    <div class="demo-grid">
      <div class="demo-block">
        <label class="demo-label">${T("策略型消费者（会等第二期）的比例 s = ", "Share of strategic consumers (who may wait for period 2), s = ")}<b id="apa-s-v">${f2(C.s)}</b></label>
        <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${C.s}" id="apa-s" />
        <label class="demo-label" style="margin-top:8px">${T("等待者的耐心 β（第二期剩余在他眼里值多少）= ", "Waiters' patience β (how much period-2 surplus is worth to them) = ")}<b id="apa-b-v">${f2(C.beta)}</b></label>
        <input class="demo-slider" type="range" min="0.5" max="0.95" step="0.05" value="${C.beta}" id="apa-b" />
        <div class="demo-log" id="apa-skim-log" style="margin-top:10px"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("最优两期利润 vs 策略型比例 s（青 = 无承诺，蓝 = 价格保证承诺，红 = 单一价格 2500）", "Optimal two-period profit vs strategic share s (teal = no commitment, blue = price-guarantee commitment, red = single price 2,500)")}</label>
        <div id="apa-skim-chart"></div>
      </div>
    </div>
    <div class="cmp-3" id="apa-skim-cmp"></div>`;

  let skimChartKey = null;
  function paintSkim() {
    $("apa-s-v").textContent = f2(C.s); $("apa-b-v").textContent = f2(C.beta);
    const myopic = bestNoCommit(0, C.beta, 0.5);
    const nc = bestNoCommit(C.s, C.beta, 0.5);
    const cm = bestCommit(C.s, C.beta, 0.5);
    const cell = (title, o, cls, note) => `<div class="cmp-cell ${cls}"><h5>${title}</h5>
      <div>${T("第一期价格", "Period-1 price")}${T("：", ": ")}<b>$${f1(o.p1)}</b></div>
      <div>${T("第二期价格", "Period-2 price")}${T("：", ": ")}<b>$${f1(o.p2)}</b>${T("（折扣 ", " (markdown ")}${f0(100 * (1 - o.p2 / o.p1))}%${T("）", ")")}</div>
      <div>${T("第一期 / 第二期销量", "Units sold, period 1 / 2")}${T("：", ": ")}${f0(o.q1)} / ${f0(o.q2)}</div>
      <div>${T("总利润", "Total profit")}${T("：", ": ")}<b>${f0(o.total)}</b></div>
      <div style="color:var(--muted);font-size:12.5px;margin-top:4px">${note}</div></div>`;
    $("apa-skim-cmp").innerHTML =
      cell(T("基准：全部短视", "Benchmark: all myopic"), myopic, "cold", T("撇脂的理想情形：先高后低，比单价 2500 多 33%。", "Ideal skimming: high then low, 33% above the single price of 2,500.")) +
      cell(T("无承诺（消费者理性预期第二期价格）", "No commitment (consumers rationally expect p₂)"), nc, "hl", T("企业事后最优地定第二期价格；等待者的门槛估值 v* = ", "The firm sets p₂ optimally ex post; waiters' cutoff value v* = ") + f0(nc.vstar) + ".") +
      cell(T("价格保证（可信地预先宣布第二期价格）", "Price guarantee (credibly pre-announce p₂)"), cm, "", T("承诺让企业成为定规则的人，而不是被预期牵着走。", "Commitment makes the firm the rule-setter rather than the one led by expectations."));
    const loss = myopic.total - nc.total, gainC = cm.total - nc.total;
    const lines = [];
    lines.push(`<div class="${loss > 1 ? "bad" : "ok"}">${T("等待造成的利润损失", "Profit lost to waiting")}${T("：", ": ")}<b>${f0(loss)}</b>${T("（", " (")}${f1(100 * loss / myopic.total)}%${T(" of 3333）；最优应对是收窄折扣：", " of 3,333); the best response narrows the markdown: ")}${f0(100 * (1 - myopic.p2 / myopic.p1))}% → <b>${f0(100 * (1 - nc.p2 / nc.p1))}%</b>${T("。", ".")}</div>`);
    lines.push(`<div>${T("承诺的价值", "Value of commitment")}${T("：", ": ")}<b>${gainC > 0.5 ? "+" + f0(gainC) : "≈ 0"}</b>${gainC > 0.5 ? T("——当几乎所有人都会等时，可信的“降一点但比你以为的少”才有价值；注意“绝不降价”并不是最优承诺（那等于单价 2500）。", " — commitment pays only when nearly everyone waits, and the optimal promise is “we will cut a little, less than you think,” not “never” (that collapses to the single price, 2,500).") : T("——短视者足够多时，企业宁愿让等待者去等，用短视者撑起第一期，承诺没有额外价值。", " — with enough myopic buyers the firm lets the waiters wait and lives off the myopic in period 1; commitment adds nothing.")}</div>`);
    lines.push(`<div class="warn">${T("科斯猜想的影子：把 s 拉到 1、β 拉高，第一期价格塌向第二期——耐用品垄断者被自己的未来自我竞争掉了。", "The Coase conjecture's shadow: push s to 1 and β up, and p₁ collapses toward p₂ — the durable-goods monopolist is competed down by its own future self.")}</div>`);
    $("apa-skim-log").innerHTML = lines.join("");
    stats.skim = f0(nc.total);
    setStats();
    // 曲线：利润 vs s（只在 β 变化时重算）
    const key = f2(C.beta);
    if (skimChartKey !== key) {
      skimChartKey = key;
      const N = 20, ncs = [], cms = [];
      for (let i = 0; i <= N; i++) { const s = i / N; ncs.push(bestNoCommit(s, C.beta, 1).total); cms.push(bestCommit(s, C.beta, 2).total); }
      const at = (arr, x) => { const u = x * N, i = Math.floor(u), j = Math.min(N, i + 1), w = u - i; return arr[i] * (1 - w) + arr[j] * w; };
      const res = lineChart({ fns: [{ f: (x) => at(ncs, x), cls: "line" }, { f: (x) => at(cms, x), cls: "line2" }, { f: () => 2500, cls: "line3" }], lo: 0, hi: 1, samples: 60, xlabel: T("策略型比例 s", "strategic share s"), markerX: C.s, markerLabel: "s = " + f2(C.s), uid: "apa-k" });
      $("apa-skim-chart").innerHTML = chartBlock(res, [["var(--orange)", T("无承诺", "no commitment")], ["var(--blue)", T("价格保证", "price guarantee")], ["var(--red)", T("单一价格", "single price")]]);
    } else {
      // 只更新标记线：重画便宜的图
      const svg = $("apa-skim-chart").querySelector("svg");
      if (svg) { const mk = svg.querySelector(".marker"); if (mk) { const W = 560, mL = 50, mR = 14; const px = mL + C.s * (W - mR - mL); mk.setAttribute("x1", px); mk.setAttribute("x2", px); const lbl = svg.querySelector("text[style]"); if (lbl) { lbl.setAttribute("x", px); lbl.textContent = "s = " + f2(C.s); } } }
    }
  }
  $("apa-s").addEventListener("input", (e) => { C.s = +e.target.value; paintSkim(); });
  $("apa-b").addEventListener("input", (e) => { C.beta = +e.target.value; paintSkim(); });

  paintSurge();
  paintSkim();
  setStats();
}
