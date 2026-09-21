// 交互演示：机制审计工具——从库里挑一个机制（二价/一价/GSP/VCG 公共品/延迟接受/张贴价/推荐奖金/二次方资助/多数投票），
// 用蒙特卡洛模拟跑五项测试：激励相容（搜索有利可图的谎言）、参与（最差类型的效用 vs 外部选择）、效率（实际福利/第一最优）、
// 预算（期望转移支付）、稳健（换分布 / 两人串通 / 女巫分身）。输出记分卡、五条得分条、测试日志；支持两机制并排对比。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "mck-";

  // ---------- 随机数（可复现） ----------
  function makeRng(seed) {
    let a = seed >>> 0;
    return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  let seed = 20260920;

  // ---------- 价值分布（0–100） ----------
  const DISTS = {
    uniform: { name: T("均匀 0–100", "Uniform 0–100"), draw: (u) => 100 * u, q: (p) => 100 * p },
    skewed:  { name: T("偏低（多数人估值低）", "Skewed low (most values small)"), draw: (u) => 100 * u * u, q: (p) => 100 * p * p },
    bimodal: { name: T("双峰（两类人）", "Bimodal (two camps)"), draw: (u) => (u < 0.5 ? 60 * u : 70 + (u - 0.5) * 60), q: (p) => (p < 0.5 ? 60 * p : 70 + (p - 0.5) * 60) },
  };
  const altDist = (d) => (d === "uniform" ? "skewed" : "uniform");

  const fmt = (x, d = 1) => (Math.abs(x) < 1e-9 ? "0" : x.toFixed(d));
  const pct = (x) => fmt(100 * x, 0) + "%";
  const perms3 = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  const grid = (lo, hi, k) => Array.from({ length: k + 1 }, (_, i) => lo + (hi - lo) * i / k);

  // ---------- 机制库 ----------
  // 每个机制：draw(rng, ctx) → {types, env}；base(t, i, ctx) → 报告；run(reports, ctx, env) → 结果；
  // util(i, t, out, ctx) → 效用；welfare(types, out, ctx) / fb(types, ctx, env)；transfers(out) → 流向设计者的净支付；
  // outside(i, types, ctx, env) → 不参与时的效用；devs(t, ctx) → 备选报告；coalition / sybil → {gain, note}
  const scalarDraw = (M) => (rng, ctx) => ({ types: Array.from({ length: ctx.n }, () => DISTS[ctx.dist].draw(rng())), env: M && M.envDraw ? M.envDraw(rng, ctx) : null });
  const scalarDevs = (t) => grid(0, 120, 20).concat([t]);
  const scalarQuantTypes = (ctx) => [0.3, 0.6, 0.9].map((p) => DISTS[ctx.dist].q(p));

  const MECHS = {};

  // 1. 二价拍卖
  MECHS.spa = {
    name: T("二价拍卖", "Second-price auction"), money: true, useReserve: true,
    desc: T("单物品，出价最高者得，付第二高价（或保留价）。", "One item; highest bid wins and pays the second-highest bid (or the reserve)."),
    draw: scalarDraw(), base: (t) => t, devs: scalarDevs, icTypes: scalarQuantTypes,
    run(reports, ctx) {
      let w = -1, best = -1, second = -1;
      reports.forEach((b, i) => { if (b > best) { second = best; best = b; w = i; } else if (b > second) second = b; });
      if (best < ctx.reserve) return { winner: -1, pay: 0 };
      return { winner: w, pay: Math.max(second, ctx.reserve) };
    },
    util: (i, t, out) => (out.winner === i ? t - out.pay : 0),
    welfare: (types, out) => (out.winner >= 0 ? types[out.winner] : 0),
    fb: (types) => Math.max(...types),
    transfers: (out) => out.pay,
    outside: () => 0,
    budget: (avg) => ({ st: "part", text: T("盈余 " + fmt(avg) + " 流向卖家——卖家就是设计者时没问题，想退还给参与者就不行。", "Surplus of " + fmt(avg) + " goes to the seller — fine when the seller is the designer, impossible to refund to participants.") }),
    coalition: "gridPair", sybil: "clones",
  };

  // 2. 一价拍卖
  MECHS.fpa = {
    name: T("一价拍卖", "First-price auction"), money: true, useReserve: true,
    desc: T("单物品，出价最高者得，付自己的出价。基准行为不是说真话，而是均衡压价 v·(n−1)/n。", "One item; highest bid wins and pays its own bid. The baseline is not truth but the equilibrium shade v·(n−1)/n."),
    draw: scalarDraw(),
    base: (t, i, ctx) => (t < ctx.reserve ? 0 : Math.max(ctx.reserve, t * (ctx.n - 1) / ctx.n)),
    devs: scalarDevs, icTypes: scalarQuantTypes,
    run(reports, ctx) {
      let w = -1, best = -1;
      reports.forEach((b, i) => { if (b > best) { best = b; w = i; } });
      if (best < ctx.reserve || best <= 0) return { winner: -1, pay: 0 };
      return { winner: w, pay: best };
    },
    util: (i, t, out) => (out.winner === i ? t - out.pay : 0),
    welfare: (types, out) => (out.winner >= 0 ? types[out.winner] : 0),
    fb: (types) => Math.max(...types),
    transfers: (out) => out.pay,
    outside: () => 0,
    budget: (avg) => ({ st: "part", text: T("盈余 " + fmt(avg) + " 流向卖家（收入等价：与二价拍卖期望相同）。", "Surplus of " + fmt(avg) + " goes to the seller (revenue equivalence: same expectation as second-price).") }),
    coalition: "gridPair", sybil: "clones",
    note: T("均衡压价公式按均匀分布推导；换分布后它不再是精确均衡——这正是稳健测试要看的。", "The shading formula is derived for uniform values; under another distribution it is no longer the exact equilibrium — which is what the robustness test probes."),
  };

  // 3. GSP 广告拍卖
  const CTR = [10, 5];
  MECHS.gsp = {
    name: T("GSP 广告拍卖", "GSP ad auction"), money: true, useReserve: true, useQuality: true,
    desc: T("两个广告位（10 次与 5 次点击）。按 出价×质量分 排序，第 i 位每次点击付 下一位的出价×质量分 ÷ 自己的质量分。", "Two slots (10 and 5 clicks). Rank by bid × quality; slot i pays per click the next bidder's bid × quality ÷ own quality."),
    envDraw: (rng, ctx) => ({ q: Array.from({ length: ctx.n }, () => (ctx.quality ? 0.6 + 0.8 * rng() : 1)) }),
    draw(rng, ctx) { return { types: Array.from({ length: ctx.n }, () => DISTS[ctx.dist].draw(rng())), env: this.envDraw(rng, ctx) }; },
    base: (t) => t, devs: scalarDevs, icTypes: scalarQuantTypes,
    run(reports, ctx, env) {
      const q = env.q;
      const order = reports.map((b, i) => i).filter((i) => reports[i] >= ctx.reserve).sort((a, b) => reports[b] * q[b] - reports[a] * q[a]);
      const slot = new Array(reports.length).fill(-1), price = new Array(reports.length).fill(0);
      for (let s = 0; s < CTR.length && s < order.length; s++) {
        const i = order[s], nx = order[s + 1];
        slot[i] = s; price[i] = Math.max(ctx.reserve, nx !== undefined ? reports[nx] * q[nx] / q[i] : 0);
      }
      return { slot, price, q };
    },
    util: (i, t, out) => (out.slot[i] >= 0 ? (t - out.price[i]) * CTR[out.slot[i]] * out.q[i] : 0),
    welfare: (types, out) => types.reduce((s, v, i) => s + (out.slot[i] >= 0 ? v * CTR[out.slot[i]] * out.q[i] : 0), 0),
    fb(types, ctx, env) { const ord = types.map((v, i) => i).sort((a, b) => types[b] * env.q[b] - types[a] * env.q[a]); return CTR.reduce((s, c, k) => s + (ord[k] !== undefined ? types[ord[k]] * env.q[ord[k]] * c : 0), 0); },
    transfers: (out) => out.slot.reduce((s, sl, i) => s + (sl >= 0 ? out.price[i] * CTR[sl] * out.q[i] : 0), 0),
    outside: () => 0,
    budget: (avg) => ({ st: "ok", text: T("卖家付给平台 " + fmt(avg) + "，无赤字；平台就是设计者。", "Sellers pay the platform " + fmt(avg) + "; no deficit, and the platform is the designer.") }),
    coalition: "gridPair", sybil: "clones",
  };

  // 4. VCG 公共品（净价值 −50..50，克拉克枢纽税）
  MECHS.vcg = {
    name: T("VCG 公共品", "VCG public good"), money: true,
    desc: T("n 个居民决定是否修路，各自的净价值 = 抽样值 − 50。总和 > 0 就修；改变结果的“枢纽者”付他给别人造成的损害。", "n residents decide on a road; net value = draw − 50. Build if the sum > 0; a pivotal resident pays the harm imposed on the others."),
    draw: (rng, ctx) => ({ types: Array.from({ length: ctx.n }, () => DISTS[ctx.dist].draw(rng()) - 50), env: null }),
    base: (t) => t, devs: () => grid(-60, 60, 20), icTypes: (ctx) => [0.3, 0.6, 0.9].map((p) => DISTS[ctx.dist].q(p) - 50),
    run(reports) {
      const S = reports.reduce((a, b) => a + b, 0), build = S > 0;
      const tax = reports.map((r) => { const others = S - r; return (others > 0) !== build ? Math.abs(others) : 0; });
      return { build, tax };
    },
    util: (i, t, out) => (out.build ? t : 0) - out.tax[i],
    welfare: (types, out) => (out.build ? types.reduce((a, b) => a + b, 0) : 0),
    fb: (types) => Math.max(0, types.reduce((a, b) => a + b, 0)),
    transfers: (out) => out.tax.reduce((a, b) => a + b, 0),
    outside(i, types) { const others = types.reduce((a, b, k) => a + (k === i ? 0 : b), 0); return others > 0 ? types[i] : 0; },
    budget: (avg) => ({ st: avg > 0.5 ? "part" : "ok", text: T("期望税收 " + fmt(avg) + "——不能退给任何居民（退给谁谁就想改报价），只能烧掉或交给外人。格林–拉丰：效率 + 占优 IC + 预算平衡不可兼得。", "Expected tax " + fmt(avg) + " — refundable to no resident (whoever gets it wants to misreport); burn it or hand it to an outsider. Green–Laffont: efficiency + DSIC + budget balance cannot coexist.") }),
    coalition: "gridPairVcg", sybil: "splitVcg",
  };

  // 5. 延迟接受匹配（申请方提议，3 个团队）
  MECHS.da = {
    name: T("延迟接受匹配", "Deferred acceptance"), money: false, fixedN: [3, 6],
    desc: T("n 名工程师申请 3 个团队（名额 = ⌈n/3⌉），工程师提交排序，团队有优先序；工程师方提议的延迟接受算法。", "n engineers apply to 3 teams (capacity ⌈n/3⌉); engineers submit rankings, teams have priorities; engineer-proposing deferred acceptance."),
    draw: (rng, ctx) => ({
      types: Array.from({ length: ctx.n }, () => [0, 1, 2].map(() => DISTS[ctx.dist].draw(rng()))),
      env: { prio: [0, 1, 2].map(() => { const a = Array.from({ length: ctx.n }, (_, i) => i); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }), cap: Math.ceil(ctx.n / 3) },
    }),
    base: (t) => [0, 1, 2].sort((a, b) => t[b] - t[a]),
    devs: () => perms3.concat([[0], [1], [2], [0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1]]),
    icTypes: null,
    run(reports, ctx, env) {
      const n = reports.length, cap = env.caps || [env.cap, env.cap, env.cap];
      const rank = env.prio.map((p) => { const r = new Array(n); p.forEach((i, k) => { r[i] = k; }); return r; });
      const next = new Array(n).fill(0), held = [[], [], []], match = new Array(n).fill(-1);
      let free = Array.from({ length: n }, (_, i) => i), guard = 0;
      while (free.length && guard++ < 1000) {
        const nf = [];
        for (const i of free) {
          if (next[i] >= reports[i].length) continue;
          const t = reports[i][next[i]++];
          held[t].push(i); held[t].sort((a, b) => rank[t][a] - rank[t][b]);
          while (held[t].length > cap[t]) nf.push(held[t].pop());
        }
        free = nf;
      }
      held.forEach((h, t) => h.forEach((i) => { match[i] = t; }));
      return { match, rank };
    },
    util: (i, t, out) => (out.match[i] >= 0 ? t[out.match[i]] : 0),
    welfare: (types, out) => types.reduce((s, t, i) => s + (out.match[i] >= 0 ? t[out.match[i]] : 0), 0),
    fb(types, ctx, env) {
      const n = types.length, cap = env.cap; let best = 0;
      const rec = (i, cnt, acc) => { if (i === n) { if (acc > best) best = acc; return; } for (let t = 0; t < 3; t++) if (cnt[t] < cap) { cnt[t]++; rec(i + 1, cnt, acc + types[i][t]); cnt[t]--; } };
      rec(0, [0, 0, 0], 0); return best;
    },
    transfers: () => 0, outside: () => 0,
    budget: () => ({ st: "ok", text: T("没有货币，预算天然平衡。", "No money changes hands; balanced by construction.") }),
    coalition: "capacityDA", sybil: "na",
    note: T("对申请方防策略（Dubins–Freedman 1981、罗斯 1982）；稳定但未必帕累托最优。", "Strategy-proof for applicants (Dubins–Freedman 1981, Roth 1982); stable but not necessarily Pareto optimal."),
  };

  // 6. 张贴价
  MECHS.posted = {
    name: T("张贴价", "Posted price"), money: true, useReserve: true, reserveLabel: T("价格", "price"),
    desc: T("卖家挂一个价 p，愿付的买家中随机一位成交。“保留价”滑块就是 p（滑块为 0 时用默认价 40）。", "The seller posts a price p; one random buyer among those willing to pay gets the item. The reserve slider is p (a slider at 0 means the default price 40)."),
    draw: scalarDraw(), base: (t) => t, devs: scalarDevs, icTypes: scalarQuantTypes,
    envDraw: null,
    run(reports, ctx, env, rngPick) {
      const price = ctx.reserve > 0 ? ctx.reserve : 40;
      const ok = reports.map((b, i) => i).filter((i) => reports[i] >= price);
      if (!ok.length) return { winner: -1, pay: 0 };
      const k = Math.floor((rngPick !== undefined ? rngPick : 0.5) * ok.length);
      return { winner: ok[Math.min(k, ok.length - 1)], pay: price };
    },
    util: (i, t, out) => (out.winner === i ? t - out.pay : 0),
    welfare: (types, out) => (out.winner >= 0 ? types[out.winner] : 0),
    fb: (types) => Math.max(...types),
    transfers: (out) => out.pay,
    outside: () => 0,
    budget: (avg) => ({ st: "part", text: T("期望收入 " + fmt(avg) + " 归卖家。", "Expected revenue " + fmt(avg) + " goes to the seller.") }),
    coalition: "gridPair", sybil: "clones",
  };

  // 7. 推荐奖金
  const RB = { bonus: 20, fakeCost: 8, worth: 30 };
  MECHS.referral = {
    name: T("推荐奖金", "Referral bonus"), money: true,
    desc: T("每拉来一个新用户，平台付 20 元奖金；一个真实用户对平台值 30。用户可以花 8 元造一个假账号来领奖。类型 = 真实朋友数（0–3）。", "The platform pays a 20 bonus per referred user; a genuine user is worth 30 to it. A user can create a fake account for 8 to claim a bonus. Type = number of genuine friends (0–3)."),
    draw: (rng, ctx) => ({ types: Array.from({ length: ctx.n }, () => Math.round(DISTS[ctx.dist].draw(rng()) / 100 * 3)), env: null }),
    base: (t) => ({ real: t, fake: 0 }),
    devs: (t) => [0, 1, 2, 3].map((f) => ({ real: t, fake: f })),
    icTypes: () => [0, 1, 3],
    run: (reports) => ({ reports }),
    util: (i, t, out) => { const r = out.reports[i]; return RB.bonus * (r.real + r.fake) - RB.fakeCost * r.fake; },
    welfare: (types, out) => out.reports.reduce((s, r) => s + RB.worth * r.real - RB.fakeCost * r.fake, 0),
    fb: (types) => types.reduce((s, t) => s + RB.worth * t, 0),
    transfers: (out) => -out.reports.reduce((s, r) => s + RB.bonus * (r.real + r.fake), 0),
    outside: () => 0,
    budget: (avg) => ({ st: "part", text: T("平台每轮净支出 " + fmt(-avg) + "——这是有意的营销开支，但其中付给假账号的部分是纯浪费。", "The platform spends " + fmt(-avg) + " per round — intended marketing spend, but whatever goes to fake accounts is pure waste.") }),
    coalition: "mutualReferral", sybil: "fakes",
  };

  // 8. 二次方资助（V_i(F) = a_i·K·√F，F = (Σ√c)²，K = 40）
  const QF = { K: 40 };
  MECHS.qf = {
    name: T("二次方资助", "Quadratic funding"), money: true,
    desc: T("n 个捐赠者为一个公共项目出钱 c_i，项目总资金 F = (Σ√c_i)²，差额由匹配池补。捐赠者 i 从项目得到 a_i·40·√F，a_i = 估值/100。", "n donors contribute c_i to one public project; total funding F = (Σ√c_i)², the gap filled by a matching pool. Donor i gets a_i·40·√F from the project, a_i = value/100."),
    draw: scalarDraw(),
    base: (t) => Math.pow(t / 100 * QF.K / 2, 2),
    devs: () => grid(0, 500, 20), icTypes: scalarQuantTypes,
    run(reports) { const S = reports.reduce((s, c) => s + Math.sqrt(Math.max(0, c)), 0); return { c: reports, S, F: S * S }; },
    util: (i, t, out) => (t / 100) * QF.K * out.S - Math.max(0, out.c[i]),
    welfare: (types, out) => types.reduce((s, t) => s + (t / 100) * QF.K * out.S, 0) - out.F,
    fb(types) { const A = types.reduce((s, t) => s + t / 100, 0); return Math.pow(QF.K * A, 2) / 4; },
    transfers: (out) => -(out.F - out.c.reduce((s, c) => s + Math.max(0, c), 0)),
    outside: () => 0,
    budget: (avg) => ({ st: "part", text: T("匹配池每轮要补 " + fmt(-avg) + "——效率靠外部资金买来；池子谁出钱、出多少，就是设计者要回答的问题。", "The matching pool must add " + fmt(-avg) + " per round — efficiency is bought with outside money; who funds the pool, and how much, is the designer's question.") }),
    coalition: "gridPairQf", sybil: "splitQf",
  };

  // 9. 简单多数（相对多数）投票，3 个候选
  MECHS.vote = {
    name: T("多数投票", "Plurality vote"), money: false,
    desc: T("n 个选民、3 个候选方案（A 是小众方案：大家对它的估值打五折），每人对每个方案有一个估值；各投一票，票多者胜（平票随机）。", "n voters, 3 alternatives (A is a niche option: everyone values it at half), each voter values each one; one vote each, most votes wins (random tie-break)."),
    draw: (rng, ctx) => ({ types: Array.from({ length: ctx.n }, () => [0.5, 1, 1].map((m) => m * DISTS[ctx.dist].draw(rng()))), env: null }),
    base: (t) => t.indexOf(Math.max(...t)),
    devs: () => [0, 1, 2], icTypes: () => [[100, 95, 0], [100, 30, 0], [5, 100, 90]],
    run(reports, ctx, env, pick) { const c = [0, 0, 0]; reports.forEach((r) => { c[r]++; }); const mx = Math.max(...c), tied = [0, 1, 2].filter((k) => c[k] === mx); const w = tied[Math.min(tied.length - 1, Math.floor((pick === undefined ? 0 : pick) * tied.length))]; return { winner: w, counts: c }; },
    util: (i, t, out) => t[out.winner],
    welfare: (types, out) => types.reduce((s, t) => s + t[out.winner], 0),
    fb: (types) => Math.max(...[0, 1, 2].map((k) => types.reduce((s, t) => s + t[k], 0))),
    transfers: () => 0, outside: () => 0,
    budget: () => ({ st: "ok", text: T("没有货币。", "No money involved.") }),
    coalition: "gridPair", sybil: "clones",
    note: T("吉伯德–萨特斯维特：≥3 个候选时任何非独裁规则都可操纵。", "Gibbard–Satterthwaite: with 3+ alternatives every non-dictatorial rule is manipulable."),
  };

  // ---------- 通用模拟工具 ----------
  function ctxFor(mid, base) {
    const M = MECHS[mid], c = { ...base };
    if (M.fixedN) c.n = Math.max(M.fixedN[0], Math.min(M.fixedN[1], c.n));
    if (!M.useReserve) c.reserve = 0;
    return c;
  }
  function profile(M, ctx, rng) { return M.draw(rng, ctx); }
  function runProfile(M, ctx, prof, reports, rng) { return M.run(reports, ctx, prof.env, rng ? rng() : undefined); }
  const meanValue = (ctx) => { const D = DISTS[ctx.dist]; let s = 0; for (let i = 1; i <= 99; i++) s += D.q(i / 100); return s / 99; };

  // 期望效用（共同随机数）：参与者 i 的类型固定为 t、报告 r；其余人按同一批抽样与基准行为报告
  function EU(M, ctx, i, t, r, profs, pick) {
    let s = 0;
    for (let d = 0; d < profs.length; d++) {
      const prof = { types: profs[d].types.slice(), env: profs[d].env }; prof.types[i] = t;
      const reports = prof.types.map((tt, k) => (k === i ? r : M.base(tt, k, ctx)));
      s += M.util(i, t, M.run(reports, ctx, prof.env, pick[d]), ctx);
    }
    return s / profs.length;
  }
  const drawProfiles = (M, ctx, rng, k) => { const profs = [], pick = []; for (let d = 0; d < k; d++) { profs.push(profile(M, ctx, rng)); pick.push(rng()); } return { profs, pick }; };

  function testIC(M, ctx, rng) {
    const types = M.icTypes ? M.icTypes(ctx) : [0, 1, 2].map(() => profile(M, ctx, rng).types[0]);
    let worst = { gain: -Infinity };
    for (const t of types) {
      const { profs, pick } = drawProfiles(M, ctx, rng, 200);
      const base = M.base(t, 0, ctx), euBase = EU(M, ctx, 0, t, base, profs, pick);
      let best = { r: base, eu: euBase };
      for (const r of M.devs(t, ctx)) { const eu = EU(M, ctx, 0, t, r, profs, pick); if (eu > best.eu + 1e-9) best = { r, eu }; }
      const gain = best.eu - euBase;
      if (gain > worst.gain) worst = { gain, t, base, best: best.r, euBase };
    }
    return worst;
  }
  function testIR(M, ctx, rng) {
    const draws = 150;
    const types = M.icTypes ? M.icTypes(ctx) : [0, 1, 2].map(() => profile(M, ctx, rng).types[0]);
    let min = { diff: Infinity };
    for (const t of types) {
      let sIn = 0, sOut = 0;
      for (let d = 0; d < draws; d++) {
        const prof = profile(M, ctx, rng); prof.types[0] = t;
        const reports = prof.types.map((tt, k) => M.base(tt, k, ctx));
        sIn += M.util(0, t, runProfile(M, ctx, prof, reports, rng), ctx);
        sOut += M.outside(0, prof.types, ctx, prof.env);
      }
      const diff = (sIn - sOut) / draws;
      if (diff < min.diff) min = { diff, t, uIn: sIn / draws, uOut: sOut / draws };
    }
    return min;
  }
  function testEff(M, ctx, rng, draws = 500) {
    let w = 0, fb = 0, tr = 0;
    for (let d = 0; d < draws; d++) {
      const prof = profile(M, ctx, rng);
      const reports = prof.types.map((tt, k) => M.base(tt, k, ctx));
      const out = runProfile(M, ctx, prof, reports, rng);
      w += M.welfare(prof.types, out, ctx); fb += M.fb(prof.types, ctx, prof.env); tr += M.transfers(out);
    }
    return { eff: fb > 0 ? w / fb : 1, welfare: w / draws, fb: fb / draws, transfers: tr / draws };
  }

  // 两人串通：0 与 1 联合选择“策略”（类型 → 报告的函数），最大化两人期望效用之和（共同随机数）
  function pairGain(M, ctx, rng, strategies, draws = 60) {
    const { profs, pick } = drawProfiles(M, ctx, rng, draws);
    const joint = (S) => {
      let s = 0;
      for (let d = 0; d < draws; d++) {
        const prof = profs[d], t0 = prof.types[0], t1 = prof.types[1];
        const pair = S ? S.f(t0, t1, ctx) : [M.base(t0, 0, ctx), M.base(t1, 1, ctx)];
        const reports = prof.types.map((tt, k) => (k === 0 ? pair[0] : k === 1 ? pair[1] : M.base(tt, k, ctx)));
        const out = M.run(reports, ctx, prof.env, pick[d]);
        s += M.util(0, t0, out, ctx) + M.util(1, t1, out, ctx);
      }
      return s / draws;
    };
    const base = joint(null);
    let best = { v: base, S: null };
    for (const S of strategies) { const v = joint(S); if (v > best.v + 1e-9) best = { v, S }; }
    return { gain: best.v - base, label: best.S ? best.S.label : "" };
  }
  // 标量机制的串通策略：估值高的一方报 α·v，低的一方报 β·v
  const scaleStrats = (lo, hi, k, base) => {
    const out = [];
    for (const a of grid(lo, hi, k)) for (const b of grid(lo, hi, k)) out.push({
      label: T("高者报 " + fmt(a) + "×，低者报 " + fmt(b) + "×", "higher reports " + fmt(a) + "×, lower " + fmt(b) + "×"),
      f: (t0, t1, ctx) => { const hiIs0 = t0 >= t1; const r0 = (hiIs0 ? a : b) * (base ? base(t0, 0, ctx) : t0), r1 = (hiIs0 ? b : a) * (base ? base(t1, 1, ctx) : t1); return [r0, r1]; },
    });
    return out;
  };
  function testCoalition(M, ctx, rng, THR) {
    const kind = M.coalition;
    if (kind === "gridPair") {
      const strats = M === MECHS.vote
        ? [{ label: T("两人都投联盟合计估值最高的方案", "both vote for the coalition's joint favourite"), f: (t0, t1) => { const j = [0, 1, 2].reduce((b, k) => (t0[k] + t1[k] > t0[b] + t1[b] ? k : b), 0); return [j, j]; } }]
            .concat([0, 1, 2].map((a) => ({ label: T("两人都投 " + "ABC"[a], "both vote " + "ABC"[a]), f: () => [a, a] })))
        : scaleStrats(0, 1.2, 6, M === MECHS.fpa ? (t, i, c) => M.base(t, i, c) : null);
      const r = pairGain(M, ctx, rng, strats);
      return { gain: r.gain, note: r.gain > THR ? T("参与者 0 与 1 串通（" + r.label + "）时，两人期望效用之和多出 " + fmt(r.gain) + "。", "Participants 0 and 1 colluding (" + r.label + ") raise their combined expected utility by " + fmt(r.gain) + ".") : T("搜遍两人的联合策略，没有比各自基准行为更赚的组合。", "No joint strategy beats the two baselines.") };
    }
    if (kind === "gridPairVcg") {
      const r = pairGain(M, ctx, rng, scaleStrats(0, 3, 6, null));
      return { gain: r.gain, note: r.gain > THR ? T("两个居民互相夸大报价（" + r.label + "），让对方不再是“枢纽”，税一起归零：合计多赚 " + fmt(r.gain) + "。", "Two residents exaggerate for each other (" + r.label + ") so neither is pivotal and both taxes vanish: combined gain " + fmt(r.gain) + ".") : T("没有找到有利的串通。", "No profitable collusion found.") };
    }
    if (kind === "gridPairQf") {
      const r = pairGain(M, ctx, rng, scaleStrats(0.5, 3, 5, (t, i, c) => M.base(t, i, c)));
      return { gain: r.gain, note: T("两个捐赠者协调出资（" + r.label + "，内部化彼此的收益）合计多赚 " + fmt(r.gain) + "——在二次方资助里这会推高总资金，但同一根杠杆也能让一个捐赠者卡特尔吸走匹配池。", "Two donors coordinating contributions (" + r.label + ", internalizing each other's benefit) gain " + fmt(r.gain) + " combined — in QF this raises funding, but the same lever lets a donor cartel drain the pool.") };
    }
    if (kind === "capacityDA") {
      const draws = 120; let sBase = 0, sBest = 0, bestCap = null;
      const profs = Array.from({ length: draws }, () => profile(M, ctx, rng));
      const teamU = (prof, capArr) => { const out = M.run(prof.types.map((t) => M.base(t)), ctx, capArr ? { ...prof.env, caps: capArr } : prof.env); return out.match.reduce((s, m, i) => s + (m === 0 ? ctx.n - out.rank[0][i] : 0), 0); };
      for (const prof of profs) sBase += teamU(prof, null);
      for (let c = 1; c <= profs[0].env.cap; c++) { let s = 0; for (const prof of profs) s += teamU(prof, [c, profs[0].env.cap, profs[0].env.cap]); if (s > sBest) { sBest = s; bestCap = c; } }
      const gain = (sBest - sBase) / draws;
      return { gain, note: gain > THR ? T("对侧操纵：团队 0 把名额从 " + profs[0].env.cap + " 谎报为 " + bestCap + "，其匹配到的工程师优先级总分平均多 " + fmt(gain) + "（罗斯 1982：接收方不防策略；对策：名额外生）。", "Other-side manipulation: team 0 under-reports capacity from " + profs[0].env.cap + " to " + bestCap + " and its matched priority score rises by " + fmt(gain) + " on average (Roth 1982: the receiving side is not strategy-proof; remedy: exogenous capacities).") : T("团队谎报名额在这批样本里没有获利；申请方联盟则不可能让所有成员同时更好（Dubins–Freedman）。", "Capacity misreports by a team did not pay in this sample; a coalition of applicants cannot make all members better off (Dubins–Freedman).") };
    }
    if (kind === "mutualReferral") {
      const gain = 2 * (RB.bonus - RB.fakeCost);
      return { gain, note: T("两个老用户互相“推荐”对方的分身：各领 20、各花 8，合计多赚 " + fmt(gain) + "。", "Two existing users “refer” each other's clones: each collects 20 and spends 8, combined gain " + fmt(gain) + ".") };
    }
    return { gain: 0, note: "" };
  }

  // 女巫：参与者 0 分身为 k 个身份
  function testSybil(M, ctx, rng, THR, k = 3) {
    const kind = M.sybil, draws = 150;
    if (kind === "na") return { gain: 0, note: T("一人只能占一个席位，多个身份没有用处（前提是身份核验）。", "One person can hold one seat; extra identities are useless (given identity checks).") };
    const profs = Array.from({ length: draws }, () => profile(M, ctx, rng));
    const cx = { ...ctx, n: ctx.n + k - 1 };
    const extend = (prof, extraTypes) => {
      const p = { types: prof.types.concat(extraTypes), env: prof.env };
      if (M === MECHS.gsp) p.env = { q: prof.env.q.concat(extraTypes.map(() => prof.env.q[0])) };
      return p;
    };
    let base = 0;
    for (const prof of profs) { const out = runProfile(M, ctx, prof, prof.types.map((t, i) => M.base(t, i, ctx)), rng); base += M.util(0, prof.types[0], out, ctx); }
    base /= draws;
    if (kind === "clones") {
      let best = { v: -Infinity, r: null };
      const g = M === MECHS.vote ? [null] : grid(0, 100, 10).concat([null]);
      for (const r of g) {
        let s = 0;
        for (const prof of profs) {
          const t0 = prof.types[0], p = extend(prof, Array.from({ length: k - 1 }, () => t0));
          const reports = p.types.map((t, i) => (i >= ctx.n ? (r === null ? M.base(t0, i, cx) : r) : M.base(t, i, cx)));
          const out = runProfile(M, cx, p, reports, rng);
          s += M.util(0, t0, out, cx); for (let j = ctx.n; j < cx.n; j++) s += M.util(j, t0, out, cx) * (M === MECHS.vote ? 0 : 1);
        }
        s /= draws; if (s > best.v) best = { v: s, r };
      }
      const gain = best.v - base;
      return { gain, note: gain > THR ? T("参与者 0 用 " + k + " 个身份（分身报告 " + (best.r === null ? T("与本人相同", "same as the original") : fmt(best.r)) + "）期望多赚 " + fmt(gain) + "。", "Participant 0 with " + k + " identities (clones reporting " + (best.r === null ? T("与本人相同", "same as the original") : fmt(best.r)) + ") gains " + fmt(gain) + " in expectation.") : T("试了 " + k + " 个分身的各种报告，单物品/单席位下多身份不增加效用。", "Tried " + k + " clones with various reports; extra identities add nothing for a single item or seat.") };
    }
    if (kind === "splitVcg") {
      let s = 0;
      for (const prof of profs) {
        const t0 = prof.types[0], p = extend(prof, Array.from({ length: k - 1 }, () => t0 / k)); p.types[0] = t0 / k;
        const out = runProfile(M, cx, p, p.types.map((t) => t), rng);
        s += (out.build ? t0 : 0) - out.tax[0] - Array.from({ length: k - 1 }, (_, j) => out.tax[ctx.n + j]).reduce((a, b) => a + b, 0);
      }
      const gain = s / draws - base;
      return { gain, note: gain > THR ? T("把净价值拆成 " + k + " 份、用 " + k + " 个身份报告：每个分身都不再是枢纽，税平均少付 " + fmt(gain) + "（VCG 的假名漏洞，Yokoo 等 2004）。", "Split the net value into " + k + " identities: no clone is pivotal any more and expected tax falls by " + fmt(gain) + " (VCG's false-name vulnerability, Yokoo et al. 2004).") : T("拆分身份在这批样本里没有省税。", "Splitting identities saved no tax in this sample.") };
    }
    if (kind === "splitQf") {
      let s = 0;
      for (const prof of profs) {
        const t0 = prof.types[0], c0 = M.base(t0, 0, ctx), p = extend(prof, Array.from({ length: k - 1 }, () => t0));
        const reports = p.types.map((t, i) => (i === 0 || i >= ctx.n ? c0 / k : M.base(t, i, cx)));
        const out = runProfile(M, cx, p, reports, rng);
        s += (t0 / 100) * QF.K * out.S - c0;
      }
      const gain = s / draws - base;
      return { gain, note: T("同样的总出资拆到 " + k + " 个身份：Σ√c 变大，匹配额上升，捐赠者 0 期望多得 " + fmt(gain) + "——二次方资助的一切都建立在“一人一身份”上。", "The same total split across " + k + " identities: Σ√c rises, the match rises, and donor 0 gains " + fmt(gain) + " in expectation — everything in QF rests on one person, one identity.") };
    }
    if (kind === "fakes") {
      const gain = (RB.bonus - RB.fakeCost) * 3;
      return { gain, note: T("造 3 个假账号：每个领 20、花 8，多赚 " + fmt(gain) + "。女巫测试红灯。", "Create 3 fake accounts: each collects 20 for a cost of 8, gain " + fmt(gain) + ". Sybil test fails.") };
    }
    return { gain: 0, note: "" };
  }

  // ---------- 完整审计 ----------
  function audit(mid, baseCtx) {
    const M = MECHS[mid], ctx = ctxFor(mid, baseCtx), rng = makeRng(seed + mid.length * 7919);
    const scale = M === MECHS.referral ? RB.bonus * 3 : M === MECHS.qf ? 100 : M === MECHS.gsp ? meanValue(ctx) * CTR[0] : M === MECHS.vcg ? 25 : meanValue(ctx);
    const ic = testIC(M, ctx, rng), ir = testIR(M, ctx, rng), ef = testEff(M, ctx, rng);
    const efAlt = testEff(M, { ...ctx, dist: altDist(ctx.dist) }, rng, 300);
    const THR = 0.05 * scale, co = testCoalition(M, ctx, rng, THR), sy = testSybil(M, ctx, rng, THR);
    const icPct = Math.max(0, ic.gain) / scale;
    const icSt = icPct < 0.01 ? "ok" : icPct < 0.08 ? "part" : "bad";
    const irSt = ir.diff >= -1e-6 ? "ok" : "bad";
    const efSt = ef.eff >= 0.97 ? "ok" : ef.eff >= 0.8 ? "part" : "bad";
    const bud = M.budget(ef.transfers);
    const swapDrop = ef.eff - efAlt.eff;
    const sub = [
      { ok: swapDrop < 0.05, name: T("换分布", "Distribution swap"), text: T("把分布换成“" + DISTS[altDist(ctx.dist)].name + "”：效率 " + pct(ef.eff) + " → " + pct(efAlt.eff) + (swapDrop >= 0.05 ? "，明显退化（威尔逊准则：别依赖先验）。" : "，基本不变。"), "Swap the distribution to “" + DISTS[altDist(ctx.dist)].name + "”: efficiency " + pct(ef.eff) + " → " + pct(efAlt.eff) + (swapDrop >= 0.05 ? ", a clear degradation (Wilson doctrine: don't lean on the prior)." : ", essentially unchanged.")) },
      { ok: co.gain <= THR, name: T("串通/对侧操纵", "Collusion / other side"), text: co.note },
      { ok: sy.gain <= THR, name: T("女巫分身", "Sybil identities"), text: sy.note },
    ];
    const robN = sub.filter((s) => s.ok).length;
    const robSt = robN === 3 ? "ok" : robN >= 2 ? "part" : "bad";
    const scores = {
      ic: Math.max(0, Math.min(100, 100 - icPct * 1000)),
      ir: irSt === "ok" ? 100 : Math.max(0, 100 + (ir.diff / scale) * 200),
      eff: Math.max(0, Math.min(100, ef.eff * 100)),
      bud: bud.st === "ok" ? 100 : bud.st === "part" ? 55 : 15,
      rob: (robN / 3) * 100,
    };
    return { M, ctx, ic, icPct, icSt, ir, irSt, ef, efSt, bud, sub, robN, robSt, scores, scale };
  }

  // ---------- 渲染 ----------
  const STATUS = { ok: ["✓ " + T("通过", "pass"), "pill ok", ""], part: ["△ " + T("部分", "partial"), "pill", "background:var(--orange-soft);color:var(--orange-ink)"], bad: ["✗ " + T("失败", "fail"), "pill bad", ""] };
  const pill = (st) => `<span class="${STATUS[st][1]}" style="${STATUS[st][2]}">${STATUS[st][0]}</span>`;
  const barColor = (v) => (v >= 80 ? "var(--green)" : v >= 50 ? "var(--orange)" : "var(--red)");

  function icLabel(a) {
    if (a.M === MECHS.fpa) return a.icSt === "ok" ? T("相对均衡压价无有利偏离（贝叶斯 IC）", "no profitable deviation from the equilibrium shade (Bayesian IC)") : T("偏离均衡压价有利可图——公式对这个分布不再精确", "deviating from the equilibrium shade pays — the formula is not exact for this distribution");
    if (a.icSt === "ok") return T("说真话是最优反应（占优/近似占优）", "truth is a best response (dominant or near-dominant)");
    if (a.icSt === "part") return T("小额获利：真话不是均衡，但偏离收益有限", "small gain: truth is not the equilibrium, but deviations earn little");
    return T("可操纵：最赚钱的谎言收益显著", "manipulable: the best lie earns a lot");
  }
  const showT = (M, t) => (Array.isArray(t) ? "[" + t.map((x) => fmt(x, 0)).join(", ") + "]" : typeof t === "object" ? JSON.stringify(t) : fmt(+t));
  const showR = (M, r) => (Array.isArray(r) ? "[" + r.map((x) => (typeof x === "number" && Math.abs(x) < 3 && Number.isInteger(x) ? "ABC"[x] || x : fmt(x, 0))).join(" > ") + "]" : typeof r === "object" ? T("真实 " + r.real + " + 假 " + r.fake, r.real + " real + " + r.fake + " fake") : M === MECHS.vote ? "ABC"[r] : fmt(+r));

  function scorecard(a, side) {
    const rows = [
      [T("① 激励相容", "① IC"), pill(a.icSt), T("最赚谎言多赚 ", "best lie earns +") + fmt(Math.max(0, a.ic.gain)) + " (" + pct(a.icPct) + ")"],
      [T("② 参与", "② IR"), pill(a.irSt), T("最差类型净效用 ", "worst-type net utility ") + fmt(a.ir.diff)],
      [T("③ 效率", "③ Efficiency"), pill(a.efSt), T("福利/第一最优 ", "welfare / first-best ") + pct(a.ef.eff)],
      [T("④ 预算", "④ Budget"), pill(a.bud.st), T("期望转移 ", "expected transfer ") + fmt(a.ef.transfers)],
      [T("⑤ 稳健", "⑤ Robustness"), pill(a.robSt), a.robN + "/3 " + T("子测试通过", "sub-tests pass")],
    ];
    return `<table class="pm"><tr><th>${a.M.name}</th><th>${T("结论", "Verdict")}</th><th>${T("数字", "Number")}</th></tr>${rows.map((r) => `<tr><th>${r[0]}</th><td class="${r[1].includes("ok") ? "hl" : ""}">${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</table>`;
  }
  function bars(a) {
    const items = [[T("激励相容", "IC"), a.scores.ic], [T("参与", "IR"), a.scores.ir], [T("效率", "Efficiency"), a.scores.eff], [T("预算", "Budget"), a.scores.bud], [T("稳健", "Robustness"), a.scores.rob]];
    return items.map(([lab, v]) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${Math.max(2, v).toFixed(0)}%;background:${barColor(v)}"></div></div><span class="val">${v.toFixed(0)}</span></div>`).join("");
  }
  function logLines(a) {
    const M = a.M, L = [];
    L.push(`<div>${T("机制", "Mechanism")}${T("：", ": ")}<b>${M.name}</b> — ${M.desc} ${T("参数", "Params")}${T("：", ": ")}n = ${a.ctx.n}${T("，分布 ", ", distribution ")}${DISTS[a.ctx.dist].name}${M.useReserve ? T("，保留价/价格 ", ", reserve/price ") + a.ctx.reserve : ""}${M.useQuality ? T("，质量分 ", ", quality scores ") + (a.ctx.quality ? T("开", "on") : T("关", "off")) : ""}.</div>`);
    if (M.note) L.push(`<div class="warn">${M.note}</div>`);
    L.push(`<div class="${a.icSt === "bad" ? "bad" : a.icSt === "part" ? "warn" : "ok"}">${T("① 激励相容", "① IC")}${T("：", ": ")}${T("固定参与者 0 的类型为 ", "Fix participant 0's type at ")}${showT(M, a.ic.t)}${T("，其余人按基准行为，搜索 ", ", others at baseline, search ")}${M.devs(a.ic.t, a.ctx).length}${T(" 个备选报告、各 200 次共同抽样。基准报告 ", " alternative reports over the same 200 draws. Baseline report ")}${showR(M, a.ic.base)}${T(" 的期望效用 ", " earns ")}${fmt(a.ic.euBase)}${T("；最优报告 ", "; best report ")}${showR(M, a.ic.best)}${T(" 多赚 ", " earns +")}${fmt(Math.max(0, a.ic.gain))}${T("（占平均估值 ", " (")}${pct(a.icPct)}${T("）。", " of the mean value).")} ${icLabel(a)}.</div>`);
    L.push(`<div class="${a.irSt === "ok" ? "ok" : "bad"}">${T("② 参与", "② IR")}${T("：", ": ")}${T("三种类型各 150 次抽样，最差的是类型 ", "Three types × 150 draws; the worst is type ")}${showT(M, a.ir.t)}${T("：参加得 ", ": participating yields ")}${fmt(a.ir.uIn)}${T("，外部选择得 ", ", the outside option ")}${fmt(a.ir.uOut)}${T("，差 ", ", difference ")}${fmt(a.ir.diff)}. ${a.irSt === "ok" ? T("没有类型想退出。", "No type wants out.") : T("这一类型会退出。", "This type leaves.")}</div>`);
    L.push(`<div class="${a.efSt === "ok" ? "ok" : a.efSt === "part" ? "warn" : "bad"}">${T("③ 效率", "③ Efficiency")}${T("：", ": ")}${T("500 次抽样，实际福利 ", "500 draws; realized welfare ")}${fmt(a.ef.welfare)}${T(" ÷ 第一最优 ", " ÷ first-best ")}${fmt(a.ef.fb)} = <b>${pct(a.ef.eff)}</b>. ${a.efSt === "ok" ? T("几乎无损失。", "Almost no loss.") : T("有损失——它是故意的吗？为了什么？", "There is a loss — is it deliberate, and what does it buy?")}</div>`);
    L.push(`<div class="${a.bud.st === "ok" ? "ok" : a.bud.st === "part" ? "warn" : "bad"}">${T("④ 预算", "④ Budget")}${T("：", ": ")}${T("期望转移支付总和（正 = 流向设计者）= ", "Expected sum of transfers (positive = to the designer) = ")}${fmt(a.ef.transfers)}. ${a.bud.text}</div>`);
    a.sub.forEach((s) => L.push(`<div class="${s.ok ? "ok" : "bad"}">${T("⑤ 稳健 · ", "⑤ Robustness · ")}${s.name}${T("：", ": ")}${s.text}</div>`));
    return L.join("");
  }

  // ---------- 状态与 UI ----------
  const ids = Object.keys(MECHS);
  let cur = "spa", cmp = "qf", compare = false;
  const ctxBase = { n: 4, dist: "uniform", reserve: 0, quality: false };

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧪 机制审计工具：五道关自动测试", "🧪 Mechanism auditor: five gates, tested automatically")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("选择机制", "Pick a mechanism")}</label>
        <div class="demo-seg" id="${P}seg" style="flex-wrap:wrap">${ids.map((k) => `<button data-m="${k}" class="${k === cur ? "on" : ""}">${MECHS[k].name}</button>`).join("")}</div>
        <div class="demo-meta" id="${P}desc"></div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("参与者数 n =", "Participants n =")} <b id="${P}n-v">${ctxBase.n}</b></label>
          <input class="demo-slider" type="range" min="2" max="8" step="1" value="${ctxBase.n}" id="${P}n" />
          <label class="demo-label" style="margin-top:8px">${T("估值分布", "Value distribution")}</label>
          <div class="demo-seg" id="${P}dist">${Object.entries(DISTS).map(([k, d]) => `<button data-d="${k}" class="${k === ctxBase.dist ? "on" : ""}">${d.name}</button>`).join("")}</div>
        </div>
        <div class="demo-block">
          <label class="demo-label" id="${P}res-l">${T("保留价 / 张贴价 =", "Reserve / posted price =")} <b id="${P}res-v">${ctxBase.reserve}</b></label>
          <input class="demo-slider" type="range" min="0" max="90" step="5" value="${ctxBase.reserve}" id="${P}res" />
          <div class="demo-btns" style="margin-top:8px">
            <button class="demo-btn" id="${P}q">${T("质量分：关", "Quality scores: off")}</button>
            <button class="demo-btn" id="${P}reseed">${T("重新抽样", "Resample")}</button>
            <button class="demo-btn" id="${P}cmp">${T("对比两个机制", "Compare two mechanisms")}</button>
          </div>
          <div id="${P}cmp-row" style="display:none;margin-top:8px">
            <label class="demo-label">${T("对比对象", "Compare with")}</label>
            <div class="demo-seg" id="${P}seg2" style="flex-wrap:wrap">${ids.map((k) => `<button data-m="${k}" class="${k === cmp ? "on" : ""}">${MECHS[k].name}</button>`).join("")}</div>
          </div>
        </div>
      </div>
      <div class="stat-row" id="${P}stats"></div>
      <div id="${P}cards"></div>
      <div class="demo-block">
        <label class="demo-label">${T("测试日志：每一关做了什么、算出了什么", "Test log: what each gate did and what it found")}</label>
        <div class="demo-log" id="${P}log"></div>
      </div>
      <p class="demo-tip">${T(
        "先审计<strong>二价拍卖</strong>：激励相容、参与、效率全绿，预算只是“盈余归卖家”，稳健关里串通那一行是红的。再切到<strong>二次方资助</strong>：效率 100%、说真话是占优——然后看女巫那一行变红：同样的钱拆成三个身份，匹配额凭空多出来。再试 <strong>VCG 公共品</strong>（预算烧钱 + 假名漏洞）和<strong>多数投票</strong>（吉伯德–萨特斯维特）。每个机制都会在某一关失败；检查单的作用是逼你选择在哪一关失败。",
        "Audit the <strong>second-price auction</strong> first: IC, IR and efficiency all green, budget merely “surplus to the seller,” and the collusion line under robustness red. Then switch to <strong>quadratic funding</strong>: 100% efficient, truth-telling dominant — and watch the Sybil line turn red as the same money split across three identities conjures extra matching. Try <strong>VCG public good</strong> (burned budget plus the false-name hole) and <strong>plurality vote</strong> (Gibbard–Satterthwaite). Every mechanism fails some gate; the checklist's job is to make you choose which."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + P + id);

  function paint() {
    const M = MECHS[cur];
    $("desc").innerHTML = M.desc + (M.note ? " <i>" + M.note + "</i>" : "");
    $("res").disabled = !M.useReserve && !(compare && MECHS[cmp].useReserve);
    $("res-l").style.opacity = $("res").disabled ? 0.5 : 1;
    $("q").style.opacity = M.useQuality || (compare && MECHS[cmp].useQuality) ? 1 : 0.5;
    $("cmp-row").style.display = compare ? "" : "none";
    const a = audit(cur, ctxBase);
    const b = compare ? audit(cmp, ctxBase) : null;
    const stat = (k, v, cls) => `<div class="stat"><div class="k">${k}</div><div class="v ${cls || ""}">${v}</div></div>`;
    $("stats").innerHTML =
      stat(T("IC 最大获利", "IC max gain"), fmt(Math.max(0, a.ic.gain)), a.icSt === "ok" ? "pos" : a.icSt === "bad" ? "neg" : "acc") +
      stat(T("最低参与效用", "Min IR"), fmt(a.ir.diff), a.irSt === "ok" ? "pos" : "neg") +
      stat(T("效率", "Efficiency"), pct(a.ef.eff), a.efSt === "ok" ? "pos" : a.efSt === "bad" ? "neg" : "acc") +
      stat(T("预算（期望转移）", "Budget (transfer)"), fmt(a.ef.transfers), a.bud.st === "ok" ? "pos" : "acc") +
      stat(T("稳健", "Robustness"), a.robN + "/3", a.robSt === "ok" ? "pos" : a.robSt === "bad" ? "neg" : "acc");
    if (!compare) {
      $("cards").innerHTML = `<div class="demo-grid"><div class="demo-block">${scorecard(a)}</div><div class="demo-block"><label class="demo-label">${T("五项得分（0–100）", "Five scores (0–100)")}</label>${bars(a)}</div></div>`;
      $("log").innerHTML = logLines(a);
    } else {
      const cell = (x, hl) => `<div class="cmp-cell ${hl ? "hl" : "cold"}"><h5>${x.M.name}</h5>${scorecard(x)}${bars(x)}</div>`;
      $("cards").innerHTML = `<div class="cmp">${cell(a, true)}${cell(b, false)}</div>`;
      $("log").innerHTML = `<div><b>${a.M.name}</b></div>` + logLines(a) + `<div style="margin-top:8px"><b>${b.M.name}</b></div>` + logLines(b);
    }
  }

  root.querySelectorAll(`#${P}seg button`).forEach((btn) => btn.addEventListener("click", () => {
    cur = btn.dataset.m; root.querySelectorAll(`#${P}seg button`).forEach((x) => x.classList.toggle("on", x === btn)); paint();
  }));
  root.querySelectorAll(`#${P}seg2 button`).forEach((btn) => btn.addEventListener("click", () => {
    cmp = btn.dataset.m; root.querySelectorAll(`#${P}seg2 button`).forEach((x) => x.classList.toggle("on", x === btn)); paint();
  }));
  root.querySelectorAll(`#${P}dist button`).forEach((btn) => btn.addEventListener("click", () => {
    ctxBase.dist = btn.dataset.d; root.querySelectorAll(`#${P}dist button`).forEach((x) => x.classList.toggle("on", x === btn)); paint();
  }));
  $("n").addEventListener("input", (e) => { ctxBase.n = +e.target.value; $("n-v").textContent = ctxBase.n; paint(); });
  $("res").addEventListener("input", (e) => { ctxBase.reserve = +e.target.value; $("res-v").textContent = ctxBase.reserve; paint(); });
  $("q").addEventListener("click", () => { ctxBase.quality = !ctxBase.quality; $("q").textContent = ctxBase.quality ? T("质量分：开", "Quality scores: on") : T("质量分：关", "Quality scores: off"); $("q").classList.toggle("active", ctxBase.quality); paint(); });
  $("reseed").addEventListener("click", () => { seed = (seed * 1103515245 + 12345) >>> 0; paint(); });
  $("cmp").addEventListener("click", () => { compare = !compare; $("cmp").classList.toggle("active", compare); paint(); });
  paint();
}
