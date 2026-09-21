// 交互演示：寻租竞赛沙盘——① 塔洛克竞赛（对称/不对称、封顶、改成拍卖）；② 集中收益 vs 分散成本（奥尔森式组织概率与坏政策通过区）；
// ③ 布坎南–塔洛克宪法选择（外部成本 + 决策成本曲线与最优多数门槛）。所有数字都是真算的。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 状态 ----------
  const s1 = { V: 10, n: 4, r: 1, asym: false, c1: 0.5, cap: false, capK: 1.0, auction: false };
  const s2 = { k: 4000, N: 330e6, G: 1000, C: 3300, a: -2, b: 1, d: 0.5 };
  const s3 = { E0: 100, alpha: 2, D0: 12, beta: 1.2 };
  let tab = 1;

  const fmtM = (x) => (Math.abs(x) >= 100 ? x.toFixed(0) : Math.abs(x) >= 10 ? x.toFixed(1) : x.toFixed(2));
  const pct = (x) => (x * 100).toFixed(x * 100 >= 10 ? 0 : 1) + "%";
  const big = (x) => {
    if (!en) {
      if (x >= 1e8) return (x / 1e8).toFixed(x >= 1e9 ? 0 : 1) + " 亿";
      if (x >= 1e4) return (x / 1e4).toFixed(x >= 1e5 ? 0 : 1) + " 万";
      return String(Math.round(x));
    }
    if (x >= 1e9) return (x / 1e9).toFixed(x >= 1e10 ? 0 : 1) + "B";
    if (x >= 1e6) return (x / 1e6).toFixed(x >= 1e7 ? 0 : 1) + "M";
    if (x >= 1e3) return (x / 1e3).toFixed(x >= 1e4 ? 0 : 1) + "k";
    return String(Math.round(x));
  };
  const $ = (id) => root.querySelector("#" + id);

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🏛️ 寻租竞赛沙盘：烧掉的租、通过的坏政策与最优多数", "🏛️ The rent-seeking sandbox: burned rents, bad policies that pass, and the optimal majority")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="rs-tabs">
          <button data-tab="1" class="on">${T("① 塔洛克竞赛", "① Tullock contest")}</button>
          <button data-tab="2">${T("② 集中 vs 分散", "② Concentrated vs diffuse")}</button>
          <button data-tab="3">${T("③ 宪法选择", "③ Constitutional choice")}</button>
        </div>
      </div>

      <div id="rs-p1">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("租的价值 V（百万）=", "Rent V ($M) =")} <b id="rs-V-v"></b></label>
            <input class="demo-slider" type="range" min="1" max="50" step="1" value="${s1.V}" id="rs-V" />
            <label class="demo-label">${T("争夺者人数 n =", "Number of contestants n =")} <b id="rs-n-v"></b></label>
            <input class="demo-slider" type="range" min="1" max="12" step="1" value="${s1.n}" id="rs-n" />
            <label class="demo-label">${T("钱的决定性 r（r=1 抽签式；越大越“花最多者赢”）=", "Decisiveness r (r=1 lottery-like; larger = “biggest spender wins”) =")} <b id="rs-r-v"></b></label>
            <input class="demo-slider" type="range" min="0.2" max="2" step="0.1" value="${s1.r}" id="rs-r" />
            <div class="demo-btns" style="margin-top:8px">
              <button class="demo-btn" id="rs-asym">${T("不对称成本：关", "Asymmetric cost: off")}</button>
              <button class="demo-btn" id="rs-cap">${T("游说封顶：关", "Lobbying cap: off")}</button>
              <button class="demo-btn" id="rs-auction">${T("改成拍卖：关", "Auction it instead: off")}</button>
            </div>
            <div id="rs-asym-box" style="display:none">
              <label class="demo-label">${T("在位者每单位影响力的成本 c₁（其他人 = 1）=", "Incumbent's cost per unit of influence c₁ (others = 1) =")} <b id="rs-c1-v"></b></label>
              <input class="demo-slider" type="range" min="0.1" max="1" step="0.05" value="${s1.c1}" id="rs-c1" />
            </div>
            <div id="rs-cap-box" style="display:none">
              <label class="demo-label">${T("每人花费上限 K（百万）=", "Spending cap per contestant K ($M) =")} <b id="rs-capK-v"></b></label>
              <input class="demo-slider" type="range" min="0.1" max="10" step="0.1" value="${s1.capK}" id="rs-capK" />
            </div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("均衡结果", "Equilibrium")}</label>
            <div class="demo-log" id="rs-log1"></div>
            <div id="rs-bars"></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("耗散比例 vs 争夺者人数 n（青：当前 r 的塔洛克竞赛；蓝：带封顶；绿：拍卖）", "Dissipation share vs number of contestants n (teal: Tullock contest at current r; blue: with cap; green: auction)")}</label>
          <div id="rs-chart1"></div>
        </div>
      </div>

      <div id="rs-p2" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("受益群体规模 k（对数刻度）=", "Beneficiary group size k (log scale) =")} <b id="rs-k-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="8" step="0.1" value="${Math.log10(s2.k).toFixed(1)}" id="rs-k" />
            <label class="demo-label">${T("受损群体规模 N（对数刻度）=", "Loser group size N (log scale) =")} <b id="rs-N-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="9" step="0.1" value="${Math.log10(s2.N).toFixed(1)}" id="rs-N" />
            <label class="demo-label">${T("总收益 G（百万）=", "Total benefit G ($M) =")} <b id="rs-G-v"></b></label>
            <input class="demo-slider" type="range" min="10" max="10000" step="10" value="${s2.G}" id="rs-G" />
            <label class="demo-label">${T("总成本 C（百万）=", "Total cost C ($M) =")} <b id="rs-C-v"></b></label>
            <input class="demo-slider" type="range" min="10" max="10000" step="10" value="${s2.C}" id="rs-C" />
            <label class="demo-label">${T("组织概率（可编辑的奥尔森式 logistic）：P = 1 / (1 + exp(−(a + b·ln(人均赌注) − d·ln(群体规模))))", "Probability of organising (editable Olson-style logistic): P = 1 / (1 + exp(−(a + b·ln(stake per head) − d·ln(group size))))")}</label>
            <div class="demo-row">
              <span>a</span> <input class="pm-in" id="rs-a" value="${s2.a}" style="width:52px" />
              <span>b</span> <input class="pm-in" id="rs-b" value="${s2.b}" style="width:52px" />
              <span>d</span> <input class="pm-in" id="rs-d" value="${s2.d}" style="width:52px" />
            </div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("谁会到场、政策会不会通过", "Who shows up, and does the policy pass")}</label>
            <div class="demo-log" id="rs-log2"></div>
            <div id="rs-bars2"></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("通过概率 vs 受益群体规模 log₁₀(k)（青：通过概率；蓝：受益方组织概率；红：受损方组织概率）", "Pass probability vs beneficiary group size log₁₀(k) (teal: pass probability; blue: beneficiaries organise; red: losers organise)")}</label>
          <div id="rs-chart2"></div>
        </div>
      </div>

      <div id="rs-p3" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("外部成本 E(m) = E₀·(1 − m)^α：E₀ =", "External cost E(m) = E₀·(1 − m)^α: E₀ =")} <b id="rs-E0-v"></b></label>
            <input class="demo-slider" type="range" min="10" max="300" step="5" value="${s3.E0}" id="rs-E0" />
            <label class="demo-label">${T("α（外部成本随门槛下降的速度）=", "α (how fast external cost falls with the threshold) =")} <b id="rs-alpha-v"></b></label>
            <input class="demo-slider" type="range" min="0.5" max="4" step="0.1" value="${s3.alpha}" id="rs-alpha" />
            <label class="demo-label">${T("决策成本 D(m) = D₀·[m/(1.02 − m)]^β：D₀ =", "Decision cost D(m) = D₀·[m/(1.02 − m)]^β: D₀ =")} <b id="rs-D0-v"></b></label>
            <input class="demo-slider" type="range" min="1" max="60" step="1" value="${s3.D0}" id="rs-D0" />
            <label class="demo-label">${T("β（决策成本在接近一致同意时的陡峭程度）=", "β (how steeply decision cost rises near unanimity) =")} <b id="rs-beta-v"></b></label>
            <input class="demo-slider" type="range" min="0.5" max="2.5" step="0.1" value="${s3.beta}" id="rs-beta" />
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("最优多数门槛", "Optimal majority threshold")}</label>
            <div class="demo-log" id="rs-log3"></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("两条成本曲线与它们的和（青：E + D；蓝：外部成本 E；红：决策成本 D；竖线 = 最优门槛 m*）", "The two cost curves and their sum (teal: E + D; blue: external cost E; red: decision cost D; vertical line = optimal threshold m*)")}</label>
          <div id="rs-chart3"></div>
        </div>
      </div>

      <div class="stat-row">
        <div class="stat"><div class="k">${T("① 耗散比例", "① Dissipation share")}</div><div class="v acc" id="rs-st-diss">–</div></div>
        <div class="stat"><div class="k">${T("① 公共收入", "① Public revenue")}</div><div class="v" id="rs-st-rev">–</div></div>
        <div class="stat"><div class="k">${T("② 期望福利（百万）", "② Expected welfare ($M)")}</div><div class="v" id="rs-st-wel">–</div></div>
        <div class="stat"><div class="k">${T("③ 最优多数 m*", "③ Optimal majority m*")}</div><div class="v" id="rs-st-m">–</div></div>
      </div>

      <p class="demo-tip">${T(
        "在 ① 里把 n 拉大：<strong>几乎整块租都烧掉了</strong>（n = 4 时 75%，n = 12 时 92%）。然后打开“改成拍卖”——同样的 n 个人争同一块租，耗散变成 0、公共收入变成约 V：<strong>竞争没变，变的是竞赛的设计</strong>。再开“不对称成本”看在位者花同样的钱却赢两倍概率。切到 ②，把受益群体 k 缩小、把受损群体 N 放大——总福利明明是负的，通过概率却一路上升，这就是“集中收益打败分散成本”。③ 里把 E₀ 调高（外部成本大的决定），看最优门槛从 50% 附近爬向三分之二。",
        "In ① raise n: <strong>almost the whole rent burns</strong> (75% at n = 4, 92% at n = 12). Then switch on “Auction it instead” — the same n people chasing the same rent, but dissipation goes to 0 and public revenue to about V: <strong>the competition did not change; the design of the contest did</strong>. Turn on “Asymmetric cost” to watch the incumbent spend the same money and win twice as often. In ② shrink the beneficiary group k and enlarge the loser group N — total welfare stays negative while the pass probability climbs: concentrated benefits beat diffuse costs. In ③ raise E₀ (a high-external-cost decision) and watch the optimal threshold climb from near 50% toward two-thirds."
      )}</p>
    </div>`;

  // ---------- ① 塔洛克竞赛 ----------
  // 对称：x* = r(n−1)V/n²（需 r ≤ n/(n−1)，否则纯策略均衡不存在，混合均衡期望耗散≈100%）
  // 不对称（r=1，Stein 2002）：有效估值 V_i = V/c_i；活跃集合中 X = (n_a − 1)/Σ(1/V_i)，x_i = X(1 − X/V_i)，剔除 x_i ≤ 0 者后重算
  // 封顶：对称情形每人 min(x*, K)；不对称情形用数值最优反应迭代（r = 1 时收益凹，可收敛）
  function solveContest() {
    const { V, n, r } = s1;
    const c = Array.from({ length: n }, (_, i) => (s1.asym && i === 0 ? s1.c1 : 1));
    const K = s1.cap ? s1.capK : Infinity;
    const out = { spend: [], prob: [], payoff: [], total: 0, note: "", mixed: false };
    if (n === 1) {
      out.spend = [0]; out.prob = [1]; out.payoff = [V]; out.total = 0;
      out.note = T("只有一个申请者：不需要花钱，租全部落到他手里（这也是为什么在位者喜欢“只有我有资格”）。", "A single applicant spends nothing and pockets the whole rent — which is why incumbents love “only I qualify.”");
      return out;
    }
    if (!s1.asym) {
      if (r > n / (n - 1)) {
        // 混合策略均衡：期望耗散完全
        out.mixed = true;
        const each = V / n;
        out.spend = Array(n).fill(each); out.prob = Array(n).fill(1 / n); out.payoff = Array(n).fill(0); out.total = V;
        out.note = T("r > n/(n − 1)：纯策略均衡不存在；Baye–Kovenock–de Vries 1994 的混合均衡里期望耗散 = 100%，每人期望收益 0。", "r > n/(n − 1): no pure-strategy equilibrium; in the Baye–Kovenock–de Vries (1994) mixed equilibrium expected dissipation is 100% and each expected payoff is 0.");
        if (isFinite(K) && K < each) { out.spend = Array(n).fill(K); out.total = n * K; out.payoff = Array(n).fill(V / n - K); out.mixed = false; out.note = T("封顶生效：每人花到上限 K，胜率均等。", "Cap binds: everyone spends the cap K; equal chances."); }
        return out;
      }
      let x = r * (n - 1) * V / (n * n);
      let capped = false;
      if (x > K) { x = K; capped = true; }
      out.spend = Array(n).fill(x); out.prob = Array(n).fill(1 / n); out.payoff = Array(n).fill(V / n - x); out.total = n * x;
      out.note = capped
        ? T("封顶生效：均衡花费 " + fmtM(r * (n - 1) * V / (n * n)) + " 被压到 K = " + fmtM(K) + "，胜率仍均等——没花掉的那部分租留在了争夺者手里，而不是被烧掉。", "Cap binds: the equilibrium outlay " + fmtM(r * (n - 1) * V / (n * n)) + " is pushed down to K = " + fmtM(K) + "; chances stay equal — the unspent part of the rent stays with the contestants instead of burning.")
        : T("对称均衡：每人 x* = r·(n − 1)·V/n² = " + fmtM(x) + "；总花费 = r·(n − 1)/n · V。", "Symmetric equilibrium: each spends x* = r·(n − 1)·V/n² = " + fmtM(x) + "; total = r·(n − 1)/n · V.");
      return out;
    }
    // 不对称，r 固定为 1
    const Vi = c.map((ci) => V / ci);
    let active = Vi.map((_, i) => i);
    let X = 0, xs = Array(n).fill(0);
    if (!isFinite(K)) {
      for (let iter = 0; iter < n; iter++) {
        const na = active.length;
        X = (na - 1) / active.reduce((a, i) => a + 1 / Vi[i], 0);
        xs = Array(n).fill(0);
        let drop = -1, minV = Infinity;
        for (const i of active) { xs[i] = X * (1 - X / Vi[i]); if (xs[i] <= 0 && Vi[i] < minV) { minV = Vi[i]; drop = i; } }
        if (drop < 0) break;
        active = active.filter((i) => i !== drop);
        if (active.length === 1) { xs = Array(n).fill(0); X = 0; break; }
      }
    } else {
      // 数值最优反应迭代（钱 y_i ≤ K，影响力 x_i = y_i / c_i）
      let y = Array(n).fill(Math.min(K, V / (2 * n)));
      for (let it = 0; it < 400; it++) {
        for (let i = 0; i < n; i++) {
          const others = y.reduce((a, yj, j) => a + (j === i ? 0 : yj / c[j]), 0);
          let best = 0, bestU = others > 0 ? 0 : V; // 若别人都为 0，花 ε 即可全拿
          if (others === 0) { best = Math.min(K, 0.001); }
          else {
            const steps = 400;
            for (let k = 0; k <= steps; k++) {
              const yi = (K * k) / steps, xi = yi / c[i];
              const u = V * xi / (xi + others) - yi;
              if (u > bestU) { bestU = u; best = yi; }
            }
          }
          y[i] = 0.5 * y[i] + 0.5 * best;
        }
      }
      xs = y.map((yi, i) => yi / c[i]);
      X = xs.reduce((a, b) => a + b, 0);
    }
    const tot = xs.reduce((a, b) => a + b, 0);
    for (let i = 0; i < n; i++) {
      const p = tot > 0 ? xs[i] / tot : (i === 0 ? 1 : 0);
      const money = c[i] * xs[i];
      out.spend.push(money); out.prob.push(p); out.payoff.push(p * V - money);
    }
    out.total = out.spend.reduce((a, b) => a + b, 0);
    const inactive = xs.filter((x) => x <= 1e-9).length;
    out.note = T("不对称竞赛（r 固定为 1）：在位者的有效估值 = V/c₁ = " + fmtM(V / s1.c1) + "。" + (inactive ? "有 " + inactive + " 个弱者选择不参赛。" : "") + " 注意在位者与挑战者花的钱，以及胜率的差距。", "Asymmetric contest (r fixed at 1): the incumbent's effective valuation = V/c₁ = " + fmtM(V / s1.c1) + ". " + (inactive ? inactive + " weaker contestant(s) stay out. " : "") + "Compare what the incumbent and the challengers spend against their win probabilities.");
    return out;
  }

  function paint1() {
    $("rs-V-v").textContent = s1.V; $("rs-n-v").textContent = s1.n; $("rs-r-v").textContent = s1.r.toFixed(1);
    $("rs-c1-v").textContent = s1.c1.toFixed(2); $("rs-capK-v").textContent = s1.capK.toFixed(1);
    $("rs-asym-box").style.display = s1.asym ? "" : "none";
    $("rs-cap-box").style.display = s1.cap ? "" : "none";
    $("rs-r").disabled = s1.asym;
    const res = solveContest();
    const { V, n } = s1;
    const lines = [];
    let diss, revenue;
    if (s1.auction) {
      // 拍卖：n ≥ 2 时二价/英式拍卖成交价 ≈ V（共同估值），n = 1 时只付保留价 0
      revenue = n >= 2 ? V : 0; diss = 0;
      lines.push(`<div class="ok"><b>${T("改成拍卖", "Auctioned")}</b>${T("：", ": ")}${T("同样 " + n + " 个人争同一块租，但现在的竞争方式是出价而不是游说。赢家付 ≈ V = " + fmtM(revenue) + " 给国库，输家一分钱没花。", "the same " + n + " people chase the same rent, but they now compete by bidding, not lobbying. The winner pays ≈ V = " + fmtM(revenue) + " to the treasury; losers spend nothing.")}</div>`);
      lines.push(`<div>${T("耗散 0，公共收入 " + fmtM(revenue) + "——租从“被烧掉”变成了“转移给公众”。对比关掉拍卖时的耗散：", "Dissipation 0, public revenue " + fmtM(revenue) + " — the rent went from burned to transferred to the public. Compare the dissipation with the auction off: ")} <b>${fmtM(res.total)}</b> (${pct(res.total / V)})</div>`);
      if (n === 1) lines.push(`<div class="warn">${T("只有一个竞拍者：没有保留价时成交价 = 0。设一个保留价（阶段 6.3）才能收到钱。", "A single bidder pays 0 without a reserve. Set a reserve price (Stage 6.3) to collect anything.")}</div>`);
    } else {
      diss = res.total / V; revenue = 0;
      lines.push(`<div>${res.note}</div>`);
      lines.push(`<div class="${diss > 0.6 ? "bad" : diss > 0.3 ? "warn" : "ok"}"><b>${T("总花费（烧掉的租）", "Total spending (rent burned)")}${T("：", ": ")}${fmtM(res.total)}</b> = ${pct(diss)} × V${T("；公共收入 0。", "; public revenue 0.")}</div>`);
      const sumPay = res.payoff.reduce((a, b) => a + b, 0);
      lines.push(`<div>${T("争夺者期望收益合计 " + fmtM(sumPay) + "；租 V = " + fmtM(V) + " 中只有这部分真正落到了某个人手里。", "Contestants' expected payoffs sum to " + fmtM(sumPay) + "; of the rent V = " + fmtM(V) + ", only this much actually reaches anyone.")}</div>`);
    }
    $("rs-log1").innerHTML = lines.join("");
    // 每人条形：花费与胜率
    const maxSp = Math.max(...res.spend, 1e-9);
    $("rs-bars").innerHTML = res.spend.map((sp, i) => {
      const name = s1.asym && i === 0 ? T("在位者", "Incumbent") : T("争夺者 " + (i + 1), "Contestant " + (i + 1));
      const w = s1.auction ? 0 : Math.max(2, (sp / maxSp) * 100);
      return `<div class="bar2"><div class="lab">${name}</div><div class="track"><div class="fill" style="width:${w.toFixed(0)}%"></div></div><div class="val">${s1.auction ? "0" : fmtM(sp)} · ${pct(res.prob[i])}${T(" 胜", " win")} · ${T("净", "net")} ${fmtM(s1.auction ? (n >= 2 ? 0 : V) : res.payoff[i])}</div></div>`;
    }).join("");
    // 图：耗散比例 vs n
    const r = s1.asym ? 1 : s1.r;
    const dissF = (nn) => { const m = Math.max(1, Math.round(nn)); if (m === 1) return 0; return r > m / (m - 1) ? 1 : r * (m - 1) / m; };
    const capF = (nn) => { const m = Math.max(1, Math.round(nn)); if (m === 1) return 0; const x = r > m / (m - 1) ? V / m : r * (m - 1) * V / (m * m); return m * Math.min(x, s1.cap ? s1.capK : Infinity) / V; };
    const fns = [{ f: dissF, cls: "line" }];
    if (s1.cap) fns.push({ f: capF, cls: "line2" });
    fns.push({ f: () => 0, cls: "line4" });
    const ch = lineChart({ fns, lo: 1, hi: 12, samples: 11, xlabel: "n", markerX: n, markerLabel: "n = " + n, forceZero: true, uid: "rs1" });
    const legend = [["var(--orange)", T("塔洛克竞赛耗散比例", "Tullock dissipation share")]];
    if (s1.cap) legend.push(["var(--blue)", T("带封顶", "With cap")]);
    legend.push(["var(--green)", T("拍卖：耗散 0", "Auction: dissipation 0")]);
    $("rs-chart1").innerHTML = chartBlock(ch, legend);
    // stat
    const st = $("rs-st-diss"); st.textContent = pct(diss); st.className = "v " + (diss > 0.6 ? "neg" : diss > 0.3 ? "acc" : "pos");
    $("rs-st-rev").textContent = fmtM(revenue) + (en ? "M" : " 百万");
  }

  // ---------- ② 集中 vs 分散 ----------
  const logistic = (z) => 1 / (1 + Math.exp(-z));
  function organiseP(stake, size) { return logistic(s2.a + s2.b * Math.log(Math.max(stake, 1e-9)) - s2.d * Math.log(Math.max(size, 1))); }
  // 通过概率：受益方到场且受损方不到场 → 0.9；双方到场 → 塔洛克式，按预算（总赌注）比例 G/(G+C)；只有受损方 → 0.05；都不到场 → 0.15（政客自己提的）
  function passProb(pb, po) {
    const both = s2.G / (s2.G + s2.C);
    return pb * (1 - po) * 0.9 + pb * po * both + (1 - pb) * po * 0.05 + (1 - pb) * (1 - po) * 0.15;
  }
  function paint2() {
    const k = Math.round(Math.pow(10, +$("rs-k").value)), N = Math.round(Math.pow(10, +$("rs-N").value));
    s2.k = k; s2.N = N;
    $("rs-k-v").textContent = big(k); $("rs-N-v").textContent = big(N); $("rs-G-v").textContent = s2.G; $("rs-C-v").textContent = s2.C;
    const stakeB = s2.G * 1e6 / k, stakeL = s2.C * 1e6 / N;
    const pb = organiseP(stakeB, k), po = organiseP(stakeL, N);
    const pp = passProb(pb, po);
    const welfare = pp * (s2.G - s2.C);
    const lines = [];
    lines.push(`<div>${T("受益方：", "Beneficiaries: ")}${big(k)}${T(" 人，人均赌注 ", " people, stake per head ")}<b>$${big(stakeB)}</b>${T("，组织概率 ", ", organise with probability ")}<b>${pct(pb)}</b></div>`);
    lines.push(`<div>${T("受损方：", "Losers: ")}${big(N)}${T(" 人，人均赌注 ", " people, stake per head ")}<b>$${big(stakeL)}</b>${T("，组织概率 ", ", organise with probability ")}<b>${pct(po)}</b></div>`);
    lines.push(`<div>${T("通过概率 = 0.9·P_b(1−P_o) + [G/(G+C)]·P_b·P_o + 0.05·(1−P_b)P_o + 0.15·(1−P_b)(1−P_o) = ", "Pass probability = 0.9·P_b(1−P_o) + [G/(G+C)]·P_b·P_o + 0.05·(1−P_b)P_o + 0.15·(1−P_b)(1−P_o) = ")}<b>${pct(pp)}</b></div>`);
    const good = s2.G >= s2.C;
    lines.push(`<div class="${good ? "ok" : pp > 0.5 ? "bad" : "warn"}">${T("总福利 G − C = ", "Total welfare G − C = ")}<b>${fmtM(s2.G - s2.C)}</b>${T("（百万）；期望福利 = 通过概率 × (G − C) = ", " ($M); expected welfare = pass probability × (G − C) = ")}<b>${fmtM(welfare)}</b>${!good && pp > 0.5 ? T("——<b>一项毁灭福利的政策很可能通过</b>：集中的收益打败了分散的成本。", " — <b>a welfare-destroying policy is likely to pass</b>: concentrated benefits beat diffuse costs.") : !good ? T("——坏政策，但目前通过概率不高；试试缩小 k 或放大 N。", " — a bad policy, but unlikely to pass for now; try shrinking k or enlarging N.") : T("——好政策；看它是否也会因为受益方太分散而通不过。", " — a good policy; check whether it fails because its beneficiaries are too diffuse.")}</div>`);
    $("rs-log2").innerHTML = lines.join("");
    $("rs-bars2").innerHTML = `
      <div class="bar2"><div class="lab">${T("受益方到场", "Beneficiaries show up")}</div><div class="track"><div class="fill" style="width:${(pb * 100).toFixed(0)}%"></div></div><div class="val">${pct(pb)}</div></div>
      <div class="bar2"><div class="lab">${T("受损方到场", "Losers show up")}</div><div class="track"><div class="fill" style="width:${(po * 100).toFixed(0)}%;background:var(--red)"></div></div><div class="val">${pct(po)}</div></div>
      <div class="bar2"><div class="lab">${T("政策通过", "Policy passes")}</div><div class="track"><div class="fill" style="width:${(pp * 100).toFixed(0)}%;background:var(--blue)"></div></div><div class="val">${pct(pp)}</div></div>`;
    const fP = (lk) => { const kk = Math.pow(10, lk); const pb2 = organiseP(s2.G * 1e6 / kk, kk); return passProb(pb2, po); };
    const fB = (lk) => { const kk = Math.pow(10, lk); return organiseP(s2.G * 1e6 / kk, kk); };
    const ch = lineChart({ fns: [{ f: fP, cls: "line" }, { f: fB, cls: "line2" }, { f: () => po, cls: "line3" }], lo: 0, hi: 8, xlabel: "log₁₀(k)", markerX: Math.log10(k), markerLabel: "k = " + big(k), forceZero: true, uid: "rs2" });
    $("rs-chart2").innerHTML = chartBlock(ch, [["var(--orange)", T("通过概率", "Pass probability")], ["var(--blue)", T("受益方组织概率", "Beneficiaries organise")], ["var(--red)", T("受损方组织概率", "Losers organise")]]);
    const st = $("rs-st-wel"); st.textContent = fmtM(welfare); st.className = "v " + (welfare < 0 ? "neg" : "pos");
  }

  // ---------- ③ 宪法选择 ----------
  const Ef = (m) => s3.E0 * Math.pow(Math.max(0, 1 - m), s3.alpha);
  const Df = (m) => s3.D0 * Math.pow(m / (1.02 - m), s3.beta);
  function paint3() {
    $("rs-E0-v").textContent = s3.E0; $("rs-alpha-v").textContent = s3.alpha.toFixed(1); $("rs-D0-v").textContent = s3.D0; $("rs-beta-v").textContent = s3.beta.toFixed(1);
    let best = { m: 0.5, s: Infinity };
    for (let m = 0.02; m <= 1.0001; m += 0.005) { const v = Ef(m) + Df(m); if (v < best.s) best = { m, s: v }; }
    const at = (m) => `m = ${(m * 100).toFixed(0)}%${T("：E = ", ": E = ")}${Ef(m).toFixed(1)}${T("，D = ", ", D = ")}${Df(m).toFixed(1)}${T("，合计 ", ", total ")}<b>${(Ef(m) + Df(m)).toFixed(1)}</b>`;
    const lines = [];
    lines.push(`<div class="ok"><b>${T("最优门槛 m* ≈ ", "Optimal threshold m* ≈ ")}${(best.m * 100).toFixed(0)}%</b>${T("，最小总成本 ", ", minimum total cost ")}${best.s.toFixed(1)}</div>`);
    lines.push(`<div>${at(0.5)}</div><div>${at(2 / 3)}</div><div>${at(0.9)}</div>`);
    const verdict = best.m < 0.45 ? T("门槛低于简单多数：决策成本占主导——适合琐碎、频繁、外部成本小的决定。", "Below simple majority: decision costs dominate — suited to routine, frequent, low-external-cost decisions.")
      : best.m < 0.58 ? T("接近简单多数：两种成本大致平衡。布坎南与塔洛克的点在于，这只是一个特例，不是自然律。", "Near simple majority: the two costs roughly balance. Buchanan and Tullock's point is that this is a special case, not a law of nature.")
      : best.m < 0.8 ? T("超级多数：外部成本占主导——这就是修宪、征税、剥夺财产为什么要三分之二。", "Supermajority: external costs dominate — this is why constitutional amendments, taxes and takings get two-thirds rules.")
      : T("接近一致同意：只有当被强制的代价极大、而谈判成本很低（人少、利益一致）时才划算。", "Near unanimity: worth it only when being coerced is extremely costly and bargaining is cheap (few people, aligned interests).");
    lines.push(`<div>${verdict}</div>`);
    $("rs-log3").innerHTML = lines.join("");
    const ch = lineChart({ fns: [{ f: (m) => Ef(m) + Df(m), cls: "line" }, { f: Ef, cls: "line2" }, { f: Df, cls: "line3" }], lo: 0.02, hi: 0.98, xlabel: T("所需同意比例 m", "required share m"), markerX: best.m, markerLabel: "m* = " + (best.m * 100).toFixed(0) + "%", forceZero: true, uid: "rs3" });
    $("rs-chart3").innerHTML = chartBlock(ch, [["var(--orange)", "E + D"], ["var(--blue)", T("外部成本 E", "External cost E")], ["var(--red)", T("决策成本 D", "Decision cost D")]]);
    $("rs-st-m").textContent = (best.m * 100).toFixed(0) + "%";
  }

  // ---------- 事件 ----------
  root.querySelectorAll("#rs-tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = +b.dataset.tab;
    root.querySelectorAll("#rs-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    [1, 2, 3].forEach((i) => { $("rs-p" + i).style.display = i === tab ? "" : "none"; });
  }));
  const on = (id, fn) => $(id).addEventListener("input", fn);
  on("rs-V", (e) => { s1.V = +e.target.value; paint1(); });
  on("rs-n", (e) => { s1.n = +e.target.value; paint1(); });
  on("rs-r", (e) => { s1.r = +e.target.value; paint1(); });
  on("rs-c1", (e) => { s1.c1 = +e.target.value; paint1(); });
  on("rs-capK", (e) => { s1.capK = +e.target.value; paint1(); });
  const toggle = (id, key, zh, enTxt) => $(id).addEventListener("click", () => {
    s1[key] = !s1[key];
    $(id).textContent = (en ? enTxt : zh) + T(s1[key] ? "：开" : "：关", s1[key] ? ": on" : ": off");
    $(id).classList.toggle("active", s1[key]);
    paint1();
  });
  toggle("rs-asym", "asym", "不对称成本", "Asymmetric cost");
  toggle("rs-cap", "cap", "游说封顶", "Lobbying cap");
  toggle("rs-auction", "auction", "改成拍卖", "Auction it instead");
  ["rs-k", "rs-N"].forEach((id) => on(id, paint2));
  on("rs-G", (e) => { s2.G = +e.target.value; paint2(); });
  on("rs-C", (e) => { s2.C = +e.target.value; paint2(); });
  [["rs-a", "a"], ["rs-b", "b"], ["rs-d", "d"]].forEach(([id, key]) => $(id).addEventListener("change", (e) => {
    const v = parseFloat(e.target.value); if (isFinite(v)) s2[key] = v; else e.target.value = s2[key]; paint2();
  }));
  on("rs-E0", (e) => { s3.E0 = +e.target.value; paint3(); });
  on("rs-alpha", (e) => { s3.alpha = +e.target.value; paint3(); });
  on("rs-D0", (e) => { s3.D0 = +e.target.value; paint3(); });
  on("rs-beta", (e) => { s3.beta = +e.target.value; paint3(); });

  paint1(); paint2(); paint3();
}
