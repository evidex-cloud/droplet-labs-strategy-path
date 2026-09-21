// 课程地图（双语 + 元数据）。路线图/侧栏只读这个文件。
// 每节字段：id, title(中), titleEn(英), module(中文正文路径), status('ready'可学/其它=编写中),
//           difficulty(1基础/2进阶/3高级), personas(相关学习目标)
// 英文正文在 ./content/lessons/en/ 下同名文件；难度与 persona 与语言无关。
// 加一节课 = 写一个 lessons 文件 + 把这里的 status 改成 'ready'，不动核心代码。

export const COURSE = {
  title: "Droplet Labs · 博弈之路",
  titleEn: "Droplet Labs · Strategy Path",
  subtitle: "从浅到深，学会像策略设计师一样思考——博弈论、机制设计（含拍卖理论）与行为经济学，从囚徒困境到 AI 时代的平台、加密经济与智能体博弈",
  subtitleEn: "From the surface to the depths — learn to think like a strategy designer: game theory, mechanism design (with auction theory) and behavioral economics, from the prisoner's dilemma to platforms, crypto-economics and AI agents in the new economy.",

  tiers: [
    { id: "intro",    label: "入门层 · 浅",        labelEn: "Beginner · Surface",       color: "#2bb3a3" },
    { id: "core",     label: "原理层",              labelEn: "Principles",               color: "#1a9a8e" },
    { id: "systems",  label: "系统层",              labelEn: "Systems",                  color: "#147a73" },
    { id: "mastery",  label: "精通层 · 深",         labelEn: "Mastery · Deep",           color: "#0d5a56" },
    { id: "newera",   label: "新经济时代 · 策略应用", labelEn: "The New Economy · Strategic Lenses", color: "#2563eb" },
    { id: "infinity", label: "∞ 之后 · 成为策略设计师", labelEn: "∞ Beyond · Becoming a Strategy Designer", color: "#9333ea" },
  ],

  goals: [
    { id: "founder",  label: "创业者/经营者", labelEn: "Founder / Operator" },
    { id: "builder",  label: "产品/开发者",   labelEn: "Product / Developer" },
    { id: "investor", label: "投资者",        labelEn: "Investor" },
    { id: "scholar",  label: "学者/好奇者",   labelEn: "Scholar / Curious" },
  ],

  stages: [
    {
      n: 0, tier: "intro", title: "为什么要学策略思维", titleEn: "Why Strategic Reasoning",
      blurb: "什么是“互相依赖的决策” · 三副眼镜：博弈论、机制设计、行为经济学 · 1944–2020 谱系 · 创业者的第一性原理", blurbEn: "What interdependent decisions are · Three lenses: game theory, mechanism design, behavioral economics · The 1944–2020 lineage · First principles for founders",
      lessons: [
        { id: "interdependence", title: "当你的最优选择取决于别人：什么是策略思维", titleEn: "When Your Best Move Depends on Theirs: What Strategic Thinking Is", module: "./content/lessons/stage0-interdependence.js", status: "ready", difficulty: 1, personas: ["founder", "builder", "investor", "scholar"] },
        { id: "three-lenses", title: "三副眼镜：博弈论、机制设计与行为经济学怎么分工", titleEn: "Three Lenses: How Game Theory, Mechanism Design & Behavioral Economics Divide the Work", module: "./content/lessons/stage0-three-lenses.js", status: "ready", difficulty: 1, personas: ["founder", "builder", "investor", "scholar"] },
        { id: "lineage-1944-2020", title: "从冯·诺依曼到米尔格罗姆：一部 80 年的谱系", titleEn: "From von Neumann to Milgrom: An 80-Year Lineage", module: "./content/lessons/stage0-lineage-1944-2020.js", status: "ready", difficulty: 1, personas: ["scholar"] },
        { id: "first-principles", title: "创业者的第一性原理：假设、模型与推理的纪律", titleEn: "First Principles for Founders: Assumptions, Models & the Discipline of Reasoning", module: "./content/lessons/stage0-first-principles.js", status: "ready", difficulty: 1, personas: ["founder", "builder", "investor", "scholar"] },
      ],
    },
    {
      n: 1, tier: "intro", title: "博弈的语言", titleEn: "The Language of Games",
      blurb: "玩家、策略、收益与标准式 · 占优与迭代剔除 · 纳什均衡 · 混合策略 · 序贯博弈与可信威胁", blurbEn: "Players, strategies, payoffs & normal form · Dominance & iterated elimination · Nash equilibrium · Mixed strategies · Sequential games & credible threats",
      lessons: [
        { id: "normal-form", title: "把局势写成表：玩家、策略与收益", titleEn: "Writing a Situation as a Table: Players, Strategies & Payoffs", module: "./content/lessons/stage1-normal-form.js", status: "ready", difficulty: 1, personas: ["founder", "builder", "investor", "scholar"] },
        { id: "dominance", title: "占优策略与迭代剔除：先删掉不可能的选项", titleEn: "Dominant Strategies & Iterated Elimination: Delete the Impossible First", module: "./content/lessons/stage1-dominance.js", status: "ready", difficulty: 1, personas: ["founder", "builder", "investor", "scholar"] },
        { id: "nash-equilibrium", title: "纳什均衡：没有人想单方面改变的状态", titleEn: "Nash Equilibrium: The State No One Wants to Deviate From", module: "./content/lessons/stage1-nash-equilibrium.js", status: "ready", difficulty: 1, personas: ["founder", "builder", "investor", "scholar"] },
        { id: "mixed-strategies", title: "混合策略：为什么点球要随机踢", titleEn: "Mixed Strategies: Why Penalty Kicks Must Be Random", module: "./content/lessons/stage1-mixed-strategies.js", status: "ready", difficulty: 2, personas: ["builder", "investor", "scholar"] },
        { id: "sequential-games", title: "序贯博弈与逆向归纳：可信的威胁与空洞的威胁", titleEn: "Sequential Games & Backward Induction: Credible vs Empty Threats", module: "./content/lessons/stage1-sequential-games.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor", "scholar"] },
      ],
    },
    {
      n: 2, tier: "core", title: "经典博弈与它们教的事", titleEn: "The Classic Games & What They Teach",
      blurb: "囚徒困境 · 协调博弈与聚焦点 · 胆小鬼博弈与承诺 · 猎鹿博弈与信任 · 讨价还价", blurbEn: "The prisoner's dilemma · Coordination & focal points · Chicken & commitment · Stag hunt & trust · Bargaining",
      lessons: [
        { id: "prisoners-dilemma", title: "囚徒困境：理性为什么会输给自己", titleEn: "The Prisoner's Dilemma: How Rationality Defeats Itself", module: "./content/lessons/stage2-prisoners-dilemma.js", status: "ready", difficulty: 1, personas: ["founder", "builder", "investor", "scholar"] },
        { id: "coordination-focal", title: "协调博弈与谢林的聚焦点：默契从哪里来", titleEn: "Coordination Games & Schelling's Focal Points: Where Tacit Agreement Comes From", module: "./content/lessons/stage2-coordination-focal.js", status: "ready", difficulty: 1, personas: ["founder", "builder", "scholar"] },
        { id: "chicken-commitment", title: "胆小鬼博弈与承诺：把方向盘扔出窗外", titleEn: "Chicken & Commitment: Throwing the Steering Wheel Out the Window", module: "./content/lessons/stage2-chicken-commitment.js", status: "ready", difficulty: 2, personas: ["founder", "investor", "scholar"] },
        { id: "stag-hunt-trust", title: "猎鹿博弈：信任、风险占优与合作的门槛", titleEn: "The Stag Hunt: Trust, Risk Dominance & the Threshold of Cooperation", module: "./content/lessons/stage2-stag-hunt-trust.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "scholar"] },
        { id: "bargaining", title: "讨价还价：纳什解、鲁宾斯坦轮流出价与最后通牒", titleEn: "Bargaining: The Nash Solution, Rubinstein's Alternating Offers & the Ultimatum", module: "./content/lessons/stage2-bargaining.js", status: "ready", difficulty: 2, personas: ["founder", "investor", "scholar"] },
      ],
    },
    {
      n: 3, tier: "core", title: "重复博弈、声誉与合作", titleEn: "Repeated Games, Reputation & Cooperation",
      blurb: "未来的影子与无名氏定理 · 阿克塞尔罗德的锦标赛 · 声誉 · 合谋与卡特尔 · 演化博弈", blurbEn: "The shadow of the future & the folk theorem · Axelrod's tournament · Reputation · Collusion & cartels · Evolutionary games",
      lessons: [
        { id: "folk-theorem", title: "未来的影子：重复博弈与无名氏定理", titleEn: "The Shadow of the Future: Repeated Games & the Folk Theorem", module: "./content/lessons/stage3-folk-theorem.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor", "scholar"] },
        { id: "tit-for-tat", title: "以牙还牙：阿克塞尔罗德的锦标赛与合作的演化", titleEn: "Tit for Tat: Axelrod's Tournament & the Evolution of Cooperation", module: "./content/lessons/stage3-tit-for-tat.js", status: "ready", difficulty: 1, personas: ["founder", "builder", "scholar"] },
        { id: "reputation", title: "声誉：为什么连锁店要打价格战", titleEn: "Reputation: Why the Chain Store Fights Price Wars", module: "./content/lessons/stage3-reputation.js", status: "ready", difficulty: 2, personas: ["founder", "investor", "scholar"] },
        { id: "collusion-cartels", title: "合谋与卡特尔：为什么 OPEC 总在作弊", titleEn: "Collusion & Cartels: Why OPEC Always Cheats", module: "./content/lessons/stage3-collusion-cartels.js", status: "ready", difficulty: 2, personas: ["founder", "investor", "scholar"] },
        { id: "evolutionary-games", title: "演化博弈：不需要理性的均衡", titleEn: "Evolutionary Games: Equilibrium without Rationality", module: "./content/lessons/stage3-evolutionary-games.js", status: "ready", difficulty: 3, personas: ["builder", "scholar"] },
      ],
    },
    {
      n: 4, tier: "core", title: "信息：不完全与不对称", titleEn: "Information: Incomplete & Asymmetric",
      blurb: "贝叶斯博弈 · 信号发送与柠檬市场 · 甄别与菜单 · 廉价谈话 · 道德风险与委托代理", blurbEn: "Bayesian games · Signaling & the market for lemons · Screening & menus · Cheap talk · Moral hazard & principal–agent",
      lessons: [
        { id: "bayesian-games", title: "不知道对手是谁：贝叶斯博弈与海萨尼的类型", titleEn: "Not Knowing Who You Face: Bayesian Games & Harsanyi's Types", module: "./content/lessons/stage4-bayesian-games.js", status: "ready", difficulty: 2, personas: ["builder", "investor", "scholar"] },
        { id: "signaling-lemons", title: "信号发送：柠檬市场与斯宾塞的文凭", titleEn: "Signaling: The Market for Lemons & Spence's Diploma", module: "./content/lessons/stage4-signaling-lemons.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor", "scholar"] },
        { id: "screening", title: "甄别：用菜单让对方自己说出真话", titleEn: "Screening: Menus That Make People Reveal Themselves", module: "./content/lessons/stage4-screening.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor"] },
        { id: "cheap-talk", title: "廉价谈话：什么时候说话算数", titleEn: "Cheap Talk: When Words Count", module: "./content/lessons/stage4-cheap-talk.js", status: "ready", difficulty: 3, personas: ["founder", "scholar"] },
        { id: "moral-hazard", title: "道德风险与委托代理：看不见的努力怎么定价", titleEn: "Moral Hazard & Principal–Agent: Pricing Effort You Cannot See", module: "./content/lessons/stage4-moral-hazard.js", status: "ready", difficulty: 2, personas: ["founder", "investor", "scholar"] },
      ],
    },
    {
      n: 5, tier: "core", title: "机制设计 I：把博弈反过来", titleEn: "Mechanism Design I: Game Theory in Reverse",
      blurb: "什么是机制设计 · 显示原理与激励相容 · VCG 机制 · 吉伯德–萨特斯维特与阿罗 · 迈尔森–萨特斯维特", blurbEn: "What mechanism design is · The revelation principle & incentive compatibility · VCG · Gibbard–Satterthwaite & Arrow · Myerson–Satterthwaite",
      lessons: [
        { id: "what-is-mechanism-design", title: "机制设计是什么：先定目标，再造规则", titleEn: "What Mechanism Design Is: Fix the Goal, Then Build the Rules", module: "./content/lessons/stage5-what-is-mechanism-design.js", status: "ready", difficulty: 1, personas: ["founder", "builder", "investor", "scholar"] },
        { id: "revelation-principle", title: "显示原理与激励相容：让说真话成为最优", titleEn: "The Revelation Principle & Incentive Compatibility: Making Honesty Optimal", module: "./content/lessons/stage5-revelation-principle.js", status: "ready", difficulty: 2, personas: ["builder", "scholar"] },
        { id: "vcg", title: "VCG 机制：让每个人付出他给别人造成的代价", titleEn: "The VCG Mechanism: Charge Everyone the Cost They Impose on Others", module: "./content/lessons/stage5-vcg.js", status: "ready", difficulty: 3, personas: ["builder", "scholar"] },
        { id: "impossibility", title: "不可能定理：阿罗与吉伯德–萨特斯维特画的边界", titleEn: "Impossibility: The Boundaries Drawn by Arrow and Gibbard–Satterthwaite", module: "./content/lessons/stage5-impossibility.js", status: "ready", difficulty: 3, personas: ["builder", "scholar"] },
        { id: "myerson-satterthwaite", title: "迈尔森–萨特斯维特：为什么双边交易注定低效", titleEn: "Myerson–Satterthwaite: Why Bilateral Trade Is Doomed to Inefficiency", module: "./content/lessons/stage5-myerson-satterthwaite.js", status: "ready", difficulty: 3, personas: ["founder", "investor", "scholar"] },
      ],
    },
    {
      n: 6, tier: "core", title: "拍卖理论", titleEn: "Auction Theory",
      blurb: "四种拍卖与收入等价 · 赢者诅咒 · 迈尔森最优拍卖 · 频谱与组合拍卖 · 广告拍卖 · 实践中的拍卖", blurbEn: "Four auctions & revenue equivalence · The winner's curse · Myerson's optimal auction · Spectrum & combinatorial auctions · Ad auctions · Auctions in practice",
      lessons: [
        { id: "four-auctions", title: "四种拍卖、一个结论：维克里与收入等价定理", titleEn: "Four Auctions, One Conclusion: Vickrey & the Revenue Equivalence Theorem", module: "./content/lessons/stage6-four-auctions.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor", "scholar"] },
        { id: "winners-curse", title: "赢者诅咒：共同价值与赢了才知道出价太高", titleEn: "The Winner's Curse: Common Values & Learning You Overpaid by Winning", module: "./content/lessons/stage6-winners-curse.js", status: "ready", difficulty: 2, personas: ["founder", "investor", "scholar"] },
        { id: "optimal-auctions", title: "迈尔森的最优拍卖：虚拟价值与保留价", titleEn: "Myerson's Optimal Auction: Virtual Values & Reserve Prices", module: "./content/lessons/stage6-optimal-auctions.js", status: "ready", difficulty: 3, personas: ["builder", "scholar"] },
        { id: "combinatorial-auctions", title: "多物品与组合拍卖：从 FCC 频谱到米尔格罗姆–威尔逊", titleEn: "Multi-Unit & Combinatorial Auctions: From FCC Spectrum to Milgrom–Wilson", module: "./content/lessons/stage6-combinatorial-auctions.js", status: "ready", difficulty: 3, personas: ["builder", "investor", "scholar"] },
        { id: "ad-auctions", title: "广告拍卖：GSP、VCG 与万亿美元的关键词市场", titleEn: "Ad Auctions: GSP, VCG & the Trillion-Dollar Keyword Market", module: "./content/lessons/stage6-ad-auctions.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor"] },
        { id: "auctions-in-practice", title: "实践中的拍卖：国债、IPO、串通与设计失败", titleEn: "Auctions in Practice: Treasuries, IPOs, Collusion & Design Failures", module: "./content/lessons/stage6-auctions-in-practice.js", status: "ready", difficulty: 2, personas: ["founder", "investor", "scholar"] },
      ],
    },
    {
      n: 7, tier: "core", title: "匹配与市场设计", titleEn: "Matching & Market Design",
      blurb: "盖尔–沙普利 · 住院医师与择校 · 肾脏交换 · 罗斯的三原则 · 平台即市场设计者", blurbEn: "Gale–Shapley · Residency matching & school choice · Kidney exchange · Roth's three principles · Platforms as market designers",
      lessons: [
        { id: "gale-shapley", title: "稳定匹配：盖尔–沙普利的延迟接受算法", titleEn: "Stable Matching: The Gale–Shapley Deferred-Acceptance Algorithm", module: "./content/lessons/stage7-gale-shapley.js", status: "ready", difficulty: 2, personas: ["builder", "scholar"] },
        { id: "school-choice", title: "住院医师与择校：罗斯怎么修好一个市场", titleEn: "Residency Matching & School Choice: How Roth Fixed a Market", module: "./content/lessons/stage7-school-choice.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "scholar"] },
        { id: "kidney-exchange", title: "肾脏交换：不能用钱的市场怎么设计", titleEn: "Kidney Exchange: Designing a Market Where Money Is Forbidden", module: "./content/lessons/stage7-kidney-exchange.js", status: "ready", difficulty: 2, personas: ["builder", "scholar"] },
        { id: "market-design-principles", title: "厚度、拥堵与安全：罗斯的市场设计三原则", titleEn: "Thickness, Congestion & Safety: Roth's Three Principles of Market Design", module: "./content/lessons/stage7-market-design-principles.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor"] },
        { id: "platforms-as-designers", title: "平台即市场设计者：Uber、Airbnb 与冷启动", titleEn: "Platforms as Market Designers: Uber, Airbnb & the Cold Start", module: "./content/lessons/stage7-platforms-as-designers.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor"] },
      ],
    },
    {
      n: 8, tier: "core", title: "行为经济学 I：判断与决策", titleEn: "Behavioral Economics I: Judgment & Decision",
      blurb: "有限理性与启发式 · 前景理论 · 框架与心理账户 · 过度自信 · 现时偏差与承诺装置", blurbEn: "Bounded rationality & heuristics · Prospect theory · Framing & mental accounting · Overconfidence · Present bias & commitment devices",
      lessons: [
        { id: "bounded-rationality", title: "有限理性与启发式：西蒙、卡尼曼与特沃斯基", titleEn: "Bounded Rationality & Heuristics: Simon, Kahneman & Tversky", module: "./content/lessons/stage8-bounded-rationality.js", status: "ready", difficulty: 1, personas: ["founder", "builder", "investor", "scholar"] },
        { id: "prospect-theory", title: "前景理论：损失厌恶、参照点与概率加权", titleEn: "Prospect Theory: Loss Aversion, Reference Points & Probability Weighting", module: "./content/lessons/stage8-prospect-theory.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor", "scholar"] },
        { id: "framing-mental-accounting", title: "框架效应与心理账户：同一件事怎么说很重要", titleEn: "Framing & Mental Accounting: How You Say It Matters", module: "./content/lessons/stage8-framing-mental-accounting.js", status: "ready", difficulty: 1, personas: ["founder", "builder", "investor"] },
        { id: "overconfidence", title: "过度自信与规划谬误：为什么项目总是延期", titleEn: "Overconfidence & the Planning Fallacy: Why Projects Always Run Late", module: "./content/lessons/stage8-overconfidence.js", status: "ready", difficulty: 1, personas: ["founder", "builder", "investor"] },
        { id: "present-bias", title: "现时偏差与双曲贴现：明天的我不听今天的我", titleEn: "Present Bias & Hyperbolic Discounting: Tomorrow's Me Won't Listen to Today's Me", module: "./content/lessons/stage8-present-bias.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor", "scholar"] },
      ],
    },
    {
      n: 9, tier: "core", title: "行为经济学 II：社会偏好与行为博弈", titleEn: "Behavioral Economics II: Social Preferences & Behavioral Games",
      blurb: "公平与最后通牒 · 互惠与信任 · k 级推理与量子反应均衡 · 助推与批评 · 复制危机与生态理性", blurbEn: "Fairness & the ultimatum game · Reciprocity & trust · Level-k & quantal response · Nudges & their critics · The replication crisis & ecological rationality",
      lessons: [
        { id: "fairness", title: "公平偏好：最后通牒、独裁者与费尔–施密特", titleEn: "Fairness: Ultimatum, Dictator & Fehr–Schmidt", module: "./content/lessons/stage9-fairness.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "scholar"] },
        { id: "reciprocity-trust", title: "互惠与信任博弈：合作的社会燃料", titleEn: "Reciprocity & the Trust Game: The Social Fuel of Cooperation", module: "./content/lessons/stage9-reciprocity-trust.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "scholar"] },
        { id: "level-k", title: "行为博弈论：k 级推理、认知层级与量子反应均衡", titleEn: "Behavioral Game Theory: Level-k, Cognitive Hierarchy & Quantal Response", module: "./content/lessons/stage9-level-k.js", status: "ready", difficulty: 3, personas: ["builder", "investor", "scholar"] },
        { id: "nudges", title: "助推与选择架构：默认选项的力量与它的批评者", titleEn: "Nudges & Choice Architecture: The Power of Defaults — and the Critics", module: "./content/lessons/stage9-nudges.js", status: "ready", difficulty: 1, personas: ["founder", "builder", "scholar"] },
        { id: "replication-limits", title: "复制危机与生态理性：行为经济学的边界", titleEn: "The Replication Crisis & Ecological Rationality: The Limits of Behavioral Economics", module: "./content/lessons/stage9-replication-limits.js", status: "ready", difficulty: 2, personas: ["investor", "scholar"] },
      ],
    },
    {
      n: 10, tier: "systems", title: "机制设计 II：契约、激励与组织", titleEn: "Mechanism Design II: Contracts, Incentives & Organizations",
      blurb: "霍姆斯特姆的最优契约 · 锦标赛 · 不完全契约与产权 · 企业的边界 · 创业公司的股权与期权设计", blurbEn: "Holmström's optimal contracts · Tournaments · Incomplete contracts & property rights · The boundaries of the firm · Designing startup equity & options",
      lessons: [
        { id: "optimal-contracts", title: "最优契约：霍姆斯特姆的信息量原则与多任务问题", titleEn: "Optimal Contracts: Holmström's Informativeness Principle & the Multitask Problem", module: "./content/lessons/stage10-optimal-contracts.js", status: "ready", difficulty: 3, personas: ["founder", "investor", "scholar"] },
        { id: "tournaments", title: "锦标赛与相对绩效：晋升为什么像拍卖", titleEn: "Tournaments & Relative Performance: Why Promotion Works like an Auction", module: "./content/lessons/stage10-tournaments.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "scholar"] },
        { id: "incomplete-contracts", title: "不完全契约与产权：格罗斯曼–哈特–穆尔", titleEn: "Incomplete Contracts & Property Rights: Grossman–Hart–Moore", module: "./content/lessons/stage10-incomplete-contracts.js", status: "ready", difficulty: 3, personas: ["founder", "investor", "scholar"] },
        { id: "theory-of-firm", title: "企业的边界：科斯、威廉姆森与“为什么不外包一切”", titleEn: "The Boundaries of the Firm: Coase, Williamson & 'Why Not Outsource Everything'", module: "./content/lessons/stage10-theory-of-firm.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor", "scholar"] },
        { id: "startup-equity", title: "创业公司的激励设计：股权、归属、期权与清算优先", titleEn: "Startup Incentive Design: Equity, Vesting, Options & Liquidation Preferences", module: "./content/lessons/stage10-startup-equity.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor"] },
      ],
    },
    {
      n: 11, tier: "systems", title: "产业组织与竞争策略", titleEn: "Industrial Organization & Competitive Strategy",
      blurb: "古诺、伯特兰与斯塔克伯格 · 进入威慑与沉没成本 · 价格歧视与版本化 · 平台竞争与双边市场 · 用博弈论读波特与合作竞争", blurbEn: "Cournot, Bertrand & Stackelberg · Entry deterrence & sunk costs · Price discrimination & versioning · Platform competition & two-sided markets · Porter & co-opetition through game theory",
      lessons: [
        { id: "oligopoly-models", title: "寡头三模型：古诺、伯特兰与斯塔克伯格", titleEn: "Three Oligopoly Models: Cournot, Bertrand & Stackelberg", module: "./content/lessons/stage11-oligopoly-models.js", status: "ready", difficulty: 2, personas: ["founder", "investor", "scholar"] },
        { id: "entry-deterrence", title: "进入威慑：沉没成本、产能过剩与限制性定价", titleEn: "Entry Deterrence: Sunk Costs, Excess Capacity & Limit Pricing", module: "./content/lessons/stage11-entry-deterrence.js", status: "ready", difficulty: 2, personas: ["founder", "investor", "scholar"] },
        { id: "price-discrimination", title: "价格歧视与版本化：让每个人付他愿付的价", titleEn: "Price Discrimination & Versioning: Charging Each Person What They'll Pay", module: "./content/lessons/stage11-price-discrimination.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor"] },
        { id: "platform-competition", title: "平台竞争与双边市场：罗歇–梯若尔与先有鸡还是先有蛋", titleEn: "Platform Competition & Two-Sided Markets: Rochet–Tirole & the Chicken-and-Egg", module: "./content/lessons/stage11-platform-competition.js", status: "ready", difficulty: 3, personas: ["founder", "builder", "investor", "scholar"] },
        { id: "strategy-frameworks", title: "用博弈论读战略：波特五力、价值网与合作竞争", titleEn: "Strategy through Game Theory: Porter's Five Forces, the Value Net & Co-opetition", module: "./content/lessons/stage11-strategy-frameworks.js", status: "ready", difficulty: 2, personas: ["founder", "investor"] },
      ],
    },
    {
      n: 12, tier: "systems", title: "集体行动、投票与制度", titleEn: "Collective Action, Voting & Institutions",
      blurb: "公共品与搭便车 · 公地悲剧与奥斯特罗姆 · 投票规则与社会选择 · 寻租与公共选择 · 制度即均衡", blurbEn: "Public goods & free riding · The tragedy of the commons & Ostrom · Voting rules & social choice · Rent-seeking & public choice · Institutions as equilibria",
      lessons: [
        { id: "public-goods", title: "公共品与搭便车：奥尔森的集体行动逻辑", titleEn: "Public Goods & Free Riding: Olson's Logic of Collective Action", module: "./content/lessons/stage12-public-goods.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "scholar"] },
        { id: "commons-ostrom", title: "公地悲剧与奥斯特罗姆：社区如何自己治理", titleEn: "The Tragedy of the Commons & Ostrom: How Communities Govern Themselves", module: "./content/lessons/stage12-commons-ostrom.js", status: "ready", difficulty: 2, personas: ["builder", "scholar"] },
        { id: "voting-social-choice", title: "投票规则与社会选择：孔多塞、中位选民与二次方投票", titleEn: "Voting Rules & Social Choice: Condorcet, the Median Voter & Quadratic Voting", module: "./content/lessons/stage12-voting-social-choice.js", status: "ready", difficulty: 2, personas: ["builder", "scholar"] },
        { id: "rent-seeking", title: "寻租与公共选择：布坎南、塔洛克与政治的博弈", titleEn: "Rent-Seeking & Public Choice: Buchanan, Tullock & the Game of Politics", module: "./content/lessons/stage12-rent-seeking.js", status: "ready", difficulty: 2, personas: ["investor", "scholar"] },
        { id: "institutions-equilibria", title: "制度即均衡：格雷夫、诺思与“游戏规则”", titleEn: "Institutions as Equilibria: Greif, North & the Rules of the Game", module: "./content/lessons/stage12-institutions-equilibria.js", status: "ready", difficulty: 3, personas: ["founder", "scholar"] },
      ],
    },
    {
      n: 13, tier: "systems", title: "三副眼镜的对话：批评与综合", titleEn: "The Three Lenses in Dialogue: Critiques & Syntheses",
      blurb: "真有人玩纳什吗 · 行为机制设计与威尔逊准则 · 哈耶克对机制设计的批评 · 芝加哥 vs 塞勒 · 企业家即博弈设计者", blurbEn: "Does anyone play Nash? · Behavioral mechanism design & the Wilson doctrine · The Hayekian critique of mechanism design · Chicago vs Thaler · The entrepreneur as game designer",
      lessons: [
        { id: "does-anyone-play-nash", title: "真有人玩纳什吗：实验证据与认识论基础", titleEn: "Does Anyone Actually Play Nash? Experimental Evidence & Epistemic Foundations", module: "./content/lessons/stage13-does-anyone-play-nash.js", status: "ready", difficulty: 3, personas: ["investor", "scholar"] },
        { id: "behavioral-mechanism-design", title: "行为机制设计：为真人而非理性人设计规则", titleEn: "Behavioral Mechanism Design: Rules for Real People, Not Rational Agents", module: "./content/lessons/stage13-behavioral-mechanism-design.js", status: "ready", difficulty: 3, personas: ["founder", "builder", "scholar"] },
        { id: "hayek-critique", title: "哈耶克对机制设计的批评：知识问题与计算的边界", titleEn: "The Hayekian Critique of Mechanism Design: The Knowledge Problem & the Limits of Computation", module: "./content/lessons/stage13-hayek-critique.js", status: "ready", difficulty: 3, personas: ["founder", "investor", "scholar"] },
        { id: "chicago-vs-thaler", title: "理性 vs 行为：贝克尔、芝加哥与塞勒的三十年之争", titleEn: "Rational vs Behavioral: Becker, Chicago & Thaler's Thirty-Year Fight", module: "./content/lessons/stage13-chicago-vs-thaler.js", status: "ready", difficulty: 2, personas: ["investor", "scholar"] },
        { id: "entrepreneur-as-designer", title: "企业家即博弈设计者：三副眼镜的第一性综合", titleEn: "The Entrepreneur as Game Designer: A First-Principles Synthesis of the Three Lenses", module: "./content/lessons/stage13-entrepreneur-as-designer.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor"] },
      ],
    },
    {
      n: 14, tier: "mastery", title: "读原著：核心文本精读", titleEn: "Reading the Canon",
      blurb: "冯·诺依曼–摩根斯坦与纳什 · 谢林《冲突的战略》 · 迈尔森与米尔格罗姆 · 卡尼曼与塞勒 · 罗斯与当代教科书地图", blurbEn: "Von Neumann–Morgenstern & Nash · Schelling's Strategy of Conflict · Myerson & Milgrom · Kahneman & Thaler · Roth & the map of modern textbooks",
      lessons: [
        { id: "read-vnm-nash", title: "从《博弈论与经济行为》到纳什的两页纸", titleEn: "From Theory of Games and Economic Behavior to Nash's Two Pages", module: "./content/lessons/stage14-read-vnm-nash.js", status: "ready", difficulty: 3, personas: ["scholar"] },
        { id: "read-schelling", title: "谢林《冲突的战略》：把博弈论变成社会科学", titleEn: "Schelling's The Strategy of Conflict: Turning Game Theory into Social Science", module: "./content/lessons/stage14-read-schelling.js", status: "ready", difficulty: 2, personas: ["founder", "investor", "scholar"] },
        { id: "read-myerson-milgrom", title: "迈尔森《博弈论》与米尔格罗姆《拍卖理论的应用》", titleEn: "Myerson's Game Theory & Milgrom's Putting Auction Theory to Work", module: "./content/lessons/stage14-read-myerson-milgrom.js", status: "ready", difficulty: 3, personas: ["builder", "scholar"] },
        { id: "read-kahneman-thaler", title: "《思考，快与慢》与《错误的行为》：行为经济学的两部自传", titleEn: "Thinking, Fast and Slow & Misbehaving: Two Autobiographies of Behavioral Economics", module: "./content/lessons/stage14-read-kahneman-thaler.js", status: "ready", difficulty: 1, personas: ["founder", "investor", "scholar"] },
        { id: "read-roth-textbooks", title: "罗斯《共享经济》与教科书地图：奥斯本、富登伯格–梯若尔、克雷普斯", titleEn: "Roth's Who Gets What and Why & the Textbook Map: Osborne, Fudenberg–Tirole, Kreps", module: "./content/lessons/stage14-read-roth-textbooks.js", status: "ready", difficulty: 2, personas: ["builder", "scholar"] },
      ],
    },
    {
      n: 15, tier: "mastery", title: "案例：用三副眼镜看历史", titleEn: "Cases: History through Three Lenses",
      blurb: "古巴导弹危机 · FCC 频谱拍卖 · 2008 的激励与行为 · Google 广告拍卖 · 住院医师与择校改革 · 卡特尔的兴衰", blurbEn: "The Cuban missile crisis · FCC spectrum auctions · 2008 through incentives & behavior · Google's ad auction · Residency & school-choice reforms · The rise and fall of cartels",
      lessons: [
        { id: "case-cuban-missile", title: "案例：古巴导弹危机——边缘政策与核威慑", titleEn: "Case: The Cuban Missile Crisis — Brinkmanship & Nuclear Deterrence", module: "./content/lessons/stage15-case-cuban-missile.js", status: "ready", difficulty: 2, personas: ["founder", "scholar"] },
        { id: "case-fcc-spectrum", title: "案例：FCC 频谱拍卖 1994–2017——经济学家的最大实验", titleEn: "Case: FCC Spectrum Auctions 1994–2017 — Economists' Biggest Experiment", module: "./content/lessons/stage15-case-fcc-spectrum.js", status: "ready", difficulty: 2, personas: ["builder", "investor", "scholar"] },
        { id: "case-2008-incentives", title: "案例：2008——评级博弈、道德风险与羊群", titleEn: "Case: 2008 — Ratings Games, Moral Hazard & Herding", module: "./content/lessons/stage15-case-2008-incentives.js", status: "ready", difficulty: 2, personas: ["investor", "scholar"] },
        { id: "case-google-ads", title: "案例：Google 广告拍卖——一个机制怎么养活一家公司", titleEn: "Case: Google's Ad Auction — How One Mechanism Feeds a Company", module: "./content/lessons/stage15-case-google-ads.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor"] },
        { id: "case-matching-reforms", title: "案例：从 NRMP 到纽约择校——市场设计的落地", titleEn: "Case: From the NRMP to New York School Choice — Market Design on the Ground", module: "./content/lessons/stage15-case-matching-reforms.js", status: "ready", difficulty: 2, personas: ["builder", "scholar"] },
        { id: "case-cartels", title: "案例：OPEC、航空与加密矿池——卡特尔的兴衰", titleEn: "Case: OPEC, Airlines & Crypto Mining Pools — The Rise and Fall of Cartels", module: "./content/lessons/stage15-case-cartels.js", status: "ready", difficulty: 2, personas: ["founder", "investor", "scholar"] },
      ],
    },
    {
      n: 16, tier: "mastery", title: "策略设计师的工具箱", titleEn: "The Strategy Designer's Toolkit",
      blurb: "五步建模法 · 徒手解博弈 · 机制设计检查单 · 实验与 A/B 测试 · 常见错误 · 速查表", blurbEn: "The five-step modeling method · Solving games by hand · The mechanism-design checklist · Experiments & A/B tests · Common mistakes · Cheat sheet",
      lessons: [
        { id: "five-step-modeling", title: "五步建模法：把任何局势变成一个博弈", titleEn: "The Five-Step Method: Turn Any Situation into a Game", module: "./content/lessons/stage16-five-step-modeling.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor", "scholar"] },
        { id: "solving-by-hand", title: "徒手解博弈：最优反应、博弈树与混合策略计算", titleEn: "Solving Games by Hand: Best Responses, Game Trees & Mixed-Strategy Calculations", module: "./content/lessons/stage16-solving-by-hand.js", status: "ready", difficulty: 2, personas: ["builder", "scholar"] },
        { id: "mechanism-checklist", title: "机制设计检查单：激励相容、参与、效率、预算与稳健", titleEn: "The Mechanism-Design Checklist: IC, IR, Efficiency, Budget & Robustness", module: "./content/lessons/stage16-mechanism-checklist.js", status: "ready", difficulty: 2, personas: ["founder", "builder"] },
        { id: "experiments-ab", title: "实验与 A/B 测试：像行为经济学家一样验证", titleEn: "Experiments & A/B Tests: Validate like a Behavioral Economist", module: "./content/lessons/stage16-experiments-ab.js", status: "ready", difficulty: 2, personas: ["founder", "builder"] },
        { id: "common-mistakes", title: "常见错误：假设理性、忽视信息结构与过度拟合轶事", titleEn: "Common Mistakes: Assuming Rationality, Ignoring Information Structure & Overfitting Anecdotes", module: "./content/lessons/stage16-common-mistakes.js", status: "ready", difficulty: 2, personas: ["founder", "investor", "scholar"] },
        { id: "cheat-sheet", title: "附录：概念、人物、年份与定理速查表", titleEn: "Appendix: Concepts, People, Dates & Theorems Cheat Sheet", module: "./content/lessons/stage16-cheat-sheet.js", status: "ready", difficulty: 1, personas: ["founder", "builder", "investor", "scholar"] },
      ],
    },
    {
      n: 17, tier: "newera", title: "平台、网络与新经济博弈", titleEn: "Platforms, Networks & New-Economy Games",
      blurb: "声誉系统即机制 · 动态定价与算法定价 · 注意力拍卖与推荐 · 零工经济的激励 · 订阅与行为定价", blurbEn: "Reputation systems as mechanisms · Dynamic & algorithmic pricing · Attention auctions & recommendation · Gig-economy incentives · Subscriptions & behavioral pricing",
      lessons: [
        { id: "reputation-systems", title: "评分与声誉系统：平台怎么让陌生人互信", titleEn: "Ratings & Reputation Systems: How Platforms Make Strangers Trust", module: "./content/lessons/stage17-reputation-systems.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor"] },
        { id: "dynamic-pricing", title: "动态定价与算法定价：峰时溢价、公平感与默契合谋", titleEn: "Dynamic & Algorithmic Pricing: Surge, Fairness Perceptions & Tacit Collusion", module: "./content/lessons/stage17-dynamic-pricing.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor"] },
        { id: "attention-auctions", title: "注意力拍卖：推荐系统是一场谁在出价的博弈", titleEn: "Attention Auctions: Recommendation as a Game of Who Is Bidding", module: "./content/lessons/stage17-attention-auctions.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "scholar"] },
        { id: "gig-incentives", title: "零工经济的激励设计：奖金、排名与算法管理", titleEn: "Gig-Economy Incentive Design: Bonuses, Rankings & Algorithmic Management", module: "./content/lessons/stage17-gig-incentives.js", status: "ready", difficulty: 2, personas: ["founder", "builder"] },
        { id: "behavioral-pricing", title: "订阅、免费增值与行为定价：默认、锚定与诱饵", titleEn: "Subscriptions, Freemium & Behavioral Pricing: Defaults, Anchors & Decoys", module: "./content/lessons/stage17-behavioral-pricing.js", status: "ready", difficulty: 1, personas: ["founder", "builder", "investor"] },
      ],
    },
    {
      n: 18, tier: "newera", title: "加密经济学：写进代码的机制", titleEn: "Crypto-Economics: Mechanisms Written in Code",
      blurb: "共识即博弈 · 代币与治理设计 · AMM、清算与 MEV 拍卖 · DAO 与女巫攻击 · 挂钩博弈与银行挤兑", blurbEn: "Consensus as a game · Token & governance design · AMMs, liquidations & MEV auctions · DAOs & Sybil attacks · Peg games & bank runs",
      lessons: [
        { id: "consensus-as-game", title: "共识即博弈：中本聪的激励设计与权益证明", titleEn: "Consensus as a Game: Satoshi's Incentive Design & Proof of Stake", module: "./content/lessons/stage18-consensus-as-game.js", status: "ready", difficulty: 2, personas: ["builder", "investor", "scholar"] },
        { id: "token-governance", title: "代币与治理设计：投票、二次方资助与激励错配", titleEn: "Token & Governance Design: Voting, Quadratic Funding & Misaligned Incentives", module: "./content/lessons/stage18-token-governance.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor"] },
        { id: "amm-mev", title: "AMM、清算与 MEV：链上的做市商、拍卖与抢跑", titleEn: "AMMs, Liquidations & MEV: On-Chain Market Makers, Auctions & Front-Running", module: "./content/lessons/stage18-amm-mev.js", status: "ready", difficulty: 3, personas: ["builder", "investor"] },
        { id: "dao-sybil", title: "DAO、集体行动与女巫攻击：没有身份的机制设计", titleEn: "DAOs, Collective Action & Sybil Attacks: Mechanism Design without Identity", module: "./content/lessons/stage18-dao-sybil.js", status: "ready", difficulty: 3, personas: ["builder", "scholar"] },
        { id: "peg-games", title: "挂钩博弈与银行挤兑：戴蒙德–迪布维格与 Terra 的崩溃", titleEn: "Peg Games & Bank Runs: Diamond–Dybvig & the Collapse of Terra", module: "./content/lessons/stage18-peg-games.js", status: "ready", difficulty: 2, personas: ["investor", "builder", "scholar"] },
      ],
    },
    {
      n: 19, tier: "newera", title: "AI 时代的博弈、机制与行为", titleEn: "Games, Mechanisms & Behavior in the AI Era",
      blurb: "LLM 智能体即玩家与算法合谋 · 为 AI 设计机制 · 算力与 LLM 广告拍卖 · 人机行为 · AI 去偏还是超助推 · 信息不对称塌缩后的创业策略", blurbEn: "LLM agents as players & algorithmic collusion · Mechanism design for AI · Compute & LLM ad auctions · Human–AI behavior · AI as debiaser or hypernudge · Founder strategy after information asymmetry collapses",
      lessons: [
        { id: "ai-agents-players", title: "AI 智能体即玩家：多智能体博弈、谈判与算法合谋", titleEn: "AI Agents as Players: Multi-Agent Games, Negotiation & Algorithmic Collusion", module: "./content/lessons/stage19-ai-agents-players.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor", "scholar"] },
        { id: "mechanism-design-for-ai", title: "为 AI 设计机制：数据市场、RLHF 与对齐即委托代理", titleEn: "Mechanism Design for AI: Data Markets, RLHF & Alignment as Principal–Agent", module: "./content/lessons/stage19-mechanism-design-for-ai.js", status: "ready", difficulty: 3, personas: ["builder", "scholar"] },
        { id: "compute-llm-auctions", title: "算力拍卖与 LLM 广告拍卖：为生成内容定价", titleEn: "Compute Auctions & LLM Ad Auctions: Pricing Generated Content", module: "./content/lessons/stage19-compute-llm-auctions.js", status: "ready", difficulty: 3, personas: ["builder", "investor"] },
        { id: "human-ai-behavior", title: "人机行为：自动化偏差、锚定 AI 与信任的校准", titleEn: "Human–AI Behavior: Automation Bias, Anchoring on AI & Calibrating Trust", module: "./content/lessons/stage19-human-ai-behavior.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "scholar"] },
        { id: "ai-debias-hypernudge", title: "AI 去偏还是超助推：行为经济学的新战场", titleEn: "AI as Debiaser or Hypernudge: Behavioral Economics' New Battleground", module: "./content/lessons/stage19-ai-debias-hypernudge.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "scholar"] },
        { id: "founder-strategy-ai", title: "信息不对称塌缩之后：AI 时代的创业第一性策略", titleEn: "After Information Asymmetry Collapses: First-Principles Founder Strategy in the AI Era", module: "./content/lessons/stage19-founder-strategy-ai.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor"] },
      ],
    },
    {
      n: "∞", tier: "infinity", title: "之后去哪：成为策略设计师", titleEn: "Where It Goes: Becoming a Strategy Designer",
      blurb: "未解问题与前沿 · 你的机会 · 毕业设计：亲手设计一个机制", blurbEn: "Open problems & frontiers · Your opportunities · Capstone: design a mechanism by hand",
      lessons: [
        { id: "open-problems", title: "未解问题与前沿：稳健机制、行为设计与 AI–AI 均衡", titleEn: "Open Problems & Frontiers: Robust Mechanisms, Behavioral Design & AI–AI Equilibria", module: "./content/lessons/stageInf-open-problems.js", status: "ready", difficulty: 3, personas: ["builder", "scholar"] },
        { id: "your-opportunities", title: "你的机会：研究、创业、投资与产品的切入点", titleEn: "Your Opportunities: Research, Building, Investing & Product", module: "./content/lessons/stageInf-your-opportunities.js", status: "ready", difficulty: 2, personas: ["founder", "builder", "investor", "scholar"] },
        { id: "capstone", title: "毕业设计：亲手分析一个局势、设计一个机制", titleEn: "Capstone: Analyze a Situation & Design a Mechanism by Hand", module: "./content/lessons/stageInf-capstone.js", status: "ready", difficulty: 3, personas: ["founder", "builder", "investor", "scholar"] },
      ],
    },
  ],
};
