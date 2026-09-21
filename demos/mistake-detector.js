// 交互演示：错误探测器——12 个创业决策场景，每个附一段“看起来很专业”的推理。
// 读者勾选它犯了哪些错误（多选），揭示答案：诊断、该问的问题、回看的阶段、以及一段真算的小计算
// （胆小鬼 vs 囚徒困境的最优反应、A/B 所需样本量、女巫拆号收益、套牢的投资决策、古德哈特的努力分配、
// 基础率的贝叶斯更新、选择效应制造的“相关”……）。全程记分，并按四副眼镜画出你的盲区。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "mdt-";

  // ── 错误清单：四副眼镜 × 6 ─────────────────────────────────────────────
  const lenses = [
    { id: "gt", name: T("博弈论", "Game theory"), color: "var(--orange)" },
    { id: "md", name: T("机制设计", "Mechanism design"), color: "var(--blue)" },
    { id: "be", name: T("行为经济学", "Behavioral"), color: "var(--green)" },
    { id: "rs", name: T("推理卫生", "Reasoning"), color: "var(--red)" },
  ];
  const mistakes = [
    { id: "rational", lens: "gt", name: T("假设对方理性且知道你知道的", "Assumes rival is rational & knows what you know") },
    { id: "zerosum", lens: "gt", name: T("非零和当零和", "Non-zero-sum treated as zero-sum") },
    { id: "eqgood", lens: "gt", name: T("均衡 = 好 / 必然", "Equilibrium = good / inevitable") },
    { id: "threat", lens: "gt", name: T("空洞威胁 / 廉价承诺", "Empty threat / cheap commitment") },
    { id: "repeat", lens: "gt", name: T("忽略重复博弈", "Ignores the repeated game") },
    { id: "wronggame", lens: "gt", name: T("建错了博弈类型", "Wrong game modeled") },
    { id: "participation", lens: "md", name: T("忘了参与约束", "Forgets participation constraint") },
    { id: "findeq", lens: "md", name: T("假设参与者能找到均衡", "Assumes participants find the equilibrium") },
    { id: "sybil", lens: "md", name: T("忽略女巫 / 合谋", "Ignores Sybils / collusion") },
    { id: "dist", lens: "md", name: T("优化未知分布", "Optimizes an unknown distribution") },
    { id: "goodhart", lens: "md", name: T("古德哈特：测代理得代理", "Goodhart: measures the proxy") },
    { id: "holdup", lens: "md", name: T("设计进去的套牢", "Designed-in hold-up") },
    { id: "anecdote", lens: "be", name: T("过度拟合轶事", "Overfits an anecdote") },
    { id: "market", lens: "be", name: T("忘了市场与学习", "Forgets markets & learning") },
    { id: "bingo", lens: "be", name: T("偏差宾果（不可证伪）", "Bias bingo (unfalsifiable)") },
    { id: "measure", lens: "be", name: T("不测量 / 样本太小", "No measurement / underpowered") },
    { id: "ethics", lens: "be", name: T("伦理漂移", "Ethics drift") },
    { id: "selfrational", lens: "be", name: T("自以为是房间里的理性人", "Assumes I am the rational one") },
    { id: "assumption", lens: "rs", name: T("假设当事实", "Assumption treated as fact") },
    { id: "baserate", lens: "rs", name: T("忽略基础率", "Ignores the base rate") },
    { id: "hindsight", lens: "rs", name: T("叙事谬误 / 后见之明", "Narrative fallacy / hindsight") },
    { id: "lucas", lens: "rs", name: T("卢卡斯批判：行动改变参数", "Lucas critique: acting moves the parameter") },
    { id: "correlation", lens: "rs", name: T("相关当机制", "Correlation taken for mechanism") },
    { id: "authority", lens: "rs", name: T("引用权威代替论证", "Authority instead of argument") },
  ];
  const M = Object.fromEntries(mistakes.map((m) => [m.id, m]));
  const fmt = (x, d = 1) => (Number.isInteger(x) ? String(x) : x.toFixed(d));
  const pct = (x) => (x * 100).toFixed(0) + "%";

  // ── 小计算 ───────────────────────────────────────────────────────────────
  function calcChicken() {
    // 收益（万元/月）：[我, 对手]，行=我(守/降)，列=对手(守/降)
    const m = [[[200, 200], [120, 260]], [[260, 120], [-60, -60]]];
    const brMeToCut = m[0][1][0] > m[1][1][0] ? T("守价", "hold") : T("降价", "cut");
    const believed = [[[200, 200], [20, 300]], [[300, 20], [60, 60]]];
    const brBelieved = believed[0][1][0] > believed[1][1][0] ? T("守价", "hold") : T("降价", "cut");
    const cell = (v) => `<td>${v[0]}, ${v[1]}</td>`;
    const tbl = (mm, hl) => `<table class="pm"><tr><th></th><th>${T("对手：守", "Rival: hold")}</th><th>${T("对手：降", "Rival: cut")}</th></tr>` +
      `<tr><th>${T("我：守", "Me: hold")}</th>${cell(mm[0][0])}${hl === "01" ? cell(mm[0][1]).replace("<td>", '<td class="hl">') : cell(mm[0][1])}</tr>` +
      `<tr><th>${T("我：降", "Me: cut")}</th>${cell(mm[1][0])}${hl === "11" ? cell(mm[1][1]).replace("<td>", '<td class="hl">') : cell(mm[1][1])}</tr></table>`;
    return `<div class="cmp"><div class="cmp-cell cold"><h5>${T("你以为的收益（囚徒困境）", "Payoffs you assumed (dilemma)")}</h5>${tbl(believed, "11")}<div>${T("对手降价时，我的最优反应：", "Rival cuts → my best response: ")}<b>${brBelieved}</b> (60 > 20)</div></div>` +
      `<div class="cmp-cell hl"><h5>${T("算过毛利后的收益（胆小鬼）", "Payoffs after computing margin (chicken)")}</h5>${tbl(m, "01")}<div>${T("对手降价时，我的最优反应：", "Rival cuts → my best response: ")}<b>${brMeToCut}</b> (120 > −60)</div></div></div>` +
      `<div class="demo-meta">${T("客单价 100、毛利 25；降价 20% 后毛利 5，减配送补贴 8 → 每单 −3。右下角的符号一变，最优反应从“跟”变成“守”，每月差 180 万。", "Order 100, margin 25; after a 20% cut margin is 5, minus an 8 delivery subsidy → −3 per order. Flip the sign of one cell and the best response flips from “match” to “hold” — a 180-thousand-a-month difference.")}</div>`;
  }
  function calcSample() {
    const p1 = 0.04, lift = 0.10, p2 = p1 * (1 + lift), pbar = (p1 + p2) / 2;
    const z = 1.96 + 0.8416;
    const n = Math.ceil(2 * z * z * pbar * (1 - pbar) / ((p2 - p1) ** 2));
    // n = 50 时能可靠检测的最小 p2
    let p2min = p1; for (let p = p1; p <= 1; p += 0.001) { const pb = (p1 + p) / 2; if (2 * z * z * pb * (1 - pb) / ((p - p1) ** 2) <= 50) { p2min = p; break; } }
    return `<div class="stat-row"><div class="stat"><div class="k">${T("基线转化率", "Baseline conversion")}</div><div class="v">4%</div></div><div class="stat"><div class="k">${T("想检测的相对提升", "Relative lift to detect")}</div><div class="v">10%</div></div><div class="stat"><div class="k">${T("每组所需样本（α=5%，功效 80%）", "Needed per arm (α = 5%, power 80%)")}</div><div class="v acc">${n.toLocaleString()}</div></div><div class="stat"><div class="k">${T("n = 50 能可靠检测的最小转化率", "Smallest conversion n = 50 can detect")}</div><div class="v neg">${(p2min * 100).toFixed(0)}%</div></div></div>` +
      `<div class="demo-meta">n ≈ 2·(z<sub>0.975</sub> + z<sub>0.80</sub>)²·p̄(1−p̄)/Δ² = 2·(1.96 + 0.84)²·0.042·0.958/0.004² ≈ ${n.toLocaleString()}${T("。", ". ")}${T("每组 50 人只能检测出把转化率翻好几倍的效应——博客里 15% 的提升，在你的流量下根本看不见。", "With 50 per arm you can detect only effects that multiply conversion several times over — the blog's 15% lift is invisible at your traffic.")}</div>`;
  }
  function calcSybil() {
    const bonus = 20, fakeCost = 0.5, k = 20;
    const profit = k * bonus - k * fakeCost;
    const cac = k * bonus; // 平台为“一个真实用户”实际付出
    return `<div class="stat-row"><div class="stat"><div class="k">${T("每个新号奖励", "Bonus per new account")}</div><div class="v">$${bonus}</div></div><div class="stat"><div class="k">${T("伪造一个号的成本", "Cost of one fake account")}</div><div class="v">$${fakeCost}</div></div><div class="stat"><div class="k">${T("一人拆 20 个号的净利", "Net to one person running 20 accounts")}</div><div class="v neg">$${profit}</div></div><div class="stat"><div class="k">${T("平台为这“一个用户”实付", "Platform's real cost for this one user")}</div><div class="v neg">$${cac}</div></div></div>` +
      `<div class="demo-meta">${T("女巫成立的条件：伪造成本 < 奖励（0.5 < 20）。修法：按行为付（完成 ≥ $50 真实交易后才付、以平台券付）或按身份付。若奖励改为 $20 券且要求 $50 消费、券的套现价值按五折算，拆号的净利变成 20×(10 − 0.5 − 50×(1 − 0.5)) < 0 —— 无利可图。", "Sybils pay when faking costs less than the bonus (0.5 < 20). Fixes: pay on behavior (only after a genuine purchase ≥ $50, in platform credit) or on identity. With a $20 credit worth 50 cents on the dollar and a $50 spend requirement, the net per fake becomes 10 − 0.5 − 50×(1 − 0.5) < 0 — unprofitable.")}</div>`;
  }
  function calcTakeRate() {
    const sellerMargin = 35, outside = 15;
    const maxTake = sellerMargin - outside;
    const rows = [10, 20, 30].map((t) => `<tr><td>${t}%</td><td>${sellerMargin - t}%</td><td>${outside}%</td><td>${sellerMargin - t >= outside ? `<span class="pill ok">${T("留下", "stays")}</span>` : `<span class="pill bad">${T("离开", "leaves")}</span>`}</td></tr>`).join("");
    return `<table class="pm"><tr><th>${T("抽成", "Take rate")}</th><th>${T("卖家留在平台的净利", "Seller margin on platform")}</th><th>${T("自建站净利（外部选择）", "Own-store margin (outside option)")}</th><th>${T("参与约束", "Participation")}</th></tr>${rows}</table>` +
      `<div class="demo-meta">${T("卖家毛利 35%，自建站净利 15% → 抽成上限 ", "Seller margin 35%, own-store net 15% → take-rate ceiling ")}<b>${maxTake}%</b>${T("。你的“最优 30%”是用现有卖家在低抽成时的弹性估出来的——抽成一到 30%，弹性本身就变了（卢卡斯），而且最好的卖家最先走。", ". Your “optimal 30%” was estimated from current sellers' elasticity at low take rates — at 30% the elasticity itself changes (Lucas), and the best sellers leave first.")}</div>`;
  }
  function calcThreat() {
    const fight = -50, accommodate = 40, entrantIfFight = -30, entrantIfAcc = 30, stayOut = 0;
    const incumbentChoice = accommodate > fight ? T("容纳", "accommodate") : T("开战", "fight");
    const entrantPayoff = accommodate > fight ? entrantIfAcc : entrantIfFight;
    return `<div class="cmp-3"><div class="cmp-cell"><h5>${T("进入后我们开战", "Enter → we fight")}</h5>${T("我们", "Us")} <b>${fight}</b> · ${T("对手", "Entrant")} <b>${entrantIfFight}</b></div><div class="cmp-cell hl"><h5>${T("进入后我们容纳", "Enter → we accommodate")}</h5>${T("我们", "Us")} <b>${accommodate}</b> · ${T("对手", "Entrant")} <b>${entrantIfAcc}</b></div><div class="cmp-cell cold"><h5>${T("对手不进入", "Entrant stays out")}</h5>${T("我们", "Us")} <b>100</b> · ${T("对手", "Entrant")} <b>${stayOut}</b></div></div>` +
      `<div class="demo-meta">${T("逆向归纳：对手进入后，我们比较 ", "Backward induction: once they enter, we compare ")}${fight} vs ${accommodate}${T(" → 会选", " → we choose ")} <b>${incumbentChoice}</b>${T("。对手预见到这一点，进入得 ", ". The entrant foresees this and gets ")}<b>${entrantPayoff}</b> > ${stayOut}${T(" → 进入。“打到零”是空洞威胁；要让它可信，得先把 −50 变成比 40 更好（沉没产能、公开承诺、声誉——阶段 2.3、11.2）。", " → enters. “Price at zero” is an empty threat; to make it credible, −50 must become better than 40 (sunk capacity, public commitment, reputation — Stages 2.3, 11.2).")}</div>`;
  }
  function calcHoldup() {
    const invest = 100, surplus = 150;
    const supplierShareAfter = 0.5 * surplus; // 事后 50/50 再谈判
    return `<div class="stat-row"><div class="stat"><div class="k">${T("供应商专用投资", "Supplier's specific investment")}</div><div class="v">${invest}</div></div><div class="stat"><div class="k">${T("投资后产生的总剩余", "Surplus once built")}</div><div class="v">${surplus}</div></div><div class="stat"><div class="k">${T("每年再谈判、50/50 分 → 供应商得", "Yearly renegotiation, 50/50 → supplier gets")}</div><div class="v neg">${supplierShareAfter}</div></div><div class="stat"><div class="k">${T("供应商的决定", "Supplier's decision")}</div><div class="v neg">${supplierShareAfter < invest ? T("不投资", "don't invest") : T("投资", "invest")}</div></div></div>` +
      `<div class="demo-meta">${T("你保留的“灵活性”就是事后拿走一半剩余的权力。理性的供应商预见到 75 < 100，根本不会建那条线——或者只建通用产线。阶段 10.3：专用性投资需要事前保护（长约、最低采购量、共同持有资产）。", "The “flexibility” you kept is the power to take half the surplus ex post. A rational supplier sees 75 < 100 and never builds the line — or builds a generic one. Stage 10.3: specific investment needs ex-ante protection (long contracts, volume guarantees, shared ownership).")}</div>`;
  }
  function calcGoodhart() {
    // 价值 V = √e1 + √e2，e1 + e2 = 1；只奖励 e1 → e1 = 1
    const balanced = Math.sqrt(0.5) + Math.sqrt(0.5), skewed = Math.sqrt(1) + Math.sqrt(0);
    return `<div class="stat-row"><div class="stat"><div class="k">${T("努力均分（签约 0.5 / 留存 0.5）", "Effort split (signing 0.5 / retention 0.5)")}</div><div class="v pos">${fmt(balanced, 2)}</div></div><div class="stat"><div class="k">${T("只奖签约 → 努力全在签约", "Bonus on signing only → all effort on signing")}</div><div class="v neg">${fmt(skewed, 2)}</div></div><div class="stat"><div class="k">${T("公司价值损失", "Value lost")}</div><div class="v neg">−${pct(1 - skewed / balanced)}</div></div></div>` +
      `<div class="demo-meta">${T("V = √(签约努力) + √(留存努力)。签约可测、留存难测；奖金只挂可测的那个，销售就把不可测的那个努力抽干——霍姆斯特姆–米尔格罗姆 1991（阶段 10.1）。修法：奖金挂 12 个月后仍在的客户，或干脆降低激励强度。", "V = √(signing effort) + √(retention effort). Signing is measurable, retention is not; tie the bonus to the measurable one and effort drains from the other — Holmström–Milgrom 1991 (Stage 10.1). Fix: pay on customers still active at 12 months, or lower incentive intensity.")}</div>`;
  }
  function calcBaseRate() {
    const prior = 0.05, sens = 0.9, fpr = 0.3;
    const post = prior * sens / (prior * sens + (1 - prior) * fpr);
    return `<div class="stat-row"><div class="stat"><div class="k">${T("基础率：顶级销售占候选人", "Base rate: top sellers among candidates")}</div><div class="v">5%</div></div><div class="stat"><div class="k">${T("顶级销售面试“像顶级”的概率", "P(interviews like a star | is a star)")}</div><div class="v">90%</div></div><div class="stat"><div class="k">${T("普通人面试也“像顶级”的概率", "P(interviews like a star | is not)")}</div><div class="v">30%</div></div><div class="stat"><div class="k">${T("面试像顶级 → 真是顶级", "P(star | interviews like a star)")}</div><div class="v acc">${pct(post)}</div></div></div>` +
      `<div class="demo-meta">${T("贝叶斯：0.05×0.9 / (0.05×0.9 + 0.95×0.3) ≈ ", "Bayes: 0.05×0.9 / (0.05×0.9 + 0.95×0.3) ≈ ")}${pct(post)}${T("。“显然是”从 5% 涨到了 14%，离“显然”还很远——代表性启发式（阶段 8.1）。修法：加一个与面试无关的信号（试用期、工作样本）。", ". “Obviously a star” moved you from 5% to 14% — far from obvious. Representativeness (Stage 8.1). Fix: add a signal independent of the interview (a trial period, a work sample).")}</div>`;
  }
  function calcPlanning() {
    const planned = 6, ratio = 1.8; // 参考类：同类公司实际/计划 的中位数比（示意）
    return `<div class="stat-row"><div class="stat"><div class="k">${T("内部预测：盈亏平衡", "Inside view: breakeven")}</div><div class="v">${planned} ${T("个月", "months")}</div></div><div class="stat"><div class="k">${T("参考类：实际 ÷ 计划 的中位数（示意）", "Reference class: median actual ÷ planned (illustrative)")}</div><div class="v">×${ratio}</div></div><div class="stat"><div class="k">${T("外部视角的估计", "Outside view")}</div><div class="v acc">${fmt(planned * ratio)} ${T("个月", "months")}</div></div><div class="stat"><div class="k">${T("需要的现金跑道差", "Extra runway needed")}</div><div class="v neg">+${fmt(planned * ratio - planned)} ${T("个月", "months")}</div></div></div>` +
      `<div class="demo-meta">${T("“我们知道规划谬误，所以已经考虑了”是规划谬误最常见的形式——知道偏差不等于免疫（阶段 8.4）。修法：参考类预测（同类公司实际花了多久），再写进决策日志，六个月后对账。", "“We know about the planning fallacy, so we've accounted for it” is the planning fallacy's commonest form — knowing a bias is not immunity (Stage 8.4). Fix: reference-class forecasting (how long did comparable companies actually take), logged in the decision journal and reconciled in six months.")}</div>`;
  }
  function calcCoupon() {
    // 重度用户 30%（复购 60%），轻度 70%（复购 40%）；领券率：重度 80%、轻度 20%；券无因果效应
    const hShare = 0.3, hRep = 0.6, lRep = 0.4, hTake = 0.8, lTake = 0.2;
    const cH = hShare * hTake, cL = (1 - hShare) * lTake, nH = hShare * (1 - hTake), nL = (1 - hShare) * (1 - lTake);
    const repC = (cH * hRep + cL * lRep) / (cH + cL), repN = (nH * hRep + nL * lRep) / (nH + nL);
    return `<div class="stat-row"><div class="stat"><div class="k">${T("领券用户复购率", "Repurchase, coupon users")}</div><div class="v">${pct(repC)}</div></div><div class="stat"><div class="k">${T("未领券用户复购率", "Repurchase, non-coupon users")}</div><div class="v">${pct(repN)}</div></div><div class="stat"><div class="k">${T("仪表盘看到的“效果”", "Dashboard “effect”")}</div><div class="v acc">+${pct(repC / repN - 1)}</div></div><div class="stat"><div class="k">${T("券的真实因果效应（本例设定）", "True causal effect (by construction)")}</div><div class="v neg">0</div></div></div>` +
      `<div class="demo-meta">${T("重度用户（30%，复购 60%）领券率 80%；轻度用户（70%，复购 40%）领券率 20%。券本身什么都没做，仪表盘却显示 +25%。这是选择效应，不是机制；给所有人发券后，连这 25% 也会消失——参数在你行动时就变了。修法：随机发放（阶段 16.4）。", "Heavy users (30%, repurchase 60%) take coupons 80% of the time; light users (70%, repurchase 40%) take them 20%. The coupon does nothing, yet the dashboard shows +25%. That is selection, not mechanism; send coupons to everyone and even the 25% vanishes — the parameter moved when you acted. Fix: randomize (Stage 16.4).")}</div>`;
  }
  function calcSPA() {
    const v = 100, bid = 120, second = 110;
    return `<div class="stat-row"><div class="stat"><div class="k">${T("卖家的真实估值", "Seller's true value")}</div><div class="v">${v}</div></div><div class="stat"><div class="k">${T("“为了赢”多报 20%", "Bids 20% high “to win”")}</div><div class="v">${bid}</div></div><div class="stat"><div class="k">${T("第二高价", "Second-highest bid")}</div><div class="v">${second}</div></div><div class="stat"><div class="k">${T("赢了，付 110，净得", "Wins, pays 110, nets")}</div><div class="v neg">${v - second}</div></div></div>` +
      `<div class="demo-meta">${T("二价拍卖里说真话是占优策略——这是定理；但李少华 2017 的实验里，密封二价下被试大量出错，时钟式英式拍卖（显然策略无误）几乎不错（阶段 13.2）。机制在纸上正确、在真人手里失效。修法：换成上升时钟，或在界面上把“你最多付多少”而不是“你出多少”当输入。", "Truthful bidding is dominant in a second-price auction — a theorem; but in Shengwu Li's 2017 experiments subjects erred heavily in sealed second-price and almost never in the ascending clock, which is obviously strategy-proof (Stage 13.2). Correct on paper, broken in human hands. Fix: switch to an ascending clock, or make the input “the most you would pay” rather than “your bid.”")}</div>`;
  }
  function calcBingo() {
    return `<div class="cmp"><div class="cmp-cell cold"><h5>${T("事后解释（永远不会错）", "After-the-fact (never wrong)")}</h5>${T("流失 → 损失厌恶；留下 → 禀赋效应；回来 → 稀缺感。任何结果都有一个偏差接住它，所以它什么都没预测。", "Churned → loss aversion; stayed → endowment; returned → scarcity. Every outcome has a bias waiting for it, so it predicts nothing.")}</div><div class="cmp-cell hl"><h5>${T("事前预测（可以错）", "Before-the-fact (can be wrong)")}</h5>${T("“若流失主要由损失厌恶驱动，把取消页改为强调‘将失去的功能’应把月流失从 6% 降到 ≤ 5%；若仍 ≥ 5.8%，该假说在本产品上不成立。”", "“If churn is mainly loss-aversion driven, a cancel page stressing ‘features you will lose’ should cut monthly churn from 6% to ≤ 5%; if it stays ≥ 5.8%, the hypothesis fails for this product.”")}</div></div>` +
      `<div class="demo-meta">${T("前景理论之所以是科学，是因为它有能算的函数（损失侧 ×2.25）；“偏差宾果”之所以没用，是因为它拒绝被推翻。修法：每个行为解释都写成带数字与推翻条件的预测（阶段 8.2、16.4）。", "Prospect theory is science because it has a computable function (losses ×2.25); bias bingo is useless because it refuses to be refuted. Fix: write every behavioral explanation as a numbered prediction with a refutation condition (Stages 8.2, 16.4).")}</div>`;
  }

  // ── 12 个场景 ────────────────────────────────────────────────────────────
  const scenarios = [
    { text: T("“竞品今天宣布全线降价 20%。这是标准的囚徒困境——不跟我们就是傻瓜。今晚上线同样的降价。”", "“Our competitor announced a 20% price cut across the board this morning. It's a textbook prisoner's dilemma — if we don't match, we're the sucker. We ship the same cut tonight.”"),
      answer: ["wronggame"], stage: "2.3 · 2.1 · 16.1",
      diag: T("没算“都降价”那一格就套了模型。算出毛利后，跟进是负的——这是胆小鬼博弈，对手已先动，最优反应是守价。", "The model was applied before the “both cut” cell was computed. Once margin is worked out, matching is negative — this is chicken, the rival has moved first, and the best response is to hold."),
      q: T("如果我跟进降价，我的利润是正还是负？", "If I match, is my profit positive or negative?"), calc: calcChicken },
    { text: T("“一篇 2010 年的研究说损失框架让转化率提升 15%。我们把付费墙文案改成‘不升级将失去这些功能’，直接全量上线——证据在那儿。”", "“A 2010 study found loss framing lifts conversion 15%. We're changing the paywall to ‘don't lose these features’ and shipping to 100% — the evidence is right there.”"),
      answer: ["anecdote", "measure"], stage: "9.5 · 16.4 · 0.4",
      diag: T("一项研究、另一个产品、另一个国家，从未在你的用户上复制；而且没有对照组，事后连有没有效都不知道。", "One study, another product, another country, never replicated on your users; and with no control group you will never know whether it did anything."),
      q: T("复制过几次？效应量多大？我的最小可检测效应需要多少样本？", "Replicated how often? How large? How many users does my minimum detectable effect need?"), calc: calcSample },
    { text: T("“我们的卖家竞价用二价拍卖。二价拍卖是真话占优的——所以不用教，卖家自然会按真实估值出价。”", "“Our seller bidding uses a second-price auction. Second-price is truthful-dominant, so no education needed — sellers will naturally bid their true values.”"),
      answer: ["findeq"], stage: "13.2 · 6.5",
      diag: T("占优策略存在，不等于真人会找到它。密封二价下的实验被试大量多报或少报；显然策略无误的时钟拍卖才几乎不出错。", "A dominant strategy existing does not mean humans find it. Sealed second-price subjects over- and under-bid heavily; only the obviously strategy-proof clock auction gets near-zero errors."),
      q: T("一个不懂博弈论的卖家，能靠常识做对吗？", "Can a seller who has never heard of game theory get this right by common sense?"), calc: calcSPA },
    { text: T("“推荐计划：每拉来一个新注册用户付 20 美元。真实推荐对推荐人是最优的，所以这是激励相容的。”", "“Referral program: 20 dollars for every new signup. Genuine referrals are optimal for the referrer, so it's incentive-compatible.”"),
      answer: ["sybil"], stage: "18.4 · 5.3",
      diag: T("激励相容成立的前提是“一人一身份”。一个虚拟号码 0.5 美元，一个人拆 20 个号净赚 390 美元。", "Incentive compatibility here assumes one person, one identity. A virtual number costs 0.5 dollars; one person running 20 accounts nets 390."),
      q: T("如果一个参与者能免费变成两个，机制还成立吗？", "If one participant can become two for free, does the mechanism still hold?"), calc: calcSybil },
    { text: T("“我们用现有卖家的数据估了需求弹性，模型说收入最大化的抽成是 30%。下季度从 12% 调到 30%。”", "“We estimated demand elasticity from our current sellers' data; the model says the revenue-maximizing take rate is 30%. Next quarter we move from 12% to 30%.”"),
      answer: ["participation", "lucas"], stage: "5.5 · 11.4 · 13.4",
      diag: T("弹性是在 12% 时估的，一到 30% 参数就变了；更重要的是没检查卖家的外部选择——毛利 35%、自建站净利 15% 的卖家在 30% 抽成下直接离开。", "The elasticity was estimated at 12%; at 30% the parameter moves. Worse, nobody checked sellers' outside option — a seller with 35% margin and a 15% own-store alternative simply leaves at 30%."),
      q: T("每类卖家不来的话去哪里？他们在我这儿拿到的更多吗？", "Where does each seller type go if not here? Do they get more here than there?"), calc: calcTakeRate },
    { text: T("“如果他们敢进入我们的城市，我们就把价格打到零，直到他们退出。把这话放出去，他们就不敢来了。”", "“If they dare enter our city we'll price at zero until they leave. Let that get around and they won't come.”"),
      answer: ["threat"], stage: "1.5 · 2.3 · 11.2",
      diag: T("对手进入之后，你会比较“开战 −50”和“容纳 +40”，然后选容纳。他们能算到这一步，所以威胁是空洞的。", "Once they enter you compare “fight −50” with “accommodate +40” and accommodate. They can do that arithmetic too, so the threat is empty."),
      q: T("真到那一步，我会执行吗？成本多少？", "If it came to that, would I do it? At what cost?"), calc: calcThreat },
    { text: T("“流失的用户是损失厌恶，留下的是禀赋效应，回流的是稀缺感起了作用。行为经济学把这三种情况都解释了。”", "“Users who churn are loss-averse, users who stay show the endowment effect, users who return responded to scarcity. Behavioral economics explains all three.”"),
      answer: ["bingo"], stage: "8.2 · 9.3 · 16.4",
      diag: T("三个结果三个偏差，事后全能接住——说明它什么都没预测。不能被推翻的解释没有信息量。", "Three outcomes, three biases, all fitted after the fact — which means nothing was predicted. An explanation that cannot be refuted carries no information."),
      q: T("什么结果会推翻这个解释？", "What result would refute this explanation?"), calc: calcBingo },
    { text: T("“核心供应商同意为我们专建一条产线（投入 100）。合同一年一签、价格每年重谈——保留灵活性对我们最有利。”", "“Our key supplier agreed to build a dedicated line for us (cost 100). One-year contracts, price renegotiated yearly — keeping flexibility is best for us.”"),
      answer: ["holdup"], stage: "10.3 · 10.4",
      diag: T("你保留的灵活性就是事后拿走一半剩余的权力。供应商预见到 75 < 100，理性的选择是不建，或者只建通用产线。", "The flexibility you kept is the power to take half the surplus ex post. The supplier foresees 75 < 100 and rationally does not build — or builds a generic line."),
      q: T("对方投入后，我能否单方面改条件？能，他们凭什么投入？", "After they invest, can I change the terms unilaterally? Then why would they invest?"), calc: calcHoldup },
    { text: T("“销售奖金全部挂在签约数上。每一份签约都是收入，签得越多越好，还有什么比这更直接的？”", "“Sales bonuses are tied entirely to contracts signed. Every contract is revenue — more is better. What could be more direct?”"),
      answer: ["goodhart"], stage: "10.1",
      diag: T("签约可测、留存不可测。奖金只挂可测的那个，努力就从不可测的那个抽走——三个月流失的客户也是“签约”。", "Signing is measurable, retention is not. Tie pay to the measurable one and effort drains from the other — a customer who churns in three months still counts as “signed.”"),
      q: T("指标涨了，我真正在乎的东西一定涨吗？有没有“指标涨、目标跌”的路径？", "If the metric rises, must the goal rise? Is there a path where the metric rises and the goal falls?"), calc: calcGoodhart },
    { text: T("“这位候选人面试表现和我们最好的销售一模一样——那种气场、那种话术。顶级销售确实稀少，但这位显然就是。”", "“This candidate interviews exactly like our best salesperson — the presence, the pitch. Top sellers are rare, sure, but this one obviously is one.”"),
      answer: ["baserate"], stage: "8.1",
      diag: T("“像顶级”把概率从 5% 抬到约 14%——离“显然”很远。代表性启发式让你忘了基础率。", "“Looks like a star” lifts the probability from 5% to about 14% — nowhere near “obviously.” Representativeness made you forget the base rate."),
      q: T("这类事通常的结果是什么？这一个有什么不同？", "What usually happens with things like this? What is different here?"), calc: calcBaseRate },
    { text: T("“我们预测六个月盈亏平衡。我们读过规划谬误，所以这个数字已经很保守了。”", "“We forecast breakeven in six months. We've read about the planning fallacy, so this number is already conservative.”"),
      answer: ["selfrational", "baserate"], stage: "8.4 · 0.4",
      diag: T("知道偏差不等于免疫——这句话本身就是规划谬误。外部视角看同类公司实际花了多久，而不是看自己有多清醒。", "Knowing a bias is not immunity — the sentence itself is the planning fallacy. The outside view asks how long comparable companies actually took, not how clear-headed you feel."),
      q: T("我上次预测对了是什么时候？有记录吗？同类公司通常花多久？", "When did a prediction of mine last come true? Is it recorded? How long do comparable companies take?"), calc: calcPlanning },
    { text: T("“仪表盘显示，领了优惠券的用户复购率比没领的高 25%。下周起给全部用户发券。”", "“The dashboard shows coupon users repurchase 25% more than non-users. Starting next week, everyone gets a coupon.”"),
      answer: ["correlation", "lucas"], stage: "16.4 · 13.4",
      diag: T("领券的本来就是重度用户——选择效应能在券零效果时造出 +25%。而且参数是在少数人领券时估的，人人有券后它就变了。", "Coupon takers were already heavy users — selection alone manufactures +25% with zero causal effect. And the parameter was estimated when few had coupons; once everyone does, it moves."),
      q: T("是什么让券起作用？随机发一次会怎样？", "What makes the coupon work? What happens if I randomize it once?"), calc: calcCoupon },
  ];

  // ── 状态 ─────────────────────────────────────────────────────────────────
  let idx = 0, selected = new Set(), revealed = false;
  const history = []; // {idx, sel:[...], ans:[...]}
  const done = new Set();

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🔍 错误探测器：这段推理犯了哪些错？", "🔍 The mistake detector: what is wrong with this reasoning?")}</div>
      <div class="demo-block">
        <div class="demo-row" style="justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <label class="demo-label" id="${P}counter"></label>
          <div class="demo-btns" style="margin:0">
            <button class="demo-btn" id="${P}prev">${T("← 上一个", "← Previous")}</button>
            <button class="demo-btn" id="${P}next">${T("下一个 →", "Next →")}</button>
            <button class="demo-btn" id="${P}random">${T("🎲 随机场景", "🎲 Random scenario")}</button>
          </div>
        </div>
        <div class="scn"><div class="scn-q" id="${P}text"></div><div class="scn-meta">${T("一位创业者的推理。勾选你认为它犯的错误（可多选，大多数真实错误是两个一起犯的），然后揭示答案。", "A founder's reasoning. Tick every mistake you think it makes (multi-select — most real mistakes come in pairs), then reveal.")}</div></div>
      </div>
      <div class="demo-block" id="${P}checklist"></div>
      <div class="demo-block">
        <div class="demo-btns"><button class="demo-btn" id="${P}reveal">${T("揭示答案", "Reveal")}</button><button class="demo-btn" id="${P}clear">${T("清空选择", "Clear")}</button></div>
        <div class="demo-out" id="${P}out"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("你的成绩与盲区", "Your score and blind spots")}</label>
        <div class="stat-row">
          <div class="stat"><div class="k">${T("已完成场景", "Scenarios done")}</div><div class="v" id="${P}s-done">0 / ${scenarios.length}</div></div>
          <div class="stat"><div class="k">${T("完全正确率", "Exact-match accuracy")}</div><div class="v acc" id="${P}s-acc">–</div></div>
          <div class="stat"><div class="k">${T("平均重合度（Jaccard）", "Average overlap (Jaccard)")}</div><div class="v" id="${P}s-jac">–</div></div>
          <div class="stat"><div class="k">${T("最常漏判的错误", "Most-missed mistake")}</div><div class="v" id="${P}s-miss" style="font-size:13px">–</div></div>
        </div>
        <div id="${P}bars" style="margin-top:12px"></div>
        <div class="demo-meta">${T("条形 = 该眼镜下的错误被你漏判的比例（漏判 / 该眼镜出现的正确项）；括号里是误判次数（你勾了但不是答案）。", "Bar = share of that lens's mistakes you missed (missed / correct items of that lens shown so far); in brackets, false alarms (ticked but not an answer).")}</div>
      </div>
      <div class="demo-block">
        <div class="demo-btns"><button class="demo-btn" id="${P}all">${T("显示全部诊断表", "Show all diagnostics")}</button></div>
        <div id="${P}table"></div>
      </div>
      <p class="demo-tip">${T(
        "别找“那一个正确答案”——大多数真实错误是两个一起犯的（轶事 + 不测量；参与约束 + 卢卡斯）。做完十二个，看盲区条：<strong>你最喜欢的那副眼镜，通常就是你误用最多的那副</strong>。再看每个揭示里的小计算：一格符号、一个基础率、一个样本量，就把结论整个翻过来。",
        "Don't hunt for the one right answer — most real mistakes are two at once (anecdote + no measurement; participation + Lucas). When you have done all twelve, look at the blind-spot bars: <strong>the lens you like most is usually the one you misuse most</strong>. And watch the mini-computation in each reveal: one cell's sign, one base rate, one sample size is enough to flip the whole conclusion."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + P + id);

  function paintChecklist() {
    $("checklist").innerHTML = lenses.map((L) => `
      <div style="margin-bottom:8px">
        <label class="demo-label" style="display:flex;align-items:center;gap:8px"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${L.color}"></span>${L.name}</label>
        <div class="demo-btns" style="margin:6px 0 0">${mistakes.filter((m) => m.lens === L.id).map((m) => `<button class="demo-btn ${selected.has(m.id) ? "active" : ""}" data-mid="${m.id}" style="font-size:13px;padding:6px 11px">${m.name}</button>`).join("")}</div>
      </div>`).join("");
    root.querySelectorAll(`[data-mid]`).forEach((b) => b.addEventListener("click", () => {
      if (revealed) return;
      const id = b.dataset.mid;
      if (selected.has(id)) selected.delete(id); else selected.add(id);
      b.classList.toggle("active", selected.has(id));
    }));
  }

  function paintScenario() {
    const s = scenarios[idx];
    $("counter").textContent = T(`场景 ${idx + 1} / ${scenarios.length}`, `Scenario ${idx + 1} / ${scenarios.length}`) + (done.has(idx) ? T("（已完成）", " (done)") : "");
    $("text").textContent = s.text;
    selected = new Set(); revealed = false;
    $("out").innerHTML = `<div class="demo-log"><div>${T("勾选后点“揭示答案”。", "Tick your diagnosis, then press Reveal.")}</div></div>`;
    $("reveal").disabled = false;
    paintChecklist();
  }

  function reveal() {
    if (revealed) return;
    revealed = true;
    $("reveal").disabled = true;
    const s = scenarios[idx];
    const ans = new Set(s.answer), sel = new Set(selected);
    const hit = [...ans].filter((a) => sel.has(a)), missed = [...ans].filter((a) => !sel.has(a)), extra = [...sel].filter((a) => !ans.has(a));
    const union = new Set([...ans, ...sel]);
    const jac = union.size ? hit.length / union.size : 0;
    // 记录（同一场景重做则覆盖）
    const prev = history.findIndex((h) => h.idx === idx);
    const rec = { idx, sel: [...sel], ans: [...ans] };
    if (prev >= 0) history[prev] = rec; else history.push(rec);
    done.add(idx);
    const exact = missed.length === 0 && extra.length === 0;
    const pill = (id, cls) => `<span class="pill ${cls}">${M[id].name}</span>`;
    $("out").innerHTML = `
      <div class="demo-log">
        <div class="${exact ? "ok" : (hit.length ? "warn" : "bad")}"><b>${exact ? T("完全正确。", "Exactly right.") : hit.length ? T("部分正确。", "Partly right.") : T("没有命中。", "No hits.")}</b> ${T("重合度", "Overlap")} ${pct(jac)}${T("。正确答案：", ". Correct: ")}${[...ans].map((a) => pill(a, "ok")).join(" ")}${missed.length ? ` · ${T("你漏了", "You missed")} ${missed.map((a) => pill(a, "bad")).join(" ")}` : ""}${extra.length ? ` · ${T("你多勾了", "You over-ticked")} ${extra.map((a) => `<span class="pill">${M[a].name}</span>`).join(" ")}` : ""}</div>
        <div><b>${T("诊断", "Diagnosis")}${T("：", ": ")}</b>${s.diag}</div>
        <div><b>${T("本该问的一句话", "The question that would have caught it")}${T("：", ": ")}</b>${s.q}</div>
        <div class="ok"><b>${T("回看", "Revisit")}${T("：", ": ")}</b>${T("阶段", "Stage")} ${s.stage}</div>
      </div>
      <div style="margin-top:10px">${s.calc ? s.calc() : ""}</div>`;
    paintScore();
    $("counter").textContent = T(`场景 ${idx + 1} / ${scenarios.length}（已完成）`, `Scenario ${idx + 1} / ${scenarios.length} (done)`);
  }

  function paintScore() {
    $("s-done").textContent = `${done.size} / ${scenarios.length}`;
    if (!history.length) return;
    let exact = 0, jacSum = 0;
    const missCount = {}, lensShown = {}, lensMissed = {}, lensExtra = {};
    lenses.forEach((L) => { lensShown[L.id] = 0; lensMissed[L.id] = 0; lensExtra[L.id] = 0; });
    for (const h of history) {
      const ans = new Set(h.ans), sel = new Set(h.sel);
      const hit = h.ans.filter((a) => sel.has(a)).length;
      const union = new Set([...h.ans, ...h.sel]).size;
      jacSum += union ? hit / union : 0;
      if (hit === h.ans.length && hit === h.sel.length) exact++;
      for (const a of h.ans) { lensShown[M[a].lens]++; if (!sel.has(a)) { lensMissed[M[a].lens]++; missCount[a] = (missCount[a] || 0) + 1; } }
      for (const s of h.sel) if (!ans.has(s)) lensExtra[M[s].lens]++;
    }
    $("s-acc").textContent = pct(exact / history.length);
    $("s-jac").textContent = pct(jacSum / history.length);
    const top = Object.entries(missCount).sort((a, b) => b[1] - a[1])[0];
    $("s-miss").textContent = top ? `${M[top[0]].name} (${top[1]})` : T("暂无漏判", "none yet");
    $("bars").innerHTML = lenses.map((L) => {
      const rate = lensShown[L.id] ? lensMissed[L.id] / lensShown[L.id] : 0;
      return `<div class="bar2"><div class="lab">${L.name}</div><div class="track"><div class="fill" style="width:${(rate * 100).toFixed(0)}%;background:${L.color}"></div></div><div class="val">${lensShown[L.id] ? `${lensMissed[L.id]}/${lensShown[L.id]}` : "–"} (${lensExtra[L.id]})</div></div>`;
    }).join("");
  }

  function paintTable() {
    $("table").innerHTML = `<table class="pm" style="font-size:12.5px"><tr><th>#</th><th>${T("推理（摘要）", "Reasoning (short)")}</th><th>${T("错误", "Mistakes")}</th><th>${T("该问的问题", "Question to ask")}</th><th>${T("阶段", "Stage")}</th></tr>` +
      scenarios.map((s, i) => `<tr><td>${i + 1}</td><td style="text-align:left;max-width:260px">${s.text.slice(0, en ? 70 : 34)}…</td><td style="text-align:left">${s.answer.map((a) => M[a].name).join(T("；", "; "))}</td><td style="text-align:left;max-width:240px">${s.q}</td><td>${s.stage}</td></tr>`).join("") + `</table>`;
    $("all").disabled = true;
  }

  $("prev").addEventListener("click", () => { idx = (idx - 1 + scenarios.length) % scenarios.length; paintScenario(); });
  $("next").addEventListener("click", () => { idx = (idx + 1) % scenarios.length; paintScenario(); });
  $("random").addEventListener("click", () => {
    const pool = scenarios.map((_, i) => i).filter((i) => !done.has(i) && i !== idx);
    const from = pool.length ? pool : scenarios.map((_, i) => i).filter((i) => i !== idx);
    idx = from[Math.floor(Math.random() * from.length)];
    paintScenario();
  });
  $("reveal").addEventListener("click", reveal);
  $("clear").addEventListener("click", () => { if (revealed) return; selected = new Set(); paintChecklist(); });
  $("all").addEventListener("click", paintTable);

  paintScenario();
  paintScore();
}
