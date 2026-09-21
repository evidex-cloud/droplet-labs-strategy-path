// 交互演示：定价页实验室（阶段 17.5）。
// 标签 1「IC 阶梯」：三个细分（人数 + 对三个版本的愿付价可编辑），对所选版本集合暴力搜索单调分配，
//   用向下绑紧的激励相容链解出价格并核对每个细分的真实选择，找出收入最高的版本子集；对比最优单一价。
// 标签 2「行为层」：八个可开关的行为层（诱饵、徽章、年付框架、高锚、魅力价、隐藏费、难取消、假紧迫），
//   每层的乘数在一张可编辑的参数表里公开（示意性默认值）；用种子随机数模拟每月 5,000 名访客 × 24 个月：
//   转化 → 活跃 → 流失 → 投诉/退款 → 信任存量反馈到下月转化（重复博弈）；画“当前 / 诚实 / 全黑”三条累计净收入曲线。
// 标签 3「免费增值 vs 试用」：漏斗输入 → 贡献对比与盈亏平衡转化率。
// 标签 4「智能体买家」：把真人换成理性购物代理——行为乘数归一、隐藏费被加回总价——逐层显示收入差。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "ppl-";
  const $ = (id) => root.querySelector("#" + P + id);

  // ---------- 状态 ----------
  const tierNames = [T("基础版", "Basic"), T("专业版", "Pro"), T("商业版", "Business")];
  const S = {
    tab: "ladder",
    segs: [
      { name: T("轻度用户", "Light"), n: 400, w: [5, 7, 8] },
      { name: T("专业用户", "Professional"), n: 400, w: [8, 15, 17] },
      { name: T("企业用户", "Enterprise"), n: 200, w: [10, 22, 40] },
    ],
    offered: [true, true, true],
    // 行为层
    on: { decoy: false, badge: false, annual: false, anchor: false, charm: false, drip: false, hard: false, urgency: false },
    // 每层乘数：conv ×、arpu ×、churn ×、compl +（百分点）——示意性默认值，可编辑
    L: {
      decoy:   { conv: 1.00, arpu: 1.06, churn: 1.00, compl: 0.3 },
      badge:   { conv: 1.05, arpu: 1.03, churn: 1.00, compl: 0.0 },
      annual:  { conv: 1.08, arpu: 1.00, churn: 0.85, compl: 0.3 },
      anchor:  { conv: 1.02, arpu: 1.05, churn: 1.00, compl: 0.0 },
      charm:   { conv: 1.03, arpu: 1.00, churn: 1.00, compl: 0.0 },
      drip:    { conv: 1.15, arpu: 1.00, churn: 1.00, compl: 3.0 },
      hard:    { conv: 1.00, arpu: 1.00, churn: 0.70, compl: 2.5 },
      urgency: { conv: 1.10, arpu: 1.00, churn: 1.00, compl: 1.0 },
    },
    base: { conv: 2.0, churn: 4.0, compl: 0.5, arpu: 10, trustSens: 0.6, wom: 0.3, cc: 20, agentDrip: 0.92 },
    visitors: 5000, months: 24, seed: 7,
    buyer: "human",
    // 免费增值
    F: { N: 100000, s: 0.05, c: 3, arpu: 10, trialN: 20000, trialConv: 15, trialCost: 0.05 },
  };
  const layerMeta = {
    decoy:   { name: T("诱饵档（被占优的第四档）", "Decoy tier (dominated 4th option)"), dark: true },
    badge:   { name: T("“最受欢迎”徽章", "“Most popular” badge"), dark: false },
    annual:  { name: T("年付框架（$8.33/月，按年计费）", "Annual framing ($8.33/mo billed yearly)"), dark: false },
    anchor:  { name: T("高锚企业档", "High-anchor Enterprise tier"), dark: false },
    charm:   { name: T("魅力价 9.99", "Charm price 9.99"), dark: false },
    drip:    { name: T("隐藏费用（滴灌定价）", "Hidden fees (drip pricing)"), dark: true },
    hard:    { name: T("难取消（蟑螂屋）", "Hard cancellation (roach motel)"), dark: true },
    urgency: { name: T("假倒计时 / 确认羞辱", "Fake countdown / confirm-shaming"), dark: true },
  };
  const honestSet = { decoy: false, badge: true, annual: true, anchor: true, charm: true, drip: false, hard: false, urgency: false };
  const darkSet = { decoy: true, badge: true, annual: true, anchor: true, charm: true, drip: true, hard: true, urgency: true };

  const fmt = (x, d = 0) => {
    if (!isFinite(x)) return "–";
    const r = Math.round(x * Math.pow(10, d)) / Math.pow(10, d);
    return Math.abs(r) >= 1000 ? Math.round(r).toLocaleString("en-US") : String(r);
  };
  const pct = (x, d = 2) => fmt(x * 100, d) + "%";
  const money = (x) => "$" + fmt(x);

  // ---------- 标签 1：IC 阶梯 ----------
  function solveLadder(offered) {
    const tiers = offered.map((o, i) => (o ? i : -1)).filter((i) => i >= 0);
    if (!tiers.length) return null;
    const segs = S.segs;
    // 单调分配：seg i → 所选版本或 none（-1），且索引不递减
    let best = null;
    const choices = [-1, ...tiers];
    const rec = (i, prev, assign) => {
      if (i === segs.length) { evaluate(assign); return; }
      for (const c of choices) {
        if (c !== -1 && c < prev) continue;
        rec(i + 1, c === -1 ? prev : c, [...assign, c]);
      }
    };
    const evaluate = (assign) => {
      // 价格：向下绑紧的 IC 链
      const price = {};
      let prevTier = null;
      for (const t of tiers) {
        const buyers = segs.map((s, i) => (assign[i] === t ? i : -1)).filter((i) => i >= 0);
        if (!buyers.length) { price[t] = Infinity; continue; }
        let p = Infinity;
        for (const b of buyers) {
          const w = segs[b].w[t];
          const outside = prevTier == null ? 0 : Math.max(0, segs[b].w[prevTier] - price[prevTier]);
          p = Math.min(p, w - outside);
        }
        price[t] = Math.max(0, p);
        prevTier = t;
      }
      // 核对真实选择
      let rev = 0; const choice = [];
      for (const s of segs) {
        let bestT = -1, bestU = -Infinity; // 剩余 ≥ 0 就买（参与约束绑紧时按“买”处理）
        for (const t of tiers) {
          if (!isFinite(price[t])) continue;
          const u = s.w[t] - price[t];
          if (u < -1e-9) continue;
          if (u > bestU + 1e-9 || (Math.abs(u - bestU) < 1e-9 && t > bestT)) { bestU = u; bestT = t; }
        }
        choice.push(bestT);
        if (bestT >= 0) rev += s.n * price[bestT];
      }
      if (!best || rev > best.rev + 1e-9) best = { rev, price, choice, assign: [...assign] };
    };
    rec(0, -1, []);
    return { tiers, ...best };
  }
  function bestSingle() {
    // 单一版本、单一价格：枚举每个版本 × 每个愿付价
    let best = { rev: 0, tier: 0, p: 0 };
    for (let t = 0; t < 3; t++) for (const s of S.segs) {
      const p = s.w[t]; const rev = S.segs.filter((x) => x.w[t] >= p).reduce((a, x) => a + x.n * p, 0);
      if (rev > best.rev) best = { rev, tier: t, p };
    }
    return best;
  }
  function paintLadder() {
    const box = $("ladder-out"); if (!box) return;
    const res = solveLadder(S.offered);
    const single = bestSingle();
    const total = S.segs.reduce((a, s) => a + s.n, 0);
    if (!res) { box.innerHTML = `<div class="demo-log"><div class="bad">${T("至少要提供一个版本。", "Offer at least one tier.")}</div></div>`; return; }
    const rows = res.tiers.map((t) => {
      const buyers = S.segs.filter((s, i) => res.choice[i] === t);
      const n = buyers.reduce((a, s) => a + s.n, 0);
      return `<tr><th>${tierNames[t]}</th><td class="${n > 0 ? "hl" : ""}">${isFinite(res.price[t]) ? money(res.price[t]) : "–"}</td><td>${buyers.map((b) => b.name).join(T("、", ", ")) || T("（无人）", "(nobody)")}</td><td>${fmt(n)}</td><td>${isFinite(res.price[t]) ? money(n * res.price[t]) : "–"}</td></tr>`;
    }).join("");
    const rents = S.segs.map((s, i) => res.choice[i] >= 0 ? `${s.name}${T("：剩余", ": surplus")} ${money(s.w[res.choice[i]] - res.price[res.choice[i]])}` : `${s.name}${T("：不买", ": does not buy")}`).join(T("；", "; "));
    // 全子集搜索
    let bestSub = null;
    for (let mask = 1; mask < 8; mask++) {
      const off = [!!(mask & 1), !!(mask & 2), !!(mask & 4)];
      const r = solveLadder(off);
      if (r && (!bestSub || r.rev > bestSub.rev + 1e-9)) bestSub = { off, rev: r.rev };
    }
    const subTxt = bestSub.rev > res.rev + 1e-9
      ? `<div class="warn">${T("收入最高的版本组合是", "The revenue-maximizing set of tiers is")} <b>${bestSub.off.map((o, i) => (o ? tierNames[i] : null)).filter(Boolean).join(" + ")}</b>${T("：", ": ")}${money(bestSub.rev)}${T("/月——改变提供的版本组合会改变每一档要付的信息租金。", "/month — changing which tiers you offer changes the information rent each tier must pay.")}</div>`
      : `<div class="ok">${T("当前组合已经是收入最高的版本子集。", "The current set of tiers is already the revenue-maximizing subset.")}</div>`;
    box.innerHTML = `
      <table class="pm"><tr><th>${T("版本", "Tier")}</th><th>${T("IC 价格", "IC price")}</th><th>${T("谁买", "Who buys")}</th><th>${T("人数", "Buyers")}</th><th>${T("收入/月", "Revenue/mo")}</th></tr>${rows}</table>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("阶梯收入 / 月", "Ladder revenue / mo")}</div><div class="v acc">${money(res.rev)}</div></div>
        <div class="stat"><div class="k">${T("最优单一价", "Best single price")}</div><div class="v">${money(single.rev)}</div></div>
        <div class="stat"><div class="k">${T("阶梯多赚", "Ladder premium")}</div><div class="v ${res.rev >= single.rev ? "pos" : "neg"}">${single.rev > 0 ? pct(res.rev / single.rev - 1, 0) : "–"}</div></div>
        <div class="stat"><div class="k">${T("每访客收入", "Revenue per visitor")}</div><div class="v">${money(res.rev / total)}</div></div>
      </div>
      <div class="demo-log">
        <div>${T("信息租金（为让人说真话付的代价）：", "Information rents (the price of truth-telling): ")}${rents}${T("。", ".")}</div>
        ${subTxt}
        <div>${T("注意：这一层对理性买家成立。一个被占优的“诱饵档”在这里什么都改变不了——理性分层会直接忽略它；它只在标签 ② 的真人模型里起作用。", "Note: this layer holds for rational buyers. A dominated “decoy tier” changes nothing here — rational sorting ignores it; it only acts in the human model of tab ②.")}</div>
      </div>`;
  }

  // ---------- 标签 2 / 4：行为模拟 ----------
  function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function binom(n, p, r) { // 小 n 直接抽；大 n 用正态近似
    if (n <= 0 || p <= 0) return 0; if (p >= 1) return n;
    if (n < 400) { let k = 0; for (let i = 0; i < n; i++) if (r() < p) k++; return k; }
    const u1 = Math.max(1e-12, r()), u2 = r();
    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    return Math.max(0, Math.min(n, Math.round(n * p + z * Math.sqrt(n * p * (1 - p)))));
  }
  function effective(on, buyer) {
    const b = S.base;
    let conv = b.conv / 100, arpu = b.arpu, churn = b.churn / 100, compl = b.compl / 100;
    for (const k of Object.keys(on)) {
      if (!on[k]) continue;
      const L = S.L[k];
      if (buyer === "human") { conv *= L.conv; arpu *= L.arpu; churn *= L.churn; compl += L.compl / 100; }
      else if (k === "drip") { conv *= b.agentDrip; } // 代理把隐藏费加回总价，去别家比
    }
    return { conv, arpu, churn, compl };
  }
  function simulate(on, buyer) {
    const e = effective(on, buyer);
    const r = rng(S.seed);
    const b = S.base;
    let trust = 1, active = 0, cum = 0, gross = 0, complaints = 0, subs = 0, m1 = 0;
    const cumSeries = [0], trustSeries = [1];
    for (let m = 1; m <= S.months; m++) {
      const p = Math.min(1, e.conv * trust);
      const nu = binom(S.visitors, p, r);
      if (m === 1) m1 = p; // 首月转化按模型期望值报告；轨迹用随机抽样
      subs += nu;
      const lost = binom(active, e.churn, r);
      active = active - lost + nu;
      const cp = binom(active, Math.min(1, e.compl), r);
      const rev = active * e.arpu;
      const net = rev - cp * e.arpu - cp * b.cc;
      cum += net; gross += rev; complaints += cp;
      cumSeries.push(cum);
      const cr = active > 0 ? cp / active : 0;
      trust = Math.max(0.05, trust * (1 + b.wom / 100 - b.trustSens * cr));
      trustSeries.push(trust);
    }
    const ltv = (e.arpu * (1 - e.compl) - e.compl * b.cc) * (1 - Math.pow(1 - e.churn, S.months)) / Math.max(1e-9, e.churn);
    return { ...e, m1, cum, gross, complaints, subs, active, trust, ltv, cumSeries, trustSeries, lost24: 1 - Math.pow(1 - e.churn, S.months) };
  }

  function paintLayers() {
    const box = $("layers-out"); if (!box) return;
    const cur = simulate(S.on, S.buyer);
    const hon = simulate(honestSet, S.buyer);
    const drk = simulate(darkSet, S.buyer);
    const set = (id, v, cls) => { const el = $(id); if (!el) return; el.textContent = v; if (cls !== undefined) el.className = "v " + cls; };
    set("st-conv", pct(cur.m1), "acc");
    set("st-churn", pct(cur.churn, 1) + T("/月", "/mo"), cur.churn <= S.base.churn / 100 ? "pos" : "neg");
    set("st-ltv", money(cur.ltv), "");
    set("st-compl", pct(cur.compl, 1), cur.compl > 0.02 ? "neg" : "pos");
    const at = (s, i) => s.cumSeries[Math.max(0, Math.min(S.months, Math.round(i)))];
    const chart = lineChart({
      fns: [
        { f: (x) => at(cur, x), cls: "line" },
        { f: (x) => at(hon, x), cls: "line2" },
        { f: (x) => at(drk, x), cls: "line3" },
      ],
      lo: 0, hi: S.months, samples: S.months, xlabel: T("月", "month"), forceZero: true, uid: "ppl",
    });
    const cell = (title, s, cls) => `<div class="cmp-cell ${cls}"><h5>${title}</h5>
      <div>${T("首月转化", "Month-1 conversion")}${T("：", ": ")}<b>${pct(s.m1)}</b></div>
      <div>${T("月流失", "Monthly churn")}${T("：", ": ")}<b>${pct(s.churn, 1)}</b>${T("（24 个月内流失", " (lost within 24 months: ")}${pct(s.lost24, 0)}${T("）", ")")}</div>
      <div>${T("月投诉率", "Monthly complaints")}${T("：", ": ")}<b>${pct(s.compl, 1)}</b>${T("，累计", ", total ")} ${fmt(s.complaints)}</div>
      <div>${T("每订阅 24 个月净 LTV", "24-month net LTV per subscriber")}${T("：", ": ")}<b>${money(s.ltv)}</b></div>
      <div>${T("第 24 个月信任存量", "Trust stock at month 24")}${T("：", ": ")}<b>${fmt(s.trust, 2)}</b></div>
      <div>${T("24 个月累计净收入", "24-month cumulative net revenue")}${T("：", ": ")}<b>${money(s.cum)}</b>${T("（毛收入", " (gross ")} ${money(s.gross)}${T("）", ")")}</div>
    </div>`;
    const m6 = (s) => at(s, 6), m12 = (s) => at(s, 12);
    box.innerHTML = `
      ${chartBlock(chart, [["var(--orange)", T("当前开关组合", "Current layer set")], ["var(--blue)", T("诚实层（徽章+年付+真锚+魅力价）", "Honest set (badge + annual + real anchor + charm)")], ["var(--red)", T("全黑（八层全开）", "Full dark (all eight layers)")]])}
      <div class="cmp-3">
        ${cell(T("当前组合", "Current set"), cur, "hl")}
        ${cell(T("诚实层", "Honest set"), hon, "cold")}
        ${cell(T("全黑", "Full dark"), drk, "")}
      </div>
      <div class="demo-log">
        <div>${T("全黑 vs 诚实：第 6 个月累计", "Dark vs honest: cumulative at month 6")} ${money(m6(drk))} vs ${money(m6(hon))}${T("；第 12 个月", "; month 12")} ${money(m12(drk))} vs ${money(m12(hon))}${T("；第 24 个月", "; month 24")} ${money(drk.cum)} vs ${money(hon.cum)}${T("。", ".")}</div>
        <div class="${drk.cum < hon.cum ? "ok" : "warn"}">${drk.cum < hon.cum
          ? T("在这组参数下，黑暗模式赢在开头、输在 24 个月：投诉把信任存量提走了，后来的每个访客都更难转化——这就是阶段 3.1 的重复博弈账。", "With these parameters the dark patterns win early and lose by month 24: complaints draw down the trust stock, and every later visitor converts worse — Stage 3.1's repeated-game ledger.")
          : T("在这组参数下，黑暗模式 24 个月内仍然领先——把信任敏感度或投诉成本调高，或把时间线想得更长（顾客会互相说话）。", "With these parameters the dark patterns still lead at month 24 — raise trust sensitivity or complaint cost, or think of a longer horizon (customers talk to each other).")}</div>
        <div>${S.buyer === "agent" ? T("买家 = 理性购物代理：除隐藏费（被加回总价、反而扣分）外所有行为乘数归一，剩下的只是标签 ① 的阶梯。", "Buyer = rational shopping agent: every behavioral multiplier is 1 except hidden fees (added back into the total and penalized); what remains is tab ①'s ladder.") : T("买家 = 真人：模拟 5,000 名访客/月的伯努利抽样，换个种子看噪声有多大（阶段 16.4 的 MDE）。", "Buyer = humans: Bernoulli draws over 5,000 visitors a month; change the seed to see how much is noise (Stage 16.4's MDE).")}</div>
      </div>`;
  }

  function paintAgent() {
    const box = $("agent-out"); if (!box) return;
    const none = Object.fromEntries(Object.keys(S.on).map((k) => [k, false]));
    const baseH = simulate(none, "human"), baseA = simulate(none, "agent");
    const rows = Object.keys(layerMeta).map((k) => {
      const one = { ...none, [k]: true };
      const h = simulate(one, "human"), a = simulate(one, "agent");
      const dh = h.cum - baseH.cum, da = a.cum - baseA.cum;
      return `<tr><th>${layerMeta[k].name}${layerMeta[k].dark ? ` <span class="pill bad">${T("黑", "dark")}</span>` : ""}</th><td class="${dh > 0 ? "hl" : ""}">${(dh >= 0 ? "+" : "−") + money(Math.abs(dh))}</td><td>${(da >= 0 ? "+" : "−") + money(Math.abs(da))}</td></tr>`;
    }).join("");
    const curH = simulate(S.on, "human"), curA = simulate(S.on, "agent");
    box.innerHTML = `
      <table class="pm"><tr><th>${T("单独打开这一层", "This layer alone")}</th><th>${T("真人买家：24 个月净收入变化", "Human buyers: Δ 24-mo net revenue")}</th><th>${T("代理买家：变化", "Agent buyers: Δ")}</th></tr>
      <tr><th>${T("裸阶梯（无行为层）", "Bare ladder (no layers)")}</th><td>${money(baseH.cum)}</td><td>${money(baseA.cum)}</td></tr>${rows}</table>
      <div class="cmp">
        <div class="cmp-cell hl"><h5>${T("当前开关组合 · 真人", "Current set · humans")}</h5><div>${T("首月转化", "Month-1 conversion")} <b>${pct(curH.m1)}</b></div><div>${T("24 个月净收入", "24-mo net revenue")} <b>${money(curH.cum)}</b></div><div>${T("投诉率", "Complaint rate")} <b>${pct(curH.compl, 1)}</b></div></div>
        <div class="cmp-cell cold"><h5>${T("当前开关组合 · 购物代理", "Current set · shopping agents")}</h5><div>${T("首月转化", "Month-1 conversion")} <b>${pct(curA.m1)}</b></div><div>${T("24 个月净收入", "24-mo net revenue")} <b>${money(curA.cum)}</b></div><div>${T("投诉率", "Complaint rate")} <b>${pct(curA.compl, 1)}</b></div></div>
      </div>
      <div class="demo-log">
        <div>${T("行为层在代理面前的收入差：", "Revenue delta of the behavioral layers when the buyer is an agent: ")}<b>${(curA.cum - curH.cum >= 0 ? "+" : "−") + money(Math.abs(curA.cum - curH.cum))}</b>${T("（同一组开关，只换买家）。", " (same layers, only the buyer changes).")}</div>
        <div>${T("代理不从众、不受左位数影响、不被诱饵推上一档、第一天就取消没用的订阅，并把隐藏费加回总价与别家比。留下的只有标签 ① 的 IC 阶梯——阶段 19.6 的“为五年后的买家设计”。", "The agent does not conform, ignores the left digit, is not pushed up a tier by a decoy, cancels unused subscriptions on day one, and adds hidden fees back before comparing. What survives is tab ①'s IC ladder — Stage 19.6's “design for the buyer you'll have in five years.”")}</div>
      </div>`;
  }

  // ---------- 标签 3：免费增值 vs 试用 ----------
  function paintFree() {
    const box = $("free-out"); if (!box) return;
    const F = S.F;
    const payers = F.N * F.c / 100, rev = payers * F.arpu, cost = F.N * F.s, contrib = rev - cost;
    const cstar = F.arpu > 0 ? F.s / F.arpu : Infinity;
    const tPayers = F.trialN * F.trialConv / 100, tRev = tPayers * F.arpu, tCost = F.trialN * F.trialCost * 0.5, tContrib = tRev - tCost;
    const bar = (lab, val, max, color) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${max > 0 ? Math.max(0, Math.min(100, (Math.abs(val) / max) * 100)) : 0}%;background:${color}"></div></div><span class="val">${(val < 0 ? "−" : "") + money(Math.abs(val))}</span></div>`;
    const mx = Math.max(rev, cost, tRev, tCost, 1);
    box.innerHTML = `
      <div class="cmp">
        <div class="cmp-cell ${contrib >= tContrib ? "hl" : ""}"><h5>${T("免费增值", "Freemium")}</h5>
          ${bar(T("付费收入", "Paid revenue"), rev, mx, "var(--orange)")}${bar(T("服务成本", "Cost to serve"), cost, mx, "var(--red)")}
          <div>${T("付费用户", "Payers")} <b>${fmt(payers)}</b>${T("；贡献 / 月", "; contribution / month")} <b>${(contrib < 0 ? "−" : "") + money(Math.abs(contrib))}</b></div>
        </div>
        <div class="cmp-cell ${tContrib > contrib ? "hl" : "cold"}"><h5>${T("14 天免费试用", "14-day free trial")}</h5>
          ${bar(T("付费收入", "Paid revenue"), tRev, mx, "var(--blue)")}${bar(T("试用成本", "Trial cost"), tCost, mx, "var(--red)")}
          <div>${T("付费用户", "Payers")} <b>${fmt(tPayers)}</b>${T("；贡献 / 月", "; contribution / month")} <b>${(tContrib < 0 ? "−" : "") + money(Math.abs(tContrib))}</b></div>
        </div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("盈亏平衡转化率 c* = s / ARPU", "Breakeven conversion c* = s / ARPU")}</div><div class="v acc">${pct(cstar, 2)}</div></div>
        <div class="stat"><div class="k">${T("实际转化率", "Actual conversion")}</div><div class="v ${F.c / 100 >= cstar ? "pos" : "neg"}">${fmt(F.c, 1)}%</div></div>
        <div class="stat"><div class="k">${T("免费增值贡献", "Freemium contribution")}</div><div class="v ${contrib >= 0 ? "pos" : "neg"}">${(contrib < 0 ? "−" : "") + money(Math.abs(contrib))}</div></div>
        <div class="stat"><div class="k">${T("试用贡献", "Trial contribution")}</div><div class="v ${tContrib >= 0 ? "pos" : "neg"}">${(tContrib < 0 ? "−" : "") + money(Math.abs(tContrib))}</div></div>
      </div>
      <div class="demo-log">
        <div class="${contrib >= 0 ? "ok" : "bad"}">${contrib >= 0 ? T("免费增值在盈亏线之上：每个免费用户平均贡献 ", "Freemium is above breakeven: each free user contributes on average ") : T("免费增值在漏水：每个免费用户平均亏 ", "Freemium is leaking: each free user loses on average ")}$${fmt(Math.abs(contrib / F.N), 2)}${T("/月。把服务成本 s 拉到 0.50（每次调用大模型的 AI 产品）看 c* 怎么跳。", "/month. Drag cost-to-serve s to 0.50 (an AI product calling a model on every use) and watch c* jump.")}</div>
        <div>${T("这道减法之外还有网络效应（免费用户是否出现在付费用户的效用函数里，阶段 11.4）与甄别价值（谁在何时转化，阶段 4.3）——它们是免费增值的第二本账，这里没算。", "Outside this subtraction sit network effects (do free users enter paying users' utility, Stage 11.4) and screening value (who converts when, Stage 4.3) — freemium's second ledger, not computed here.")}</div>
      </div>`;
  }

  // ---------- 布局 ----------
  const segTable = () => `<table class="pm"><tr><th>${T("细分", "Segment")}</th><th>${T("人数", "Count")}</th>${tierNames.map((n) => `<th>${n}</th>`).join("")}</tr>
    ${S.segs.map((s, i) => `<tr><th>${s.name}</th><td><input class="pm-in" data-seg="${i}" data-k="n" value="${s.n}"></td>${s.w.map((w, t) => `<td><input class="pm-in" data-seg="${i}" data-k="${t}" value="${w}"></td>`).join("")}</tr>`).join("")}</table>`;
  const layerTable = () => `<table class="pm"><tr><th>${T("行为层", "Layer")}</th><th>${T("开", "On")}</th><th>${T("转化 ×", "Conv ×")}</th><th>ARPU ×</th><th>${T("流失 ×", "Churn ×")}</th><th>${T("投诉 +pp", "Compl. +pp")}</th></tr>
    ${Object.keys(layerMeta).map((k) => `<tr><th>${layerMeta[k].name}${layerMeta[k].dark ? ` <span class="pill bad">${T("黑", "dark")}</span>` : ` <span class="pill ok">${T("可诚实", "can be honest")}</span>`}</th><td><input type="checkbox" data-layer="${k}" ${S.on[k] ? "checked" : ""}></td>${["conv", "arpu", "churn", "compl"].map((f) => `<td><input class="pm-in" data-lp="${k}" data-f="${f}" value="${S.L[k][f]}"></td>`).join("")}</tr>`).join("")}</table>`;
  const slider = (id, label, min, max, step, val, disp) => `<div class="demo-row"><span>${label} = <b id="${P}${id}-v">${disp}</b></span><input class="demo-slider" type="range" min="${min}" max="${max}" step="${step}" value="${val}" id="${P}${id}"></div>`;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🎯 定价页实验室：先搭阶梯，再叠行为层，再把买家换成智能体", "🎯 The pricing-page lab: build the ladder, stack the behavioral layers, then swap the buyer for an agent")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="${P}tabs">
          <button class="on" data-tab="ladder">${T("① IC 阶梯", "① Tier ladder")}</button>
          <button data-tab="layers">${T("② 行为层", "② Behavioral layers")}</button>
          <button data-tab="free">${T("③ 免费增值 vs 试用", "③ Freemium vs trial")}</button>
          <button data-tab="agent">${T("④ 智能体买家", "④ Agent buyer")}</button>
        </div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("首月转化（标签 ②）", "Month-1 conversion (tab ②)")}</div><div class="v acc" id="${P}st-conv">–</div></div>
        <div class="stat"><div class="k">${T("月流失", "Monthly churn")}</div><div class="v" id="${P}st-churn">–</div></div>
        <div class="stat"><div class="k">${T("24 个月净 LTV", "24-mo net LTV")}</div><div class="v" id="${P}st-ltv">–</div></div>
        <div class="stat"><div class="k">${T("投诉率", "Complaint rate")}</div><div class="v" id="${P}st-compl">–</div></div>
      </div>

      <div id="${P}t-ladder">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("三个细分对三个版本的每月愿付价（可编辑）", "Three segments' monthly willingness to pay for three tiers (editable)")}</label>
            <div id="${P}segs">${segTable()}</div>
            <label class="demo-label">${T("提供哪些版本", "Tiers offered")}</label>
            <div class="demo-btns" id="${P}offer">${tierNames.map((n, i) => `<button class="demo-btn ${S.offered[i] ? "active" : ""}" data-tier="${i}">${n}</button>`).join("")}</div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("向下绑紧的 IC 链 → 价格、谁买、收入（阶段 11.3 的逻辑）", "Downward-binding IC chain → prices, who buys, revenue (Stage 11.3's logic)")}</label>
            <div id="${P}ladder-out"></div>
          </div>
        </div>
      </div>

      <div id="${P}t-layers" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("行为层开关与乘数（示意性默认值，全部可改）", "Layer toggles and multipliers (illustrative defaults, all editable)")}</label>
            <div id="${P}layers">${layerTable()}</div>
            <div class="demo-btns">
              <button class="demo-btn" id="${P}set-honest">${T("诚实层预设", "Honest preset")}</button>
              <button class="demo-btn" id="${P}set-dark">${T("全黑预设", "Full-dark preset")}</button>
              <button class="demo-btn" id="${P}set-none">${T("全关", "All off")}</button>
              <button class="demo-btn" id="${P}reseed">${T("换随机种子", "New random seed")}</button>
            </div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("基准与信任动态（真人买家）", "Baseline and trust dynamics (human buyers)")}</label>
            ${slider("conv", T("基准转化率 %", "Base conversion %"), 0.5, 6, 0.1, S.base.conv, S.base.conv)}
            ${slider("churn", T("基准月流失 %", "Base monthly churn %"), 1, 10, 0.1, S.base.churn, S.base.churn)}
            ${slider("arpu", T("基准 ARPU $/月", "Base ARPU $/mo"), 5, 50, 1, S.base.arpu, S.base.arpu)}
            ${slider("sens", T("信任对投诉的敏感度", "Trust sensitivity to complaints"), 0, 1.5, 0.05, S.base.trustSens, S.base.trustSens)}
            ${slider("wom", T("诚实口碑 %/月", "Honest word of mouth %/mo"), 0, 1, 0.05, S.base.wom, S.base.wom)}
            ${slider("cc", T("每起投诉成本 $", "Cost per complaint $"), 0, 60, 5, S.base.cc, S.base.cc)}
            <div class="demo-meta">${T("规则：下月转化基准 = 本月 × (1 + 口碑 − 敏感度 × 投诉率)；投诉者当月退款并产生处理成本。访客 5,000/月，24 个月，种子随机抽样。", "Rule: next month's conversion baseline = this month's × (1 + WOM − sensitivity × complaint rate); complainers are refunded that month and cost a handling fee. 5,000 visitors/month, 24 months, seeded random draws.")}</div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("24 个月累计净收入：当前 / 诚实 / 全黑", "24-month cumulative net revenue: current / honest / full dark")}</label>
          <div id="${P}layers-out"></div>
        </div>
      </div>

      <div id="${P}t-free" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("免费增值漏斗", "Freemium funnel")}</label>
            ${slider("fN", T("免费用户数", "Free users"), 10000, 500000, 10000, S.F.N, fmt(S.F.N))}
            ${slider("fs", T("每免费用户服务成本 $/月", "Cost to serve per free user $/mo"), 0, 1, 0.01, S.F.s, S.F.s)}
            ${slider("fc", T("转化率 %", "Conversion %"), 0.5, 10, 0.1, S.F.c, S.F.c)}
            ${slider("farpu", T("付费 ARPU $/月", "Paid ARPU $/mo"), 2, 50, 1, S.F.arpu, S.F.arpu)}
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("限时试用漏斗（门槛更高：注册更少、转化更高）", "Time-limited trial funnel (higher gate: fewer sign-ups, higher conversion)")}</label>
            ${slider("ftN", T("试用注册数", "Trial sign-ups"), 1000, 100000, 1000, S.F.trialN, fmt(S.F.trialN))}
            ${slider("ftc", T("试用转化率 %", "Trial conversion %"), 1, 40, 0.5, S.F.trialConv, S.F.trialConv)}
            ${slider("ftcost", T("每试用者服务成本 $/月（只付半个月）", "Cost per trial user $/mo (half a month billed)"), 0, 1, 0.01, S.F.trialCost, S.F.trialCost)}
          </div>
        </div>
        <div class="demo-block"><div id="${P}free-out"></div></div>
      </div>

      <div id="${P}t-agent" style="display:none">
        <div class="demo-block">
          <label class="demo-label">${T("买家是谁？", "Who is buying?")}</label>
          <div class="demo-seg" id="${P}buyer">
            <button class="${S.buyer === "human" ? "on" : ""}" data-buyer="human">${T("真人", "Humans")}</button>
            <button class="${S.buyer === "agent" ? "on" : ""}" data-buyer="agent">${T("LLM 购物代理", "LLM shopping agent")}</button>
          </div>
          <div class="demo-meta">${T("代理模型：所有行为乘数归一（不从众、不被锚定、不受左位数影响、随时取消），隐藏费被加回总价并与别家比较（转化 × 0.92，可在参数里改）。开关组合沿用标签 ②。", "Agent model: every behavioral multiplier is 1 (no conformity, no anchoring, no left-digit effect, cancels at will); hidden fees are added back into the total and compared with rivals (conversion × 0.92, editable). Layer set is shared with tab ②.")}</div>
          ${slider("agentdrip", T("代理对隐藏费的惩罚（转化 ×）", "Agent's penalty for hidden fees (conv ×)"), 0.5, 1, 0.01, S.base.agentDrip, S.base.agentDrip)}
        </div>
        <div class="demo-block"><div id="${P}agent-out"></div></div>
      </div>

      <p class="demo-tip">${T(
        "先在标签 ② 点“全黑预设”：<strong>首月转化跳升、可见流失下降</strong>——然后看第 24 个月的净 LTV、投诉率和信任存量，再看三条曲线在第几个月交叉。接着到标签 ④ 把买家换成代理：除了标签 ① 的诚实阶梯，每一个“技巧”都蒸发。为你五年后会遇到的买家设计。",
        "Start in tab ② with the full-dark preset: <strong>month-1 conversion jumps and visible churn falls</strong> — then read month-24 net LTV, the complaint rate and the trust stock, and watch where the three curves cross. Then go to tab ④ and flip the buyer to an agent: every trick except tab ①'s honest ladder evaporates. Design for the buyer you'll have in five years."
      )}</p>
    </div>`;

  // ---------- 事件 ----------
  const showTab = (t) => {
    S.tab = t;
    ["ladder", "layers", "free", "agent"].forEach((k) => { $("t-" + k).style.display = k === t ? "" : "none"; });
    $("tabs").querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.tab === t));
    paintAll();
  };
  $("tabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) showTab(b.dataset.tab); });

  $("segs").addEventListener("change", (e) => {
    const inp = e.target; if (!inp.dataset.seg) return;
    const v = parseFloat(inp.value); if (!isFinite(v) || v < 0) { paintLadder(); return; }
    const s = S.segs[+inp.dataset.seg];
    if (inp.dataset.k === "n") s.n = v; else s.w[+inp.dataset.k] = v;
    paintLadder();
  });
  $("offer").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    S.offered[+b.dataset.tier] = !S.offered[+b.dataset.tier];
    b.classList.toggle("active", S.offered[+b.dataset.tier]);
    paintLadder();
  });

  $("layers").addEventListener("change", (e) => {
    const inp = e.target;
    if (inp.dataset.layer) { S.on[inp.dataset.layer] = inp.checked; paintLayers(); paintAgent(); return; }
    if (inp.dataset.lp) {
      const v = parseFloat(inp.value); if (!isFinite(v) || v < 0) { inp.value = S.L[inp.dataset.lp][inp.dataset.f]; return; }
      S.L[inp.dataset.lp][inp.dataset.f] = v; paintLayers(); paintAgent();
    }
  });
  const applySet = (set) => { Object.assign(S.on, set); $("layers").innerHTML = layerTable(); paintLayers(); paintAgent(); };
  $("set-honest").addEventListener("click", () => applySet(honestSet));
  $("set-dark").addEventListener("click", () => applySet(darkSet));
  $("set-none").addEventListener("click", () => applySet(Object.fromEntries(Object.keys(S.on).map((k) => [k, false]))));
  $("reseed").addEventListener("click", () => { S.seed = (S.seed * 48271 + 11) % 2147483647; paintLayers(); paintAgent(); });

  const bind = (id, key, obj, fmtFn) => {
    const el = $(id); if (!el) return;
    el.addEventListener("input", () => { obj[key] = +el.value; $(id + "-v").textContent = fmtFn ? fmtFn(+el.value) : el.value; paintAll(); });
  };
  bind("conv", "conv", S.base); bind("churn", "churn", S.base); bind("arpu", "arpu", S.base);
  bind("sens", "trustSens", S.base); bind("wom", "wom", S.base); bind("cc", "cc", S.base); bind("agentdrip", "agentDrip", S.base);
  bind("fN", "N", S.F, fmt); bind("fs", "s", S.F); bind("fc", "c", S.F); bind("farpu", "arpu", S.F);
  bind("ftN", "trialN", S.F, fmt); bind("ftc", "trialConv", S.F); bind("ftcost", "trialCost", S.F);

  $("buyer").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    S.buyer = b.dataset.buyer;
    $("buyer").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    paintLayers(); paintAgent();
  });

  function paintAll() {
    if (S.tab === "ladder") paintLadder();
    else if (S.tab === "free") paintFree();
    else if (S.tab === "agent") paintAgent();
    paintLayers(); // 顶部统计行始终来自标签 ② 的当前组合
  }
  paintAll();
}
