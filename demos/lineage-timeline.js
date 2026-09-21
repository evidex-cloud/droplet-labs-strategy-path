// 交互演示：1838–2024 谱系时间线——按四条线（博弈论 / 信息与机制设计 / 行为 / 应用）筛选，
// 拖年代滑块看谱系“长到哪一年”，点任一节点看它“在做什么”以及对应本课哪一站。统计行实时计数。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "lt-";

  const LENS = {
    gt: { name: T("博弈论", "Game theory"), color: "var(--ink)" },
    md: { name: T("信息·机制设计", "Info · mechanism design"), color: "var(--blue)" },
    be: { name: T("行为经济学", "Behavioral"), color: "var(--red)" },
    applied: { name: T("应用", "Applied"), color: "var(--green)" },
  };

  // {year, name, idea(一句), lens, stage, why(2–3 句：它在做什么)}
  const M = [
    { y: 1838, lens: "gt", stage: "11.1", name: T("古诺：双寡头", "Cournot: duopoly"), idea: T("给定对方产量，我的最优产量是多少", "Given your output, what is my best output?"),
      why: T("两家厂商各选产量，价格由总量决定。古诺算出了每一方的最优反应曲线，并找到两条曲线的交点——比纳什早 112 年的‘均衡’。需求 P = 100 − Q 时，交点是各产 33.3，总利润比垄断少 278。", "Two firms choose quantities; price depends on the total. Cournot derived each firm's best-response curve and found where the two cross — an equilibrium 112 years before Nash. With demand P = 100 − Q the crossing is 33.3 each, and joint profit falls 278 short of the monopoly level.") },
    { y: 1913, lens: "gt", stage: "1.5", name: T("策梅洛：象棋定理", "Zermelo: the chess theorem"), idea: T("有限完全信息博弈可以从结尾往回推", "Finite perfect-information games can be solved from the end"),
      why: T("证明国际象棋要么白胜、要么黑胜、要么和棋有必然策略——方法是从终局向前回推。这是逆向归纳的第一次数学亮相。", "Proved that chess has a forced win for White, a forced win for Black, or a forced draw — by reasoning backward from terminal positions. Backward induction's first mathematical appearance.") },
    { y: 1928, lens: "gt", stage: "1.4", name: T("冯·诺依曼：极小极大定理", "von Neumann: minimax theorem"), idea: T("任何两人零和博弈都有一个‘值’", "Every two-person zero-sum game has a value"),
      why: T("双方各有一个（可能随机的）策略能保证这个值。猜硬币的值是 0：50/50 随机就能保证期望不亏。它把‘最坏情况下我能拿多少’变成可以算的数。", "Each side has a (possibly mixed) strategy that guarantees the value. Matching pennies has value 0: a 50/50 mix guarantees you break even in expectation. It turns 'what can I secure in the worst case' into a computable number.") },
    { y: 1944, lens: "gt", stage: "14.1", name: T("冯·诺依曼–摩根斯坦：《博弈论与经济行为》", "von Neumann–Morgenstern: Theory of Games and Economic Behavior"), idea: T("期望效用公理 + 零和博弈 + 合作博弈", "Expected-utility axioms + zero-sum + cooperative games"),
      why: T("四条偏好公理让收益矩阵里的数字有了意义；零和博弈被彻底解决；n 人可以结盟。留下的洞：非零和、不能结盟的博弈怎么解——六年后纳什填上。", "Four axioms on preferences give the numbers in a payoff matrix meaning; zero-sum games are fully solved; n players may form coalitions. The hole left open — non-zero-sum games without binding agreements — Nash filled six years later.") },
    { y: 1950, lens: "gt", stage: "2.1", name: T("弗勒德–德雷舍 / 塔克：囚徒困境", "Flood–Dresher / Tucker: the prisoner's dilemma"), idea: T("兰德公司的 100 轮实验与‘两个囚徒’的故事", "RAND's 100-round experiment and the two-prisoners story"),
      why: T("理论预测每轮背叛，两位被试却合作了大半。它给了博弈论最著名的模型，也在同一年埋下了行为博弈论的种子：真人不按均衡玩。", "Theory predicted defection every round; the two subjects cooperated most of the time. It gave game theory its most famous model and, in the same year, planted the seed of behavioral game theory: real people do not play the equilibrium.") },
    { y: 1950, lens: "gt", stage: "2.5", name: T("纳什：讨价还价问题", "Nash: the bargaining problem"), idea: T("满足四条公理的唯一分法：最大化收益增量的乘积", "The unique split satisfying four axioms maximizes the product of gains"),
      why: T("不模拟你来我往，直接用公理定解。分 100，谈崩各得 0 → 50/50；甲有 20 的外部选择 → 60/40。外部选择每多 1 分，桌上多拿 0.5 分。", "Instead of modeling haggling, axioms pin down the answer. Split 100 with zero disagreement payoffs → 50/50; give A an outside option of 20 → 60/40. Each point of outside option buys half a point at the table.") },
    { y: 1951, lens: "gt", stage: "1.3", name: T("纳什：均衡点", "Nash: equilibrium points"), idea: T("任何有限博弈都至少有一个（混合）均衡", "Every finite game has at least one (mixed) equilibrium"),
      why: T("用不动点定理证明：不管几个人、零和与否，总存在‘没有人想单方面改变’的策略组合。从此所有博弈有了通用的‘解’的定义。1994 年诺贝尔奖。", "A fixed-point argument shows that whatever the number of players or the payoff structure, a profile where nobody wants to deviate alone always exists. Every game now has a common definition of 'solution'. Nobel 1994.") },
    { y: 1953, lens: "gt", stage: "12.1", name: T("沙普利：沙普利值", "Shapley: the Shapley value"), idea: T("合作博弈里怎么公平地分功劳", "How to divide credit fairly in a cooperative game"),
      why: T("按每个人在所有可能加入顺序下的平均边际贡献分配。今天它是 AI 可解释性（SHAP）的数学基础。沙普利 2012 年获奖，但是因为匹配。", "Pay each member their average marginal contribution over all orders of joining. Today it underlies AI explainability (SHAP). Shapley's 2012 Nobel came for matching, not for this.") },
    { y: 1955, lens: "be", stage: "8.1", name: T("西蒙：有限理性", "Simon: bounded rationality"), idea: T("真人算不动最优，‘够好就停’", "People cannot compute the optimum; they satisfice"),
      why: T("把注意力和计算能力当作稀缺资源写进模型。主流经济学几十年没理他，1978 年诺贝尔奖。", "Treats attention and computation as scarce resources inside the model. Mainstream economics ignored it for decades; Nobel 1978.") },
    { y: 1960, lens: "gt", stage: "2.2", name: T("谢林：《冲突的战略》", "Schelling: The Strategy of Conflict"), idea: T("聚焦点与承诺：多个均衡里人怎么选", "Focal points and commitment: choosing among equilibria"),
      why: T("人靠‘显眼’协调（纽约中午的中央车站）；砍掉退路反而更强（扔掉方向盘）。把博弈论变成了社会科学与外交的语言。2005 年诺贝尔奖。", "People coordinate on what is conspicuous (Grand Central at noon); cutting off your own retreat makes you stronger (throwing away the steering wheel). Turned game theory into social science and the language of diplomacy. Nobel 2005.") },
    { y: 1960, lens: "md", stage: "5.1", name: T("赫维茨：机制的概念", "Hurwicz: the concept of a mechanism"), idea: T("把‘社会主义计算争论’数学化", "Formalizing the socialist calculation debate"),
      why: T("机制 = 一套信息传递与决策规则。1972 年加上激励相容：诚实必须是每个人的最优选择。他证明在交换经济里，激励相容、有效、自愿三者不可兼得。2007 年诺贝尔奖，时年 90 岁。", "A mechanism is a set of message and decision rules. In 1972 he added incentive compatibility: honesty must be each person's best move. He proved that in an exchange economy IC, efficiency and voluntary participation cannot all hold. Nobel 2007, aged 90.") },
    { y: 1961, lens: "md", stage: "6.1", name: T("维克里：二价拍卖与收入等价", "Vickrey: second-price auctions and revenue equivalence"), idea: T("付第二高价，说真话就是占优策略", "Pay the second-highest bid and truth-telling is dominant"),
      why: T("估值 100 就出 100：出 80 会错过对手出 81–99 时的交易，出 120 会在对手出 101–119 时亏钱。四种标准拍卖期望收入相同。1996 年诺贝尔奖。", "Value 100? Bid 100: bidding 80 loses trades when a rival bids 81–99; bidding 120 loses money when a rival bids 101–119. All four standard auctions yield the same expected revenue. Nobel 1996.") },
    { y: 1962, lens: "md", stage: "7.1", name: T("盖尔–沙普利：延迟接受算法", "Gale–Shapley: deferred acceptance"), idea: T("稳定匹配总是存在，而且能算出来", "A stable matching always exists and can be computed"),
      why: T("一边轮流求婚，另一边暂时留下最好的、拒绝其余，直到没人被拒。结果没有任何一对人愿意私奔。2012 年诺贝尔奖（罗斯与沙普利）。", "One side proposes, the other tentatively keeps its best offer and rejects the rest, until no one is rejected. No pair would rather elope. Nobel 2012 (Roth and Shapley).") },
    { y: 1965, lens: "gt", stage: "1.5", name: T("塞尔滕：子博弈完美", "Selten: subgame perfection"), idea: T("删掉空洞的威胁", "Delete empty threats"),
      why: T("要求策略在博弈树的每一个分支上都仍是最优的。‘你敢进来我就打价格战’若事后不划算，就不算数。1975 年加上颤抖手。1994 年诺贝尔奖。", "Requires the strategy to remain optimal at every branch of the tree. 'Enter and I'll start a price war' does not count if it would hurt you afterward. Trembling-hand perfection followed in 1975. Nobel 1994.") },
    { y: 1967, lens: "gt", stage: "4.1", name: T("海萨尼：不完全信息博弈", "Harsanyi: games of incomplete information"), idea: T("让‘自然’先掷骰子决定每个人的类型", "Let Nature roll dice to assign each player a type"),
      why: T("‘不知道对手是谁’变成‘不知道自然掷了什么’，于是可以用完全信息的工具解。整个信息经济学和拍卖理论都站在这一招上。1994 年诺贝尔奖。", "'I don't know who you are' becomes 'I don't know what Nature rolled', so complete-information tools apply. All of information economics and auction theory stand on this move. Nobel 1994.") },
    { y: 1970, lens: "md", stage: "4.2", name: T("阿克洛夫：柠檬市场", "Akerlof: the market for lemons"), idea: T("逆向选择能让人人想交易的市场消失", "Adverse selection can make a market vanish"),
      why: T("买家只能按平均质量出价，愿卖的只剩差车，价格一路压到零：买家愿付 = 0.75p < p。被三家期刊拒稿。2001 年诺贝尔奖。", "Buyers can only pay for average quality, so only bad cars stay on offer and the price collapses to zero: buyer's value = 0.75p < p. Rejected by three journals. Nobel 2001.") },
    { y: 1971, lens: "md", stage: "4.3", name: T("莫里斯：最优所得税", "Mirrlees: optimal income taxation"), idea: T("政府不知道谁能力高，只能设计税率表让人自我选择", "Government can't see ability, so it designs a schedule for self-selection"),
      why: T("第一次算出‘信息租金’：要让高能力者说真话，就得给他留好处。甄别与机制设计的数学从这里来。1996 年诺贝尔奖。", "First computation of the 'information rent': to make the able type tell the truth you must leave him something. The mathematics of screening and mechanism design starts here. Nobel 1996.") },
    { y: 1973, lens: "md", stage: "4.2", name: T("斯宾塞：工作市场信号", "Spence: job market signaling"), idea: T("文凭分开两类人，哪怕不增加生产力", "A degree separates types even if it adds no productivity"),
      why: T("文凭对高能力者代价 20、对低能力者 60，雇主多付 40 → 高读低不读。关键是单交叉：信号对好类型更便宜。2001 年诺贝尔奖。", "A degree costs high types 20 and low types 60; employers pay 40 more → high types enroll, low types don't. The key is single crossing: the signal is cheaper for the better type. Nobel 2001.") },
    { y: 1973, lens: "md", stage: "5.3", name: T("克拉克 1971 / 格罗夫斯 1973：VCG", "Clarke 1971 / Groves 1973: VCG"), idea: T("让每个人付出他给别人造成的代价", "Charge each person the cost they impose on others"),
      why: T("建公园成本 90，估值 50/30/20：去掉甲则不建，甲付 90 − 50 = 40，其余付 0。说真话是占优策略，但收的钱填不平成本。", "Park costs 90, values 50/30/20: without A it isn't built, so A pays 90 − 50 = 40; the others pay 0. Truth-telling is dominant, but the money collected never covers the cost.") },
    { y: 1974, lens: "gt", stage: "2.2", name: T("奥曼：相关均衡", "Aumann: correlated equilibrium"), idea: T("一个公共信号能让大家做得比纳什均衡更好", "A public signal can beat Nash equilibrium"),
      why: T("路口的红绿灯：两车按信号轮流通过，谁也不想违背。奥曼还发展了重复博弈与无名氏定理。2005 年诺贝尔奖。", "A traffic light: two cars alternate by the signal and neither wants to disobey. Aumann also developed repeated games and the folk theorem. Nobel 2005.") },
    { y: 1974, lens: "be", stage: "8.1", name: T("卡尼曼–特沃斯基：启发式与偏差", "Kahneman–Tversky: heuristics and biases"), idea: T("人用几条捷径估概率，偏差是系统性的", "People judge probability with shortcuts, and the errors are systematic"),
      why: T("可得性、代表性、锚定。随机的错误会被市场平均掉，系统性的不会——这就是它对经济学重要的原因。2002 年诺贝尔奖（卡尼曼）。", "Availability, representativeness, anchoring. Random errors average out in a market; systematic ones do not — which is why this matters to economics. Nobel 2002 (Kahneman).") },
    { y: 1975, lens: "md", stage: "5.4", name: T("吉伯德 1973 / 萨特斯维特 1975", "Gibbard 1973 / Satterthwaite 1975"), idea: T("三个以上选项，任何非独裁投票规则都能被操纵", "With 3+ options, every non-dictatorial voting rule is manipulable"),
      why: T("和阿罗 1951 年的不可能定理一起画出了机制设计的边界：有些目标就是做不到。", "Together with Arrow's 1951 impossibility theorem it draws the boundary of mechanism design: some goals simply cannot be achieved.") },
    { y: 1976, lens: "md", stage: "4.3", name: T("罗斯柴尔德–斯蒂格利茨：甄别", "Rothschild–Stiglitz: screening"), idea: T("用菜单让对方自己暴露类型", "Menus that make the other side reveal itself"),
      why: T("保险公司提供高保额高保费和低保额低保费两份合同，高风险者自己选前者。不知情的一方也能设计。2001 年诺贝尔奖（斯蒂格利茨）。", "An insurer offers high-coverage/high-premium and low-coverage/low-premium contracts; high-risk customers pick the first on their own. The uninformed side can design too. Nobel 2001 (Stiglitz).") },
    { y: 1979, lens: "be", stage: "8.2", name: T("卡尼曼–特沃斯基：前景理论", "Kahneman–Tversky: prospect theory"), idea: T("参照点、损失厌恶与概率加权", "Reference points, loss aversion, probability weighting"),
      why: T("直接对着 1944 年的期望效用公理开火。损失厌恶系数 2.25 时，赢 110 输 100 的 50/50 赌局被拒绝：55 − 112.5 < 0。", "Aimed straight at the 1944 expected-utility axioms. With loss aversion 2.25, a 50/50 gamble winning 110 or losing 100 is refused: 55 − 112.5 < 0.") },
    { y: 1979, lens: "md", stage: "4.5", name: T("霍姆斯特姆：道德风险与可观察性", "Holmström: moral hazard and observability"), idea: T("看不见努力就按结果付钱；信息量原则", "Pay on outcomes when effort is hidden; the informativeness principle"),
      why: T("任何带有额外信息的指标（哪怕噪声很大）都应写进合同。1991 年与米尔格罗姆的多任务模型说明：奖励可测的事会让人忽略不可测的事。2016 年诺贝尔奖。", "Any signal carrying extra information about effort — however noisy — belongs in the contract. The 1991 multitask model with Milgrom shows that rewarding what is measurable crowds out what is not. Nobel 2016.") },
    { y: 1979, lens: "md", stage: "5.2", name: T("迈尔森：显示原理", "Myerson: the revelation principle"), idea: T("任何机制能做到的，直接诚实机制都能做到", "Anything a mechanism achieves, a direct honest mechanism achieves"),
      why: T("设计机制时只需在‘请大家报真实类型、说真话是均衡’的机制里找。整个学科的降维打击。2007 年诺贝尔奖。", "A designer need only search among mechanisms where everyone reports their type and honesty is an equilibrium. The field's great simplification. Nobel 2007.") },
    { y: 1981, lens: "md", stage: "6.3", name: T("迈尔森：最优拍卖设计", "Myerson: optimal auction design"), idea: T("虚拟价值与保留价", "Virtual values and reserve prices"),
      why: T("估值均匀分布在 0–100 时，虚拟价值 2v − 100，为正需 v > 50 → 最优保留价 50，哪怕只有一个买家。结论依赖分布——这是它的软肋。", "With values uniform on 0–100 the virtual value is 2v − 100, positive only if v > 50 → optimal reserve 50, even with a single buyer. The answer depends on the distribution — its weak spot.") },
    { y: 1982, lens: "gt", stage: "3.3", name: T("克雷普斯–威尔逊 / 米尔格罗姆–罗伯茨：声誉", "Kreps–Wilson / Milgrom–Roberts: reputation"), idea: T("连锁店悖论的解：一点点‘疯子’概率就够", "Solving the chain-store paradox with a small crazy-type probability"),
      why: T("只要进入者认为在位者有 5% 的概率是不计成本的疯子，在位者就有动机在前几个市场装疯。声誉成了可以理性计算的资产。", "If entrants believe the incumbent is a cost-blind fighter with 5% probability, the incumbent has an incentive to act crazy in the first few markets. Reputation becomes a rationally computed asset.") },
    { y: 1982, lens: "md", stage: "6.2", name: T("米尔格罗姆–韦伯：关联价值拍卖", "Milgrom–Weber: auctions with affiliated values"), idea: T("公开拍卖释放信息、缓解赢者诅咒", "Open auctions release information and soften the winner's curse"),
      why: T("估值相关时（石油区块、频谱），英式拍卖比密封拍卖收入更高。这是后来频谱拍卖设计的理论基础。2020 年诺贝尔奖（米尔格罗姆）。", "When values are correlated (oil tracts, spectrum), the English auction raises more revenue than sealed bids. The theoretical basis of later spectrum-auction design. Nobel 2020 (Milgrom).") },
    { y: 1982, lens: "gt", stage: "3.5", name: T("梅纳德·史密斯：演化博弈", "Maynard Smith: evolutionary games"), idea: T("不需要理性也能到达均衡", "Equilibrium without rationality"),
      why: T("演化稳定策略：鹰鸽博弈里资源 V = 4、打架代价 C = 6，鹰的比例稳定在 V/C = 2/3。为‘真有人玩纳什吗’提供了另一条路。", "The evolutionarily stable strategy: in hawk–dove with V = 4 and C = 6, hawks settle at V/C = 2/3 of the population. An alternative route to 'does anyone play Nash?'.") },
    { y: 1983, lens: "md", stage: "5.5", name: T("迈尔森–萨特斯维特", "Myerson–Satterthwaite"), idea: T("双边私有信息下，没有机制能同时有效、激励相容、不亏钱", "No bilateral mechanism is efficient, IC and budget balanced"),
      why: T("一买一卖各自知道自己的估值，一些本该成交的交易注定谈不成。它解释了为什么中介、平台和拍卖行有存在的理由。", "One buyer, one seller, each knowing only their own value: some trades that should happen never will. It explains why intermediaries, platforms and auction houses exist.") },
    { y: 1984, lens: "gt", stage: "3.2", name: T("阿克塞尔罗德：合作的进化", "Axelrod: the evolution of cooperation"), idea: T("重复囚徒困境锦标赛，以牙还牙两次夺冠", "Tit for tat wins both repeated-PD tournaments"),
      why: T("好、会报复、会原谅、清楚——最简单的策略最强。给了‘未来的影子’一个可以看见的证据。", "Nice, retaliatory, forgiving, clear — the simplest strategy was the strongest. Visible evidence for the shadow of the future.") },
    { y: 1984, lens: "applied", stage: "7.2", name: T("罗斯：NRMP 分析", "Roth: analysis of the NRMP"), idea: T("住院医师匹配自 1952 年就在用延迟接受算法", "The residency match had used deferred acceptance since 1952"),
      why: T("这解释了它为什么撑了几十年，而其它地区的匹配市场纷纷崩溃。市场设计从‘证明定理’走向‘修好市场’。2012 年诺贝尔奖。", "That explained why it survived for decades while other matching markets unraveled. Market design moved from proving theorems to fixing markets. Nobel 2012.") },
    { y: 1985, lens: "be", stage: "8.3", name: T("塞勒：心理账户", "Thaler: mental accounting"), idea: T("钱在脑子里分账户", "Money sits in separate mental drawers"),
      why: T("同样 100 元，‘赌赢的’比‘工资’花得更快。塞勒 1987–90 年的‘反常现象’专栏一期一个理论解释不了的事实。2017 年诺贝尔奖。", "The same 100 is spent faster if it was 'won' than 'earned'. Thaler's 1987–90 'Anomalies' column listed one theory-defying fact per issue. Nobel 2017.") },
    { y: 1994, lens: "applied", stage: "6.4", name: T("FCC 频谱拍卖", "FCC spectrum auctions"), idea: T("米尔格罗姆–威尔逊–麦卡菲的同时多轮拍卖", "The Milgrom–Wilson–McAfee simultaneous multi-round auction"),
      why: T("几十块频谱同时开拍，每轮所有人出价，直到没有新出价。首批筹到约 6 亿美元，此后二十多年累计约上千亿，规则被几十个国家复制。理论第一次大规模写进政府规则。", "Dozens of licenses open at once; everyone bids each round until no new bids arrive. The first auctions raised roughly 600 million dollars, and on the order of a hundred billion followed over two decades; the design was copied worldwide. Theory written into government rules at scale for the first time.") },
    { y: 1997, lens: "be", stage: "8.5", name: T("莱布森：双曲贴现", "Laibson: hyperbolic discounting"), idea: T("β–δ 贴现：今天的我不听明天的我", "β–δ discounting: tomorrow's me won't listen to today's me"),
      why: T("β = 0.7 时，‘今天 100 还是明天 120’选今天（84 < 100），‘一年后 100 还是一年零一天后 120’选后者。偏好随时间反转。", "With β = 0.7, '100 today or 120 tomorrow' → today (84 < 100), but '100 in a year or 120 in a year and a day' → the latter. Preferences reverse with time.") },
    { y: 1999, lens: "be", stage: "9.1", name: T("费尔–施密特：不公平厌恶", "Fehr–Schmidt: inequity aversion"), idea: T("把公平写进效用函数", "Fairness written into the utility function"),
      why: T("我不只在乎自己拿多少，还在乎和别人的差距。解释了最后通牒博弈里 100 分 10 会被拒绝。行为线与博弈线在这里汇合。", "I care not only about my share but about the gap. Explains why 10 out of 100 is refused in the ultimatum game. Where the behavioral and game-theory strands merge.") },
    { y: 2002, lens: "applied", stage: "6.5", name: T("Google：广义二价拍卖", "Google: the generalized second-price auction"), idea: T("每个位置付下一名的出价", "Each slot pays the next bidder's bid"),
      why: T("出价 10、6、3 争两个位置：第一名付 6，第二名付 3。不是维克里，说真话不是占优，但简单稳定，养活了一家万亿美元公司。", "Bids 10, 6, 3 for two slots: the winner pays 6, the runner-up pays 3. Not Vickrey — truth-telling isn't dominant — but simple, stable, and it feeds a trillion-dollar company.") },
    { y: 2003, lens: "be", stage: "9.3", name: T("卡梅勒：《行为博弈论》", "Camerer: Behavioral Game Theory"), idea: T("k 级推理：真人只想一两层", "Level-k: real players think one or two steps ahead"),
      why: T("猜‘0–100 平均数的 2/3’，纳什均衡是 0，真实平均答案约 20–35。二十年实验的总结。", "Guess two-thirds of the average of 0–100: Nash says 0, real averages land around 20–35. Twenty years of experiments summarized.") },
    { y: 2004, lens: "applied", stage: "7.3", name: T("罗斯–索恩梅兹–云韦尔：肾脏交换", "Roth–Sönmez–Ünver: kidney exchange"), idea: T("钱不能用，就用循环互换", "Money forbidden, so use cycles"),
      why: T("你的家属肾不配你，我的不配我，但互相配。新英格兰肾脏交换项目同年启动，算法开始真的救人。", "Your relative's kidney doesn't match you, mine doesn't match me, but each matches the other. The New England program launched the same year; the algorithm started saving lives.") },
    { y: 2008, lens: "be", stage: "9.4", name: T("塞勒–桑斯坦：《助推》", "Thaler–Sunstein: Nudge"), idea: T("系统性偏差可以被用来做好事", "Systematic biases can be harnessed for good"),
      why: T("养老金默认改成自动加入，参与率从约一半跳到约九成。也引来‘助推是操纵’的批评。", "Switching a pension default to auto-enrollment lifts participation from around half to around nine in ten. It also drew the critique that nudging is manipulation.") },
    { y: 2008, lens: "applied", stage: "18.1", name: T("中本聪：比特币", "Nakamoto: Bitcoin"), idea: T("用机制代替信任", "Replace trust with a mechanism"),
      why: T("矿工用算力竞争记账权，赢者拿区块奖励；只要诚实算力占多数，攻击的收益低于诚实挖矿。白皮书没引用博弈论，但核心是激励设计。", "Miners compete with computing power for the right to write the next block and collect the reward; with an honest majority, attacking pays less than mining honestly. The paper cites no game theory, but its core is incentive design.") },
    { y: 2009, lens: "applied", stage: "7.5", name: T("Uber / Airbnb：平台即市场设计者", "Uber / Airbnb: platforms as market designers"), idea: T("定价、匹配、声誉系统都是机制", "Pricing, matching and reputation are all mechanisms"),
      why: T("峰时定价是拍卖的变体，评分系统是声誉博弈，冷启动是双边市场的先有鸡还是先有蛋。创业者成了机制设计者。", "Surge pricing is a variant of an auction, ratings are a reputation game, cold-start is the two-sided chicken-and-egg. Founders became mechanism designers.") },
    { y: 2015, lens: "be", stage: "9.5", name: T("复制危机", "The replication crisis"), idea: T("100 项心理学研究只有约 36% 复制成功", "Only about 36% of 100 psychology studies replicated"),
      why: T("启动效应大批倒下；损失厌恶、现时偏差大体经受住考验但效应变小。行为经济学仍是‘偏差清单’多于统一理论——诚实的边界。", "Social priming collapsed; loss aversion and present bias largely survived with smaller effects. Behavioral economics remains more a catalogue of biases than a unified theory — an honest boundary.") },
    { y: 2017, lens: "applied", stage: "15.2", name: T("FCC 激励拍卖", "FCC incentive auction"), idea: T("先从电视台买回频谱，再卖给电信公司", "Buy spectrum back from broadcasters, then sell to carriers"),
      why: T("米尔格罗姆与西格尔设计，两个方向的拍卖同时运行，还要解决频道重排的组合难题。机制设计到目前为止最复杂的落地。", "Designed by Milgrom and Segal: two auctions run together, plus a combinatorial channel-repacking problem. The most complex deployment of mechanism design to date.") },
    { y: 2020, lens: "applied", stage: "19.1", name: T("卡尔瓦诺等：算法合谋", "Calvano et al.: algorithmic collusion"), idea: T("两个独立学习的定价算法自己学会默契合谋", "Two independent learning algorithms teach themselves tacit collusion"),
      why: T("没有沟通，强化学习定价算法却学会一起维持高价并报复降价。算法成了玩家，反垄断法遇到没人签字的合谋。", "With no communication, reinforcement-learning pricers learn to sustain high prices and punish cuts. Algorithms became players; antitrust meets collusion nobody signed.") },
    { y: 2024, lens: "applied", stage: "∞.1", name: T("AI 智能体即玩家", "AI agents as players"), idea: T("LLM 互相谈判、互相拍卖", "LLMs negotiating and bidding against each other"),
      why: T("当玩家是会学习、会犯非人类式错误的算法时，纳什均衡、类型、损失厌恶哪些还成立？稳健机制、行为设计与 AI–AI 均衡是谱系的下一站。", "When players are algorithms that learn and make non-human mistakes, which of Nash, types and loss aversion still hold? Robust mechanisms, behavioral design and AI–AI equilibria are the lineage's next stop.") },
  ];

  const MIN = 1830, MAX = 2030;
  let lens = "all";
  let upto = MAX;
  let sel = -1;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🕰️ 谱系时间线 1838–2024：四条线、四十几个节点，每个都说清‘它在做什么’", "🕰️ The lineage timeline 1838–2024: four strands, forty-odd nodes, each saying what the idea does")}</div>
      <div class="demo-block">
        <div class="demo-row">
          <div class="demo-seg" id="${P}seg">
            <button data-lens="all" class="on">${T("全部", "All")}</button>
            <button data-lens="gt">${LENS.gt.name}</button>
            <button data-lens="md">${LENS.md.name}</button>
            <button data-lens="be">${LENS.be.name}</button>
            <button data-lens="applied">${LENS.applied.name}</button>
          </div>
        </div>
        <label class="demo-label">${T("谱系长到哪一年", "Grow the lineage up to")}${T("：", ": ")}<b id="${P}yr"></b></label>
        <input class="demo-slider" type="range" min="${MIN}" max="${MAX}" step="10" value="${upto}" id="${P}slider" />
        <div class="stat-row" id="${P}stats"></div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("时间线（点任一节点）", "Timeline (click any node)")}</label>
          <div class="tl" id="${P}tl"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("这个想法在做什么", "What this idea does")}</label>
          <div class="demo-out" id="${P}out"></div>
          <div class="demo-meta" id="${P}meta"></div>
        </div>
      </div>
      <p class="demo-tip">${T(
        "看两件事。第一，把年份拖到 1969 再拖到 1989：<strong>信息与机制设计的节点几乎全挤在 1970–80 年代这二十年里</strong>——阿克洛夫、斯宾塞、VCG、迈尔森、霍姆斯特姆，一个接一个。第二，切到‘应用’：1984 年之前几乎是空的，<strong>真正密集的应用浪潮从 1994 年 FCC 拍卖才开始</strong>，此后 Google、肾脏交换、比特币、算法定价一站接一站。理论到落地，大约隔了三十年。",
        "Look for two things. First, drag the year to 1969, then to 1989: <strong>nearly every information and mechanism-design node is crammed into the twenty years 1970–89</strong> — Akerlof, Spence, VCG, Myerson, Holmström, one after another. Second, switch to Applied: almost nothing before 1984, and <strong>the dense applied wave only starts with the 1994 FCC auction</strong> — then Google, kidney exchange, Bitcoin, algorithmic pricing station after station. Roughly thirty years separate theory from deployment."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + P + id);

  const visible = (m) => (lens === "all" || m.lens === lens) && m.y <= upto;

  function paintStats() {
    const counts = { gt: 0, md: 0, be: 0, applied: 0 };
    let total = 0, first = null, last = null;
    M.forEach((m) => {
      if (!visible(m)) return;
      counts[m.lens]++; total++;
      if (first === null || m.y < first) first = m.y;
      if (last === null || m.y > last) last = m.y;
    });
    const span = total ? last - first : 0;
    const stat = (k, v, cls) => `<div class="stat"><div class="k">${k}</div><div class="v ${cls || ""}">${v}</div></div>`;
    $("stats").innerHTML =
      stat(T("可见节点", "Visible"), total, "acc") +
      stat(LENS.gt.name, counts.gt) +
      stat(LENS.md.name, counts.md) +
      stat(LENS.be.name, counts.be) +
      stat(LENS.applied.name, counts.applied) +
      stat(T("跨度（年）", "Span (years)"), span);
  }

  function paintTimeline() {
    $("tl").innerHTML = M.map((m, i) => {
      const dim = !visible(m);
      const on = i === sel;
      return `<div class="tl-item${dim ? " dim" : ""}" data-i="${i}" role="button" tabindex="0" style="cursor:pointer;${dim ? "opacity:.45;" : ""}${on ? "outline:2px solid var(--orange-line);outline-offset:3px;border-radius:6px;" : ""}"><span class="when">${m.y}</span><b style="color:${LENS[m.lens].color}">${m.name}</b><span class="demo-meta" style="display:block;margin-top:2px">${m.idea}</span></div>`;
    }).join("");
    $("tl").querySelectorAll(".tl-item").forEach((el) => {
      const go = () => { sel = +el.dataset.i; paintTimeline(); paintOut(); };
      el.addEventListener("click", go);
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
  }

  function paintOut() {
    if (sel < 0) {
      $("out").innerHTML = T("点左边任一节点，这里会告诉你它解决了什么问题、它能做什么，以及它对应本课哪一站。", "Click any node on the left to see what problem it solved, what it does, and which stop on this course it maps to.");
      $("meta").textContent = "";
      return;
    }
    const m = M[sel];
    const lensTag = `<span class="pill" style="background:var(--surface-2);color:${LENS[m.lens].color}">${LENS[m.lens].name}</span>`;
    $("out").innerHTML = `<b>${m.y} · ${m.name}</b> ${lensTag}<br/>${m.why}<br/><b>→ ${T("阶段", "Stage")} ${m.stage}</b>`;
    const before = M.filter((x) => x.y < m.y && x.lens === m.lens).length;
    const after = M.filter((x) => x.y > m.y && x.lens === m.lens).length;
    $("meta").textContent = T(
      "同一条线上：之前 " + before + " 个节点，之后 " + after + " 个节点" + (visible(m) ? "" : "（当前筛选下它被淡化了）"),
      "On the same strand: " + before + " node(s) before, " + after + " after" + (visible(m) ? "" : " (dimmed under the current filter)")
    );
  }

  function paintYear() {
    $("yr").textContent = upto >= 2024 ? T("2024（全部）", "2024 (all)") : String(upto);
  }

  function paint() { paintYear(); paintStats(); paintTimeline(); paintOut(); }

  $("seg").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    lens = b.dataset.lens;
    $("seg").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    paint();
  }));
  $("slider").addEventListener("input", (e) => { upto = +e.target.value; paint(); });
  paint();
}
