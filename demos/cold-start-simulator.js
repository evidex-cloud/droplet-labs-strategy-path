// 交互演示：双边平台冷启动模拟器——52 周里买家与卖家各自按“对面有多少人”决定要不要加入，
// 用补贴、地理集中、假供给、单机工具四种策略把市场推过临界点；画两条曲线，报告临界周、补贴总额、GMV 与回本。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---- 模型参数（全部可调） ----
  const P = {
    ab: 0.15,     // 买家：对面每个卖家每周带来的价值（元）
    as: 0.5,      // 卖家：对面每个买家每周带来的毛收入（元）
    cb: 2,        // 买家每周参与成本（元）
    cs: 60,       // 卖家每周参与成本（元）
    churn: 0.06,  // 基础周流失率（净效用为负时 ×3）
    sub: 500,     // 每个新卖家的一次性补贴（元）
    budget: 60,   // 补贴总预算（千元）
    take: 0.15,   // 抽成率
    viral: 0.04,  // 病毒系数：每位现有用户每周带来的新潜在用户
    u0: 0,        // 买家的单机价值（元/周）
    cities: 10,   // 铺开的城市数（1 = 集中一城）
    fake: false,  // 前 8 周种 30 条假供给
  };
  const CONST = { poolB: 2000, poolS: 200, reachB: 40, reachS: 8, fakeN: 30, fakeWeeks: 8, order: 300, searches: 0.5, weeks: 52 };

  const presets = {
    spray:  { name: T("全国撒开", "Spray nationally"),           set: { cities: 10, budget: 60, sub: 500, fake: false, u0: 0 } },
    city:   { name: T("一城 + 补贴卖家", "One city + subsidize sellers"), set: { cities: 1, budget: 60, sub: 500, fake: false, u0: 0 } },
    fake:   { name: T("种假供给", "Seed fake supply"),             set: { cities: 1, budget: 0, sub: 500, fake: true, u0: 0 } },
    tool:   { name: T("单机工具先行", "Single-player tool first"),   set: { cities: 1, budget: 0, sub: 500, fake: false, u0: 3 } },
  };
  let cur = "spray";

  const sliders = [
    { k: "ab", lab: T("买家：每个卖家每周值（a_b，元）", "Buyer value per seller per week (a_b)"), min: 0.02, max: 0.5, step: 0.01 },
    { k: "cb", lab: T("买家：每周参与成本（c_b，元）", "Buyer weekly cost (c_b)"), min: 0, max: 8, step: 0.5 },
    { k: "as", lab: T("卖家：每个买家每周毛收入（a_s，元）", "Seller gross per buyer per week (a_s)"), min: 0.1, max: 1.5, step: 0.05 },
    { k: "cs", lab: T("卖家：每周参与成本（c_s，元）", "Seller weekly cost (c_s)"), min: 10, max: 150, step: 5 },
    { k: "churn", lab: T("基础周流失率", "Base weekly churn"), min: 0.01, max: 0.2, step: 0.01, pct: true },
    { k: "take", lab: T("平台抽成率", "Take rate"), min: 0, max: 0.4, step: 0.01, pct: true },
    { k: "sub", lab: T("每个新卖家补贴（元）", "Subsidy per new seller"), min: 0, max: 2000, step: 50 },
    { k: "budget", lab: T("补贴总预算（千元）", "Subsidy budget (thousand)"), min: 0, max: 300, step: 5 },
    { k: "viral", lab: T("病毒系数（每位用户每周带来的新人）", "Viral coefficient (new prospects per user per week)"), min: 0, max: 0.15, step: 0.005 },
    { k: "u0", lab: T("买家单机价值 u0（元/周）", "Buyer standalone value u0 (per week)"), min: 0, max: 8, step: 0.5 },
  ];
  const fmtV = (s, v) => (s.pct ? Math.round(v * 100) + "%" : (Number.isInteger(v) ? String(v) : v.toFixed(s.step < 0.05 ? 3 : 2).replace(/\.?0+$/, "")));

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🚀 冷启动模拟器：同样的预算，撒开还是集中？", "🚀 The cold-start simulator: same budget — spray it or concentrate it?")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("预设策略", "Preset strategies")}</label>
        <div class="demo-btns" id="cs-presets">
          ${Object.entries(presets).map(([k, p]) => `<button class="demo-btn ${k === cur ? "active" : ""}" data-preset="${k}">${p.name}</button>`).join("")}
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("启动地理", "Launch geography")}</label>
          <div class="demo-seg" id="cs-geo">
            <button data-cities="1">${T("集中一城", "One city")}</button>
            <button data-cities="10">${T("铺开 10 城", "10 cities")}</button>
          </div>
          <div class="demo-meta" style="margin-top:8px">${T("每城潜在池 2,000 买家、200 卖家；地推能力固定：每周总共触达 40 买家、8 卖家——铺开就是把这点人手除以城市数。", "Each city holds 2,000 potential buyers and 200 potential sellers; the field team is fixed: 40 buyers and 8 sellers reached per week in total — spreading divides that headcount by the number of cities.")}</div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("假供给", "Fake supply")}</label>
          <div class="demo-seg" id="cs-fake">
            <button data-fake="0">${T("不种", "Off")}</button>
            <button data-fake="1">${T("前 8 周种 30 条", "Seed 30 for 8 weeks")}</button>
          </div>
          <div class="demo-meta" style="margin-top:8px">${T("假供给让买家“看起来有得选”，但只有真卖家能成交。", "Seeded listings make the market look thick to buyers, but only real sellers can fulfil.")}</div>
        </div>
      </div>
      <div class="demo-grid" id="cs-sliders">
        ${sliders.map((s) => `<div class="demo-block"><label class="demo-label">${s.lab}${T("：", ": ")}<b id="cs-v-${s.k}">${fmtV(s, P[s.k])}</b></label><input class="demo-slider" type="range" id="cs-in-${s.k}" data-k="${s.k}" min="${s.min}" max="${s.max}" step="${s.step}" value="${P[s.k]}" /></div>`).join("")}
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("每城买家与卖家占潜在池的比例（52 周）", "Buyers and sellers per city, as % of their potential pool (52 weeks)")}</label>
        <div id="cs-chart"></div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("跨过临界点的周", "Tipping week")}</div><div class="v acc" id="cs-tip">–</div></div>
        <div class="stat"><div class="k">${T("补贴总支出", "Subsidy spent")}</div><div class="v" id="cs-spent">–</div></div>
        <div class="stat"><div class="k">${T("第 52 周 GMV（周）", "Week-52 GMV (weekly)")}</div><div class="v" id="cs-gmv">–</div></div>
        <div class="stat"><div class="k">${T("每个起飞市场的成本", "Cost per tipped market")}</div><div class="v" id="cs-cpm">–</div></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("模拟日志", "Simulation log")}</label>
        <div class="demo-log" id="cs-log"></div>
      </div>
      <p class="demo-tip">${T(
        "先按“全国撒开”，再按“一城 + 补贴卖家”——<strong>预算一模一样，一个永远起不来，一个在十几周内起飞</strong>：跨过门槛的是密度，不是人头。然后按“种假供给”与“单机工具先行”——两者预算都是 0，却都能自己过线：因为它们先解决了买家这一边，买家一到，卖家就跟来。再把 a_s 拉低到 0.2（每个买家给卖家带来的收入变少，卖家的门槛买家数从 141 涨到 353）：假供给在第 9 周撤掉时塌回去，单机工具却仍能起飞——<strong>借来的厚度会到期，自带的厚度不会</strong>。最后拨抽成率：抽成越高，卖家的门槛越远，同样的预算越难把市场推过去。",
        "Press “Spray nationally,” then “One city + subsidize sellers” — <strong>identical budget, one never gets off the ground, the other tips within a dozen weeks</strong>: density crosses the threshold, not headcount. Then press “Seed fake supply” and “Single-player tool first” — both have a budget of 0, and both tip on their own, because each solves the buyer side first and sellers follow buyers. Now drag a_s down to 0.2 (each buyer is worth less to a seller, so the sellers' buyer threshold climbs from 141 to 353): fake supply collapses in week 9 when the seeded listings are pulled, while the tool still tips — <strong>borrowed thickness expires; built-in thickness does not</strong>. Finally move the take rate: the higher the take, the farther the sellers' threshold, and the harder the same budget has to push."
      )}</p>
    </div>`;

  const logistic = (u, tau) => 1 / (1 + Math.exp(-u / tau));

  // ---- 每周模拟（各城市对称，只算一城再乘城市数） ----
  function simulate() {
    const n = P.cities;
    const poolB = CONST.poolB, poolS = CONST.poolS;
    const reachB = CONST.reachB / n, reachS = CONST.reachS / n;
    let B = 0, S = 0, budget = P.budget * 1000, spent = 0, cumRev = 0;
    const Bs = [0], Ss = [0], gmvs = [0];
    let tipWeek = null, budgetOut = null, payback = null, fakeDrop = null;
    for (let w = 1; w <= CONST.weeks; w++) {
      const fakeOn = P.fake && w <= CONST.fakeWeeks;
      const L = S + (fakeOn ? CONST.fakeN : 0);                     // 买家看到的挂牌数
      const Ub = P.u0 + P.ab * L - P.cb;                            // 买家净效用
      const subLeft = budget - spent > 0;
      const subPerWeek = subLeft ? P.sub / 8 : 0;                     // 一次性补贴摊到 8 周
      const UsOrg = P.as * B * (1 - P.take) - P.cs;                  // 卖家的“真实”净效用（无补贴）
      const Us = UsOrg + subPerWeek;
      // 新加入：地推触达 + 病毒传播，乘以 logistic 响应，不超过剩余池
      const joinB = Math.min(Math.max(poolB - B, 0), (reachB + P.viral * B) * logistic(Ub, 0.75));
      let joinS = Math.min(Math.max(poolS - S, 0), (reachS + P.viral * S) * logistic(Us, 10));
      if (subLeft) {
        const canPay = Math.floor((budget - spent) / Math.max(P.sub, 1));
        const paid = Math.min(joinS * n, canPay);                     // 全国合计付给多少个新卖家
        spent += paid * P.sub;
        if (paid < joinS * n && budgetOut == null) budgetOut = w;
      }
      // 流失：不满意时流失 ×3
      const chB = P.churn * (Ub < 0 ? 3 : 1), chS = P.churn * (UsOrg < 0 ? 3 : 1);
      B = Math.max(0, B * (1 - chB) + joinB);
      S = Math.max(0, S * (1 - chS) + joinS);
      // 成交：买家搜索 × 转化（随挂牌数上升）；真卖家产能封顶
      const conv = 0.6 * (1 - Math.exp(-L / 40));
      const matches = Math.min(B * CONST.searches * conv, S * 10);
      const gmv = matches * CONST.order * n;
      cumRev += gmv * P.take;
      if (payback == null && spent > 0 && cumRev >= spent) payback = w;
      Bs.push(B); Ss.push(S); gmvs.push(gmv);
      // 临界点：不靠补贴、不靠假供给，双方净效用都为正
      const selfB = P.u0 + P.ab * S - P.cb > 0, selfS = UsOrg > 0;
      if (tipWeek == null && selfB && selfS) tipWeek = w;
      if (P.fake && w === CONST.fakeWeeks + 1 && !(P.u0 + P.ab * S - P.cb > 0)) fakeDrop = w;
    }
    const w52 = { B, S, gmv: gmvs[CONST.weeks] };
    const stillUp = tipWeek != null && (P.u0 + P.ab * S - P.cb > 0) && (P.as * B * (1 - P.take) - P.cs > 0);
    return { Bs, Ss, gmvs, tipWeek, budgetOut, payback, fakeDrop, spent, cumRev, w52, stillUp, poolB, poolS, n };
  }

  const money = (v) => (v >= 1e6 ? (v / 1e6).toFixed(2) + "M" : v >= 1e3 ? (v / 1e3).toFixed(1) + "k" : Math.round(v).toString());

  function paint() {
    const r = simulate();
    const fB = (x) => 100 * r.Bs[Math.min(CONST.weeks, Math.max(0, Math.round(x)))] / r.poolB;
    const fS = (x) => 100 * r.Ss[Math.min(CONST.weeks, Math.max(0, Math.round(x)))] / r.poolS;
    const res = lineChart({
      fns: [{ f: fB, cls: "line2" }, { f: fS, cls: "line" }],
      lo: 0, hi: CONST.weeks, samples: CONST.weeks, xlabel: T("周", "week"), forceZero: true,
      markerX: r.tipWeek, markerLabel: r.tipWeek != null ? T("临界点 · 第 " + r.tipWeek + " 周", "tipping · wk " + r.tipWeek) : null, uid: "cs",
    });
    root.querySelector("#cs-chart").innerHTML = chartBlock(res, [["var(--blue)", T("买家（% 潜在池）", "Buyers (% of pool)")], ["var(--orange)", T("卖家（% 潜在池）", "Sellers (% of pool)")]]);

    const set = (id, v, cls) => { const el = root.querySelector(id); el.textContent = v; el.className = "v" + (cls ? " " + cls : ""); };
    set("#cs-tip", r.tipWeek != null ? T("第 " + r.tipWeek + " 周", "week " + r.tipWeek) : T("未跨过", "never"), r.tipWeek != null ? "pos" : "neg");
    set("#cs-spent", T("¥", "¥") + money(r.spent));
    set("#cs-gmv", T("¥", "¥") + money(r.w52.gmv), r.w52.gmv > 0 ? "acc" : "");
    const tipped = r.tipWeek != null ? r.n : 0;
    set("#cs-cpm", tipped ? T("¥", "¥") + money(r.spent / tipped) + (r.n > 1 ? T("（" + tipped + " 城）", " (" + tipped + " cities)") : "") : "∞", tipped ? "" : "neg");

    const thrS = Math.max(0, (P.cb - P.u0) / P.ab), thrB = P.cs / Math.max(1e-6, P.as * (1 - P.take));
    const lines = [];
    lines.push(`<div>${T("门槛：买家要看到至少 ", "Thresholds: buyers need at least ")}<b>${thrS.toFixed(1)}</b>${T(" 个卖家（(c_b − u0)/a_b），卖家要看到至少 ", " sellers ((c_b − u0)/a_b); sellers need at least ")}<b>${thrB.toFixed(0)}</b>${T(" 个买家（c_s/(a_s·(1−t))）。每城潜在池：", " buyers (c_s/(a_s·(1−t))). Pool per city: ")}${Math.round(r.poolB)} / ${Math.round(r.poolS)}${T("。", ".")}</div>`);
    if (P.u0 >= P.cb) lines.push(`<div class="ok">${T("u0 ≥ c_b：买家不需要任何卖家就愿意来——单机工具替你解决了买家这一边。", "u0 ≥ c_b: buyers join with zero sellers — the standalone tool solves the buyer side for you.")}</div>`);
    if (P.fake) lines.push(`<div>${T("前 8 周有 30 条种子挂牌：买家看到的挂牌 = 真卖家 + 30。", "Weeks 1–8 carry 30 seeded listings: buyers see real sellers + 30.")}${r.fakeDrop ? T(" 第 9 周撤掉后真卖家仍低于门槛——买家开始流失。", " When they vanish in week 9 real sellers are still below the threshold — buyers start leaving.") : (r.tipWeek != null && r.tipWeek <= 9 ? T(" 撤掉前真实供给已接上。", " Real supply caught up before they were removed.") : "")}</div>`);
    if (r.budgetOut) lines.push(`<div class="warn">${T("第 " + r.budgetOut + " 周补贴预算用完。", "Subsidy budget exhausted in week " + r.budgetOut + ".")}</div>`);
    if (r.tipWeek != null) {
      lines.push(`<div class="ok">${T("第 " + r.tipWeek + " 周跨过临界点：不靠补贴、不靠假供给，双方净效用都为正，正反馈接管。", "Week " + r.tipWeek + ": tipping point crossed — without subsidy or seeded listings both sides' net utility is positive and the feedback loop takes over.")}${r.stillUp ? "" : T(" 但到第 52 周又掉回了门槛以下。", " But by week 52 it has fallen back below the threshold.")}</div>`);
    } else {
      lines.push(`<div class="bad">${T("52 周内没有跨过临界点：每城密度始终低于门槛，加入的人因为“对面没人”不断流失。", "No tipping within 52 weeks: density per city never clears the threshold, and joiners keep leaving because nobody is on the other side.")}</div>`);
    }
    if (r.spent > 0) lines.push(`<div class="${r.payback ? "ok" : "warn"}">${r.payback ? T("第 " + r.payback + " 周累计抽成收入覆盖补贴（回本）。", "Cumulative take revenue covers the subsidy in week " + r.payback + " (payback).") : T("52 周内累计抽成收入 ¥" + money(r.cumRev) + "，尚未覆盖补贴 ¥" + money(r.spent) + "。", "Cumulative take revenue ¥" + money(r.cumRev) + " over 52 weeks has not yet covered the ¥" + money(r.spent) + " subsidy.")}</div>`);
    lines.push(`<div>${T("第 52 周每城：买家 ", "Week 52, per city: buyers ")}<b>${Math.round(r.w52.B)}</b>${T("，卖家 ", ", sellers ")}<b>${Math.round(r.w52.S)}</b>${T("；全平台周 GMV ¥", "; platform weekly GMV ¥")}${money(r.w52.gmv)}${T("。", ".")}</div>`);
    root.querySelector("#cs-log").innerHTML = lines.join("");

    root.querySelectorAll("#cs-geo button").forEach((b) => b.classList.toggle("on", +b.dataset.cities === P.cities));
    root.querySelectorAll("#cs-fake button").forEach((b) => b.classList.toggle("on", (b.dataset.fake === "1") === P.fake));
    sliders.forEach((s) => { root.querySelector("#cs-v-" + s.k).textContent = fmtV(s, P[s.k]); root.querySelector("#cs-in-" + s.k).value = P[s.k]; });
  }

  const clearPreset = () => { cur = null; root.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active")); };
  root.querySelectorAll("[data-preset]").forEach((btn) => btn.addEventListener("click", () => {
    cur = btn.dataset.preset;
    Object.assign(P, presets[cur].set);
    root.querySelectorAll("[data-preset]").forEach((b) => b.classList.toggle("active", b === btn));
    paint();
  }));
  root.querySelectorAll("#cs-geo button").forEach((b) => b.addEventListener("click", () => { P.cities = +b.dataset.cities; clearPreset(); paint(); }));
  root.querySelectorAll("#cs-fake button").forEach((b) => b.addEventListener("click", () => { P.fake = b.dataset.fake === "1"; clearPreset(); paint(); }));
  root.querySelectorAll("#cs-sliders input").forEach((inp) => inp.addEventListener("input", () => { P[inp.dataset.k] = +inp.value; clearPreset(); paint(); }));
  paint();
}
