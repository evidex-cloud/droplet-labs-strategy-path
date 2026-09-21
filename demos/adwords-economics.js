// 交互演示：广告拍卖的经济学——四个标签页。
// ① 关键词经济学：5 个广告主的每次点击价值与 pCTR、3 个位置的点击率、保留价；按“分数 = 价值 × pCTR”排序，
//    算 EOS 均衡（= VCG）支付、每次查询收入、用户价值代理，乘以查询量得到年收入；画收入随保留价变化的曲线。
// ② 广告负载 vs 信任：24 个月的重复博弈——信任是一个存量，负载高于容忍度就下降；使用量随信任走；
//    对比“你选的负载”与“长期最优负载”的累计贴现收入。
// ③ 自动出价：平台替广告主出价，切换“为广告主利润优化”与“为平台收入优化（用满 CPA 约束）”，看利益冲突。
// ④ 固定费 vs 拍卖：小市场 2 个推广位，5 个卖家；算固定费与 GSP 的收入与卖家剩余，并在需求不确定时对比期望收入。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "aw-";

  // ---------- 状态 ----------
  const S = {
    tab: "kw",
    // ① 关键词
    vals: [30, 24, 18, 10, 8],
    q: [1.2, 0.5, 1.0, 1.0, 0.6],
    alpha: [0.10, 0.05, 0.03],
    reserve: 0,
    volLog: Math.log10(50000), // log10(每日查询量)
    // ② 广告负载
    load: 3,
    tol: 2.5,
    delta: 0.97,
    // ③ 自动出价
    mode: "adv", // adv | plat
    ratio: 1.25, // 真实价值 / 目标 CPA
    // ④ 固定费
    sv: [5, 4, 3, 2, 1],
    fee: 400,
    sigma: 0,
  };

  const f0 = (x) => Math.round(x).toLocaleString("en-US");
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  const f2 = (x) => (Math.round(x * 100) / 100).toFixed(2);
  const money = (x) => {
    if (en) return "$" + (Math.abs(x) >= 1e9 ? (x / 1e9).toFixed(2) + "B" : Math.abs(x) >= 1e6 ? (x / 1e6).toFixed(2) + "M" : f0(x));
    return Math.abs(x) >= 1e8 ? (x / 1e8).toFixed(2) + " 亿元" : Math.abs(x) >= 1e4 ? f0(x / 1e4) + " 万元" : f0(x) + " 元";
  };
  const cur = (x) => (en ? "$" + f2(x) : f2(x) + " 元");
  const names = ["A", "B", "C", "D", "E"];

  // ---------- ① 的数学：质量加权位置拍卖，EOS 最低收入均衡 = VCG 支付 ----------
  // rankBy: "score" (v×q) 或 "bid" (v)。reserve 作用于每次点击价格：价值 < r 的广告主不参与，价格下限为 r。
  function positionAuction(vals, q, alpha, r, rankBy) {
    const n = vals.length, K = alpha.length;
    const idx = vals.map((_, i) => i).filter((i) => vals[i] >= r);
    idx.sort((a, b) => (rankBy === "bid" ? vals[b] - vals[a] : vals[b] * q[b] - vals[a] * q[a]));
    const sc = (i) => (rankBy === "bid" ? vals[i] : vals[i] * q[i]);
    const winners = idx.slice(0, K);
    const rows = [];
    let revenue = 0, userValue = 0, welfare = 0, truthfulGsp = 0;
    for (let j = 0; j < winners.length; j++) {
      const i = winners[j];
      const clicks = alpha[j] * q[i];
      // VCG / EOS 支付：Σ_{k≥j} (α_k − α_{k+1}) × s_{(k+1)}，除以自己的质量得每次点击价格
      let pay = 0;
      for (let k = j; k < K; k++) {
        const nxt = idx[k + 1];
        const sNext = nxt != null ? sc(nxt) : 0;
        const aNext = k + 1 < K ? alpha[k + 1] : 0;
        pay += (alpha[k] - aNext) * sNext;
      }
      const qEff = rankBy === "bid" ? 1 : q[i];
      let ppc = clicks > 0 ? pay / (alpha[j] * qEff) : 0;
      ppc = Math.max(ppc, r);
      ppc = Math.min(ppc, vals[i]);
      const total = ppc * clicks;
      // 参考：大家都说真话的 GSP（付下一名的分数 / 自己的质量）
      const nxt = idx[j + 1];
      let gspPpc = nxt != null ? sc(nxt) / qEff : 0;
      gspPpc = Math.min(Math.max(gspPpc, r), vals[i]);
      truthfulGsp += gspPpc * clicks;
      revenue += total; userValue += clicks; welfare += clicks * vals[i];
      rows.push({ i, j, clicks, ppc, total, score: sc(i) });
    }
    return { rows, revenue, userValue, welfare, truthfulGsp, excluded: n - idx.length };
  }

  // ---------- ② 的数学：24 个月信任存量 ----------
  const SLOT_CTR = [1, 0.6, 0.4, 0.3, 0.25, 0.2];
  function simulateLoad(L, tol, delta) {
    let trust = 0.8; const traj = [], cum = []; let c = 0, year1 = 0;
    const slotsValue = SLOT_CTR.slice(0, L).reduce((a, b) => a + b, 0);
    for (let m = 0; m < 24; m++) {
      const usage = trust;
      const rev = usage * slotsValue * 100; // 单位：万元/月（示意）
      c += rev * Math.pow(delta, m);
      if (m < 12) year1 += rev;
      traj.push(trust); cum.push(c);
      trust = Math.max(0, Math.min(1, trust + 0.01 * (tol - L)));
    }
    return { traj, cum, cumTotal: c, year1, trustEnd: traj[23] };
  }
  function bestLoad(tol, delta) {
    let best = { L: 1, cumTotal: -1 };
    for (let L = 1; L <= 6; L++) { const r = simulateLoad(L, tol, delta); if (r.cumTotal > best.cumTotal) best = { L, ...r }; }
    return best;
  }

  // ---------- ③ 的数学：自动出价（1 个位置、二价、400 类查询、6 个广告主） ----------
  const NADV = 6, NQ = 400;
  const tcpa = [60, 70, 80, 90, 100, 120];
  // 确定性伪随机转化率
  const cvr = [];
  (function () {
    let seed = 12345;
    const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
    for (let i = 0; i < NADV; i++) { cvr.push([]); for (let qi = 0; qi < NQ; qi++) cvr[i].push(0.01 + 0.05 * rnd()); }
  })();
  function runAuctions(bidsFn) {
    // bidsFn(i, qi) → 出价；二价；返回每个广告主的 spend / conv
    const spend = new Array(NADV).fill(0), conv = new Array(NADV).fill(0);
    for (let qi = 0; qi < NQ; qi++) {
      let w = -1, b1 = 0, b2 = 0;
      for (let i = 0; i < NADV; i++) { const b = bidsFn(i, qi); if (b > b1) { b2 = b1; b1 = b; w = i; } else if (b > b2) b2 = b; }
      if (w >= 0) { spend[w] += b2; conv[w] += cvr[w][qi]; }
    }
    return { spend, conv };
  }
  function autobid(mode, ratio) {
    // 两种模式都遵守广告主报的约束“平均 CPA ≤ tCPA”，出价 = μ_i × tCPA_i × 转化率。
    // adv：μ_i 最大化广告主利润 V·conv − spend（二价下无约束最优是 μ = V/tCPA，即真实出价）；
    // plat：μ_i 最大化花费。两者都对其他人固定做最优反应，迭代 6 轮（Aggarwal–Badanidiyuru–Mehta 2019 的统一乘数）。
    const V = tcpa.map((t) => t * ratio);
    const mu = new Array(NADV).fill(1);
    for (let round = 0; round < 6; round++) {
      for (let i = 0; i < NADV; i++) {
        let best = { m: 0.3, obj: -Infinity };
        for (let m = 0.3; m <= 4.0001; m += 0.05) {
          const trial = mu.slice(); trial[i] = m;
          const r = runAuctions((k, qi) => trial[k] * tcpa[k] * cvr[k][qi]);
          const cpa = r.conv[i] > 0 ? r.spend[i] / r.conv[i] : 0;
          if (cpa > tcpa[i] + 1e-9) continue;
          const obj = mode === "adv" ? V[i] * r.conv[i] - r.spend[i] : r.spend[i];
          if (obj > best.obj + 1e-9) best = { m, obj };
        }
        mu[i] = best.m;
      }
    }
    const r = runAuctions((k, qi) => mu[k] * tcpa[k] * cvr[k][qi]);
    return finish(r, V, mu);
  }
  function finish(r, V, mu) {
    const rows = [];
    let spend = 0, conv = 0, profit = 0;
    for (let i = 0; i < NADV; i++) {
      const p = V[i] * r.conv[i] - r.spend[i];
      rows.push({ i, spend: r.spend[i], conv: r.conv[i], cpa: r.conv[i] > 0 ? r.spend[i] / r.conv[i] : 0, profit: p, mu: mu ? mu[i] : null });
      spend += r.spend[i]; conv += r.conv[i]; profit += p;
    }
    return { rows, spend, conv, profit };
  }

  // ---------- ④ 的数学：固定费 vs GSP ----------
  const A1 = 100, A2 = 60;
  function auctionMarket(v) {
    const s = v.slice().sort((a, b) => b - a);
    const v1 = s[0] || 0, v2 = s[1] || 0, v3 = s[2] || 0;
    const p2 = A2 * v3, p1 = (A1 - A2) * v2 + p2;
    const welfare = A1 * v1 + A2 * v2;
    return { revenue: p1 + p2, welfare, surplus: welfare - (p1 + p2), p1, p2 };
  }
  function feeMarket(v, F) {
    const thr = F / A1;
    const willing = v.filter((x) => x >= thr);
    if (willing.length === 0) return { revenue: 0, welfare: 0, surplus: 0, willing: 0 };
    const mean = willing.reduce((a, b) => a + b, 0) / willing.length;
    if (willing.length === 1) return { revenue: F, welfare: A1 * mean, surplus: A1 * mean - F, willing: 1 };
    const rev = F + F * A2 / A1;
    const welfare = (A1 + A2) * mean;
    return { revenue: rev, welfare, surplus: welfare - rev, willing: willing.length };
  }
  // 需求不确定：所有卖家价值乘以一个共同冲击 exp(σ·z)，z 取分位点近似
  const ZS = [-1.645, -1.036, -0.674, -0.385, -0.126, 0.126, 0.385, 0.674, 1.036, 1.645];
  function expected(fn, v, sigma) {
    if (sigma <= 0) return fn(v);
    let acc = null;
    for (const z of ZS) {
      const r = fn(v.map((x) => x * Math.exp(sigma * z - sigma * sigma / 2)));
      if (!acc) acc = { revenue: 0, welfare: 0, surplus: 0 };
      acc.revenue += r.revenue / ZS.length; acc.welfare += r.welfare / ZS.length; acc.surplus += r.surplus / ZS.length;
    }
    return acc;
  }

  // ---------- 骨架 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("📈 广告拍卖的经济学：一个机制怎么定价、怎么赚钱、在哪里反噬", "📈 The economics of the ad auction: how one mechanism prices, earns, and bites back")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="${P}tabs">
          <button data-tab="kw" class="on">${T("① 关键词经济学", "① Keyword economics")}</button>
          <button data-tab="load">${T("② 广告负载 vs 信任", "② Ad load vs trust")}</button>
          <button data-tab="auto">${T("③ 自动出价", "③ Autobidding")}</button>
          <button data-tab="fee">${T("④ 固定费 vs 拍卖", "④ Flat fee vs auction")}</button>
        </div>
      </div>
      <div id="${P}pane"></div>
      <div class="stat-row" id="${P}stats"></div>
      <p class="demo-tip">${T(
        "在 ② 把广告位推到 <strong>6</strong>：第一年收入上升，第 24 个月的信任和 24 个月累计收入却下降——机制只和它所处的与用户的重复博弈一样好；再把贴现因子调低，看“现在收割”什么时候变得理性。然后到 ③ 切换自动出价的目标：同样满足你报的 CPA 约束，“为平台优化”让你转化更多、利润更少、平台收入更高——这就是“我们替你出价”为什么需要一条利益冲突规则。最后在 ④ 拖固定费：它只在一个窄窗口里赢过拍卖，加上需求不确定性后窗口消失。",
        "In ② push ad load to <strong>6</strong>: year-one revenue rises while month-24 trust and 24-month cumulative revenue fall — the mechanism is only as good as the repeated game with users; then lower the discount factor and watch when “harvest now” becomes rational. In ③ flip the autobidder's objective: both settings satisfy the CPA you stated, yet “optimize for the platform” gives you more conversions, less profit and the platform more revenue — why “we bid for you” needs a conflict-of-interest rule. In ④ drag the flat fee: it beats the auction only inside a narrow window, and the window vanishes once demand is uncertain."
      )}</p>
    </div>`;

  const pane = root.querySelector("#" + P + "pane");
  const $ = (id) => root.querySelector("#" + P + id);

  // ---------- 标签 ① ----------
  function renderKw() {
    const inputs = (arr, key, step, min, max) => arr.map((v, i) => `<input class="pm-in" type="number" step="${step}" min="${min}" max="${max}" value="${v}" data-key="${key}" data-i="${i}" style="width:58px" />`).join(" ");
    pane.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("5 个广告主：每次点击价值（元）", "5 advertisers: value per click ($)")} ${names.join(" / ")}</label>
          <div>${inputs(S.vals, "vals", 1, 0, 200)}</div>
          <label class="demo-label" style="margin-top:8px">${T("预测点击率 pCTR（相对质量 q）", "Predicted CTR (relative quality q)")}</label>
          <div>${inputs(S.q, "q", 0.1, 0.1, 3)}</div>
          <label class="demo-label" style="margin-top:8px">${T("3 个位置的基础点击率 α", "Base click rate α of the 3 slots")}</label>
          <div>${inputs(S.alpha, "alpha", 0.01, 0, 1)}</div>
          <label class="demo-label" style="margin-top:8px">${T("每次点击保留价 r =", "Per-click reserve r =")} <b id="${P}r">${f1(S.reserve)}</b></label>
          <input class="demo-slider" type="range" min="0" max="30" step="0.5" value="${S.reserve}" id="${P}r-in" />
          <label class="demo-label" style="margin-top:8px">${T("这个关键词每天的查询量 =", "Daily queries for this keyword =")} <b id="${P}vol">${f0(Math.pow(10, S.volLog))}</b></label>
          <input class="demo-slider" type="range" min="3" max="7" step="0.05" value="${S.volLog}" id="${P}vol-in" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("按“分数 = 价值 × pCTR”排序，EOS 均衡（= VCG）支付", "Ranked by score = value × pCTR; EOS-equilibrium (= VCG) payments")}</label>
          <div id="${P}kw-table"></div>
          <div class="demo-log" id="${P}kw-log"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("每次查询收入随保留价 r 变化（竖线 = 当前 r）", "Revenue per query as the reserve r varies (marker = current r)")}</label>
        <div id="${P}kw-chart"></div>
      </div>`;
    pane.querySelectorAll("input.pm-in").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value); if (!isFinite(v)) return;
      S[inp.dataset.key][+inp.dataset.i] = v; paintKw();
    }));
    $("r-in").addEventListener("input", (e) => { S.reserve = +e.target.value; paintKw(); });
    $("vol-in").addEventListener("input", (e) => { S.volLog = +e.target.value; paintKw(); });
    paintKw();
  }
  function paintKw() {
    $("r").textContent = f1(S.reserve);
    const vol = Math.pow(10, S.volLog);
    $("vol").textContent = f0(vol);
    const a = positionAuction(S.vals, S.q, S.alpha, S.reserve, "score");
    const b = positionAuction(S.vals, S.q, S.alpha, S.reserve, "bid");
    const rows = a.rows.map((r) => `<tr><th>${T("位置", "Slot")} ${r.j + 1}</th><td>${names[r.i]}</td><td>${f1(r.score)}</td><td>${(r.clicks).toFixed(3)}</td><td>${cur(r.ppc)}</td><td>${cur(r.total)}</td></tr>`).join("");
    $("kw-table").innerHTML = `<table class="pm"><tr><th></th><th>${T("广告主", "Advertiser")}</th><th>${T("分数", "Score")}</th><th>${T("期望点击", "Exp. clicks")}</th><th>${T("每次点击价", "Price/click")}</th><th>${T("每次查询付", "Pays/query")}</th></tr>${rows}</table>`;
    const annual = a.revenue * vol * 365;
    const lines = [];
    lines.push(`<div class="ok">${T("每次查询收入", "Revenue per query")} <b>${cur(a.revenue)}</b>${T("；用户价值代理（期望有用点击）", "; user-value proxy (expected useful clicks)")} <b>${a.userValue.toFixed(3)}</b>${T("；广告主总价值", "; total advertiser value")} <b>${cur(a.welfare)}</b>${T("。", ".")}</div>`);
    lines.push(`<div>${T("× 每天", "× ")} ${f0(vol)} ${T("次查询 × 365 天 = 年收入", "queries/day × 365 = annual revenue")} <b>${money(annual)}</b>${T("——一个关键词。", " — from one keyword.")}</div>`);
    lines.push(`<div>${T("对照：按出价排序（Overture 式）的用户价值代理", "Compare: ranking by bid alone (Overture style) gives a user-value proxy of")} <b>${b.userValue.toFixed(3)}</b>${T("、广告主总价值", ", total advertiser value")} <b>${cur(b.welfare)}</b>${T("。分数排序让用户多点、广告主多得——福利特征也是收入特征。", ". Score ranking gives users more clicks and advertisers more value — the welfare feature is the revenue feature.")}</div>`);
    lines.push(`<div class="warn">${T("参考：若大家“说真话”按 GSP 付下一名的价，每次查询付", "Reference: if everyone bid truthfully under GSP's “pay the next bid”, the payment would be")} <b>${cur(a.truthfulGsp)}</b>${T("——但那不是均衡（阶段 6.5）。", " — but that is not an equilibrium (Stage 6.5).")}${a.excluded ? T(" 保留价排除了 " + a.excluded + " 个广告主。", " The reserve excludes " + a.excluded + " advertiser(s).") : ""}</div>`);
    $("kw-log").innerHTML = lines.join("");
    const maxV = Math.max(...S.vals, 1);
    const res = lineChart({ fns: [{ f: (r) => positionAuction(S.vals, S.q, S.alpha, r, "score").revenue, cls: "line" }], lo: 0, hi: maxV, xlabel: T("保留价 r", "reserve r"), markerX: S.reserve, markerLabel: "r", forceZero: true, uid: P + "kwc" });
    $("kw-chart").innerHTML = chartBlock(res, [["var(--orange)", T("每次查询收入", "revenue per query")]]);
  }

  // ---------- 标签 ② ----------
  function renderLoad() {
    pane.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("你选的广告位数 L =", "Your ad load L =")} <b id="${P}L">${S.load}</b></label>
          <input class="demo-slider" type="range" min="1" max="6" step="1" value="${S.load}" id="${P}L-in" />
          <label class="demo-label" style="margin-top:8px">${T("用户容忍度（信任不变的负载）=", "User tolerance (load at which trust is flat) =")} <b id="${P}tol">${f1(S.tol)}</b></label>
          <input class="demo-slider" type="range" min="1" max="5" step="0.1" value="${S.tol}" id="${P}tol-in" />
          <label class="demo-label" style="margin-top:8px">${T("月贴现因子 δ =", "Monthly discount factor δ =")} <b id="${P}d">${f2(S.delta)}</b></label>
          <input class="demo-slider" type="range" min="0.80" max="1" step="0.01" value="${S.delta}" id="${P}d-in" />
          <div class="demo-log" id="${P}load-log"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("累计贴现收入（万元）：你选的负载 vs 长期最优负载", "Cumulative discounted revenue: your load vs the long-run optimal load")}</label>
          <div id="${P}load-chart"></div>
          <div class="demo-meta">${T("模型：信任 τ 从 0.8 起，每月 τ += 0.01 × (容忍度 − L)，夹在 [0, 1]；使用量 = τ；月收入 = 使用量 × Σ 位置点击率 × 100。", "Model: trust τ starts at 0.8 and moves by 0.01 × (tolerance − L) per month, clamped to [0, 1]; usage = τ; monthly revenue = usage × Σ slot CTR × 100.")}</div>
        </div>
      </div>`;
    $("L-in").addEventListener("input", (e) => { S.load = +e.target.value; paintLoad(); });
    $("tol-in").addEventListener("input", (e) => { S.tol = +e.target.value; paintLoad(); });
    $("d-in").addEventListener("input", (e) => { S.delta = +e.target.value; paintLoad(); });
    paintLoad();
  }
  function paintLoad() {
    $("L").textContent = S.load; $("tol").textContent = f1(S.tol); $("d").textContent = f2(S.delta);
    const mine = simulateLoad(S.load, S.tol, S.delta);
    const best = bestLoad(S.tol, S.delta);
    const interp = (arr) => (x) => { const i = Math.max(0, Math.min(23, Math.floor(x))); const t = x - i; const j = Math.min(23, i + 1); return arr[i] + (arr[j] - arr[i]) * t; };
    const res = lineChart({ fns: [{ f: interp(mine.cum), cls: "line" }, { f: interp(best.cum), cls: "line2" }], lo: 0, hi: 23, xlabel: T("月", "month"), forceZero: true, uid: P + "ldc" });
    $("load-chart").innerHTML = chartBlock(res, [["var(--orange)", T("你选的负载 L = " + S.load, "your load L = " + S.load)], ["var(--blue)", T("长期最优 L* = " + best.L, "long-run optimal L* = " + best.L)]]);
    const lines = [];
    lines.push(`<div>${T("第一年收入", "Year-one revenue")}${T("：", ": ")}<b>${f0(mine.year1)}</b>${T("（最优负载下 " + f0(best.year1) + "）", " (vs " + f0(best.year1) + " at the optimal load)")}</div>`);
    lines.push(`<div>${T("第 24 个月的信任", "Trust at month 24")}${T("：", ": ")}<b>${f2(mine.trustEnd)}</b>${T("（最优负载下 " + f2(best.trustEnd) + "）", " (vs " + f2(best.trustEnd) + ")")}</div>`);
    lines.push(`<div class="${mine.cumTotal >= best.cumTotal - 1e-9 ? "ok" : "bad"}">${T("24 个月累计贴现收入", "24-month cumulative discounted revenue")}${T("：", ": ")}<b>${f0(mine.cumTotal)}</b>${T(" vs 最优 ", " vs optimal ")}<b>${f0(best.cumTotal)}</b>${mine.cumTotal >= best.cumTotal - 1e-9 ? T("——你的负载就是长期最优。", " — your load is the long-run optimum.") : T("——“现在收割”让你少赚了 " + f0(best.cumTotal - mine.cumTotal) + "。", " — “harvesting now” cost you " + f0(best.cumTotal - mine.cumTotal) + ".")}</div>`);
    if (S.load > S.tol && mine.year1 > best.year1) lines.push(`<div class="warn">${T("注意：你的第一年收入更高。按季度考核的团队会选它——这就是阶段 3.1 的重复博弈在组织里的失效方式。", "Note: your year-one revenue is higher. A team judged quarterly would pick it — this is how Stage 3.1's repeated game fails inside an organization.")}</div>`);
    if (S.delta < 0.9) lines.push(`<div class="warn">${T("δ 很低：未来几乎不值钱时，高负载真的成了理性选择——无名氏定理的另一面。", "δ is low: when the future is nearly worthless, a high load really is rational — the other face of the folk theorem.")}</div>`);
    $("load-log").innerHTML = lines.join("");
  }

  // ---------- 标签 ③ ----------
  function renderAuto() {
    pane.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("平台的自动出价器为谁优化？", "Whom does the platform's autobidder optimize for?")}</label>
        <div class="demo-btns">
          <button class="demo-btn ${S.mode === "adv" ? "active" : ""}" data-mode="adv">${T("为广告主利润：约束内最大化利润（≈ 真实出价）", "For advertiser profit: max profit within the constraint (≈ truthful bid)")}</button>
          <button class="demo-btn ${S.mode === "plat" ? "active" : ""}" data-mode="plat">${T("为平台收入：在 CPA ≤ 目标内尽量多花", "For platform revenue: spend as much as CPA ≤ target allows")}</button>
        </div>
        <label class="demo-label" style="margin-top:8px">${T("广告主的真实价值 / 报给平台的目标 CPA =", "Advertiser's true value / stated target CPA =")} <b id="${P}ratio">${f2(S.ratio)}</b></label>
        <input class="demo-slider" type="range" min="1" max="2" step="0.05" value="${S.ratio}" id="${P}ratio-in" />
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("6 个广告主 × 400 类查询，1 个位置，二价", "6 advertisers × 400 query types, one slot, second price")}</label>
          <div id="${P}auto-table"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("两种目标的对比", "The two objectives compared")}</label>
          <div id="${P}auto-cmp"></div>
          <div class="demo-log" id="${P}auto-log"></div>
        </div>
      </div>`;
    pane.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => {
      S.mode = b.dataset.mode; pane.querySelectorAll("[data-mode]").forEach((x) => x.classList.toggle("active", x === b)); paintAuto();
    }));
    $("ratio-in").addEventListener("input", (e) => { S.ratio = +e.target.value; paintAuto(); });
    paintAuto();
  }
  let autoCache = { key: null, adv: null, plat: null };
  function autoBoth() {
    const key = S.ratio.toFixed(3);
    if (autoCache.key !== key) autoCache = { key, adv: autobid("adv", S.ratio), plat: autobid("plat", S.ratio) };
    return autoCache;
  }
  function paintAuto() {
    $("ratio").textContent = f2(S.ratio);
    const both = autoBoth();
    const cur_ = S.mode === "adv" ? both.adv : both.plat;
    const rows = cur_.rows.map((r) => `<tr><th>${T("广告主", "Adv.")} ${r.i + 1}</th><td>${tcpa[r.i]}</td><td>${f1(tcpa[r.i] * S.ratio)}</td><td>${f0(r.spend)}</td><td>${f1(r.conv)}</td><td>${f1(r.cpa)}</td><td class="${r.profit < 0 ? "hl" : ""}">${f0(r.profit)}</td></tr>`).join("");
    $("auto-table").innerHTML = `<table class="pm"><tr><th></th><th>${T("目标 CPA", "Target CPA")}</th><th>${T("真实价值", "True value")}</th><th>${T("花费", "Spend")}</th><th>${T("转化", "Conv.")}</th><th>${T("实际 CPA", "Actual CPA")}</th><th>${T("利润", "Profit")}</th></tr>${rows}</table>`;
    const cell = (title, r, hl) => `<div class="cmp-cell ${hl ? "hl" : "cold"}"><h5>${title}</h5><div>${T("平台收入", "Platform revenue")} <b>${f0(r.spend)}</b></div><div>${T("总转化", "Total conversions")} <b>${f1(r.conv)}</b></div><div>${T("广告主总利润", "Total advertiser profit")} <b>${f0(r.profit)}</b></div></div>`;
    $("auto-cmp").innerHTML = `<div class="cmp">${cell(T("为广告主优化", "For the advertiser"), both.adv, S.mode === "adv")}${cell(T("为平台优化", "For the platform"), both.plat, S.mode === "plat")}</div>`;
    const gap = both.plat.spend - both.adv.spend, loss = both.adv.profit - both.plat.profit;
    const lines = [];
    lines.push(`<div class="${gap > 0 ? "bad" : "ok"}">${T("自动出价缺口：平台收入 +", "Autobidding gap: platform revenue +")}<b>${f0(gap)}</b>${T("，广告主利润 −", ", advertiser profit −")}<b>${f0(loss)}</b>${T("。两种出价都满足广告主报的 CPA 约束。", ". Both bidding rules satisfy the CPA constraint the advertisers stated.")}</div>`);
    if (S.mode === "plat") lines.push(`<div>${T("平台把每个人的出价乘以 μ（表中未列出，约 " + both.plat.rows.map((r) => f2(r.mu)).join(" / ") + "），直到平均 CPA 恰好碰到目标——买进了边际成本高于真实价值的转化。", "The platform scales each advertiser's bids by μ (≈ " + both.plat.rows.map((r) => f2(r.mu)).join(" / ") + ") until average CPA just touches the target — buying conversions whose marginal cost exceeds true value.")}</div>`);
    if (gap <= 1e-6 && S.ratio > 1.05) lines.push(`<div class="ok">${T("目标 CPA 远低于真实价值：约束对两种目标都绑死了，利益冲突消失——代价是你买到的转化比真实出价时少。", "Target CPA far below true value: the constraint binds for both objectives, so the conflict disappears — at the cost of fewer conversions than truthful bidding would buy.")}</div>`);
    if (S.ratio <= 1.05) lines.push(`<div class="warn">${T("目标 CPA ≈ 真实价值：把缰绳交给了平台，“用满约束”会把你的利润压到零附近。", "Target CPA ≈ true value: you handed over the leash; “using up the constraint” drives your profit toward zero.")}</div>`);
    lines.push(`<div>${T("这是阶段 4.5 的委托代理问题：出价的算法属于卖家。阶段 19.3 会问，当双方都是 AI 智能体时“激励相容”还剩什么。", "This is Stage 4.5's principal–agent problem: the bidding algorithm belongs to the seller. Stage 19.3 asks what “incentive compatible” still means when both sides are AI agents.")}</div>`);
    $("auto-log").innerHTML = lines.join("");
  }

  // ---------- 标签 ④ ----------
  function renderFee() {
    pane.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("5 个卖家每次点击的价值（元）；推广位 1 = 100 次点击/月，推广位 2 = 60 次", "5 sellers' value per click ($); slot 1 = 100 clicks/month, slot 2 = 60")}</label>
          <div>${S.sv.map((v, i) => `<input class="pm-in" type="number" step="0.5" min="0" max="50" value="${v}" data-i="${i}" style="width:58px" />`).join(" ")}</div>
          <label class="demo-label" style="margin-top:8px">${T("固定费 F（推广位 1 每月；推广位 2 收 0.6F）=", "Flat fee F (slot 1 per month; slot 2 charged 0.6F) =")} <b id="${P}F">${f0(S.fee)}</b></label>
          <input class="demo-slider" type="range" min="0" max="800" step="10" value="${S.fee}" id="${P}F-in" />
          <label class="demo-label" style="margin-top:8px">${T("需求不确定性 σ（所有卖家价值的共同月度冲击）=", "Demand uncertainty σ (a common monthly shock to all values) =")} <b id="${P}sig">${f2(S.sigma)}</b></label>
          <input class="demo-slider" type="range" min="0" max="0.8" step="0.05" value="${S.sigma}" id="${P}sig-in" />
          <div id="${P}fee-cmp"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("期望收入随固定费 F 变化 vs GSP 拍卖（水平线）", "Expected revenue as F varies vs the GSP auction (flat line)")}</label>
          <div id="${P}fee-chart"></div>
          <div class="demo-log" id="${P}fee-log"></div>
        </div>
      </div>`;
    pane.querySelectorAll("input.pm-in").forEach((inp) => inp.addEventListener("change", () => { const v = parseFloat(inp.value); if (isFinite(v)) { S.sv[+inp.dataset.i] = v; paintFee(); } }));
    $("F-in").addEventListener("input", (e) => { S.fee = +e.target.value; paintFee(); });
    $("sig-in").addEventListener("input", (e) => { S.sigma = +e.target.value; paintFee(); });
    paintFee();
  }
  function paintFee() {
    $("F").textContent = f0(S.fee); $("sig").textContent = f2(S.sigma);
    const auc = expected(auctionMarket, S.sv, S.sigma);
    const fee = expected((v) => feeMarket(v, S.fee), S.sv, S.sigma);
    const cell = (title, r, hl) => `<div class="cmp-cell ${hl ? "hl" : "cold"}"><h5>${title}</h5><div>${T("收入", "Revenue")} <b>${f0(r.revenue)}</b></div><div>${T("卖家总价值", "Seller value")} <b>${f0(r.welfare)}</b></div><div>${T("卖家剩余", "Seller surplus")} <b>${f0(r.surplus)}</b></div></div>`;
    $("fee-cmp").innerHTML = `<div class="cmp">${cell(T("固定费 F = " + f0(S.fee), "Flat fee F = " + f0(S.fee)), fee, fee.revenue > auc.revenue)}${cell(T("GSP 拍卖（EOS = VCG）", "GSP auction (EOS = VCG)"), auc, auc.revenue >= fee.revenue)}</div>`;
    const maxF = Math.max(...S.sv) * A1 * 1.2 + 10;
    const res = lineChart({ fns: [{ f: (F) => expected((v) => feeMarket(v, F), S.sv, S.sigma).revenue, cls: "line" }, { f: () => auc.revenue, cls: "line2" }], lo: 0, hi: maxF, xlabel: T("固定费 F", "flat fee F"), markerX: S.fee, markerLabel: "F", forceZero: true, uid: P + "fec" });
    $("fee-chart").innerHTML = chartBlock(res, [["var(--orange)", T("固定费的期望收入", "flat fee, expected revenue")], ["var(--blue)", T("拍卖的期望收入", "auction, expected revenue")]]);
    // 固定费赢的窗口（σ = 0 时）
    let lo = null, hi = null;
    for (let F = 0; F <= maxF; F += 5) { const r = expected((v) => feeMarket(v, F), S.sv, S.sigma).revenue; if (r > auc.revenue + 1e-9) { if (lo == null) lo = F; hi = F; } }
    const lines = [];
    const d = fee.revenue - auc.revenue;
    lines.push(`<div class="${d > 0 ? "ok" : "bad"}">${T("固定费 − 拍卖 = ", "Flat fee − auction = ")}<b>${(d >= 0 ? "+" : "") + f0(d)}</b>${d > 0 ? T("：固定费赢了——你猜对了需求。", ": the flat fee wins — you guessed demand right.") : T("：拍卖赢了。", ": the auction wins.")}</div>`);
    if (lo != null) lines.push(`<div>${T("固定费赢过拍卖的窗口：F ∈ [" + f0(lo) + ", " + f0(hi) + "]。窗口之外，要么没人买（收入 0），要么把位子便宜卖了。", "The window where the flat fee beats the auction: F in [" + f0(lo) + ", " + f0(hi) + "]. Outside it, either nobody buys (revenue 0) or you sold the slot cheap.")}</div>`);
    else lines.push(`<div class="warn">${T("没有任何固定费能赢过拍卖：需求一不确定，拍卖“自动适应”的价值就压过了它留给卖家的信息租金。", "No flat fee beats the auction: once demand is uncertain, the auction's ability to adapt outweighs the information rent it leaves with sellers.")}</div>`);
    lines.push(`<div>${T("拍卖把信息租金（阶段 5.2）留给卖家，买的是对未知需求的稳健性——这就是 Google 面对几百万个关键词时的处境。", "The auction leaves information rent (Stage 5.2) with sellers and buys robustness to unknown demand — Google's position across millions of keywords.")}</div>`);
    $("fee-log").innerHTML = lines.join("");
  }

  // ---------- 统计行（四个标签的数字都算） ----------
  function paintStats() {
    const kw = positionAuction(S.vals, S.q, S.alpha, S.reserve, "score");
    const vol = Math.pow(10, S.volLog);
    const ld = simulateLoad(S.load, S.tol, S.delta);
    const both = autoBoth();
    const auc = expected(auctionMarket, S.sv, S.sigma), fee = expected((v) => feeMarket(v, S.fee), S.sv, S.sigma);
    const gap = both.plat.spend - both.adv.spend, dfee = fee.revenue - auc.revenue;
    const stat = (k, v, cls) => `<div class="stat"><div class="k">${k}</div><div class="v ${cls || ""}">${v}</div></div>`;
    $("stats").innerHTML = [
      stat(T("每次查询收入", "Revenue / query"), cur(kw.revenue), "acc"),
      stat(T("该关键词年收入", "Annual revenue, this keyword"), money(kw.revenue * vol * 365)),
      stat(T("第 24 个月信任", "Trust at month 24"), f2(ld.trustEnd), ld.trustEnd >= 0.8 ? "pos" : ld.trustEnd < 0.4 ? "neg" : ""),
      stat(T("自动出价缺口（平台多收）", "Autobidding gap (extra platform revenue)"), (gap >= 0 ? "+" : "") + f0(gap), gap > 0 ? "neg" : "pos"),
      stat(T("固定费 − 拍卖", "Flat fee − auction"), (dfee >= 0 ? "+" : "") + f0(dfee), dfee > 0 ? "pos" : "neg"),
    ].join("");
  }

  // ---------- 标签切换 ----------
  function render() {
    if (S.tab === "kw") renderKw();
    else if (S.tab === "load") renderLoad();
    else if (S.tab === "auto") renderAuto();
    else renderFee();
    paintStats();
  }
  root.querySelectorAll("#" + P + "tabs button").forEach((b) => b.addEventListener("click", () => {
    S.tab = b.dataset.tab;
    root.querySelectorAll("#" + P + "tabs button").forEach((x) => x.classList.toggle("on", x === b));
    render();
  }));
  // 任何输入变化后刷新统计行
  root.addEventListener("input", paintStats);
  root.addEventListener("change", paintStats);
  root.addEventListener("click", (e) => { if (e.target.closest("[data-mode]")) paintStats(); });
  render();
}
