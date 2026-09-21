// 交互演示：女巫抵抗实验室——四个页签：攻击计算器（六种机制下攻击者利润随假身份数 k 的曲线与最优 k）、
// 防御（七类防御各自怎么改攻击者的成本/收益与诚实用户的摩擦）、DAO 的奥斯特罗姆审计（八条原则 → 金库被抽干概率 / 参与率 / 俘获风险）、
// 买票市场（投票有现金价值 V 时的均衡贿赂与“选票是否待售”，含 MACI 开关）。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 状态 ----------
  const S = {
    tab: "attack",
    mech: "airdrop",
    referral: { bonus: 20, cost: 2, kmax: 1000 },
    airdrop: { pool: 1000000, N: 10000, cost: 5 },
    qf: { B: 1000, pool: 100000, H: 200000, cost: 2 },
    token: { whale: 30, turnout: 40, cost: 2 },
    qv: { B: 100, v: 10, cost: 2 },
    vcg: { va: 10, vc: 8, cost: 2 },
    def: { stake: false, stakeAmt: 20, graph: false, tp: 0.6, fp: 0.05, timelock: false, months: 6, pairwise: false, M: 0.05, verified: false, share: 0.8, kyc: false },
    ostrom: { boundaries: false, congruence: false, collective: false, monitoring: true, sanctions: false, conflict: false, recognition: false, nesting: false },
    bribe: { V: 1000000, N: 10000, turnout: 30, eps: 1, price: 10, market: true, maci: false },
  };

  const MECHS = [
    ["referral", T("推荐奖励", "Referral bonus")],
    ["airdrop", T("按钱包空投", "Airdrop by wallet")],
    ["qf", T("二次方资助", "Quadratic funding")],
    ["token", T("一币一票", "One token one vote")],
    ["qv", T("二次方投票", "Quadratic voting")],
    ["vcg", T("VCG 分配", "VCG allocation")],
  ];
  const DEFS = [
    ["stake", T("每个身份要花钱（质押 / 费用）", "Cost per identity (stake / fee)")],
    ["graph", T("图检测（女巫成簇）", "Graph-based detection (Sybils cluster)")],
    ["timelock", T("时间锁 / 慢慢挣的声誉", "Time-lock / earned reputation")],
    ["pairwise", T("成对有界（仅二次方资助）", "Pairwise bounds (QF only)")],
    ["verified", T("按已验证的下游行为付款", "Pay on verified downstream behavior")],
    ["kyc", T("KYC / 政府身份", "KYC / government ID")],
  ];
  const OSTROM = [
    ["boundaries", T("① 清晰的边界（成员可识别）", "① Clear boundaries (members identifiable)")],
    ["congruence", T("② 规则与本地条件相称", "② Rules fit local conditions")],
    ["collective", T("③ 集体选择（非金权：按人 / 两院制）", "③ Collective choice (non-plutocratic: per person / bicameral)")],
    ["monitoring", T("④ 监督（链上可审计）", "④ Monitoring (on-chain auditable)")],
    ["sanctions", T("⑤ 分级制裁", "⑤ Graduated sanctions")],
    ["conflict", T("⑥ 冲突解决（法庭 / 分叉 / 法律外壳）", "⑥ Conflict resolution (courts / fork / legal wrapper)")],
    ["recognition", T("⑦ 组织权利被承认", "⑦ Right to organize recognized")],
    ["nesting", T("⑧ 嵌套层级（子 DAO、工作组）", "⑧ Nested layers (sub-DAOs, working groups)")],
  ];
  const PRESETS = {
    thedao: { name: "The DAO 2016", v: { boundaries: false, congruence: false, collective: false, monitoring: true, sanctions: false, conflict: false, recognition: false, nesting: false } },
    typical: { name: T("典型 2022 DAO", "Typical 2022 DAO"), v: { boundaries: false, congruence: false, collective: false, monitoring: true, sanctions: false, conflict: true, recognition: false, nesting: true } },
    optimism: { name: T("Optimism 两院制", "Optimism bicameral"), v: { boundaries: true, congruence: true, collective: true, monitoring: true, sanctions: false, conflict: true, recognition: true, nesting: true } },
    nouns: { name: "Nouns", v: { boundaries: true, congruence: true, collective: false, monitoring: true, sanctions: false, conflict: true, recognition: false, nesting: false } },
  };

  const fmt = (x) => {
    if (!isFinite(x)) return "–";
    const a = Math.abs(x);
    if (a >= 1e6) return (x / 1e6).toFixed(2) + "M";
    if (a >= 1e4) return (x / 1e3).toFixed(1) + "k";
    if (a >= 100) return Math.round(x).toLocaleString("en-US");
    if (a >= 10) return x.toFixed(1);
    return x.toFixed(2).replace(/\.?0+$/, "");
  };
  const pct = (x) => (x * 100).toFixed(0) + "%";

  // ---------- 攻击模型：k 个假身份带来的“额外利润” ----------
  // 返回 { gross, cost, profit }，gross = 相对诚实基线多拿走的东西
  function attack(k, mech, withDef) {
    const d = S.def, on = (key) => withDef && d[key];
    const p = S[mech];
    let c = p.cost;
    if (on("stake")) c += d.stakeAmt;
    if (on("timelock")) c += d.months * 1; // 每月维持一个活跃身份约 1 单位
    if (on("kyc")) c += 50; // 黑市证件成本
    let kk = k;
    if (on("kyc")) kk = Math.min(k, 20); // 能搞到的证件数有限
    let gross = 0;
    if (mech === "referral") gross = kk * p.bonus;
    else if (mech === "airdrop") gross = kk * p.pool / (p.N + kk);
    else if (mech === "qf") {
      let raw = kk * p.B;
      if (on("pairwise")) raw = Math.min(raw, kk * (kk + 1) * d.M / 2);
      const alpha = Math.min(1, p.pool / (p.H + raw));
      gross = alpha * raw;
    } else if (mech === "token") gross = 0;
    else if (mech === "qv") gross = p.v * (Math.sqrt((kk + 1) * p.B) - Math.sqrt(p.B));
    else if (mech === "vcg") gross = kk >= 1 ? p.vc : 0;
    if (on("graph")) gross *= 1 - d.tp;
    if (on("timelock")) gross *= 1 / (1 + 0.02 * d.months);
    if (on("verified") && (mech === "referral" || mech === "airdrop")) gross *= 1 - d.share;
    const cost = k * c;
    return { gross, cost, profit: gross - cost };
  }
  function kmaxFor(mech) {
    if (mech === "referral") return S.referral.kmax;
    if (mech === "airdrop") return Math.max(2000, Math.round(S.airdrop.N * 6));
    if (mech === "qf") return 12000;
    if (mech === "token") return 1000;
    if (mech === "qv") return 3000;
    return 6;
  }
  function optimum(mech, withDef) {
    const K = kmaxFor(mech);
    const step = Math.max(1, Math.floor(K / 600));
    let best = { k: 0, ...attack(0, mech, withDef) };
    for (let k = 0; k <= K; k += step) { const r = attack(k, mech, withDef); if (r.profit > best.profit) best = { k, ...r }; }
    const roi = best.cost > 0 ? best.profit / best.cost : (best.profit > 0 ? Infinity : NaN);
    return { ...best, roi, unbounded: mech === "referral" && best.k >= K - step && best.profit > 0 };
  }
  function friction() {
    const d = S.def; let f = 0, priv = 0;
    if (d.stake) { f += Math.min(4, d.stakeAmt / 10); }
    if (d.graph) { f += d.fp * 40; priv += 4; }
    if (d.timelock) { f += d.months / 3; priv += 1; }
    if (d.pairwise) { f += 0.5; }
    if (d.verified) { f += 1; priv += 2; }
    if (d.kyc) { f += 4; priv += 6; }
    return { f: Math.min(10, f), priv: Math.min(10, priv) };
  }
  function honestHarm(mech, o) {
    const p = S[mech];
    if (mech === "referral") return T("预算被掏空 ", "Budget drained ") + fmt(o.k * p.bonus);
    if (mech === "airdrop") return T("每个诚实钱包从 ", "Each honest wallet: ") + fmt(p.pool / p.N) + " → " + fmt(p.pool / (p.N + o.k));
    if (mech === "qf") { const alpha = p.pool / (p.H + o.k * p.B); return T("诚实项目配捐被压到 ", "Honest projects' match scaled to ") + pct(Math.min(1, alpha)) + T("（无攻击时 ", " (no attack: ") + pct(Math.min(1, p.pool / p.H)) + ")"; }
    if (mech === "token") { const share = Math.min(1, p.whale / p.turnout); return T("女巫无用；但大户持 ", "Sybils useless; but a whale with ") + p.whale + T("% 代币、投票率 ", "% of tokens at ") + p.turnout + T("% 时控制 ", "% turnout controls ") + pct(share) + T(" 的已投票", " of cast votes"); }
    if (mech === "qv") return T("同样预算的票数 ", "Votes from the same budget: ") + fmt(Math.sqrt(p.B)) + " → " + fmt(Math.sqrt((o.k + 1) * p.B));
    if (mech === "vcg") return T("卖方收入 ", "Seller revenue ") + fmt(p.vc) + " → " + (o.k >= 1 ? "0" : fmt(p.vc)) + T("，效率不变但收入归零", "; efficient allocation, zero revenue");
    return "";
  }

  // ---------- 奥斯特罗姆模型 ----------
  function ostromOut() {
    const o = S.ostrom, b = (k) => (o[k] ? 1 : 0);
    const drain = Math.max(0.04, 0.40 - 0.08 * b("boundaries") - 0.03 * b("congruence") - 0.02 * b("collective") - 0.06 * b("monitoring") - 0.08 * b("sanctions") - 0.05 * b("conflict") - 0.02 * b("recognition") - 0.02 * b("nesting"));
    const part = Math.min(60, 4 + 5 * b("boundaries") + 3 * b("congruence") + 6 * b("collective") + 1 * b("monitoring") + 2 * b("sanctions") + 2 * b("conflict") + 1 * b("recognition") + 8 * b("nesting"));
    const capture = Math.max(0.05, 0.70 - 0.12 * b("boundaries") - 0.05 * b("congruence") - 0.15 * b("collective") - 0.05 * b("monitoring") - 0.08 * b("sanctions") - 0.06 * b("conflict") - 0.04 * b("recognition") - 0.10 * b("nesting"));
    return { drain, part, capture, score: OSTROM.filter(([k]) => o[k]).length };
  }

  // ---------- 买票市场模型 ----------
  function bribeOut() {
    const b = S.bribe;
    const cast = Math.round(b.N * b.turnout / 100);
    const needed = Math.floor(cast / 2) + 1;
    let perVote, total, forSale, why;
    if (b.maci) {
      perVote = 0; total = 0; forSale = false;
      why = T("选票加密且可事后改票：买票者付了钱也验证不了，理性卖票者收钱照旧投自己想投的——贿赂不再是均衡。", "Ballots are encrypted and revisable: the buyer cannot verify delivery, so a rational seller takes the money and votes as she pleases — bribery is no longer an equilibrium.");
    } else if (b.market) {
      perVote = b.eps * 1.05; total = needed * perVote; forSale = total < b.V;
      why = forSale
        ? T("公开、可验证、自动结算的贿赂市场：以略高于 ε 的价格买下过半选票，成本远低于 V——投票变成了以 ε 为保留价的拍卖。", "A public, verifiable, auto-settling bribe market: buy a majority at a shade over ε for far less than V — the vote is an auction with ε as reserve price.")
        : T("买下过半选票的成本超过了决定的价值 V，买票不划算。", "Buying a majority costs more than the decision is worth; bribery does not pay.");
    } else {
      perVote = b.eps + 20; total = needed * perVote; forSale = total < b.V;
      why = T("没有市场：买票者要一个个找到投票者并自己执行，每票多付约 20 的协调成本；链上仍可验证，所以只要 V 够大照样待售。", "No market: the buyer must find voters one by one and enforce privately, about 20 per vote in coordination cost; votes are still verifiable on-chain, so with a large enough V they are still for sale.");
    }
    const buyTokens = needed * b.price;
    return { cast, needed, perVote, total, forSale, why, buyTokens };
  }

  // ---------- 渲染 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🕵️ 女巫抵抗实验室：身份是每个机制默认的公理", "🕵️ Sybil Resistance Lab: identity is the axiom every mechanism assumed")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="syb-tabs">
          <button data-tab="attack" class="on">${T("① 攻击计算器", "① Attack calculator")}</button>
          <button data-tab="defense">${T("② 防御", "② Defenses")}</button>
          <button data-tab="ostrom">${T("③ DAO 奥斯特罗姆审计", "③ DAO Ostrom audit")}</button>
          <button data-tab="bribe">${T("④ 买票市场", "④ Vote-buying market")}</button>
        </div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("最优女巫数 k*", "Optimal Sybil count k*")}</div><div class="v acc" id="syb-s-k">–</div></div>
        <div class="stat"><div class="k">${T("攻击者 ROI", "Attacker ROI")}</div><div class="v" id="syb-s-roi">–</div></div>
        <div class="stat"><div class="k">${T("诚实摩擦 (0–10)", "Honest friction (0–10)")}</div><div class="v" id="syb-s-fr">–</div></div>
        <div class="stat"><div class="k">${T("俘获风险", "Capture risk")}</div><div class="v" id="syb-s-cap">–</div></div>
        <div class="stat"><div class="k">${T("选票待售？", "Vote for sale?")}</div><div class="v" id="syb-s-sale">–</div></div>
      </div>
      <div id="syb-body"></div>
      <p class="demo-tip">${T(
        "先选<strong>按钱包空投</strong>：攻击者的利润随假钱包数先升后降，最优 k* 由池子、诚实人数与单个身份成本决定（约 3.5 万）。切到<strong>推荐奖励</strong>：利润随 k 线性增长、没有上界——直到你在防御页打开“按已验证的下游行为付款”。再切到<strong>二次方资助</strong>：图检测只是把曲线整体压低，而成对有界改变了曲线的形状，逼攻击者把 k 做到上万——在那里成本与成簇才咬得住。最后到买票页打开 MACI，看贿赂为什么不再是均衡。",
        "Start with <strong>airdrop by wallet</strong>: the attacker's profit rises then falls with the number of fake wallets, and the optimum k* (about 35,000) is fixed by the pool, the honest count and the cost per identity. Switch to <strong>referral bonus</strong>: profit grows linearly with no ceiling — until you turn on “pay on verified downstream behavior” in the Defenses tab. Then flip to <strong>quadratic funding</strong>: graph detection only scales the curve down, while pairwise bounds change its shape and force the attacker into tens of thousands of identities — where cost and clustering finally bite. Finally open the vote-buying tab and switch on MACI to see why bribery stops being an equilibrium."
      )}</p>
    </div>`;

  const body = root.querySelector("#syb-body");
  const slider = (id, label, min, max, step, val, disp) => `
    <div class="demo-row"><label class="demo-label">${label} = <b id="${id}-v">${disp(val)}</b></label>
    <input class="demo-slider" type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" /></div>`;
  const check = (id, label, on) => `<div class="demo-row"><label><input type="checkbox" id="${id}" ${on ? "checked" : ""}/> ${label}</label></div>`;

  function mechParams() {
    const m = S.mech, p = S[m];
    if (m === "referral") return slider("syb-p-bonus", T("每次推荐奖金 b", "Bonus per referral b"), 1, 100, 1, p.bonus, fmt) + slider("syb-p-cost", T("假账号成本 c", "Cost per fake account c"), 0.5, 50, 0.5, p.cost, fmt) + slider("syb-p-kmax", T("攻击者的产能（最多造多少个）", "Attacker capacity (max fakes)"), 100, 5000, 100, p.kmax, fmt);
    if (m === "airdrop") return slider("syb-p-pool", T("空投池 P", "Airdrop pool P"), 100000, 5000000, 100000, p.pool, fmt) + slider("syb-p-N", T("诚实钱包数 N", "Honest wallets N"), 1000, 50000, 1000, p.N, fmt) + slider("syb-p-cost", T("假钱包成本 c", "Cost per fake wallet c"), 0.5, 200, 0.5, p.cost, fmt);
    if (m === "qf") return slider("syb-p-B", T("攻击者总捐款 B", "Attacker's total contribution B"), 100, 10000, 100, p.B, fmt) + slider("syb-p-pool", T("配捐池", "Matching pool"), 10000, 1000000, 10000, p.pool, fmt) + slider("syb-p-H", T("诚实项目的原始配捐需求 H", "Honest projects' raw match H"), 10000, 1000000, 10000, p.H, fmt) + slider("syb-p-cost", T("假身份成本 c", "Cost per fake identity c"), 0.5, 100, 0.5, p.cost, fmt);
    if (m === "token") return slider("syb-p-whale", T("大户持币份额 %", "Whale's share of tokens %"), 1, 60, 1, p.whale, fmt) + slider("syb-p-turnout", T("投票率 %", "Turnout %"), 5, 100, 1, p.turnout, fmt) + slider("syb-p-cost", T("假钱包成本 c", "Cost per fake wallet c"), 0.5, 50, 0.5, p.cost, fmt);
    if (m === "qv") return slider("syb-p-B", T("投票积分预算 B", "Voice-credit budget B"), 10, 2000, 10, p.B, fmt) + slider("syb-p-v", T("每一票对攻击者值 v", "Value per vote to the attacker v"), 1, 100, 1, p.v, fmt) + slider("syb-p-cost", T("假身份成本 c", "Cost per fake identity c"), 0.5, 100, 0.5, p.cost, fmt);
    return slider("syb-p-va", T("攻击者对打包 {A,B} 的估值", "Attacker's value for bundle {A,B}"), 1, 30, 1, p.va, fmt) + slider("syb-p-vc", T("竞争者对打包的出价", "Rival's bundle bid"), 1, 30, 1, p.vc, fmt) + slider("syb-p-cost", T("一个假名的成本 c", "Cost per false name c"), 0, 10, 0.5, p.cost, fmt);
  }
  const mechNote = {
    referral: T("π(k) = k(b − c)：只要 b > c，利润没有上界。", "π(k) = k(b − c): whenever b > c, profit has no ceiling."),
    airdrop: T("π(k) = k·P/(N+k) − k·c，令边际收益 P·N/(N+k)² = c 得 k* = √(P·N/c) − N。", "π(k) = k·P/(N+k) − k·c; setting the marginal wallet P·N/(N+k)² = c gives k* = √(P·N/c) − N."),
    qf: T("配捐 (Σ√cᵢ)² − B：B 拆成 k+1 份，原始配捐 = k·B，再按配捐池比例缩放。", "Match (Σ√cᵢ)² − B: splitting B into k+1 identities gives a raw match of k·B, then scaled to the pool."),
    token: T("k 个假钱包分的是同一堆代币，票数一分不多：女巫免疫，但金权。", "k fake wallets split the same tokens; not one extra vote: Sybil-immune, but plutocratic."),
    qv: T("票数 = √((k+1)·B)：压制大户的平方根成了奖励分身的平方根。", "Votes = √((k+1)·B): the square root that tames whales rewards clones."),
    vcg: T("两件物品：拆成两个假名各对一件出高价，两个假名互相挡住竞争者，付款从竞争者出价降到 0（横尾等 2004）。", "Two items: split into two false names each bidding high for one item; they shield each other from the rival and payment drops from the rival's bid to 0 (Yokoo et al. 2004)."),
  };

  function renderAttack() {
    body.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("机制", "Mechanism")}</label>
        <div class="demo-btns" id="syb-mechs">${MECHS.map(([k, n]) => `<button class="demo-btn ${k === S.mech ? "active" : ""}" data-mech="${k}">${n}</button>`).join("")}</div>
        <div class="demo-meta" style="margin-top:8px">${mechNote[S.mech]}</div>
      </div>
      <div class="demo-grid">
        <div class="demo-block"><label class="demo-label">${T("参数", "Parameters")}</label>${mechParams()}</div>
        <div class="demo-block"><label class="demo-label">${T("攻击者的利润 π(k)（相对诚实基线）", "Attacker's profit π(k) relative to honest play")}</label><div id="syb-chart"></div><div class="demo-log" id="syb-alog"></div></div>
      </div>`;
    bindMech(); drawAttack();
  }
  function bindMech() {
    body.querySelectorAll("[data-mech]").forEach((b) => b.addEventListener("click", () => { S.mech = b.dataset.mech; render(); }));
    const map = { bonus: "bonus", cost: "cost", kmax: "kmax", pool: "pool", N: "N", B: "B", H: "H", whale: "whale", turnout: "turnout", v: "v", va: "va", vc: "vc" };
    Object.keys(map).forEach((key) => {
      const el = body.querySelector("#syb-p-" + key);
      if (!el) return;
      el.addEventListener("input", () => { S[S.mech][map[key]] = +el.value; body.querySelector("#syb-p-" + key + "-v").textContent = fmt(+el.value); drawAttack(); });
    });
  }
  function drawAttack(withDef) {
    const m = S.mech, K = kmaxFor(m);
    const base = optimum(m, false), defd = optimum(m, true);
    const fns = [{ f: (k) => attack(Math.round(k), m, false).profit, cls: withDef ? "line2" : "line" }];
    if (withDef) fns.push({ f: (k) => attack(Math.round(k), m, true).profit, cls: "line" });
    const o = withDef ? defd : base;
    const res = lineChart({ fns, lo: 0, hi: K, xlabel: T("假身份数 k", "fake identities k"), markerX: o.k, markerLabel: "k* = " + fmt(o.k), forceZero: true, uid: "syb" });
    const legend = withDef ? [["var(--blue)", T("无防御", "No defenses")], ["var(--orange)", T("开启防御后", "With defenses")]] : [["var(--orange)", T("攻击者利润", "Attacker profit")]];
    const chart = body.querySelector("#syb-chart"); if (chart) chart.innerHTML = chartBlock(res, legend);
    const log = body.querySelector("#syb-alog");
    if (log) {
      const lines = [];
      if (m === "token") lines.push(`<div class="ok">${T("k* = 0：假钱包只增加成本，不增加票数。", "k* = 0: fake wallets add cost, not votes.")}</div>`);
      else if (o.profit <= 0) lines.push(`<div class="ok">${T("任何 k 都不划算：攻击被阻止。", "No k is profitable: the attack is deterred.")}</div>`);
      else lines.push(`<div class="bad">k* = <b>${fmt(o.k)}</b>${o.unbounded ? T("（受产能限制——理论上无上界）", " (capacity-bound — no theoretical ceiling)") : ""}${T("，利润 ", ", profit ")}<b>${fmt(o.profit)}</b>${T("，成本 ", ", cost ")}${fmt(o.cost)}${T("，ROI ", ", ROI ")}<b>${isFinite(o.roi) ? pct(o.roi) : "∞"}</b></div>`);
      lines.push(`<div class="warn">${T("对诚实用户的伤害：", "Harm to honest users: ")}${honestHarm(m, o)}</div>`);
      if (m === "vcg") lines.push(`<div>${T("诚实出价的净得 = ", "Honest surplus = ")}${fmt(S.vcg.va - S.vcg.vc)}${T("；一个假名后净得 = ", "; with one false name = ")}${fmt(S.vcg.va - S.vcg.cost)}${T("（若竞争者出价 ≥ 攻击者估值，诚实时根本赢不了——假名更致命）", " (if the rival's bid ≥ the attacker's value, honesty loses outright — false names bite harder)")}</div>`);
      log.innerHTML = lines.join("");
    }
    paintStats();
  }

  function renderDefense() {
    const d = S.def;
    body.innerHTML = `
      <div class="demo-block"><label class="demo-label">${T("当前机制", "Current mechanism")}</label>
        <div class="demo-btns" id="syb-mechs">${MECHS.map(([k, n]) => `<button class="demo-btn ${k === S.mech ? "active" : ""}" data-mech="${k}">${n}</button>`).join("")}</div></div>
      <div class="demo-grid">
        <div class="demo-block"><label class="demo-label">${T("防御开关（每一项都改攻击者的账，也改诚实用户的摩擦）", "Defenses (each changes the attacker's ledger and honest users' friction)")}</label>
          ${check("syb-d-stake", DEFS[0][1], d.stake)}${slider("syb-d-stakeAmt", T("　每个身份的费用", "　fee per identity"), 1, 200, 1, d.stakeAmt, fmt)}
          ${check("syb-d-graph", DEFS[1][1], d.graph)}${slider("syb-d-tp", T("　识别率（真阳性）", "　detection rate (true positive)"), 0, 0.95, 0.05, d.tp, pct)}${slider("syb-d-fp", T("　误伤率（假阳性）", "　false-positive rate"), 0, 0.3, 0.01, d.fp, pct)}
          ${check("syb-d-timelock", DEFS[2][1], d.timelock)}${slider("syb-d-months", T("　锁定月数", "　months locked"), 1, 24, 1, d.months, fmt)}
          ${check("syb-d-pairwise", DEFS[3][1], d.pairwise)}${slider("syb-d-M", T("　每对捐款人的配捐上限 M", "　match cap per donor pair M"), 0.01, 2, 0.01, d.M, fmt)}
          ${check("syb-d-verified", DEFS[4][1], d.verified)}${slider("syb-d-share", T("　只在验证行为后支付的比例", "　share paid only after verified behavior"), 0, 1, 0.05, d.share, pct)}
          ${check("syb-d-kyc", DEFS[5][1], d.kyc)}
        </div>
        <div class="demo-block"><label class="demo-label">${T("攻击者利润：无防御 vs 开启防御", "Attacker profit: none vs with defenses")}</label><div id="syb-chart"></div><div class="demo-log" id="syb-alog"></div>
          <div class="bar2"><span class="lab">${T("诚实摩擦", "Honest friction")}</span><div class="track"><div class="fill" id="syb-fr-bar" style="background:var(--orange)"></div></div><span class="val" id="syb-fr-val"></span></div>
          <div class="bar2"><span class="lab">${T("隐私成本", "Privacy cost")}</span><div class="track"><div class="fill" id="syb-pr-bar" style="background:var(--blue)"></div></div><span class="val" id="syb-pr-val"></span></div>
        </div>
      </div>
      <div class="demo-block"><label class="demo-label">${T("单独开启每一种防御时（当前机制）", "Each defense switched on alone (current mechanism)")}</label><div class="cmp-3" id="syb-cmp"></div></div>`;
    bindMech();
    const keys = { stake: "stake", graph: "graph", timelock: "timelock", pairwise: "pairwise", verified: "verified", kyc: "kyc" };
    Object.keys(keys).forEach((k) => body.querySelector("#syb-d-" + k).addEventListener("change", (e) => { S.def[k] = e.target.checked; drawDefense(); }));
    ["stakeAmt", "tp", "fp", "months", "M", "share"].forEach((k) => {
      const el = body.querySelector("#syb-d-" + k);
      el.addEventListener("input", () => { S.def[k] = +el.value; body.querySelector("#syb-d-" + k + "-v").textContent = (k === "tp" || k === "fp" || k === "share") ? pct(+el.value) : fmt(+el.value); drawDefense(); });
    });
    drawDefense();
  }
  function drawDefense() {
    drawAttack(true);
    const fr = friction();
    body.querySelector("#syb-fr-bar").style.width = (fr.f * 10) + "%"; body.querySelector("#syb-fr-val").textContent = fr.f.toFixed(1) + "/10";
    body.querySelector("#syb-pr-bar").style.width = (fr.priv * 10) + "%"; body.querySelector("#syb-pr-val").textContent = fr.priv.toFixed(1) + "/10";
    const saved = { ...S.def };
    const cells = DEFS.map(([k, n]) => {
      DEFS.forEach(([kk]) => { S.def[kk] = kk === k; });
      const o = optimum(S.mech, true), f = friction();
      const na = (k === "pairwise" && S.mech !== "qf") || (k === "verified" && !(S.mech === "referral" || S.mech === "airdrop"));
      const roiTxt = S.mech === "token" ? T("女巫无用", "Sybils useless") : (o.profit <= 0 ? T("被阻止", "deterred") : (isFinite(o.roi) ? pct(o.roi) : "∞"));
      const cls = na ? "cold" : (o.profit <= 0 ? "hl" : "");
      return `<div class="cmp-cell ${cls}"><h5>${n}</h5><div>${T("攻击者 ROI：", "Attacker ROI: ")}<b>${na ? T("不适用", "n/a") : roiTxt}</b></div><div>${T("诚实摩擦：", "Honest friction: ")}${f.f.toFixed(1)}</div><div>${T("隐私成本：", "Privacy cost: ")}${f.priv.toFixed(1)}</div></div>`;
    });
    Object.assign(S.def, saved);
    body.querySelector("#syb-cmp").innerHTML = cells.join("");
    paintStats();
  }

  function renderOstrom() {
    body.innerHTML = `
      <div class="demo-block"><label class="demo-label">${T("预设", "Presets")}</label>
        <div class="demo-btns" id="syb-presets">${Object.entries(PRESETS).map(([k, p]) => `<button class="demo-btn" data-preset="${k}">${p.name}</button>`).join("")}</div></div>
      <div class="demo-grid">
        <div class="demo-block"><label class="demo-label">${T("奥斯特罗姆的八条设计原则（阶段 12.2）", "Ostrom's eight design principles (Stage 12.2)")}</label>
          ${OSTROM.map(([k, n]) => check("syb-o-" + k, n, S.ostrom[k])).join("")}</div>
        <div class="demo-block"><label class="demo-label">${T("模拟结果（简单加法模型，读作量级）", "Simulated outcomes (simple additive model; read as magnitudes)")}</label>
          <div class="bar2"><span class="lab">${T("金库被抽干 / 年", "Treasury drain / yr")}</span><div class="track"><div class="fill" id="syb-o-drain" style="background:var(--red)"></div></div><span class="val" id="syb-o-drain-v"></span></div>
          <div class="bar2"><span class="lab">${T("参与率", "Participation")}</span><div class="track"><div class="fill" id="syb-o-part" style="background:var(--green)"></div></div><span class="val" id="syb-o-part-v"></span></div>
          <div class="bar2"><span class="lab">${T("俘获风险", "Capture risk")}</span><div class="track"><div class="fill" id="syb-o-cap" style="background:var(--orange)"></div></div><span class="val" id="syb-o-cap-v"></span></div>
          <div class="demo-log" id="syb-olog"></div></div>
      </div>`;
    body.querySelectorAll("[data-preset]").forEach((b) => b.addEventListener("click", () => { Object.assign(S.ostrom, PRESETS[b.dataset.preset].v); renderOstrom(); }));
    OSTROM.forEach(([k]) => body.querySelector("#syb-o-" + k).addEventListener("change", (e) => { S.ostrom[k] = e.target.checked; drawOstrom(); }));
    drawOstrom();
  }
  function drawOstrom() {
    const r = ostromOut();
    const set = (id, w, v) => { body.querySelector("#" + id).style.width = w + "%"; body.querySelector("#" + id + "-v").textContent = v; };
    set("syb-o-drain", r.drain * 100, pct(r.drain)); set("syb-o-part", r.part * 100 / 60, r.part + "%"); set("syb-o-cap", r.capture * 100, pct(r.capture));
    const o = S.ostrom, lines = [`<div>${T("满足 ", "Principles met: ")}<b>${r.score}/8</b></div>`];
    if (!o.boundaries) lines.push(`<div class="bad">${T("边界开放 = 任何地址都是成员：女巫问题在制度上的位置就是这条原则的失守。", "Open boundary = any address is a member: the Sybil problem is the failure of this principle.")}</div>`);
    if (o.monitoring && !o.sanctions) lines.push(`<div class="warn">${T("链上一切可见，却没有制裁：完美透明 + 零后果 = 无人可问责。", "Everything on-chain is visible but nothing is punished: perfect transparency + zero consequences = nobody accountable.")}</div>`);
    if (!o.collective) lines.push(`<div class="warn">${T("集体选择按资本加权：奥尔森的小集团（几个大户与委托人）决定结果。", "Collective choice is capital-weighted: Olson's small group (a few whales and delegates) decides.")}</div>`);
    if (o.conflict && !o.recognition) lines.push(`<div>${T("有内部冲突解决但没有法律外壳：法律会以你最不想要的方式找到你（Ooki DAO 案，as reported）。", "Internal dispute resolution without a legal wrapper: the law finds you the way you least wanted (Ooki DAO case, as reported).")}</div>`);
    if (r.score >= 6) lines.push(`<div class="ok">${T("接近奥斯特罗姆式的可持续公地——代价是边界、身份与门槛。", "Close to an Ostrom-style sustainable commons — paid for with boundaries, identity and thresholds.")}</div>`);
    body.querySelector("#syb-olog").innerHTML = lines.join("");
    paintStats();
  }

  function renderBribe() {
    const b = S.bribe;
    body.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block"><label class="demo-label">${T("一次治理投票", "One governance vote")}</label>
          ${slider("syb-b-V", T("决定对买票者的价值 V", "Value of the decision to the buyer V"), 10000, 5000000, 10000, b.V, fmt)}
          ${slider("syb-b-N", T("代币总数 N", "Total tokens N"), 1000, 100000, 1000, b.N, fmt)}
          ${slider("syb-b-turnout", T("投票率 %", "Turnout %"), 1, 100, 1, b.turnout, fmt)}
          ${slider("syb-b-eps", T("投票者对“投自己想投的”的私人价值 ε / 票", "Voter's private value of voting her conscience ε / vote"), 0.05, 50, 0.05, b.eps, fmt)}
          ${slider("syb-b-price", T("代币市价（买票 vs 买币）", "Token price (renting votes vs buying tokens)"), 0.5, 200, 0.5, b.price, fmt)}
          ${check("syb-b-market", T("贿赂市场（公开报价、自动结算，如 Votium / bribe.crv）", "Bribe market (public quotes, auto-settlement, e.g. Votium / bribe.crv)"), b.market)}
          ${check("syb-b-maci", T("MACI：选票加密、可事后改票、不可证明", "MACI: encrypted, revisable, unprovable ballots"), b.maci)}
        </div>
        <div class="demo-block"><label class="demo-label">${T("均衡", "Equilibrium")}</label>
          <div class="stat-row">
            <div class="stat"><div class="k">${T("已投票数", "Votes cast")}</div><div class="v" id="syb-b-cast">–</div></div>
            <div class="stat"><div class="k">${T("过半所需", "Needed for majority")}</div><div class="v" id="syb-b-need">–</div></div>
            <div class="stat"><div class="k">${T("均衡贿赂 / 票", "Equilibrium bribe / vote")}</div><div class="v acc" id="syb-b-per">–</div></div>
            <div class="stat"><div class="k">${T("买下决定的总价", "Total to buy the decision")}</div><div class="v" id="syb-b-total">–</div></div>
          </div>
          <div class="demo-log" id="syb-blog"></div></div>
      </div>`;
    ["V", "N", "turnout", "eps", "price"].forEach((k) => { const el = body.querySelector("#syb-b-" + k); el.addEventListener("input", () => { S.bribe[k] = +el.value; body.querySelector("#syb-b-" + k + "-v").textContent = fmt(+el.value); drawBribe(); }); });
    ["market", "maci"].forEach((k) => body.querySelector("#syb-b-" + k).addEventListener("change", (e) => { S.bribe[k] = e.target.checked; drawBribe(); }));
    drawBribe();
  }
  function drawBribe() {
    const r = bribeOut(), b = S.bribe;
    body.querySelector("#syb-b-cast").textContent = fmt(r.cast); body.querySelector("#syb-b-need").textContent = fmt(r.needed);
    body.querySelector("#syb-b-per").textContent = b.maci ? "0" : fmt(r.perVote); body.querySelector("#syb-b-total").textContent = b.maci ? "–" : fmt(r.total);
    const lines = [`<div class="${r.forSale ? "bad" : "ok"}"><b>${r.forSale ? T("选票待售", "The vote is for sale") : T("选票不待售", "The vote is not for sale")}</b>${r.forSale ? T("：买下决定花 ", ": buying the decision costs ") + fmt(r.total) + T("，只占 V 的 ", ", only ") + pct(r.total / b.V) + T("。", " of V.") : "."}</div>`, `<div>${r.why}</div>`];
    if (!b.maci) lines.push(`<div class="warn">${T("对照：直接买下过半代币要 ", "Compare: buying a majority of the cast tokens outright costs ")}${fmt(r.buyTokens)}${T("——租票比买币便宜 ", " — renting votes is ")}${fmt(r.buyTokens / Math.max(r.total, 1e-9))}${T(" 倍。投票率越低、ε 越小，治理越便宜。", "× cheaper than buying tokens. Lower turnout and smaller ε make governance cheaper to buy.")}</div>`);
    lines.push(`<div>${T("奥尔森逻辑：ε 之所以小，是因为每个投票者知道自己的一票几乎不决定结果（阶段 12.1）；链上公开投票补上了贿赂缺失的“可验证性”（阶段 4.4）。", "Olson's logic: ε is small because each voter knows her vote almost never decides the outcome (Stage 12.1); public on-chain voting supplies the “verifiability” bribery was missing (Stage 4.4).")}</div>`);
    body.querySelector("#syb-blog").innerHTML = lines.join("");
    paintStats();
  }

  function paintStats() {
    const o = optimum(S.mech, S.tab === "defense"), fr = friction(), os = ostromOut(), br = bribeOut();
    const set = (id, v, cls) => { const el = root.querySelector(id); el.textContent = v; el.className = "v " + (cls || ""); };
    set("#syb-s-k", S.mech === "token" ? "0" : fmt(o.k) + (o.unbounded ? "+" : ""), "acc");
    set("#syb-s-roi", S.mech === "token" ? T("无用", "useless") : (o.profit <= 0 ? T("被阻止", "deterred") : (isFinite(o.roi) ? pct(o.roi) : "∞")), o.profit <= 0 || S.mech === "token" ? "pos" : "neg");
    set("#syb-s-fr", fr.f.toFixed(1), fr.f > 5 ? "neg" : "");
    set("#syb-s-cap", pct(os.capture), os.capture > 0.4 ? "neg" : "pos");
    set("#syb-s-sale", br.forSale ? T("是", "Yes") : T("否", "No"), br.forSale ? "neg" : "pos");
  }

  function render() {
    root.querySelectorAll("#syb-tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === S.tab));
    if (S.tab === "attack") renderAttack();
    else if (S.tab === "defense") renderDefense();
    else if (S.tab === "ostrom") renderOstrom();
    else renderBribe();
  }
  root.querySelectorAll("#syb-tabs button").forEach((b) => b.addEventListener("click", () => { S.tab = b.dataset.tab; render(); }));
  render();
}
