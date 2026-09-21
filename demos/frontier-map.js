// 交互演示：前沿地图——25 个未解问题按“难度 × 创业者相关度”铺在散点图上，颜色 = 状态（未解/部分/不可能/活跃）。
// 按眼镜筛选、按相关度或难度排序、点一个点看详情（含课程链接），再在“我的问题”面板里填三行，拼出一段研究/产品简报。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // 阶段编号 → 课程 id（演示区不经过正文的交叉引用装饰器，所以自己渲染链接）
  const STAGE_ID = {
    "2.2": "coordination-focal", "2.4": "stag-hunt-trust", "2.5": "bargaining", "3.1": "folk-theorem", "3.4": "collusion-cartels",
    "3.5": "evolutionary-games", "4.3": "screening", "4.4": "cheap-talk", "5.2": "revelation-principle", "5.3": "vcg",
    "5.5": "myerson-satterthwaite", "6.3": "optimal-auctions", "6.4": "combinatorial-auctions", "6.5": "ad-auctions",
    "7.4": "market-design-principles", "7.5": "platforms-as-designers", "8.1": "bounded-rationality", "8.2": "prospect-theory",
    "9.1": "fairness", "9.3": "level-k", "9.4": "nudges", "9.5": "replication-limits", "10.1": "optimal-contracts",
    "11.3": "price-discrimination", "12.2": "commons-ostrom", "12.3": "voting-social-choice", "13.1": "does-anyone-play-nash",
    "13.2": "behavioral-mechanism-design", "13.3": "hayek-critique", "13.4": "chicago-vs-thaler", "13.5": "entrepreneur-as-designer",
    "14.1": "read-vnm-nash", "15.2": "case-fcc-spectrum", "15.6": "case-cartels", "16.1": "five-step-modeling", "16.4": "experiments-ab",
    "17.1": "reputation-systems", "17.2": "dynamic-pricing", "17.5": "behavioral-pricing", "18.2": "token-governance", "18.4": "dao-sybil",
    "19.1": "ai-agents-players", "19.2": "mechanism-design-for-ai", "19.3": "compute-llm-auctions", "19.4": "human-ai-behavior",
    "19.5": "ai-debias-hypernudge", "19.6": "founder-strategy-ai",
  };

  const LENS = {
    game: T("博弈论", "Game theory"),
    mech: T("机制设计", "Mechanism design"),
    behav: T("行为经济学", "Behavioral"),
    cross: T("交叉前沿", "Cross-cutting"),
  };
  const STATUS = {
    open: { label: T("未解", "Open"), color: "var(--blue)", soft: "var(--blue-soft)" },
    partial: { label: T("部分解决", "Partial"), color: "var(--orange)", soft: "var(--orange-soft)" },
    impossibility: { label: T("不可能定理", "Impossibility"), color: "var(--red)", soft: "var(--red-soft)" },
    active: { label: T("正在被解", "Active"), color: "var(--green)", soft: "var(--green-soft)" },
  };

  // 数据：title / block（卡住的假设）/ solved（若解决，你可以……）都是双语；diff = 难度 1–5；rel = 创业者相关度 1–5
  const P = [
    { n: 1, lens: "game", status: "open", diff: 5, rel: 3, title: T("均衡选择：多个均衡里哪个会被玩出来", "Equilibrium selection: which of several equilibria gets played"), block: T("博弈论刻意不建模玩家怎么形成关于对方的信念", "Game theory deliberately does not model how players form beliefs about each other"), refs: "Harsanyi–Selten 1988; Kandori–Mailath–Rob 1993; Young 1993", stages: ["2.2", "2.4", "3.5", "13.1"], solved: T("预测一个新市场会落到哪个惯例上——并把它设定成你要的那个", "predict which convention a new market lands on — and set it to the one you want") },
    { n: 2, lens: "game", status: "open", diff: 4, rel: 3, title: T("推理深度的理论：人到底会想几步", "A theory of reasoning depth: how many steps people actually think"), block: T("k 是估出来的参数，不是从成本、时间或博弈结构推出的", "k is an estimated parameter, not derived from costs, time or the game's structure"), refs: "Nagel 1995; Costa-Gomes–Crawford–Broseta 2001; Camerer–Ho–Chong 2004", stages: ["9.3", "13.1", "19.1"], solved: T("给面对人类的算法一个“对手想几步”的可靠参数", "give an algorithm facing humans a reliable ‘how deep is my opponent’ parameter") },
    { n: 3, lens: "game", status: "active", diff: 5, rel: 4, title: T("一般和博弈里的学习会落到哪个相关均衡", "Which correlated equilibrium learning dynamics land on in general-sum games"), block: T("纳什均衡是 PPAD 完全的；相关均衡集合太大，落点依赖算法细节", "Nash is PPAD-complete; the CE set is large and the landing point depends on algorithm details"), refs: "Daskalakis–Goldberg–Papadimitriou 2009; Hart–Mas-Colell 2000; Calvano et al. 2020", stages: ["13.1", "17.2", "19.1"], solved: T("在部署前证明一个定价机器人不会学会合谋", "certify before deployment that a pricing bot cannot learn to collude") },
    { n: 4, lens: "game", status: "partial", diff: 5, rel: 2, title: T("私人监督下的无名氏定理", "The folk theorem under private monitoring"), block: T("完美或公开监督；已知构造复杂到无人能执行", "Perfect or public monitoring; known constructions are too intricate for anyone to execute"), refs: "Kandori 2002; Mailath–Samuelson 2006; Sugaya 2022", stages: ["3.1", "3.4", "17.1"], solved: T("知道一个平台的声誉系统要多“公开”才够撑住合作", "know how ‘public’ a platform's reputation system must be to sustain cooperation") },
    { n: 5, lens: "game", status: "open", diff: 4, rel: 4, title: T("带语言的博弈：消息空间是整个自然语言", "Games with language: a message space that is the whole of natural language"), block: T("廉价谈话模型假设消息是一个数；没有工具处理承诺、暗示与模糊", "Cheap-talk models assume a message is a number; no tools for promises, hints and vagueness"), refs: "Crawford–Sobel 1982", stages: ["4.4", "19.1", "19.5"], solved: T("造一个承诺可被证明可信的谈判智能体", "build a negotiation agent whose promises are provably credible") },
    { n: 6, lens: "game", status: "open", diff: 4, rel: 1, title: T("纳什纲领：带外部性的联盟", "The Nash program: coalitions with externalities"), block: T("联盟的价值取决于外人怎么结盟；没有公认的解概念", "A coalition's worth depends on how outsiders coalesce; no agreed solution concept"), refs: "Nash 1953; Pérez-Castrillo–Wettstein 2001", stages: ["2.5", "14.1", "15.6"], solved: T("预测卡特尔与矿池的分裂与合并", "predict the splits and mergers of cartels and mining pools") },
    { n: 7, lens: "mech", status: "partial", diff: 5, rel: 5, title: T("多件物品的最优拍卖", "Optimal multi-item auctions"), block: T("单维类型：迈尔森的虚拟价值技术在两维以上失效", "One-dimensional types: Myerson's virtual-value technique fails beyond one dimension"), refs: "Myerson 1981; Manelli–Vincent 2006; Babaioff et al. 2014; Hart–Nisan 2017; Daskalakis–Deckelbaum–Tzamos 2017", stages: ["4.3", "6.3", "11.3"], solved: T("做一个三件以上商品、带保证的打包定价引擎", "ship a bundle-pricing engine for three or more products with guarantees") },
    { n: 8, lens: "mech", status: "open", diff: 5, rel: 4, title: T("同时对分布、信念与理性稳健的机制", "Mechanisms robust to distributions, beliefs and rationality at once"), block: T("三者各有部分结果；同时要求时只剩“简单的固定价格”", "Partial results for each; demanding all three leaves little beyond a posted price"), refs: "Wilson 1987; Bulow–Klemperer 1996; Bergemann–Morris 2005; Hartline–Roughgarden 2009", stages: ["5.2", "6.3", "13.2"], solved: T("在不知道客户分布的新市场里放心定价", "price confidently in a new market whose customer distribution you do not know") },
    { n: 9, lens: "mech", status: "partial", diff: 4, rel: 4, title: T("简单、能写进合同的动态机制", "Simple dynamic mechanisms that fit in a contract"), block: T("已知最优机制依赖整个历史，没有公司能执行", "Known optima condition on the entire history; no company can run them"), refs: "Pavan–Segal–Toikka 2014", stages: ["10.1", "17.5"], solved: T("设计一份随用量自适应、又不会被玩坏的订阅合同", "design a subscription contract that adapts to usage without being gamed") },
    { n: 10, lens: "mech", status: "impossibility", diff: 4, rel: 5, title: T("既有效率又抗女巫（假名）的机制", "Mechanisms that are both efficient and Sybil-proof"), block: T("身份成本为零时，效率与抗假名不可兼得（横尾等 2004）", "With free identity, efficiency and false-name-proofness cannot coexist (Yokoo et al. 2004)"), refs: "Yokoo–Sakurai–Matsubara 2004; Buterin–Hitzig–Weyl 2019", stages: ["12.3", "18.2", "18.4"], solved: T("绕着设计：把身份变贵或放弃部分效率，做一个不能被刷的公共品资助", "design around it: make identity costly or give up some efficiency, and fund public goods without farming") },
    { n: 11, lens: "mech", status: "partial", diff: 5, rel: 2, title: T("通信、计算与激励的联合边界", "The joint frontier of communication, computation and incentives"), block: T("有效率的组合拍卖需要指数级通信；无政府代价只给常数保证", "Efficient combinatorial auctions need exponential communication; price of anarchy gives only constants"), refs: "Hurwicz 1972; Mount–Reiter 1974; Nisan–Segal 2006; Roughgarden 2015", stages: ["6.4", "13.3"], solved: T("知道一个市场“便宜、快、说真话”三者最多能拿几个", "know how many of ‘cheap, fast, truthful’ a market can have at once") },
    { n: 12, lens: "mech", status: "active", diff: 4, rel: 5, title: T("为会学习机制的出价者设计机制", "Mechanisms for bidders who learn the mechanism"), block: T("这已是两个学习系统之间的博弈；“对学习者激励相容”尚无定义", "It is a game between two learning systems; ‘IC for a learner’ has no definition yet"), refs: "Braverman–Mao–Schneider–Weinberg 2018; Deng–Schneider–Sivan 2019", stages: ["6.5", "19.3"], solved: T("做一个对自动出价器稳健的保留价系统", "build a reserve-price system that is robust to autobidders") },
    { n: 13, lens: "mech", status: "partial", diff: 4, rel: 3, title: T("隐私作为机制设计的约束", "Privacy as a mechanism-design constraint"), block: T("差分隐私近似激励相容，但也几乎不响应真话；三角前沿未知", "Differential privacy is approximately IC but barely responds to the truth; the three-way frontier is unknown"), refs: "McSherry–Talwar 2007; Pai–Roth 2013", stages: ["5.2", "19.2"], solved: T("做一个为数据付费却不暴露数据的市场", "run a data market that pays for data without exposing it") },
    { n: 14, lens: "mech", status: "impossibility", diff: 3, rel: 3, title: T("双边私人信息下的有效率交易", "Efficient bilateral trade under two-sided private information"), block: T("迈尔森–萨特斯维特 1983：激励相容 + 参与 + 预算平衡 + 效率不可兼得", "Myerson–Satterthwaite 1983: IC + IR + budget balance + efficiency cannot coexist"), refs: "Myerson–Satterthwaite 1983", stages: ["5.5", "7.5"], solved: T("绕着设计：补贴、做厚市场或接受一点低效——平台的中介费就是这么来的", "design around it: subsidize, thicken the market or accept some inefficiency — that is where platform take rates come from") },
    { n: 15, lens: "behav", status: "active", diff: 5, rel: 3, title: T("偏差的统一理论，而不是一张清单", "A unified theory of biases rather than a list"), block: T("四个候选各解释一片；是否该合一尚无定论", "Four candidates each explain a patch; whether they merge is undecided"), refs: "Sims 2003; Kőszegi–Rabin 2006; Gabaix 2014; Woodford 2020; Enke–Graeber 2023", stages: ["8.1", "8.2", "9.5", "13.4"], solved: T("从一个模型推出用户会在哪里犯错，而不是查表", "derive where users will err from one model instead of looking it up") },
    { n: 16, lens: "behav", status: "active", diff: 3, rel: 5, title: T("预测哪些效应在规模化后还活着", "Predicting which effects survive scaling"), block: T("学术效应约 8.7 个百分点 vs 大规模实施约 1.4；没有预测理论", "Academic effects about 8.7 pp vs 1.4 at scale; no predictive theory"), refs: "DellaVigna–Linos 2022; List 2022", stages: ["9.4", "9.5", "16.4"], solved: T("在扩大规模前就知道一个 A/B 结果能不能信", "know whether an A/B result can be trusted before scaling it") },
    { n: 17, lens: "behav", status: "open", diff: 4, rel: 5, title: T("产品团队能用的行为福利指标", "A behavioral welfare metric a product team can use"), block: T("偏好被框架构造时，“对用户更好”没有公认的标准", "When frames construct preferences, ‘better for the user’ has no agreed standard"), refs: "Bernheim–Rangel 2009; Thaler–Sunstein 2008", stages: ["9.4", "13.5", "19.5"], solved: T("有一个能区分“用户想要”与“用户被设计成想要”的指标", "measure the difference between ‘the user wants this’ and ‘the user was designed to want this’") },
    { n: 18, lens: "behav", status: "partial", diff: 3, rel: 4, title: T("高风险现场里的偏差地图", "A map of biases at high stakes in the field"), block: T("大部分证据来自几十块钱的实验；经验与赌注的衰减规律未知", "Most evidence comes from small-stakes experiments; how experience and stakes erode biases is unknown"), refs: "List 2003; Cameron 1999", stages: ["9.1", "13.1", "15.2"], solved: T("知道谈判桌上的对手哪些偏差还在、哪些已被经验磨掉", "know which of a negotiating counterpart's biases remain and which experience has worn away") },
    { n: 19, lens: "behav", status: "partial", diff: 4, rel: 4, title: T("行为市场均衡：竞争会消灭还是放大偏差", "Behavioral market equilibrium: does competition erase or amplify biases"), block: T("只有隐蔽属性等少数定理；没有一般理论", "Only a few theorems like shrouded attributes; no general theory"), refs: "Gabaix–Laibson 2006", stages: ["11.3", "13.4", "17.5"], solved: T("预测你的定价策略会不会被更“精明”的对手竞争掉", "predict whether a rival can compete your pricing strategy away") },
    { n: 20, lens: "behav", status: "active", diff: 3, rel: 4, title: T("机器的行为经济学：LLM 的偏差是稳定对象吗", "Machine behavioral economics: are LLM biases stable objects"), block: T("换提示词效应可能消失，换版本可能翻转；缺乏跨版本的可复制性", "Effects vanish with a prompt change and flip across versions; no cross-version reproducibility"), refs: "Binz–Schulz 2023; Horton 2023", stages: ["19.4", "19.5"], solved: T("在用 AI 做你的代理之前知道它会在哪里被锚定", "know where an AI acting as your agent will get anchored before delegating to it") },
    { n: 21, lens: "cross", status: "active", diff: 5, rel: 4, title: T("AI–AI 均衡与自动机制设计", "AI–AI equilibria and automated mechanism design"), block: T("神经网络找到的机制解释不了，对分布漂移也不稳健", "Mechanisms found by neural networks cannot be interpreted and are not robust to distribution shift"), refs: "Conitzer–Sandholm 2002; Dütting et al. 2019", stages: ["5.3", "19.1", "19.2"], solved: T("让机器替你搜索定价规则，且能写进服务条款", "let a machine search for your pricing rules — and still write them into terms of service") },
    { n: 22, lens: "cross", status: "open", diff: 4, rel: 5, title: T("廉价身份与廉价谈话时代的制度", "Institutions for the age of cheap identity and cheap talk"), block: T("所有依赖“一人一票”或“说话有成本”的机制同时失效；替代品的三角权衡无理论", "Every mechanism built on one-person-one-vote or costly talk fails at once; no theory of the replacements"), refs: "Yokoo et al. 2004; Susser–Roessler–Nissenbaum 2019", stages: ["12.2", "18.4", "19.5"], solved: T("做一层能在合成人海里工作的信任基础设施", "build a trust layer that works in a sea of synthetic people") },
    { n: 23, lens: "cross", status: "open", diff: 5, rel: 3, title: T("文明尺度的市场设计：气候、疫情、算力", "Civilization-scale market design: climate, pandemics, compute"), block: T("没有能执行的第三方，而每条定理都默认有一个", "No enforcer, while every theorem assumes one"), refs: "Roth 2008; Milgrom 2004", stages: ["7.4", "12.2", "19.3"], solved: T("为算力或碳设计一个足够厚、又能执行的市场", "design a compute or carbon market that is thick enough and enforceable") },
    { n: 24, lens: "cross", status: "active", diff: 3, rel: 4, title: T("设计伦理：操纵与帮助的可操作边界", "Design ethics: an operational line between manipulation and help"), block: T("有定义、有法规，缺少衡量“禁了之后福利升多少”的经验证据", "A definition and regulations exist; what is missing is evidence on welfare after a ban"), refs: "Susser–Roessler–Nissenbaum 2019; EU DSA 2022; FTC 2022", stages: ["9.4", "13.5", "19.5"], solved: T("在监管来之前就知道你的哪些设计过线", "know which of your designs cross the line before regulators tell you") },
    { n: 25, lens: "cross", status: "open", diff: 4, rel: 3, title: T("AI 时代的知识问题：引出知识变便宜后哈耶克还对吗", "The knowledge problem in the AI era: is Hayek still right when elicitation is cheap"), block: T("两边都有强先验；没人做过实验", "Strong priors on both sides; nobody has run the experiment"), refs: "Hayek 1945", stages: ["13.3", "19.6"], solved: T("判断一个中央化的 AI 规划器在哪些市场能替代价格", "judge in which markets a centralized AI planner could replace prices") },
  ];

  let lens = "all", sortBy = "rel", selected = 7;

  const stageLink = (s) => `<a class="xref" href="#lesson/${STAGE_ID[s]}">${T("阶段 ", "Stage ")}${s}</a>`;
  const pill = (st) => `<span class="pill" style="background:${STATUS[st].soft};color:${STATUS[st].color}">${STATUS[st].label}</span>`;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🗺️ 前沿地图：25 个未解问题，按难度 × 创业者相关度铺开", "🗺️ The frontier map: 25 open problems laid out by difficulty × founder relevance")}</div>
      <div class="demo-block">
        <div class="demo-row">
          <div class="demo-seg" id="fm-lens">
            <button class="on" data-lens="all">${T("全部", "All")}</button>
            <button data-lens="game">${LENS.game}</button>
            <button data-lens="mech">${LENS.mech}</button>
            <button data-lens="behav">${LENS.behav}</button>
            <button data-lens="cross">${LENS.cross}</button>
          </div>
          <div class="demo-btns" style="margin:0">
            <button class="demo-btn active" data-sort="rel" id="fm-sort-rel">${T("按创业者相关度排序", "Sort by founder relevance")}</button>
            <button class="demo-btn" data-sort="diff" id="fm-sort-diff">${T("按难度排序", "Sort by difficulty")}</button>
          </div>
        </div>
      </div>
      <div class="stat-row" id="fm-stats"></div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("散点图：横轴难度、纵轴创业者相关度；颜色 = 状态。点一个圆看详情。", "Scatter: difficulty across, founder relevance up; color = status. Click a dot for details.")}</label>
          <div id="fm-svg"></div>
          <div class="pm-legend">${Object.keys(STATUS).map((k) => `<span><i style="background:${STATUS[k].color}"></i>${STATUS[k].label}</span>`).join("")}</div>
        </div>
        <div class="demo-block">
          <label class="demo-label" id="fm-list-label"></label>
          <div class="demo-log" id="fm-list"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("选中的问题", "Selected problem")}</label>
        <div class="demo-out" id="fm-card"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("我的问题：挑一个，回答三行，拼出一段研究 / 产品简报", "My problem: pick one, answer three prompts, and assemble a research / product brief")}</label>
        <select class="demo-inp" id="fm-pick" aria-label="${T("选择问题", "Pick a problem")}"></select>
        <div class="demo-grid-3" style="margin-top:8px">
          <input class="demo-inp" id="fm-players" placeholder="${T("玩家是谁、各自要什么", "Who are the players and what do they want")}" />
          <input class="demo-inp" id="fm-known" placeholder="${T("已知的最强结果（作者 年份）", "Strongest known result (author year)")}" />
          <input class="demo-inp" id="fm-block" placeholder="${T("卡住的那条假设", "The assumption that blocks progress")}" />
        </div>
        <div class="demo-btns"><button class="demo-btn" id="fm-build">${T("生成简报", "Build the brief")}</button><button class="demo-btn" id="fm-fill">${T("用地图上的默认值填充", "Fill from the map's defaults")}</button></div>
        <div class="demo-out" id="fm-brief">${T("——", "—")}</div>
      </div>
      <p class="demo-tip">${T(
        "先按<strong>创业者相关度</strong>排序，看前五名——每一个都是还没人做出来的产品。再按<strong>难度</strong>排序，数一数最难的那几个里有多少是红色的“不可能定理”——它们是要<strong>绕着设计</strong>的，不是要攻克的。最后在“我的问题”里挑一个，把三行填完：如果第三行写不出来，说明你还没找到它真正卡在哪。",
        "Sort by <strong>founder relevance</strong> first and look at the top five — every one is a product nobody has built. Then sort by <strong>difficulty</strong> and count how many of the hardest are red “impossibility” results — those are to be <strong>designed around</strong>, not solved. Finally pick one in “My problem” and fill the three lines; if you cannot write the third, you have not yet found where it is really stuck."
      )}</p>
    </div>`;

  const visible = () => P.filter((p) => lens === "all" || p.lens === lens);
  const sorted = (arr) => [...arr].sort((a, b) => (sortBy === "rel" ? b.rel - a.rel || b.diff - a.diff : b.diff - a.diff || b.rel - a.rel) || a.n - b.n);

  function paintStats(arr) {
    const cnt = (st) => arr.filter((p) => p.status === st).length;
    const avg = arr.length ? (arr.reduce((s, p) => s + p.rel, 0) / arr.length).toFixed(2) : "–";
    root.querySelector("#fm-stats").innerHTML = `
      <div class="stat"><div class="k">${T("显示的问题", "Problems shown")}</div><div class="v">${arr.length}</div></div>
      <div class="stat"><div class="k">${T("正在被解", "Active")}</div><div class="v pos">${cnt("active")}</div></div>
      <div class="stat"><div class="k">${T("未解 / 部分", "Open / partial")}</div><div class="v acc">${cnt("open")} / ${cnt("partial")}</div></div>
      <div class="stat"><div class="k">${T("不可能定理", "Impossibility")}</div><div class="v neg">${cnt("impossibility")}</div></div>
      <div class="stat"><div class="k">${T("平均创业者相关度", "Avg founder relevance")}</div><div class="v">${avg}</div></div>`;
  }

  function paintSvg(arr) {
    const W = 640, H = 380, L = 56, R = 20, Tp = 24, B = 48;
    const sx = (d) => L + ((d - 0.5) / 5) * (W - L - R);
    const sy = (r) => Tp + ((5.5 - r) / 5) * (H - Tp - B);
    // 同一格里的点错开：按顺序排成小圆环
    const groups = {};
    arr.forEach((p) => { const k = p.diff + "," + p.rel; (groups[k] = groups[k] || []).push(p); });
    let dots = "";
    Object.values(groups).forEach((g) => {
      g.forEach((p, i) => {
        const ang = (i / g.length) * Math.PI * 2 - Math.PI / 2, rad = g.length > 1 ? 16 : 0;
        const cx = sx(p.diff) + Math.cos(ang) * rad, cy = sy(p.rel) + Math.sin(ang) * rad;
        const sel = p.n === selected;
        dots += `<g class="fm-dot" data-n="${p.n}" style="cursor:pointer"><title>${p.n}. ${p.title}</title><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${sel ? 13 : 10}" fill="${STATUS[p.status].color}" fill-opacity="${sel ? 1 : 0.85}" stroke="${sel ? "var(--ink)" : "var(--surface)"}" stroke-width="${sel ? 2.5 : 1.5}"/><text x="${cx.toFixed(1)}" y="${(cy + 3.5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--surface)">${p.n}</text></g>`;
      });
    });
    const grid = [1, 2, 3, 4, 5].map((v) => `<line x1="${sx(v)}" y1="${Tp}" x2="${sx(v)}" y2="${H - B}" stroke="var(--line)" stroke-dasharray="3 3"/><line x1="${L}" y1="${sy(v)}" x2="${W - R}" y2="${sy(v)}" stroke="var(--line)" stroke-dasharray="3 3"/><text x="${sx(v)}" y="${H - B + 16}" text-anchor="middle" font-size="11" fill="var(--muted)">${v}</text><text x="${L - 10}" y="${sy(v) + 4}" text-anchor="end" font-size="11" fill="var(--muted)">${v}</text>`).join("");
    root.querySelector("#fm-svg").innerHTML = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif" style="width:100%;height:auto;display:block">
      <rect x="${sx(3.5) - 1}" y="${Tp}" width="${sx(5.5) - sx(3.5)}" height="${sy(3.5) - Tp}" fill="var(--orange-soft)" opacity="0.5"/>
      <text x="${sx(5.5) - 6}" y="${Tp + 14}" text-anchor="end" font-size="10.5" fill="var(--orange-ink)">${T("难而值钱：理论护城河", "Hard and valuable: theory moats")}</text>
      <rect x="${L}" y="${Tp}" width="${sx(3.5) - L - 1}" height="${sy(3.5) - Tp}" fill="var(--green-soft)" opacity="0.5"/>
      <text x="${L + 6}" y="${Tp + 14}" font-size="10.5" fill="var(--green)">${T("可做而值钱：先动手", "Doable and valuable: build now")}</text>
      ${grid}
      <line x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}" stroke="var(--line)" stroke-width="1.5"/><line x1="${L}" y1="${Tp}" x2="${L}" y2="${H - B}" stroke="var(--line)" stroke-width="1.5"/>
      <text x="${(L + W - R) / 2}" y="${H - 8}" text-anchor="middle" font-size="11.5" fill="var(--muted)">${T("难度 →（5 = 几十年未解或已证不可能）", "Difficulty → (5 = decades open or proved impossible)")}</text>
      <text x="14" y="${(Tp + H - B) / 2}" text-anchor="middle" font-size="11.5" fill="var(--muted)" transform="rotate(-90 14 ${(Tp + H - B) / 2})">${T("创业者相关度 →", "Founder relevance →")}</text>
      ${dots}
    </svg>`;
    root.querySelectorAll(".fm-dot").forEach((g) => g.addEventListener("click", () => { selected = +g.dataset.n; paint(); }));
  }

  function paintList(arr) {
    const s = sorted(arr);
    root.querySelector("#fm-list-label").textContent = sortBy === "rel" ? T("排行：创业者相关度从高到低（点击选中）", "Ranking: founder relevance, high to low (click to select)") : T("排行：难度从高到低（点击选中）", "Ranking: difficulty, high to low (click to select)");
    root.querySelector("#fm-list").innerHTML = s.map((p) => `<div><button class="demo-btn${p.n === selected ? " active" : ""}" data-n="${p.n}" style="width:100%;text-align:left;padding:6px 10px;font-size:13px"><b>${p.n}.</b> ${p.title} <span style="color:${STATUS[p.status].color};font-weight:600">· ${STATUS[p.status].label}</span> <span style="color:var(--muted)">· ${T("难度", "diff")} ${p.diff} · ${T("相关", "rel")} ${p.rel}</span></button></div>`).join("");
    root.querySelectorAll("#fm-list button").forEach((b) => b.addEventListener("click", () => { selected = +b.dataset.n; paint(); }));
  }

  function paintCard() {
    const p = P.find((x) => x.n === selected);
    root.querySelector("#fm-card").innerHTML = `
      <div><b>${p.n}. ${p.title}</b> ${pill(p.status)} <span style="color:var(--muted)">· ${LENS[p.lens]} · ${T("难度", "Difficulty")} ${p.diff}/5 · ${T("创业者相关度", "Founder relevance")} ${p.rel}/5</span></div>
      <div style="margin-top:6px"><b>${T("卡住的假设", "Blocking assumption")}${T("：", ": ")}</b>${p.block}</div>
      <div><b>${T("关键文献", "Key references")}${T("：", ": ")}</b>${p.refs}</div>
      <div><b>${T("相关课程", "Related lessons")}${T("：", ": ")}</b>${p.stages.map(stageLink).join(T("、", ", "))}</div>
      <div><b>${T("若解决，你可以", "If solved, you could")}${T("：", ": ")}</b>${p.solved}</div>`;
  }

  function paintPick() {
    const sel = root.querySelector("#fm-pick");
    sel.innerHTML = P.map((p) => `<option value="${p.n}"${p.n === selected ? " selected" : ""}>${p.n}. ${p.title}</option>`).join("");
  }

  function buildBrief() {
    const p = P.find((x) => x.n === +root.querySelector("#fm-pick").value) || P[0];
    const v = (id) => root.querySelector(id).value.trim();
    const players = v("#fm-players"), known = v("#fm-known"), block = v("#fm-block");
    const missing = [!players && T("玩家", "players"), !known && T("已知结果", "known result"), !block && T("卡住的假设", "blocking assumption")].filter(Boolean);
    if (missing.length) {
      root.querySelector("#fm-brief").innerHTML = `<span style="color:var(--red)">${T("还缺：", "Still missing: ")}${missing.join(T("、", ", "))}${T("。填不出“卡住的假设”，通常说明还没把问题写成博弈——回到阶段 16.1 的五步。", ". If you cannot fill the blocking assumption, the problem is probably not yet written as a game — go back to the five steps of Stage 16.1.")}</span>`;
      return;
    }
    const kind = p.status === "impossibility" ? T("这是一条不可能定理，所以简报的目标不是“解决”，而是“绕着设计”：接受一个约束，最大化其余。", "This is an impossibility theorem, so the brief's goal is not to solve it but to design around it: accept one constraint and maximize the rest.")
      : p.status === "active" ? T("这个问题正在被快速推进：简报的价值在于比文献早半步做出可用的版本。", "This problem is moving fast: the brief's value lies in shipping a usable version half a step ahead of the literature.")
      : T("这个问题还没有一般答案：简报应当锁定一个最小的、可计算的特例。", "This problem has no general answer yet: the brief should pin down a minimal, computable special case.");
    root.querySelector("#fm-brief").innerHTML =
      `<b>${T("简报", "Brief")}${T("：", ": ")}${p.title}</b><br/>` +
      T(`<b>局势。</b>${players}。<b>已知。</b>最强的现有结果是 ${known}。<b>卡点。</b>阻碍进展的假设是：${block}。<b>判断。</b>${kind}<b>若做成。</b>你可以${p.solved}。<b>下一步。</b>用阶段 16.1 的五步把它写成一个博弈或机制，构造一个去掉该假设后的最小例子，然后决定是去测量它（研究）还是造一艘船（产品）。`,
        `<b>Situation.</b> ${players}. <b>Known.</b> The strongest existing result is ${known}. <b>Stuck on.</b> The assumption blocking progress is: ${block}. <b>Verdict.</b> ${kind} <b>If it works.</b> You could ${p.solved}. <b>Next.</b> Write it as a game or mechanism with the five steps of Stage 16.1, construct a minimal example with that assumption removed, then decide whether to survey it (research) or build a boat (product).`);
  }

  function paint() {
    const arr = visible();
    if (!arr.some((p) => p.n === selected)) selected = sorted(arr)[0].n;
    paintStats(arr);
    paintSvg(arr);
    paintList(arr);
    paintCard();
    paintPick();
  }

  root.querySelectorAll("#fm-lens button").forEach((b) => b.addEventListener("click", () => {
    lens = b.dataset.lens;
    root.querySelectorAll("#fm-lens button").forEach((x) => x.classList.toggle("on", x === b));
    paint();
  }));
  root.querySelectorAll("[data-sort]").forEach((b) => b.addEventListener("click", () => {
    sortBy = b.dataset.sort;
    root.querySelectorAll("[data-sort]").forEach((x) => x.classList.toggle("active", x === b));
    paint();
  }));
  root.querySelector("#fm-pick").addEventListener("change", (e) => { selected = +e.target.value; paint(); });
  root.querySelector("#fm-build").addEventListener("click", buildBrief);
  root.querySelector("#fm-fill").addEventListener("click", () => {
    const p = P.find((x) => x.n === +root.querySelector("#fm-pick").value) || P[0];
    root.querySelector("#fm-players").value = T("设计者 vs 自利的参与者（含会学习的智能体）", "the designer vs self-interested participants (including learning agents)");
    root.querySelector("#fm-known").value = p.refs;
    root.querySelector("#fm-block").value = p.block;
    buildBrief();
  });
  paint();
}
