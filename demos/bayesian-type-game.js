// 交互演示：贝叶斯博弈沙盘——
// 页 1「面对未知类型的在位者」：拖先验 p、改两种类型下的收益，自动算出在位者每种类型的最优反应、进入的期望收益与门槛 p*；
//        再观察一个信号（在位者最近的价格），用贝叶斯法则算后验，并把后验重新喂回进入决策。
// 页 2「均匀估值的一价拍卖」：两个竞拍者、估值 U[0,100]，拖自己的估值 v 与压价系数 k，看期望盈余随 k 变化的曲线（均衡 k = 0.5），
//        并模拟 2,000 场拍卖对阵均衡对手。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "bg-";

  // ── 状态 ───────────────────────────────────────────────
  // 进入博弈：每种类型 [fight: [entrant, incumbent], accommodate: [entrant, incumbent]]
  const game = {
    L: { fight: [-4, 5], acc: [2, 3], out: 10 },
    H: { fight: [-2, 1], acc: [6, 4], out: 8 },
  };
  let prior = 0.5;
  let likL = 0.7;   // P(低价 | 低成本)
  let likH = 0.2;   // P(低价 | 高成本)
  let signal = "none"; // none | low | high
  // 拍卖
  let v = 80;
  let k = 0.5;
  let tab = "entry";

  const fmt = (x, d = 2) => (Number.isInteger(x) ? String(x) : (+x).toFixed(d).replace(/\.?0+$/, ""));
  const pct = (x) => (x * 100).toFixed(1) + "%";

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🎲 贝叶斯博弈沙盘：你不知道对面是谁，怎么决定？", "🎲 The Bayesian game sandbox: how do you decide when you don't know who you face?")}</div>

      <div class="demo-block">
        <div class="demo-seg" id="${P}seg">
          <button data-v="entry" class="on">${T("① 面对未知类型的在位者", "① Entry vs an incumbent of unknown type")}</button>
          <button data-v="auction">${T("② 均匀估值的一价拍卖", "② First-price auction with uniform values")}</button>
        </div>
      </div>

      <div class="stat-row">
        <div class="stat"><div class="k">${T("进入门槛 p*", "Entry threshold p*")}</div><div class="v acc" id="${P}s-pstar">–</div></div>
        <div class="stat"><div class="k">${T("当前信念（后验）", "Current belief (posterior)")}</div><div class="v" id="${P}s-post">–</div></div>
        <div class="stat"><div class="k">${T("均衡出价系数", "Equilibrium bid factor")}</div><div class="v acc" id="${P}s-k">0.50</div></div>
        <div class="stat"><div class="k">${T("当前 k 的期望盈余", "Expected surplus at current k")}</div><div class="v" id="${P}s-surplus">–</div></div>
      </div>

      <!-- ── 页 1：进入博弈 ── -->
      <div id="${P}tab-entry">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("两种类型下的收益（前一个数是进入者的，后一个是在位者的；进入那一行可以改）", "Payoffs under each type (first number the entrant's, second the incumbent's; the Enter row is editable)")}</label>
            <div id="${P}tables"></div>
            <div class="pm-legend"><span><i style="background:var(--blue)"></i>${T("该类型在位者的最优反应", "Incumbent's best response for that type")}</span><span><i style="background:var(--orange);border-radius:2px"></i>${T("进入后实际会落到的格子", "Cell actually reached after entry")}</span></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("先验：在位者是低成本型的概率 p =", "Prior: probability the incumbent is low-cost, p =")} <b id="${P}p-val">${prior.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.01" value="${prior}" id="${P}p-in" />
            <div class="demo-log" id="${P}entry-log"></div>
          </div>
        </div>

        <div class="demo-block">
          <label class="demo-label">${T("贝叶斯更新：进入前，你看到了在位者最近的价格", "Bayes update: before deciding, you observe the incumbent's recent price")}</label>
          <div class="demo-grid">
            <div>
              <label class="demo-label">${T("低成本型打低价的概率 P(低价 | 低成本) =", "P(low price | low-cost) =")} <b id="${P}likL-val">${likL.toFixed(2)}</b></label>
              <input class="demo-slider" type="range" min="0" max="1" step="0.01" value="${likL}" id="${P}likL-in" />
              <label class="demo-label">${T("高成本型打低价的概率 P(低价 | 高成本) =", "P(low price | high-cost) =")} <b id="${P}likH-val">${likH.toFixed(2)}</b></label>
              <input class="demo-slider" type="range" min="0" max="1" step="0.01" value="${likH}" id="${P}likH-in" />
            </div>
            <div>
              <label class="demo-label">${T("你观察到的信号", "The signal you observe")}</label>
              <div class="demo-btns" id="${P}sig">
                <button class="demo-btn active" data-s="none">${T("没看到任何信号", "No signal")}</button>
                <button class="demo-btn" data-s="low">${T("看到低价", "Low price seen")}</button>
                <button class="demo-btn" data-s="high">${T("看到高价", "High price seen")}</button>
              </div>
              <div id="${P}bars"></div>
            </div>
          </div>
          <div class="demo-log" id="${P}bayes-log"></div>
        </div>
      </div>

      <!-- ── 页 2：拍卖 ── -->
      <div id="${P}tab-auction" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("你的估值 v =", "Your value v =")} <b id="${P}v-val">${v}</b> ${T("（对手的估值在 [0, 100] 上均匀分布，且对手按均衡出价 v/2）", "(the rival's value is uniform on [0, 100] and the rival bids the equilibrium v/2)")}</label>
            <input class="demo-slider" type="range" min="0" max="100" step="1" value="${v}" id="${P}v-in" />
            <label class="demo-label">${T("你的压价系数 k（出价 = k × v）=", "Your shading factor k (bid = k × v) =")} <b id="${P}k-val">${k.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.01" value="${k}" id="${P}k-in" />
            <div class="demo-log" id="${P}auction-log"></div>
            <div class="demo-btns"><button class="demo-btn" id="${P}sim">${T("模拟 2,000 场拍卖", "Simulate 2,000 auctions")}</button></div>
            <div class="demo-log" id="${P}sim-log"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("期望盈余随 k 变化（竖线 = 均衡 k = 0.5）", "Expected surplus as a function of k (vertical line = equilibrium k = 0.5)")}</label>
            <div id="${P}chart"></div>
          </div>
        </div>
      </div>

      <p class="demo-tip">${T(
        "先在页 ①把先验 p 拖到 0.5 附近，然后点“看到低价”：后验跳过 p* = 0.6，本来该进入的局面变成不该进——<strong>同一个行动，是对是错取决于你相信对面是谁</strong>。再把 P(低价 | 高成本) 拖高，看信号的信息量怎么消失（这就是高成本型“装低价”的后果）。页 ②里把 k 拖到 1.0：你每场都赢，期望盈余却恰好是零；拖到 0.5 才是最高点。点“模拟”看 2,000 场的真实平均盈余贴不贴理论值。",
        "On tab ① drag the prior p to about 0.5, then click “Low price seen”: the posterior jumps past p* = 0.6 and a situation you should have entered becomes one you shouldn't — <strong>the same action is right or wrong depending on what you believe about who you face</strong>. Then raise P(low price | high-cost) and watch the signal lose its information (that is what a high-cost type “faking” low prices does). On tab ② drag k to 1.0: you win every auction and your expected surplus is exactly zero; k = 0.5 is the peak. Click “Simulate” to see whether 2,000 real auctions land on the theory."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + P + id);

  // ── 进入博弈：求解 ───────────────────────────────────
  function solveEntry() {
    const br = {};
    for (const t of ["L", "H"]) {
      const g = game[t];
      const fi = g.fight[1], ai = g.acc[1];
      const bestFight = fi >= ai, bestAcc = ai >= fi;
      // 进入者面对该类型的收益：按在位者最优反应；若无差异取平均
      const u = fi === ai ? (g.fight[0] + g.acc[0]) / 2 : (fi > ai ? g.fight[0] : g.acc[0]);
      br[t] = { fight: bestFight, acc: bestAcc, tie: fi === ai, u };
    }
    const uL = br.L.u, uH = br.H.u;
    let pstar = null, rule = "";
    if (uL === uH) { pstar = null; rule = uL > 0 ? "always" : (uL < 0 ? "never" : "indiff"); }
    else {
      pstar = uH / (uH - uL);
      // EV(q) = uH + q (uL − uH)；若 uL < uH，EV 随 q 递减：q < p* 进入
      rule = uL < uH ? "below" : "above";
    }
    return { br, uL, uH, pstar, rule };
  }

  function posterior() {
    if (signal === "none") return prior;
    const a = signal === "low" ? likL : 1 - likL;
    const b = signal === "low" ? likH : 1 - likH;
    const den = prior * a + (1 - prior) * b;
    if (den === 0) return prior;
    return (prior * a) / den;
  }

  function ev(q, s) { return q * s.uL + (1 - q) * s.uH; }

  function paintTables(s) {
    const typeName = { L: T("在位者：低成本（概率 p）", "Incumbent: low-cost (prob. p)"), H: T("在位者：高成本（概率 1 − p）", "Incumbent: high-cost (prob. 1 − p)") };
    const cell = (t, a) => {
      const g = game[t][a];
      const isBR = s.br[t][a];
      const reached = isBR && !s.br[t].tie;
      return `<td class="${reached ? "hl" : ""} ${isBR ? "br" : ""}"><input class="pm-in" data-t="${t}" data-a="${a}" data-p="0" value="${fmt(g[0])}" aria-label="entrant payoff" />, <input class="pm-in" data-t="${t}" data-a="${a}" data-p="1" value="${fmt(g[1])}" aria-label="incumbent payoff" /></td>`;
    };
    const table = (t) => `<table class="pm">
      <tr><th>${typeName[t]}</th><th>${T("打价格战", "Fight")}</th><th>${T("容纳", "Accommodate")}</th></tr>
      <tr><th>${T("进入", "Enter")}</th>${cell(t, "fight")}${cell(t, "acc")}</tr>
      <tr><th>${T("不进入", "Stay out")}</th><td><span class="p1">0</span>, <span class="p2">${fmt(game[t].out)}</span></td><td><span class="p1">0</span>, <span class="p2">${fmt(game[t].out)}</span></td></tr>
    </table>`;
    $("tables").innerHTML = table("L") + table("H");
    root.querySelectorAll("#" + P + "tables input").forEach((inp) => {
      inp.addEventListener("change", () => {
        const val = parseFloat(inp.value);
        const arr = game[inp.dataset.t][inp.dataset.a];
        if (!isFinite(val)) { inp.value = fmt(arr[+inp.dataset.p]); return; }
        arr[+inp.dataset.p] = val;
        paintEntry();
      });
    });
  }

  function paintBars(q, s) {
    const bar = (label, val, color) => `<div class="bar2"><div class="lab">${label}</div><div class="track"><div class="fill" style="width:${(val * 100).toFixed(1)}%;background:${color}"></div></div><div class="val">${val.toFixed(3)}</div></div>`;
    let html = bar(T("先验 p", "Prior p"), prior, "var(--blue)");
    html += bar(T("后验", "Posterior"), q, "var(--orange)");
    if (s.pstar !== null && s.pstar >= 0 && s.pstar <= 1) html += bar(T("门槛 p*", "Threshold p*"), s.pstar, "var(--red)");
    $("bars").innerHTML = html;
  }

  function paintEntry() {
    const s = solveEntry();
    paintTables(s);
    $("p-val").textContent = prior.toFixed(2);
    $("likL-val").textContent = likL.toFixed(2);
    $("likH-val").textContent = likH.toFixed(2);
    const q = posterior();
    const lines = [];
    const brTxt = (t) => s.br[t].tie ? T("两者无差异", "indifferent") : (s.br[t].fight ? `<b>${T("打价格战", "fight")}</b>` : `<b>${T("容纳", "accommodate")}</b>`);
    lines.push(`<div>${T("低成本型在位者面对进入：", "Low-cost incumbent facing entry: ")}${brTxt("L")}${T("（在位者收益 ", " (incumbent gets ")}${fmt(game.L.fight[1])} vs ${fmt(game.L.acc[1])}${T("）→ 进入者得 ", ") → entrant gets ")}<b>${fmt(s.uL)}</b></div>`);
    lines.push(`<div>${T("高成本型在位者面对进入：", "High-cost incumbent facing entry: ")}${brTxt("H")}${T("（在位者收益 ", " (incumbent gets ")}${fmt(game.H.fight[1])} vs ${fmt(game.H.acc[1])}${T("）→ 进入者得 ", ") → entrant gets ")}<b>${fmt(s.uH)}</b></div>`);
    lines.push(`<div>${T("进入的期望收益 = q × ", "Expected payoff of entering = q × ")}${fmt(s.uL)} + (1 − q) × ${fmt(s.uH)}${T("；不进入 = 0", "; staying out = 0")}</div>`);
    let pstarTxt = "–";
    if (s.pstar === null) {
      lines.push(`<div class="warn">${T("两种类型下进入者的收益相同——信念不影响决策。", "The entrant's payoff is the same against both types — beliefs don't matter here.")}</div>`);
      pstarTxt = T("无", "n/a");
    } else if (s.pstar < 0 || s.pstar > 1) {
      const always = ev(0, s) > 0 && ev(1, s) > 0;
      lines.push(`<div class="${always ? "ok" : "bad"}">${always ? T("无论相信什么，进入都划算（两种类型下都为正）。", "Entering pays whatever you believe (positive against both types).") : T("无论相信什么，进入都不划算（两种类型下都为负）。", "Entering never pays whatever you believe (negative against both types).")}</div>`);
      pstarTxt = always ? T("总进", "always") : T("总不进", "never");
    } else {
      pstarTxt = s.pstar.toFixed(2);
      lines.push(`<div class="ok">${T("门槛 p* = ", "Threshold p* = ")}<b>${s.pstar.toFixed(3)}</b>${s.rule === "below" ? T("：相信低成本型的概率低于 p* 才进入。", ": enter only if you believe the low-cost type is less likely than p*.") : T("：相信低成本型的概率高于 p* 才进入。", ": enter only if you believe the low-cost type is more likely than p*.")}</div>`);
    }
    const e = ev(q, s);
    const enter = e > 0;
    lines.push(`<div class="${enter ? "ok" : "bad"}">${T("按当前信念 q = ", "At the current belief q = ")}<b>${q.toFixed(3)}</b>${T("：进入的期望收益 = ", ": expected payoff of entering = ")}<b>${e.toFixed(2)}</b> → ${enter ? T("<b>进入</b>", "<b>enter</b>") : (e < 0 ? T("<b>不进入</b>", "<b>stay out</b>") : T("无差异", "indifferent"))}</div>`);
    // 贝叶斯纳什均衡摘要
    const beq = `${T("进入者：", "Entrant: ")}${s.pstar === null ? (s.uL > 0 ? T("进入", "enter") : T("不进入", "stay out")) : (s.rule === "below" ? T("q < p* 则进入", "enter iff q < p*") : T("q > p* 则进入", "enter iff q > p*"))}${T("；在位者：低成本→", "; incumbent: low-cost → ")}${s.br.L.tie ? T("任意", "either") : (s.br.L.fight ? T("打", "fight") : T("容纳", "accommodate"))}${T("，高成本→", ", high-cost → ")}${s.br.H.tie ? T("任意", "either") : (s.br.H.fight ? T("打", "fight") : T("容纳", "accommodate"))}`;
    lines.push(`<div>${T("贝叶斯纳什均衡：", "Bayesian Nash equilibrium: ")}${beq}</div>`);
    $("entry-log").innerHTML = lines.join("");

    // 贝叶斯面板
    const bl = [];
    if (signal === "none") {
      bl.push(`<div>${T("没有信号，后验 = 先验 = ", "No signal, so posterior = prior = ")}<b>${prior.toFixed(3)}</b>${T("。点一个信号看信念怎么动。", ". Click a signal to see the belief move.")}</div>`);
    } else {
      const a = signal === "low" ? likL : 1 - likL, b = signal === "low" ? likH : 1 - likH;
      const sigName = signal === "low" ? T("低价", "low price") : T("高价", "high price");
      bl.push(`<div>P(${T("低成本", "low-cost")} | ${sigName}) = ${fmt(a)} × ${prior.toFixed(2)} / (${fmt(a)} × ${prior.toFixed(2)} + ${fmt(b)} × ${(1 - prior).toFixed(2)}) = <b>${q.toFixed(3)}</b></div>`);
      const dir = q > prior + 1e-9 ? T("上", "up") : (q < prior - 1e-9 ? T("下", "down") : T("不", "not at all"));
      bl.push(`<div>${T("信念从 ", "Belief moved from ")}${prior.toFixed(3)}${T(" 移到 ", " to ")}${q.toFixed(3)}${T("（向", " (")}${dir}${T("）。似然比 ", "). Likelihood ratio ")}${fmt(a)} / ${fmt(b)} = <b>${b > 0 ? (a / b).toFixed(2) : "∞"}</b>${T("——两个数越接近，信号越没有信息量。", " — the closer the two likelihoods, the less the signal tells you.")}</div>`);
      if (s.pstar !== null && s.pstar >= 0 && s.pstar <= 1) {
        const before = ev(prior, s) > 0, after = ev(q, s) > 0;
        if (before !== after) bl.push(`<div class="warn"><b>${T("决策翻转：", "Decision flipped: ")}</b>${T("按先验你会", "on the prior you would ")}${before ? T("进入", "enter") : T("不进入", "stay out")}${T("，看到信号后你会", "; after the signal you ")}${after ? T("进入", "enter") : T("不进入", "stay out")}${T("。信号把信念推过了 p*。", ". The signal pushed the belief across p*.")}</div>`);
        else bl.push(`<div>${T("信号没有让信念越过 p*，决策不变。", "The signal did not carry the belief across p*; the decision stands.")}</div>`);
      }
    }
    $("bayes-log").innerHTML = bl.join("");
    paintBars(q, s);
    $("s-pstar").textContent = pstarTxt;
    $("s-post").textContent = q.toFixed(3);
  }

  // ── 拍卖 ─────────────────────────────────────────────
  // 对手出价 = v_r / 2，v_r ~ U[0,100] ⇒ 对手出价 ~ U[0,50]
  const winProb = (bid) => Math.max(0, Math.min(1, bid / 50));
  const surplus = (vv, kk) => { const bid = kk * vv; return (vv - bid) * winProb(bid); };

  function paintAuction() {
    $("v-val").textContent = String(v);
    $("k-val").textContent = k.toFixed(2);
    const bid = k * v, wp = winProb(bid), es = surplus(v, k);
    // 数值搜索最优 k
    let bestK = 0, bestS = -Infinity;
    for (let i = 0; i <= 200; i++) { const kk = i / 200; const sv = surplus(v, kk); if (sv > bestS + 1e-12) { bestS = sv; bestK = kk; } }
    const lines = [];
    lines.push(`<div>${T("你的出价 b = ", "Your bid b = ")}${k.toFixed(2)} × ${v} = <b>${bid.toFixed(1)}</b></div>`);
    lines.push(`<div>${T("赢的概率 = P(对手出价 < b) = P(v 对手 < 2b) = ", "Win probability = P(rival bid < b) = P(v rival < 2b) = ")}<b>${pct(wp)}</b></div>`);
    lines.push(`<div>${T("期望盈余 = (v − b) × P(赢) = ", "Expected surplus = (v − b) × P(win) = ")}(${v} − ${bid.toFixed(1)}) × ${wp.toFixed(3)} = <b>${es.toFixed(2)}</b></div>`);
    if (v === 0) lines.push(`<div class="warn">${T("估值为 0 时什么都不值得出。", "With a value of 0 nothing is worth bidding.")}</div>`);
    else if (Math.abs(k - 1) < 1e-9) lines.push(`<div class="bad">${T("报出全部估值：赢得最多，但每次赢都赚 0——期望盈余恰好为零。", "Bidding your full value: you win the most often, and earn 0 every time you win — expected surplus exactly zero.")}</div>`);
    else if (Math.abs(k - bestK) < 0.0051) lines.push(`<div class="ok">${T("这就是最优压价：对手报一半时，你的最优反应也是报一半——k = 0.5 自我确认，是贝叶斯纳什均衡。", "This is the optimal shading: when the rival bids half, your best response is to bid half too — k = 0.5 confirms itself, a Bayesian Nash equilibrium.")}</div>`);
    else lines.push(`<div class="warn">${T("对这个 v，最优 k ≈ ", "For this v the best k ≈ ")}<b>${bestK.toFixed(2)}</b>${T("，期望盈余 ", ", expected surplus ")}${bestS.toFixed(2)}${T("；你现在少赚 ", "; you are leaving ")}${(bestS - es).toFixed(2)}${T("。", " on the table.")}</div>`);
    lines.push(`<div>${T("均衡下的期望盈余公式 v² / 200 = ", "Equilibrium expected surplus v² / 200 = ")}${(v * v / 200).toFixed(2)}${T("；n 个竞拍者时均衡出价 (n − 1) v / n，这里 n = 2。", "; with n bidders the equilibrium bid is (n − 1) v / n, here n = 2.")}</div>`);
    $("auction-log").innerHTML = lines.join("");

    const res = lineChart({ fns: [{ f: (kk) => surplus(v, kk), cls: "line" }], lo: 0, hi: 1, xlabel: T("压价系数 k（出价 = k × v）", "shading factor k (bid = k × v)"), markerX: 0.5, markerLabel: T("均衡 k = 0.5", "equilibrium k = 0.5"), forceZero: true, uid: P + "ch" });
    $("chart").innerHTML = chartBlock(res, [["var(--orange)", T("期望盈余 (v − k v) × P(赢)", "expected surplus (v − k v) × P(win)")]]);
    $("s-surplus").textContent = es.toFixed(2);
  }

  function simulate() {
    const N = 2000;
    let total = 0, wins = 0;
    const bid = k * v;
    for (let i = 0; i < N; i++) {
      const vr = Math.random() * 100;
      const rb = vr / 2;
      if (bid > rb || (bid === rb && Math.random() < 0.5)) { wins++; total += v - bid; }
    }
    const avg = total / N, theo = surplus(v, k);
    $("sim-log").innerHTML = `<div>${T("2,000 场：赢了 ", "2,000 auctions: won ")}<b>${wins}</b>${T(" 场（", " (")}${pct(wins / N)}${T("），平均盈余 ", "), average surplus ")}<b>${avg.toFixed(2)}</b>${T("，理论值 ", ", theory ")}${theo.toFixed(2)}${T("。", ".")}</div><div class="${Math.abs(avg - theo) < 3 ? "ok" : "warn"}">${T("对手每场都按 v/2 出价；你改 k 再点一次，看曲线上的点是不是被样本证实。", "The rival bids v/2 every time; change k and click again to see whether the sample confirms the point on the curve.")}</div>`;
  }

  // ── 事件 ─────────────────────────────────────────────
  root.querySelectorAll("#" + P + "seg button").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.v;
    root.querySelectorAll("#" + P + "seg button").forEach((x) => x.classList.toggle("on", x === b));
    $("tab-entry").style.display = tab === "entry" ? "" : "none";
    $("tab-auction").style.display = tab === "auction" ? "" : "none";
  }));
  $("p-in").addEventListener("input", (e) => { prior = +e.target.value; paintEntry(); });
  $("likL-in").addEventListener("input", (e) => { likL = +e.target.value; paintEntry(); });
  $("likH-in").addEventListener("input", (e) => { likH = +e.target.value; paintEntry(); });
  root.querySelectorAll("#" + P + "sig button").forEach((b) => b.addEventListener("click", () => {
    signal = b.dataset.s;
    root.querySelectorAll("#" + P + "sig button").forEach((x) => x.classList.toggle("active", x === b));
    paintEntry();
  }));
  $("v-in").addEventListener("input", (e) => { v = +e.target.value; paintAuction(); });
  $("k-in").addEventListener("input", (e) => { k = +e.target.value; paintAuction(); });
  $("sim").addEventListener("click", simulate);

  paintEntry();
  paintAuction();
}
