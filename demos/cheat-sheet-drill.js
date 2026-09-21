// 交互演示：速查表钻练器 —— 四种模式：Lookup（全字段实时检索）、Drill（SM-2 式间隔重复抽认卡，含自评与掌握度）、
// Situation finder（局势 → 博弈类型 / 杠杆 / 阶段 / 演示）、Timeline（人物年份时间线 + 年代筛选）。
// 进度保存在内存，并尝试写入 localStorage（键 sp-drill-cheat-sheet，try/catch 包裹）。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const L = (pair) => (en ? pair[1] : pair[0]);
  const KEY = "sp-drill-cheat-sheet";
  const DAY = 86400000;

  // ---------- 卡片数据：k = concept / person / theorem / situation；st = 阶段号；yr = 年份（人物卡） ----------
  const C = (k, tags, st, q, a, yr) => ({ id: k + ":" + q[1].slice(0, 40), k, tags, st, q, a, yr });
  const cards = [
    // 概念
    C("concept", ["game"], "0.1", ["策略互动", "Strategic interaction"], ["我的最优选择取决于别人怎么选。诊断：我的结果依赖别人的决定吗？", "My best choice depends on what others choose. Ask: does my outcome depend on someone else's decision?"]),
    C("concept", ["game"], "1.2", ["占优策略", "Dominant strategy"], ["无论对方怎么选都更好的策略。诊断：有没有一行永远更好？", "A strategy that is better whatever the rival does. Ask: is any row always better?"]),
    C("concept", ["game"], "1.3", ["最优反应", "Best response"], ["给定对方策略时自己的最优策略。诊断：对方这么做，我最好怎么做？", "My best strategy given the other's strategy. Ask: if they do that, what is my best move?"]),
    C("concept", ["game"], "1.3", ["纳什均衡", "Nash equilibrium"], ["互为最优反应的策略组合，没人想单方面改变。诊断：在这个结果上，谁想偏离？", "Mutual best responses; nobody wants to change alone. Ask: at this outcome, who wants to deviate?"]),
    C("concept", ["game"], "1.4", ["混合策略", "Mixed strategy"], ["按概率随机化，让对方在选项间无差异。诊断：我可预测吗？", "Randomize so the rival is indifferent between options. Ask: am I predictable?"]),
    C("concept", ["game"], "1.5", ["子博弈完美均衡 SPE", "Subgame perfect equilibrium"], ["每个子博弈里都是纳什均衡；逆向归纳求出。诊断：真走到那一步，他还会那样做吗？", "Nash in every subgame; found by backward induction. Ask: if we got there, would they still do it?"]),
    C("concept", ["game"], "2.3", ["可信威胁 / 承诺", "Credible threat / commitment"], ["事后仍愿执行的威胁；事先绑住自己的手。诊断：我能让“不退让”不可逆吗？", "A threat still worth carrying out; tying your hands in advance. Ask: can I make not backing down irreversible?"]),
    C("concept", ["game"], "2.2", ["聚焦点", "Focal point"], ["无沟通时大家都会想到的均衡（谢林 1960）。诊断：有什么显眼的默契可以借用？", "The equilibrium everyone lands on without talking (Schelling 1960). Ask: is there something salient to coordinate on?"]),
    C("concept", ["game"], "2.4", ["风险占优", "Risk dominance"], ["对方失误时更安全的均衡；偏离损失乘积更大者。诊断：对方走错时我损失多大？", "The equilibrium that is safer if the other errs; larger product of deviation losses. Ask: how much do I lose if they err?"]),
    C("concept", ["game"], "2.1", ["囚徒困境", "Prisoner's dilemma"], ["T > R > P > S：各自理性，集体变差。诊断：各自为己会不会让所有人更差？", "T > R > P > S: individual rationality, collective loss. Ask: does each for themselves make everyone worse off?"]),
    C("concept", ["game"], "2.4", ["猎鹿博弈", "Stag hunt"], ["两个均衡，合作需要信任；收益占优 vs 风险占优。诊断：我相信对方相信我吗？", "Two equilibria; cooperation needs trust; payoff vs risk dominance. Ask: do I trust that they trust me?"]),
    C("concept", ["game"], "2.5", ["BATNA / 外部选择", "BATNA / outside option"], ["谈崩时各自拿到的东西，决定剩余怎么分。诊断：谈崩了各自拿什么？谁更急？", "What each side gets if talks fail; it decides the split. Ask: if talks fail, what does each get? Who is in a hurry?"]),
    C("concept", ["game"], "3.1", ["无名氏定理", "Folk theorem"], ["无限重复、δ 够高时，任何个体理性的可行收益都可成均衡。诊断：还会再见面吗？", "With infinite repetition and high enough δ, any individually rational feasible payoff is an equilibrium. Ask: will we meet again?"]),
    C("concept", ["game"], "3.2", ["以牙还牙", "Tit for tat"], ["先合作，然后复制对方上一轮的行动；善良、可激怒、宽恕、清晰。", "Cooperate first, then copy the rival's last move; nice, retaliatory, forgiving, clear."]),
    C("concept", ["game"], "3.3", ["声誉", "Reputation"], ["用今天的让利换明天的预期；一点不确定性就让它值钱（克雷普斯–威尔逊 1982）。", "Trade today's concession for tomorrow's expectations; a little uncertainty makes it valuable (Kreps–Wilson 1982)."]),
    C("concept", ["game"], "3.5", ["演化稳定策略 ESS", "Evolutionarily stable strategy"], ["不需要理性的均衡：一旦被群体采用就无法被少数突变者入侵。", "Equilibrium without rationality: once adopted, it cannot be invaded by a few mutants."]),
    C("concept", ["info"], "4.1", ["类型（海萨尼）", "Type (Harsanyi)"], ["把“不知道对手是谁”写成类型 + 先验概率。诊断：对方可能是哪几种人？概率多少？", "Writing not knowing who you face as types plus a prior. Ask: which kinds of opponent, with what probabilities?"]),
    C("concept", ["info"], "4.2", ["逆向选择", "Adverse selection"], ["信息不对称让好货退出市场（柠檬市场）。诊断：谁知道得更多？谁会先跑？", "Asymmetric information drives good goods out (lemons). Ask: who knows more? Who exits first?"]),
    C("concept", ["info"], "4.2", ["单交叉条件", "Single-crossing condition"], ["信号对高类型更便宜，所以能分离。诊断：这个信号对差的人是不是更贵？", "The signal is cheaper for high types, so separation is possible. Ask: is the signal more expensive for the weak type?"]),
    C("concept", ["info"], "4.3", ["甄别", "Screening"], ["用一份菜单让对方自选、自我暴露（罗斯柴尔德–斯蒂格利茨 1976）。", "A menu that makes people sort themselves (Rothschild–Stiglitz 1976)."]),
    C("concept", ["info"], "4.4", ["廉价谈话", "Cheap talk"], ["无成本的话只在利益够一致时可信。诊断：他说这话有代价吗？", "Costless words are credible only when interests align enough. Ask: does saying this cost them anything?"]),
    C("concept", ["info", "contract"], "4.5", ["道德风险", "Moral hazard"], ["看不见努力，只能按结果付钱。诊断：我能观察到哪些信号？噪声多大？", "Effort is unobservable; pay on outcomes. Ask: which signals can I observe? How noisy?"]),
    C("concept", ["mech"], "5.2", ["激励相容", "Incentive compatibility"], ["说真话是最优：DSIC（占优）/ BIC（贝叶斯）/ OSP（显然）。诊断：撒谎对任何类型有利吗？", "Truth-telling is optimal: DSIC / BIC / OSP. Ask: does any type gain by lying?"]),
    C("concept", ["mech"], "5.2", ["显示原理", "Revelation principle"], ["任何机制的均衡结果都能用直接说真话机制复现（迈尔森 1979）——设计时只看直接机制。", "Any mechanism's equilibrium can be replicated by a direct truthful one (Myerson 1979) — design only over direct mechanisms."]),
    C("concept", ["mech"], "5.3", ["VCG 机制", "VCG mechanism"], ["每人支付他给别人造成的外部性；效率 + DSIC，但不预算平衡、怕合谋。", "Each pays the externality they impose; efficient + DSIC, but not budget balanced and vulnerable to collusion."]),
    C("concept", ["auction"], "6.2", ["赢者诅咒", "Winner's curse"], ["共同价值下，赢本身就是“你估高了”的证据。诊断：如果我赢了，说明了什么？", "With common values, winning is evidence you overestimated. Ask: if I win, what does that tell me?"]),
    C("concept", ["auction"], "6.3", ["虚拟价值", "Virtual value"], ["ψ(v) = v − (1−F(v))/f(v)，卖方的边际收入；保留价满足 ψ(r) = 0。", "ψ(v) = v − (1−F(v))/f(v), the seller's marginal revenue; the reserve solves ψ(r) = 0."]),
    C("concept", ["auction"], "6.5", ["广义二价拍卖 GSP", "Generalized second price"], ["广告位按下一位出价付费；不是 VCG，说真话不是占优。", "Ad slots priced at the next bid; not VCG, truth-telling is not dominant."]),
    C("concept", ["auction"], "6.4", ["暴露问题", "Exposure problem"], ["互补品分开拍，投标人怕只买到半套而压价。诊断：物品之间互补吗？", "Complements sold separately make bidders fear winning half a set and shade. Ask: are the items complements?"]),
    C("concept", ["match"], "7.1", ["稳定匹配", "Stable matching"], ["没有一对想私奔（阻断对）；延迟接受算法总能找到，且提议方最优。", "No blocking pair wants to elope; deferred acceptance always finds one, proposer-optimal."]),
    C("concept", ["match"], "7.4", ["厚度 · 拥堵 · 安全", "Thickness · congestion · safety"], ["罗斯的市场设计三原则：人够多、处理得完、敢说真话。诊断：市场缺哪一条？", "Roth's three principles: enough people, time to process, safe to be honest. Ask: which one is missing?"]),
    C("concept", ["behav"], "8.2", ["损失厌恶", "Loss aversion"], ["损失约两倍于同等收益的痛；相对参照点评价。诊断：参照点是什么？谁设的？", "Losses hurt about twice as much as equal gains; judged from a reference point. Ask: what is the reference point? Who set it?"]),
    C("concept", ["behav"], "8.3", ["心理账户", "Mental accounting"], ["人把钱分进不同账户、不可互换（塞勒 1985）。诊断：这笔钱在哪个账户里？", "People sort money into non-fungible accounts (Thaler 1985). Ask: which account is this money in?"]),
    C("concept", ["behav"], "8.4", ["规划谬误", "Planning fallacy"], ["内视角低估时间与风险。诊断：同类项目的基准率是多少？", "The inside view underestimates time and risk. Ask: what is the base rate for projects like this?"]),
    C("concept", ["behav"], "8.5", ["现时偏差 β–δ", "Present bias β–δ"], ["今天的我给明天额外打折 β；远期耐心、近期急躁。诊断：承诺装置在哪？", "Today's self applies an extra discount β to tomorrow; patient far off, impatient up close. Ask: where is the commitment device?"]),
    C("concept", ["behav"], "9.1", ["不公平厌恶", "Inequity aversion"], ["人关心分配，会花钱惩罚不公（费尔–施密特 1999）。诊断：对方会觉得不公而报复吗？", "People care about splits and pay to punish unfairness (Fehr–Schmidt 1999). Ask: will they feel wronged and retaliate?"]),
    C("concept", ["behav"], "9.3", ["k 级推理", "Level-k reasoning"], ["0 级随机，1 级对 0 级最优反应，以此类推。诊断：对手推几层？我该推几层？", "Level 0 random, level 1 best-responds to level 0, and so on. Ask: how many steps does the rival think?"]),
    C("concept", ["behav"], "9.4", ["助推", "Nudge"], ["不改收益、改呈现方式来改变行为（默认选项）。诊断：默认是什么？谁受益？", "Change behavior via presentation, not payoffs (defaults). Ask: what is the default? Who benefits?"]),
    C("concept", ["contract"], "10.1", ["信息量原则", "Informativeness principle"], ["契约应使用一切有信息的信号（霍姆斯特姆 1979）；只奖可测会挤出不可测。", "Contracts should use every informative signal (Holmström 1979); rewarding only the measurable crowds out the rest."]),
    C("concept", ["contract"], "10.3", ["套牢问题", "Hold-up problem"], ["事后再谈判压低事前专用投资。诊断：谁该拥有资产？", "Ex-post renegotiation depresses ex-ante specific investment. Ask: who should own the asset?"]),
    C("concept", ["io"], "11.4", ["双边市场", "Two-sided market"], ["一边补贴一边收费；哪边更在乎另一边就向哪边收费少。", "Subsidize one side, charge the other; charge less to the side the other cares about more."]),
    C("concept", ["collective"], "12.1", ["搭便车", "Free riding"], ["人人受益无人出钱；群体越大越严重（奥尔森 1965）。诊断：我不出，别人会出吗？", "Everyone benefits, no one pays; worse in large groups (Olson 1965). Ask: if I don't contribute, will others?"]),
    C("concept", ["collective"], "12.2", ["奥斯特罗姆设计原则", "Ostrom's design principles"], ["清晰边界、本地规则、集体决策、监督、分级制裁、冲突解决、自治权、嵌套。", "Clear boundaries, local rules, collective choice, monitoring, graduated sanctions, conflict resolution, autonomy, nesting."]),
    C("concept", ["collective"], "12.4", ["寻租", "Rent-seeking"], ["争夺现成租金的花费被耗散（塔洛克 1967）。诊断：多少钱花在争而非产？", "Spending to capture existing rents is dissipated (Tullock 1967). Ask: how much is spent fighting rather than producing?"]),
    C("concept", ["mech"], "13.2", ["威尔逊准则", "Wilson doctrine"], ["好机制应少依赖共同知识与先验（威尔逊 1987）。诊断：我的设计依赖多少“我知道”？", "Good mechanisms should rely little on common knowledge and priors (Wilson 1987). Ask: how much 'I know' does my design rely on?"]),
    C("concept", ["newera"], "18.3", ["MEV", "MEV"], ["排序交易的租金：最大可提取价值；本质是一场排序拍卖。", "Rents from ordering transactions: maximal extractable value; at heart an ordering auction."]),
    C("concept", ["newera"], "18.4", ["女巫攻击", "Sybil attack"], ["伪造多个身份骗取“一人一票”式机制。诊断：没有身份，怎么防伪装？", "Faking many identities to game one-person-one-vote mechanisms. Ask: without identity, how do you stop impersonation?"]),
    C("concept", ["newera"], "19.1", ["算法合谋", "Algorithmic collusion"], ["独立定价算法自学出默契高价（卡尔瓦诺等 2020）。诊断：谁在定价？多久对局一次？", "Independent pricing algorithms learn tacit high prices (Calvano et al. 2020). Ask: who sets prices? How often do they meet?"]),
    // 人物
    C("person", ["io"], "11.1", ["古诺", "Cournot"], ["1838 年，产量竞争的均衡，比纳什早 112 年。", "1838, quantity-competition equilibrium, 112 years before Nash."], 1838),
    C("person", ["game"], "1.5", ["策梅洛", "Zermelo"], ["1913 年国际象棋定理：有限完美信息博弈可逆向归纳求解。", "1913, the chess theorem: finite perfect-information games solve by backward induction."], 1913),
    C("person", ["game"], "14.1", ["冯·诺依曼", "von Neumann"], ["1928 极小极大定理；1944 与摩根斯坦《博弈论与经济行为》。", "1928 minimax theorem; 1944 Theory of Games and Economic Behavior with Morgenstern."], 1928),
    C("person", ["contract"], "10.4", ["科斯", "Coase"], ["1937《企业的性质》；1960《社会成本问题》。Nobel 1991。", "1937 The Nature of the Firm; 1960 The Problem of Social Cost. Nobel 1991."], 1937),
    C("person", ["game"], "1.3", ["纳什", "Nash"], ["1950 均衡点（两页）；1950 讨价还价问题；1951 非合作博弈。Nobel 1994。", "1950 equilibrium points (two pages); 1950 the bargaining problem; 1951 non-cooperative games. Nobel 1994."], 1950),
    C("person", ["mech"], "5.4", ["阿罗", "Arrow"], ["1951《社会选择与个人价值》，不可能定理。Nobel 1972。", "1951 Social Choice and Individual Values, the impossibility theorem. Nobel 1972."], 1951),
    C("person", ["behav"], "8.1", ["西蒙", "Simon"], ["1955 有限理性、满意即可。Nobel 1978。", "1955 bounded rationality, satisficing. Nobel 1978."], 1955),
    C("person", ["game"], "2.2", ["谢林", "Schelling"], ["1960《冲突的战略》：聚焦点、承诺、可信威胁。Nobel 2005。", "1960 The Strategy of Conflict: focal points, commitment, credible threats. Nobel 2005."], 1960),
    C("person", ["mech"], "5.1", ["赫维茨", "Hurwicz"], ["1960 / 1972 机制与激励相容。Nobel 2007。", "1960 / 1972 mechanisms and incentive compatibility. Nobel 2007."], 1960),
    C("person", ["auction"], "6.1", ["维克里", "Vickrey"], ["1961 二价拍卖与收入等价雏形。Nobel 1996（公布三天后去世）。", "1961 second-price auctions and the seed of revenue equivalence. Nobel 1996 (died three days after the announcement)."], 1961),
    C("person", ["match"], "7.1", ["盖尔–沙普利", "Gale–Shapley"], ["1962 延迟接受算法。沙普利 Nobel 2012。", "1962 the deferred-acceptance algorithm. Shapley Nobel 2012."], 1962),
    C("person", ["collective"], "12.4", ["布坎南–塔洛克", "Buchanan–Tullock"], ["1962《同意的计算》；塔洛克 1967 寻租。布坎南 Nobel 1986。", "1962 The Calculus of Consent; Tullock 1967 rent-seeking. Buchanan Nobel 1986."], 1962),
    C("person", ["game"], "1.5", ["塞尔滕", "Selten"], ["1965 子博弈完美；1975 颤抖手；1978 连锁店悖论。Nobel 1994。", "1965 subgame perfection; 1975 trembling hand; 1978 chain-store paradox. Nobel 1994."], 1965),
    C("person", ["collective"], "12.1", ["奥尔森", "Olson"], ["1965《集体行动的逻辑》：大群体更难合作。", "1965 The Logic of Collective Action: large groups cooperate less."], 1965),
    C("person", ["info"], "4.1", ["海萨尼", "Harsanyi"], ["1967–68 不完全信息博弈：类型与先验。Nobel 1994。", "1967–68 games with incomplete information: types and priors. Nobel 1994."], 1967),
    C("person", ["info"], "4.2", ["阿克洛夫", "Akerlof"], ["1970 柠檬市场。Nobel 2001。", "1970 The Market for Lemons. Nobel 2001."], 1970),
    C("person", ["info"], "4.3", ["莫里斯", "Mirrlees"], ["1971 最优所得税：单交叉与信息租金。Nobel 1996。", "1971 optimal income taxation: single crossing and information rents. Nobel 1996."], 1971),
    C("person", ["info"], "4.2", ["斯宾塞", "Spence"], ["1973 工作市场信号：文凭是有成本的信号。Nobel 2001。", "1973 Job Market Signaling: a diploma is a costly signal. Nobel 2001."], 1973),
    C("person", ["game"], "3.5", ["梅纳德·史密斯", "Maynard Smith"], ["1973（与普莱斯）ESS；1982《演化与博弈论》。", "1973 (with Price) ESS; 1982 Evolution and the Theory of Games."], 1973),
    C("person", ["mech"], "5.4", ["吉伯德 / 萨特斯维特", "Gibbard / Satterthwaite"], ["1973 / 1975：防操纵投票只能是独裁。", "1973 / 1975: strategy-proof voting must be dictatorial."], 1973),
    C("person", ["game"], "3.1", ["奥曼", "Aumann"], ["1959 重复博弈；1974 相关均衡。Nobel 2005。", "1959 repeated games; 1974 correlated equilibrium. Nobel 2005."], 1974),
    C("person", ["behav"], "8.1", ["卡尼曼–特沃斯基", "Kahneman–Tversky"], ["1974 启发式与偏差；1979 前景理论；1992 累积前景理论。卡尼曼 Nobel 2002。", "1974 heuristics and biases; 1979 prospect theory; 1992 cumulative prospect theory. Kahneman Nobel 2002."], 1979),
    C("person", ["contract"], "10.4", ["威廉姆森", "Williamson"], ["1975《市场与层级》；1985 资产专用性。Nobel 2009。", "1975 Markets and Hierarchies; 1985 asset specificity. Nobel 2009."], 1975),
    C("person", ["info"], "4.3", ["罗斯柴尔德–斯蒂格利茨", "Rothschild–Stiglitz"], ["1976 保险市场的甄别均衡。斯蒂格利茨 Nobel 2001。", "1976 screening equilibrium in insurance markets. Stiglitz Nobel 2001."], 1976),
    C("person", ["mech"], "5.1", ["马斯金", "Maskin"], ["1977（1999 发表）纳什实施。Nobel 2007。", "1977 (published 1999) Nash implementation. Nobel 2007."], 1977),
    C("person", ["contract"], "10.1", ["霍姆斯特姆", "Holmström"], ["1979 道德风险与可观察性；1982 团队；1991 多任务。Nobel 2016。", "1979 moral hazard and observability; 1982 teams; 1991 multitasking. Nobel 2016."], 1979),
    C("person", ["behav"], "8.3", ["塞勒", "Thaler"], ["1980 消费者选择；1985 心理账户；2008《助推》。Nobel 2017。", "1980 consumer choice; 1985 mental accounting; 2008 Nudge. Nobel 2017."], 1980),
    C("person", ["auction"], "6.3", ["迈尔森", "Myerson"], ["1979 激励相容；1981 最优拍卖；1983 与萨特斯维特。Nobel 2007。", "1979 incentive compatibility; 1981 optimal auctions; 1983 with Satterthwaite. Nobel 2007."], 1981),
    C("person", ["contract"], "10.2", ["拉齐尔–罗森", "Lazear–Rosen"], ["1981 锦标赛：晋升像拍卖。", "1981 rank-order tournaments: promotion works like an auction."], 1981),
    C("person", ["auction"], "6.2", ["米尔格罗姆–韦伯", "Milgrom–Weber"], ["1982 关联价值与联系原理。米尔格罗姆 Nobel 2020。", "1982 affiliated values and the linkage principle. Milgrom Nobel 2020."], 1982),
    C("person", ["game"], "3.3", ["克雷普斯–威尔逊", "Kreps–Wilson"], ["1982 声誉与不完全信息（同年米尔格罗姆–罗伯茨）。", "1982 reputation with incomplete information (Milgrom–Roberts the same year)."], 1982),
    C("person", ["newera"], "18.5", ["戴蒙德–迪布维格", "Diamond–Dybvig"], ["1983 银行挤兑是协调博弈的坏均衡。Nobel 2022。", "1983 bank runs as the bad equilibrium of a coordination game. Nobel 2022."], 1983),
    C("person", ["match"], "7.2", ["罗斯", "Roth"], ["1984 NRMP；1991 英国医生市场；2004 肾脏交换。Nobel 2012。", "1984 the NRMP; 1991 British medical markets; 2004 kidney exchange. Nobel 2012."], 1984),
    C("person", ["game"], "3.2", ["阿克塞尔罗德", "Axelrod"], ["1984《合作的进化》：以牙还牙赢了锦标赛。", "1984 The Evolution of Cooperation: tit for tat won the tournament."], 1984),
    C("person", ["contract"], "10.3", ["格罗斯曼–哈特–穆尔", "Grossman–Hart–Moore"], ["1986 / 1990 不完全契约与产权。哈特 Nobel 2016。", "1986 / 1990 incomplete contracts and property rights. Hart Nobel 2016."], 1986),
    C("person", ["auction"], "13.2", ["威尔逊", "Wilson"], ["1969 / 1977 共同价值拍卖；1987 威尔逊准则。Nobel 2020。", "1969 / 1977 common-value bidding; 1987 the Wilson doctrine. Nobel 2020."], 1987),
    C("person", ["collective"], "12.2", ["奥斯特罗姆", "Ostrom"], ["1990《公共事物的治理之道》。Nobel 2009。", "1990 Governing the Commons. Nobel 2009."], 1990),
    C("person", ["collective"], "12.5", ["诺思", "North"], ["1990《制度、制度变迁与经济绩效》。Nobel 1993。", "1990 Institutions, Institutional Change and Economic Performance. Nobel 1993."], 1990),
    C("person", ["collective"], "12.5", ["格雷夫", "Greif"], ["1993 马格里布商人；2006《制度与通向现代经济之路》。", "1993 the Maghribi traders; 2006 Institutions and the Path to the Modern Economy."], 1993),
    C("person", ["behav"], "8.5", ["莱布森", "Laibson"], ["1997 黄金蛋与双曲贴现：β–δ 偏好。", "1997 Golden Eggs and Hyperbolic Discounting: β–δ preferences."], 1997),
    C("person", ["behav"], "9.1", ["费尔–施密特", "Fehr–Schmidt"], ["1999 不公平厌恶：公平写进效用函数。", "1999 inequity aversion: fairness in the utility function."], 1999),
    C("person", ["behav"], "9.3", ["卡梅勒", "Camerer"], ["2003《行为博弈论》：认知层级与实验。", "2003 Behavioral Game Theory: cognitive hierarchies and experiments."], 2003),
    C("person", ["io"], "11.4", ["罗歇–梯若尔", "Rochet–Tirole"], ["2003 双边市场的平台竞争。梯若尔 Nobel 2014。", "2003 platform competition in two-sided markets. Tirole Nobel 2014."], 2003),
    C("person", ["auction"], "14.3", ["米尔格罗姆", "Milgrom"], ["2004《拍卖理论的应用》；1994 SMR 设计。Nobel 2020。", "2004 Putting Auction Theory to Work; 1994 SMR design. Nobel 2020."], 2004),
    C("person", ["newera"], "18.1", ["中本聪", "Nakamoto"], ["2008 比特币白皮书：用激励代替信任。", "2008 the Bitcoin white paper: incentives instead of trust."], 2008),
    C("person", ["mech"], "13.2", ["李（Shengwu Li）", "Shengwu Li"], ["2017 显然策略防操纵 OSP。", "2017 obviously strategy-proof mechanisms."], 2017),
    C("person", ["newera"], "19.1", ["卡尔瓦诺等", "Calvano et al."], ["2020 算法定价与合谋：算法自己学会不打价格战。", "2020 algorithmic pricing and collusion: algorithms learn not to fight price wars."], 2020),
    C("person", ["collective"], "12.5", ["阿西莫格鲁–约翰逊–罗宾逊", "Acemoglu–Johnson–Robinson"], ["2001 殖民起源；2012《国家为什么会失败》。Nobel 2024。", "2001 colonial origins; 2012 Why Nations Fail. Nobel 2024."], 2024),
    // 定理
    C("theorem", ["game"], "14.1", ["极小极大定理的条件", "Conditions of the minimax theorem"], ["两人、零和、有限：混合策略保证一个唯一的值。非零和时失效。", "Two players, zero-sum, finite: mixed strategies guarantee a unique value. Fails in non-zero-sum games."]),
    C("theorem", ["game"], "1.3", ["纳什存在定理", "Nash existence theorem"], ["任何有限博弈至少有一个（混合）纳什均衡（1950）。无限策略且收益不连续时可能没有。", "Every finite game has at least one (mixed) Nash equilibrium (1950). May fail with infinite strategies and discontinuous payoffs."]),
    C("theorem", ["game"], "3.1", ["冷酷触发维持合作的 δ", "δ for grim-trigger cooperation"], ["δ ≥ (T−R)/(T−P)。T=5, R=3, P=1 ⇒ δ ≥ 0.5。已知有限次或噪声观察时失效。", "δ ≥ (T−R)/(T−P). T=5, R=3, P=1 ⇒ δ ≥ 0.5. Fails with a known finite horizon or noisy monitoring."]),
    C("theorem", ["game"], "3.5", ["ESS 的两个条件", "The two ESS conditions"], ["u(s,s) > u(s',s)；或相等且 u(s,s') > u(s',s')。需要大群体、随机配对。", "u(s,s) > u(s',s); or equal and u(s,s') > u(s',s'). Needs a large population and random matching."]),
    C("theorem", ["mech"], "5.4", ["阿罗不可能定理", "Arrow's impossibility theorem"], ["≥3 个选项时，帕累托、IIA、非独裁不可兼得。只有两个选项或单峰偏好时不适用。", "With ≥3 options, Pareto, IIA and non-dictatorship cannot all hold. Not binding with two options or single-peaked preferences."]),
    C("theorem", ["mech"], "5.4", ["吉伯德–萨特斯维特定理", "Gibbard–Satterthwaite theorem"], ["≥3 个结果、值域全、防操纵 ⇒ 独裁。单峰域（中位选民）或有货币转移时可绕开。", "≥3 outcomes, onto, strategy-proof ⇒ dictatorial. Escaped on single-peaked domains (median voter) or with money."]),
    C("theorem", ["mech"], "5.5", ["迈尔森–萨特斯维特定理", "Myerson–Satterthwaite theorem"], ["双边交易无法同时效率、IC、IR、预算平衡；条件是估值区间重叠。", "Bilateral trade cannot be efficient, IC, IR and budget balanced at once; requires overlapping value supports."]),
    C("theorem", ["auction"], "6.1", ["收入等价定理的条件", "Conditions of revenue equivalence"], ["对称、独立私有价值、风险中性；n 人 U[0,1] 期望收入 (n−1)/(n+1)。风险厌恶、关联价值、不对称时失效。", "Symmetric, independent private values, risk neutral; n bidders on U[0,1] give (n−1)/(n+1). Fails under risk aversion, affiliation, asymmetry."]),
    C("theorem", ["auction"], "6.3", ["迈尔森最优保留价", "Myerson's optimal reserve"], ["ψ(r) = r − (1−F(r))/f(r) = 0；U[0,1] 下 r = 1/2。需要正则性（ψ 单调）。", "ψ(r) = r − (1−F(r))/f(r) = 0; r = 1/2 on U[0,1]. Requires regularity (ψ increasing)."]),
    C("theorem", ["auction"], "6.3", ["布洛–克伦佩勒定理", "Bulow–Klemperer theorem"], ["多请一个投标人的无保留价拍卖 ≥ 最优拍卖（1996）。对称 IPV、正则。", "One extra bidder with no reserve beats the optimal auction (1996). Symmetric IPV, regular."]),
    C("theorem", ["auction"], "6.2", ["联系原理", "Linkage principle"], ["关联价值下英式 ≥ 二价 ≥ 一价；公开信息提高收入（米尔格罗姆–韦伯 1982）。", "With affiliated values English ≥ second-price ≥ first-price; revealing information raises revenue (Milgrom–Weber 1982)."]),
    C("theorem", ["match"], "7.1", ["盖尔–沙普利定理", "Gale–Shapley theorem"], ["稳定匹配总存在；提议方得到最优稳定匹配；只对提议方防操纵（罗斯 1982）。", "A stable matching always exists; proposers get their optimal stable match; strategy-proof for proposers only (Roth 1982)."]),
    C("theorem", ["behav"], "9.1", ["费尔–施密特接受门槛", "Fehr–Schmidt acceptance threshold"], ["份额 ≥ α/(1+2α)：α=1 ⇒ 33%，α=0.5 ⇒ 25%。", "Share ≥ α/(1+2α): α=1 ⇒ 33%, α=0.5 ⇒ 25%."]),
    C("theorem", ["behav"], "8.5", ["β–δ 效用", "β–δ utility"], ["U = u₀ + β Σ δᵗ uₜ；β < 1 产生偏好反转。", "U = u₀ + β Σ δᵗ uₜ; β < 1 produces preference reversals."]),
    C("theorem", ["contract"], "10.2", ["拉齐尔–罗森一阶条件", "Lazear–Rosen first-order condition"], ["c'(e) = (W₁ − W₂)·g(0)：奖金差 × 噪声密度。", "c'(e) = (W₁ − W₂)·g(0): prize spread × noise density."]),
    C("theorem", ["collective"], "12.4", ["塔洛克耗散", "Tullock dissipation"], ["n 个对称竞争者总支出 = R(n−1)/n（r = 1）。", "n symmetric contestants spend R(n−1)/n in total (r = 1)."]),
    C("theorem", ["io"], "11.1", ["古诺 n 人均衡", "Cournot n-firm equilibrium"], ["q* = (a−c)/(b(n+1))；n → ∞ 时价格趋于 c。", "q* = (a−c)/(b(n+1)); price → c as n → ∞."]),
    C("theorem", ["behav"], "16.4", ["A/B 样本量", "A/B sample size"], ["每组 n ≈ 16σ²/Δ²（α = 0.05，功效 0.8）。", "n ≈ 16σ²/Δ² per group (α = 0.05, power 0.8)."]),
    C("theorem", ["mech"], "5.3", ["格林–拉丰定理", "Green–Laffont theorem"], ["效率 + DSIC 的机制必是格罗夫斯型（1977）；再要预算平衡就不可能。", "Efficient + DSIC mechanisms must be Groves mechanisms (1977); adding budget balance is impossible."]),
  ];

  // ---------- 局势 → 工具 ----------
  const S = (name, type, lever, stages, demo) => ({ name, type, lever, stages, demo });
  const sits = [
    S(["竞品突然降价 20%", "A rival suddenly cuts prices 20%"], ["重复伯特兰 / 囚徒困境", "Repeated Bertrand / prisoner's dilemma"], ["别立刻跟；差异化、发克制信号、看未来的影子", "Don't match at once; differentiate, signal restraint, weigh the shadow of the future"], ["3.4", "11.1"], "cartel-stability"),
    S(["融资谈判被压估值", "Investor pushes your valuation down"], ["讨价还价（外部选择 + 耐心）", "Bargaining (outside option + patience)"], ["造出第二份 term sheet；别暴露时间压力", "Create a second term sheet; never reveal time pressure"], ["2.5", "10.5"], "bargaining-table"),
    S(["招聘：怎么筛出真高手", "Hiring: how to find the real experts"], ["信号 / 甄别", "Signaling / screening"], ["有成本的试用项目；菜单式合同让人自选", "A costly trial project; menu contracts that let people self-select"], ["4.2", "4.3"], "menu-designer"),
    S(["定价页设几档", "How many tiers on the pricing page"], ["甄别 / 价格歧视 / 诱饵", "Screening / price discrimination / decoys"], ["版本化、中间档诱饵、锚定", "Versioning, a middle-tier decoy, anchoring"], ["11.3", "17.5"], "pricing-ladder"),
    S(["双边市场冷启动", "Marketplace cold start"], ["双边市场 / 协调博弈", "Two-sided market / coordination"], ["补贴更难的一边；先做厚度再做规模", "Subsidize the harder side; thickness before scale"], ["7.5", "11.4"], "cold-start-simulator"),
    S(["推荐 / 邀请奖励怎么设", "Designing a referral program"], ["互惠 / 公共品", "Reciprocity / public good"], ["双向奖励；把奖励框成“送给朋友”", "Two-sided rewards; frame the reward as a gift to a friend"], ["9.2", "17.1"], "trust-game-sim"),
    S(["联合创始人分股权", "Splitting equity between co-founders"], ["重复博弈 + 道德风险", "Repeated game + moral hazard"], ["四年分期归属、里程碑触发", "Four-year vesting, milestone triggers"], ["10.5"], "cap-table-incentives"),
    S(["供应商长期合同", "A long-term vendor contract"], ["套牢 / 不完全契约", "Hold-up / incomplete contracts"], ["产权配置、双源供应、事前投资保护", "Allocate ownership, dual-source, protect ex-ante investment"], ["10.3", "10.4"], "holdup-investment"),
    S(["社区 / 开源治理规则", "Community / open-source governance"], ["公地 / 集体行动", "Commons / collective action"], ["奥斯特罗姆八原则：边界、监督、分级制裁", "Ostrom's eight principles: boundaries, monitoring, graduated sanctions"], ["12.2"], "commons-simulator"),
    S(["代币 / 积分激励设计", "Token or points incentive design"], ["机制设计 + 女巫攻击", "Mechanism design + Sybil attacks"], ["身份成本、二次方资助的女巫暴露、IC 检查单", "Identity costs, the Sybil exposure of quadratic funding, the IC checklist"], ["18.2", "18.4", "5.1"], "mechanism-flow"),
    S(["上线算法定价", "Launching algorithmic pricing"], ["重复博弈 / 默契合谋", "Repeated game / tacit collusion"], ["监测算法是否学会报复；公平感边界", "Monitor whether the algorithm learns to retaliate; fairness limits"], ["17.2", "19.1"], "repeated-game-lab"),
    S(["部署 AI 智能体去谈判", "Deploying an AI agent to negotiate"], ["多智能体博弈 / 委托代理", "Multi-agent game / principal–agent"], ["智能体的目标函数就是一份契约", "The agent's objective function is a contract"], ["19.1", "19.2"], "incentive-contract-lab"),
    S(["巨头宣布进入你的市场", "An incumbent announces entry into your market"], ["进入威慑 / 胆小鬼", "Entry deterrence / chicken"], ["沉没承诺、细分市场、别玩胆小鬼", "Sunk commitments, a niche, don't play chicken"], ["11.2", "2.3"], "entry-game-lab"),
    S(["卖公司 / 资产被竞购", "Selling the company or a contested asset"], ["拍卖设计", "Auction design"], ["多找一个买家胜过设保留价；共同价值防赢者诅咒", "One more bidder beats a reserve; guard against the winner's curse"], ["6.1", "6.3"], "auction-simulator"),
    S(["竞标关键词广告", "Bidding for keyword ads"], ["GSP 位置拍卖", "GSP position auction"], ["按边际价值出价；GSP 下不必说真话", "Bid at marginal value; truth-telling is not required under GSP"], ["6.5"], "gsp-vs-vcg"),
    S(["销售团队激励", "Sales-team incentives"], ["委托代理 / 多任务 / 锦标赛", "Principal–agent / multitasking / tournament"], ["信息量原则；别只奖可测的", "Informativeness principle; don't reward only the measurable"], ["10.1", "10.2"], "contract-optimizer"),
    S(["项目总延期", "Projects always run late"], ["规划谬误", "Planning fallacy"], ["外部视角：同类项目基准率", "Outside view: base rates for similar projects"], ["8.4"], "calibration-trainer"),
    S(["订阅流失 / 默认选项", "Subscription churn / defaults"], ["现时偏差 / 助推", "Present bias / nudges"], ["默认、提醒、承诺装置；诚实的取消路径", "Defaults, reminders, commitment devices; an honest cancel path"], ["8.5", "9.4"], "choice-architect"),
    S(["用户觉得涨价不公平", "Users say the price rise is unfair"], ["公平偏好 / 参照点", "Fairness / reference points"], ["解释成本、时机、框架；别在雪天涨铲子价", "Explain costs, timing and framing; don't raise shovel prices in a snowstorm"], ["9.1", "17.2"], "fairness-utility-lab"),
    S(["要不要做 A/B", "Should we run an A/B test"], ["实验设计", "Experimental design"], ["先算样本量、预注册、警惕多重比较", "Compute sample size first, preregister, beware multiple comparisons"], ["16.4", "9.5"], "replication-simulator"),
    S(["群里没人出力", "Nobody contributes in the group"], ["搭便车", "Free riding"], ["小群体、贡献可见、匹配资助", "Small groups, visible contributions, matching funds"], ["12.1"], "public-goods-game"),
    S(["所有投资人都看好同一赛道", "Every investor loves the same sector"], ["信息瀑布 / 共同价值", "Information cascade / common value"], ["找独立信号；赢了先问“为什么是我”", "Find independent signals; if you win, ask why me"], ["6.2", "15.3"], "winners-curse-lab"),
  ];
  cards.push(...sits.map((s) => C("situation", ["situation"], s.stages[0], s.name, [s.type[0] + "。杠杆：" + s.lever[0], s.type[1] + ". Lever: " + s.lever[1]])));

  const kindName = { concept: T("概念", "Concept"), person: T("人物", "Person"), theorem: T("定理", "Theorem"), situation: T("局势", "Situation") };
  const tagName = { game: T("博弈论", "Game theory"), info: T("信息", "Information"), mech: T("机制设计", "Mechanism design"), auction: T("拍卖", "Auctions"), match: T("匹配", "Matching"), behav: T("行为", "Behavioral"), contract: T("契约", "Contracts"), io: T("产业", "Competition"), collective: T("集体行动", "Collective action"), newera: T("新经济", "New economy"), situation: T("局势", "Situations") };

  // ---------- 阶段号 → 课程链接（从 manifest 动态读取；读不到就退化为纯文本） ----------
  let stageMap = null;
  import("../content/manifest.js").then((m) => {
    stageMap = new Map();
    for (const s of m.COURSE.stages) s.lessons.forEach((l, i) => { if (l.status === "ready") stageMap.set(String(s.n) + "." + (i + 1), l.id); });
    paint();
  }).catch(() => {});
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const stageLink = (st) => {
    const label = T("阶段 ", "Stage ") + st;
    const id = stageMap && stageMap.get(st);
    return id ? `<a class="xref" href="#lesson/${id}">${label}</a>` : `<span class="pill">${label}</span>`;
  };

  // ---------- 进度状态（SM-2 式） ----------
  let state = { cards: {}, graded: 0, correct: 0, streak: 0, best: 0 };
  try { const raw = localStorage.getItem(KEY); if (raw) { const s = JSON.parse(raw); if (s && s.cards) state = Object.assign(state, s); } } catch (e) { /* 无存储也能用 */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* 忽略 */ } };
  const cs = (id) => state.cards[id] || (state.cards[id] = { iv: 0, ease: 2.5, due: 0, reps: 0, lapses: 0 });
  const isDue = (c, now) => cs(c.id).due <= now;
  function grade(c, g) {
    const s = cs(c.id), now = Date.now();
    s.reps++;
    if (g === 0) { s.iv = 0; s.ease = Math.max(1.3, s.ease - 0.2); s.lapses++; s.due = now + 60000; }
    else if (g === 1) { s.iv = Math.max(0.5, s.iv * 1.2); s.ease = Math.max(1.3, s.ease - 0.15); s.due = now + s.iv * DAY; }
    else if (g === 2) { s.iv = s.iv === 0 ? 1 : s.iv * s.ease; s.due = now + s.iv * DAY; }
    else { s.iv = s.iv === 0 ? 4 : s.iv * s.ease * 1.3; s.ease += 0.15; s.due = now + s.iv * DAY; }
    state.graded++;
    if (g >= 2) { state.correct++; state.streak++; state.best = Math.max(state.best, state.streak); } else state.streak = 0;
    save();
  }

  // ---------- 骨架 ----------
  let mode = "lookup", drillKind = "all", decade = "all", query = "", current = null, revealed = false, sitIdx = 0;
  const inputStyle = "width:100%;box-sizing:border-box;padding:9px 12px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font:inherit;font-size:14px";
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🗂 速查表钻练器：查、练、找局势、看年表", "🗂 Cheat-sheet drill: look up, drill, find your situation, browse the timeline")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="csd-seg">
          <button data-m="lookup" class="on">${T("查找", "Lookup")}</button>
          <button data-m="drill">${T("钻练", "Drill")}</button>
          <button data-m="sit">${T("局势查找", "Situation finder")}</button>
          <button data-m="tl">${T("时间线", "Timeline")}</button>
        </div>
      </div>
      <div id="csd-panel"></div>
      <p class="demo-tip">${T(
        "决策里卡住时用<strong>查找</strong>（任何字段都能搜：人名、年份、公式、阶段号）；每天十分钟用<strong>钻练</strong>。你反复答“重来”的卡片，就是该回去重读的阶段——<strong>这张表在给读者打分，不是读者在给表打分。</strong>掌握度条按主题分组：哪根最短，哪一层的功夫最薄。",
        "Use <strong>Lookup</strong> when you are stuck in a decision (every field is searchable: names, years, formulas, stage numbers); use <strong>Drill</strong> for ten minutes a day. The cards you keep marking “again” are the stages to reread — <strong>the sheet grades the reader, not the other way around.</strong> The mastery bars are grouped by topic: the shortest bar is your thinnest layer."
      )}</p>
    </div>`;
  const panel = root.querySelector("#csd-panel");

  root.querySelectorAll("#csd-seg button").forEach((b) => b.addEventListener("click", () => {
    mode = b.dataset.m;
    root.querySelectorAll("#csd-seg button").forEach((x) => x.classList.toggle("on", x === b));
    paint();
  }));

  // ---------- 查找 ----------
  function paintLookup() {
    const q = query.trim().toLowerCase();
    const hits = q ? cards.filter((c) => [c.q[0], c.q[1], c.a[0], c.a[1], c.st, kindName[c.k], ...c.tags.map((t) => tagName[t]), c.yr ? String(c.yr) : ""].join(" ").toLowerCase().includes(q)) : cards;
    const shown = hits.slice(0, 40);
    panel.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("搜任何字段：概念、人名、年份、公式片段、阶段号（例：“1961”“保留价”“δ”“6.3”）", "Search any field: concept, name, year, formula fragment, stage number (e.g. “1961”, “reserve”, “δ”, “6.3”)")}</label>
        <input id="csd-q" type="text" value="${esc(query)}" placeholder="${T("输入关键词……", "Type a keyword…")}" style="${inputStyle}" />
        <div class="demo-meta">${T("命中", "Matches")}${T("：", ": ")}<b>${hits.length}</b> / ${cards.length}${hits.length > 40 ? T("（只显示前 40 条，继续输入以收窄）", " (showing the first 40 — keep typing to narrow)") : ""}</div>
      </div>
      <div class="demo-block">
        <table class="pm"><tr><th>${T("类型", "Type")}</th><th>${T("条目", "Entry")}</th><th>${T("一句话", "One line")}</th><th>${T("阶段", "Stage")}</th></tr>
        ${shown.map((c) => `<tr><td>${kindName[c.k]}${c.yr ? " · " + c.yr : ""}</td><td style="text-align:left"><b>${esc(L(c.q))}</b></td><td style="text-align:left">${esc(L(c.a))}</td><td>${stageLink(c.st)}</td></tr>`).join("")}
        ${shown.length === 0 ? `<tr><td colspan="4">${T("没有匹配——换个词，或者搜阶段号。", "No matches — try another word, or a stage number.")}</td></tr>` : ""}
        </table>
      </div>`;
    const inp = panel.querySelector("#csd-q");
    inp.addEventListener("input", () => { query = inp.value; const pos = inp.selectionStart; paintLookup(); const n = panel.querySelector("#csd-q"); n.focus(); n.setSelectionRange(pos, pos); });
  }

  // ---------- 钻练 ----------
  const pool = () => cards.filter((c) => drillKind === "all" || c.k === drillKind);
  function pickCard() {
    const now = Date.now();
    const due = pool().filter((c) => isDue(c, now));
    if (!due.length) return null;
    // 新卡与到期卡混排；优先“重来”过的（间隔为 0）
    due.sort((a, b) => (cs(a.id).iv - cs(b.id).iv) || (cs(a.id).due - cs(b.id).due) || (Math.random() - 0.5));
    return due[0];
  }
  const fmtIv = (iv) => iv === 0 ? T("1 分钟", "1 min") : iv < 1 ? T("12 小时", "12 h") : iv < 2 ? T("1 天", "1 day") : Math.round(iv) + T(" 天", " days");
  function paintDrill() {
    const now = Date.now();
    const p = pool();
    const due = p.filter((c) => isDue(c, now)).length;
    const acc = state.graded ? Math.round(100 * state.correct / state.graded) : 0;
    if (!current || !p.includes(current) || (!revealed && !isDue(current, now))) { current = pickCard(); revealed = false; }
    const tags = Object.keys(tagName);
    const mastery = tags.map((t) => { const cs_ = cards.filter((c) => c.tags.includes(t)); const known = cs_.filter((c) => cs(c.id).iv >= 1).length; return { t, n: cs_.length, known, pct: cs_.length ? Math.round(100 * known / cs_.length) : 0 }; });
    let cardHtml;
    if (!current) {
      const next = p.map((c) => cs(c.id).due).filter((d) => d > now).sort((a, b) => a - b)[0];
      const wait = next ? Math.max(1, Math.round((next - now) / 60000)) : 0;
      cardHtml = `<div class="done-banner">${T("这一组暂时没有到期卡片。", "No cards due in this set right now.")} ${next ? (wait < 90 ? T("下一张 " + wait + " 分钟后到期。", "Next card due in " + wait + " min.") : T("下一张约 " + Math.round(wait / 60) + " 小时后到期。", "Next card due in about " + Math.round(wait / 60) + " h.")) : ""} ${T("换一个类型继续，或去“查找”。", "Switch type to continue, or go to Lookup.")}</div>`;
    } else {
      const s = cs(current.id);
      cardHtml = `<div class="scn">
        <div class="scn-meta">${kindName[current.k]} · ${current.tags.map((t) => tagName[t]).join(" · ")} · ${s.reps ? T("第 " + (s.reps + 1) + " 次复习", "review #" + (s.reps + 1)) : T("新卡", "new card")}</div>
        <div class="scn-q"><b>${esc(L(current.q))}</b>${current.k === "person" ? T("——哪年、做了什么？", " — which year, what work?") : current.k === "situation" ? T("——这是哪类博弈？杠杆是什么？", " — which game type, what lever?") : current.k === "theorem" ? T("——陈述与条件？", " — statement and condition?") : T("——定义与诊断问题？", " — definition and diagnostic question?")}</div>
        ${revealed ? `<div class="demo-log"><div class="ok">${esc(L(current.a))}</div><div>${T("重读", "Reread")}${T("：", ": ")}${stageLink(current.st)}</div></div>
          <div class="demo-btns" id="csd-grades">
            <button class="demo-btn" data-g="0">${T("重来", "Again")} <span class="pill bad">${fmtIv(0)}</span></button>
            <button class="demo-btn" data-g="1">${T("困难", "Hard")} <span class="pill">${fmtIv(Math.max(0.5, s.iv * 1.2))}</span></button>
            <button class="demo-btn" data-g="2">${T("记得", "Good")} <span class="pill ok">${fmtIv(s.iv === 0 ? 1 : s.iv * s.ease)}</span></button>
            <button class="demo-btn" data-g="3">${T("太简单", "Easy")} <span class="pill ok">${fmtIv(s.iv === 0 ? 4 : s.iv * s.ease * 1.3)}</span></button>
          </div>` : `<div class="demo-btns"><button class="demo-btn active" id="csd-reveal">${T("先在心里答，再翻面", "Answer in your head, then flip")}</button></div>`}
      </div>`;
    }
    panel.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("抽哪类卡", "Which cards")}</label>
        <div class="demo-btns" id="csd-kinds">${["all", "concept", "person", "theorem", "situation"].map((k) => `<button class="demo-btn ${drillKind === k ? "active" : ""}" data-k="${k}">${k === "all" ? T("全部", "All") : kindName[k]}</button>`).join("")}</div>
        <div class="stat-row">
          <div class="stat"><div class="k">${T("到期卡片", "Due now")}</div><div class="v acc">${due}<span style="font-size:12px;color:var(--muted)"> / ${p.length}</span></div></div>
          <div class="stat"><div class="k">${T("准确率", "Accuracy")}</div><div class="v ${acc >= 70 ? "pos" : state.graded ? "neg" : ""}">${state.graded ? acc + "%" : "–"}</div></div>
          <div class="stat"><div class="k">${T("连胜", "Streak")}</div><div class="v">${state.streak}<span style="font-size:12px;color:var(--muted)"> ${T("最佳", "best")} ${state.best}</span></div></div>
          <div class="stat"><div class="k">${T("已评分", "Graded")}</div><div class="v">${state.graded}</div></div>
        </div>
      </div>
      <div class="demo-block">${cardHtml}</div>
      <div class="demo-block">
        <label class="demo-label">${T("掌握度（间隔 ≥ 1 天的卡片比例，按主题）", "Mastery (share of cards with interval ≥ 1 day, by topic)")}</label>
        ${mastery.map((m) => `<div class="bar2"><div class="lab">${tagName[m.t]}</div><div class="track"><div class="fill" style="width:${m.pct}%;background:${m.pct >= 60 ? "var(--green)" : m.pct >= 25 ? "var(--orange)" : "var(--red)"}"></div></div><div class="val">${m.known}/${m.n}</div></div>`).join("")}
        <div class="demo-btns"><button class="demo-btn" id="csd-reset">${T("清空进度", "Reset progress")}</button></div>
      </div>`;
    panel.querySelectorAll("#csd-kinds button").forEach((b) => b.addEventListener("click", () => { drillKind = b.dataset.k; current = null; revealed = false; paintDrill(); }));
    const rv = panel.querySelector("#csd-reveal"); if (rv) rv.addEventListener("click", () => { revealed = true; paintDrill(); });
    panel.querySelectorAll("#csd-grades button").forEach((b) => b.addEventListener("click", () => { grade(current, +b.dataset.g); current = null; revealed = false; paintDrill(); }));
    panel.querySelector("#csd-reset").addEventListener("click", () => { state = { cards: {}, graded: 0, correct: 0, streak: 0, best: 0 }; save(); current = null; revealed = false; paintDrill(); });
  }

  // ---------- 局势查找 ----------
  function paintSit() {
    const s = sits[sitIdx];
    panel.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("你现在的局势最像哪一个？", "Which of these looks most like your situation?")}</label>
        <select id="csd-sit" style="${inputStyle}">${sits.map((x, i) => `<option value="${i}" ${i === sitIdx ? "selected" : ""}>${esc(L(x.name))}</option>`).join("")}</select>
      </div>
      <div class="cmp-3">
        <div class="cmp-cell hl"><h5>${T("博弈类型", "Game type")}</h5><b>${esc(L(s.type))}</b></div>
        <div class="cmp-cell"><h5>${T("杠杆", "Lever")}</h5>${esc(L(s.lever))}</div>
        <div class="cmp-cell cold"><h5>${T("重读与演示", "Reread & demo")}</h5>${s.stages.map(stageLink).join(" · ")}<div class="demo-meta">${T("演示", "Demo")}${T("：", ": ")}<code>${s.demo}</code></div></div>
      </div>
      <div class="demo-meta">${T("这一行只给“最像的一类”。用五步法（阶段 16.1）写出玩家、策略、信息、收益、时序之后，再确认它是否真的适用——同一个“竞品降价”可能是重复博弈的试探，也可能是清库存。", "This row gives only the closest-looking class. Write the players, strategies, information, payoffs and timing with the five-step method (Stage 16.1) before trusting it — the same price cut can be a probe in a repeated game or just inventory clearing.")}</div>`;
    panel.querySelector("#csd-sit").addEventListener("change", (e) => { sitIdx = +e.target.value; paintSit(); });
  }

  // ---------- 时间线 ----------
  function paintTl() {
    const people = cards.filter((c) => c.k === "person").slice().sort((a, b) => a.yr - b.yr);
    const decades = ["all", "pre", "1950", "1960", "1970", "1980", "1990", "2000"];
    const dLabel = (d) => d === "all" ? T("全部", "All") : d === "pre" ? T("1950 以前", "Before 1950") : d === "2000" ? "2000+" : d + T(" 年代", "s");
    const inDec = (y) => decade === "all" || (decade === "pre" ? y < 1950 : decade === "2000" ? y >= 2000 : y >= +decade && y < +decade + 10);
    const shown = people.filter((c) => inDec(c.yr));
    panel.innerHTML = `
      <div class="demo-block">
        <div class="demo-btns" id="csd-dec">${decades.map((d) => `<button class="demo-btn ${decade === d ? "active" : ""}" data-d="${d}">${dLabel(d)}</button>`).join("")}</div>
        <div class="demo-meta">${T("按主要工作的年份排序；", "Sorted by the year of the main work; ")}${shown.length} ${T("人", "people")}${T("。注意工作年份与诺贝尔年份通常相差 20–40 年。", ". Note that the year of the work and the Nobel year are usually 20–40 years apart.")}</div>
      </div>
      <div class="tl">${shown.map((c) => `<div class="tl-item"><span class="when">${c.yr}</span><b>${esc(L(c.q))}</b> — ${esc(L(c.a))} ${stageLink(c.st)}</div>`).join("")}</div>`;
    panel.querySelectorAll("#csd-dec button").forEach((b) => b.addEventListener("click", () => { decade = b.dataset.d; paintTl(); }));
  }

  function paint() {
    if (mode === "lookup") paintLookup();
    else if (mode === "drill") paintDrill();
    else if (mode === "sit") paintSit();
    else paintTl();
  }
  paint();
}
