// 交互演示：局势建模器——按五步（玩家 / 行动与时序 / 信息 / 收益 / 求解）把一个局势建成博弈，
// 真算占优、纯纳什、逆向归纳与贝叶斯最优反应；再做三项压力测试（1 级推理对手、损失厌恶、重复博弈），
// 自动识别博弈类型并建议杠杆，最后导出一页纸模型。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 预设 ----------
  const presets = {
    free2: {
      name: T("免费版之争（2×2 直觉版）", "Free-tier war (intuitive 2×2)"),
      players: [T("你", "You"), T("对手", "Rival"), T("客户", "Customers"), T("投资人", "Investors")],
      nature: true, nA: 2, nB: 2,
      actA: [T("跟进", "Match"), T("按兵不动", "Hold"), T("差异化", "Differentiate")],
      actB: [T("维持免费", "Keep free"), T("撤回", "Roll back"), T("加码", "Escalate")],
      timing: "sim", types: false, signal: false,
      M0: [[[-1, -1], [3, 0], [-2, -2]], [[0, 3], [2, 2], [-1, 4]], [[3, 3], [4, 2], [2, 1]]],
    },
    free3: {
      name: T("免费版之争（3×3 完整版）", "Free-tier war (full 3×3)"),
      players: [T("你", "You"), T("对手", "Rival"), T("客户", "Customers"), T("投资人", "Investors")],
      nature: true, nA: 3, nB: 3,
      actA: [T("跟进", "Match"), T("按兵不动", "Hold"), T("差异化", "Differentiate")],
      actB: [T("维持免费", "Keep free"), T("撤回", "Roll back"), T("加码", "Escalate")],
      timing: "sim", types: false, signal: false,
      M0: [[[-1, -1], [3, 0], [-2, -2]], [[0, 3], [2, 2], [-1, 4]], [[3, 3], [4, 2], [2, 1]]],
    },
    founders: {
      name: T("联合创始人分工之争", "Co-founder role dispute"),
      players: [T("创始人 A", "Founder A"), T("创始人 B", "Founder B"), T("董事会", "Board"), ""],
      nature: false, nA: 2, nB: 2,
      actA: [T("争取", "Claim"), T("让步", "Defer"), ""],
      actB: [T("让步", "Defer"), T("争取", "Claim"), ""],
      timing: "sim", types: false, signal: false,
      M0: [[[4, 3], [0, 0], [0, 0]], [[1, 1], [3, 4], [0, 0]], [[0, 0], [0, 0], [0, 0]]],
    },
    runway: {
      name: T("对手有类型：现金多 / 现金少", "Rival has a type: deep / shallow pockets"),
      players: [T("你", "You"), T("对手", "Rival"), "", ""],
      nature: true, nA: 2, nB: 2,
      actA: [T("跟进", "Match"), T("差异化", "Differentiate"), ""],
      actB: [T("维持免费", "Keep free"), T("撤回", "Roll back"), ""],
      timing: "seq", types: true, typeLabels: [T("现金多", "Deep pockets"), T("现金少", "Shallow pockets")], prior: 0.5, signal: true, acc: 0.8,
      M0: [[[-1, 1], [3, 0], [0, 0]], [[3, 3], [4, 2], [0, 0]], [[0, 0], [0, 0], [0, 0]]],
      M1: [[[-1, -3], [5, 1], [0, 0]], [[3, 1], [3, 2], [0, 0]], [[0, 0], [0, 0], [0, 0]]],
    },
  };

  const S = {
    players: ["", "", "", ""], nature: false, nA: 2, nB: 2, actA: ["", "", ""], actB: ["", "", ""],
    timing: "sim", types: false, typeLabels: [T("类型 1", "Type 1"), T("类型 2", "Type 2")], prior: 0.5, signal: false, acc: 0.8,
    M: [zeros(), zeros()],
    lambda: 2, ref: [0, 0], delta: 0.7, coop: [0, 0], tab: 0, classified: null,
  };
  function zeros() { return [0, 1, 2].map(() => [0, 1, 2].map(() => [0, 0])); }
  function load(k) {
    const p = presets[k];
    S.players = [...p.players]; S.nature = p.nature; S.nA = p.nA; S.nB = p.nB;
    S.actA = [...p.actA]; S.actB = [...p.actB]; S.timing = p.timing; S.types = p.types; S.signal = p.signal;
    if (p.typeLabels) S.typeLabels = [...p.typeLabels];
    S.prior = p.prior ?? 0.5; S.acc = p.acc ?? 0.8;
    S.M = [p.M0.map((r) => r.map((c) => [...c])), (p.M1 || p.M0).map((r) => r.map((c) => [...c]))];
    S.coop = k === "free2" || k === "free3" ? [1, 1] : [0, 0]; S.ref = [...S.coop]; S.classified = null;
  }
  load("free2");

  const fmt = (x) => (Number.isInteger(x) ? String(x) : (+x).toFixed(2).replace(/\.?0+$/, ""));
  const INP = 'style="width:130px;max-width:100%;padding:5px 8px;border:1px solid var(--line);border-radius:6px;background:var(--surface-2);color:var(--ink);font:inherit;font-size:13.5px"';
  const nameA = () => S.players[0] || T("玩家 1", "Player 1");
  const nameB = () => S.players[1] || T("玩家 2", "Player 2");
  const aName = (r) => S.actA[r] || T("行动 A", "Action A") + (r + 1);
  const bName = (c) => S.actB[c] || T("行动 B", "Action B") + (c + 1);
  const cellName = (r, c) => `(${aName(r)}, ${bName(c)})`;

  // ---------- 求解核心 ----------
  // 每个矩阵 M[r][c] = [u1, u2]，只用前 nA 行、nB 列
  function bestResponses(M) {
    const brA = [], brB = [];
    for (let r = 0; r < S.nA; r++) { brA.push([]); brB.push([]); for (let c = 0; c < S.nB; c++) { brA[r].push(false); brB[r].push(false); } }
    for (let c = 0; c < S.nB; c++) { let mx = -Infinity; for (let r = 0; r < S.nA; r++) mx = Math.max(mx, M[r][c][0]); for (let r = 0; r < S.nA; r++) if (M[r][c][0] === mx) brA[r][c] = true; }
    for (let r = 0; r < S.nA; r++) { let mx = -Infinity; for (let c = 0; c < S.nB; c++) mx = Math.max(mx, M[r][c][1]); for (let c = 0; c < S.nB; c++) if (M[r][c][1] === mx) brB[r][c] = true; }
    return { brA, brB };
  }
  function pureNE(M) {
    const { brA, brB } = bestResponses(M); const ne = [];
    for (let r = 0; r < S.nA; r++) for (let c = 0; c < S.nB; c++) if (brA[r][c] && brB[r][c]) ne.push([r, c]);
    return ne;
  }
  function dominatedA(M) { // 被某个纯策略严格占优的行
    const out = [];
    for (let r = 0; r < S.nA; r++) for (let r2 = 0; r2 < S.nA; r2++) {
      if (r === r2) continue; let all = true;
      for (let c = 0; c < S.nB; c++) if (!(M[r2][c][0] > M[r][c][0])) { all = false; break; }
      if (all) { out.push([r, r2]); break; }
    }
    return out;
  }
  function dominatedB(M) {
    const out = [];
    for (let c = 0; c < S.nB; c++) for (let c2 = 0; c2 < S.nB; c2++) {
      if (c === c2) continue; let all = true;
      for (let r = 0; r < S.nA; r++) if (!(M[r][c2][1] > M[r][c][1])) { all = false; break; }
      if (all) { out.push([c, c2]); break; }
    }
    return out;
  }
  const brOfB = (M, r) => { let best = 0; for (let c = 1; c < S.nB; c++) if (M[r][c][1] > M[r][best][1]) best = c; return best; };
  function seqSolve(M) { // 玩家 1 先动；玩家 2 对每一行最优反应（玩家 2 平局取第一个；玩家 1 平局全部列出）
    const resp = []; let mx = -Infinity;
    for (let r = 0; r < S.nA; r++) { resp.push(brOfB(M, r)); mx = Math.max(mx, M[r][resp[r]][0]); }
    const ties = []; for (let r = 0; r < S.nA; r++) if (M[r][resp[r]][0] === mx) ties.push(r);
    return { r: ties[0], c: resp[ties[0]], resp, ties };
  }
  // 类型：M0 / M1，先验 p = P(类型 1)
  function bayesSeq(M0, M1, p) {
    const resp0 = [], resp1 = [], eu = [];
    for (let r = 0; r < S.nA; r++) { resp0.push(brOfB(M0, r)); resp1.push(brOfB(M1, r)); eu.push(p * M0[r][resp0[r]][0] + (1 - p) * M1[r][resp1[r]][0]); }
    let best = 0; for (let r = 1; r < S.nA; r++) if (eu[r] > eu[best]) best = r;
    return { r: best, c0: resp0[best], c1: resp1[best], eu, resp0, resp1 };
  }
  function bayesSim(M0, M1, p) { // 纯策略贝叶斯纳什：玩家 1 的行动 a1 使得（各类型对 a1 最优反应）下 a1 仍是期望最优
    const list = [];
    for (let a = 0; a < S.nA; a++) {
      const c0 = brOfB(M0, a), c1 = brOfB(M1, a);
      const eu = (r) => p * M0[r][c0][0] + (1 - p) * M1[r][c1][0];
      let ok = true; for (let r = 0; r < S.nA; r++) if (eu(r) > eu(a)) ok = false;
      if (ok) list.push({ r: a, c0, c1, eu: eu(a) });
    }
    return list;
  }
  function posterior(p, q, sig) { // sig 0 = 指向类型 1 的信号
    const l0 = sig === 0 ? q : 1 - q, l1 = sig === 0 ? 1 - q : q;
    return (p * l0) / (p * l0 + (1 - p) * l1);
  }

  // 统一“预测结果”：返回 { cells:[[r,c,t]...], label, a1:[...] }
  function predict(M0, M1) {
    const p = S.prior;
    if (!S.types) {
      if (S.timing === "sim") { const ne = pureNE(M0); return { cells: ne.map(([r, c]) => [r, c, 0]), a1: ne.map(([r]) => r), label: ne.length ? ne.map(([r, c]) => cellName(r, c)).join(T("；", "; ")) : T("无纯策略均衡", "No pure equilibrium") }; }
      const s = seqSolve(M0); return { cells: s.ties.map((r) => [r, s.resp[r], 0]), a1: s.ties, label: s.ties.map((r) => cellName(r, s.resp[r])).join(T(" 或 ", " or ")) };
    }
    if (S.timing === "seq") { const b = bayesSeq(M0, M1, p); return { cells: [[b.r, b.c0, 0], [b.r, b.c1, 1]], a1: [b.r], label: `${aName(b.r)} → ${S.typeLabels[0]}: ${bName(b.c0)}${T("；", "; ")}${S.typeLabels[1]}: ${bName(b.c1)}` }; }
    const list = bayesSim(M0, M1, p);
    return { cells: list.flatMap((b) => [[b.r, b.c0, 0], [b.r, b.c1, 1]]), a1: list.map((b) => b.r), label: list.length ? list.map((b) => `${aName(b.r)} → ${S.typeLabels[0]}: ${bName(b.c0)}${T("；", "; ")}${S.typeLabels[1]}: ${bName(b.c1)}`).join(T(" 或 ", " or ")) : T("无纯策略贝叶斯均衡", "No pure Bayesian equilibrium") };
  }
  function sensitivity(base) {
    const l1 = stressLevel1(), la = stressLoss(), rp = stressRepeat();
    const l1ch = !l1.cells.every((x) => base.cells.some((y) => x[0] === y[0] && x[1] === y[1] && x[2] === y[2]));
    const lach = !sameOutcome(la, base);
    const coopInBase = base.cells.some(([r, c]) => r === S.coop[0] && c === S.coop[1]);
    const rpch = rp.sustainable && !coopInBase && !rp.alreadyNE;
    return { l1, la, rp, l1ch, lach, rpch, sens: (l1ch ? 1 : 0) + (lach ? 1 : 0) + (rpch ? 1 : 0) };
  }
  const sameOutcome = (a, b) => a.cells.length === b.cells.length && a.cells.every((x) => b.cells.some((y) => x[0] === y[0] && x[1] === y[1] && x[2] === y[2]));

  // ---------- 压力测试 ----------
  function stressLevel1() { // 玩家 2（每种类型）对均匀随机的玩家 1 最优反应；玩家 1 再最优反应
    const M0 = S.M[0], M1 = S.M[1], p = S.prior;
    const brUniform = (M) => { let best = 0, bv = -Infinity; for (let c = 0; c < S.nB; c++) { let s = 0; for (let r = 0; r < S.nA; r++) s += M[r][c][1]; if (s > bv) { bv = s; best = c; } } return best; };
    const c0 = brUniform(M0), c1 = S.types ? brUniform(M1) : c0;
    let best = 0, bv = -Infinity;
    for (let r = 0; r < S.nA; r++) { const v = S.types ? p * M0[r][c0][0] + (1 - p) * M1[r][c1][0] : M0[r][c0][0]; if (v > bv) { bv = v; best = r; } }
    const out = S.types ? { cells: [[best, c0, 0], [best, c1, 1]], a1: [best] } : { cells: [[best, c0, 0]], a1: [best] };
    out.label = S.types ? `${aName(best)} → ${S.typeLabels[0]}: ${bName(c0)}${T("；", "; ")}${S.typeLabels[1]}: ${bName(c1)}` : cellName(best, c0);
    return out;
  }
  function lossAverse(M) { // 相对参照格，把损失放大 λ 倍
    const ref = [S.M[0][S.ref[0]][S.ref[1]][0], S.M[0][S.ref[0]][S.ref[1]][1]];
    return M.map((row) => row.map((cell) => cell.map((u, i) => (u < ref[i] ? ref[i] + S.lambda * (u - ref[i]) : u))));
  }
  function stressLoss() { return predict(lossAverse(S.M[0]), lossAverse(S.M[1])); }
  function stressRepeat() { // 冷酷触发能否维持 coop 格（用类型 1 矩阵）
    const M = S.M[0], [r0, c0] = S.coop;
    const ne = pureNE(M);
    let gainA = -Infinity, gainB = -Infinity;
    for (let r = 0; r < S.nA; r++) gainA = Math.max(gainA, M[r][c0][0] - M[r0][c0][0]);
    for (let c = 0; c < S.nB; c++) gainB = Math.max(gainB, M[r0][c][1] - M[r0][c0][1]);
    const minmaxA = Math.min(...Array.from({ length: S.nB }, (_, c) => Math.max(...Array.from({ length: S.nA }, (_, r) => M[r][c][0]))));
    const minmaxB = Math.min(...Array.from({ length: S.nA }, (_, r) => Math.max(...Array.from({ length: S.nB }, (_, c) => M[r][c][1]))));
    const punA = ne.length ? Math.min(...ne.map(([r, c]) => M[r][c][0])) : minmaxA;
    const punB = ne.length ? Math.min(...ne.map(([r, c]) => M[r][c][1])) : minmaxB;
    const lossA = M[r0][c0][0] - punA, lossB = M[r0][c0][1] - punB;
    const dOf = (g, l) => (g <= 0 ? 0 : l <= 0 ? Infinity : g / (g + l));
    const dstar = Math.max(dOf(gainA, lossA), dOf(gainB, lossB));
    return { dstar, gainA, gainB, lossA, lossB, sustainable: S.delta >= dstar, alreadyNE: ne.some(([r, c]) => r === r0 && c === c0) };
  }

  // ---------- 分类 ----------
  function classify() {
    if (S.nA !== 2 || S.nB !== 2) return { type: "big", rationale: T("分类需要 2×2：把它压成你真正在权衡的两个选项（阶段 16.5 的规则）。", "Classification needs a 2×2: reduce to the two moves you are really weighing (the rule from Stage 16.5)."), lever: T("先删被占优行动，再分类", "Delete dominated moves first, then classify") };
    const M = S.M[0], ne = pureNE(M);
    const dA = dominatedA(M), dB = dominatedB(M);
    const pareto = (a, b) => M[b[0]][b[1]][0] >= M[a[0]][a[1]][0] && M[b[0]][b[1]][1] >= M[a[0]][a[1]][1] && (M[b[0]][b[1]][0] > M[a[0]][a[1]][0] || M[b[0]][b[1]][1] > M[a[0]][a[1]][1]);
    const cells = [[0, 0], [0, 1], [1, 0], [1, 1]];
    if (ne.length === 1 && dA.length && dB.length) {
      const dom = cells.find((x) => !(x[0] === ne[0][0] && x[1] === ne[0][1]) && pareto(ne[0], x));
      if (dom) return { type: "pd", rationale: T(`双方都有占优策略，唯一均衡 ${cellName(ne[0][0], ne[0][1])} 却被 ${cellName(dom[0], dom[1])} 帕累托改进——各自最优加起来对大家更糟。`, `Both players have a dominant strategy, yet the unique equilibrium ${cellName(ne[0][0], ne[0][1])} is Pareto-dominated by ${cellName(dom[0], dom[1])} — each side's best move adds up to worse for both.`), lever: T("重复（阶段 3.1）、可信承诺（2.3）、外部执行 / 改写收益（5.1）", "Repetition (Stage 3.1), credible commitment (2.3), enforcement / rewriting payoffs (5.1)") };
      return { type: "dom", rationale: T("双方都有占优策略，且均衡是有效率的——没有困境，直接执行。", "Both have dominant strategies and the equilibrium is efficient — no dilemma, just play it."), lever: T("无需杠杆；核对第 4 步的收益是否漏了什么", "No lever needed; re-check Step 4 for missing payoffs") };
    }
    if (ne.length === 2) {
      const [x, y] = ne;
      if (pareto(y, x) || pareto(x, y)) return { type: "stag", rationale: T(`两个均衡，其中一个（${pareto(y, x) ? cellName(x[0], x[1]) : cellName(y[0], y[1])}）对双方都更好，但另一个更“安全”——问题是信任与风险占优。`, `Two equilibria, one of them (${pareto(y, x) ? cellName(x[0], x[1]) : cellName(y[0], y[1])}) better for both, the other “safer” — the problem is trust and risk dominance.`), lever: T("保证与沟通、降低先合作的风险、聚焦点（阶段 2.4、2.2）", "Assurance and communication, reduce the risk of going first, focal points (Stages 2.4, 2.2)") };
      const nonNE = cells.filter((z) => !ne.some((n) => n[0] === z[0] && n[1] === z[1]));
      const undominatedByNE = nonNE.some((z) => !ne.some((n) => pareto(z, n)));
      if (undominatedByNE) return { type: "chicken", rationale: T("两个均衡，各自都想当“硬”的那个，而一起硬顶比双双让步更糟——胆小鬼博弈。谁先动且不可逆，谁赢。", "Two equilibria, each side wants to be the hard one, and mutual hardness is worse than mutual yielding — chicken. Whoever moves first and irreversibly wins."), lever: T("可信承诺、不可逆的先动、把方向盘扔出窗外（阶段 2.3）", "Credible commitment, an irreversible first move, throwing the steering wheel out (Stage 2.3)") };
      const same = M[x[0]][x[1]][0] === M[y[0]][y[1]][0] && M[x[0]][x[1]][1] === M[y[0]][y[1]][1];
      return { type: same ? "coord" : "bos", rationale: same ? T("两个均衡、双方偏好一致——纯协调问题，只差一个聚焦点。", "Two equilibria and both rank them the same — pure coordination, missing only a focal point.") : T("两个均衡，双方都宁愿任一均衡而非错配，但偏好不同的那个——性别之战，带分配冲突的协调问题。", "Two equilibria, both prefer either to a mismatch but disagree on which — battle of the sexes, coordination with a distributional edge."), lever: T("聚焦点、调解人指定、先动、轮换（阶段 2.2）", "Focal point, a mediator who names one, first move, rotation (Stage 2.2)") };
    }
    if (ne.length === 0) return { type: "none", rationale: T("没有纯策略均衡——每格都有人想改。这是猜硬币型的结构，只有混合策略均衡。", "No pure equilibrium — in every cell someone wants to move. A matching-pennies structure; only a mixed equilibrium exists."), lever: T("随机化与不可预测（阶段 1.4）；或改收益制造一个纯均衡", "Randomize and be unpredictable (Stage 1.4); or change payoffs to create a pure equilibrium") };
    return { type: "unique", rationale: T("唯一的纯策略均衡，但没有人有占优策略——最优反应互相依赖。检查它是否有效率。", "A unique pure equilibrium with no dominant strategies — best responses depend on each other. Check whether it is efficient."), lever: T("承诺或先动可以选定结果（阶段 1.5）", "Commitment or moving first can pin the outcome (Stage 1.5)") };
  }
  const classifyNoted = () => { const c = classify(); if (S.types && c.type !== "big") c.rationale += T(`（按 ${S.typeLabels[0]} 的矩阵分类；切换先验不影响它）`, ` (classified on the ${S.typeLabels[0]} matrix; the prior does not affect it)`); return c; };
  const typeName = (t) => ({ pd: T("囚徒困境", "Prisoner's dilemma"), dom: T("占优可解", "Dominance-solvable"), stag: T("猎鹿博弈", "Stag hunt"), chicken: T("胆小鬼博弈", "Chicken"), coord: T("纯协调", "Pure coordination"), bos: T("性别之战", "Battle of the sexes"), none: T("无纯均衡", "No pure equilibrium"), unique: T("唯一均衡", "Unique equilibrium"), big: T("需先压成 2×2", "Reduce to 2×2 first") }[t]);

  // ---------- 骨架 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧭 局势建模器：五步把一团乱麻变成一张表", "🧭 The situation modeler: five steps from a tangle to a table")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("从课文里的案例开始，或者从零建自己的局势", "Start from a case in the lesson, or build your own from scratch")}</label>
        <div class="demo-btns" id="sm-presets">${Object.entries(presets).map(([k, p]) => `<button class="demo-btn ${k === "free2" ? "active" : ""}" data-preset="${k}">${p.name}</button>`).join("")}</div>
        <div class="demo-seg" id="sm-tabs">${[T("① 玩家", "① Players"), T("② 行动与时序", "② Actions & timing"), T("③ 信息", "③ Information"), T("④ 收益", "④ Payoffs"), T("⑤ 求解", "⑤ Solve")].map((s, i) => `<button class="${i === 0 ? "on" : ""}" data-tab="${i}">${s}</button>`).join("")}</div>
      </div>
      <div id="sm-panel"></div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("预测结果", "Predicted outcome")}</div><div class="v acc" id="sm-st-eq" style="font-size:14px">–</div></div>
        <div class="stat"><div class="k">${T("博弈类型", "Game type")}</div><div class="v" id="sm-st-type" style="font-size:14px">–</div></div>
        <div class="stat"><div class="k">${T("敏感度（翻转的压力测试）", "Sensitivity (tests that flipped)")}</div><div class="v" id="sm-st-sens">–</div></div>
        <div class="stat"><div class="k">${T("建议杠杆", "Suggested lever")}</div><div class="v" id="sm-st-lever" style="font-size:13px">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "先按课文建“免费版之争”的 2×2：同时行动时有<strong>两个均衡</strong>（胆小鬼博弈）。切到“序贯”，均衡立刻移到（跟进，撤回）——先动者赢；再点“交换玩家”，让对手先动，你就成了让步的那个。然后切到 3×3 完整版，看“差异化”怎么把两个均衡变成一个。最后看压力测试：<strong>如果三项里有两三项翻转了你的答案，你的模型还没建完——这正是要点。</strong>",
        "Build the free-tier 2×2 from the lesson first: with simultaneous moves there are <strong>two equilibria</strong> (chicken). Switch timing to sequential and the equilibrium jumps to (Match, Roll back) — the first mover wins; then click “swap players” so the rival moves first, and you become the one who yields. Switch to the full 3×3 and watch Differentiate collapse two equilibria into one. Finally read the stress tests: <strong>if two or three of them flip your answer, your model isn't done — and that is the point.</strong>"
      )}</p>
    </div>`;

  const panel = root.querySelector("#sm-panel");
  const q = (sel) => root.querySelector(sel);

  // ---------- 面板渲染 ----------
  function renderPlayers() {
    return `<div class="demo-grid">
      <div class="demo-block"><label class="demo-label">${T("最多 4 个会盘算的玩家（前两个是核心博弈的双方）", "Up to 4 calculating players (the first two form the core game)")}</label>
        ${[0, 1, 2, 3].map((i) => `<div class="demo-row"><span>${i < 2 ? T(`玩家 ${i + 1}（核心）`, `Player ${i + 1} (core)`) : T(`玩家 ${i + 1}（参数化）`, `Player ${i + 1} (as parameter)`)}</span><input type="text" ${INP} data-player="${i}" value="${esc(S.players[i])}" placeholder="${T("名字", "name")}" /></div>`).join("")}
        <div class="demo-row"><span>${T("把“自然”也算作玩家（不确定性按概率掷骰子）", "Count “Nature” as a player (uncertainty rolls dice)")}</span><button class="demo-btn ${S.nature ? "active" : ""}" id="sm-nature">${S.nature ? T("已加入", "Included") : T("未加入", "Not included")}</button></div>
      </div>
      <div class="demo-block"><label class="demo-label">${T("反向问题", "Reverse questions")}</label>
        <div class="demo-log">
          <div>${T("谁<b>不是</b>玩家？只按固定规则反应的东西（税率、签死的合同）是环境。", "Who is <b>not</b> a player? Anything that reacts by a fixed rule (a tax rate, a signed contract) is environment.")}</div>
          <div>${T("漏了谁？互补者（阶段 11.5）、监管者（12.4）、算法（19.1）、未来的自己（8.5）。", "Who is missing? Complementors (Stage 11.5), the regulator (12.4), algorithms (19.1), your future self (8.5).")}</div>
          <div class="${S.players[2] || S.players[3] ? "ok" : "warn"}">${S.players[2] || S.players[3] ? T("玩家 3–4 会进入收益的参数（切换成本、期限），不进矩阵。", "Players 3–4 enter the payoffs as parameters (switching cost, horizon), not the matrix.") : T("只有两个玩家？再问一次：客户、投资人、平台是不是在参数里。", "Only two players? Ask once more: are customers, investors or the platform hiding in the parameters?")}</div>
          ${S.nature ? `<div class="ok">${T("“自然”已加入：到第 ③ 步给玩家 2 一个类型与先验。", "Nature is in: give Player 2 a type and a prior in Step ③.")}</div>` : ""}
        </div></div></div>`;
  }
  function renderActions() {
    const rows = (who, n, arr, key) => `<div class="demo-row"><span>${who}${T("：行动数", ": number of actions")}</span><div class="demo-seg">${[2, 3].map((k) => `<button class="${n === k ? "on" : ""}" data-n="${key}" data-v="${k}">${k}</button>`).join("")}</div></div>
      ${Array.from({ length: n }, (_, i) => `<div class="demo-row"><span>${who} ${T("行动", "action")} ${i + 1}</span><input type="text" ${INP} data-act="${key}" data-i="${i}" value="${esc(arr[i])}" placeholder="${T("例如：跟进", "e.g. Match")}" /></div>`).join("")}`;
    return `<div class="demo-grid">
      <div class="demo-block"><label class="demo-label">${T("每人 2–3 个真正在权衡的选项", "2–3 options each side is really weighing")}</label>
        ${rows(nameA(), S.nA, S.actA, "A")}${rows(nameB(), S.nB, S.actB, "B")}
        <div class="demo-row"><span>${T("交换两个核心玩家（谁是玩家 1 = 谁先动）", "Swap the two core players (Player 1 = who moves first)")}</span><button class="demo-btn" id="sm-swap">${T("交换玩家", "Swap players")}</button></div>
      </div>
      <div class="demo-block"><label class="demo-label">${T("时序", "Timing")}</label>
        <div class="demo-seg" id="sm-timing"><button class="${S.timing === "sim" ? "on" : ""}" data-t="sim">${T("同时行动", "Simultaneous")}</button><button class="${S.timing === "seq" ? "on" : ""}" data-t="seq">${nameA()} ${T("先动", "moves first")}</button></div>
        <div class="demo-log" style="margin-top:10px">
          <div>${S.timing === "sim" ? T("同时：用最优反应找纯策略纳什均衡。", "Simultaneous: find pure Nash equilibria via best responses.") : T("序贯：玩家 2 看到玩家 1 的动作后最优反应，玩家 1 逆向归纳。", "Sequential: Player 2 best-responds to Player 1's observed move; Player 1 backward-inducts.")}</div>
          <div>${T("反向问题：已经发生的动作<b>能收回吗</b>？不可逆才是承诺（阶段 2.3）；能撤的“先动”不算先动。", "Reverse question: can a move already made <b>be taken back</b>? Only the irreversible is a commitment (Stage 2.3); a retractable first move is not a first move.")}</div>
          <div>${T("这是一次性还是重复？重复的话到第 ⑤ 步拖 δ。", "One-shot or repeated? If repeated, drag δ in Step ⑤.")}</div>
        </div></div></div>`;
  }
  function renderInfo() {
    return `<div class="demo-grid">
      <div class="demo-block"><label class="demo-label">${T("玩家 2 有私人类型吗？", "Does Player 2 have a private type?")}</label>
        <div class="demo-row"><span>${nameB()} ${T("有两种类型", "has two types")}</span><button class="demo-btn ${S.types ? "active" : ""}" id="sm-types">${S.types ? T("开", "On") : T("关", "Off")}</button></div>
        ${S.types ? `
        <div class="demo-row"><span>${T("类型 1 标签", "Type 1 label")}</span><input type="text" ${INP} data-tl="0" value="${esc(S.typeLabels[0])}" /></div>
        <div class="demo-row"><span>${T("类型 2 标签", "Type 2 label")}</span><input type="text" ${INP} data-tl="1" value="${esc(S.typeLabels[1])}" /></div>
        <label class="demo-label" style="margin-top:8px">${T("先验：P(类型 1) =", "Prior: P(Type 1) =")} <b id="sm-prior-v">${S.prior.toFixed(2)}</b></label>
        <input class="demo-slider" type="range" min="0.01" max="0.99" step="0.01" value="${S.prior}" id="sm-prior" />
        <div class="demo-row" style="margin-top:10px"><span>${nameA()} ${T("先观察到一个关于类型的信号", "observes a signal about the type first")}</span><button class="demo-btn ${S.signal ? "active" : ""}" id="sm-signal">${S.signal ? T("开", "On") : T("关", "Off")}</button></div>
        ${S.signal ? `<label class="demo-label">${T("信号准确率 =", "Signal accuracy =")} <b id="sm-acc-v">${S.acc.toFixed(2)}</b></label><input class="demo-slider" type="range" min="0.5" max="0.99" step="0.01" value="${S.acc}" id="sm-acc" />` : ""}` : ""}
      </div>
      <div class="demo-block"><label class="demo-label">${T("信息结构说明", "What the information structure means")}</label>
        <div class="demo-log">
          <div>${S.types ? T("开了类型：第 ④ 步会出现两张矩阵（每种类型一张），第 ⑤ 步算贝叶斯最优反应（阶段 4.1）。", "Types on: Step ④ shows two matrices (one per type) and Step ⑤ computes Bayesian best responses (Stage 4.1).") : T("没有类型：所有收益是共同知识，直接求纳什 / 逆向归纳。", "No types: all payoffs are common knowledge; solve Nash / backward induction directly.")}</div>
          ${S.types && S.signal ? `<div>${T(`看到“指向类型 1”的信号后，后验 P(类型 1) = ${posterior(S.prior, S.acc, 0).toFixed(2)}；看到“指向类型 2”的信号后 = ${posterior(S.prior, S.acc, 1).toFixed(2)}（贝叶斯法则）。`, `After a signal pointing to Type 1, posterior P(Type 1) = ${posterior(S.prior, S.acc, 0).toFixed(2)}; after one pointing to Type 2, ${posterior(S.prior, S.acc, 1).toFixed(2)} (Bayes' rule).`)}</div>` : ""}
          <div>${T("反向问题：<b>他知道我知道的吗</b>？你清楚自己的成本，不代表对手清楚——知识的诅咒。", "Reverse question: <b>do they know what I know</b>? You know your own costs; the rival may not — the curse of knowledge.")}</div>
        </div></div></div>`;
  }
  function matrixHTML(t) {
    const M = S.M[t], { brA, brB } = bestResponses(M), ne = pureNE(M);
    const cell = (r, c) => { const isNE = ne.some(([a, b]) => a === r && b === c); return `<td class="${isNE && S.timing === "sim" && !S.types ? "hl" : ""} ${brA[r][c] ? "br" : ""} ${brB[r][c] ? "br2" : ""}"><input class="pm-in" data-t="${t}" data-r="${r}" data-c="${c}" data-p="0" value="${fmt(M[r][c][0])}" />, <input class="pm-in" data-t="${t}" data-r="${r}" data-c="${c}" data-p="1" value="${fmt(M[r][c][1])}" /></td>`; };
    return `<table class="pm"><tr><th></th>${Array.from({ length: S.nB }, (_, c) => `<th><span class="p2">${nameB()}</span>: ${bName(c)}</th>`).join("")}</tr>
      ${Array.from({ length: S.nA }, (_, r) => `<tr><th><span class="p1">${nameA()}</span>: ${aName(r)}</th>${Array.from({ length: S.nB }, (_, c) => cell(r, c)).join("")}</tr>`).join("")}</table>`;
  }
  function renderPayoffs() {
    return `<div class="demo-block"><label class="demo-label">${T(`收益矩阵（前一个数是 ${nameA()} 的，后一个是 ${nameB()} 的；先排序再填数——序数够用就别装精确）`, `Payoff matrix (first number is ${nameA()}'s, second is ${nameB()}'s; rank first, then fill in — ordinal is enough, don't fake precision)`)}</label>
      ${S.types ? `<div class="demo-meta"><b>${S.typeLabels[0]}</b>${T("（先验 ", " (prior ")}${S.prior.toFixed(2)})</div>` : ""}${matrixHTML(0)}
      ${S.types ? `<div class="demo-meta"><b>${S.typeLabels[1]}</b>${T("（先验 ", " (prior ")}${(1 - S.prior).toFixed(2)})</div>${matrixHTML(1)}` : ""}
      <div class="pm-legend"><span><i style="background:var(--blue)"></i>${nameA()} ${T("的最优反应", "best response")}</span><span><i style="background:var(--red)"></i>${nameB()} ${T("的最优反应", "best response")}</span>${S.timing === "sim" && !S.types ? `<span><i style="background:var(--orange);border-radius:2px"></i>${T("纯策略纳什均衡", "Pure Nash equilibrium")}</span>` : ""}</div>
      <div class="demo-meta">${T("反向问题：如果这个人要的不是钱，他要的是什么？声誉（阶段 3.3）、公平（9.1）、“别失去”（8.2）都能改数字。", "Reverse question: if this person is not chasing money, what are they chasing? Reputation (Stage 3.3), fairness (9.1), “don't lose it” (8.2) all change the numbers.")}</div></div>`;
  }
  function renderSolve() {
    const M0 = S.M[0], M1 = S.M[1];
    const base = predict(M0, M1);
    const lines = [];
    const dA = dominatedA(M0), dB = dominatedB(M0);
    lines.push(dA.length ? `<div>${nameA()}${T("：", ": ")}${dA.map(([d, by]) => `<b>${aName(d)}</b> ${T("被", "is strictly dominated by")} <b>${aName(by)}</b>${T(" 严格占优", "")}`).join(T("；", "; "))}${T("——先删掉。", " — delete it first.")}</div>` : `<div>${nameA()}${T("：没有被占优的行动。", ": no dominated action.")}</div>`);
    lines.push(dB.length ? `<div>${nameB()}${T("：", ": ")}${dB.map(([d, by]) => `<b>${bName(d)}</b> ${T("被", "is strictly dominated by")} <b>${bName(by)}</b>${T(" 严格占优", "")}`).join(T("；", "; "))}${S.types ? T("（类型 1 矩阵）", " (Type 1 matrix)") : ""}</div>` : `<div>${nameB()}${T("：没有被占优的行动。", ": no dominated action.")}${S.types ? T("（类型 1 矩阵）", " (Type 1 matrix)") : ""}</div>`);
    if (!S.types) {
      if (S.timing === "sim") { const ne = pureNE(M0); lines.push(ne.length ? `<div class="ok">${T("纯策略纳什均衡", "Pure Nash equilibrium")}${ne.length > 1 ? ` (${ne.length})` : ""}${T("：", ": ")}<b>${ne.map(([r, c]) => cellName(r, c) + ` = (${fmt(M0[r][c][0])}, ${fmt(M0[r][c][1])})`).join(T("；", "; "))}</b></div>` : `<div class="warn">${T("没有纯策略均衡——去阶段 16.2 算混合策略。", "No pure equilibrium — compute the mixed strategy in Stage 16.2.")}</div>`); if (ne.length > 1) lines.push(`<div class="warn">${T("多重均衡：结果取决于聚焦点、先动或承诺——切到“序贯”看看谁先动会怎样。", "Multiple equilibria: the outcome depends on focal points, first moves or commitment — switch to sequential and see what moving first does.")}</div>`); }
      else { const s = seqSolve(M0); lines.push(`<div class="ok">${T("逆向归纳", "Backward induction")}${T("：", ": ")}${Array.from({ length: S.nA }, (_, r) => `${aName(r)} → ${bName(s.resp[r])} (${fmt(M0[r][s.resp[r]][0])})`).join(T("；", "; "))}${T("。", ".")} ${nameA()}${T(" 选 ", " → ")}<b>${s.ties.map(aName).join(T(" 或 ", " or "))}</b>${T("，结果 ", ", outcome ")}<b>${s.ties.map((r) => cellName(r, s.resp[r]) + ` = (${fmt(M0[r][s.resp[r]][0])}, ${fmt(M0[r][s.resp[r]][1])})`).join(T(" 或 ", " or "))}</b>${s.ties.length > 1 ? T("（平局：玩家 1 无差异，结果由更细的收益决定）", " (tie: Player 1 is indifferent; finer payoffs decide)") : ""}</div>`); }
    } else if (S.timing === "seq") {
      const b = bayesSeq(M0, M1, S.prior);
      lines.push(`<div class="ok">${T("贝叶斯逆向归纳：每种类型对每行最优反应，", "Bayesian backward induction: each type best-responds to each row; ")}${nameA()} ${T("按先验算期望：", "takes expectations under the prior: ")}${b.eu.map((v, r) => `${aName(r)} = ${v.toFixed(2)}`).join(T("；", "; "))}${T("。选 ", ". Picks ")}<b>${aName(b.r)}</b>${T("；", "; ")}${S.typeLabels[0]} → ${bName(b.c0)}${T("，", ", ")}${S.typeLabels[1]} → ${bName(b.c1)}</div>`);
      if (S.signal) { for (const sig of [0, 1]) { const post = posterior(S.prior, S.acc, sig); const bs = bayesSeq(M0, M1, post); lines.push(`<div>${T(`信号指向 ${S.typeLabels[sig]}（后验 ${post.toFixed(2)}）→ `, `Signal points to ${S.typeLabels[sig]} (posterior ${post.toFixed(2)}) → `)}${nameA()}${T(" 选 ", " → ")}<b>${aName(bs.r)}</b>${bs.r !== b.r ? T("——信号改变了决定。", " — the signal changes the decision.") : ""}</div>`); } }
    } else {
      const list = bayesSim(M0, M1, S.prior);
      lines.push(list.length ? `<div class="ok">${T("纯策略贝叶斯纳什均衡", "Pure Bayesian Nash equilibrium")}${T("：", ": ")}${list.map((b) => `<b>${aName(b.r)}</b>${T("；", "; ")}${S.typeLabels[0]} → ${bName(b.c0)}${T("，", ", ")}${S.typeLabels[1]} → ${bName(b.c1)}${T("（期望 ", " (EU ")}${b.eu.toFixed(2)})`).join(T(" 或 ", " or "))}</div>` : `<div class="warn">${T("没有纯策略贝叶斯均衡——类型间的最优反应互相冲突，需要混合策略。", "No pure Bayesian equilibrium — best responses across types conflict; a mixed strategy is needed.")}</div>`);
      if (S.signal && list.length) { for (const sig of [0, 1]) { const post = posterior(S.prior, S.acc, sig); const b = list[0]; let best = 0, bv = -Infinity; for (let r = 0; r < S.nA; r++) { const v = post * M0[r][b.c0][0] + (1 - post) * M1[r][b.c1][0]; if (v > bv) { bv = v; best = r; } } lines.push(`<div>${T(`信号指向 ${S.typeLabels[sig]}（后验 ${post.toFixed(2)}）→ 固定各类型的反应，`, `Signal points to ${S.typeLabels[sig]} (posterior ${post.toFixed(2)}) → holding each type's response fixed, `)}${nameA()}${T(" 选 ", " → ")}<b>${aName(best)}</b></div>`); } }
    }
    // 压力测试
    const { l1, la, rp, l1ch, lach, rpch, sens } = sensitivity(base);
    const cellOpts = (sel) => Array.from({ length: S.nA }, (_, r) => Array.from({ length: S.nB }, (_, c) => `<option value="${r},${c}" ${sel[0] === r && sel[1] === c ? "selected" : ""}>${cellName(r, c)}</option>`).join("")).join("");
    const SEL = 'style="padding:5px 8px;border:1px solid var(--line);border-radius:6px;background:var(--surface-2);color:var(--ink);font:inherit;font-size:13px;max-width:100%"';
    const cls = S.classified;
    const html = `
      <div class="demo-grid">
        <div class="demo-block"><label class="demo-label">${T("求解（占优 → 纳什 / 逆向归纳 / 贝叶斯）", "Solve (dominance → Nash / backward induction / Bayesian)")}</label><div class="demo-log">${lines.join("")}</div></div>
        <div class="demo-block"><label class="demo-label">${T("压力测试：答案取决于哪条假设？", "Stress tests: which assumption is the answer hanging on?")}</label>
          <div class="demo-log">
            <div class="${l1ch ? "bad" : "ok"}"><b>${T("1 级推理对手", "Level-1 opponent")}</b>${T("：", ": ")}${nameB()} ${T("对均匀随机的", "best-responds to a uniformly random")} ${nameA()} ${T("最优反应，再由", "; then")} ${nameA()} ${T("最优反应 → ", "best-responds → ")}${l1.label}${T("。", ".")} ${l1ch ? T("<b>答案变了</b>（阶段 9.3）。", "<b>Answer changed</b> (Stage 9.3).") : T("答案不变。", "Answer unchanged.")}</div>
            <div class="${lach ? "bad" : "ok"}"><b>${T("损失厌恶", "Loss aversion")}</b>${T("：", ": ")}${T("以参照格为基准，损失放大 λ 倍后 → ", "losses relative to the reference cell scaled by λ → ")}${la.label}${T("。", ".")} ${lach ? T("<b>答案变了</b>（阶段 8.2）。", "<b>Answer changed</b> (Stage 8.2).") : T("答案不变。", "Answer unchanged.")}</div>
            <div class="demo-row"><span>λ = <b id="sm-lam-v">${S.lambda.toFixed(2)}</b></span><input class="demo-slider" style="max-width:180px" type="range" min="1" max="3" step="0.05" value="${S.lambda}" id="sm-lam" /><span>${T("参照格", "Reference cell")}</span><select id="sm-ref" ${SEL}>${cellOpts(S.ref)}</select></div>
            <div class="${rpch ? "bad" : rp.sustainable || rp.alreadyNE ? "ok" : "warn"}"><b>${T("重复博弈", "Repeat this game")}</b>${T("：", ": ")}${rp.alreadyNE ? T("目标格本来就是均衡，不需要未来的影子。", "The target cell is already an equilibrium; no shadow of the future needed.") : rp.dstar === Infinity ? T("惩罚不比合作差，冷酷触发没有牙齿。", "Punishment is no worse than cooperation — grim trigger has no teeth.") : T(`维持 ${cellName(S.coop[0], S.coop[1])} 需要 δ ≥ ${rp.dstar.toFixed(2)}（偏离多赚 ${fmt(Math.max(rp.gainA, rp.gainB))}，之后每期少赚 ${fmt(Math.min(rp.lossA, rp.lossB))}）；当前 δ = ${S.delta.toFixed(2)} → ${rp.sustainable ? "<b>撑得住</b>" : "撑不住"}。`, `Sustaining ${cellName(S.coop[0], S.coop[1])} needs δ ≥ ${rp.dstar.toFixed(2)} (deviation gains ${fmt(Math.max(rp.gainA, rp.gainB))}, then loses ${fmt(Math.min(rp.lossA, rp.lossB))} per period); current δ = ${S.delta.toFixed(2)} → ${rp.sustainable ? "<b>sustainable</b>" : "not sustainable"}.`)} ${rpch ? T("<b>答案变了</b>（阶段 3.1）。", "<b>Answer changed</b> (Stage 3.1).") : ""}</div>
            <div class="demo-row"><span>δ = <b id="sm-del-v">${S.delta.toFixed(2)}</b></span><input class="demo-slider" style="max-width:180px" type="range" min="0" max="0.99" step="0.01" value="${S.delta}" id="sm-del" /><span>${T("目标格", "Target cell")}</span><select id="sm-coop" ${SEL}>${cellOpts(S.coop)}</select></div>
          </div></div>
      </div>
      <div class="demo-block">
        <div class="demo-btns"><button class="demo-btn" id="sm-classify">${T("识别博弈类型 + 建议杠杆", "Classify the game + suggest levers")}</button><button class="demo-btn" id="sm-export">${T("导出一页纸模型", "Export the one-page model")}</button><button class="demo-btn" id="sm-copy" style="display:none">${T("复制", "Copy")}</button></div>
        ${cls ? `<div class="demo-log"><div><b>${typeName(cls.type)}</b>${T("——", " — ")}${cls.rationale}</div><div class="ok">${T("杠杆：", "Levers: ")}${cls.lever}</div></div>` : ""}
        <div class="demo-out" id="sm-out" style="display:none;white-space:pre-wrap;word-break:normal"></div>
      </div>`;
    return { html, base, sens, cls };
  }
  function esc(s) { return String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); }

  function exportText(base, sens, cls) {
    const pl = S.players.filter(Boolean).concat(S.nature ? [T("自然", "Nature")] : []).join(T("、", ", "));
    const acts = `${nameA()}: ${Array.from({ length: S.nA }, (_, r) => aName(r)).join(" / ")}${T("；", "; ")}${nameB()}: ${Array.from({ length: S.nB }, (_, c) => bName(c)).join(" / ")}`;
    const timing = S.timing === "sim" ? T("同时行动", "simultaneous") : `${nameA()} ${T("先动", "moves first")}`;
    const info = S.types ? T(`${nameB()} 有私人类型（${S.typeLabels[0]} / ${S.typeLabels[1]}，先验 ${S.prior.toFixed(2)}）${S.signal ? `；${nameA()} 观察到准确率 ${S.acc.toFixed(2)} 的信号` : ""}`, `${nameB()} has a private type (${S.typeLabels[0]} / ${S.typeLabels[1]}, prior ${S.prior.toFixed(2)})${S.signal ? `; a signal of accuracy ${S.acc.toFixed(2)} is observed by ${nameA()}` : ""}`) : T("完全信息（收益是共同知识）", "complete information (payoffs are common knowledge)");
    const mat = (t) => Array.from({ length: S.nA }, (_, r) => `  ${aName(r)}: ` + Array.from({ length: S.nB }, (_, c) => `${bName(c)} (${fmt(S.M[t][r][c][0])}, ${fmt(S.M[t][r][c][1])})`).join("  ")).join("\n");
    const c = cls || classify();
    return [
      T("一页纸模型", "ONE-PAGE MODEL"),
      `${T("① 玩家", "① Players")}${T("：", ": ")}${pl}`,
      `${T("② 行动", "② Actions")}${T("：", ": ")}${acts}${T("；时序：", "; timing: ")}${timing}`,
      `${T("③ 信息", "③ Information")}${T("：", ": ")}${info}`,
      `${T("④ 收益", "④ Payoffs")}${T("（", " (")}${nameA()}, ${nameB()}${T("）", ")")}${S.types ? `\n ${S.typeLabels[0]}:` : ""}\n${mat(0)}${S.types ? `\n ${S.typeLabels[1]}:\n${mat(1)}` : ""}`,
      `${T("⑤ 求解", "⑤ Solve")}${T("：", ": ")}${base.label}`,
      `${T("结构", "Structure")}${T("：", ": ")}${typeName(c.type)}${T("；杠杆：", "; levers: ")}${c.lever}`,
      `${T("压力测试", "Stress tests")}${T("：", ": ")}${sens}/3 ${T("项翻转了答案", "flipped the answer")}${sens >= 2 ? T("——模型还没建完，回到翻转所指的那一步。", " — the model is not done; go back to the step each flip points at.") : ""}`,
      `${T("假设账本", "Assumption ledger")}${T("：", ": ")}${T("1) 玩家 2 的收益排序正确？ 2) 时序与可逆性判断正确？ 3) 他知道我知道的吗？", "1) Is Player 2's payoff ranking right? 2) Are timing and reversibility right? 3) Do they know what I know?")}`,
      `${T("什么会改变我的想法", "What would change my mind")}${T("：", ": ")}${T("（填一个可观察事件）", "(fill in one observable event)")}`,
    ].join("\n");
  }

  // ---------- 渲染与事件 ----------
  function paintStats(base, sens, cls) {
    q("#sm-st-eq").textContent = base.label;
    const c = cls || classify();
    q("#sm-st-type").textContent = typeName(c.type);
    const sv = q("#sm-st-sens"); sv.textContent = `${sens}/3`; sv.className = "v " + (sens === 0 ? "pos" : sens === 1 ? "acc" : "neg");
    q("#sm-st-lever").textContent = c.lever;
  }
  function paint() {
    root.querySelectorAll("#sm-tabs button").forEach((b) => b.classList.toggle("on", +b.dataset.tab === S.tab));
    let res;
    if (S.tab === 0) panel.innerHTML = renderPlayers();
    else if (S.tab === 1) panel.innerHTML = renderActions();
    else if (S.tab === 2) panel.innerHTML = renderInfo();
    else if (S.tab === 3) panel.innerHTML = renderPayoffs();
    else { res = renderSolve(); panel.innerHTML = res.html; }
    if (!res) { const base = predict(S.M[0], S.M[1]); paintStats(base, sensitivity(base).sens, S.classified); }
    else paintStats(res.base, res.sens, res.cls);
    bind(res);
  }
  function bind(res) {
    panel.querySelectorAll("[data-player]").forEach((i) => i.addEventListener("change", () => { S.players[+i.dataset.player] = i.value.trim(); paint(); }));
    panel.querySelector("#sm-nature")?.addEventListener("click", () => { S.nature = !S.nature; paint(); });
    panel.querySelectorAll("[data-n]").forEach((b) => b.addEventListener("click", () => { if (b.dataset.n === "A") S.nA = +b.dataset.v; else S.nB = +b.dataset.v; S.ref = [0, 0]; S.coop = [Math.min(S.coop[0], S.nA - 1), Math.min(S.coop[1], S.nB - 1)]; S.classified = null; paint(); }));
    panel.querySelectorAll("[data-act]").forEach((i) => i.addEventListener("change", () => { (i.dataset.act === "A" ? S.actA : S.actB)[+i.dataset.i] = i.value.trim(); paint(); }));
    panel.querySelector("#sm-swap")?.addEventListener("click", () => {
      [S.players[0], S.players[1]] = [S.players[1], S.players[0]]; [S.actA, S.actB] = [S.actB, S.actA]; [S.nA, S.nB] = [S.nB, S.nA];
      S.M = S.M.map((M) => [0, 1, 2].map((r) => [0, 1, 2].map((c) => [M[c][r][1], M[c][r][0]])));
      S.ref = [S.ref[1], S.ref[0]]; S.coop = [S.coop[1], S.coop[0]]; S.classified = null; paint();
    });
    panel.querySelectorAll("#sm-timing button").forEach((b) => b.addEventListener("click", () => { S.timing = b.dataset.t; S.classified = null; paint(); }));
    panel.querySelector("#sm-types")?.addEventListener("click", () => { S.types = !S.types; if (!S.types) S.signal = false; S.classified = null; paint(); });
    panel.querySelector("#sm-signal")?.addEventListener("click", () => { S.signal = !S.signal; paint(); });
    panel.querySelectorAll("[data-tl]").forEach((i) => i.addEventListener("change", () => { S.typeLabels[+i.dataset.tl] = i.value.trim() || S.typeLabels[+i.dataset.tl]; paint(); }));
    panel.querySelector("#sm-prior")?.addEventListener("input", (e) => { S.prior = +e.target.value; q("#sm-prior-v").textContent = S.prior.toFixed(2); });
    panel.querySelector("#sm-prior")?.addEventListener("change", () => paint());
    panel.querySelector("#sm-acc")?.addEventListener("input", (e) => { S.acc = +e.target.value; q("#sm-acc-v").textContent = S.acc.toFixed(2); });
    panel.querySelector("#sm-acc")?.addEventListener("change", () => paint());
    panel.querySelectorAll("input.pm-in").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value); const { t, r, c, p } = inp.dataset;
      if (!isFinite(v)) { inp.value = fmt(S.M[+t][+r][+c][+p]); return; }
      S.M[+t][+r][+c][+p] = v; S.classified = null;
      root.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active")); paint();
    }));
    panel.querySelector("#sm-lam")?.addEventListener("input", (e) => { S.lambda = +e.target.value; q("#sm-lam-v").textContent = S.lambda.toFixed(2); });
    panel.querySelector("#sm-lam")?.addEventListener("change", () => paint());
    panel.querySelector("#sm-del")?.addEventListener("input", (e) => { S.delta = +e.target.value; q("#sm-del-v").textContent = S.delta.toFixed(2); });
    panel.querySelector("#sm-del")?.addEventListener("change", () => paint());
    panel.querySelector("#sm-ref")?.addEventListener("change", (e) => { S.ref = e.target.value.split(",").map(Number); paint(); });
    panel.querySelector("#sm-coop")?.addEventListener("change", (e) => { S.coop = e.target.value.split(",").map(Number); paint(); });
    panel.querySelector("#sm-classify")?.addEventListener("click", () => { S.classified = classifyNoted(); paint(); });
    panel.querySelector("#sm-export")?.addEventListener("click", () => {
      const base = predict(S.M[0], S.M[1]); const out = q("#sm-out"); out.style.display = "block"; out.textContent = exportText(base, sensitivity(base).sens, S.classified); q("#sm-copy").style.display = "";
    });
    panel.querySelector("#sm-copy")?.addEventListener("click", () => {
      const txt = q("#sm-out").textContent; const btn = q("#sm-copy");
      const done = () => { btn.textContent = T("已复制", "Copied"); setTimeout(() => { btn.textContent = T("复制", "Copy"); }, 1500); };
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).then(done, done); else { const r = document.createRange(); r.selectNodeContents(q("#sm-out")); const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r); done(); }
    });
  }
  root.querySelectorAll("#sm-tabs button").forEach((b) => b.addEventListener("click", () => { S.tab = +b.dataset.tab; paint(); }));
  root.querySelectorAll("[data-preset]").forEach((b) => b.addEventListener("click", () => {
    load(b.dataset.preset); root.querySelectorAll("[data-preset]").forEach((x) => x.classList.toggle("active", x === b)); paint();
  }));
  paint();
}
