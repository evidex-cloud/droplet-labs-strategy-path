// 交互演示：公地模拟器——n 个使用者共享一个按逻辑斯蒂增长的资源（K = 100）。
// 四种制度（开放进入 / 私有化 / 国家管制 / 奥斯特罗姆式自治）+ 八条设计原则的开关，
// 每期三类人（近视最大化者 / 守规者 / 有条件守规者）决定采多少；监测、分级惩罚、沟通、贴现因子都会改变他们的选择；
// 画 50 期的资源存量与守规者份额，报告可持续产出、崩溃期、总福利、惩罚次数。
import { lineChart, chartBlock } from "./_chart.js";

const K = 100;
const PERIODS = 50;

// 可复现的伪随机数（mulberry32）
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 纯计算：给定参数，模拟 50 期。供演示与测试共用。
// p = { n, r, c, delta, pMon, sev, comm, inst: 'open'|'private'|'state'|'ostrom', chk: {bound, congr, choice, monitor, grad, conflict, rights, nest}, seed }
export function simulate(p) {
  const rand = rng(p.seed || 1);
  const n = p.n, r = p.r, c = p.c;
  const MSY = r * K / 4;                       // 最大可持续产出（S = K/2 时的增长）
  const inst = p.inst;
  const chk = p.chk;
  const hasRules = inst === "state" || inst === "ostrom";

  // ---- 私有化：每人一块 K/n 的地，自己留存量在一半、每期采自己那块的 MSY；围栏成本随边界数增长 ----
  if (inst === "private") {
    const stock = [K], share = [], harvest = [];
    let S = K, welfare = 0;
    const fence = 0.12 * n;                   // 每期围栏/产权执行成本
    for (let t = 1; t <= PERIODS; t++) {
      const growth = r * S * (1 - S / K);
      // 每个业主只采自己地块的增长量，存量停在 K/2 附近；从 K 起步时先多采一点把存量降到 K/2
      const H = S > K / 2 ? growth + (S - K / 2) * 0.5 : growth * 0.95;
      const unitProfit = Math.max(0, 1 - c * K / (3 * Math.max(S, 1)));
      welfare += H * unitProfit - fence;
      S = Math.max(0, Math.min(K, S + growth - H));
      stock.push(S); harvest.push(H); share.push(1);
    }
    return finish({ stock, harvest, share, welfare, sanctions: 0, monCost: fence * PERIODS, nEnd: n, events: [] });
  }

  // ---- 其余三种制度：逐人决策 ----
  // 配额：规则与生态匹配 → 0.9·MSY/n，且存量低于 K/2 时按比例收紧（规则随当地条件调整）；
  // 不匹配 → 固定 1.6·MSY/n，不看存量（“看起来像规则”，但放任超采）
  const quotaAt = (S) => !hasRules ? Infinity : chk.congr ? 0.9 * MSY / n * Math.min(1, S / (K / 2)) : 1.6 * MSY / n;
  // 有效监测概率：开放进入 = 0；关闭“监测”原则 = 0；沟通让违规更容易被看到（+0.15）
  const pMonBase = hasRules && chk.monitor ? p.pMon : 0;   // 付钱的监测强度
  let pMon = pMonBase;
  if (hasRules && p.comm && pMonBase > 0) pMon = Math.min(1, pMon + 0.15);   // 沟通不花钱，却让违规更显眼
  // 误判率：本地使用者互相监测比外部执法更了解情况
  const falsePos = inst === "ostrom" ? 0.04 : 0.10;
  // 初始类型份额：集体选择（规则是自己定的）+ 沟通 → 更多人一开始就守规
  let f0 = hasRules ? (chk.choice ? 0.4 : 0.15) : 0;
  if (hasRules && p.comm) f0 = Math.min(0.8, f0 + 0.25);
  const c0 = hasRules ? 0.4 : 0;
  const agents = [];
  for (let i = 0; i < n; i++) {
    const u = rand();
    agents.push({ type: u < f0 ? "F" : u < f0 + c0 ? "C" : "M", k: 0, excl: 0, pay: 0, recent: 0 });
  }
  const events = [];
  let S = K, welfare = 0, sanctions = 0, monCost = 0;
  let nEff = n;                                // 开放边界时的实际使用者数（含闯入者）
  let revoked = 0;                             // 上级机构撤销规则的剩余期数
  const stock = [K], share = [], harvest = [];

  for (let t = 1; t <= PERIODS; t++) {
    // 边界：没有边界 → 只要资源还有利可图，就有人闯进来（Gordon 的租金耗散）
    if (!(hasRules && chk.bound) && 1 - c * K / (3 * Math.max(S, 1)) > 0.3 && nEff < 3 * n) { nEff++; if (nEff > agents.length) agents.push({ type: "M", k: 0, excl: 0, pay: 0, recent: 0 }); }
    // 组织权：没有“最低限度的组织权”，上级随时可能推翻本地规则
    if (hasRules && inst === "ostrom" && !chk.rights && revoked === 0 && rand() < 0.06) { revoked = 6; events.push(t); }
    const rulesOn = hasRules && revoked === 0;
    if (revoked > 0) revoked--;
    const q = rulesOn ? quotaAt(S) : Infinity;
    const pm = rulesOn ? pMon : 0;
    const pmCost = rulesOn ? pMonBase : 0;
    const active = agents.slice(0, nEff);
    const fShare = active.filter((a) => a.type !== "M").length / active.length;
    const unitProfit = Math.max(0, 1 - c * K / (3 * Math.max(S, 1)));
    // 近视者的理想采量：每期能捕到存量的 8%，再按当下的单位利润打折（存量越低越不划算：Gordon 的生物经济均衡）
    const hMyopic = Math.min(unitProfit * 0.08 * S, 0.6 * S / active.length);
    let H = 0;
    const acts = [];
    for (const a of active) {
      let h = 0, violate = false;
      if (a.excl > 0) { a.excl--; h = 0; }
      else if (a.type === "F") h = rulesOn ? Math.min(q, S / active.length) : hMyopic;
      else if (a.type === "M") {
        // 近视者只比较“今天多采的好处”和“今天被抓的期望损失”，完全不管未来
        const gain = Math.max(0, hMyopic - q);
        const pen = penalty(a.k + 1, p.sev, q, chk.grad);
        const penValue = pen.fine + pen.excl * q * unitProfit;
        if (rulesOn && pm * penValue >= gain) h = Math.min(q, S / active.length);
        else { h = hMyopic; violate = rulesOn && h > q * 1.05; }
      }
      else {
        // 有条件守规者：预期惩罚 + 对未来的重视 ≥ 违规的即期好处 → 守规
        const gain = Math.max(0, hMyopic - q);
        const pen = penalty(a.k + 1, p.sev, q, chk.grad);
        const penValue = pen.fine + pen.excl * q * unitProfit;
        // 未来的影子：δ/(1−δ) 期的配额收入 × 别人也守规的概率（别人不守，未来也没有资源可留）
        const future = (p.delta / (1 - p.delta)) * fShare * q * unitProfit * 0.3;
        if (rulesOn && pm * penValue + future >= gain) h = Math.min(q, S / active.length);
        else { h = hMyopic; violate = rulesOn && h > q * 1.05; }
      }
      if (!isFinite(h)) h = hMyopic;
      acts.push({ a, h, violate });
      H += h;
    }
    if (H > S) { const s = S / H; acts.forEach((x) => (x.h *= s)); H = S; }
    // 监测与惩罚
    if (rulesOn && pm > 0) {
      // 监测成本：嵌套 → 分层监督，随 n 线性；无嵌套 → 人人盯人人，随 n² 增长
      const mc = chk.nest || inst === "state" ? pmCost * active.length * 0.14 : pmCost * active.length * active.length * 0.02;
      const stateExtra = inst === "state" ? pmCost * active.length * 0.06 : 0;   // 外部执法者更贵
      monCost += mc + stateExtra; welfare -= mc + stateExtra;
      // 每次执行惩罚的成本：分级罚金便宜；一刀切的逐出引发对抗，贵得多
      const sancCost = chk.grad ? 0.3 : 1.5;
      for (const x of acts) {
        const a = x.a;
        if (x.violate && rand() < pm) {
          a.k++; sanctions++; monCost += sancCost; welfare -= sancCost;
          const pen = penalty(a.k, p.sev, q, chk.grad);
          if (pen.excl) { a.excl = pen.excl; if (!chk.grad && rand() < 0.5) a.type = "M"; }   // 被逐出者一无所有，反而成了偷猎者
          a.pay -= pen.fine; a.recent -= pen.fine;    // 罚金是转移支付，不减少总福利
        } else if (!x.violate && x.h > 0 && rand() < pm * falsePos) {
          // 误判：冲突解决机制能撤销；否则被冤枉的守规者失去对规则的信任
          if (chk.conflict && rand() < 0.8) { welfare -= 0.03 * q; }   // 申诉成功（八成）
          else {
            sanctions++; monCost += sancCost; welfare -= sancCost;
            const pen = penalty(a.k + 1, p.sev, q, chk.grad);
            a.pay -= pen.fine; a.recent -= pen.fine; if (pen.excl) a.excl = pen.excl;
            const flipProb = chk.grad ? 0.35 : 0.9;
            if (rand() < flipProb && a.type !== "M") a.type = "M";
          }
        }
      }
    }
    for (const x of acts) { x.a.pay += x.h * unitProfit; x.a.recent += x.h * unitProfit; }
    welfare += H * unitProfit;
    // 存量演化
    const growth = r * S * (1 - S / K);
    S = Math.max(0, Math.min(K, S + growth - H));
    stock.push(S); harvest.push(H); share.push(fShare);
    // 类型演化（模仿动态）：被制裁的违规者与被冷落的守规者互相比较收益
    if (rulesOn && t % 3 === 0) {
      const F = active.filter((a) => a.type !== "M"), M = active.filter((a) => a.type === "M");
      if (F.length && M.length) {
        const avgF = F.reduce((s, a) => s + a.recent, 0) / F.length, avgM = M.reduce((s, a) => s + a.recent, 0) / M.length;
        for (const a of active) {
          if (a.type === "M" && avgF > avgM && rand() < 0.35) { a.type = "C"; a.k = Math.max(0, a.k - 1); }
          else if (a.type !== "M" && avgM > avgF * 1.3 && rand() < 0.2) a.type = "M";
        }
      }
      for (const a of active) a.recent = 0;
    }
    if (S <= 0.001) { for (let u = t + 1; u <= PERIODS; u++) { stock.push(0); harvest.push(0); share.push(fShare); } break; }
  }
  return finish({ stock, harvest, share, welfare, sanctions, monCost, nEnd: nEff, events, MSY });

  function penalty(k, sev, q, graduated) {
    if (!graduated) return { fine: 4 * sev, excl: Math.max(1, Math.round(2 * sev) + 1) };   // 一刀切：首犯即最高罚金 + 逐出
    if (k === 1) return { fine: 1.5 * sev, excl: 0 };
    if (k === 2) return { fine: 4 * sev, excl: 0 };
    return { fine: 4 * sev, excl: Math.max(1, Math.round(2 * sev) + 1) };
  }
  function finish(o) {
    const collapse = o.stock.findIndex((s) => s < 0.1 * K);
    const tail = o.harvest.slice(-10);
    const sustained = tail.reduce((s, h) => s + h, 0) / tail.length;
    return { ...o, collapse: collapse > 0 ? collapse : null, sustained, finalStock: o.stock[o.stock.length - 1], finalShare: o.share[o.share.length - 1], MSY: r * K / 4 };
  }
}

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  const st = { n: 10, r: 0.5, c: 0.1, delta: 0.9, pMon: 0.5, sev: 1, comm: false, inst: "open", seed: 11 };
  const presets = {
    open:    { bound: false, congr: false, choice: false, monitor: false, grad: false, conflict: false, rights: false, nest: false },
    private: { bound: true, congr: true, choice: false, monitor: false, grad: false, conflict: true, rights: false, nest: false },
    state:   { bound: true, congr: true, choice: false, monitor: true, grad: false, conflict: true, rights: false, nest: false },
    ostrom:  { bound: true, congr: true, choice: true, monitor: true, grad: true, conflict: true, rights: true, nest: true },
  };
  let chk = { ...presets.open };

  const principles = [
    ["bound", T("① 清晰的边界（谁能用、资源到哪）", "① Clear boundaries (who may use, where it ends)"), T("关：外人只要有利可图就闯进来", "Off: outsiders enter whenever it pays")],
    ["congr", T("② 规则与当地条件匹配", "② Rules fit local conditions"), T("关：配额 1.6×可持续量", "Off: quota = 1.6× sustainable")],
    ["choice", T("③ 集体选择：受规则约束的人参与制定", "③ Collective choice: users help write the rules"), T("开：初始守规者更多", "On: more rule-followers at start")],
    ["monitor", T("④ 监测（由对使用者负责的人执行）", "④ Monitoring (by monitors accountable to users)"), T("关：监测概率 = 0", "Off: detection probability = 0")],
    ["grad", T("⑤ 分级惩罚：初犯轻、累犯重", "⑤ Graduated sanctions: light first, heavier later"), T("关：初犯即逐出，误判杀伤力大", "Off: first offense = exclusion; errors bite hard")],
    ["conflict", T("⑥ 低成本的冲突解决机制", "⑥ Cheap conflict-resolution"), T("关：被冤枉者失去对规则的信任", "Off: the wrongly punished stop trusting the rules")],
    ["rights", T("⑦ 最低限度的组织权（上级不随意推翻）", "⑦ Minimal right to organize (no arbitrary override)"), T("关：本地规则随时可能被撤销", "Off: local rules may be revoked at any time")],
    ["nest", T("⑧ 嵌套治理（大系统分层）", "⑧ Nested enterprises (layers for large systems)"), T("关：人人盯人人，监测成本 ∝ n²", "Off: everyone watches everyone; cost ∝ n²")],
  ];

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🌾 公地模拟器：同一片草场，四种制度，谁能撑过 50 期？", "🌾 The commons simulator: one pasture, four institutions — which survives 50 periods?")}</div>

      <div class="demo-block">
        <label class="demo-label">${T("制度", "Institution")}</label>
        <div class="demo-seg" id="cs-inst">
          <button class="on" data-i="open">${T("开放进入", "Open access")}</button>
          <button data-i="private">${T("私有化", "Privatized")}</button>
          <button data-i="state">${T("国家管制", "State regulation")}</button>
          <button data-i="ostrom">${T("奥斯特罗姆式自治", "Ostrom self-governance")}</button>
        </div>
        <div class="demo-out" id="cs-instnote"></div>
      </div>

      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("使用者人数 n =", "Number of users n =")} <b id="cs-n-v">${st.n}</b></label>
          <input class="demo-slider" type="range" min="2" max="20" step="1" value="${st.n}" id="cs-n" />
          <label class="demo-label" style="margin-top:8px">${T("资源再生率 r（最大可持续产出 = 25r）=", "Regeneration rate r (max sustainable yield = 25r) =")} <b id="cs-r-v">${st.r.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0.1" max="1" step="0.05" value="${st.r}" id="cs-r" />
          <label class="demo-label" style="margin-top:8px">${T("采集成本 c（存量越低越贵）=", "Harvest cost c (rises as stock falls) =")} <b id="cs-c-v">${st.c.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0" max="0.6" step="0.05" value="${st.c}" id="cs-c" />
          <label class="demo-label" style="margin-top:8px">${T("贴现因子 δ（使用者多在乎明天）=", "Discount factor δ (how much users value tomorrow) =")} <b id="cs-d-v">${st.delta.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0.5" max="0.99" step="0.01" value="${st.delta}" id="cs-d" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("监测概率 p（违规被发现的概率）=", "Monitoring probability p (chance a violation is caught) =")} <b id="cs-p-v">${st.pMon.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${st.pMon}" id="cs-p" />
          <label class="demo-label" style="margin-top:8px">${T("惩罚力度 s（分级：初犯罚 1.5s、再犯 4s、三犯逐出）=", "Sanction severity s (graduated: 1st fine 1.5s, 2nd 4s, 3rd exclusion) =")} <b id="cs-s-v">${st.sev.toFixed(1)}</b></label>
          <input class="demo-slider" type="range" min="0" max="3" step="0.1" value="${st.sev}" id="cs-s" />
          <div class="demo-row" style="margin-top:10px">
            <span class="demo-label" style="margin:0">${T("沟通（面对面讨论、公开承诺）", "Communication (face-to-face talk, public pledges)")}</span>
            <div class="demo-seg" id="cs-comm"><button class="on" data-v="0">${T("关", "Off")}</button><button data-v="1">${T("开", "On")}</button></div>
          </div>
          <div class="demo-row" style="margin-top:10px">
            <button class="demo-btn" id="cs-reseed">${T("换一组随机数重跑", "Re-run with new random draws")}</button>
          </div>
        </div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("奥斯特罗姆检查单：八条设计原则（点击切换；每条对应模型里的一个参数）", "Ostrom checklist: the eight design principles (click to toggle; each maps to a model parameter)")}</label>
        <div class="demo-btns" id="cs-chk"></div>
        <div class="demo-out" id="cs-chkout"></div>
      </div>

      <div class="stat-row">
        <div class="stat"><div class="k">${T("可持续产出（后 10 期均值）", "Sustained yield (mean of last 10)")}</div><div class="v acc" id="cs-yield">–</div></div>
        <div class="stat"><div class="k">${T("崩溃期（存量 < 10）", "Collapse period (stock < 10)")}</div><div class="v" id="cs-collapse">–</div></div>
        <div class="stat"><div class="k">${T("50 期总福利", "Total welfare, 50 periods")}</div><div class="v" id="cs-welfare">–</div></div>
        <div class="stat"><div class="k">${T("第 50 期存量", "Stock at period 50")}</div><div class="v" id="cs-stock">–</div></div>
        <div class="stat"><div class="k">${T("惩罚次数", "Sanctions applied")}</div><div class="v" id="cs-sanc">–</div></div>
        <div class="stat"><div class="k">${T("守规者份额（期末）", "Rule-follower share (end)")}</div><div class="v" id="cs-share">–</div></div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("资源存量与守规者份额（50 期）", "Resource stock and rule-follower share (50 periods)")}</label>
        <div id="cs-chart"></div>
        <div class="demo-log" id="cs-log"></div>
      </div>

      <p class="demo-tip">${T(
        "先用<strong>开放进入、n = 10</strong>跑一遍：看存量怎么被外来者和近视者一路吃到崩溃、产出趋近于零（Gordon 的租金耗散）。切到<strong>奥斯特罗姆式自治</strong>：监测 + <em>分级</em>惩罚 + 沟通让崩溃消失，守规者份额还会越来越高。然后把 n 拉到 20、规则不变：监测成本开始吞掉收益——再关掉“嵌套治理”看成本怎么随 n² 爆炸。最后同时关掉“分级惩罚”与“冲突解决”：一刀切的重罚配上 4% 的误判率，每次惩罚都变贵，被冤枉的守规者被逼成破坏者，福利掉一到两成。规模是奥斯特罗姆没解决的问题。",
        "Run <strong>open access with n = 10</strong> first: watch entrants and myopic users eat the stock down to collapse and output toward zero (Gordon's rent dissipation). Switch to <strong>Ostrom self-governance</strong>: monitoring + <em>graduated</em> sanctions + communication make the crash vanish, and the share of rule-followers climbs. Now raise n to 20 with the same rules: monitoring costs start eating the gains — then turn off “nested enterprises” and watch cost blow up with n². Finally switch off “graduated sanctions” and “conflict resolution” together: maximal first-offense punishment plus a 4% error rate makes every sanction expensive, turns wrongly accused followers into defectors, and cuts welfare by 10–20%. Scale is the problem Ostrom did not solve."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);
  const fmt = (x, d = 1) => (x == null || !isFinite(x) ? "–" : Number.isInteger(x) ? String(x) : x.toFixed(d));

  const instNotes = {
    open: T("没有边界、没有规则、没有监测：所有人都是近视最大化者，而且只要还有利可图就有新人闯入。Hardin 1968 与 Gordon 1954 的世界。", "No boundary, no rule, no monitoring: everyone is a myopic maximizer, and newcomers enter as long as it pays. The world of Hardin 1968 and Gordon 1954."),
    private: T("把草场切成 n 块、各自拥有：每个业主把自己那块的存量留在一半、每期只采增长量。代价是每期的围栏与产权执行成本（0.12·n）——地越碎越贵；而且它假设资源是可分的（鱼会游走，鱼场就分不开）。", "Cut the pasture into n private plots: each owner keeps her own stock at half and harvests only the growth. The price is a fencing/enforcement cost each period (0.12·n) — more plots, more fences — and it assumes the resource is divisible (fish swim; a fishery cannot be fenced)."),
    state: T("外部机构定配额、派人监测、一刀切处罚。使用者没有参与制定规则（初始守规者少），外部执法者更贵、误判率更高（10%），但有法院可申诉。", "An outside authority sets the quota, sends inspectors and punishes flat. Users did not write the rules (fewer followers at the start); outside enforcers cost more and err more (10%), but there is a court to appeal to."),
    ostrom: T("使用者自己定规则、互相监测、分级处罚、面对面沟通、有争议自己解决、上级承认其自治权、大系统分层嵌套。八条原则全开——你可以逐条关掉看哪条最要命。", "Users write their own rules, monitor each other, punish in graduated steps, talk face to face, settle disputes themselves, are recognized by higher authorities, and nest layers for large systems. All eight on — switch them off one by one to see which one matters most."),
  };

  function paintChk() {
    const disabled = st.inst === "open" || st.inst === "private";
    $("cs-chk").innerHTML = principles.map(([key, label, hint]) => `<button class="demo-btn ${chk[key] ? "active" : ""}" data-k="${key}" title="${hint}" ${disabled ? "disabled" : ""}>${chk[key] ? "✓ " : "○ "}${label}</button>`).join("");
    root.querySelectorAll("#cs-chk [data-k]").forEach((b) => b.addEventListener("click", () => { chk[b.dataset.k] = !chk[b.dataset.k]; run(); }));
    const count = principles.filter(([k]) => chk[k]).length;
    const missing = principles.filter(([k]) => !chk[k]).map(([, l]) => l.slice(0, 2)).join(" ");
    $("cs-chkout").innerHTML = disabled
      ? T("开放进入与私有化不使用这份检查单：前者什么都没有，后者用“各管各的”绕开了共同治理。", "Open access and privatization do not use this checklist: the first has nothing, the second sidesteps shared governance by giving everyone their own plot.")
      : `${T("满足", "Satisfied")} <b>${count}/8</b>${count < 8 ? T("，缺：", "; missing: ") + missing : T("——奥斯特罗姆的全部条件。", " — all of Ostrom's conditions.")}`;
  }

  function run() {
    paintChk();
    $("cs-instnote").textContent = instNotes[st.inst];
    const res = simulate({ ...st, chk });
    const stock = res.stock, share = res.share;
    const at = (arr, x) => { const i = Math.floor(x), f = x - i; const a = arr[Math.min(i, arr.length - 1)], b = arr[Math.min(i + 1, arr.length - 1)]; return a + (b - a) * f; };
    const fns = [{ f: (x) => at(stock, x), cls: "line" }];
    if (st.inst === "state" || st.inst === "ostrom") fns.push({ f: (x) => at(share, Math.max(0, x - 1)) * 100, cls: "line2" });
    fns.push({ f: () => 50, cls: "line4" });
    const chart = lineChart({ fns, lo: 0, hi: PERIODS, samples: PERIODS * 2, xlabel: T("期", "period"), forceZero: true, markerX: res.collapse, markerLabel: res.collapse ? T("崩溃", "collapse") : "", uid: "cs" });
    const legend = [["var(--orange)", T("资源存量 S（K = 100）", "Resource stock S (K = 100)")], ["var(--green)", T("最大可持续产出所在存量 K/2", "Stock at max sustainable yield, K/2")]];
    if (fns.length === 3) legend.splice(1, 0, ["var(--blue)", T("守规者 + 有条件守规者份额 × 100", "Rule-followers + conditional followers × 100")]);
    $("cs-chart").innerHTML = chartBlock(chart, legend);

    const set = (id, v, cls) => { const el = $(id); el.textContent = v; el.className = "v" + (cls ? " " + cls : ""); };
    set("cs-yield", fmt(res.sustained) + " / " + fmt(res.MSY), res.sustained > 0.7 * res.MSY ? "pos" : res.sustained < 0.3 * res.MSY ? "neg" : "acc");
    set("cs-collapse", res.collapse ? T("第 ", "t = ") + res.collapse + T(" 期", "") : T("未崩溃", "none"), res.collapse ? "neg" : "pos");
    set("cs-welfare", fmt(res.welfare, 0), res.welfare > 0.6 * res.MSY * PERIODS ? "pos" : res.welfare < 0.25 * res.MSY * PERIODS ? "neg" : "");
    set("cs-stock", fmt(res.finalStock), res.finalStock > 35 ? "pos" : res.finalStock < 10 ? "neg" : "");
    set("cs-sanc", String(res.sanctions), "");
    set("cs-share", (st.inst === "state" || st.inst === "ostrom") ? Math.round(res.finalShare * 100) + "%" : "–", res.finalShare > 0.6 ? "pos" : "");

    const lines = [];
    const ratio = res.MSY > 0 ? res.sustained / res.MSY : 0;
    if (res.collapse) lines.push(`<div class="bad">${T("资源在第 " + res.collapse + " 期跌破 10：每个人都在做对自己最好的事，合起来把草场吃光了。", "The stock fell below 10 in period " + res.collapse + ": everyone did what was best for themselves, and together they ate the pasture bare.")}</div>`);
    else if (ratio > 0.75) lines.push(`<div class="ok">${T("产出稳定在最大可持续量的 " + Math.round(ratio * 100) + "%：这就是奥斯特罗姆案例里“几百年不崩”的样子。", "Output holds at " + Math.round(ratio * 100) + "% of the maximum sustainable yield — what Ostrom's centuries-old cases look like.")}</div>`);
    else lines.push(`<div class="warn">${T("没有崩溃，但产出只有最大可持续量的 " + Math.round(ratio * 100) + "%：资源在低存量上苟活（Gordon 的生物经济均衡），或规则本身设错了。", "No collapse, but output is only " + Math.round(ratio * 100) + "% of the maximum sustainable yield: the resource limps along at low stock (Gordon's bionomic equilibrium), or the rule itself is wrong.")}</div>`);
    if (res.nEnd > st.n) lines.push(`<div class="warn">${T("边界缺失：使用者从 " + st.n + " 涨到了 " + res.nEnd + "——只要还有利可图就有人进来，直到租金耗散为零。", "No boundary: users grew from " + st.n + " to " + res.nEnd + " — entry continues while it pays, until the rent is dissipated.")}</div>`);
    if (res.monCost > 0) lines.push(`<div>${T("监测/执法成本合计 ", "Total monitoring/enforcement cost ")}<b>${fmt(res.monCost, 0)}</b>${T("，占毛产出约 ", ", roughly ")}${Math.round(100 * res.monCost / Math.max(1, res.welfare + res.monCost))}%${T("。", " of gross output.")}${!chk.nest && st.inst === "ostrom" ? T(" 没有嵌套时它随 n² 增长——把 n 从 10 拉到 20，成本翻 4 倍。", " Without nesting it grows with n² — doubling n from 10 to 20 quadruples it.") : ""}</div>`);
    if (res.events && res.events.length) lines.push(`<div class="bad">${T("上级机构在第 " + res.events.join("、") + " 期撤销了本地规则（缺少组织权）。", "A higher authority revoked the local rules in period(s) " + res.events.join(", ") + " (no right to organize).")}</div>`);
    if ((st.inst === "state" || st.inst === "ostrom") && !chk.grad && res.sanctions > 0) lines.push(`<div class="warn">${T("一刀切的重罚：误判一次就把一个守规者逐出、逼成破坏者——惩罚越重，规则越脆。", "Flat maximal punishment: a single error expels a rule-follower and turns him into a defector — the harsher the sanction, the more brittle the rule.")}</div>`);
    if (st.inst === "private") lines.push(`<div>${T("私有化在可分割、可围栏的资源上很有效；围栏成本 0.12·n·50 = " + fmt(0.12 * st.n * PERIODS, 0) + " 已从福利中扣除。", "Privatization works well for divisible, fenceable resources; the fencing cost 0.12·n·50 = " + fmt(0.12 * st.n * PERIODS, 0) + " has been deducted from welfare.")}</div>`);
    $("cs-log").innerHTML = lines.join("");
  }

  // ---- 事件 ----
  root.querySelectorAll("#cs-inst button").forEach((b) => b.addEventListener("click", () => {
    st.inst = b.dataset.i; chk = { ...presets[st.inst] };
    root.querySelectorAll("#cs-inst button").forEach((x) => x.classList.toggle("on", x === b));
    run();
  }));
  root.querySelectorAll("#cs-comm button").forEach((b) => b.addEventListener("click", () => {
    st.comm = b.dataset.v === "1";
    root.querySelectorAll("#cs-comm button").forEach((x) => x.classList.toggle("on", x === b));
    run();
  }));
  const bind = (id, key, out, d) => $(id).addEventListener("input", (e) => { st[key] = +e.target.value; $(out).textContent = d == null ? String(st[key]) : st[key].toFixed(d); run(); });
  bind("cs-n", "n", "cs-n-v"); bind("cs-r", "r", "cs-r-v", 2); bind("cs-c", "c", "cs-c-v", 2); bind("cs-d", "delta", "cs-d-v", 2); bind("cs-p", "pMon", "cs-p-v", 2); bind("cs-s", "sev", "cs-s-v", 1);
  $("cs-reseed").addEventListener("click", () => { st.seed = (st.seed * 7 + 3) % 1000 + 1; run(); });
  run();
}
