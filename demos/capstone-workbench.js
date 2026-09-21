// 交互演示：毕业设计工作台——六步填完一份策略备忘录：① 博弈（玩家、行动、时序、信息、可编辑收益矩阵）
// ② 均衡（自动算占优、纯策略纳什、逆向归纳、重复博弈门槛）③ 行为校正 ④ 机制（杠杆 + 五项检查单 + 新规则下重解）
// ⑤ 检验（随机化单位、功效计算 → 每组 n 与时长）⑥ 假设账本（按敏感度自动排序）。一键生成两页备忘录 + 评分自评 + 复制。
// 草稿存在 localStorage（键 sp-capstone-draft，try/catch 包裹）；“载入样例”填入课文里的 SaaS 用量定价案例。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const KEY = "sp-capstone-draft";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (x) => (!isFinite(x) ? "–" : Number.isInteger(x) ? String(x) : (+x.toFixed(2)).toString());
  const INP = 'style="width:100%;max-width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid var(--line);border-radius:6px;background:var(--surface-2);color:var(--ink);font:inherit;font-size:13.5px"';
  const INPS = 'style="width:90px;max-width:100%;box-sizing:border-box;padding:5px 8px;border:1px solid var(--line);border-radius:6px;background:var(--surface-2);color:var(--ink);font:inherit;font-size:13.5px"';
  const TA = 'style="width:100%;max-width:100%;box-sizing:border-box;min-height:64px;padding:6px 8px;border:1px solid var(--line);border-radius:6px;background:var(--surface-2);color:var(--ink);font:inherit;font-size:13.5px;line-height:1.5;resize:vertical"';
  const SEL = 'style="padding:5px 8px;border:1px solid var(--line);border-radius:6px;background:var(--surface-2);color:var(--ink);font:inherit;font-size:13px;max-width:100%"';
  const zA = { 0.1: 1.645, 0.05: 1.96, 0.01: 2.576 };
  const zB = { 0.8: 0.84, 0.9: 1.28 };

  const STEPS = [T("① 博弈", "① Game"), T("② 均衡", "② Equilibrium"), T("③ 行为", "③ Behavioral"), T("④ 机制", "④ Mechanism"), T("⑤ 检验", "⑤ Test"), T("⑥ 账本", "⑥ Ledger")];
  const ROLES = [["us", T("我们", "Us")], ["rival", T("对手", "Rival")], ["customer", T("客户 / 用户", "Customer / user")], ["complementor", T("互补者", "Complementor")], ["regulator", T("监管者", "Regulator")], ["agent", T("代理人（员工 / 销售）", "Agent (employee / rep)")], ["other", T("其他", "Other")]];
  const LEVERS = [["commitment", T("承诺", "Commitment")], ["repetition", T("重复", "Repetition")], ["information", T("信息", "Information")], ["menu", T("菜单甄别", "Menu screening")], ["auction", T("拍卖", "Auction")], ["matching", T("匹配", "Matching")], ["defaults", T("默认选项", "Defaults")], ["identity", T("身份", "Identity")]];
  const BEH = [["depth", T("推理深度（k 级）", "Depth of reasoning (level-k)"), "9.3"], ["experience", T("经验不足", "Lack of experience"), "13.1"], ["fairness", T("公平感 / 双重权利", "Fairness / dual entitlement"), "9.1"], ["present", T("现时偏差", "Present bias"), "8.5"], ["obvious", T("规则是否显而易见", "Obviousness of the rule"), "13.2"], ["reference", T("参照点与损失厌恶", "Reference points & loss aversion"), "8.2"]];
  const CHK = [["ic", T("激励相容", "Incentive compatibility")], ["ir", T("参与约束", "Participation")], ["eff", T("效率", "Efficiency")], ["budget", T("预算", "Budget")], ["robust", T("稳健", "Robustness")]];
  const CONCEPTS = [["", T("（请选择均衡概念）", "(choose a solution concept)")], ["dominant", T("占优策略均衡", "Dominant-strategy equilibrium")], ["nash", T("纳什均衡", "Nash equilibrium")], ["spe", T("子博弈完美均衡", "Subgame perfect equilibrium")], ["bne", T("贝叶斯纳什均衡", "Bayesian Nash equilibrium")], ["ess", T("演化稳定策略", "Evolutionarily stable strategy")], ["mixed", T("混合策略均衡", "Mixed-strategy equilibrium")]];

  const blankMatrix = (n) => Array.from({ length: n }, () => Array.from({ length: n }, () => [0, 0]));
  const blank = () => ({
    step: 0,
    game: { context: "", players: Array.from({ length: 6 }, () => ({ name: "", role: "other" })), A: "", B: "", n: 2, actsA: ["", "", ""], actsB: ["", "", ""], timing: "sim", privateInfo: false, repeated: false, G: 1, L: 1, delta: 0.9, M: blankMatrix(3) },
    eq: { concept: "", note: "" },
    beh: Object.fromEntries(BEH.map(([k]) => [k, { on: false, dir: "lowers", note: "" }])),
    mech: { levers: [], desc: "", chk: Object.fromEntries(CHK.map(([k]) => [k, { v: "", why: "" }])), useNew: false, M2: null },
    test: { unit: "user", type: "prop", p0: 5, mean: 100, sd: 10, mde: 1, alpha: 0.05, power: 0.8, traffic: 1000, maturation: 14, metric: "", interference: "", stop: "" },
    ledger: Array.from({ length: 5 }, () => ({ text: "", sens: 3, how: "" })),
  });

  const example = () => {
    const s = blank();
    s.game = {
      context: T("B2B 协作数据工具，按席位 30 元/席/月，ARR 约 813.6 万。要不要在席位之外引入用量定价？小团队 θ=1（WTP 25，付 30，流失 30%）、规模化 θ=3（WTP 60，付 30）、企业 θ=1.5（WTP 40，八折付 24，账单可预测性溢价约 15%）。", "B2B collaborative data tool, $30 per seat per month, ARR about $8.14M. Add usage-based pricing alongside seats? Small teams θ=1 (WTP 25, pay 30, churn 30%), scale-ups θ=3 (WTP 60, pay 30), enterprises θ=1.5 (WTP 40, pay 24 at a 20% discount, about 15% risk premium on unpredictable bills)."),
      players: [{ name: T("我们（定价方）", "Us (pricing)"), role: "us" }, { name: T("按席位在位者", "Seat-based incumbent"), role: "rival" }, { name: T("按用量进入者", "Usage-based entrant"), role: "rival" }, { name: T("小团队 / 规模化 / 企业客户", "Small teams / scale-ups / enterprises"), role: "customer" }, { name: T("我们的销售团队", "Our sales team"), role: "agent" }, { name: T("企业采购部门", "Enterprise procurement"), role: "complementor" }],
      A: T("我们", "Us"), B: T("在位者", "Incumbent"), n: 2,
      actsA: [T("维持现状", "Status quo"), T("推出混合", "Launch hybrid"), ""], actsB: [T("按兵不动", "Hold"), T("跟进混合", "Copy hybrid"), ""],
      timing: "seq", privateInfo: true, repeated: true, G: 0.384, L: 0.32, delta: 0.9,
      M: [[[0, 0], [-1.2, 0.6], [0, 0]], [[0.9, -0.5], [0.2, -0.2], [0, 0]], [[0, 0], [0, 0], [0, 0]]],
    };
    s.eq = { concept: "spe", note: T("我们先动、在位者后动。无论我们做什么，跟进都是在位者的占优策略（0.6 > 0；−0.2 > −0.5）。逆向归纳：推出混合得 +0.2，维持现状得 −1.2。均衡（推出混合，跟进）= (+0.2, −0.2)。赌的不是份额，是留存与用量增长。", "We move first, the incumbent second. Copying is dominant for the incumbent whatever we do (0.6 > 0; −0.2 > −0.5). Backward induction: launching yields +0.2, status quo −1.2. Equilibrium (Launch, Copy) = (+0.2, −0.2). The bet is retention and usage growth, not share.") };
    s.beh.reference = { on: true, dir: "lowers", note: T("固定费率偏好 + 付款之痛（Lambrecht–Skiera 2006；Prelec–Loewenstein 1998）：用量计划采用率低于理性预测 → 加封顶。", "Flat-rate bias + pain of paying (Lambrecht–Skiera 2006; Prelec–Loewenstein 1998): usage-plan uptake below the rational prediction → add a cap.") };
    s.beh.fairness = { on: true, dir: "raises", note: T("双重权利（Kahneman–Knetsch–Thaler 1986）：无成本理由的改价被视为不公平，推高流失 → 新计划作为新产品，老客户保价 12 个月。", "Dual entitlement (Kahneman–Knetsch–Thaler 1986): repricing without a cost story reads as unfair and raises churn → launch as a new product, grandfather 12 months.") };
    s.beh.present = { on: true, dir: "lowers", note: T("销售多任务扭曲（Holmström–Milgrom 1991）：按签约额提成时用量计划账面小，销售压低推广 → 提成按预测年度价值 + 6 个月清算。", "Sales multitask distortion (Holmström–Milgrom 1991): commission on booked value under-pushes the usage plan → pay on forecast annual value with a six-month true-up.") };
    s.mech = {
      levers: ["menu", "commitment", "information"],
      desc: T("计划 F：30/席含 2 单位，超出 10/单位。计划 U：10/席 + 8/单位，封顶 40/席。老客户保价 12 个月。提成基数 = 预测年度价值，6 个月清算，不足 70% 回扣。", "Plan F: $30/seat incl. 2 units, then $10/unit. Plan U: $10/seat + $8/unit, capped at $40/seat. Existing customers keep their price 12 months. Commission on forecast annual value, six-month true-up, clawback below 70%."),
      chk: {
        ic: { v: "partial", why: T("小团队 U 18 < F 30；规模化 U 34 < F 40；企业 U 感知 22×1.15=25.3 > F 24 —— 成立但边际仅 1.3，溢价 < 9.1% 即翻转", "Small U 18 < F 30; scale-up U 34 < F 40; enterprise U perceived 22×1.15 = 25.3 > F 24 — holds by only 1.3; flips if premium < 9.1%") },
        ir: { v: "pass", why: T("18 < 25；34 < 60；24 < 40。外部选择：用我们剩余 26 vs 进入者 35−18 = 17，留下（进入者价值 > 44 则流失）", "18 < 25; 34 < 60; 24 < 40. Outside option: surplus with us 26 vs entrant 35 − 18 = 17, stay (leave if entrant value > 44)") },
        eff: { v: "pass", why: T("价格随用量走；被挤出的小团队回来，规模化支付更接近价值", "Price tracks usage; priced-out small teams return, scale-ups pay closer to value") },
        budget: { v: "pass", why: T("无外部补贴；保价第一年少赚约 38.4 万，需内部预算", "No external subsidy; grandfathering forgoes about $0.384M in year one") },
        robust: { v: "partial", why: T("对手跟进已入矩阵；席位共享失效；销售虚报被清算回扣；负载外泄需监测", "Rival copying is in the matrix; seat sharing moot; forecast inflation clawed back; workload leakage to monitor") },
      },
      useNew: false, M2: null,
    };
    s.test = { unit: "market", type: "cont", p0: 5, mean: 98, sd: 6, mde: 4, alpha: 0.05, power: 0.8, traffic: 80, maturation: 180, metric: T("净收入留存 NRR（6 个月代理）", "Net revenue retention (six-month proxy)"), interference: T("销售、口碑与对手回应都在市场层面发生；按用户随机会互相污染", "Sales, word of mouth and rival responses happen at the market level; user-level arms would contaminate each other"), stop: T("两个季度末看一次；第一季度末处理组流失高于对照 3 个百分点以上则为伤害停止；不因“快显著了”延长或提前", "One look at the end of quarter two; stop for harm if treatment churn exceeds control by more than 3 points at quarter one; no extending or cutting short because it looks nearly significant") };
    s.ledger = [
      { text: T("企业风险溢价 ≥ 9.1%（决定激励相容；翻转则 −28 万/年）", "Enterprise risk premium ≥ 9.1% (drives IC; if wrong, −$0.28M/yr)"), sens: 5, how: T("采购部门离散选择实验；5 家企业试点", "Discrete-choice survey with procurement; pilot five enterprises") },
      { text: T("小团队流失率在 18 元下降到 ≤ 15%（决定案子正负）", "Small-team churn falls to ≤ 15% at $18 (sign of the case)"), sens: 5, how: T("实验的 NRR 本身", "The experiment's NRR") },
      { text: T("规模化客户用量年增 ≥ 15%", "Scale-up usage grows ≥ 15%/yr"), sens: 3, how: T("过去 8 个季度遥测趋势", "Eight quarters of telemetry") },
      { text: T("在位者两个季度内跟进", "Incumbent copies within two quarters"), sens: 2, how: T("盯对方定价页", "Watch their pricing page") },
      { text: T("进入者对规模化客户的产品价值 < 44", "Entrant's product value to scale-ups < 44"), sens: 3, how: T("赢单 / 丢单访谈", "Win/loss interviews") },
    ];
    return s;
  };

  let S = blank();
  try { const raw = localStorage.getItem(KEY); if (raw) { const d = JSON.parse(raw); if (d && d.game && d.ledger) S = Object.assign(blank(), d); } } catch (e) { /* 无存储也能用 */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 忽略 */ } };

  // ───────── 求解器：n×n 双矩阵 ─────────
  function solve(M, n, timing) {
    const A = (r, c) => M[r][c][0], B = (r, c) => M[r][c][1];
    const brA = Array.from({ length: n }, () => Array(n).fill(false)), brB = Array.from({ length: n }, () => Array(n).fill(false));
    for (let c = 0; c < n; c++) { let mx = -Infinity; for (let r = 0; r < n; r++) mx = Math.max(mx, A(r, c)); for (let r = 0; r < n; r++) if (A(r, c) === mx) brA[r][c] = true; }
    for (let r = 0; r < n; r++) { let mx = -Infinity; for (let c = 0; c < n; c++) mx = Math.max(mx, B(r, c)); for (let c = 0; c < n; c++) if (B(r, c) === mx) brB[r][c] = true; }
    const ne = [];
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (brA[r][c] && brB[r][c]) ne.push([r, c]);
    const strictDom = (get, k) => { // 玩家的第 k 个策略是否严格占优
      for (let j = 0; j < n; j++) { if (j === k) continue; for (let o = 0; o < n; o++) if (!(get(k, o) > get(j, o))) return false; }
      return true;
    };
    let domA = -1, domB = -1;
    for (let k = 0; k < n; k++) { if (strictDom((k2, o) => A(k2, o), k)) domA = k; if (strictDom((k2, o) => B(o, k2), k)) domB = k; }
    let spe = null;
    if (timing === "seq") {
      const resp = []; let best = -Infinity, bestR = 0;
      for (let r = 0; r < n; r++) { let mx = -Infinity, bc = 0; for (let c = 0; c < n; c++) if (B(r, c) > mx) { mx = B(r, c); bc = c; } resp.push(bc); if (A(r, bc) > best) { best = A(r, bc); bestR = r; } }
      spe = { resp, r: bestR, c: resp[bestR] };
    }
    let zeroSum = true, allZero = true; const s0 = A(0, 0) + B(0, 0);
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { if (Math.abs(A(r, c) + B(r, c) - s0) > 1e-9) zeroSum = false; if (A(r, c) !== 0 || B(r, c) !== 0) allZero = false; }
    if (allZero) zeroSum = false;
    const pareto = (r, c) => { for (let r2 = 0; r2 < n; r2++) for (let c2 = 0; c2 < n; c2++) { if (r2 === r && c2 === c) continue; if (A(r2, c2) >= A(r, c) && B(r2, c2) >= B(r, c) && (A(r2, c2) > A(r, c) || B(r2, c2) > B(r, c))) return [r2, c2]; } return null; };
    return { brA, brB, ne, domA, domB, spe, zeroSum, pareto };
  }
  const g = () => S.game;
  const actsA = () => g().actsA.slice(0, g().n).map((a, i) => a || T("行动 A" + (i + 1), "Action A" + (i + 1)));
  const actsB = () => g().actsB.slice(0, g().n).map((a, i) => a || T("行动 B" + (i + 1), "Action B" + (i + 1)));
  const nameA = () => g().A || "A", nameB = () => g().B || "B";
  const cellName = (r, c) => "(" + actsA()[r] + ", " + actsB()[c] + ")";
  const curSolve = () => solve(g().M, g().n, g().timing);
  const eqLabel = (s) => {
    if (g().M.slice(0, g().n).every((row) => row.slice(0, g().n).every((c) => c[0] === 0 && c[1] === 0)) && !g().actsA[0]) return "–";
    if (s.spe) return cellName(s.spe.r, s.spe.c) + T("（逆向归纳）", " (backward induction)");
    if (!s.ne.length) return T("无纯策略均衡", "no pure equilibrium");
    return s.ne.map(([r, c]) => cellName(r, c)).join(T("；", "; "));
  };
  const deltaStar = () => { const { G, L } = g(); return G > 0 && L > 0 ? G / (G + L) : G <= 0 ? 0 : Infinity; };

  // ───────── 功效计算 ─────────
  function power() {
    const t = S.test, za = zA[t.alpha] || 1.96, zb = zB[t.power] || 0.84, k = 2 * (za + zb) * (za + zb);
    let n, formula;
    if (t.type === "prop") { const p = t.p0 / 100, d = t.mde / 100; n = d > 0 ? k * p * (1 - p) / (d * d) : Infinity; formula = "n = 2 × (" + za + " + " + zb + ")² × p(1 − p) / MDE² = " + fmt(k) + " × " + fmt(p * (1 - p)) + " / " + fmt(d * d); }
    else { n = t.mde > 0 ? k * t.sd * t.sd / (t.mde * t.mde) : Infinity; formula = "n = 2 × (" + za + " + " + zb + ")² × σ² / MDE² = " + fmt(k) + " × " + fmt(t.sd * t.sd) + " / " + fmt(t.mde * t.mde); }
    const nCeil = isFinite(n) ? Math.ceil(n) : Infinity;
    const enroll = isFinite(nCeil) && t.traffic > 0 ? Math.ceil(2 * nCeil / t.traffic) : Infinity;
    const horizon = Math.max(enroll, t.maturation || 0);
    return { n: nCeil, raw: n, formula, enroll, horizon };
  }

  // ───────── 完成度与评分 ─────────
  const behOn = () => BEH.filter(([k]) => S.beh[k].on);
  const chkVals = () => CHK.map(([k]) => S.mech.chk[k]);
  const ledgerSorted = () => {
    const rows = S.ledger.filter((r) => r.text.trim()).map((r) => ({ ...r }));
    if (g().repeated && isFinite(deltaStar())) rows.unshift({ auto: true, sens: 5, text: T("与对手方的关系是重复的：δ ≈ " + fmt(g().delta) + " ≥ 门槛 " + fmt(deltaStar()) + "（承诺 / 保价杠杆的前提）", "The relationship is repeated: δ ≈ " + fmt(g().delta) + " ≥ threshold " + fmt(deltaStar()) + " (the premise of the commitment / grandfathering lever)"), how: T("续约率、复购率、关系年限数据", "Renewal, repeat-purchase and tenure data") });
    return rows.sort((a, b) => b.sens - a.sens);
  };
  function completeness() {
    const p = power();
    return [
      !!(g().A && g().B && g().actsA.slice(0, g().n).every((a) => a) && g().actsB.slice(0, g().n).every((a) => a) && g().context.trim()),
      !!(S.eq.concept && S.eq.note.trim().length >= 20),
      behOn().filter(([k]) => S.beh[k].note.trim()).length >= 2,
      S.mech.levers.length > 0 && chkVals().every((c) => c.v && c.why.trim()),
      isFinite(p.n) && !!S.test.metric.trim() && !!S.test.stop.trim(),
      S.ledger.filter((r) => r.text.trim()).length >= 5,
    ];
  }
  function rubric() {
    const c = completeness(), p = power();
    const roles = g().players.filter((x) => x.name.trim()).map((x) => x.role);
    const s = curSolve();
    const lv = (ex, ad) => (ex ? 2 : ad ? 1 : 0);
    const sens = S.ledger.filter((r) => r.text.trim()).map((r) => r.sens);
    return [
      lv(c[0] && (roles.includes("complementor") || roles.includes("regulator")) && g().context.trim().length >= 80, c[0]),
      lv(c[1] && S.eq.note.trim().length >= 80 && (s.ne.length <= 1 || /多重|multiple|两个|two|several|多个/i.test(S.eq.note)), !!S.eq.concept),
      lv(behOn().filter(([k]) => S.beh[k].note.trim()).length >= 2, behOn().length >= 1),
      lv(c[3] && chkVals().every((x) => x.why.trim().length >= 10) && S.mech.chk.ir.v !== "fail", chkVals().every((x) => x.v)),
      lv(c[4] && S.test.interference.trim().length >= 20 && S.test.stop.trim().length >= 20, isFinite(p.n)),
      lv(c[5] && new Set(sens).size >= 2 && ledgerSorted().slice(0, 2).every((r) => r.how && r.how.trim()), S.ledger.filter((r) => r.text.trim()).length >= 3),
    ];
  }
  function instantFails() {
    const s = curSolve(), p = power(), out = [];
    if (s.zeroSum && g().actsA.slice(0, g().n).some((a) => a)) out.push(T("收益矩阵是零和的（每格两人收益之和相同）——定价、谈判、平台规则几乎都有共同利益；确认这不是把非零和局势写成了零和。", "The payoff matrix is zero-sum (payoffs in every cell sum to the same constant) — pricing, negotiation and platform rules nearly always contain a shared interest; make sure you have not framed a non-zero-sum situation as zero-sum."));
    if (!S.mech.chk.ir.v || S.mech.chk.ir.v === "fail") out.push(T("机制没有通过参与检查——没人愿意进来的机制在纸上多漂亮都没用（阶段 5.5）。", "The mechanism has no passing participation check — a mechanism nobody will enter counts for nothing (Stage 5.5)."));
    if (!isFinite(p.n)) out.push(T("检验没有功效计算——没有 n 的实验不是实验，是仪式（阶段 16.4）。", "The test has no power calculation — an experiment without an n is a ritual, not an experiment (Stage 16.4)."));
    return out;
  }

  // ───────── 骨架 ─────────
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("📝 毕业设计工作台：六步写出一份可被证伪的策略备忘录", "📝 The capstone workbench: six steps to a falsifiable strategy memo")}</div>
      <div class="demo-block">
        <div class="demo-row" style="flex-wrap:wrap;gap:8px;align-items:center">
          <div class="demo-seg" id="cw-nav">${STEPS.map((s, i) => `<button data-step="${i}" class="${i === S.step ? "on" : ""}">${s}</button>`).join("")}</div>
          <div class="demo-btns" style="margin:0"><button class="demo-btn" id="cw-example">${T("载入样例（SaaS 用量定价）", "Load worked example (SaaS pricing)")}</button><button class="demo-btn" id="cw-reset">${T("清空草稿", "Clear draft")}</button></div>
        </div>
      </div>
      <div id="cw-panel"></div>
      <div class="stat-row" id="cw-stats"></div>
      <div class="demo-block">
        <div class="demo-btns"><button class="demo-btn active" id="cw-gen">${T("生成备忘录", "Generate memo")}</button><button class="demo-btn" id="cw-copy">${T("复制备忘录文本", "Copy memo text")}</button></div>
        <div id="cw-rubric"></div>
        <div id="cw-out"></div>
      </div>
      <p class="demo-tip">${T(
        "先点“载入样例”，生成一次备忘录，读一遍。然后只改<strong>一件事</strong>：回到 ① 把“与对手方是重复关系”关掉——把客户博弈从重复变成一次性——再生成：机制部分的<strong>老客户保价杠杆消失</strong>，账本的<strong>第一条假设换了</strong>。一个开关改变了一整个杠杆和最敏感的假设——这就是整门课在一次编辑里的样子：先写出博弈，结论才有来处。",
        "Click “Load worked example,” generate the memo once and read it. Then change <strong>one thing</strong>: go back to ① and switch off “the relationship is repeated” — turning the customer game from repeated to one-shot — and regenerate. The mechanism section <strong>loses its grandfathering lever</strong> and the ledger's <strong>top assumption changes</strong>. One toggle moves an entire lever and the most sensitive assumption — the whole course in one edit: write the game first, and the conclusion has somewhere to come from."
      )}</p>
    </div>`;
  const q = (sel) => root.querySelector(sel);
  const panel = q("#cw-panel");

  // ───────── 小部件 ─────────
  const seg = (id, opts, val) => `<div class="demo-seg" id="${id}">${opts.map(([v, l]) => `<button data-v="${esc(v)}" class="${String(v) === String(val) ? "on" : ""}">${l}</button>`).join("")}</div>`;
  const segBind = (id, fn, rerender = true) => { const el = panel.querySelector("#" + id); if (!el) return; el.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { fn(b.dataset.v); if (rerender) render(); else { el.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); refresh(); } })); };
  const bindText = (sel, fn) => panel.querySelectorAll(sel).forEach((el) => el.addEventListener("input", () => { fn(el); refresh(); }));
  const matrixHtml = (M, n, s, tag) => {
    const cell = (r, c) => { const isNE = s.ne.some(([a, b]) => a === r && b === c); const isSpe = s.spe && s.spe.r === r && s.spe.c === c; return `<td class="${isNE || isSpe ? "hl" : ""} ${s.brA[r][c] ? "br" : ""} ${s.brB[r][c] ? "br2" : ""}"><input class="pm-in" data-tag="${tag}" data-r="${r}" data-c="${c}" data-p="0" value="${fmt(M[r][c][0])}" aria-label="A" />, <input class="pm-in" data-tag="${tag}" data-r="${r}" data-c="${c}" data-p="1" value="${fmt(M[r][c][1])}" aria-label="B" /></td>`; };
    return `<table class="pm"><tr><th></th>${actsB().map((b) => `<th><span class="p2">${esc(nameB())}</span>: ${esc(b)}</th>`).join("")}</tr>${actsA().map((a, r) => `<tr><th><span class="p1">${esc(nameA())}</span>: ${esc(a)}</th>${Array.from({ length: n }, (_, c) => cell(r, c)).join("")}</tr>`).join("")}</table>
      <div class="pm-legend"><span><i style="background:var(--blue)"></i>${esc(nameA())} ${T("的最优反应", "best response")}</span><span><i style="background:var(--red)"></i>${esc(nameB())} ${T("的最优反应", "best response")}</span><span><i style="background:var(--orange);border-radius:2px"></i>${T("均衡格", "Equilibrium cell")}</span></div>`;
  };
  const bindMatrix = (M, tag, after) => panel.querySelectorAll(`input.pm-in[data-tag="${tag}"]`).forEach((inp) => inp.addEventListener("change", () => { const v = parseFloat(inp.value); if (!isFinite(v)) { inp.value = fmt(M[+inp.dataset.r][+inp.dataset.c][+inp.dataset.p]); return; } M[+inp.dataset.r][+inp.dataset.c][+inp.dataset.p] = v; after(); }));
  const solveText = (s, M) => {
    const A = (r, c) => M[r][c][0], B = (r, c) => M[r][c][1];
    const lines = [];
    const dom = (who, d, acts) => d < 0 ? `${who}${T("：没有严格占优策略——最优选择取决于对方。", ": no strictly dominant strategy — the best choice depends on the other side.")}` : `${who}${T("：", ": ")}<b>${esc(acts[d])}</b>${T(" 是严格占优策略。", " is strictly dominant.")}`;
    lines.push(`<div>${dom(esc(nameA()), s.domA, actsA())}</div><div>${dom(esc(nameB()), s.domB, actsB())}</div>`);
    if (!s.ne.length) lines.push(`<div class="warn">${T("没有纯策略纳什均衡——每个格子里都有人想单方面改变；考虑混合策略（阶段 1.4）。", "No pure-strategy Nash equilibrium — in every cell someone wants to deviate; consider mixed strategies (Stage 1.4).")}</div>`);
    else lines.push(`<div class="ok">${T("纯策略纳什均衡", "Pure Nash equilibrium")}${s.ne.length > 1 ? T("（" + s.ne.length + " 个——多重均衡，备忘录里要说明选哪个、为什么）", " (" + s.ne.length + " — multiple equilibria; the memo must say which one and why)") : ""}${T("：", ": ")}${s.ne.map(([r, c]) => "<b>" + esc(cellName(r, c)) + "</b> = (" + fmt(A(r, c)) + ", " + fmt(B(r, c)) + ")").join(T("；", "; "))}</div>`);
    if (s.spe) lines.push(`<div class="ok">${T("序贯（", "Sequential (")}${esc(nameA())}${T(" 先动）逆向归纳：", " moves first), backward induction: ")}${actsA().map((a, r) => esc(a) + " → " + esc(nameB()) + " " + T("回应", "replies") + " <b>" + esc(actsB()[s.spe.resp[r]]) + "</b> (" + fmt(A(r, s.spe.resp[r])) + ")").join(T("；", "; "))}${T("。所以 ", ". So ")}${esc(nameA())}${T(" 选 ", " chooses ")}<b>${esc(actsA()[s.spe.r])}</b>${T("，子博弈完美均衡结果 ", "; subgame perfect outcome ")}<b>${esc(cellName(s.spe.r, s.spe.c))}</b> = (${fmt(A(s.spe.r, s.spe.c))}, ${fmt(B(s.spe.r, s.spe.c))}).</div>`);
    for (const [r, c] of (s.spe ? [[s.spe.r, s.spe.c]] : s.ne)) { const d = s.pareto(r, c); if (d) lines.push(`<div class="bad">${T("均衡 ", "The equilibrium ")}${esc(cellName(r, c))}${T(" 不是帕累托最优：", " is not Pareto efficient: ")}${esc(cellName(d[0], d[1]))}${T(" 对两人都不更差——这是机制要改写的地方。", " leaves nobody worse off — this is what the mechanism should rewrite.")}</div>`); }
    if (s.zeroSum) lines.push(`<div class="warn">${T("注意：矩阵是零和的。确认局势真的没有共同利益。", "Note: the matrix is zero-sum. Confirm the situation really has no shared interest.")}</div>`);
    if (g().repeated) { const ds = deltaStar(); lines.push(`<div class="${g().delta >= ds ? "ok" : "bad"}">${T("重复关系：撕毁默契一次多得 G = ", "Repeated relationship: breaking trust gains G = ")}${fmt(g().G)}${T("，之后每期少得 L = ", " once and loses L = ")}${fmt(g().L)}${T("；维持合作需要 δ ≥ G/(G+L) = ", " per period; sustaining cooperation needs δ ≥ G/(G+L) = ")}<b>${fmt(ds)}</b>${T("；你的 δ = ", "; your δ = ")}${fmt(g().delta)}${g().delta >= ds ? T(" —— 承诺 / 保价类杠杆可信。", " — commitment / grandfathering levers are credible.") : T(" —— 门槛没过，信任杠杆不可信。", " — below the threshold; trust-based levers are not credible.")}</div>`); }
    else lines.push(`<div>${T("一次性关系：没有未来的影子，机制不能依赖信任或报复，必须在单次博弈里靠规则本身成立。", "One-shot relationship: no shadow of the future; the mechanism cannot rely on trust or retaliation and must work through the rules of a single play.")}</div>`);
    return lines.join("");
  };

  // ───────── 六步面板 ─────────
  function renderGame() {
    const G = g(), s = curSolve();
    panel.innerHTML = `
      <div class="demo-block"><label class="demo-label">${T("局势一句话（问题、类型、关键数字）", "The situation in a few sentences (question, types, key numbers)")}</label><textarea id="cw-ctx" ${TA}>${esc(G.context)}</textarea></div>
      <div class="demo-grid">
        <div class="demo-block"><label class="demo-label">${T("玩家与角色（别忘了互补者与监管者）", "Players and roles (don't forget complementors and the regulator)")}</label>
          ${G.players.map((p, i) => `<div class="demo-row" style="gap:6px;margin-bottom:6px"><input type="text" data-pl="${i}" ${INP} value="${esc(p.name)}" placeholder="${T("玩家 " + (i + 1), "Player " + (i + 1))}" /><select data-role="${i}" ${SEL}>${ROLES.map(([v, l]) => `<option value="${v}" ${p.role === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>`).join("")}
        </div>
        <div class="demo-block"><label class="demo-label">${T("两个焦点玩家与它们的行动", "Two focal players and their actions")}</label>
          <div class="demo-row" style="gap:6px;margin-bottom:6px"><span class="p1" style="width:70px;flex:none;color:var(--orange-ink);font-weight:600">A</span><input type="text" id="cw-A" ${INP} value="${esc(G.A)}" placeholder="${T("行玩家（先动者）", "Row player (first mover)")}" /></div>
          <div class="demo-row" style="gap:6px;margin-bottom:6px"><span style="width:70px;flex:none;color:var(--blue);font-weight:600">B</span><input type="text" id="cw-B" ${INP} value="${esc(G.B)}" placeholder="${T("列玩家", "Column player")}" /></div>
          <div class="demo-row" style="gap:8px;margin-bottom:6px"><span>${T("矩阵大小", "Matrix size")}</span>${seg("cw-size", [[2, "2×2"], [3, "3×3"]], G.n)}</div>
          ${Array.from({ length: G.n }, (_, i) => `<div class="demo-row" style="gap:6px;margin-bottom:6px"><input type="text" data-acta="${i}" ${INP} value="${esc(G.actsA[i])}" placeholder="A ${T("行动", "action")} ${i + 1}" /><input type="text" data-actb="${i}" ${INP} value="${esc(G.actsB[i])}" placeholder="B ${T("行动", "action")} ${i + 1}" /></div>`).join("")}
        </div>
      </div>
      <div class="demo-block">
        <div class="demo-row" style="flex-wrap:wrap;gap:10px;align-items:center">
          <span>${T("时序", "Timing")}</span>${seg("cw-timing", [["sim", T("同时行动", "Simultaneous")], ["seq", T("A 先动，B 回应", "A moves first, B responds")]], G.timing)}
          <label class="demo-switch" style="margin:0"><input type="checkbox" id="cw-priv" ${G.privateInfo ? "checked" : ""} /> ${T("有私人信息（类型）", "Private information (types)")}</label>
          <label class="demo-switch" style="margin:0"><input type="checkbox" id="cw-rep" ${G.repeated ? "checked" : ""} /> ${T("与对手方是重复关系", "The relationship is repeated")}</label>
        </div>
        ${G.repeated ? `<div class="demo-row" style="flex-wrap:wrap;gap:10px;margin-top:8px"><span>${T("撕毁默契一次多得 G", "One-time gain from breaking trust G")}</span><input type="number" step="any" id="cw-G" ${INPS} value="${G.G}" /><span>${T("之后每期少得 L", "Loss per period after L")}</span><input type="number" step="any" id="cw-L" ${INPS} value="${G.L}" /><span>δ = <b id="cw-dv">${fmt(G.delta)}</b></span><input class="demo-slider" style="max-width:160px" type="range" min="0" max="0.99" step="0.01" id="cw-delta" value="${G.delta}" /></div>` : ""}
      </div>
      <div class="demo-grid">
        <div class="demo-block"><label class="demo-label">${T("收益矩阵（前一个数是 A 的，后一个是 B 的；序数即可，直接改）", "Payoff matrix (first number A's, second B's; ordinal is fine; edit freely)")}</label><div id="cw-mx">${matrixHtml(G.M, G.n, s, "m")}</div></div>
        <div class="demo-block"><label class="demo-label">${T("实时求解", "Live solution")}</label><div class="demo-log" id="cw-live">${solveText(s, G.M)}</div></div>
      </div>`;
    bindText("#cw-ctx", (el) => { G.context = el.value; });
    bindText("[data-pl]", (el) => { G.players[+el.dataset.pl].name = el.value; });
    panel.querySelectorAll("[data-role]").forEach((el) => el.addEventListener("change", () => { G.players[+el.dataset.role].role = el.value; refresh(); }));
    const relabel = () => { q("#cw-mx").innerHTML = matrixHtml(G.M, G.n, curSolve(), "m"); q("#cw-live").innerHTML = solveText(curSolve(), G.M); bindMatrix(G.M, "m", relabel); refresh(); };
    bindText("#cw-A", (el) => { G.A = el.value; }); bindText("#cw-B", (el) => { G.B = el.value; });
    bindText("[data-acta]", (el) => { G.actsA[+el.dataset.acta] = el.value; });
    bindText("[data-actb]", (el) => { G.actsB[+el.dataset.actb] = el.value; });
    ["#cw-A", "#cw-B", "[data-acta]", "[data-actb]"].forEach((sel) => panel.querySelectorAll(sel).forEach((el) => el.addEventListener("change", relabel)));
    segBind("cw-size", (v) => { G.n = +v; });
    segBind("cw-timing", (v) => { G.timing = v; });
    panel.querySelector("#cw-priv").addEventListener("change", (e) => { G.privateInfo = e.target.checked; refresh(); });
    panel.querySelector("#cw-rep").addEventListener("change", (e) => { G.repeated = e.target.checked; render(); });
    const numBind = (id, k) => { const el = panel.querySelector(id); if (el) el.addEventListener("input", () => { const v = parseFloat(el.value); if (isFinite(v)) G[k] = v; if (k === "delta") q("#cw-dv").textContent = fmt(G.delta); q("#cw-live").innerHTML = solveText(curSolve(), G.M); refresh(); }); };
    numBind("#cw-G", "G"); numBind("#cw-L", "L"); numBind("#cw-delta", "delta");
    bindMatrix(G.M, "m", relabel);
  }

  function renderEq() {
    const s = curSolve();
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block"><label class="demo-label">${T("现行规则下的自动求解（来自 ① 的矩阵）", "Automatic solution under current rules (from the matrix in ①)")}</label><div class="demo-log">${solveText(s, g().M)}</div></div>
        <div class="demo-block"><label class="demo-label">${T("说出概念，写下解释（现行规则下会发生什么、为什么、有没有多重均衡）", "Name the concept and interpret (what happens under current rules, why, whether equilibria are multiple)")}</label>
          <select id="cw-concept" ${SEL}>${CONCEPTS.map(([v, l]) => `<option value="${v}" ${S.eq.concept === v ? "selected" : ""}>${l}</option>`).join("")}</select>
          <textarea id="cw-eqnote" ${TA} style="margin-top:8px;min-height:120px;width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid var(--line);border-radius:6px;background:var(--surface-2);color:var(--ink);font:inherit;font-size:13.5px;line-height:1.5;resize:vertical" placeholder="${T("例：跟进是在位者的占优策略，所以……", "e.g. Copying is dominant for the incumbent, so …")}">${esc(S.eq.note)}</textarea>
          <div class="demo-meta">${T("提示：均衡不是“对大家最好的结果”，而是“没人想单方面改变的结果”。若均衡不是帕累托最优，那正是 ④ 要改写的地方。", "Reminder: an equilibrium is not the best outcome for everyone; it is the outcome nobody wants to leave alone. If it is not Pareto efficient, that is exactly what ④ should rewrite.")}</div>
        </div>
      </div>`;
    panel.querySelector("#cw-concept").addEventListener("change", (e) => { S.eq.concept = e.target.value; refresh(); });
    bindText("#cw-eqnote", (el) => { S.eq.note = el.value; });
  }

  function renderBeh() {
    panel.innerHTML = `<div class="demo-block"><label class="demo-label">${T("真人会在哪里偏离 ② 的均衡？勾选、给方向、写一句来源与含义（至少两条）", "Where will real people deviate from the equilibrium in ②? Tick, give a direction, write one line with a source and implication (at least two)")}</label>
      ${BEH.map(([k, l, st]) => { const b = S.beh[k]; return `<div style="border-top:1px solid var(--line);padding:8px 0"><div class="demo-row" style="flex-wrap:wrap;gap:10px;align-items:center"><label class="demo-switch" style="margin:0;min-width:220px"><input type="checkbox" data-beh="${k}" ${b.on ? "checked" : ""} /> ${l} <span class="demo-meta" style="margin:0">(${T("阶段", "Stage")} ${st})</span></label>${b.on ? seg("cw-dir-" + k, [["raises", T("推高预测结果", "Raises the predicted outcome")], ["lowers", T("压低预测结果", "Lowers the predicted outcome")]], b.dir) : ""}</div>${b.on ? `<input type="text" data-behnote="${k}" ${INP} style="margin-top:6px;width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid var(--line);border-radius:6px;background:var(--surface-2);color:var(--ink);font:inherit;font-size:13.5px" value="${esc(b.note)}" placeholder="${T("来源 + 它对机制意味着什么", "Source + what it implies for the mechanism")}" />` : ""}</div>`; }).join("")}
    </div>`;
    panel.querySelectorAll("[data-beh]").forEach((el) => el.addEventListener("change", () => { S.beh[el.dataset.beh].on = el.checked; render(); }));
    BEH.forEach(([k]) => segBind("cw-dir-" + k, (v) => { S.beh[k].dir = v; }, false));
    bindText("[data-behnote]", (el) => { S.beh[el.dataset.behnote].note = el.value; });
  }

  function renderMech() {
    const m = S.mech;
    if (m.useNew && !m.M2) m.M2 = g().M.map((row) => row.map((c) => [...c]));
    const s2 = m.useNew ? solve(m.M2, g().n, g().timing) : null;
    panel.innerHTML = `
      <div class="demo-block"><label class="demo-label">${T("杠杆（可多选）——你改的是哪一类规则？", "Levers (choose any) — which kind of rule are you changing?")}</label>
        <div class="demo-btns" id="cw-levers">${LEVERS.map(([v, l]) => `<button class="demo-btn ${m.levers.includes(v) ? "active" : ""}" data-lever="${v}">${l}</button>`).join("")}</div>
        <textarea id="cw-mdesc" ${TA} style="margin-top:8px;min-height:72px;width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid var(--line);border-radius:6px;background:var(--surface-2);color:var(--ink);font:inherit;font-size:13.5px;line-height:1.5;resize:vertical" placeholder="${T("规则本身：菜单、价格、承诺、提成公式……", "The rule itself: menu, prices, commitment, commission formula …")}">${esc(m.desc)}</textarea>
        ${!g().repeated && m.levers.includes("repetition") ? `<div class="demo-log" style="margin-top:8px"><div class="bad">${T("① 里关系是一次性的，“重复”杠杆没有基础——要么改 ①，要么换杠杆。", "In ① the relationship is one-shot, so the “repetition” lever has no footing — change ① or change the lever.")}</div></div>` : ""}
      </div>
      <div class="demo-block"><label class="demo-label">${T("五项检查单（阶段 16.3）——每项一个判断 + 一行算式或数字", "The five-item checklist (Stage 16.3) — one verdict + one line of arithmetic per item")}</label>
        ${CHK.map(([k, l]) => `<div class="demo-row" style="flex-wrap:wrap;gap:8px;align-items:center;border-top:1px solid var(--line);padding:8px 0"><span style="min-width:110px;font-weight:600">${l}</span>${seg("cw-chk-" + k, [["pass", T("通过", "Pass")], ["partial", T("部分", "Partial")], ["fail", T("不通过", "Fail")]], m.chk[k].v)}<input type="text" data-why="${k}" ${INP} style="flex:1;min-width:200px;padding:6px 8px;border:1px solid var(--line);border-radius:6px;background:var(--surface-2);color:var(--ink);font:inherit;font-size:13.5px" value="${esc(m.chk[k].why)}" placeholder="${T("一行理由 / 计算", "One line of justification / arithmetic")}" /></div>`).join("")}
      </div>
      <div class="demo-block">
        <div class="demo-btns"><button class="demo-btn ${m.useNew ? "active" : ""}" id="cw-recompute">${m.useNew ? T("隐藏新规则矩阵", "Hide the new-rule matrix") : T("在新规则下重算均衡", "Recompute the equilibrium under the new rule")}</button>${m.useNew ? `<button class="demo-btn" id="cw-copym">${T("从 ① 重新复制矩阵", "Re-copy the matrix from ①")}</button>` : ""}</div>
        ${m.useNew ? `<div class="demo-grid" style="margin-top:8px"><div><label class="demo-label">${T("改矩阵以反映杠杆（罚款、奖金、承诺后删掉的选项……）", "Edit the matrix to reflect the lever (fines, bonuses, options removed by commitment …)")}</label><div id="cw-mx2">${matrixHtml(m.M2, g().n, s2, "m2")}</div></div><div><label class="demo-label">${T("新规则下的均衡 vs 旧规则", "Equilibrium under the new rule vs the old")}</label><div class="demo-log" id="cw-live2">${T("旧：", "Old: ")}<b>${esc(eqLabel(curSolve()))}</b><br/>${T("新：", "New: ")}<b>${esc(eqLabel(s2))}</b>${solveText(s2, m.M2)}</div></div></div>` : ""}
      </div>`;
    panel.querySelectorAll("[data-lever]").forEach((b) => b.addEventListener("click", () => { const v = b.dataset.lever; m.levers = m.levers.includes(v) ? m.levers.filter((x) => x !== v) : [...m.levers, v]; render(); }));
    bindText("#cw-mdesc", (el) => { m.desc = el.value; });
    CHK.forEach(([k]) => segBind("cw-chk-" + k, (v) => { m.chk[k].v = v; }, false));
    bindText("[data-why]", (el) => { m.chk[el.dataset.why].why = el.value; });
    panel.querySelector("#cw-recompute").addEventListener("click", () => { m.useNew = !m.useNew; render(); });
    const cp = panel.querySelector("#cw-copym"); if (cp) cp.addEventListener("click", () => { m.M2 = g().M.map((row) => row.map((c) => [...c])); render(); });
    if (m.useNew) { const re = () => { const s = solve(m.M2, g().n, g().timing); q("#cw-mx2").innerHTML = matrixHtml(m.M2, g().n, s, "m2"); q("#cw-live2").innerHTML = `${T("旧：", "Old: ")}<b>${esc(eqLabel(curSolve()))}</b><br/>${T("新：", "New: ")}<b>${esc(eqLabel(s))}</b>${solveText(s, m.M2)}`; bindMatrix(m.M2, "m2", re); refresh(); }; bindMatrix(m.M2, "m2", re); }
  }

  function renderTest() {
    const t = S.test, p = power();
    const unitNote = { user: T("按用户随机最省样本，但若用户之间有溢出（口碑、供给共享、销售区域），处理组会污染对照组——阶段 16.4 的干扰问题。", "User-level randomization is the cheapest in samples, but spillovers (word of mouth, shared supply, sales territories) let treatment contaminate control — the interference problem of Stage 16.4."), market: T("按市场（聚类）随机避开溢出，但随机化单位变少：这里的 n 是市场数，不是用户数。可用市场少于 2n 就是功效不足。", "Market-level (cluster) randomization avoids spillovers but shrinks the number of units: here n counts markets, not users. Fewer than 2n markets available means underpowered."), switch: T("时间切换（switchback）把同一市场在时段间轮换处理，适合供需共享的双边市场；n 是时段数，且要留出冲刷期。", "Time switchbacks alternate treatment within the same market across periods, suited to two-sided markets with shared supply; n counts periods and needs washout gaps.") }[t.unit];
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <div class="demo-row" style="flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px"><span>${T("随机化单位", "Unit of randomization")}</span>${seg("cw-unit", [["user", T("用户", "User")], ["market", T("市场", "Market")], ["switch", T("时间切换", "Switchback")]], t.unit)}</div>
          <div class="demo-meta" style="margin-bottom:8px">${unitNote}</div>
          <input type="text" id="cw-interf" ${INP} value="${esc(t.interference)}" placeholder="${T("为什么选这个单位（对着干扰问题论证）", "Why this unit (argue against interference)")}" />
          <div class="demo-row" style="flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0 6px"><span>${T("主指标类型", "Metric type")}</span>${seg("cw-type", [["prop", T("比例（转化 / 留存率）", "Proportion (conversion / retention)")], ["cont", T("连续（NRR、金额）", "Continuous (NRR, revenue)")]], t.type)}</div>
          ${t.type === "prop" ? `<div class="demo-row" style="gap:8px;flex-wrap:wrap"><span>${T("基线率 %", "Baseline %")}</span><input type="number" step="any" id="cw-p0" ${INPS} value="${t.p0}" /><span>${T("MDE（百分点）", "MDE (pp)")}</span><input type="number" step="any" id="cw-mde" ${INPS} value="${t.mde}" /></div>` : `<div class="demo-row" style="gap:8px;flex-wrap:wrap"><span>${T("基线均值", "Baseline mean")}</span><input type="number" step="any" id="cw-mean" ${INPS} value="${t.mean}" /><span>σ</span><input type="number" step="any" id="cw-sd" ${INPS} value="${t.sd}" /><span>MDE</span><input type="number" step="any" id="cw-mde" ${INPS} value="${t.mde}" /></div>`}
          <div class="demo-row" style="flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px"><span>α</span>${seg("cw-alpha", [[0.1, "0.10"], [0.05, "0.05"], [0.01, "0.01"]], t.alpha)}<span>${T("功效", "Power")}</span>${seg("cw-power", [[0.8, "80%"], [0.9, "90%"]], t.power)}</div>
          <div class="demo-row" style="gap:8px;flex-wrap:wrap;margin-top:8px"><span>${T("每天可入组单位数", "Units enrolled per day")}</span><input type="number" step="any" id="cw-traffic" ${INPS} value="${t.traffic}" /><span>${T("结果成熟需天数", "Days for the outcome to mature")}</span><input type="number" step="any" id="cw-mat" ${INPS} value="${t.maturation}" /></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("功效计算（双侧）", "Power calculation (two-sided)")}</label>
          <div class="demo-log" id="cw-pw"></div>
          <input type="text" id="cw-metric" ${INP} style="margin-top:8px;width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid var(--line);border-radius:6px;background:var(--surface-2);color:var(--ink);font:inherit;font-size:13.5px" value="${esc(t.metric)}" placeholder="${T("主指标（只能有一个）", "Primary metric (exactly one)")}" />
          <textarea id="cw-stop" ${TA} style="margin-top:8px;width:100%;box-sizing:border-box;min-height:64px;padding:6px 8px;border:1px solid var(--line);border-radius:6px;background:var(--surface-2);color:var(--ink);font:inherit;font-size:13.5px;line-height:1.5;resize:vertical" placeholder="${T("停止规则，事先写死：看几次、什么时候为伤害停止、不因“快显著了”延长", "Stopping rule, fixed in advance: how many looks, when to stop for harm, no extending because it looks nearly significant")}">${esc(t.stop)}</textarea>
        </div>
      </div>`;
    const paintPw = () => { const p = power(); q("#cw-pw").innerHTML = `<div>${esc(p.formula)}</div><div class="${isFinite(p.n) ? "ok" : "bad"}">${T("每组 n ≈ ", "n per arm ≈ ")}<b>${isFinite(p.n) ? p.n : "∞"}</b>${T("（共 ", " (")}${isFinite(p.n) ? 2 * p.n : "∞"}${T(" 个单位）", " units in total)")}</div><div>${T("入组需 ", "Enrollment ")}${isFinite(p.enroll) ? p.enroll : "∞"}${T(" 天，成熟 ", " days, maturation ")}${t.maturation}${T(" 天 → 时长约 ", " days → horizon about ")}<b>${isFinite(p.horizon) ? p.horizon : "∞"}</b>${T(" 天", " days")}</div>${t.type === "prop" ? `<div class="warn">${T("MDE 减半，n 变四倍。", "Halve the MDE and n quadruples.")}</div>` : ""}`; };
    paintPw();
    segBind("cw-unit", (v) => { t.unit = v; }); segBind("cw-type", (v) => { t.type = v; });
    segBind("cw-alpha", (v) => { t.alpha = +v; paintPw(); }, false); segBind("cw-power", (v) => { t.power = +v; paintPw(); }, false);
    const nb = (id, k) => { const el = panel.querySelector(id); if (el) el.addEventListener("input", () => { const v = parseFloat(el.value); if (isFinite(v)) t[k] = v; paintPw(); refresh(); }); };
    nb("#cw-p0", "p0"); nb("#cw-mean", "mean"); nb("#cw-sd", "sd"); nb("#cw-mde", "mde"); nb("#cw-traffic", "traffic"); nb("#cw-mat", "maturation");
    bindText("#cw-interf", (el) => { t.interference = el.value; }); bindText("#cw-metric", (el) => { t.metric = el.value; }); bindText("#cw-stop", (el) => { t.stop = el.value; });
  }

  function renderLedger() {
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block"><label class="demo-label">${T("五条假设：内容、敏感度（1–5：它错了结论动多大）、怎么验证", "Five assumptions: text, sensitivity (1–5: how far the conclusion moves if it is wrong), how to test it")}</label>
          ${S.ledger.map((r, i) => `<div style="border-top:1px solid var(--line);padding:8px 0"><input type="text" data-lt="${i}" ${INP} value="${esc(r.text)}" placeholder="${T("假设 " + (i + 1), "Assumption " + (i + 1))}" /><div class="demo-row" style="gap:8px;margin-top:6px;flex-wrap:wrap"><span>${T("敏感度", "Sensitivity")} <b data-lsv="${i}">${r.sens}</b></span><input class="demo-slider" style="max-width:140px" type="range" min="1" max="5" step="1" data-ls="${i}" value="${r.sens}" /><input type="text" data-lh="${i}" ${INP} style="flex:1;min-width:160px;padding:6px 8px;border:1px solid var(--line);border-radius:6px;background:var(--surface-2);color:var(--ink);font:inherit;font-size:13.5px" value="${esc(r.how)}" placeholder="${T("要什么数据 / 实验才能验证", "What data or experiment would settle it")}" /></div></div>`).join("")}
        </div>
        <div class="demo-block"><label class="demo-label">${T("按敏感度自动排序（前两条 = 一翻转你就改主意的假设）", "Auto-sorted by sensitivity (the top two = the assumptions that would flip your decision)")}</label><div id="cw-lsort"></div></div>
      </div>`;
    const paintSort = () => { const rows = ledgerSorted(); q("#cw-lsort").innerHTML = rows.length ? `<table class="pm"><tr><th>#</th><th>${T("假设", "Assumption")}</th><th>${T("敏感度", "Sens.")}</th><th>${T("验证", "Test")}</th></tr>${rows.map((r, i) => `<tr><th>${i + 1}</th><td style="text-align:left;white-space:normal" class="${i < 2 ? "hl" : ""}">${esc(r.text)}${r.auto ? ` <span class="pill">${T("自动", "auto")}</span>` : ""}</td><td>${"●".repeat(r.sens)}</td><td style="text-align:left;white-space:normal">${esc(r.how)}</td></tr>`).join("")}</table>` : `<div class="demo-meta">${T("还没有假设。", "No assumptions yet.")}</div>`; };
    paintSort();
    bindText("[data-lt]", (el) => { S.ledger[+el.dataset.lt].text = el.value; paintSort(); });
    bindText("[data-lh]", (el) => { S.ledger[+el.dataset.lh].how = el.value; paintSort(); });
    panel.querySelectorAll("[data-ls]").forEach((el) => el.addEventListener("input", () => { S.ledger[+el.dataset.ls].sens = +el.value; panel.querySelector(`[data-lsv="${el.dataset.ls}"]`).textContent = el.value; paintSort(); refresh(); }));
  }

  // ───────── 备忘录生成 ─────────
  function memoParts() {
    const G = g(), s = curSolve(), p = power(), rows = ledgerSorted(), ds = deltaStar();
    const A = (M, r, c) => M[r][c][0], B = (M, r, c) => M[r][c][1];
    const players = G.players.filter((x) => x.name.trim()).map((x) => x.name + T("（", " (") + ROLES.find(([v]) => v === x.role)[1] + T("）", ")")).join(T("、", "; "));
    const concept = (CONCEPTS.find(([v]) => v === S.eq.concept) || CONCEPTS[0])[1];
    const eqText = s.spe ? T("逆向归纳：", "Backward induction: ") + actsA().map((a, r) => a + " → " + actsB()[s.spe.resp[r]]).join(T("；", "; ")) + T("。结果 ", ". Outcome ") + cellName(s.spe.r, s.spe.c) + " = (" + fmt(A(G.M, s.spe.r, s.spe.c)) + ", " + fmt(B(G.M, s.spe.r, s.spe.c)) + ")" : s.ne.length ? T("纯策略纳什均衡：", "Pure Nash equilibrium: ") + s.ne.map(([r, c]) => cellName(r, c) + " = (" + fmt(A(G.M, r, c)) + ", " + fmt(B(G.M, r, c)) + ")").join(T("；", "; ")) : T("没有纯策略均衡。", "No pure-strategy equilibrium.");
    const domText = [s.domA >= 0 ? nameA() + T("：", ": ") + actsA()[s.domA] + T(" 严格占优", " strictly dominant") : "", s.domB >= 0 ? nameB() + T("：", ": ") + actsB()[s.domB] + T(" 严格占优", " strictly dominant") : ""].filter(Boolean).join(T("；", "; "));
    const trust = G.repeated
      ? (G.delta >= ds ? T("重复关系：撕毁默契一次多得 G = " + fmt(G.G) + "，之后每期少得 L = " + fmt(G.L) + "；门槛 δ* = G/(G+L) = " + fmt(ds) + "，δ ≈ " + fmt(G.delta) + " ≥ δ*，所以对现有对手方的承诺（保价 / 过渡期 / 长期合约）是可信且值得的杠杆。", "Repeated relationship: breaking trust gains G = " + fmt(G.G) + " once and loses L = " + fmt(G.L) + " per period; threshold δ* = G/(G+L) = " + fmt(ds) + ", δ ≈ " + fmt(G.delta) + " ≥ δ*, so a commitment to existing counterparties (grandfathering / transition period / long-term contract) is a credible and worthwhile lever.")
        : T("重复关系但 δ ≈ " + fmt(G.delta) + " < δ* = " + fmt(ds) + "：信任杠杆不可信，不要依赖保价或报复。", "Repeated, but δ ≈ " + fmt(G.delta) + " < δ* = " + fmt(ds) + ": trust-based levers are not credible; do not rely on grandfathering or retaliation."))
      : T("一次性关系：没有未来的影子，机制不能依赖信任、声誉或报复——不存在保价 / 过渡期这类承诺杠杆；规则必须在单次博弈里自我执行。", "One-shot relationship: no shadow of the future; the mechanism cannot lean on trust, reputation or retaliation — there is no grandfathering / transition-period lever; the rule must be self-enforcing in a single play.");
    const behLines = behOn().map(([k, l]) => l + T("——", " — ") + (S.beh[k].dir === "raises" ? T("推高", "raises") : T("压低", "lowers")) + T("预测结果", " the predicted outcome") + (S.beh[k].note.trim() ? T("：", ": ") + S.beh[k].note : ""));
    const chkLines = CHK.map(([k, l]) => l + T("：", ": ") + ({ pass: T("通过", "pass"), partial: T("部分", "partial"), fail: T("不通过", "fail"), "": T("未评估", "not assessed") }[S.mech.chk[k].v]) + (S.mech.chk[k].why.trim() ? T("——", " — ") + S.mech.chk[k].why : ""));
    const levers = S.mech.levers.filter((v) => !(v === "repetition" && !G.repeated)).map((v) => LEVERS.find(([x]) => x === v)[1]);
    const newEq = S.mech.useNew && S.mech.M2 ? T("新规则下重解：", "Re-solved under the new rule: ") + eqLabel(solve(S.mech.M2, G.n, G.timing)) : "";
    const unitL = { user: T("用户", "user"), market: T("市场", "market"), switch: T("时间切换", "time switchback") }[S.test.unit];
    const testLines = [
      T("随机化单位：", "Unit of randomization: ") + unitL + (S.test.interference.trim() ? T("——", " — ") + S.test.interference : ""),
      T("主指标：", "Primary metric: ") + (S.test.metric || T("（未填）", "(missing)")) + (S.test.type === "prop" ? T("；基线 ", "; baseline ") + S.test.p0 + "%" + T("，MDE ", ", MDE ") + S.test.mde + " pp" : T("；基线 ", "; baseline ") + S.test.mean + ", σ = " + S.test.sd + T("，MDE ", ", MDE ") + S.test.mde),
      p.formula + " ≈ " + fmt(p.raw) + " → " + T("每组 ", "n per arm ") + (isFinite(p.n) ? p.n : "∞") + T("，共 ", ", total ") + (isFinite(p.n) ? 2 * p.n : "∞") + T("；α = ", "; α = ") + S.test.alpha + T("，功效 ", ", power ") + Math.round(S.test.power * 100) + "%",
      T("时长约 ", "Horizon about ") + (isFinite(p.horizon) ? p.horizon : "∞") + T(" 天（入组 ", " days (enrollment ") + (isFinite(p.enroll) ? p.enroll : "∞") + T(" 天，成熟 ", " days, maturation ") + S.test.maturation + T(" 天）", " days)"),
      T("停止规则：", "Stopping rule: ") + (S.test.stop || T("（未填——这是直接不及格）", "(missing — an instant fail)")),
    ];
    return { G, s, p, rows, players, concept, eqText, domText, trust, behLines, chkLines, levers, newEq, testLines };
  }
  function memoHtml() {
    const m = memoParts(), G = m.G;
    const H = (t) => `<div style="font-weight:700;margin-top:12px;color:var(--ink)">${t}</div>`;
    const P = (t) => `<div style="margin-top:4px">${t}</div>`;
    const mx = `<table class="pm"><tr><th></th>${actsB().map((b) => `<th>${esc(nameB())}: ${esc(b)}</th>`).join("")}</tr>${actsA().map((a, r) => `<tr><th>${esc(nameA())}: ${esc(a)}</th>${Array.from({ length: G.n }, (_, c) => { const hl = (m.s.spe && m.s.spe.r === r && m.s.spe.c === c) || (!m.s.spe && m.s.ne.some(([x, y]) => x === r && y === c)); return `<td class="${hl ? "hl" : ""}">${fmt(G.M[r][c][0])}, ${fmt(G.M[r][c][1])}</td>`; }).join("")}</tr>`).join("")}</table>`;
    const li = (arr) => arr.length ? `<ul style="margin:4px 0 0 18px;padding:0">${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<div style="color:var(--muted)">${T("（未填）", "(missing)")}</div>`;
    return `<div style="font-weight:800;font-size:15px;color:var(--ink)">${T("策略备忘录", "Strategy memo")}${T("：", ": ")}${esc(G.context.split(/[。！？\n]|[.!?](?=\s|$)/)[0] || T("（未命名局势）", "(untitled situation)"))}</div>
      ${H(T("1. 博弈", "1. The game"))}${P(esc(G.context) || `<span style="color:var(--muted)">${T("（未填）", "(missing)")}</span>`)}${P(T("玩家：", "Players: ") + (esc(m.players) || T("（未填）", "(missing)")))}${P(T("时序：", "Timing: ") + (G.timing === "seq" ? esc(nameA()) + T(" 先动，", " moves first, ") + esc(nameB()) + T(" 回应", " responds") : T("同时行动", "simultaneous")) + T("；信息：", "; information: ") + (G.privateInfo ? T("有私人信息（类型）", "private types") : T("完全信息", "complete")) + T("；关系：", "; relationship: ") + (G.repeated ? T("重复", "repeated") : T("一次性", "one-shot")))}${mx}
      ${H(T("2. 均衡", "2. The equilibrium"))}${P(T("概念：", "Concept: ") + esc(m.concept))}${m.domText ? P(esc(m.domText)) : ""}${P(esc(m.eqText))}${P(esc(m.trust))}${S.eq.note.trim() ? P(esc(S.eq.note)) : ""}
      ${H(T("3. 行为校正", "3. The behavioral correction"))}${li(m.behLines)}
      ${H(T("4. 机制", "4. The mechanism"))}${P(T("杠杆：", "Levers: ") + (m.levers.length ? esc(m.levers.join(T("、", ", "))) : T("（未选）", "(none chosen)")))}${S.mech.desc.trim() ? P(esc(S.mech.desc)) : ""}${G.repeated && G.delta >= deltaStar() ? P(T("承诺杠杆：对现有对手方保价 / 过渡期——重复关系下可信（δ ≥ δ*）。", "Commitment lever: grandfather existing counterparties / transition period — credible under repetition (δ ≥ δ*).")) : P(T("无承诺 / 保价杠杆：关系不支持基于信任的承诺。", "No commitment / grandfathering lever: the relationship does not support trust-based commitment."))}${li(m.chkLines)}${m.newEq ? P(esc(m.newEq)) : ""}
      ${H(T("5. 检验", "5. The test"))}${li(m.testLines)}
      ${H(T("6. 假设账本（按敏感度）", "6. The assumption ledger (by sensitivity)"))}${m.rows.length ? `<table class="pm"><tr><th>#</th><th>${T("假设", "Assumption")}</th><th>${T("敏感度", "Sens.")}</th><th>${T("验证", "Test")}</th></tr>${m.rows.map((r, i) => `<tr><th>${i + 1}</th><td style="text-align:left;white-space:normal" class="${i < 2 ? "hl" : ""}">${esc(r.text)}</td><td>${r.sens}/5</td><td style="text-align:left;white-space:normal">${esc(r.how)}</td></tr>`).join("")}</table>` : `<div style="color:var(--muted)">${T("（未填）", "(missing)")}</div>`}
      <div style="margin-top:12px;color:var(--muted);font-size:12.5px">${T("本文是分析框架与思维演练，不构成法律、财务或投资建议。", "This document is an analytical framework and a reasoning exercise; it is not legal, financial or investment advice.")}</div>`;
  }
  function memoText() {
    const m = memoParts(), G = m.G, L = [];
    L.push(T("策略备忘录", "STRATEGY MEMO"), "");
    L.push(T("1. 博弈", "1. The game"), G.context, T("玩家：", "Players: ") + m.players, T("时序：", "Timing: ") + (G.timing === "seq" ? nameA() + T(" 先动", " moves first") : T("同时", "simultaneous")) + T("；信息：", "; information: ") + (G.privateInfo ? T("私人类型", "private types") : T("完全", "complete")) + T("；关系：", "; relationship: ") + (G.repeated ? T("重复", "repeated") : T("一次性", "one-shot")));
    L.push(T("收益矩阵（A, B）：", "Payoff matrix (A, B):"), "  " + [""].concat(actsB()).join(" | "));
    actsA().forEach((a, r) => L.push("  " + [a].concat(Array.from({ length: G.n }, (_, c) => fmt(G.M[r][c][0]) + ", " + fmt(G.M[r][c][1]))).join(" | ")));
    L.push("", T("2. 均衡", "2. The equilibrium"), T("概念：", "Concept: ") + m.concept, m.domText, m.eqText, m.trust, S.eq.note);
    L.push("", T("3. 行为校正", "3. The behavioral correction"), ...m.behLines.map((x) => "- " + x));
    L.push("", T("4. 机制", "4. The mechanism"), T("杠杆：", "Levers: ") + m.levers.join(", "), S.mech.desc, ...m.chkLines.map((x) => "- " + x), m.newEq);
    L.push("", T("5. 检验", "5. The test"), ...m.testLines.map((x) => "- " + x));
    L.push("", T("6. 假设账本", "6. The assumption ledger"), ...m.rows.map((r, i) => (i + 1) + ". [" + r.sens + "/5] " + r.text + (r.how ? T(" —— 验证：", " — test: ") + r.how : "")));
    L.push("", T("本文是分析框架与思维演练，不构成法律、财务或投资建议。", "This document is an analytical framework and a reasoning exercise; it is not legal, financial or investment advice."));
    return L.filter((x) => x != null).join("\n").replace(/\n{3,}/g, "\n\n");
  }
  function renderRubric() {
    const R = rubric(), lbl = [T("优秀", "Excellent"), T("合格", "Adequate"), T("缺失", "Missing")], names = [T("博弈", "Game"), T("均衡", "Equilibrium"), T("行为", "Behavioral"), T("机制", "Mechanism"), T("检验", "Test"), T("账本", "Ledger")];
    const fails = instantFails();
    q("#cw-rubric").innerHTML = `<div class="demo-meta" style="margin-top:8px">${T("评分自评（对照课文 ③ 的评分表）：", "Self-score (against the rubric in ③): ")}</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">${R.map((v, i) => `<span class="pill ${v === 2 ? "ok" : v === 0 ? "bad" : ""}">${names[i]}${T("：", ": ")}${lbl[2 - v]}</span>`).join("")}</div>${fails.length ? `<div class="demo-log" style="margin-top:8px">${fails.map((f) => `<div class="bad">${T("直接不及格：", "Instant fail: ")}${f}</div>`).join("")}</div>` : `<div class="demo-meta">${T("没有触发“直接不及格”。", "No instant fail triggered.")}</div>`}`;
  }

  // ───────── 统计行、渲染、事件 ─────────
  function refresh() {
    save();
    const c = completeness(), p = power(), rows = ledgerSorted(), passes = chkVals().filter((x) => x.v === "pass").length;
    const st = (k, v, cls) => `<div class="stat"><div class="k">${k}</div><div class="v ${cls || ""}">${v}</div></div>`;
    q("#cw-stats").innerHTML = st(T("已完成部分", "Parts completed"), c.filter(Boolean).length + " / 6", c.every(Boolean) ? "pos" : "") + st(T("均衡", "Equilibrium"), esc(eqLabel(curSolve())), "acc") + st(T("检查单通过", "Checklist passes"), passes + " / 5", passes === 5 ? "pos" : passes <= 2 ? "neg" : "") + st(T("每组 n", "n per arm"), isFinite(p.n) ? String(p.n) : "–", isFinite(p.n) ? "" : "neg") + st(T("最敏感假设", "Top assumption"), rows.length ? esc(rows[0].text.length > 60 ? rows[0].text.slice(0, 60) + "…" : rows[0].text) : "–");
    root.querySelectorAll("#cw-nav button").forEach((b) => b.classList.toggle("on", +b.dataset.step === S.step));
  }
  function render() {
    [renderGame, renderEq, renderBeh, renderMech, renderTest, renderLedger][S.step]();
    refresh();
  }
  root.querySelectorAll("#cw-nav button").forEach((b) => b.addEventListener("click", () => { S.step = +b.dataset.step; render(); }));
  q("#cw-example").addEventListener("click", () => { S = example(); S.step = 0; render(); q("#cw-out").innerHTML = ""; q("#cw-rubric").innerHTML = ""; });
  q("#cw-reset").addEventListener("click", () => { S = blank(); render(); q("#cw-out").innerHTML = ""; q("#cw-rubric").innerHTML = ""; });
  q("#cw-gen").addEventListener("click", () => { q("#cw-out").innerHTML = `<div class="demo-out" style="font-family:inherit;word-break:normal;white-space:normal;color:var(--ink);font-size:13.5px">${memoHtml()}</div>`; renderRubric(); refresh(); });
  q("#cw-copy").addEventListener("click", () => {
    const txt = memoText(), btn = q("#cw-copy"), done = () => { btn.textContent = T("已复制 ✓", "Copied ✓"); setTimeout(() => { btn.textContent = T("复制备忘录文本", "Copy memo text"); }, 1500); };
    try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done); else { const ta = document.createElement("textarea"); ta.value = txt; root.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); done(); } } catch (e) { done(); }
  });
  render();
}
