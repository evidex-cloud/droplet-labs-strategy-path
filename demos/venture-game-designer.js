// 交互演示：创业博弈设计器——选一个创业原型，对六段关系各回答四个是/否问题，
// 工具按规则把每段关系归类成一种博弈（囚徒困境/协调/胆小鬼/讨价还价/信号/委托代理/公共品），
// 给出杠杆、行为校正与稳健性检查，输出设计表与风险分；"假如"面板翻转一个答案，看博弈类型与杠杆怎么变。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 数据 ----------
  const REL = [
    { id: "customers", name: T("顾客", "Customers") },
    { id: "suppliers", name: T("供应商 / 创作者", "Suppliers / creators") },
    { id: "employees", name: T("员工", "Employees") },
    { id: "investors", name: T("投资人", "Investors") },
    { id: "rivals", name: T("对手", "Rivals") },
    { id: "complementors", name: T("互补者", "Complementors") },
  ];
  const Q = [
    { id: "repeated", name: T("重复互动？", "Repeated interaction?"), hint: T("双方以后还会再打交道", "you will deal with each other again") },
    { id: "privateInfo", name: T("私人信息？", "Private information?"), hint: T("一方知道另一方不知道的关键事实", "one side knows something decisive the other does not") },
    { id: "conflict", name: T("利益冲突？", "Conflicting interests?"), hint: T("一方得利往往是另一方的损失", "one side's gain tends to be the other's loss") },
    { id: "small", name: T("人数少？", "Small numbers?"), hint: T("对面只有几个具体的人/公司，而不是一大群", "a handful of identifiable counterparts, not a crowd") },
  ];
  // 原型默认答案 [repeated, privateInfo, conflict, small]
  const ARCH = {
    marketplace: { name: T("双边市场", "Marketplace"), a: { customers: [1, 0, 1, 0], suppliers: [1, 1, 1, 0], employees: [1, 1, 1, 1], investors: [1, 1, 1, 1], rivals: [1, 0, 1, 1], complementors: [1, 0, 0, 1] } },
    saas: { name: T("SaaS", "SaaS"), a: { customers: [1, 1, 0, 0], suppliers: [1, 0, 1, 1], employees: [1, 1, 1, 1], investors: [1, 1, 1, 1], rivals: [1, 0, 1, 1], complementors: [1, 0, 0, 1] } },
    hardware: { name: T("硬件", "Hardware"), a: { customers: [0, 1, 0, 0], suppliers: [1, 1, 1, 1], employees: [1, 1, 1, 1], investors: [1, 1, 1, 1], rivals: [1, 0, 1, 1], complementors: [1, 0, 0, 1] } },
    consumer: { name: T("消费级 App", "Consumer app"), a: { customers: [1, 0, 0, 0], suppliers: [1, 0, 1, 1], employees: [1, 1, 1, 1], investors: [1, 1, 1, 1], rivals: [1, 0, 1, 0], complementors: [1, 0, 0, 0] } },
    crypto: { name: T("加密协议", "Crypto protocol"), a: { customers: [1, 0, 0, 0], suppliers: [1, 0, 1, 0], employees: [1, 1, 1, 1], investors: [1, 1, 1, 0], rivals: [1, 0, 1, 0], complementors: [1, 0, 0, 0] } },
    ai: { name: T("AI 智能体平台", "AI agent platform"), a: { customers: [1, 1, 0, 0], suppliers: [1, 1, 1, 1], employees: [1, 1, 1, 1], investors: [1, 1, 1, 1], rivals: [0, 1, 1, 1], complementors: [1, 0, 0, 1] } },
  };
  const GT = {
    pd: { name: T("囚徒困境", "Prisoner's dilemma"), stage: T("阶段 2.1 / 3.1", "Stage 2.1 / 3.1"), base: 70, eq: T("双方都背叛（绕开、压价、划水）——除非未来的影子够重", "Both defect (leak, undercut, coast) — unless the shadow of the future is heavy") },
    coordination: { name: T("协调博弈", "Coordination"), stage: T("阶段 2.2 / 2.4", "Stage 2.2 / 2.4"), base: 40, eq: T("两个均衡：“大家都来”与“谁都不来”；默认落在后者", "Two equilibria — everyone comes / nobody comes — and the default is the latter") },
    chicken: { name: T("胆小鬼博弈", "Chicken"), stage: T("阶段 2.3", "Stage 2.3"), base: 65, eq: T("一方退让、一方直冲；谁先可信地承诺谁赢", "One yields, one goes straight; whoever commits credibly first wins") },
    bargaining: { name: T("讨价还价", "Bargaining"), stage: T("阶段 2.5", "Stage 2.5"), base: 45, eq: T("按耐心与外部选择分蛋糕；没有外部选择的一方拿得少", "The pie splits by patience and outside options; the side with none gets little") },
    signaling: { name: T("信号 / 甄别", "Signaling / screening"), stage: T("阶段 4.2 / 4.3", "Stage 4.2 / 4.3"), base: 50, eq: T("没有昂贵信号就混同：好坏一个价，好的退出（柠檬市场）", "Without costly signals, pooling: good and bad at one price, and the good exit (lemons)") },
    agency: { name: T("委托代理", "Principal–agent"), stage: T("阶段 4.5 / 10.1", "Stage 4.5 / 10.1"), base: 55, eq: T("看不见的努力被少付，代理人按可见指标最优化（刷指标）", "Unobserved effort is underpaid; the agent optimizes the visible metric (gaming)") },
    publicgood: { name: T("公共品 / 搭便车", "Public good / free riding"), stage: T("阶段 12.1 / 12.2", "Stage 12.1 / 12.2"), base: 60, eq: T("人人等别人出力：贡献不足，n 越大越糟", "Everyone waits for others to contribute; under-provision, worse as n grows") },
  };
  // 杠杆表：rep = 需要重复互动才成立
  const LEV = {
    pd: [
      { t: T("加重未来的影子：会员等级、阶梯佣金、长期合同", "Heavier shadow of the future: tiers, stepped fees, long contracts"), s: "3.1", rep: true },
      { t: T("承诺装置：托管、违约金、公开承诺", "Commitment devices: escrow, penalties, public pledges"), s: "2.3" },
      { t: T("改写收益：把背叛的收益减掉（罚则）、合作的加上（奖励）", "Rewrite payoffs: tax defection, reward cooperation"), s: "5.1" },
      { t: T("声誉与评分：让背叛被看见", "Reputation and ratings: make defection visible"), s: "17.1", rep: true },
      { t: T("缩小人数 / 划定边界（奥斯特罗姆）", "Shrink the group / draw boundaries (Ostrom)"), s: "12.2" },
    ],
    coordination: [
      { t: T("聚焦点：一个显眼的默认与标准", "A focal point: one salient default and standard"), s: "2.2" },
      { t: T("先补贴更能带来另一边的那一边", "Subsidize the side that brings the other side"), s: "11.4" },
      { t: T("保底与担保：把“谁都不来”的均衡砸掉", "Guarantees and floors: break the nobody-comes equilibrium"), s: "2.4" },
      { t: T("默认选项与选择架构", "Defaults and choice architecture"), s: "9.4" },
    ],
    chicken: [
      { t: T("可信承诺：沉没投资、产能、公开路线图", "Credible commitment: sunk investment, capacity, public roadmap"), s: "11.2" },
      { t: T("把方向盘扔出窗外：绑住自己的手", "Throw the steering wheel out: tie your own hands"), s: "2.3" },
      { t: T("强硬声誉：小市场上也不让", "A reputation for toughness: fight even in small markets"), s: "3.3", rep: true },
    ],
    bargaining: [
      { t: T("扩大外部选择：多供应商、多渠道", "Expand outside options: multiple suppliers and channels"), s: "2.5" },
      { t: T("耐心与期限：谁更急谁让得多", "Patience and deadlines: the hurried side concedes more"), s: "2.5" },
      { t: T("产权 / 纵向整合以消除套牢", "Ownership / vertical integration to remove hold-up"), s: "10.3" },
    ],
    signaling: [
      { t: T("昂贵且可验证的证明：作品集、审核、认证", "Costly, verifiable proof: portfolios, vetting, certification"), s: "4.2" },
      { t: T("甄别菜单：让对方自我选择", "Screening menus: let them self-select"), s: "4.3" },
      { t: T("评分与声誉系统", "Ratings and reputation systems"), s: "17.1", rep: true },
      { t: T("担保 / 退款：由知情方承担风险", "Warranties / refunds: the informed side bears the risk"), s: "4.2" },
    ],
    agency: [
      { t: T("把奖金挂在信息量最大的可观察信号上", "Tie pay to the most informative observable signal"), s: "10.1" },
      { t: T("分期归属与期权：把未来绑到今天", "Vesting and options: bind the future to today"), s: "10.5", rep: true },
      { t: T("锦标赛 / 相对绩效", "Tournaments / relative performance"), s: "10.2" },
      { t: T("监督与审计（有成本，别过度）", "Monitoring and audits (costly — do not overdo)"), s: "4.5" },
    ],
    publicgood: [
      { t: T("排他 / 会员制：把公共品变成俱乐部品", "Exclusion / membership: turn the public good into a club good"), s: "12.1" },
      { t: T("配比资助 / 二次方资助", "Matching grants / quadratic funding"), s: "18.2" },
      { t: T("奥斯特罗姆规则：边界、监督、分级惩罚", "Ostrom's rules: boundaries, monitoring, graduated sanctions"), s: "12.2", rep: true },
    ],
  };
  const BEH = [
    { id: "depth", name: T("深度", "Depth"), q: T("规则能一眼看懂吗？（杠杆超过 3 条就该合并）", "Can the rules be grasped at a glance? (more than 3 levers — merge)") },
    { id: "exp", name: T("经验", "Experience"), q: T("对方第一次玩吗？新手不会主动选对，用默认", "Are they first-timers? Novices do not pick right unprompted — use defaults") },
    { id: "fair", name: T("公平", "Fairness"), q: T("规则会被当成剥削吗？公开理由让它可辩护", "Will the rule read as exploitation? Publish the reason") },
    { id: "present", name: T("现时偏差", "Present bias"), q: T("“以后再弄”会不会变成永远不弄？把奖励挪到现在", "Will 'later' become never? Move the reward to now") },
    { id: "obvious", name: T("显然", "Obviousness"), q: T("最重要的行为是显然占优的吗？别依赖对方推演", "Is the key action obviously dominant? Do not rely on their reasoning") },
  ];

  // ---------- 状态 ----------
  let arch = "marketplace";
  let ans = clone(ARCH[arch].a);
  let step = 1;
  let wiRel = "customers", wiQ = "repeated";
  function clone(a) { const o = {}; for (const k in a) o[k] = [...a[k]]; return o; }

  // ---------- 分类器 ----------
  function classify(relId, a) {
    const [rep, info, con, small] = a.map(Boolean);
    let type, why;
    if (!con && !info) {
      type = small ? "coordination" : "publicgood";
      why = small ? T("利益一致、信息透明、人数少：问题不是要不要合作，而是落到哪个均衡", "Aligned interests, transparent, few players: the question is not whether to cooperate but which equilibrium you land on")
                  : T("利益一致但人数多：每个人都等别人先出力", "Aligned interests but many players: each waits for the others to contribute");
    } else if (!con && info) {
      type = "coordination";
      why = T("利益一致但一方看不清：这是一个需要保证与信号的协调（猎鹿）问题", "Aligned interests but one side cannot see: an assurance problem that needs guarantees and signals (stag hunt)");
    } else if (info && con) {
      if (relId === "employees" || relId === "suppliers") {
        type = "agency";
        why = T("对方的努力/质量你看不见，而利益又冲突：典型的委托代理", "You cannot observe their effort or quality, and interests conflict: textbook principal–agent");
      } else {
        type = "signaling";
        why = T("一方知道、另一方不知道，且利益冲突：没有昂贵信号就会混同", "One side knows, the other does not, and interests conflict: without costly signals the market pools");
      }
    } else { // conflict, no private info
      if (rep) {
        type = "pd";
        why = T("利益冲突、信息透明、会再见：每期都有背叛的诱惑，但未来可以惩罚", "Conflict, transparency, and you will meet again: defection tempts every period, but the future can punish");
      } else {
        type = small ? "chicken" : "bargaining";
        why = small ? T("一次性、利益冲突、几个具体对手：谁先可信地不让路谁赢", "One-shot, conflict, a few identifiable rivals: whoever credibly refuses to yield first wins")
                    : T("一次性、利益冲突、人数多：按外部选择与耐心分蛋糕", "One-shot, conflict, many players: the pie splits by outside options and patience");
      }
    }
    return { type, why };
  }
  function levers(type, a) { const rep = !!a[0]; return LEV[type].filter((l) => !l.rep || rep); }
  function behFlags(relId, type, a, nLev) {
    const [rep, info, con] = a.map(Boolean);
    return {
      depth: nLev > 3,
      exp: !rep || relId === "customers",
      fair: con,
      present: relId === "customers" || relId === "employees" || relId === "suppliers",
      obvious: info || type === "agency",
    };
  }
  function robust(relId, type, a) {
    const [rep, info, con, small] = a.map(Boolean);
    return {
      dist: info,
      collusion: small && con && (relId === "rivals" || relId === "suppliers"),
      sybil: !small && (arch === "crypto" || arch === "marketplace" || arch === "ai" || arch === "consumer"),
      learning: rep,
    };
  }
  function risk(relId, type, a, nLev, rb) {
    const [rep, info, , small] = a.map(Boolean);
    let r = GT[type].base;
    if (!rep) r += 15;
    if (info) r += 8;
    if (!small) r += 5;
    r -= nLev * 4;
    r += (rb.collusion ? 5 : 0) + (rb.sybil ? 5 : 0);
    return Math.max(5, Math.min(95, r));
  }
  function analyze(a) {
    return REL.map((r) => {
      const c = classify(r.id, a[r.id]);
      const lv = levers(c.type, a[r.id]);
      const rb = robust(r.id, c.type, a[r.id]);
      const bf = behFlags(r.id, c.type, a[r.id], lv.length);
      return { rel: r, type: c.type, why: c.why, levers: lv, beh: bf, rb, risk: risk(r.id, c.type, a[r.id], lv.length, rb) };
    });
  }

  // ---------- 骨架 ----------
  const S = T("阶段", "Stage");
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧭 创业博弈设计器：六段关系，各是哪种博弈？", "🧭 The venture game designer: which game is each of your six relationships?")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("1. 选创业原型（预填答案，可逐个改）", "1. Pick a venture archetype (answers are pre-filled; change any of them)")}</label>
        <div class="demo-btns" id="vgd-arch">${Object.entries(ARCH).map(([k, v]) => `<button class="demo-btn ${k === arch ? "active" : ""}" data-arch="${k}">${v.name}</button>`).join("")}</div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("2. 每段关系回答四个问题（点亮 = 是）", "2. Answer four questions per relationship (lit = yes)")}</label>
        <div id="vgd-q"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("设计循环：逐步查看", "The design loop: step through")}</label>
        <div class="demo-seg" id="vgd-steps">${[1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<button class="${i === step ? "on" : ""}" data-step="${i}">${i}</button>`).join("")}</div>
        <div id="vgd-step" style="margin-top:12px"></div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("设计表", "Design sheet")}</label>
          <div id="vgd-sheet"></div>
          <div id="vgd-bars"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("叙事", "Narrative")}</label>
          <div class="demo-log" id="vgd-log"></div>
        </div>
      </div>
      <div class="stat-row" id="vgd-stats"></div>
      <div class="demo-block">
        <label class="demo-label">${T("假如……：翻转一个答案，不改动上面的设定", "What if…: flip one answer without touching the setup above")}</label>
        <div class="demo-row" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
          <div class="demo-seg" id="vgd-wi-rel">${REL.map((r) => `<button class="${r.id === wiRel ? "on" : ""}" data-rel="${r.id}">${r.name}</button>`).join("")}</div>
          <div class="demo-seg" id="vgd-wi-q">${Q.map((q) => `<button class="${q.id === wiQ ? "on" : ""}" data-q="${q.id}">${q.name}</button>`).join("")}</div>
        </div>
        <div id="vgd-wi" style="margin-top:10px"></div>
      </div>
      <p class="demo-tip">${T(
        "对自己的项目<strong>诚实作答</strong>。归为囚徒困境的关系，需要承诺或重复；协调型需要聚焦点与补贴；信号型需要昂贵的证明。然后在“假如”里把顾客关系的“重复互动”翻成否——数一数有多少条杠杆消失了：一次性生意能用的工具，比你想的少得多。",
        "<strong>Answer honestly</strong> for your own venture. Relationships that come out as prisoner's dilemmas need commitment or repetition; coordination ones need focal points and subsidies; signaling ones need costly proof. Then, in the what-if panel, flip your customer relationship from repeated to one-shot and count how many levers vanish — a one-shot business has far fewer tools than you think."
      )}</p>
    </div>`;

  const $ = (sel) => root.querySelector(sel);
  const pct = (x) => x + "%";
  const stageLink = (s) => `${S} ${s}`;

  // ---------- 渲染 ----------
  function paintQ() {
    $("#vgd-q").innerHTML = `<table class="pm"><tr><th></th>${Q.map((q) => `<th title="${q.hint}">${q.name}</th>`).join("")}<th>${T("博弈类型", "Game type")}</th></tr>${REL.map((r) => {
      const c = classify(r.id, ans[r.id]);
      return `<tr><th>${r.name}</th>${Q.map((q, i) => `<td><button class="demo-btn ${ans[r.id][i] ? "active" : ""}" data-rel="${r.id}" data-i="${i}" style="padding:3px 10px">${ans[r.id][i] ? T("是", "yes") : T("否", "no")}</button></td>`).join("")}<td><b>${GT[c.type].name}</b></td></tr>`;
    }).join("")}</table>`;
    root.querySelectorAll("#vgd-q button[data-rel]").forEach((b) => b.addEventListener("click", () => {
      ans[b.dataset.rel][+b.dataset.i] = ans[b.dataset.rel][+b.dataset.i] ? 0 : 1;
      root.querySelectorAll("#vgd-arch button").forEach((x) => x.classList.remove("active"));
      paint();
    }));
  }

  function paintStep(A) {
    const box = $("#vgd-step");
    const li = (arr) => `<ul style="margin:6px 0 0 18px;padding:0">${arr.map((x) => `<li>${x}</li>`).join("")}</ul>`;
    const titles = [
      T("① 列出玩家与收益", "① Players and payoffs"), T("② 给每段关系定型", "② Type each relationship"), T("③ 找均衡", "③ Find the equilibrium"),
      T("④ 设计杠杆", "④ Design levers"), T("⑤ 行为校正", "⑤ Behavioral check"), T("⑥ 稳健性", "⑥ Robustness"), T("⑦ 实验", "⑦ Test"), T("⑧ 迭代", "⑧ Iterate"),
    ];
    let body = "";
    if (step === 1) {
      body = `<div>${T("原型", "Archetype")}${T("：", ": ")}<b>${ARCH[arch] ? ARCH[arch].name : T("自定义", "custom")}</b>${T("。六类玩家已列出；别忘了两类常被漏掉的玩家：", ". Six player groups are listed; two are usually forgotten:")}</div>${li([
        T("互补者（工具、支付、物流）——他们不是对手，是你博弈的一部分（阶段 11.5 价值网）", "Complementors (tools, payments, logistics) — not rivals but part of your game (Stage 11.5 value net)"),
        T("用户的未来自己——今天注册的人三个月后还在吗？（阶段 8.5 现时偏差）", "Users' future selves — will today's sign-up still be here in three months? (Stage 8.5 present bias)"),
      ])}`;
    } else if (step === 2) {
      body = li(A.map((x) => `<b>${x.rel.name}</b> → <b>${GT[x.type].name}</b>${T("（", " (")}${GT[x.type].stage}${T("）：", "): ")}${x.why}`));
    } else if (step === 3) {
      body = li(A.map((x) => `<b>${x.rel.name}</b>${T("：", ": ")}${GT[x.type].eq}${T("。这是你想要的均衡吗？", ". Is that the equilibrium you want?")}`));
    } else if (step === 4) {
      body = li(A.map((x) => `<b>${x.rel.name}</b>${T("（", " (")}${GT[x.type].name}${T("）：", "): ")}${x.levers.map((l) => `${l.t}${T("（", " (")}${stageLink(l.s)}${T("）", ")")}`).join(T("；", "; "))}`));
    } else if (step === 5) {
      body = `<table class="pm"><tr><th></th>${BEH.map((b) => `<th title="${b.q}">${b.name}</th>`).join("")}</tr>${A.map((x) => `<tr><th>${x.rel.name}</th>${BEH.map((b) => `<td>${x.beh[b.id] ? `<span class="pill bad">${T("检查", "check")}</span>` : `<span class="pill ok">${T("通过", "ok")}</span>`}</td>`).join("")}</tr>`).join("")}</table><div class="demo-meta" style="margin-top:8px">${BEH.map((b) => `<b>${b.name}</b>${T("：", ": ")}${b.q}`).join(T("　", " · "))}${T("（阶段 13.2）", " (Stage 13.2)")}</div>`;
    } else if (step === 6) {
      const names = { dist: T("分布未知", "Unknown distribution"), collusion: T("合谋", "Collusion"), sybil: T("女巫攻击", "Sybil attack"), learning: T("玩家学习", "Players learn") };
      const stg = { dist: "13.3", collusion: "3.4", sybil: "18.4", learning: "3.5" };
      body = `<table class="pm"><tr><th></th>${Object.keys(names).map((k) => `<th>${names[k]}<br><span style="font-weight:400">${stageLink(stg[k])}</span></th>`).join("")}</tr>${A.map((x) => `<tr><th>${x.rel.name}</th>${Object.keys(names).map((k) => `<td>${x.rb[k] ? `<span class="pill bad">${T("风险", "risk")}</span>` : `<span class="pill ok">${T("低", "low")}</span>`}</td>`).join("")}</tr>`).join("")}</table><div class="demo-meta" style="margin-top:8px">${T("分布未知 → 用比例而非固定额度、用简单规则（威尔逊准则）；合谋 → 人数与透明度；女巫 → 身份验证、交易后评价；学习 → 假设均衡会漂移，第 ⑧ 步再来。", "Unknown distribution → percentages not fixed amounts, simple rules (Wilson doctrine); collusion → numbers and transparency; Sybil → identity checks, post-transaction reviews; learning → assume the equilibrium drifts and return at step ⑧.")}</div>`;
    } else if (step === 7) {
      const top = [...A].sort((p, q) => q.risk - p.risk)[0];
      const p0 = 0.30, d = 0.05, n = Math.ceil(16 * p0 * (1 - p0) / (d * d));
      body = `<div>${T("风险最高的关系是", "Highest-risk relationship")}${T("：", ": ")}<b>${top.rel.name}</b>${T("（", " (")}${GT[top.type].name}${T("，风险 ", ", risk ")}${top.risk}${T("）。先拿它的第一条杠杆做随机实验（阶段 16.4）：", "). Randomize its first lever first (Stage 16.4):")}</div>${li([
        `${T("处理组 / 对照组各一半新用户，杠杆", "Treat half of new users, control the other half; lever")}${T("：", ": ")}${top.levers[0] ? top.levers[0].t : T("（无可用杠杆——先改结构）", "(no lever available — change the structure first)")}`,
        T("指标：三个月留存、绕开/违约举报率、公平感评分", "Metrics: three-month retention, off-platform or default reports, fairness score"),
        `${T("样本量粗算：基线 30%、想检出 5 个百分点的变化，每组约需 n ≈ 16·p(1−p)/Δ² = ", "Sample size, rough: baseline 30%, detect a 5-point change, per arm n ≈ 16·p(1−p)/Δ² = ")}<b>${n}</b>`,
      ])}`;
    } else {
      body = `<div>${T("一年后再跑一遍：哪些答案变了？", "Run it again in a year: which answers changed?")}</div>${li([
        T("最好的供应商有了自己的客户 → “人数少”从否变是，讨价还价的力量倒转（阶段 2.5）", "Your best suppliers have their own clients → “small numbers” flips to yes and bargaining power reverses (Stage 2.5)"),
        T("用户学会了“第一单在平台、之后私下走” → 阶梯佣金要从第二单起就有理由留下（阶段 3.5）", "Users learn “first job on-platform, then private” → the stepped fee must reward staying from job two (Stage 3.5)"),
        T("对手里出现了算法定价者 → 对手关系的“私人信息”与“重复”都要重答（阶段 19.1）", "An algorithmic pricer appears among rivals → re-answer “private information” and “repeated” for rivals (Stage 19.1)"),
        T("回到第 ① 步——设计永远没有“做完”。", "Back to step ① — a design is never finished."),
      ])}`;
    }
    box.innerHTML = `<div style="font-weight:700;margin-bottom:6px">${titles[step - 1]}</div>${body}`;
  }

  function paintSheet(A) {
    $("#vgd-sheet").innerHTML = `<table class="pm"><tr><th>${T("关系", "Relationship")}</th><th>${T("博弈", "Game")}</th><th>${T("首要杠杆", "First lever")}</th><th>${T("杠杆数", "Levers")}</th></tr>${A.map((x) => `<tr><th>${x.rel.name}</th><td class="${x.type === "pd" ? "hl" : ""}">${GT[x.type].name}</td><td style="text-align:left">${x.levers[0] ? x.levers[0].t : "—"}</td><td>${x.levers.length}</td></tr>`).join("")}</table>`;
    $("#vgd-bars").innerHTML = A.map((x) => {
      const col = x.risk >= 60 ? "var(--red)" : x.risk >= 40 ? "var(--orange)" : "var(--green)";
      return `<div class="bar2"><div class="lab">${x.rel.name}</div><div class="track"><div class="fill" style="width:${pct(x.risk)};background:${col}"></div></div><div class="val">${T("风险 ", "risk ")}${x.risk}</div></div>`;
    }).join("");
  }

  function paintLog(A) {
    const lines = [];
    const pd = A.filter((x) => x.type === "pd"), co = A.filter((x) => x.type === "coordination"), sg = A.filter((x) => x.type === "signaling" || x.type === "agency");
    if (pd.length) lines.push(`<div class="bad">${T("囚徒困境型", "Prisoner's-dilemma type")}${T("：", ": ")}${pd.map((x) => x.rel.name).join(T("、", ", "))}${T(" —— 这里需要承诺或重复：托管、阶梯、声誉、把未来绑到今天。", " — these need commitment or repetition: escrow, stepped fees, reputation, binding the future to today.")}</div>`);
    if (co.length) lines.push(`<div class="warn">${T("协调型", "Coordination type")}${T("：", ": ")}${co.map((x) => x.rel.name).join(T("、", ", "))}${T(" —— 问题不是意愿而是“谁先动”：聚焦点、补贴一边、保底。", " — the problem is not willingness but who moves first: focal points, subsidize one side, guarantees.")}</div>`);
    if (sg.length) lines.push(`<div>${T("信号 / 代理型", "Signaling / agency type")}${T("：", ": ")}${sg.map((x) => x.rel.name).join(T("、", ", "))}${T(" —— 信息不对称：要昂贵的证明、甄别菜单、挂在可观察信号上的合同。", " — asymmetric information: costly proof, screening menus, contracts on observable signals.")}</div>`);
    const oneShot = A.filter((x) => !ans[x.rel.id][0]);
    if (oneShot.length) lines.push(`<div class="bad">${T("一次性关系", "One-shot relationships")}${T("：", ": ")}${oneShot.map((x) => x.rel.name).join(T("、", ", "))}${T(" —— 没有未来的影子，声誉与分期类杠杆全部失效；只剩承诺与改写收益。", " — no shadow of the future, so reputation and vesting-type levers all vanish; only commitment and payoff-rewriting remain.")}</div>`);
    const worst = [...A].sort((p, q) => q.risk - p.risk)[0];
    lines.push(`<div class="ok">${T("先修哪里：", "Fix first: ")}<b>${worst.rel.name}</b>${T("（风险 ", " (risk ")}${worst.risk}${T("）。风险分 = 博弈类型基线 + 一次性 15 + 私人信息 8 + 人数多 5 + 合谋/女巫各 5 − 每条可用杠杆 4。", "). Risk = game-type base + 15 if one-shot + 8 if private info + 5 if many players + 5 each for collusion / Sybil − 4 per available lever.")}</div>`);
    $("#vgd-log").innerHTML = lines.join("");
  }

  function paintStats(A) {
    const n = (t) => A.filter((x) => x.type === t).length;
    const avg = A.reduce((s, x) => s + x.risk, 0) / A.length;
    const rob = Math.round(100 - avg);
    $("#vgd-stats").innerHTML = `
      <div class="stat"><div class="k">${T("囚徒困境型", "PD-type")}</div><div class="v ${n("pd") ? "neg" : ""}">${n("pd")}</div></div>
      <div class="stat"><div class="k">${T("协调型", "Coordination")}</div><div class="v acc">${n("coordination")}</div></div>
      <div class="stat"><div class="k">${T("信号 / 甄别型", "Signaling")}</div><div class="v">${n("signaling")}</div></div>
      <div class="stat"><div class="k">${T("总体稳健度", "Overall robustness")}</div><div class="v ${rob >= 55 ? "pos" : rob >= 40 ? "acc" : "neg"}">${rob}</div></div>`;
  }

  function paintWhatIf() {
    const i = Q.findIndex((q) => q.id === wiQ);
    const rel = REL.find((r) => r.id === wiRel);
    const a0 = ans[wiRel], a1 = [...a0]; a1[i] = a1[i] ? 0 : 1;
    const c0 = classify(wiRel, a0), c1 = classify(wiRel, a1);
    const l0 = levers(c0.type, a0), l1 = levers(c1.type, a1);
    const rb0 = robust(wiRel, c0.type, a0), rb1 = robust(wiRel, c1.type, a1);
    const r0 = risk(wiRel, c0.type, a0, l0.length, rb0), r1 = risk(wiRel, c1.type, a1, l1.length, rb1);
    const gone = l0.filter((l) => !l1.some((m) => m.t === l.t)), added = l1.filter((l) => !l0.some((m) => m.t === l.t));
    $("#vgd-wi").innerHTML = `<div class="cmp">
      <div class="cmp-cell"><h5>${T("现在", "Now")}${T("：", ": ")}${rel.name}${T("，", ", ")}${Q[i].name} ${a0[i] ? T("是", "yes") : T("否", "no")}</h5><div><b>${GT[c0.type].name}</b> · ${T("杠杆 ", "levers ")}${l0.length} · ${T("风险 ", "risk ")}${r0}</div></div>
      <div class="cmp-cell ${r1 > r0 ? "cold" : "hl"}"><h5>${T("翻转后", "Flipped")}${T("：", ": ")}${Q[i].name} ${a1[i] ? T("是", "yes") : T("否", "no")}</h5><div><b>${GT[c1.type].name}</b> · ${T("杠杆 ", "levers ")}${l1.length} · ${T("风险 ", "risk ")}${r1} (${r1 - r0 >= 0 ? "+" : ""}${r1 - r0})</div></div>
    </div>
    <div class="demo-meta" style="margin-top:8px">${gone.length ? `${T("消失的杠杆", "Levers that vanish")}${T("：", ": ")}${gone.map((l) => l.t).join(T("；", "; "))}` : T("没有杠杆消失", "No levers vanish")}${added.length ? `${T("；新出现的杠杆", "; levers that appear")}${T("：", ": ")}${added.map((l) => l.t).join(T("；", "; "))}` : ""}${T("。", ".")}</div>`;
  }

  function paint() {
    const A = analyze(ans);
    paintQ();
    paintStep(A);
    paintSheet(A);
    paintLog(A);
    paintStats(A);
    paintWhatIf();
  }

  // ---------- 事件 ----------
  root.querySelectorAll("#vgd-arch button").forEach((b) => b.addEventListener("click", () => {
    arch = b.dataset.arch; ans = clone(ARCH[arch].a);
    root.querySelectorAll("#vgd-arch button").forEach((x) => x.classList.toggle("active", x === b));
    paint();
  }));
  root.querySelectorAll("#vgd-steps button").forEach((b) => b.addEventListener("click", () => {
    step = +b.dataset.step;
    root.querySelectorAll("#vgd-steps button").forEach((x) => x.classList.toggle("on", x === b));
    paintStep(analyze(ans));
  }));
  root.querySelectorAll("#vgd-wi-rel button").forEach((b) => b.addEventListener("click", () => {
    wiRel = b.dataset.rel;
    root.querySelectorAll("#vgd-wi-rel button").forEach((x) => x.classList.toggle("on", x === b));
    paintWhatIf();
  }));
  root.querySelectorAll("#vgd-wi-q button").forEach((b) => b.addEventListener("click", () => {
    wiQ = b.dataset.q;
    root.querySelectorAll("#vgd-wi-q button").forEach((x) => x.classList.toggle("on", x === b));
    paintWhatIf();
  }));
  paint();
}
