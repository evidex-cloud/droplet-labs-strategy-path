// 交互演示：阅读路径规划器——选身份、数学舒适度、每周小时数、周数与兴趣方向，
// 从约 40 本书/论文的数据库里贪心排出一份逐周读书计划（难度 ≤ 舒适度 + 1；基础先于进阶；总小时不超预算），
// 画出阶段覆盖带、难度曲线，并给一张可复制的“断言账本”模板。
import { lineChart, chartBlock } from "./_chart.js";

// ---- 数据：title [zh, en]，diff 1–5，hours = 核心章节的阅读小时，tags: gt/mech/match/beh/ai，st = 对应阶段，
//      tier 0 入门 / 1 第一本严谨书 / 2 进阶 / 3 研究参考；p = 与四种身份的相关度 0–2；core = 人人先读；
//      req = 若这本书比你的舒适度更难，需要计划里先有其中一本（备选组）。
const TEXTS = [
  { id: "roth-wgww", t: ["罗斯《共享经济》(Who Gets What — and Why, 2015)", "Roth, Who Gets What — and Why (2015)"], diff: 1, hours: 8, tags: ["match", "mech"], st: [7, 15], tier: 0, core: true, p: { founder: 2, builder: 2, investor: 1, scholar: 1 }, why: ["市场设计最好的入口：每章一个诊断 + 一个修法", "The best door into market design: each chapter is a diagnosis plus a fix"] },
  { id: "kreps-gtem", t: ["克雷普斯《博弈论与经济建模》(1990)", "Kreps, Game Theory and Economic Modelling (1990)"], diff: 2, hours: 6, tags: ["gt"], st: [13, 16], tier: 0, core: true, p: { founder: 2, builder: 2, investor: 2, scholar: 2 }, why: ["一本短而智慧的书：博弈论能做什么、不能做什么", "Short and wise: what game theory can and cannot do"] },
  { id: "dixit", t: ["迪克西特–奈尔伯夫《策略思维》(The Art of Strategy, 2008)", "Dixit & Nalebuff, The Art of Strategy (2008)"], diff: 1, hours: 12, tags: ["gt"], st: [1, 2, 3], tier: 0, p: { founder: 2, builder: 1, investor: 2, scholar: 0 }, why: ["零数学、全直觉；把阶段 1–3 讲成故事", "Zero math, all intuition; Stages 1–3 as stories"] },
  { id: "schelling", t: ["谢林《冲突的战略》(1960)", "Schelling, The Strategy of Conflict (1960)"], diff: 2, hours: 15, tags: ["gt"], st: [2, 14, 15], tier: 0, p: { founder: 1, builder: 0, investor: 1, scholar: 2 }, why: ["聚焦点、承诺与威慑的原著", "The original on focal points, commitment and deterrence"] },
  { id: "matchmakers", t: ["埃文斯–施马兰西《撮合者》(Matchmakers, 2016)", "Evans & Schmalensee, Matchmakers (2016)"], diff: 1, hours: 8, tags: ["match"], st: [11, 17], tier: 0, p: { founder: 1, builder: 2, investor: 2, scholar: 0 }, why: ["双边平台的商业版读本，配阶段 11.4 与 17", "The business reader on two-sided platforms, for Stages 11.4 and 17"] },
  { id: "roth-2002", t: ["罗斯 2002《作为工程师的经济学家》(Econometrica)", "Roth (2002), 'The Economist as Engineer', Econometrica"], diff: 2, hours: 3, tags: ["match", "mech"], st: [7, 13], tier: 0, p: { founder: 1, builder: 2, investor: 0, scholar: 2 }, why: ["市场设计的方法论宣言：理论 + 实验 + 计算", "The methodological manifesto of market design: theory, experiments, computation"] },
  { id: "roth-2008", t: ["罗斯 2008《我们从市场设计学到了什么》", "Roth (2008), 'What Have We Learned from Market Design?'"], diff: 2, hours: 3, tags: ["match"], st: [7], tier: 0, p: { founder: 2, builder: 1, investor: 1, scholar: 2 }, why: ["厚度、拥堵、安全三原则的学术版", "The academic version of thickness, congestion and safety"] },
  { id: "roth-1984", t: ["罗斯 1984《住院医师市场的演化》(JPE)", "Roth (1984), 'The Evolution of the Labor Market for Medical Interns and Residents', JPE"], diff: 3, hours: 4, tags: ["match"], st: [7, 15], tier: 1, p: { founder: 0, builder: 1, investor: 0, scholar: 2 }, why: ["发现 NRMP 其实就是延迟接受算法的那篇", "The paper that discovered the NRMP was deferred acceptance all along"] },
  { id: "rsu-2004", t: ["罗斯–索恩梅兹–云韦尔 2004《肾脏交换》(QJE)", "Roth, Sönmez & Ünver (2004), 'Kidney Exchange', QJE"], diff: 4, hours: 5, tags: ["match"], st: [7], tier: 2, p: { founder: 0, builder: 1, investor: 0, scholar: 2 }, why: ["不能用钱的市场怎么设计——原始论文", "Designing a market where money is forbidden, the original paper"] },
  { id: "osborne", t: ["奥斯本《博弈论导论》(2004)", "Osborne, An Introduction to Game Theory (2004)"], diff: 3, hours: 30, tags: ["gt"], st: [1, 2, 3, 4], tier: 1, p: { founder: 1, builder: 2, investor: 1, scholar: 2 }, why: ["最好的第一本严谨教材；核心章 1–7、14", "The best first rigorous text; core chapters 1–7 and 14"] },
  { id: "gibbons", t: ["吉本斯《面向应用经济学家的博弈论》(1992)", "Gibbons, Game Theory for Applied Economists (1992)"], diff: 3, hours: 18, tags: ["gt"], st: [1, 2, 3, 4], tier: 1, p: { founder: 1, builder: 1, investor: 1, scholar: 1 }, why: ["短；“静态/动态 × 完全/不完全信息”四格地图", "Short; the four-box map (static/dynamic × complete/incomplete information)"] },
  { id: "tadelis", t: ["塔德利斯《博弈论导论》(2013)", "Tadelis, Game Theory: An Introduction (2013)"], diff: 3, hours: 30, tags: ["gt", "mech"], st: [1, 2, 3, 4, 5], tier: 1, p: { founder: 1, builder: 2, investor: 0, scholar: 1 }, why: ["习题多、覆盖到机制设计入门", "Plenty of exercises, reaches an introduction to mechanism design"] },
  { id: "klemperer", t: ["克伦佩勒《拍卖：理论与实践》(2004，可免费在线阅读)", "Klemperer, Auctions: Theory and Practice (2004, free online)"], diff: 3, hours: 14, tags: ["mech"], st: [6, 15], tier: 1, p: { founder: 1, builder: 1, investor: 2, scholar: 1 }, why: ["拍卖理论最好的综述 + 3G 拍卖实战", "The best survey of auction theory plus the 3G auctions in practice"] },
  { id: "haeringer", t: ["海林格《市场设计：拍卖与匹配》(2018)", "Haeringer, Market Design: Auctions and Matching (2018)"], diff: 3, hours: 22, tags: ["match", "mech"], st: [6, 7], tier: 1, p: { founder: 1, builder: 2, investor: 1, scholar: 1 }, why: ["把拍卖和匹配放进同一本教材的入门书", "The introductory text that puts auctions and matching under one roof"] },
  { id: "roughgarden", t: ["拉夫加登《算法博弈论二十讲》(2016)", "Roughgarden, Twenty Lectures on Algorithmic Game Theory (2016)"], diff: 3, hours: 22, tags: ["mech", "ai"], st: [5, 6, 19], tier: 1, p: { founder: 0, builder: 2, investor: 0, scholar: 1 }, why: ["为计算机人写的机制设计：从 VCG 到无悔学习", "Mechanism design for computer scientists: VCG to no-regret learning"] },
  { id: "camerer", t: ["卡梅勒《行为博弈论》(2003)", "Camerer, Behavioral Game Theory (2003)"], diff: 3, hours: 28, tags: ["beh", "gt"], st: [9, 13], tier: 1, p: { founder: 1, builder: 1, investor: 1, scholar: 2 }, why: ["阶段 9.3 的参考书：真人怎么玩博弈的数据大全", "The reference for Stage 9.3: the data on how real people play games"] },
  { id: "kt-2000", t: ["卡尼曼–特沃斯基编《选择、价值与框架》(2000)", "Kahneman & Tversky (eds.), Choices, Values, and Frames (2000)"], diff: 3, hours: 22, tags: ["beh"], st: [8], tier: 1, p: { founder: 0, builder: 1, investor: 1, scholar: 2 }, why: ["前景理论的论文合集：读原文而不是读转述", "The collected prospect-theory papers: originals, not retellings"] },
  { id: "tfs", t: ["卡尼曼《思考，快与慢》(2011)", "Kahneman, Thinking, Fast and Slow (2011)"], diff: 1, hours: 14, tags: ["beh"], st: [8, 14], tier: 0, p: { founder: 1, builder: 1, investor: 2, scholar: 1 }, why: ["判断与决策的自传式导览（阶段 14.4）", "The autobiographical tour of judgment and decision (Stage 14.4)"] },
  { id: "misbehaving", t: ["塞勒《错误的行为》(2015)", "Thaler, Misbehaving (2015)"], diff: 1, hours: 12, tags: ["beh"], st: [8, 13, 14], tier: 0, p: { founder: 1, builder: 1, investor: 2, scholar: 1 }, why: ["行为经济学怎么打赢芝加哥的三十年", "How behavioral economics won its thirty-year fight with Chicago"] },
  { id: "nudge", t: ["塞勒–桑斯坦《助推》(2008)", "Thaler & Sunstein, Nudge (2008)"], diff: 1, hours: 10, tags: ["beh"], st: [9, 17], tier: 0, p: { founder: 1, builder: 2, investor: 0, scholar: 1 }, why: ["选择架构的原著；读完再读它的批评者", "The original on choice architecture; read its critics next"] },
  { id: "gigerenzer", t: ["吉仁泽《适者生存的理性》(Rationality for Mortals, 2008)", "Gigerenzer, Rationality for Mortals (2008)"], diff: 2, hours: 10, tags: ["beh"], st: [9], tier: 0, p: { founder: 1, builder: 1, investor: 1, scholar: 2 }, why: ["反传统：启发式不是缺陷而是生态理性（阶段 9.5）", "The counter-tradition: heuristics as ecological rationality, not defects (Stage 9.5)"] },
  { id: "wilkinson", t: ["威尔金森–克拉斯《行为经济学导论》(第 3 版 2017)", "Wilkinson & Klaes, An Introduction to Behavioral Economics (3rd ed., 2017)"], diff: 2, hours: 28, tags: ["beh"], st: [8, 9], tier: 1, p: { founder: 0, builder: 1, investor: 1, scholar: 2 }, why: ["系统的本科级教材，比科普书多一层模型", "A systematic undergraduate text, one layer of models above the popular books"] },
  { id: "voltage", t: ["李斯特《电压效应》(The Voltage Effect, 2022)", "List, The Voltage Effect (2022)"], diff: 1, hours: 8, tags: ["beh"], st: [16], tier: 0, p: { founder: 1, builder: 2, investor: 1, scholar: 0 }, why: ["实验能不能放大？阶段 16.4 的必读", "Do experiments scale? Required for Stage 16.4"] },
  { id: "parkes", t: ["帕克斯–韦尔曼 2015《经济推理与人工智能》(Science)", "Parkes & Wellman (2015), 'Economic Reasoning and Artificial Intelligence', Science"], diff: 2, hours: 2, tags: ["ai", "mech"], st: [19], tier: 0, p: { founder: 1, builder: 2, investor: 1, scholar: 1 }, why: ["“机器经济人”：AI 时代博弈论的两页地图", "'Machina economicus': a two-page map of game theory in the AI era"] },
  { id: "calvano", t: ["卡尔瓦诺等 2020《人工智能、算法定价与合谋》(AER)", "Calvano, Calzolari, Denicolò & Pastorello (2020), 'Artificial Intelligence, Algorithmic Pricing, and Collusion', AER"], diff: 3, hours: 3, tags: ["ai", "gt"], st: [17, 19], tier: 1, p: { founder: 1, builder: 2, investor: 1, scholar: 2 }, why: ["算法自己学会不降价——读方法，再读它的批评者", "Algorithms that learn not to cut prices; read the method, then its critics"] },
  { id: "or", t: ["奥斯本–鲁宾斯坦《博弈论教程》(1994，可免费下载)", "Osborne & Rubinstein, A Course in Game Theory (1994, free online)"], diff: 4, hours: 14, tags: ["gt"], st: [1, 2, 3, 4, 5, 13], tier: 2, req: [["osborne", "gibbons", "tadelis"]], p: { founder: 1, builder: 2, investor: 1, scholar: 2 }, why: ["简洁而深；先读第 1–4、6 章（约 100 页），第 5 章“知识”留到阶段 13", "Concise and deep; read chapters 1–4 and 6 first (roughly 100 pages), leave chapter 5 on knowledge for Stage 13"] },
  { id: "borgers", t: ["伯格斯《机制设计理论导论》(2015)", "Börgers, An Introduction to the Theory of Mechanism Design (2015)"], diff: 4, hours: 8, tags: ["mech"], st: [5, 6, 16], tier: 2, req: [["osborne", "gibbons", "tadelis", "or"]], p: { founder: 2, builder: 2, investor: 1, scholar: 2 }, why: ["干净、短：第 1–3 章（甄别、占优策略、贝叶斯机制）就是阶段 5 的证明", "Clean and short: chapters 1–3 (screening, dominant strategies, Bayesian mechanisms) are the proofs behind Stage 5"] },
  { id: "mwg23", t: ["马斯–科莱尔、温斯顿、格林《微观经济理论》第 23 章 (1995)", "Mas-Colell, Whinston & Green, Microeconomic Theory, ch. 23 (1995)"], diff: 4, hours: 12, tags: ["mech"], st: [5], tier: 2, req: [["osborne", "gibbons", "tadelis", "or"]], p: { founder: 0, builder: 1, investor: 0, scholar: 2 }, why: ["研究生标准教材里的机制设计一章", "The mechanism-design chapter of the standard graduate text"] },
  { id: "krishna", t: ["克里希纳《拍卖理论》(第 2 版 2010)", "Krishna, Auction Theory (2nd ed., 2010)"], diff: 4, hours: 26, tags: ["mech"], st: [6, 15], tier: 2, req: [["osborne", "gibbons", "tadelis", "or"]], p: { founder: 0, builder: 1, investor: 1, scholar: 2 }, why: ["拍卖理论最干净的教科书推导", "The cleanest textbook derivations in auction theory"] },
  { id: "milgrom", t: ["米尔格罗姆《拍卖理论的应用》(2004)", "Milgrom, Putting Auction Theory to Work (2004)"], diff: 4, hours: 26, tags: ["mech"], st: [6, 14, 15], tier: 2, req: [["klemperer", "krishna", "or"]], p: { founder: 1, builder: 1, investor: 1, scholar: 2 }, why: ["从理论到 FCC：阶段 14.3 精读的那本", "From theory to the FCC: the book read closely in Stage 14.3"] },
  { id: "roth-sot", t: ["罗斯–索托马约尔《双边匹配》(1990)", "Roth & Sotomayor, Two-Sided Matching (1990)"], diff: 4, hours: 24, tags: ["match"], st: [7], tier: 2, req: [["osborne", "gibbons", "tadelis", "or", "haeringer"]], p: { founder: 0, builder: 1, investor: 0, scholar: 2 }, why: ["匹配理论的圣经：稳定性、格结构与策略性", "The matching bible: stability, lattice structure, strategy"] },
  { id: "handbook-md", t: ["武尔坎、罗斯、尼曼编《市场设计手册》(2013，选读)", "Vulkan, Roth & Neeman (eds.), Handbook of Market Design (2013, selected chapters)"], diff: 4, hours: 20, tags: ["match", "mech"], st: [7, 15, 17], tier: 2, req: [["roth-wgww"]], p: { founder: 1, builder: 1, investor: 1, scholar: 2 }, why: ["一线设计者写的案例与理论综述", "Cases and surveys written by the practitioners themselves"] },
  { id: "agt", t: ["尼桑、拉夫加登、塔多斯、瓦齐拉尼编《算法博弈论》(2007，可免费在线阅读)", "Nisan, Roughgarden, Tardos & Vazirani (eds.), Algorithmic Game Theory (2007, free online)"], diff: 4, hours: 30, tags: ["mech", "ai"], st: [6, 19], tier: 2, req: [["roughgarden", "or", "osborne"]], p: { founder: 0, builder: 2, investor: 0, scholar: 1 }, why: ["计算视角的参考书：复杂度、在线机制、广告拍卖", "The computational reference: complexity, online mechanisms, ad auctions"] },
  { id: "kreps-course", t: ["克雷普斯《微观经济理论教程》(1990)", "Kreps, A Course in Microeconomic Theory (1990)"], diff: 4, hours: 30, tags: ["gt"], st: [4, 10], tier: 2, req: [["osborne", "gibbons", "tadelis"]], p: { founder: 0, builder: 1, investor: 1, scholar: 2 }, why: ["把博弈论放回微观经济学：信息、契约与企业", "Game theory put back inside microeconomics: information, contracts, firms"] },
  { id: "kagel-roth", t: ["卡格尔–罗斯编《实验经济学手册》第 2 卷 (2016，选读)", "Kagel & Roth (eds.), Handbook of Experimental Economics, vol. 2 (2016, selected chapters)"], diff: 4, hours: 22, tags: ["beh", "match"], st: [9, 13, 16], tier: 2, req: [["camerer", "wilkinson"]], p: { founder: 0, builder: 1, investor: 0, scholar: 2 }, why: ["实验怎么做、结果有多稳：讨价还价、拍卖、市场", "How experiments are run and how stable the results are: bargaining, auctions, markets"] },
  { id: "angrist", t: ["安格里斯特–皮施克《基本无害的计量经济学》(2009)", "Angrist & Pischke, Mostly Harmless Econometrics (2009)"], diff: 4, hours: 26, tags: ["beh"], st: [16], tier: 2, p: { founder: 1, builder: 1, investor: 2, scholar: 2 }, why: ["读懂经验证据的必要装备：识别、工具变量、断点", "The kit for reading empirical claims: identification, IV, discontinuities"] },
  { id: "shoham", t: ["肖汉姆–莱顿-布朗《多智能体系统》(2009，可免费下载)", "Shoham & Leyton-Brown, Multiagent Systems (2009, free online)"], diff: 4, hours: 28, tags: ["ai", "gt"], st: [19], tier: 2, req: [["osborne", "gibbons", "tadelis", "roughgarden"]], p: { founder: 0, builder: 2, investor: 0, scholar: 1 }, why: ["AI 系的博弈论教材：学习、通信与机制", "The AI department's game theory text: learning, communication, mechanisms"] },
  { id: "dutting", t: ["Dütting 等《用深度学习做最优拍卖》(ICML 2019 / JACM 2024)", "Dütting, Feng, Narasimhan, Parkes & Ravindranath, 'Optimal Auctions through Deep Learning' (ICML 2019 / JACM 2024)"], diff: 4, hours: 4, tags: ["ai", "mech"], st: [19], tier: 2, req: [["borgers", "krishna", "roughgarden", "agt"]], p: { founder: 0, builder: 2, investor: 0, scholar: 2 }, why: ["机制设计自动化：读它的假设，而不只是结果", "Automated mechanism design: read its assumptions, not only its results"] },
  { id: "ft", t: ["富登伯格–梯若尔《博弈论》(1991，选读)", "Fudenberg & Tirole, Game Theory (1991, selected chapters)"], diff: 5, hours: 30, tags: ["gt"], st: [3, 4, 11], tier: 3, req: [["or", "kreps-course"]], p: { founder: 0, builder: 1, investor: 0, scholar: 2 }, why: ["研究生百科：重复博弈、精炼、声誉（第 5、8、9、11 章）", "The graduate encyclopedia: repeated games, refinements, reputation (chs. 5, 8, 9, 11)"] },
  { id: "myerson", t: ["迈尔森《博弈论：矛盾冲突分析》(1991，选读)", "Myerson, Game Theory: Analysis of Conflict (1991, selected chapters)"], diff: 5, hours: 30, tags: ["gt", "mech"], st: [1, 4, 5, 14], tier: 3, req: [["or", "ft"]], p: { founder: 0, builder: 1, investor: 0, scholar: 2 }, why: ["从决策论公理一路到机制设计（阶段 14.3）", "From decision-theoretic axioms all the way to mechanism design (Stage 14.3)"] },
  { id: "kreps-found", t: ["克雷普斯《微观经济基础 I》(2013，选读)", "Kreps, Microeconomic Foundations I (2013, selected chapters)"], diff: 5, hours: 30, tags: ["gt", "beh"], st: [8, 13], tier: 3, req: [["kreps-course", "or"]], p: { founder: 0, builder: 0, investor: 0, scholar: 2 }, why: ["决策论的地基：期望效用公理与它的裂缝", "The decision-theoretic foundation: expected-utility axioms and their cracks"] },
  { id: "dhami", t: ["达米《行为经济分析的基础》(2016，选读)", "Dhami, The Foundations of Behavioral Economic Analysis (2016, selected chapters)"], diff: 4, hours: 30, tags: ["beh"], st: [8, 9, 13], tier: 3, req: [["wilkinson", "camerer", "kt-2000"]], p: { founder: 0, builder: 0, investor: 0, scholar: 2 }, why: ["百科全书：约 1,800 页，用来查，不是用来读完", "Encyclopedic: roughly 1,800 pages, to consult rather than finish"] },
];

const TAGS = ["gt", "mech", "match", "beh", "ai"];
const PERSONAS = ["founder", "builder", "investor", "scholar"];

// ---- 纯计算：给输入返回计划（可在 node 里单测）
export function buildPlan(inp) {
  const { persona, comfort, hpw, weeks, interests, excluded = new Set(), forced = new Set() } = inp;
  const budget = hpw * weeks;
  const byId = Object.fromEntries(TEXTS.map((x) => [x.id, x]));
  const inPlan = new Set();
  const chosen = [];
  const notes = {};

  const relevant = (x) => x.core || x.tags.some((t) => interests.has(t));
  const feasible = (x) => forced.has(x.id) || x.diff <= comfort + 1;
  const prereqOK = (x) => {
    if (!x.req || x.diff <= comfort) return true; // 不比舒适度难的书不需要梯子
    return x.req.every((grp) => grp.some((id) => inPlan.has(id)));
  };
  const score = (x) => {
    let s = 3 * x.p[persona] + (x.tags.some((t) => interests.has(t)) ? 1 : 0);
    if (x.core) return 200 + s; // 人人先读的书：先占预算
    if (x.diff === comfort) s += 3; // 恰好够到的书最有收获
    else if (x.diff === comfort + 1) s += 2; // 踮脚能够到的
    else if (x.diff <= comfort - 3) s -= 4; // 早就超出这本书了
    else if (x.diff < comfort - 1) s -= 3; // 已经超出这本书了
    s -= x.tier * 0.25; // 同分时基础的先来
    return s;
  };

  const pool = TEXTS.filter((x) => !excluded.has(x.id) && (forced.has(x.id) || relevant(x)) && feasible(x))
    .map((x) => ({ x, s: forced.has(x.id) ? 99 : score(x) }))
    .sort((a, b) => b.s - a.s || a.x.diff - b.x.diff || b.x.hours - a.x.hours);

  let used = 0;
  // 多轮：先决条件可能要等前面的书进来才满足
  let changed = true;
  while (changed) {
    changed = false;
    for (const { x } of pool) {
      if (inPlan.has(x.id)) continue;
      if (!prereqOK(x)) continue;
      const over = used + x.hours > budget;
      if (over && !forced.has(x.id)) continue;
      inPlan.add(x.id); chosen.push(x); used += x.hours; changed = true;
      if (over) notes[x.id] = "over";
    }
  }

  // 排序：基础先于进阶 → 难度 → 先决条件在前（拓扑修正）
  chosen.sort((a, b) => (a.core ? 0 : 1) - (b.core ? 0 : 1) || a.tier - b.tier || a.diff - b.diff || a.hours - b.hours);
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < chosen.length; i++) {
      const x = chosen[i];
      if (!x.req) continue;
      for (const grp of x.req) {
        const j = chosen.findIndex((y) => grp.includes(y.id));
        if (j > i) { const [y] = chosen.splice(j, 1); chosen.splice(i, 0, y); i++; }
      }
    }
  }

  // 逐周排程
  let cum = 0;
  const sched = chosen.map((x) => {
    const start = Math.floor(cum / hpw) + 1;
    cum += x.hours;
    const end = Math.max(start, Math.ceil(cum / hpw));
    return { x, start, end, cumEnd: cum };
  });
  const stages = new Set();
  chosen.forEach((x) => x.st.forEach((s) => stages.add(s)));
  const maxDiff = chosen.reduce((m, x) => Math.max(m, x.diff), 0);
  return { sched, chosen, hours: used, budget, stages, maxDiff, notes, byId, pool: pool.map((q) => q.x) };
}

// ---- 演示
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const name = (x) => x.t[en ? 1 : 0];
  const why = (x) => x.why[en ? 1 : 0];

  const personaLabel = { founder: T("创业者", "Founder"), builder: T("产品/开发者", "Product / developer"), investor: T("投资者", "Investor"), scholar: T("学者", "Scholar") };
  const tagLabel = { gt: T("博弈论", "Game theory"), mech: T("机制与拍卖", "Mechanisms & auctions"), match: T("匹配与市场", "Matching & markets"), beh: T("行为", "Behavioral"), ai: T("AI 时代", "AI era") };

  const state = { persona: "founder", comfort: 2, hpw: 3, weeks: 12, interests: new Set(TAGS), excluded: new Set(), forced: new Set() };

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("📚 阅读路径规划器：把一份书单变成你真能读完的 12 周", "📚 The reading-path planner: turn a booklist into twelve weeks you will actually finish")}</div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("你是谁", "Who are you")}</label>
          <div class="demo-seg" id="rp-persona">${PERSONAS.map((p) => `<button data-p="${p}" class="${p === state.persona ? "on" : ""}">${personaLabel[p]}</button>`).join("")}</div>
          <label class="demo-label" style="margin-top:12px">${T("数学舒适度（1 = 只读故事，5 = 能跟着证明走）=", "Math comfort (1 = stories only, 5 = can follow proofs) =")} <b id="rp-comfort-v">${state.comfort}</b></label>
          <input class="demo-slider" type="range" min="1" max="5" step="1" value="${state.comfort}" id="rp-comfort" />
          <label class="demo-label">${T("每周小时 =", "Hours per week =")} <b id="rp-hpw-v">${state.hpw}</b></label>
          <input class="demo-slider" type="range" min="1" max="10" step="1" value="${state.hpw}" id="rp-hpw" />
          <label class="demo-label">${T("周数 =", "Weeks =")} <b id="rp-weeks-v">${state.weeks}</b></label>
          <input class="demo-slider" type="range" min="4" max="24" step="1" value="${state.weeks}" id="rp-weeks" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("兴趣方向（可多选）", "Interests (pick any)")}</label>
          <div class="demo-btns" id="rp-tags">${TAGS.map((t) => `<button class="demo-btn active" data-t="${t}">${tagLabel[t]}</button>`).join("")}</div>
          <label class="demo-label" style="margin-top:12px">${T("调整", "Adjust")}</label>
          <div class="demo-btns">
            <button class="demo-btn" id="rp-lighter">${T("轻一点（去掉最难的一本）", "Make it lighter (drop the hardest)")}</button>
            <button class="demo-btn" id="rp-deeper">${T("再深一点（加下一本更难的）", "Go deeper (add the next hardest)")}</button>
            <button class="demo-btn" id="rp-reset">${T("重置调整", "Reset adjustments")}</button>
          </div>
          <div class="stat-row">
            <div class="stat"><div class="k">${T("预算小时", "Budget (h)")}</div><div class="v" id="rp-budget">–</div></div>
            <div class="stat"><div class="k">${T("计划小时", "Planned (h)")}</div><div class="v acc" id="rp-hours">–</div></div>
            <div class="stat"><div class="k">${T("本数", "Texts")}</div><div class="v" id="rp-n">–</div></div>
            <div class="stat"><div class="k">${T("覆盖阶段", "Stages covered")}</div><div class="v" id="rp-cov">–</div></div>
          </div>
          <div class="demo-meta" id="rp-note"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("阶段覆盖带（阶段 0–19；亮起 = 计划里有书对应这一阶段）", "Stage coverage strip (Stages 0–19; lit = some text in the plan maps to it)")}</label>
        <div class="strip" id="rp-strip"></div>
        <div class="demo-meta" id="rp-strip-txt"></div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("逐周计划", "Week-by-week plan")}</label>
          <div class="tl" id="rp-tl"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("难度曲线（横轴 = 周，纵轴 = 当周在读那本书的难度）", "Difficulty curve (x = week, y = difficulty of the text you are reading that week)")}</label>
          <div id="rp-chart"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("选中的书目", "Selected texts")}</label>
        <div id="rp-table"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("断言账本模板（读每本书时填；三行示例）", "Claims-ledger template (fill it as you read; three example rows)")}</label>
        <div id="rp-ledger"></div>
        <div class="demo-btns" style="margin-top:8px"><button class="demo-btn" id="rp-copy">${T("复制为文本", "Copy as text")}</button><span class="demo-meta" id="rp-copied"></span></div>
      </div>
      <p class="demo-tip">${T(
        "先选<strong>创业者 / 数学 2 / 每周 3 小时 / 12 周</strong>：计划会跳过迈尔森和富登伯格–梯若尔，但一定留着罗斯《共享经济》和克雷普斯那本短书——因为一份计划要从你真能读完的书开始。然后把数学舒适度拉到 4 或 5：看奥斯本–鲁宾斯坦和伯格斯什么时候出现、迪克西特什么时候被挤出去，再看难度曲线是不是先缓后陡。最后按“再深一点”几次，注意预算小时被突破时的提示。",
        "Start with <strong>founder / math 2 / 3 hours / 12 weeks</strong>: the plan skips Myerson and Fudenberg–Tirole but always keeps Roth's Who Gets What and Kreps's short book, because a plan must start with a book you will actually finish. Then raise math comfort to 4 or 5 and watch Osborne–Rubinstein and Börgers appear while Dixit gets squeezed out; check that the difficulty curve rises gently rather than all at once. Finally press 'Go deeper' a few times and notice the warning when the hour budget breaks."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);
  const stars = (d) => "★".repeat(d) + "☆".repeat(5 - d);
  const wk = (a, b) => (a === b ? T("第 " + a + " 周", "Week " + a) : T("第 " + a + "–" + b + " 周", "Weeks " + a + "–" + b));

  function paint() {
    const P = buildPlan(state);
    $("rp-budget").textContent = P.budget;
    const hv = $("rp-hours"); hv.textContent = P.hours; hv.className = "v " + (P.hours > P.budget ? "neg" : "acc");
    $("rp-n").textContent = P.chosen.length;
    $("rp-cov").textContent = P.stages.size + "/20";

    const notes = [];
    if (P.hours > P.budget) notes.push(T("⚠ 计划已超出预算 " + (P.hours - P.budget) + " 小时——要么加周数，要么按“轻一点”。", "⚠ The plan exceeds the budget by " + (P.hours - P.budget) + " hours: add weeks or press 'Make it lighter'."));
    if (P.chosen.length && P.chosen[0].core) notes.push(T("计划从一本一定能读完的书开始：", "The plan starts with a book you will finish: ") + name(P.chosen[0]) + T("。", "."));
    const skipped = P.pool.filter((x) => !P.chosen.includes(x) && x.diff <= state.comfort + 1).length;
    if (skipped) notes.push(T("还有 " + skipped + " 本符合难度但装不进预算——多给几周试试。", skipped + " more texts fit your comfort level but not your budget; try adding weeks."));
    const tooHard = TEXTS.filter((x) => (x.core || x.tags.some((t) => state.interests.has(t))) && x.diff > state.comfort + 1 && !state.forced.has(x.id)).length;
    if (tooHard) notes.push(T(tooHard + " 本因难度 > 舒适度 + 1 被跳过（例如迈尔森、富登伯格–梯若尔）——先读梯子上的下一级。", tooHard + " texts skipped because difficulty > comfort + 1 (e.g. Myerson, Fudenberg–Tirole); climb the next rung first."));
    $("rp-note").innerHTML = notes.join("<br>");

    // 阶段覆盖带
    $("rp-strip").innerHTML = Array.from({ length: 20 }, (_, s) => `<div class="strip-cell ${P.stages.has(s) ? "on" : ""}" title="${T("阶段 ", "Stage ")}${s}"></div>`).join("");
    const covered = Array.from(P.stages).sort((a, b) => a - b);
    const missing = Array.from({ length: 20 }, (_, s) => s).filter((s) => !P.stages.has(s));
    $("rp-strip-txt").innerHTML = T("覆盖：", "Covered: ") + (covered.join(", ") || "–") + T("　·　未覆盖：", " · Not covered: ") + (missing.join(", ") || T("无", "none")) + (missing.length ? T("——未覆盖的阶段就用本课的演示当计算笔记本补上。", " — use this course's demos as your computational notebook for those.") : "");

    // 时间线
    $("rp-tl").innerHTML = P.sched.length ? P.sched.map(({ x, start, end }) => `<div class="tl-item ${end > state.weeks ? "dim" : ""}"><span class="when">${wk(start, end)}</span><b>${name(x)}</b> <span class="demo-meta" style="display:inline">${stars(x.diff)} · ${x.hours}h${end > state.weeks ? T(" · 超出周数", " · beyond the horizon") : ""}</span><div class="demo-meta">${why(x)}</div></div>`).join("")
      : `<div class="demo-meta">${T("没有书能装进这个预算——增加小时或周数。", "Nothing fits this budget; add hours or weeks.")}</div>`;

    // 难度曲线
    const diffAt = (w) => { const h = (w - 1) * state.hpw + 0.001; const it = P.sched.find((s) => h < s.cumEnd); return it ? it.x.diff : 0; };
    const res = lineChart({ fns: [{ f: diffAt, cls: "line" }, { f: () => state.comfort, cls: "line2" }], lo: 1, hi: Math.max(state.weeks, 2), xlabel: T("周", "week"), forceZero: true, samples: Math.max(60, state.weeks * 8), uid: "rp" });
    $("rp-chart").innerHTML = chartBlock(res, [["var(--orange)", T("在读书目的难度", "Difficulty of the text in hand")], ["var(--blue)", T("你的数学舒适度", "Your math comfort")]]);

    // 表
    $("rp-table").innerHTML = P.chosen.length ? `<table class="pm"><tr><th>#</th><th>${T("书 / 论文", "Text")}</th><th>${T("难度", "Difficulty")}</th><th>${T("小时", "Hours")}</th><th>${T("对应阶段", "Stages")}</th><th>${T("读它做什么", "What it is for")}</th></tr>${P.chosen.map((x, i) => `<tr><td>${i + 1}</td><td style="text-align:left">${name(x)}</td><td>${stars(x.diff)}</td><td>${x.hours}</td><td>${x.st.join(", ")}</td><td style="text-align:left">${why(x)}</td></tr>`).join("")}</table>` : "";

    // 账本
    const L = ledgerRows();
    $("rp-ledger").innerHTML = `<table class="pm"><tr>${L.head.map((h) => `<th>${h}</th>`).join("")}</tr>${L.rows.map((r) => `<tr>${r.map((c) => `<td style="text-align:left">${c}</td>`).join("")}</tr>`).join("")}</table>`;
  }

  function ledgerRows() {
    return {
      head: [T("断言", "Claim"), T("来源", "Source"), T("证据类型", "Evidence"), T("复制/稳健性", "Replication / robustness"), T("我的判断", "My verdict")],
      rows: [
        [T("损失厌恶系数约 2.25", "Loss-aversion coefficient roughly 2.25"), T("特沃斯基–卡尼曼 1992", "Tversky & Kahneman (1992)"), T("实验室彩票选择的参数估计", "Parameter estimate from lab lottery choices"), T("均值方向稳健；个体差异大，部分近期估计更低（阶段 9.5）", "Robust in direction; large heterogeneity, several recent estimates lower (Stage 9.5)"), T("作为量级用，不作为常数用", "Use as an order of magnitude, not a constant")],
        [T("延迟接受算法产生稳定匹配，且提议方说真话是占优策略", "Deferred acceptance yields a stable match and truth-telling is dominant for the proposing side"), T("盖尔–沙普利 1962；罗斯 1982", "Gale & Shapley (1962); Roth (1982)"), T("定理（有证明）", "Theorem, with proof"), T("数学结论，不需要复制；但只对提议方成立", "Mathematics, no replication needed; holds only for the proposing side"), T("可直接用；记住另一方可能有操纵动机", "Usable as is; remember the other side may have incentives to misreport")],
        [T("独立学习的定价算法会不经沟通地维持高价", "Independently learning pricing algorithms sustain high prices without communicating"), T("卡尔瓦诺等 2020", "Calvano et al. (2020)"), T("Q 学习模拟", "Q-learning simulations"), T("对算法与环境设定敏感；后续研究结论不一（阶段 19.1）", "Sensitive to algorithm and environment; later studies disagree (Stage 19.1)"), T("可能，但别当已证事实", "Plausible, not established")],
      ],
    };
  }

  // 事件
  root.querySelectorAll("#rp-persona button").forEach((b) => b.addEventListener("click", () => {
    state.persona = b.dataset.p; state.excluded.clear(); state.forced.clear();
    root.querySelectorAll("#rp-persona button").forEach((x) => x.classList.toggle("on", x === b)); paint();
  }));
  root.querySelectorAll("#rp-tags button").forEach((b) => b.addEventListener("click", () => {
    const t = b.dataset.t;
    if (state.interests.has(t)) { if (state.interests.size > 1) state.interests.delete(t); } else state.interests.add(t);
    b.classList.toggle("active", state.interests.has(t)); paint();
  }));
  const bind = (id, key, label) => $(id).addEventListener("input", (e) => { state[key] = +e.target.value; $(label).textContent = state[key]; paint(); });
  bind("rp-comfort", "comfort", "rp-comfort-v"); bind("rp-hpw", "hpw", "rp-hpw-v"); bind("rp-weeks", "weeks", "rp-weeks-v");

  $("rp-lighter").addEventListener("click", () => {
    const P = buildPlan(state);
    const cand = P.chosen.filter((x) => !x.core);
    if (!cand.length) return;
    const hardest = cand.reduce((m, x) => (x.diff > m.diff || (x.diff === m.diff && x.hours > m.hours) ? x : m), cand[0]);
    state.forced.delete(hardest.id); state.excluded.add(hardest.id); paint();
  });
  $("rp-deeper").addEventListener("click", () => {
    const P = buildPlan(state);
    const rest = TEXTS.filter((x) => !P.chosen.includes(x) && !state.excluded.has(x.id) && x.tags.some((t) => state.interests.has(t)));
    if (!rest.length) return;
    const up = rest.filter((x) => x.diff >= P.maxDiff).sort((a, b) => a.diff - b.diff || (3 * b.p[state.persona] - 3 * a.p[state.persona]) || a.hours - b.hours);
    const pick = up[0] || rest.sort((a, b) => b.diff - a.diff || a.hours - b.hours)[0];
    state.forced.add(pick.id); paint();
  });
  $("rp-reset").addEventListener("click", () => { state.excluded.clear(); state.forced.clear(); paint(); });
  $("rp-copy").addEventListener("click", () => {
    const L = ledgerRows();
    const txt = [L.head.join(" | "), L.head.map(() => "---").join(" | "), ...L.rows.map((r) => r.join(" | ")), T("（在下面继续加你自己的行）", "(add your own rows below)")].join("\n");
    const done = () => { $("rp-copied").textContent = T("已复制", "Copied"); setTimeout(() => { $("rp-copied").textContent = ""; }, 1500); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, () => { $("rp-copied").textContent = T("复制失败，请手动选择表格", "Copy failed; select the table by hand"); });
    else $("rp-copied").textContent = T("浏览器不支持一键复制，请手动选择表格", "No clipboard access; select the table by hand");
  });

  paint();
}
