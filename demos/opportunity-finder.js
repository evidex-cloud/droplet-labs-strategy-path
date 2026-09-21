// 交互演示：机会匹配器——选座位（创业者/开发者/投资者/学者）、技能、兴趣、风险偏好与时间跨度，
// 用一个透明的加权匹配给约 30 条机会打分排序，生成一页论题（博弈/机制/护城河/第一个实验/该重读的阶段），
// 并算出“哪两个输入最能改变排名”。不构成投资建议。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const ST = (s) => T("阶段 " + s, "Stage " + s);

  const PERSONAS = [
    ["founder", T("创业者", "Founder")],
    ["developer", T("产品/开发者", "Product / Developer")],
    ["investor", T("投资者", "Investor")],
    ["scholar", T("学者/好奇者", "Scholar")],
  ];
  const SKILLS = [
    ["code", T("写代码", "Code")],
    ["data", T("数据分析", "Data")],
    ["domain", T("行业经验", "Domain expertise")],
    ["capital", T("资本", "Capital")],
    ["research", T("研究训练", "Research")],
  ];
  const INTERESTS = [
    ["mkt", T("市场/平台", "Marketplaces")],
    ["ai", T("AI", "AI")],
    ["crypto", T("加密", "Crypto")],
    ["consumer", T("消费者", "Consumer")],
    ["b2b", T("B2B", "B2B")],
    ["public", T("公共品", "Public goods")],
  ];
  // 阶段 19.6 的六类护城河
  const MOATS = [
    T("身份绑定的网络", "Identity-bound network"),
    T("关于你的数据", "Data-about-you switching costs"),
    T("监管与实体资产", "Regulation & physical assets"),
    T("品牌即承诺", "Brand as commitment"),
    T("学习速度", "Learning speed"),
    T("与模型层互补", "Complementarity with the model layer"),
  ];
  const RISK_LABEL = [T("很低", "very low"), T("低", "low"), T("中", "medium"), T("高", "high"), T("很高", "very high")];
  const HORIZON_LABEL = [T("< 1 年", "< 1 yr"), T("1–2 年", "1–2 yrs"), T("2–3 年", "2–3 yrs"), T("3–5 年", "3–5 yrs"), T("5 年+", "5+ yrs")];

  // 机会数据：fit = {f,d,i,s} 四座位契合度；skills 所需技能；tags 兴趣；moat 0–5；risk/horizon 1–5
  const O = (o) => o;
  const OPPS = [
    O({ id: "provenance", title: T("为 AI 淹没的网络建来源与声誉基础设施", "Provenance & reputation infrastructure for an AI-flooded web"), fit: { f: 1, d: 0.7, i: 0.7, s: 0.4 }, skills: ["code", "domain"], tags: ["ai", "b2b", "consumer"], stages: ["17.1", "18.4", "4.2"], reread: "17.1", moat: 0, risk: 3, horizon: 3,
      players: T("内容生产者、平台、背书者、读者；生成内容让“费力=可信”的信号失效", "Content producers, platforms, endorsers, readers; generated content breaks the signal “effort = credibility”"),
      mech: T("可验证来源 + 校准背书（背书错要付声誉成本，贝叶斯收缩）", "Verifiable provenance + calibrated attestations (endorsers pay reputational cost; Bayesian shrinkage)"),
      riskText: T("没有身份层时女巫可批量伪造背书", "Without an identity layer Sybils forge attestations in bulk"),
      whyNow: T("内容生产成本两年内下降几个数量级，验证成本没有", "Producing content got orders of magnitude cheaper in two years; verifying it did not"),
      first: T("找一家评分正被生成内容稀释的招聘或二手平台做试点", "Pilot with a hiring or second-hand platform whose ratings are being diluted by generated content"),
      exp: T("在一类商品上引入校准背书，切换实验比较成交纠纷率", "Switchback: introduce calibrated attestations on one category and compare dispute rates") }),
    O({ id: "collusion-audit", title: T("算法定价的合谋审计与合规工具", "Collusion audits & compliance tooling for algorithmic pricing"), fit: { f: 0.9, d: 0.7, i: 0.6, s: 0.7 }, skills: ["data", "research", "domain"], tags: ["ai", "b2b"], stages: ["17.2", "19.1", "3.4"], reread: "17.2", moat: 2, risk: 4, horizon: 4,
      players: T("使用定价算法的卖家、监管者、消费者；算法之间的重复博弈", "Sellers running pricing algorithms, regulators, consumers; a repeated game among algorithms"),
      mech: T("偏离测试即服务：成本冲击是否传导、对手降价是否触发报复", "Deviation tests as a service: are cost shocks passed through, do rivals' cuts trigger retaliation"),
      riskText: T("法规可能十年不动也可能一夜落地", "Rules may sit still for a decade or land overnight"),
      whyNow: T("欧美执法机构据报道已开始就算法定价发起调查", "EU and US enforcers have reportedly opened algorithmic-pricing inquiries"),
      first: T("向使用第三方定价软件的大型零售商卖一次性审计", "Sell a one-off audit to a large retailer that uses third-party pricing software"),
      exp: T("用历史价格序列做反事实检验：成本下降 10% 时价格是否跟随", "Counterfactual test on price histories: do prices follow a 10% cost decrease") }),
    O({ id: "vertical-md", title: T("垂直市场的市场设计咨询与软件", "Market-design consulting & software for vertical marketplaces"), fit: { f: 1, d: 0.6, i: 0.5, s: 0.3 }, skills: ["domain", "code"], tags: ["mkt", "b2b"], stages: ["7.4", "7.1", "7.5"], reread: "7.4", moat: 0, risk: 3, horizon: 2,
      players: T("薄市场的买卖双方与平台；厚度、拥堵、安全三处失败点", "Buyers, sellers and the platform in a thin market; failures of thickness, congestion or safety"),
      mech: T("三原则诊断 + 延迟接受式匹配", "Three-principle diagnostics + deferred-acceptance matching"),
      riskText: T("每个垂直都小，咨询难规模化", "Each vertical is small; consulting does not scale"),
      whyNow: T("AI 代理让买方多归属变廉价，只有薄市场的对手方仍稀缺", "AI agents make buyer multi-homing cheap; only thin-market counterparties stay scarce"),
      first: T("找一位正复盘第三次冷启动失败的垂直平台创始人", "Find a vertical-platform founder writing up a third failed cold start"),
      exp: T("按城市聚类随机：一半城市用 DA 匹配，比较成交率与场外交易", "Cluster by city: DA matching in half the cities; compare fill rate and off-platform leakage") }),
    O({ id: "gig-incentives", title: T("零工与创作者平台的激励设计工具", "Incentive-design tooling for gig & creator platforms"), fit: { f: 0.8, d: 0.8, i: 0.5, s: 0.4 }, skills: ["data", "code"], tags: ["mkt", "consumer"], stages: ["17.4", "17.3", "12.1"], reread: "17.4", moat: 4, risk: 3, horizon: 2,
      players: T("平台、真实创作者、刷量者；按量线性分成是 1/n + 女巫问题", "Platform, real creators, bot farms; linear-by-volume payouts are a 1/n plus Sybil problem"),
      mech: T("带身份门槛与质量信号（同行预测）的分成机制", "Payout mechanism with identity thresholds and quality signals (peer prediction)"),
      riskText: T("平台不愿外包分成规则，只能做审计", "Platforms rarely outsource payout rules; you may only audit"),
      whyNow: T("分成不透明已成平台的公开声誉问题", "Opaque revenue sharing has become a public reputational problem"),
      first: T("向中型创作者平台的运营负责人卖一次“头部创作者流失”诊断", "Sell a top-creator-churn diagnostic to a mid-sized platform's operations lead"),
      exp: T("切换实验：单双周切换新旧分成规则，比较头部创作者留存", "Switchback by alternating weeks between payout rules; compare top-creator retention") }),
    O({ id: "calibrated-trust", title: T("AI 产品的校准信任界面", "Calibrated-trust interfaces for AI products"), fit: { f: 0.8, d: 0.9, i: 0.5, s: 0.5 }, skills: ["code", "domain"], tags: ["ai", "b2b"], stages: ["19.4", "16.4"], reread: "19.4", moat: 3, risk: 2, horizon: 2,
      players: T("AI 供应商、用户、承担责任的一方；自动化偏差与信任不足", "AI vendor, user, whoever carries liability; automation bias vs under-trust"),
      mech: T("强制核对点 + 校准置信度显示 + 依赖度指标", "Forcing functions + calibrated confidence display + reliance metrics"),
      riskText: T("显示校准会让产品看起来不自信，短期转化下降", "Calibrated displays look less confident; short-run conversion may fall"),
      whyNow: T("AI 输出的责任正从用户自负转向供应商承担", "Liability for AI output is shifting to vendors"),
      first: T("给受监管行业的一家 AI 应用商做三档置信度试点", "Pilot three-band confidence with one AI vendor in a regulated industry"),
      exp: T("A/B：低档强制复核 vs 全部复核，比较复核量与错误率", "A/B: mandatory review only in the low band vs always; compare workload and error rate") }),
    O({ id: "honest-behavioral", title: T("诚实的行为产品：承诺装置与增能", "Honest behavioral products: commitment devices & boosts"), fit: { f: 0.8, d: 0.7, i: 0.4, s: 0.5 }, skills: ["domain", "data"], tags: ["consumer", "ai"], stages: ["8.5", "9.4", "19.5"], reread: "9.4", moat: 3, risk: 4, horizon: 3,
      players: T("今天的我、明天的我、想留住我的平台", "Today's self, tomorrow's self, and the platform that wants to retain me"),
      mech: T("用户侧承诺装置 + 剥离诱饵与锚定的“用户的 AI”", "User-side commitment devices + a “user's AI” that strips decoys and anchors"),
      riskText: T("愿为“不被操纵”付费的用户可能很少", "Few users may pay not to be manipulated"),
      whyNow: T("AI 代理替用户购物，用户侧机制第一次有了载体", "AI agents shopping for users give user-side mechanisms a carrier"),
      first: T("向为员工买福利的雇主卖，而不是向个人卖", "Sell to employers buying benefits, not to individuals"),
      exp: T("随机分组：有/无承诺装置，比较 90 天目标达成率", "Randomize commitment device on/off; compare 90-day goal completion") }),
    O({ id: "compute-market", title: T("算力与推理的市场设计", "Market design for compute & inference"), fit: { f: 0.8, d: 0.9, i: 0.6, s: 0.4 }, skills: ["code", "capital"], tags: ["ai", "b2b"], stages: ["19.3", "6.3", "5.3"], reread: "19.3", moat: 5, risk: 4, horizon: 2,
      players: T("共享 GPU 的团队、云厂商、调度者；先到先得的争抢", "Teams sharing GPUs, cloud providers, the scheduler; first-come-first-served scramble"),
      mech: T("按延迟成本排序 + VCG 计价的队列；有保留价的批次现货拍卖", "Queues ordered by reported delay cost with VCG prices; batch spot auctions with reserves"),
      riskText: T("包络：云厂商明天就能把拍卖做进控制台", "Envelopment: a cloud provider can add the auction to its console tomorrow"),
      whyNow: T("推理成本已是多数 AI 产品最大的边际成本", "Inference is now the largest marginal cost line for most AI products"),
      first: T("先在一家多团队共享集群的中型公司内部落地", "Deploy inside one mid-sized company whose teams share a cluster"),
      exp: T("切换实验：按天切换队列机制与先到先得，比较等待成本", "Switchback by day between the queue mechanism and FCFS; compare total delay cost") }),
    O({ id: "data-market", title: T("数据市场与归因", "Data markets & attribution"), fit: { f: 0.7, d: 0.8, i: 0.6, s: 0.8 }, skills: ["data", "research", "code"], tags: ["ai", "b2b"], stages: ["19.2", "5.3"], reread: "19.2", moat: 1, risk: 4, horizon: 4,
      players: T("供数方、模型训练者、中介；按贡献付费无人在做", "Data suppliers, model trainers, intermediaries; nobody pays by contribution"),
      mech: T("沙普利式贡献定价 + 同行预测评估质量", "Shapley-style contribution pricing + peer prediction for quality"),
      riskText: T("沙普利近似误差可能被供数方博弈", "Suppliers may game the Shapley approximation"),
      whyNow: T("版权诉讼与授权协议正在为“数据有价”定标", "Copyright suits and licensing deals are benchmarking data prices"),
      first: T("与拥有专业语料的出版商做一次贡献定价试算", "Run a contribution-pricing trial with a publisher holding a specialized corpus"),
      exp: T("留一法 vs 沙普利近似：比较对供数方报告行为的影响", "Leave-one-out vs Shapley approximation: compare suppliers' reporting behavior") }),
    O({ id: "pg-funding", title: T("带身份层的公共品资助轨道", "Public-goods funding rails with an identity layer"), fit: { f: 0.7, d: 0.8, i: 0.4, s: 0.7 }, skills: ["code", "research"], tags: ["public", "crypto"], stages: ["12.1", "18.2", "18.4"], reread: "18.2", moat: 0, risk: 3, horizon: 4,
      players: T("捐赠者、项目方、匹配资金池、女巫", "Donors, projects, the matching pool, Sybils"),
      mech: T("成对有界 QF + 追溯性资助 + 可验证身份", "Pairwise-bounded QF + retroactive funding + verifiable identity"),
      riskText: T("身份层本身是公共品，谁付费", "The identity layer is itself a public good — who pays"),
      whyNow: T("开源与 AI 安全资助方在找比委员会更抗游说的分配法", "Open-source and AI-safety funders want allocation methods more resistant to lobbying"),
      first: T("为一家基金会跑一轮小额匹配", "Run one small matching round for a foundation"),
      exp: T("合成女巫攻击：k=10 时朴素 QF 与成对有界的匹配额差多少", "Synthetic Sybil test: at k=10 compare naive vs pairwise-bounded matching") }),
    O({ id: "exp-infra", title: T("机制变更的实验基础设施", "Experimentation infrastructure for mechanism changes"), fit: { f: 0.8, d: 1, i: 0.5, s: 0.6 }, skills: ["code", "data"], tags: ["mkt", "b2b"], stages: ["16.4"], reread: "16.4", moat: 4, risk: 3, horizon: 3,
      players: T("平台、被分组的用户、被干扰的另一半用户", "The platform, treated users, and the other half whose behavior shifts too"),
      mech: T("切换实验、聚类随机与均衡效应估计量", "Switchback designs, cluster randomization, equilibrium-aware estimators"),
      riskText: T("最大的平台自己做", "The largest platforms build it themselves"),
      whyNow: T("机制迭代加快，“改了规则不知效果”成最贵盲区", "Faster mechanism iteration makes “changed the rule, unknown effect” the costliest blind spot"),
      first: T("向第二梯队市场型公司卖一次干扰诊断", "Sell an interference diagnostic to a second-tier marketplace"),
      exp: T("同一变更用用户随机与切换实验各测一次，比较偏差", "Measure one change with user-level randomization and with switchback; compare the bias") }),
    O({ id: "auction-service", title: T("实现一个带保留价的拍卖服务", "Build a reserve-price auction service"), fit: { f: 0.4, d: 1, i: 0.2, s: 0.5 }, skills: ["code"], tags: ["mkt"], stages: ["6.3", "6.1"], reread: "6.3", moat: 4, risk: 1, horizon: 1,
      players: T("卖家、竞买者、你的结算服务", "Seller, bidders, your settlement service"),
      mech: T("密封二价 + 迈尔森保留价，记录出价≠估值的偏离", "Sealed second price + Myerson reserve; log bid-vs-value deviations"),
      riskText: T("没人用——所以先找一个真实小市场", "Nobody uses it — so find a real small market first"),
      whyNow: T("课程演示就是起步代码", "The course demos are the starting code"),
      first: T("把 6.3 的演示改成能收真实出价的 API", "Turn the Stage 6.3 demo into an API that takes real bids"),
      exp: T("在小型二手市场对比有/无保留价的收入", "Compare revenue with and without a reserve in a small used-goods market") }),
    O({ id: "da-matcher", title: T("把延迟接受匹配器跑在真实数据上", "Run a deferred-acceptance matcher on real data"), fit: { f: 0.4, d: 1, i: 0.2, s: 0.6 }, skills: ["code"], tags: ["mkt", "public"], stages: ["7.1", "7.2"], reread: "7.1", moat: 4, risk: 1, horizon: 1,
      players: T("申请者、岗位、可能操纵申报顺序的人", "Applicants, positions, and people who may game their rankings"),
      mech: T("DA 算法 + 并列偏好、名额限制的处理", "DA algorithm with ties and capacity constraints"),
      riskText: T("真实偏好数据难拿", "Real preference data is hard to obtain"),
      whyNow: T("实习、导师、排班都缺一个稳定匹配", "Internships, mentoring and shift scheduling all lack a stable match"),
      first: T("给一个社团或课程做一次导师配对", "Match mentors for one club or course"),
      exp: T("比较 DA 与先到先得的阻塞对数量与投诉数", "Count blocking pairs and complaints under DA vs first-come-first-served") }),
    O({ id: "qf-sybil", title: T("实现一轮抗女巫的二次方资助", "Implement a Sybil-resistant quadratic-funding round"), fit: { f: 0.4, d: 0.9, i: 0.3, s: 0.7 }, skills: ["code", "research"], tags: ["crypto", "public"], stages: ["18.2", "18.4"], reread: "18.2", moat: 0, risk: 2, horizon: 1,
      players: T("捐赠者、项目、拆钱包的攻击者", "Donors, projects, wallet-splitting attackers"),
      mech: T("成对有界的匹配公式", "Pairwise-bounded matching formula"),
      riskText: T("身份数据来源", "Where identity data comes from"),
      whyNow: T("公开的 QF 轮次数据可直接复算", "Public QF round data can be recomputed directly"),
      first: T("用公开轮次数据重算匹配额并发布", "Recompute matches on a public round's data and publish"),
      exp: T("注入 k 个合成钱包，画出匹配额随 k 的曲线", "Inject k synthetic wallets; plot matching vs k") }),
    O({ id: "rep-score", title: T("带贝叶斯收缩的声誉分", "A reputation score with Bayesian shrinkage"), fit: { f: 0.5, d: 1, i: 0.3, s: 0.5 }, skills: ["code", "data"], tags: ["mkt", "consumer"], stages: ["17.1"], reread: "17.1", moat: 4, risk: 1, horizon: 1,
      players: T("卖家、买家、刷两条五星的人", "Sellers, buyers, and whoever posts two five-star reviews"),
      mech: T("(n·x̄ + k·μ)/(n + k) 的收缩评分", "Shrinkage score (n·x̄ + k·μ)/(n + k)"),
      riskText: T("k 与 μ 的选择需要数据", "Choosing k and μ needs data"),
      whyNow: T("生成评论让小样本高分更常见", "Generated reviews make small-sample high scores more common"),
      first: T("用公开评论数据集实现并对比原始均分排序", "Implement on a public review dataset and compare with raw-average ranking"),
      exp: T("A/B 两种排序对点击后退货率的影响", "A/B the two rankings on post-click return rate") }),
    O({ id: "mech-engineer", title: T("成为平台里的机制工程师", "Become a mechanism engineer inside a platform"), fit: { f: 0.2, d: 1, i: 0.2, s: 0.5 }, skills: ["code", "data", "research"], tags: ["mkt", "ai"], stages: ["7.2", "15.5", "4.2"], reread: "7.2", moat: 4, risk: 1, horizon: 3,
      players: T("你、招聘团队、其他候选人；作品集是昂贵的信号", "You, the hiring team, other candidates; a portfolio is an expensive signal"),
      mech: T("四个可运行机制的仓库 + 有数字的复盘", "A repository of four working mechanisms + write-ups with numbers"),
      riskText: T("失败多因假设理性或忽视信息结构", "Failures come from assuming rationality or ignoring information structure"),
      whyNow: T("据公开信息，多家平台设有经济学/市场设计团队", "As publicly known, many platforms run economics or market-design teams"),
      first: T("把上面四个项目做完并公开", "Finish and publish the four projects above"),
      exp: T("每个项目至少一次真实实验并写出哪个假设错了", "At least one real experiment per project, stating which assumption broke") }),
    O({ id: "dd-game", title: T("尽调：把业务读成一个博弈", "Diligence: read the business as a game"), fit: { f: 0.5, d: 0.2, i: 1, s: 0.4 }, skills: ["capital", "domain"], tags: ["b2b", "mkt"], stages: ["11.5", "19.6", "3.1"], reread: "19.6", moat: 5, risk: 2, horizon: 3,
      players: T("客户、供应方、平台、监管者；与客户是重复博弈吗", "Customers, suppliers, platform, regulators; is the customer relationship repeated"),
      mech: T("加入价值 = Σ vₖ(1 − rₖ)，让创始人自己填表", "Added value = Σ vₖ(1 − rₖ); have the founder fill the table"),
      riskText: T("填不出的行就是尽调要去的地方", "The rows they cannot fill are where diligence goes"),
      whyNow: T("叙事廉价，可验证的加入价值昂贵", "Narrative is cheap; verifiable added value is expensive"),
      first: T("下一次尽调前先画玩家与关系图", "Draw the players-and-relationships map before the next diligence"),
      exp: T("对比创始人填的 r 与你独立估的 r，差异最大处深挖", "Compare founder-reported r with your own estimate; dig where they differ most") }),
    O({ id: "dd-incentive-chain", title: T("尽调：审计公司自己的激励链", "Diligence: audit the company's own incentive chain"), fit: { f: 0.5, d: 0.2, i: 1, s: 0.5 }, skills: ["capital", "data"], tags: ["b2b"], stages: ["15.3", "10.5", "4.5"], reread: "15.3", moat: 3, risk: 2, horizon: 2,
      players: T("销售、增长团队、创始人、你；谁在风险兑现前拿到钱", "Sales, growth, founders, you; who is paid before the risk materializes"),
      mech: T("提成何时付、收入何时确认、奖金看什么、清算优先怎么设", "When commissions are paid, when revenue is recognized, what bonuses track, how preferences are set"),
      riskText: T("同样的 500 万，一个是承诺一个是事实", "The same 5 million: one a promise, one a fact"),
      whyNow: T("指标可以一样，激励链不会一样", "Metrics can match; incentive chains rarely do"),
      first: T("把四行激励链表加入尽调清单", "Add the four-row incentive-chain table to the checklist"),
      exp: T("回溯：过去的投资中激励链评分与后续减记是否相关", "Backtest: did incentive-chain scores predict later write-downs in past deals") }),
    O({ id: "dd-moat-ai", title: T("尽调：AI 之后的护城河压力测试", "Diligence: stress-test moats after AI"), fit: { f: 0.7, d: 0.3, i: 1, s: 0.4 }, skills: ["capital", "domain"], tags: ["ai", "b2b"], stages: ["19.6", "11.2"], reread: "19.6", moat: 0, risk: 3, horizon: 3,
      players: T("公司、基础模型提供者、客户", "The company, the foundation-model provider, the customers"),
      mech: T("“提供者明天发布你的功能，客户会走吗”", "“If the provider shipped your feature tomorrow, would customers leave?”"),
      riskText: T("会走的护城河是幻觉", "A moat whose customers would leave is an illusion"),
      whyNow: T("信息不对称正在塌缩，只剩身份、声誉、合规与薄市场", "Information asymmetries are collapsing; identity, reputation, compliance and thin markets remain"),
      first: T("对现有组合逐家问这个问题", "Ask the question of every portfolio company"),
      exp: T("按六类护城河给组合打分，对照后续留存", "Score the portfolio on the six moat types; compare with later retention") }),
    O({ id: "dd-self", title: T("对自己做行为尽调", "Behavioral due diligence on yourself"), fit: { f: 0.6, d: 0.3, i: 1, s: 0.5 }, skills: ["capital"], tags: [], stages: ["8.4", "6.2", "13.4"], reread: "8.4", moat: 3, risk: 2, horizon: 4,
      players: T("你、热门轮次里的其他九家基金、你的过去预测", "You, the nine other funds in the hot round, your past forecasts"),
      mech: T("记录预测与误差；赢者诅咒校正；泰特洛克式校准", "Log forecasts and errors; winner's-curse correction; Tetlock-style calibration"),
      riskText: T("中标本身就是高估的证据", "Winning the round is itself evidence of overpaying"),
      whyNow: T("谦逊不是美德，是数据", "Humility is not a virtue; it is data"),
      first: T("给每个决定写下三年预测并定期回看", "Write a three-year forecast for each decision and revisit it"),
      exp: T("统计你的历史预测的校准曲线", "Compute the calibration curve of your own past forecasts") }),
    O({ id: "dd-platform-risk", title: T("尽调：平台风险图——监管、女巫与合谋", "Diligence: platform-risk map — regulation, Sybils, collusion"), fit: { f: 0.6, d: 0.3, i: 1, s: 0.5 }, skills: ["capital", "domain"], tags: ["crypto", "mkt", "ai"], stages: ["12.4", "18.4", "17.2"], reread: "12.4", moat: 2, risk: 3, horizon: 3,
      players: T("监管者、游说者、刷量者、公司的定价算法", "Regulators, lobbyists, bot farms, the company's pricing algorithm"),
      mech: T("三问：谁游说谁付成本；指标能否批量伪造；算法会不会合谋", "Three questions: who lobbies and who pays; can metrics be forged in bulk; could the algorithm collude"),
      riskText: T("风险在报表之外", "The risk is off the dashboard"),
      whyNow: T("算法合谋与女巫正在成为执法与平台的公开议题", "Algorithmic collusion and Sybils are becoming public enforcement issues"),
      first: T("为每家被投公司画一页风险图", "Draw a one-page risk map per portfolio company"),
      exp: T("抽样核验核心指标的可伪造性", "Sample-audit the forgeability of core metrics") }),
    O({ id: "robust-md", title: T("论文：稳健机制设计如何落到真人身上", "Thesis: robust mechanism design on real people"), fit: { f: 0.1, d: 0.3, i: 0.2, s: 1 }, skills: ["research"], tags: ["ai", "mkt"], stages: ["∞.1", "5.2"], reread: "∞.1", moat: 4, risk: 3, horizon: 5,
      players: T("设计者、信念未知的参与者", "The designer and participants with unknown beliefs"),
      mech: T("威尔逊准则：少依赖共同先验的机制", "The Wilson doctrine: mechanisms that lean less on common priors"),
      riskText: T("理论强、可检验预测少", "Strong theory, few testable predictions"),
      whyNow: T("∞.1 的开放问题各有一年内可做的子问题", "Each open problem in ∞.1 has a one-year sub-question"),
      first: T("读近三年综述，选一个子问题", "Read the last three years of surveys; pick one sub-question"),
      exp: T("实验室里比较稳健机制与最优机制在真人上的收入", "Lab: compare robust vs optimal mechanisms' revenue on real subjects") }),
    O({ id: "behavioral-md", title: T("论文：行为机制设计的实验基础", "Thesis: experimental foundations of behavioral mechanism design"), fit: { f: 0.2, d: 0.4, i: 0.2, s: 1 }, skills: ["research", "data"], tags: ["consumer", "public"], stages: ["13.2", "9.5"], reread: "13.2", moat: 4, risk: 3, horizon: 4,
      players: T("有限理性的参与者与假定他们理性的机制", "Boundedly rational participants and mechanisms that assume otherwise"),
      mech: T("在有限理性下什么样的激励相容才有意义", "What incentive compatibility means under bounded rationality"),
      riskText: T("效应可能无法复制", "Effects may fail to replicate"),
      whyNow: T("复制危机让可靠的行为约束更值钱", "The replication crisis makes reliable behavioral constraints more valuable"),
      first: T("先复制一个经典机制实验", "Replicate one classic mechanism experiment first"),
      exp: T("预注册的大样本复制 + 一个新处理组", "Pre-registered large-sample replication plus one new treatment") }),
    O({ id: "ai-ai-eq", title: T("论文：AI–AI 均衡与学习算法的博弈", "Thesis: AI–AI equilibria and games among learning algorithms"), fit: { f: 0.2, d: 0.6, i: 0.3, s: 1 }, skills: ["research", "code"], tags: ["ai"], stages: ["19.1", "17.2"], reread: "19.1", moat: 4, risk: 4, horizon: 5,
      players: T("互相学习的算法与它们的主人", "Algorithms learning against each other, and their owners"),
      mech: T("当玩家是学习算法时均衡概念怎么改", "How the equilibrium concept must change when players are learning algorithms"),
      riskText: T("结果对算法细节敏感", "Results are sensitive to algorithmic details"),
      whyNow: T("算法合谋的模拟结果需要理论解释", "Simulation results on algorithmic collusion still lack theory"),
      first: T("复现卡尔瓦诺等 2020 的模拟并改一个假设", "Reproduce Calvano et al. 2020 and change one assumption"),
      exp: T("对比不同学习率下的合谋收敛", "Compare collusive convergence across learning rates") }),
    O({ id: "field-replication", title: T("把经典行为效应搬进真实市场复制", "Replicate classic behavioral effects in a real market"), fit: { f: 0.2, d: 0.4, i: 0.3, s: 1 }, skills: ["research", "data"], tags: ["consumer"], stages: ["9.5", "16.4"], reread: "9.5", moat: 4, risk: 2, horizon: 3,
      players: T("实验室效应、真实用户、发表偏差", "Lab effects, real users, publication bias"),
      mech: T("预注册的实地复制", "Pre-registered field replication"),
      riskText: T("被低估的贡献，发表可能更难", "An underrated contribution that may be harder to publish"),
      whyNow: T("大样本复制让一批经典效应缩水一半", "Large-sample replications halved a batch of classic effects"),
      first: T("与一家平台合作复制一个默认选项效应", "Partner with a platform to replicate one default-option effect"),
      exp: T("预注册 + 足够功效的样本量计算", "Pre-registration plus a properly powered sample") }),
    O({ id: "law-md", title: T("法律 × 机制设计：算法合谋的责任归属", "Law × mechanism design: liability for algorithmic collusion"), fit: { f: 0.3, d: 0.2, i: 0.4, s: 0.9 }, skills: ["research", "domain"], tags: ["ai", "b2b"], stages: ["17.2", "12.4"], reread: "17.2", moat: 2, risk: 3, horizon: 5,
      players: T("公司、算法供应商、执法者、法院", "Firms, algorithm vendors, enforcers, courts"),
      mech: T("把“无沟通的合谋”写成可执行的法律标准", "Turning “collusion without communication” into an enforceable standard"),
      riskText: T("两门学科都以为对方在负责", "Each discipline assumes the other is responsible"),
      whyNow: T("执法机构正在寻找可操作的测试", "Enforcers are looking for operational tests"),
      first: T("写一篇法经济学的评论文章", "Write one law-and-economics comment"),
      exp: T("在模拟数据上评估候选法律标准的误判率", "Evaluate candidate standards' error rates on simulated data") }),
    O({ id: "thin-market", title: T("AI 代理时代的薄市场流动性设计", "Thin-market liquidity design in the age of AI agents"), fit: { f: 0.9, d: 0.6, i: 0.6, s: 0.5 }, skills: ["domain", "code"], tags: ["mkt", "ai"], stages: ["7.4", "19.6", "11.4"], reread: "7.4", moat: 0, risk: 3, horizon: 3,
      players: T("多归属的买方代理、稀缺的对手方、平台", "Multi-homing buyer agents, scarce counterparties, the platform"),
      mech: T("为稀缺一侧设计独占期与承诺", "Exclusivity windows and commitments for the scarce side"),
      riskText: T("独占期可能被反垄断质疑", "Exclusivity may draw antitrust scrutiny"),
      whyNow: T("代理消解了多数网络效应，只剩薄市场的流动性", "Agents dissolve most network effects; thin-market liquidity remains"),
      first: T("找一个供给侧极稀缺的垂直市场", "Find a vertical where the supply side is truly scarce"),
      exp: T("独占期 30 天 vs 0 天的供给留存", "Supply retention with a 30-day vs 0-day exclusivity window") }),
    O({ id: "retro-funding", title: T("追溯性公共品资助", "Retroactive public-goods funding"), fit: { f: 0.6, d: 0.5, i: 0.7, s: 0.6 }, skills: ["capital", "research"], tags: ["public", "crypto"], stages: ["18.2", "4.5", "12.1"], reread: "12.1", moat: 0, risk: 3, horizon: 3,
      players: T("资助方、建设者、评估者", "Funders, builders, evaluators"),
      mech: T("先看结果再付钱：道德风险变事后评价", "Pay after results: moral hazard becomes ex-post evaluation"),
      riskText: T("评估者本身可被游说", "Evaluators can themselves be lobbied"),
      whyNow: T("开源资助方在寻找抗游说的分配法", "Open-source funders seek lobby-resistant allocation"),
      first: T("为一个生态跑一轮小额追溯资助", "Run a small retroactive round for one ecosystem"),
      exp: T("对比追溯与事前资助下的项目完成率", "Compare completion rates under retroactive vs upfront funding") }),
    O({ id: "llm-ads", title: T("LLM 回答里的位置拍卖", "Position auctions inside LLM answers"), fit: { f: 0.7, d: 0.9, i: 0.6, s: 0.6 }, skills: ["code", "data"], tags: ["ai", "consumer"], stages: ["19.3", "6.5", "17.3"], reread: "19.3", moat: 5, risk: 4, horizon: 3,
      players: T("广告主、模型提供者、用户的信任", "Advertisers, the model provider, users' trust"),
      mech: T("GSP/VCG 式位置拍卖 + 生成内容的质量分", "GSP/VCG-style position auction + quality scores for generated content"),
      riskText: T("用户信任一旦受损难恢复", "Lost user trust is hard to recover"),
      whyNow: T("生成式回答正在取代搜索结果页", "Generated answers are replacing search result pages"),
      first: T("先在内部助手上做一个透明标注的试点", "Pilot with transparent labeling in an internal assistant"),
      exp: T("A/B：标注 vs 不标注对点击与信任评分的影响", "A/B labeled vs unlabeled placements on clicks and trust scores") }),
    O({ id: "agent-screening", title: T("面向代理买家的甄别菜单", "Screening menus for agent buyers"), fit: { f: 0.9, d: 0.7, i: 0.5, s: 0.4 }, skills: ["domain", "data"], tags: ["b2b", "ai"], stages: ["4.3", "19.6", "17.5"], reread: "4.3", moat: 1, risk: 3, horizon: 2,
      players: T("卖家、替人采购的 AI 代理、真实需求", "Sellers, AI agents buying on behalf of humans, real needs"),
      mech: T("真实的版本差异替代诱饵与锚定", "Real version differences instead of decoys and anchors"),
      riskText: T("客单价短期下降", "Average order value may fall short-term"),
      whyNow: T("代理不受诱饵影响，只按需求自我选择", "Agents ignore decoys and self-select by need"),
      first: T("重写三档定价，让每档对应一类真实需求", "Rewrite three tiers so each maps to a real need"),
      exp: T("对比人类与代理买家在新旧菜单上的分档比例", "Compare tier mix of human vs agent buyers under old and new menus") }),
    O({ id: "mev-audit", title: T("MEV 与链上拍卖的机制审计", "Mechanism audits for MEV & on-chain auctions"), fit: { f: 0.6, d: 0.9, i: 0.5, s: 0.7 }, skills: ["code", "research"], tags: ["crypto"], stages: ["18.3", "6.6"], reread: "18.3", moat: 2, risk: 4, horizon: 2,
      players: T("搜索者、区块构建者、用户、协议", "Searchers, block builders, users, the protocol"),
      mech: T("检查排序规则的可操纵性与抢跑暴露", "Test ordering rules for manipulability and front-running exposure"),
      riskText: T("协议变化快，审计结论过期快", "Protocols change fast; audits go stale fast"),
      whyNow: T("链上拍卖是机制设计失败最密集的地方", "On-chain auctions are the densest site of mechanism failures"),
      first: T("对一个 AMM 或清算拍卖做公开审计", "Publish an audit of one AMM or liquidation auction"),
      exp: T("在测试网上复现三明治攻击并测量防御效果", "Reproduce a sandwich attack on a testnet; measure the defense") }),
    O({ id: "equity-tool", title: T("创业股权与归属设计工具", "Startup equity & vesting design tool"), fit: { f: 0.8, d: 0.7, i: 0.6, s: 0.3 }, skills: ["domain", "code"], tags: ["b2b"], stages: ["10.5", "2.1", "3.1"], reread: "10.5", moat: 3, risk: 2, horizon: 2,
      players: T("联合创始人、早期员工、投资人；一次性困境变重复博弈", "Co-founders, early employees, investors; a one-shot dilemma turned repeated game"),
      mech: T("归属、期权与清算优先的激励模拟", "Simulate incentives under vesting, options and liquidation preferences"),
      riskText: T("法律差异大，需按司法辖区调整", "Legal differences across jurisdictions"),
      whyNow: T("更小的团队让 1/n 问题变轻、股权更集中", "Smaller teams shrink the 1/n problem and concentrate equity"),
      first: T("给三家早期公司做一次股权表压力测试", "Stress-test three early-stage cap tables"),
      exp: T("对比不同归属曲线下的假设离职率", "Compare hypothetical attrition under different vesting curves") }),
    O({ id: "qv-teams", title: T("用二次方投票做团队与 DAO 决策", "Quadratic voting for team & DAO decisions"), fit: { f: 0.5, d: 0.8, i: 0.3, s: 0.7 }, skills: ["code", "research"], tags: ["crypto", "public"], stages: ["12.3", "18.2"], reread: "12.3", moat: 0, risk: 3, horizon: 2,
      players: T("成员、大户、女巫", "Members, whales, Sybils"),
      mech: T("二次方成本的投票 + 身份门槛", "Votes at quadratic cost + identity thresholds"),
      riskText: T("没有身份层则大户拆号", "Without identity, whales split accounts"),
      whyNow: T("DAO 治理正在寻找一人一票与一币一票之间的方案", "DAO governance is looking for something between one-person and one-token voting"),
      first: T("在一个小团队的优先级决策里试用", "Try it on one small team's prioritization"),
      exp: T("对比 QV 与多数票下少数派满意度", "Compare minority satisfaction under QV vs majority rule") }),
  ];

  // —— 状态 ——
  const state = {
    persona: "founder",
    skills: new Set(["code", "domain"]),
    interests: new Set(["mkt", "ai"]),
    risk: 3,
    horizon: 3,
    w: { fit: 1.5, skills: 1.0, interests: 1.0, risk: 0.6, horizon: 0.4 },
    selected: null,
  };
  const PKEY = { founder: "f", developer: "d", investor: "i", scholar: "s" };

  // —— 打分：透明的加权平均 ——
  function components(o, st) {
    const fit = o.fit[PKEY[st.persona]];
    const sk = o.skills.length ? o.skills.filter((s) => st.skills.has(s)).length / o.skills.length : 1;
    let it;
    if (o.tags.length === 0) it = 0.6;
    else if (st.interests.size === 0) it = 0.5;
    else it = o.tags.filter((t) => st.interests.has(t)).length / o.tags.length;
    const rk = 1 - Math.abs(o.risk - st.risk) / 4;
    const hz = 1 - Math.abs(o.horizon - st.horizon) / 4;
    return { fit, sk, it, rk, hz };
  }
  function score(o, st) {
    const c = components(o, st);
    const w = st.w;
    const sum = w.fit + w.skills + w.interests + w.risk + w.horizon;
    if (sum <= 0) return { s: 0, c };
    return { s: (w.fit * c.fit + w.skills * c.sk + w.interests * c.it + w.risk * c.rk + w.horizon * c.hz) / sum, c };
  }
  function rank(st) {
    return OPPS.map((o) => ({ o, ...score(o, st) })).sort((a, b) => b.s - a.s || a.o.id.localeCompare(b.o.id));
  }

  // —— 敏感性：哪两个输入最能改变前五名 ——
  function sensitivity() {
    const base = rank(state);
    const pos = new Map(base.map((r, i) => [r.o.id, i]));
    const top5 = base.slice(0, 5).map((r) => r.o.id);
    const effect = (st) => {
      const r = rank(st);
      const p2 = new Map(r.map((x, i) => [x.o.id, i]));
      const newTop = new Set(r.slice(0, 5).map((x) => x.o.id));
      let d = 0;
      for (const id of top5) d += Math.abs(p2.get(id) - pos.get(id)) + (newTop.has(id) ? 0 : 3);
      return d;
    };
    const clone = () => ({ ...state, skills: new Set(state.skills), interests: new Set(state.interests), w: { ...state.w } });
    const cands = [];
    for (const [k, label] of PERSONAS) if (k !== state.persona) { const st = clone(); st.persona = k; cands.push({ label: T("座位换成", "Seat →") + " " + label, e: effect(st) }); }
    for (const [k, label] of SKILLS) { const st = clone(); if (st.skills.has(k)) st.skills.delete(k); else st.skills.add(k); cands.push({ label: (state.skills.has(k) ? T("去掉技能", "Drop skill") : T("加上技能", "Add skill")) + " " + label, e: effect(st) }); }
    for (const [k, label] of INTERESTS) { const st = clone(); if (st.interests.has(k)) st.interests.delete(k); else st.interests.add(k); cands.push({ label: (state.interests.has(k) ? T("关掉兴趣", "Toggle off") : T("打开兴趣", "Toggle on")) + " " + label, e: effect(st) }); }
    for (const d of [-1, 1]) { if (state.risk + d >= 1 && state.risk + d <= 5) { const st = clone(); st.risk += d; cands.push({ label: T("风险偏好", "Risk appetite") + (d > 0 ? " +1" : " −1"), e: effect(st) }); } }
    for (const d of [-1, 1]) { if (state.horizon + d >= 1 && state.horizon + d <= 5) { const st = clone(); st.horizon += d; cands.push({ label: T("时间跨度", "Time horizon") + (d > 0 ? " +1" : " −1"), e: effect(st) }); } }
    cands.sort((a, b) => b.e - a.e);
    return cands.slice(0, 2);
  }

  // —— 渲染骨架 ——
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧭 机会匹配器：换一个座位，同一张清单重新排队", "🧭 The opportunity finder: change seats and watch the same list re-rank")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("你的座位", "Your seat")}</label>
        <div class="demo-seg" id="of-persona">${PERSONAS.map(([k, l]) => `<button data-p="${k}" class="${k === state.persona ? "on" : ""}">${l}</button>`).join("")}</div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("你有的技能（可多选）", "Skills you have (multi-select)")}</label>
          <div class="demo-btns" id="of-skills">${SKILLS.map(([k, l]) => `<button class="demo-btn ${state.skills.has(k) ? "active" : ""}" data-s="${k}">${l}</button>`).join("")}</div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("你的兴趣（可多选）", "Your interests (multi-select)")}</label>
          <div class="demo-btns" id="of-interests">${INTERESTS.map(([k, l]) => `<button class="demo-btn ${state.interests.has(k) ? "active" : ""}" data-i="${k}">${l}</button>`).join("")}</div>
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("风险偏好", "Risk appetite")}${T("：", ": ")}<b id="of-risk-v"></b></label>
          <input class="demo-slider" type="range" min="1" max="5" step="1" value="${state.risk}" id="of-risk" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("时间跨度", "Time horizon")}${T("：", ": ")}<b id="of-horizon-v"></b></label>
          <input class="demo-slider" type="range" min="1" max="5" step="1" value="${state.horizon}" id="of-horizon" />
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("权重（可改；分数 = 加权平均，0–100）", "Weights (editable; score = weighted average, 0–100)")}</label>
        <div class="demo-row" id="of-weights">
          ${[["fit", T("座位契合", "Seat fit")], ["skills", T("技能匹配", "Skill match")], ["interests", T("兴趣匹配", "Interest match")], ["risk", T("风险贴合", "Risk fit")], ["horizon", T("跨度贴合", "Horizon fit")]].map(([k, l]) => `<label style="font-size:13px;color:var(--muted)">${l} <input class="pm-in" type="number" min="0" max="3" step="0.1" value="${state.w[k]}" data-w="${k}" style="width:56px" /></label>`).join("")}
        </div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("匹配的机会（≥ 60 分）", "Opportunities matched (≥ 60)")}</div><div class="v acc" id="of-st-n">–</div></div>
        <div class="stat"><div class="k">${T("最高分", "Top score")}</div><div class="v" id="of-st-top">–</div></div>
        <div class="stat"><div class="k">${T("前五的护城河构成", "Moat mix of top 5")}</div><div class="v" id="of-st-moat" style="font-size:13px">–</div></div>
        <div class="stat"><div class="k">${T("前五的风险水平", "Risk level of top 5")}</div><div class="v" id="of-st-risk">–</div></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("前五名", "Top five")}</label>
        <div id="of-cards"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("什么最能改变排名", "What would change the ranking")}</label>
        <div class="demo-log" id="of-sens"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("一页论题（点上面卡片的“生成论题”切换对象）", "One-page thesis (click “Build thesis” on a card to switch)")}</label>
        <div class="demo-out" id="of-thesis"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("完整排名", "Full ranking")}</label>
        <div id="of-table" style="overflow-x:auto"></div>
      </div>
      <p class="demo-tip">${T(
        "先把座位从<strong>创业者</strong>换成<strong>投资者</strong>：同一张清单重新排队——博弈是同一个，座位不同，边缘就不同。再把兴趣里的 <strong>AI</strong> 关掉，数一数还有多少条论题留在前五：留下来的几乎都关于信任与身份，而不是模型。最后改权重：把“座位契合”调到 0，看排名是被技能还是被兴趣主导。本演示不构成投资建议。",
        "First switch the seat from <strong>Founder</strong> to <strong>Investor</strong>: the same list re-ranks — the game is the same, the seat is different, so the edge is different. Then toggle <strong>AI</strong> off and count how many theses survive in the top five: the durable ones are about trust and identity, not models. Finally edit the weights: set “Seat fit” to 0 and see whether skills or interests take over. This demo is not investment advice."
      )}</p>
    </div>`;

  const pct = (x) => Math.round(x * 100);
  const riskPill = (r) => `<span class="pill ${r <= 2 ? "ok" : r >= 4 ? "bad" : ""}" ${r === 3 ? 'style="background:var(--surface-2);color:var(--muted)"' : ""}>${T("风险", "risk")}${T("：", ": ")}${RISK_LABEL[r - 1]}</span>`;
  const moatPill = (m) => `<span class="pill" style="background:var(--orange-soft);color:var(--orange-ink)">${T("护城河", "moat")}${T("：", ": ")}${MOATS[m]}</span>`;
  const stagesTxt = (o) => o.stages.map(ST).join(T("、", ", "));

  function paintCards(ranked) {
    const top = ranked.slice(0, 5);
    root.querySelector("#of-cards").innerHTML = top.map((r, i) => `
      <div class="scn">
        <div class="scn-q"><b>#${i + 1}</b> ${r.o.title} <span class="pill" style="background:var(--surface-2);color:var(--ink)">${pct(r.s)}</span></div>
        <div>${moatPill(r.o.moat)} ${riskPill(r.o.risk)} <span class="pill" style="background:var(--blue-soft);color:var(--blue)">${HORIZON_LABEL[r.o.horizon - 1]}</span></div>
        <div class="scn-meta">
          <div><b>${T("动机", "Motivation")}${T("：", ": ")}</b>${stagesTxt(r.o)}</div>
          <div><b>${T("核心机制", "Mechanism")}${T("：", ": ")}</b>${r.o.mech}</div>
          <div><b>${T("为什么是现在", "Why now")}${T("：", ": ")}</b>${r.o.whyNow}</div>
          <div><b>${T("主要风险", "Main risk")}${T("：", ": ")}</b>${r.o.riskText}</div>
          <div><b>${T("第一步", "First step")}${T("：", ": ")}</b>${r.o.first}</div>
          <div style="font-family:var(--mono);font-size:12px;margin-top:6px">${T("分数", "score")} = (${state.w.fit}×${r.c.fit.toFixed(2)} + ${state.w.skills}×${r.c.sk.toFixed(2)} + ${state.w.interests}×${r.c.it.toFixed(2)} + ${state.w.risk}×${r.c.rk.toFixed(2)} + ${state.w.horizon}×${r.c.hz.toFixed(2)}) / ${(state.w.fit + state.w.skills + state.w.interests + state.w.risk + state.w.horizon).toFixed(1)} = <b>${pct(r.s)}</b></div>
          <div class="demo-btns" style="margin-top:8px"><button class="demo-btn ${state.selected === r.o.id ? "active" : ""}" data-th="${r.o.id}">${T("生成论题", "Build thesis")}</button></div>
        </div>
      </div>`).join("");
    root.querySelectorAll("[data-th]").forEach((b) => b.addEventListener("click", () => { state.selected = b.dataset.th; paint(); }));
  }

  function paintTable(ranked) {
    const rows = ranked.map((r, i) => `<tr><td>${i + 1}</td><td style="text-align:left">${r.o.title}</td><td class="${i < 5 ? "hl" : ""}"><b>${pct(r.s)}</b></td><td>${r.c.fit.toFixed(2)}</td><td>${r.c.sk.toFixed(2)}</td><td>${r.c.it.toFixed(2)}</td><td>${RISK_LABEL[r.o.risk - 1]}</td><td>${HORIZON_LABEL[r.o.horizon - 1]}</td><td>${MOATS[r.o.moat]}</td></tr>`).join("");
    root.querySelector("#of-table").innerHTML = `<table class="pm"><tr><th>#</th><th>${T("机会", "Opportunity")}</th><th>${T("分数", "Score")}</th><th>${T("座位契合", "Seat fit")}</th><th>${T("技能", "Skills")}</th><th>${T("兴趣", "Interests")}</th><th>${T("风险", "Risk")}</th><th>${T("跨度", "Horizon")}</th><th>${T("护城河", "Moat")}</th></tr>${rows}</table>`;
  }

  function paintStats(ranked) {
    const top = ranked.slice(0, 5);
    root.querySelector("#of-st-n").textContent = String(ranked.filter((r) => r.s >= 0.6).length);
    root.querySelector("#of-st-top").textContent = String(pct(ranked[0].s));
    const cnt = {};
    top.forEach((r) => { cnt[r.o.moat] = (cnt[r.o.moat] || 0) + 1; });
    root.querySelector("#of-st-moat").innerHTML = Object.entries(cnt).sort((a, b) => b[1] - a[1]).map(([m, n]) => `${MOATS[+m]} ×${n}`).join("<br/>");
    const avg = top.reduce((a, r) => a + r.o.risk, 0) / top.length;
    const el = root.querySelector("#of-st-risk");
    el.textContent = RISK_LABEL[Math.round(avg) - 1] + " (" + avg.toFixed(1) + ")";
    el.className = "v " + (avg <= 2.2 ? "pos" : avg >= 3.6 ? "neg" : "");
  }

  function paintSens() {
    const s = sensitivity();
    root.querySelector("#of-sens").innerHTML = s.map((c, i) => `<div class="${i === 0 ? "warn" : ""}">${i + 1}. <b>${c.label}</b> — ${T("前五名的位次变动合计", "total rank movement of the current top five")}${T("：", ": ")}${c.e}</div>`).join("") + `<div>${T("变动量 = 当前前五名各自的位次变化之和（掉出前五另加 3）。变动小说明排名对该输入不敏感。", "Movement = sum of rank changes of the current top five (+3 for dropping out). Small movement means the ranking is insensitive to that input.")}</div>`;
  }

  function paintThesis(ranked) {
    const r = ranked.find((x) => x.o.id === state.selected) || ranked[0];
    const o = r.o;
    const seatMove = {
      founder: T("你的下一步（创业者）：", "Your move (founder): ") + o.first,
      developer: T("你的下一步（开发者）：实现“", "Your move (developer): implement “") + o.mech + T("”，在日志里标记激励相容违规与依赖度，把复盘写出来。", "”, log IC violations and reliance, and write up the post-mortem."),
      investor: T("你的下一步（投资者，不构成投资建议）：对做这件事的公司问阶段 15.3 的问题——谁在风险兑现之前拿到钱；再问护城河“", "Your move (investor; not advice): ask any company doing this the Stage 15.3 question — who is paid before the risk materializes; then stress-test the moat “") + MOATS[o.moat] + T("”能否扛过基础模型提供者的包络。", "” against envelopment by the model provider."),
      scholar: T("你的下一步（学者）：把“", "Your move (scholar): turn “") + o.mech + T("”写成一个一年内可回答的子问题，先做复制，再做新处理组。", "” into a sub-question answerable in one year; replicate first, then add a new treatment."),
    }[state.persona];
    const lines = [
      `<b>${T("论题", "Thesis")}${T("：", ": ")}</b>${o.title}${T("（分数 ", " (score ")}${pct(r.s)}${T("）", ")")}`,
      `<b>${T("① 博弈（玩家与关系，", "① The game (players & relationships, ")}${ST("16.1")}${T("）：", "): ")}</b>${o.players}`,
      `<b>${T("② 机制（", "② The mechanism (")}${ST("16.3")}${T(" 的检查单：IC、参与、效率、预算、稳健）：", " checklist: IC, IR, efficiency, budget, robustness): ")}</b>${o.mech}`,
      `<b>${T("③ 护城河（", "③ The moat (")}${ST("19.6")}${T("）：", "): ")}</b>${MOATS[o.moat]}${T("；主要风险：", "; main risk: ")}${o.riskText}`,
      `<b>${T("④ 第一个实验（", "④ The first experiment (")}${ST("16.4")}${T("）：", "): ")}</b>${o.exp}`,
      `<b>${T("⑤ 该重读的阶段：", "⑤ Stage to reread: ")}</b>${ST(o.reread)}${T("；相关：", "; related: ")}${stagesTxt(o)}`,
      `<b>${T("⑥ 为什么是现在：", "⑥ Why now: ")}</b>${o.whyNow}`,
      seatMove,
    ];
    root.querySelector("#of-thesis").innerHTML = lines.join("<br/>");
  }

  function paint() {
    root.querySelector("#of-risk-v").textContent = RISK_LABEL[state.risk - 1] + " (" + state.risk + "/5)";
    root.querySelector("#of-horizon-v").textContent = HORIZON_LABEL[state.horizon - 1];
    const ranked = rank(state);
    if (!state.selected || !ranked.some((r) => r.o.id === state.selected)) state.selected = ranked[0].o.id;
    paintStats(ranked);
    paintCards(ranked);
    paintSens();
    paintThesis(ranked);
    paintTable(ranked);
  }

  // —— 事件 ——
  root.querySelectorAll("#of-persona button").forEach((b) => b.addEventListener("click", () => {
    state.persona = b.dataset.p;
    root.querySelectorAll("#of-persona button").forEach((x) => x.classList.toggle("on", x === b));
    paint();
  }));
  root.querySelectorAll("#of-skills button").forEach((b) => b.addEventListener("click", () => {
    const k = b.dataset.s;
    if (state.skills.has(k)) state.skills.delete(k); else state.skills.add(k);
    b.classList.toggle("active", state.skills.has(k));
    paint();
  }));
  root.querySelectorAll("#of-interests button").forEach((b) => b.addEventListener("click", () => {
    const k = b.dataset.i;
    if (state.interests.has(k)) state.interests.delete(k); else state.interests.add(k);
    b.classList.toggle("active", state.interests.has(k));
    paint();
  }));
  root.querySelector("#of-risk").addEventListener("input", (e) => { state.risk = +e.target.value; paint(); });
  root.querySelector("#of-horizon").addEventListener("input", (e) => { state.horizon = +e.target.value; paint(); });
  root.querySelectorAll("#of-weights input").forEach((inp) => inp.addEventListener("change", () => {
    const v = parseFloat(inp.value);
    if (!isFinite(v) || v < 0) { inp.value = state.w[inp.dataset.w]; return; }
    state.w[inp.dataset.w] = Math.min(3, v);
    inp.value = state.w[inp.dataset.w];
    paint();
  }));

  paint();
}
