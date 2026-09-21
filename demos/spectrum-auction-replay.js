// 交互演示：FCC 频谱拍卖回放——三个标签页：
// ① SMRA 回放：6 张牌照 × 4 个竞标者，可编辑估值与互补奖金，逐轮跑同时多轮上升拍卖（活动规则、最低加价、直白出价），
//    报告配置效率、收入与暴露损失；可开“分期付款”（C 区块式期权型出价与违约）与“暗码出价”（两家按区域分地盘）。
// ② 反向时钟（激励拍卖）：8 家电视台，降价时钟 + 重新打包可行性检查（最多保留 k 家），被“冻结”的电视台拿到更高的价格；
//    “我现在该退出吗？”面板演示显然防策略性（OSP）。
// ③ 清算目标：正向需求曲线 vs 反向成本曲线，找出正向收入能覆盖反向成本的最大清算目标。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "fcc-";

  // ───────────────────────── 共用工具 ─────────────────────────
  const fmt = (x) => (Number.isInteger(x) ? String(x) : (+x).toFixed(1).replace(/\.0$/, ""));
  const money = (x) => "$" + fmt(x) + "M";
  const pct = (x) => (100 * x).toFixed(1) + "%";
  let seed = 7;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };

  // ───────────────────────── Tab 1 数据 ─────────────────────────
  const LIC = ["A1", "A2", "A3", "B1", "B2", "B3"]; // 3 个区域 × 2 个频段
  const REGION = [1, 2, 3, 1, 2, 3];
  const BAND = [0, 0, 0, 1, 1, 1];
  const ADJ_PAIRS = [[0, 1], [1, 2], [3, 4], [4, 5]]; // 同一频段的相邻区域
  const BIDDERS = [
    { name: T("全国运营商 N", "National carrier N"), short: "N", color: "var(--orange)", v: [26, 24, 28, 24, 22, 26], bonus: 8, cash: false },
    { name: T("区域运营商 R", "Regional carrier R"), short: "R", color: "var(--blue)", v: [34, 30, 6, 32, 28, 6], bonus: 10, cash: false },
    { name: T("小企业 S（现金紧）", "Small firm S (cash-tight)"), short: "S", color: "var(--green)", v: [14, 12, 26, 12, 10, 24], bonus: 4, cash: true },
    { name: T("投机者 K", "Speculator K"), short: "K", color: "var(--red)", v: [12, 10, 14, 10, 9, 12], bonus: 0, cash: false },
  ];
  const INC = 2; // 最低加价（$M）
  const OPEN = 6; // 起拍价
  let installment = false, codeBid = false;
  let optionFactor = 1.4;
  let smra = null, timer = null;

  // 估值：包 S（bitmask）对竞标者 i 的价值 = 单张之和 + 相邻同频段对数 × 奖金
  function packValue(i, mask, eff) {
    const b = BIDDERS[i];
    let v = 0;
    for (let k = 0; k < 6; k++) if (mask & (1 << k)) v += b.v[k];
    for (const [a, c] of ADJ_PAIRS) if ((mask & (1 << a)) && (mask & (1 << c))) v += b.bonus;
    if (eff && installment && b.cash) v *= optionFactor; // 期权型收益：分期 + 可违约
    return v;
  }
  const popcount = (m) => { let c = 0; while (m) { c += m & 1; m >>= 1; } return c; };

  // 暗码出价：N 让出区域 3，R 让出区域 1（用出价尾数“签名”）
  function allowed(i, k) {
    if (!codeBid) return true;
    if (i === 0 && REGION[k] === 3) return false;
    if (i === 1 && REGION[k] === 1) return false;
    return true;
  }

  function newSMRA() {
    return { round: 0, price: Array(6).fill(OPEN - INC), high: Array(6).fill(-1), elig: [6, 6, 6, 6], hist: [], phist: [], log: [], done: false };
  }

  // 一轮：每个竞标者选出“给定站立价格下剩余最大的包”，受资格点数限制；同一牌照多人新出价时随机抽一个站立
  function stepSMRA(s) {
    if (s.done) return;
    s.round++;
    const newBids = Array.from({ length: 6 }, () => []);
    const chosen = [];
    for (let i = 0; i < 4; i++) {
      let best = 0, bestS = 0;
      for (let mask = 0; mask < 64; mask++) {
        if (popcount(mask) > s.elig[i]) continue;
        let cost = 0, ok = true;
        for (let k = 0; k < 6; k++) if (mask & (1 << k)) {
          if (!allowed(i, k)) { ok = false; break; }
          cost += s.high[k] === i ? s.price[k] : s.price[k] + INC;
        }
        if (!ok) continue;
        const sur = packValue(i, mask, true) - cost;
        if (sur > bestS + 1e-9 || (Math.abs(sur - bestS) < 1e-9 && popcount(mask) > popcount(best))) { bestS = sur; best = mask; }
      }
      chosen.push(best);
      for (let k = 0; k < 6; k++) if ((best & (1 << k)) && s.high[k] !== i) newBids[k].push(i);
    }
    let any = false;
    const lines = [];
    for (let k = 0; k < 6; k++) {
      if (newBids[k].length === 0) continue;
      any = true;
      const w = newBids[k][Math.floor(rnd() * newBids[k].length)];
      s.price[k] += INC;
      s.high[k] = w;
      const tag = codeBid && (w === 0 || w === 1) ? T("（尾数 …" + (w === 0 ? "1" : "3") + "：暗号“我要区域 " + (w === 0 ? 1 : 3) + "”）", " (ends in …" + (w === 0 ? "1" : "3") + ": signal “region " + (w === 0 ? 1 : 3) + " is mine”)") : "";
      lines.push(LIC[k] + " → " + BIDDERS[w].name + " " + money(s.price[k]) + (newBids[k].length > 1 ? T("（" + newBids[k].length + " 人同时出价，抽签）", " (" + newBids[k].length + " bids, tie drawn)") : "") + tag);
    }
    // 活动规则：资格点数 = 本轮活动量（站立 + 新出价），只能降不能升
    for (let i = 0; i < 4; i++) s.elig[i] = Math.min(s.elig[i], popcount(chosen[i]));
    s.hist.push([...s.high]);
    s.phist.push(s.price.reduce((a, p, k) => a + (s.high[k] >= 0 ? p : 0), 0));
    s.log.push({ r: s.round, lines, elig: [...s.elig] });
    if (!any) s.done = true;
  }

  // 效率基准：枚举 5^6 种配置（含不分配），用真实（非期权）估值
  function efficient() {
    let best = -1, bestA = null;
    const assign = Array(6).fill(-1);
    const rec = (k) => {
      if (k === 6) {
        const masks = [0, 0, 0, 0];
        for (let j = 0; j < 6; j++) if (assign[j] >= 0) masks[assign[j]] |= 1 << j;
        let tot = 0;
        for (let i = 0; i < 4; i++) tot += packValue(i, masks[i], false);
        if (tot > best) { best = tot; bestA = [...assign]; }
        return;
      }
      for (let i = -1; i < 4; i++) { assign[k] = i; rec(k + 1); }
    };
    rec(0);
    return { value: best, assign: bestA };
  }

  function summarize(s) {
    const masks = [0, 0, 0, 0], pay = [0, 0, 0, 0];
    for (let k = 0; k < 6; k++) if (s.high[k] >= 0) { masks[s.high[k]] |= 1 << k; pay[s.high[k]] += s.price[k]; }
    let value = 0, revenue = 0, exposure = [], defaults = [];
    for (let i = 0; i < 4; i++) {
      const tv = packValue(i, masks[i], false);
      value += tv;
      const sur = tv - pay[i];
      if (masks[i] && sur < -1e-9 && !(installment && BIDDERS[i].cash)) exposure.push({ i, sur });
      if (installment && BIDDERS[i].cash && masks[i] && pay[i] > tv) {
        // 分期付款：现金紧的赢家发现真实价值付不起 → 违约，牌照退回，政府只收到首付（假设 10%）
        defaults.push({ i, pay: pay[i], tv });
        revenue += pay[i] * 0.1;
        value -= tv; // 牌照被卡在诉讼里，暂时没人用
      } else revenue += pay[i];
    }
    const eff = efficient();
    return { masks, pay, value, revenue, exposure, defaults, eff, efficiency: eff.value > 0 ? value / eff.value : 0 };
  }

  // ───────────────────────── Tab 2 数据 ─────────────────────────
  // 干扰簇：同一簇里的电视台在清算后的窄频段里互相干扰，每簇最多只能留 k 家继续播出（真实拍卖里是几百万条成对干扰约束）
  const CLUSTERS = [{ name: T("东部簇", "East cluster"), m: [0, 1, 2, 7] }, { name: T("中部簇", "Central cluster"), m: [2, 3, 4] }, { name: T("西部簇", "West cluster"), m: [4, 5, 6, 7] }];
  const STATIONS = [
    { name: "KAAA", v: 12 }, { name: "KBBB", v: 20 }, { name: "KCCC", v: 55 }, { name: "KDDD", v: 30 },
    { name: "KEEE", v: 8 }, { name: "KFFF", v: 42 }, { name: "KGGG", v: 25 }, { name: "KHHH", v: 65 },
  ];
  const clusterOf = (i) => CLUSTERS.filter((c) => c.m.includes(i));
  let keepK = 1, clockStart = 80, clockStep = 5, focusStation = 2;
  let rev = null, revTimer = null;

  function newReverse() {
    return { round: 0, price: clockStart, status: STATIONS.map(() => "active"), pay: STATIONS.map(() => null), exitedAt: STATIONS.map(() => null), log: [], done: false };
  }
  // 一轮：时钟下降一步；每家仍活跃的电视台：若新价格 < 自己的价值 → 想退出；可行性检查：已退出（留在空中）的台数 + 1 ≤ k 才允许退出，否则冻结在上一轮价格
  function stepReverse(r) {
    if (r.done) return;
    r.round++;
    const prev = r.price;
    r.price = Math.max(0, r.price - clockStep);
    const lines = [];
    // 可行性检查：站 i 退出后，它所在的每个干扰簇里“继续播出”的台数都不能超过 k
    const feasible = (i) => clusterOf(i).every((c) => c.m.filter((j) => j !== i && r.status[j] === "exited").length + 1 <= keepK);
    const fullCluster = (i) => clusterOf(i).find((c) => c.m.filter((j) => j !== i && r.status[j] === "exited").length + 1 > keepK);
    for (let i = 0; i < STATIONS.length; i++) {
      if (r.status[i] !== "active") continue;
      if (r.price < STATIONS[i].v) {
        if (feasible(i)) {
          r.status[i] = "exited"; r.exitedAt[i] = prev;
          lines.push(STATIONS[i].name + T("：价格 " + money(r.price) + " 低于我的价值 " + money(STATIONS[i].v) + "，退出——可行性检查通过，继续播出，拿 $0。", ": price " + money(r.price) + " is below my value " + money(STATIONS[i].v) + "; exit — repacking feasible, stays on air, receives $0."));
        } else {
          r.status[i] = "frozen"; r.pay[i] = prev;
          const c = fullCluster(i);
          lines.push("<b>" + STATIONS[i].name + "</b>" + T("：想退出，但" + c.name + "里已经有 " + keepK + " 家留在空中（" + c.m.filter((j) => j !== i && r.status[j] === "exited").map((j) => STATIONS[j].name).join("、") + "），装不下它——SAT 求解器说“不可行”，冻结在 " + money(prev) + "，卖出。", ": wants to exit, but the " + c.name + " already keeps " + keepK + " station(s) on air (" + c.m.filter((j) => j !== i && r.status[j] === "exited").map((j) => STATIONS[j].name).join(", ") + ") and cannot fit it — the SAT solver says “infeasible”; frozen at " + money(prev) + " and sold."));
        }
      }
    }
    if (r.price <= 0) {
      for (let i = 0; i < STATIONS.length; i++) if (r.status[i] === "active") { r.status[i] = "frozen"; r.pay[i] = 0; }
    }
    r.log.push({ r: r.round, price: r.price, lines });
    if (r.status.every((x) => x !== "active")) r.done = true;
  }

  // ───────────────────────── Tab 3 数据 ─────────────────────────
  let target = 84, demandStrength = 1.0, costSteep = 1.0;
  const FIXED = 1.75; // 重新打包基金（约 $1.75B）
  const forwardRevenue = (m) => demandStrength * (0.30 * m - 0.0008 * m * m); // $B，凹函数：每多 1 MHz 运营商愿付的钱递减
  const reverseCost = (m) => costSteep * 0.0792 * Math.exp(m / 18.08) + FIXED; // $B，凸函数：清得越多要买越贵的台、越多台被冻结（按 2017 年各阶段的数量级校准）
  const TARGETS = [42, 48, 54, 60, 66, 72, 78, 84, 108, 114, 126]; // FCC 2016–17 的清算目标阶梯

  // ───────────────────────── 骨架 ─────────────────────────
  let tab = 1;
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("📡 FCC 频谱拍卖回放：把 1994–2017 的设计与事故装进一个沙盘", "📡 FCC spectrum auction replay: 1994–2017's designs and accidents in one sandbox")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="${P}tabs">
          <button class="on" data-tab="1">${T("① SMRA 回放", "① SMRA replay")}</button>
          <button data-tab="2">${T("② 反向时钟（激励拍卖）", "② Reverse clock (incentive auction)")}</button>
          <button data-tab="3">${T("③ 清算目标", "③ Clearing target")}</button>
        </div>
      </div>
      <div id="${P}panel"></div>
      <div class="stat-row" id="${P}stats"></div>
      <p class="demo-tip">${T(
        "先在 ① 点“跑完”，看 4 个竞标者怎么一轮轮把 6 张牌照拼成地盘、效率能到多少、谁被“暴露”。然后打开<strong>分期付款</strong>：小企业 S 的出价一跃而起、拿下牌照——再看结算：违约出现，收入缩水，这就是 1996 年 C 区块的缩影。再开<strong>暗码出价</strong>看收入怎么掉。切到 ②：看一家价值很高的电视台被<strong>冻结</strong>、拿到比邻居更高的钱——因为重新打包需要它腾出来，这就是 SAT 求解器在定价。③ 里拖清算目标，看 FCC 为什么要从 126 MHz 一路降到 84。",
        "Start in ① and press “Run”: watch four bidders assemble six licenses into footprints round by round, how much efficiency they reach, and who gets “exposed.” Then switch on <strong>installment payments</strong>: small firm S's bids jump and it wins licenses — then look at settlement: defaults appear and revenue shrinks. That is the 1996 C-block in miniature. Switch on <strong>code bidding</strong> to see revenue fall. In ②, watch a high-value station get <strong>frozen</strong> and paid more than its neighbor because the repacking needed its channel — that is the SAT solver setting prices. In ③ drag the clearing target and see why the FCC had to descend from 126 MHz to 84."
      )}</p>
    </div>`;

  const panel = root.querySelector("#" + P + "panel");
  const statsEl = root.querySelector("#" + P + "stats");
  const stat = (k, v, cls) => `<div class="stat"><div class="k">${k}</div><div class="v ${cls || ""}">${v}</div></div>`;

  // ───────────────────────── Tab 1 渲染 ─────────────────────────
  function renderTab1() {
    if (timer) { clearInterval(timer); timer = null; }
    if (!smra) smra = newSMRA();
    panel.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("估值表（$M，可编辑）：每张牌照的单独价值 + 每对“同频段相邻区域”的互补奖金。A/B 是两个频段，1/2/3 是三个相邻区域。", "Value table ($M, editable): stand-alone value of each license + a complementarity bonus for each pair of adjacent regions in the same band. A/B are bands, 1/2/3 adjacent regions.")}</label>
        <div id="${P}vals"></div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("设计开关", "Design switches")}</label>
          <div class="demo-btns">
            <button class="demo-btn ${installment ? "active" : ""}" id="${P}inst">${T("分期付款（C 区块 1996）", "Installment payments (C-block 1996)")}</button>
            <button class="demo-btn ${codeBid ? "active" : ""}" id="${P}code">${T("允许暗码出价（DEF 1996–97）", "Code bidding allowed (DEF 1996–97)")}</button>
          </div>
          <div class="demo-meta">${T("分期付款：现金紧的 S 只付 10% 首付，其余分 10 年，还可违约——出价像期权，估值乘以", "Installments: cash-tight S pays 10% down, the rest over 10 years, and may default — its bid behaves like an option; values are multiplied by")} <b id="${P}of">${optionFactor.toFixed(2)}</b>
            <input class="demo-slider" type="range" min="1" max="2" step="0.05" value="${optionFactor}" id="${P}of-in" />
          </div>
          <div class="demo-meta">${T("暗码出价：N 与 R 用出价尾数“签名”，N 让出区域 3、R 让出区域 1——互不竞价。", "Code bidding: N and R sign their bids with trailing digits; N stays out of region 3, R out of region 1 — they stop competing.")}</div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("拍卖控制", "Auction controls")}</label>
          <div class="demo-btns">
            <button class="demo-btn" id="${P}step">${T("下一轮", "Next round")}</button>
            <button class="demo-btn active" id="${P}run">${T("跑完（动画）", "Run (animated)")}</button>
            <button class="demo-btn" id="${P}reset">${T("重置", "Reset")}</button>
          </div>
          <div class="demo-meta">${T("规则：起拍 $" + OPEN + "M，最低加价 $" + INC + "M；每轮每个竞标者对“给定站立价格下剩余最大”的包出价（直白出价）；活动规则：资格点数 = 本轮活动的牌照数，只降不升；无人出新价则结束。", "Rules: opening bid $" + OPEN + "M, minimum increment $" + INC + "M; each round every bidder bids on the package with the largest surplus at standing prices (straightforward bidding); activity rule: eligibility points = licenses active this round, never rising; the auction ends when no new bids arrive.")}</div>
          <div class="demo-meta" id="${P}elig"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("逐轮站立高价（每行一轮，6 格 = A1 A2 A3 · B1 B2 B3，颜色 = 站立竞标者）", "Standing high bidders by round (one row per round; 6 cells = A1 A2 A3 · B1 B2 B3; color = standing bidder)")}</label>
        <div id="${P}strips"></div>
        <div class="demo-meta">${BIDDERS.map((b) => `<span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${b.color};margin-right:4px"></span>${b.name}&nbsp;&nbsp;`).join("")}</div>
      </div>
      <div class="demo-grid">
        <div class="demo-block"><label class="demo-label">${T("出价日志", "Bid log")}</label><div class="demo-log" id="${P}log"></div></div>
        <div class="demo-block"><label class="demo-label">${T("结算", "Settlement")}</label><div class="demo-log" id="${P}res"></div></div>
      </div>`;
    paintVals();
    paintSMRA();
    root.querySelector("#" + P + "inst").addEventListener("click", () => { installment = !installment; smra = newSMRA(); renderTab1(); });
    root.querySelector("#" + P + "code").addEventListener("click", () => { codeBid = !codeBid; smra = newSMRA(); renderTab1(); });
    root.querySelector("#" + P + "of-in").addEventListener("input", (e) => { optionFactor = +e.target.value; root.querySelector("#" + P + "of").textContent = optionFactor.toFixed(2); smra = newSMRA(); paintSMRA(); });
    root.querySelector("#" + P + "step").addEventListener("click", () => { stepSMRA(smra); paintSMRA(); });
    root.querySelector("#" + P + "reset").addEventListener("click", () => { seed = 7; smra = newSMRA(); paintSMRA(); });
    root.querySelector("#" + P + "run").addEventListener("click", () => {
      if (timer) { clearInterval(timer); timer = null; return; }
      if (smra.done) { seed = 7; smra = newSMRA(); }
      timer = setInterval(() => { stepSMRA(smra); paintSMRA(); if (smra.done) { clearInterval(timer); timer = null; } }, 350);
    });
  }

  function paintVals() {
    const head = LIC.map((l) => `<th>${l}</th>`).join("");
    const rows = BIDDERS.map((b, i) => `<tr><th><span style="color:${b.color}">■</span> ${b.name}</th>${b.v.map((v, k) => `<td><input class="pm-in" data-i="${i}" data-k="${k}" value="${fmt(v)}" aria-label="value" /></td>`).join("")}<td><input class="pm-in" data-i="${i}" data-k="bonus" value="${fmt(b.bonus)}" aria-label="bonus" /></td></tr>`).join("");
    root.querySelector("#" + P + "vals").innerHTML = `<table class="pm"><tr><th></th>${head}<th>${T("相邻对奖金", "Pair bonus")}</th></tr>${rows}</table>`;
    root.querySelectorAll("#" + P + "vals input").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value), i = +inp.dataset.i;
      if (!isFinite(v) || v < 0) { inp.value = inp.dataset.k === "bonus" ? fmt(BIDDERS[i].bonus) : fmt(BIDDERS[i].v[+inp.dataset.k]); return; }
      if (inp.dataset.k === "bonus") BIDDERS[i].bonus = v; else BIDDERS[i].v[+inp.dataset.k] = v;
      seed = 7; smra = newSMRA(); paintSMRA();
    }));
  }

  function paintSMRA() {
    const s = smra;
    // 条带
    const strips = s.hist.length === 0
      ? `<div class="demo-meta">${T("尚未开始——点“下一轮”或“跑完”。", "Not started — press “Next round” or “Run”.")}</div>`
      : s.hist.map((h, r) => `<div class="strip" title="${T("第", "Round ")} ${r + 1}${T(" 轮", "")}"><span class="demo-meta" style="width:34px;margin:0;font-size:11px">R${r + 1}</span>${h.map((b, k) => `<span class="strip-cell" style="width:22px;${k === 3 ? "margin-left:8px;" : ""}${b >= 0 ? "background:" + BIDDERS[b].color + ";border-color:" + BIDDERS[b].color : ""}"></span>`).join("")}<span class="demo-meta" style="margin:0 0 0 8px;font-size:11px">${T("合计", "total")} ${money(s.phist[r])}</span></div>`).join("");
    root.querySelector("#" + P + "strips").innerHTML = strips;
    // 资格点数
    root.querySelector("#" + P + "elig").innerHTML = T("资格点数：", "Eligibility points: ") + BIDDERS.map((b, i) => `<span style="color:${b.color}">■</span> ${s.elig[i]}`).join(" · ") + T("　当前价格：", "  Standing prices: ") + LIC.map((l, k) => l + " " + (s.high[k] >= 0 ? money(s.price[k]) : "–")).join(", ");
    // 日志
    const logEl = root.querySelector("#" + P + "log");
    logEl.innerHTML = s.log.length === 0 ? `<div>${T("（空）", "(empty)")}</div>` : s.log.slice(-8).map((L) => `<div><b>${T("第 " + L.r + " 轮", "Round " + L.r)}</b>${T("：", ": ")}${L.lines.length ? L.lines.join(T("；", "; ")) : "<span class='warn'>" + T("无新出价——拍卖结束", "no new bids — auction closes") + "</span>"}</div>`).join("");
    logEl.scrollTop = logEl.scrollHeight;
    // 结算
    const resEl = root.querySelector("#" + P + "res");
    if (!s.done) {
      resEl.innerHTML = `<div>${T("拍卖进行中……结束后在这里看配置、收入、效率与暴露。", "Auction in progress... allocation, revenue, efficiency and exposure appear here when it closes.")}</div>`;
      statsEl.innerHTML = stat(T("轮次", "Round"), s.round) + stat(T("当前总价", "Standing total"), money(s.price.reduce((a, p, k) => a + (s.high[k] >= 0 ? p : 0), 0))) + stat(T("配置效率", "Allocation efficiency"), "–") + stat(T("违约", "Defaults"), "–") + stat(T("暴露损失", "Exposure losses"), "–");
      return;
    }
    const R = summarize(s);
    const lines = [];
    for (let i = 0; i < 4; i++) {
      const got = LIC.filter((l, k) => R.masks[i] & (1 << k));
      if (!got.length) { lines.push(`<div>${BIDDERS[i].name}${T("：一无所获。", ": nothing won.")}</div>`); continue; }
      const tv = packValue(i, R.masks[i], false);
      lines.push(`<div>${BIDDERS[i].name}${T("：赢得 ", ": wins ")}<b>${got.join("+")}</b>${T("，付 ", ", pays ")}${money(R.pay[i])}${T("，真实价值 ", ", true value ")}${money(tv)}${T("，剩余 ", ", surplus ")}<b>${money(tv - R.pay[i])}</b></div>`);
    }
    for (const e of R.exposure) lines.push(`<div class="bad">${T("暴露问题：", "Exposure: ")}${BIDDERS[e.i].name}${T(" 冲着互补奖金去出价，却只拿到半个地盘（或被抬价），最终亏 ", " bid for the pair bonus but ended with half a footprint (or was bid up) and loses ")}${money(-e.sur)}${T("——阶段 6.4 的暴露问题。", " — the exposure problem of Stage 6.4.")}</div>`);
    for (const d of R.defaults) lines.push(`<div class="bad">${T("违约：", "Default: ")}${BIDDERS[d.i].name}${T(" 中标价 ", " bid ")}${money(d.pay)}${T(" 高于其真实价值 ", " above its true value ")}${money(d.tv)}${T("——分期付款让它像买期权一样出价；现在它宣布破产，政府只收到 10% 首付，牌照卡在诉讼里。", " — installments made it bid like an option holder; now it files for bankruptcy, the government collects only the 10% down payment and the licenses sit in litigation.")}</div>`);
    const effTxt = R.eff.assign.map((a, k) => LIC[k] + "→" + (a >= 0 ? BIDDERS[a].short : "∅")).join(", ");
    lines.push(`<div class="${R.efficiency > 0.97 ? "ok" : "warn"}">${T("价值最大化配置：", "Value-maximizing allocation: ")}${effTxt}${T("，总价值 ", ", total value ")}${money(R.eff.value)}${T("；拍卖实现 ", "; the auction realized ")}${money(R.value)} = <b>${pct(R.efficiency)}</b>${T(" 的效率。", " efficiency.")}</div>`);
    if (codeBid) lines.push(`<div class="warn">${T("暗码出价生效：N 与 R 各守一方，区域 1 与 3 少了一个真正的竞争者——收入被吃掉的部分就是它们的合谋租金（阶段 3.4）。", "Code bidding is active: N and R each guard a region, so regions 1 and 3 lost a real competitor — the missing revenue is their collusion rent (Stage 3.4).")}</div>`);
    resEl.innerHTML = lines.join("");
    statsEl.innerHTML = stat(T("配置效率", "Allocation efficiency"), pct(R.efficiency), R.efficiency > 0.97 ? "pos" : "neg")
      + stat(T("政府实收", "Revenue collected"), money(R.revenue), "acc")
      + stat(T("违约", "Defaults"), R.defaults.length, R.defaults.length ? "neg" : "pos")
      + stat(T("暴露损失", "Exposure losses"), R.exposure.length ? money(R.exposure.reduce((a, e) => a - e.sur, 0)) : "0", R.exposure.length ? "neg" : "pos")
      + stat(T("轮次", "Rounds"), s.round);
  }

  // ───────────────────────── Tab 2 渲染 ─────────────────────────
  function renderTab2() {
    if (revTimer) { clearInterval(revTimer); revTimer = null; }
    if (!rev) rev = newReverse();
    panel.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("8 家电视台的保留价值（$M，可编辑）——“低于这个价我宁愿继续播出”。FCC 看不到这些数字。", "Eight TV stations' reservation values ($M, editable) — “below this price I'd rather keep broadcasting.” The FCC cannot see these numbers.")}</label>
        <div id="${P}stv"></div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("重新打包约束：每个干扰簇最多能留", "Repacking constraint: each interference cluster can keep at most")} <b id="${P}k">${keepK}</b> ${T("家继续播出（真实拍卖里这是一个对 2,000+ 台、上百万条成对干扰约束求解的 SAT 问题）", "station(s) on air (in the real auction this was a SAT problem over 2,000+ stations and millions of pairwise interference constraints)")}</label>
          <input class="demo-slider" type="range" min="1" max="3" step="1" value="${keepK}" id="${P}k-in" />
          <div class="demo-meta">${CLUSTERS.map((c) => c.name + T("：", ": ") + c.m.map((j) => STATIONS[j].name).join(T("、", ", "))).join(" · ")}</div>
          <label class="demo-label">${T("时钟起价", "Clock start")} <b id="${P}cs">${money(clockStart)}</b>${T("，每轮下降", ", falling by")} <b id="${P}cd">${money(clockStep)}</b></label>
          <input class="demo-slider" type="range" min="40" max="120" step="5" value="${clockStart}" id="${P}cs-in" />
          <input class="demo-slider" type="range" min="1" max="10" step="1" value="${clockStep}" id="${P}cd-in" />
          <div class="demo-btns">
            <button class="demo-btn" id="${P}rstep">${T("下一轮", "Next round")}</button>
            <button class="demo-btn active" id="${P}rrun">${T("跑完（动画）", "Run (animated)")}</button>
            <button class="demo-btn" id="${P}rreset">${T("重置", "Reset")}</button>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("“我现在该退出吗？”——选一家电视台，看显然防策略性（Li 2017）", "“Should I exit now?” — pick a station to see obvious strategy-proofness (Li 2017)")}</label>
          <div class="demo-btns" id="${P}focus">${STATIONS.map((s, i) => `<button class="demo-btn ${i === focusStation ? "active" : ""}" data-i="${i}">${s.name}</button>`).join("")}</div>
          <div class="scn" id="${P}osp"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("各台状态（条带高度 = 价值；青 = 仍在时钟里，红 = 冻结/卖出，蓝 = 退出/继续播出）", "Station status (bar = value; teal = still on the clock, red = frozen/sold, blue = exited/still on air)")}</label>
        <div id="${P}bars"></div>
        <div class="demo-log" id="${P}rlog"></div>
      </div>`;
    paintStationVals();
    paintReverse();
    root.querySelector("#" + P + "k-in").addEventListener("input", (e) => { keepK = +e.target.value; root.querySelector("#" + P + "k").textContent = keepK; rev = newReverse(); paintReverse(); });
    root.querySelector("#" + P + "cs-in").addEventListener("input", (e) => { clockStart = +e.target.value; root.querySelector("#" + P + "cs").textContent = money(clockStart); rev = newReverse(); paintReverse(); });
    root.querySelector("#" + P + "cd-in").addEventListener("input", (e) => { clockStep = +e.target.value; root.querySelector("#" + P + "cd").textContent = money(clockStep); rev = newReverse(); paintReverse(); });
    root.querySelector("#" + P + "rstep").addEventListener("click", () => { stepReverse(rev); paintReverse(); });
    root.querySelector("#" + P + "rreset").addEventListener("click", () => { rev = newReverse(); paintReverse(); });
    root.querySelector("#" + P + "rrun").addEventListener("click", () => {
      if (revTimer) { clearInterval(revTimer); revTimer = null; return; }
      if (rev.done) rev = newReverse();
      revTimer = setInterval(() => { stepReverse(rev); paintReverse(); if (rev.done) { clearInterval(revTimer); revTimer = null; } }, 450);
    });
    root.querySelectorAll("#" + P + "focus button").forEach((b) => b.addEventListener("click", () => { focusStation = +b.dataset.i; root.querySelectorAll("#" + P + "focus button").forEach((x) => x.classList.toggle("active", x === b)); paintReverse(); }));
  }

  function paintStationVals() {
    root.querySelector("#" + P + "stv").innerHTML = `<table class="pm"><tr>${STATIONS.map((s) => `<th>${s.name}</th>`).join("")}</tr><tr>${STATIONS.map((s, i) => `<td><input class="pm-in" data-i="${i}" value="${fmt(s.v)}" aria-label="value" /></td>`).join("")}</tr></table>`;
    root.querySelectorAll("#" + P + "stv input").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value);
      if (!isFinite(v) || v < 1) { inp.value = fmt(STATIONS[+inp.dataset.i].v); return; }
      STATIONS[+inp.dataset.i].v = v; rev = newReverse(); paintReverse();
    }));
  }

  function paintReverse() {
    const r = rev;
    const maxV = Math.max(clockStart, ...STATIONS.map((s) => s.v)) * 1.05;
    root.querySelector("#" + P + "bars").innerHTML = STATIONS.map((s, i) => {
      const st = r.status[i];
      const col = st === "active" ? "var(--orange)" : st === "frozen" ? "var(--red)" : "var(--blue)";
      const label = st === "active" ? T("在时钟里", "on the clock") : st === "frozen" ? T("冻结 → 卖出 ", "frozen → sold ") + money(r.pay[i]) : T("退出 → 继续播出", "exited → on air");
      return `<div class="bar2"><span class="lab">${s.name}</span><div class="track" style="position:relative"><div class="fill" style="width:${(100 * s.v / maxV).toFixed(1)}%;background:${col}"></div>${r.price > 0 && !r.done ? `<div style="position:absolute;top:0;bottom:0;left:${(100 * r.price / maxV).toFixed(1)}%;border-left:2px dashed var(--ink)"></div>` : ""}</div><span class="val" style="width:170px;font-size:12px">${money(s.v)} · ${label}</span></div>`;
    }).join("") + `<div class="demo-meta">${T("虚线 = 当前时钟价格 ", "Dashed line = current clock price ")}${money(r.price)}${T("；电视台的条子伸过虚线 = 价格已经低于它的价值 → 它想退出。", "; a bar reaching past the line means the price has fallen below that station's value → it wants to exit.")}</div>`;
    const logEl = root.querySelector("#" + P + "rlog");
    logEl.innerHTML = r.log.length === 0 ? `<div>${T("时钟停在起价 ", "Clock at the opening price ")}${money(r.price)}${T("，所有电视台都在里面（都愿意以这个价卖）。", " — every station is in (all willing to sell at this price).")}</div>` : r.log.slice(-6).map((L) => `<div><b>${T("第 " + L.r + " 轮，价格 ", "Round " + L.r + ", price ")}${money(L.price)}</b>${L.lines.length ? T("：", ": ") + L.lines.join(" ") : T("：无人变动。", ": no changes.")}</div>`).join("") + (r.done ? `<div class="ok">${T("时钟结束。", "Clock finished.")}</div>` : "");
    logEl.scrollTop = logEl.scrollHeight;
    // OSP 面板
    const i = focusStation, s = STATIONS[i], st = r.status[i], p = r.price;
    let osp;
    if (st !== "active") osp = `<div class="scn-q">${s.name}${T(" 已经", " has already ")}${st === "frozen" ? T("被冻结，以 ", "been frozen and sells for ") + money(r.pay[i]) + T(" 卖出", "") : T("退出，继续播出", "exited and keeps broadcasting")}${T("。它在每一步都只需要比较“当前价格”与“自己的价值”。", ". At every step it only had to compare the current price with its own value.")}</div>`;
    else {
      const stayWorst = Math.max(0, p - s.v); // 留下的最坏情形：之后要么在价格跌破价值前退出（0），要么被冻结在 ≥ 当前价的价格上（≥ p − v）
      const exitBest = 0;
      const truthfulStay = p >= s.v;
      osp = `<div class="scn-q">${s.name}${T("：当前价格 ", ": current price ")}<b>${money(p)}</b>${T("，我的价值 ", ", my value ")}<b>${money(s.v)}</b>${T("。我该留下还是退出？", ". Stay or exit?")}</div>
        <div class="cmp"><div class="cmp-cell ${truthfulStay ? "hl" : ""}"><h5>${T("留下（继续接受降价）", "Stay (accept falling prices)")}</h5>${T("最坏情形：", "Worst case: ")}${truthfulStay ? T("以后价格跌破价值时我再退出，拿 $0；或被冻结在 ≥ 当前价的价格，赚 ≥ ", "I exit later when the price falls below my value and get $0, or I'm frozen at a price ≥ today's and earn ≥ ") + money(stayWorst) : T("如果继续留下，最好也只能以 ", "even the best outcome is selling at ") + money(p) + T(" 卖出，亏 ", " and losing ") + money(s.v - p)}</div>
        <div class="cmp-cell ${truthfulStay ? "" : "hl"}"><h5>${T("现在退出（继续播出）", "Exit now (keep broadcasting)")}</h5>${T("确定拿 $0（价值留在自己手里）。", "Certain $0 (I keep my station).")}</div></div>
        <div class="scn-meta">${truthfulStay
          ? T("留下的<b>最坏</b>结果（≥ " + money(stayWorst) + "）不比退出的<b>最好</b>结果（$0）差——所以不管别人做什么、不管 SAT 求解器怎么判，留下都“显然”不亏。这就是 Li (2017) 的显然防策略性：连不会算贝叶斯均衡的电视台老板也能看出来（阶段 13.2）。", "The <b>worst</b> outcome from staying (≥ " + money(stayWorst) + ") is no worse than the <b>best</b> outcome from exiting ($0) — so whatever the others do and whatever the SAT solver rules, staying is “obviously” safe. That is Li's (2017) obvious strategy-proofness: a station owner who has never heard of a Bayesian equilibrium can see it (Stage 13.2).")
          : T("价格已低于价值：留下的<b>最好</b>结果（亏 " + money(s.v - p) + "）也比退出的<b>最坏</b>结果（$0）差。退出。唯一的例外是你想退出却被冻结——那反而是好事：你拿到上一轮更高的价格。", "The price is below my value: even the <b>best</b> outcome from staying (a loss of " + money(s.v - p) + ") is worse than the <b>worst</b> outcome from exiting ($0). Exit. The only twist: if you try to exit and get frozen, that is good news — you receive last round's higher price.")}</div>`;
    }
    root.querySelector("#" + P + "osp").innerHTML = osp;
    // 统计
    const frozen = r.status.filter((x) => x === "frozen").length;
    const paid = r.pay.reduce((a, x) => a + (x || 0), 0);
    const trueCost = STATIONS.reduce((a, s, j) => a + (r.status[j] === "frozen" ? s.v : 0), 0);
    statsEl.innerHTML = stat(T("清出的电视台", "Stations cleared"), frozen + " / " + STATIONS.length, "acc")
      + stat(T("付给广播商", "Paid to broadcasters"), money(paid))
      + stat(T("其中信息租金", "of which information rent"), money(paid - trueCost), paid - trueCost > 0 ? "neg" : "pos")
      + stat(T("继续播出", "Still on air"), r.status.filter((x) => x === "exited").length)
      + stat(T("时钟价格", "Clock price"), money(r.price));
  }

  // ───────────────────────── Tab 3 渲染 ─────────────────────────
  function renderTab3() {
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("清算目标（MHz）：", "Clearing target (MHz): ")}<b id="${P}tg">${target}</b></label>
          <input class="demo-slider" type="range" min="0" max="${TARGETS.length - 1}" step="1" value="${TARGETS.indexOf(target)}" id="${P}tg-in" />
          <label class="demo-label">${T("运营商需求强度 ×", "Carrier demand strength ×")}<b id="${P}ds">${demandStrength.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0.5" max="1.6" step="0.05" value="${demandStrength}" id="${P}ds-in" />
          <label class="demo-label">${T("反向成本陡度 ×", "Reverse-cost steepness ×")}<b id="${P}cs3">${costSteep.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0.5" max="1.6" step="0.05" value="${costSteep}" id="${P}cs3-in" />
          <div class="demo-meta">${T("正向收入（凹）：多清 1 MHz，运营商愿付的边际价格递减。反向成本（凸）：多清 1 MHz 就要买下更贵的电视台，而且更多台被冻结在高价上。固定成本 ≈ $" + FIXED + "B（重新打包基金 + 行政）。规则：从最高目标开始，正向收入 < 反向成本就降一档，直到覆盖。", "Forward revenue (concave): each extra MHz fetches a lower marginal price from carriers. Reverse cost (convex): each extra MHz requires buying dearer stations, and more stations freeze at high prices. Fixed cost ≈ $" + FIXED + "B (repacking fund + administration). Rule: start at the highest target and step down whenever forward revenue < reverse cost, until it covers.")}</div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("正向收入 vs 反向成本（$B）", "Forward revenue vs reverse cost ($B)")}</label>
          <div id="${P}chart"></div>
          <div class="stages" id="${P}stages"></div>
        </div>
      </div>`;
    paintTarget();
    root.querySelector("#" + P + "tg-in").addEventListener("input", (e) => { target = TARGETS[+e.target.value]; root.querySelector("#" + P + "tg").textContent = target; paintTarget(); });
    root.querySelector("#" + P + "ds-in").addEventListener("input", (e) => { demandStrength = +e.target.value; root.querySelector("#" + P + "ds").textContent = demandStrength.toFixed(2); paintTarget(); });
    root.querySelector("#" + P + "cs3-in").addEventListener("input", (e) => { costSteep = +e.target.value; root.querySelector("#" + P + "cs3").textContent = costSteep.toFixed(2); paintTarget(); });
  }

  function paintTarget() {
    const res = lineChart({ fns: [{ f: forwardRevenue, cls: "line" }, { f: reverseCost, cls: "line3" }], lo: 42, hi: 126, xlabel: T("清算目标 (MHz)", "Clearing target (MHz)"), markerX: target, markerLabel: T("你选的目标", "Your target"), forceZero: true, uid: P + "ch" });
    root.querySelector("#" + P + "chart").innerHTML = chartBlock(res, [["var(--orange)", T("正向拍卖收入", "Forward revenue")], ["var(--red)", T("反向拍卖成本 + 固定成本", "Reverse cost + fixed")]]);
    // 阶段递降
    let found = null;
    const rows = [];
    for (let j = TARGETS.length - 1; j >= 0; j--) {
      const m = TARGETS[j], fr = forwardRevenue(m), rc = reverseCost(m), ok = fr >= rc;
      rows.push({ m, fr, rc, ok, stage: TARGETS.length - j });
      if (ok) { found = m; break; }
    }
    const maxY = Math.max(...rows.map((x) => Math.max(x.fr, x.rc)));
    root.querySelector("#" + P + "stages").innerHTML = rows.map((x) => `<div class="stage-bar"><span class="lab">${T("阶段 " + x.stage + " · " + x.m + " MHz", "Stage " + x.stage + " · " + x.m + " MHz")}</span><div class="track"><div class="fill" style="width:${(100 * x.fr / maxY).toFixed(1)}%"></div><div class="fill ghost" style="width:${(100 * x.rc / maxY).toFixed(1)}%"></div></div><span class="val"><span class="pill ${x.ok ? "ok" : "bad"}">${x.ok ? T("覆盖", "covers") : T("不够", "short")}</span></span></div>`).join("") + `<div class="demo-meta">${T("实心 = 正向收入，虚框 = 反向成本。", "Solid = forward revenue, dashed box = reverse cost. ")}${found != null ? T("最终阶段清算目标：", "Final-stage clearing target: ") + "<b>" + found + " MHz</b>" : T("没有一个目标能覆盖成本——拍卖失败。", "No target covers the cost — the auction fails.")}</div>`;
    const fr = forwardRevenue(target), rc = reverseCost(target), sur = fr - rc;
    statsEl.innerHTML = stat(T("你选的目标", "Your target"), target + " MHz", "acc")
      + stat(T("正向收入", "Forward revenue"), "$" + fr.toFixed(1) + "B")
      + stat(T("反向成本", "Reverse cost"), "$" + rc.toFixed(1) + "B")
      + stat(T("盈余（给国库）", "Surplus (to Treasury)"), (sur >= 0 ? "+" : "−") + "$" + Math.abs(sur).toFixed(1) + "B", sur >= 0 ? "pos" : "neg")
      + stat(T("自动找到的目标", "Target found"), found != null ? found + " MHz" : "–", found === target ? "pos" : "");
  }

  // ───────────────────────── 标签切换 ─────────────────────────
  root.querySelectorAll("#" + P + "tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = +b.dataset.tab;
    root.querySelectorAll("#" + P + "tabs button").forEach((x) => x.classList.toggle("on", x === b));
    if (timer) { clearInterval(timer); timer = null; }
    if (revTimer) { clearInterval(revTimer); revTimer = null; }
    if (tab === 1) renderTab1(); else if (tab === 2) renderTab2(); else renderTab3();
  }));
  renderTab1();
}
