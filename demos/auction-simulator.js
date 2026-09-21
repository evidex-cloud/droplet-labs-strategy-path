// 交互演示：拍卖模拟器——四种格式（英式/荷式/一价/二价），n 个买家，估值均匀 [0,100]，
// 可加风险厌恶（CRRA γ）与保留价。单次拍卖逐步日志；5,000 次模拟对比四种格式的平均收入与理论值；
// 一价出价函数 vs 45° 真话线；二价手动出价模式解释“真话会不会更好”。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  let n = 3, gamma = 0, reserve = 0, fmt = "spa";
  const FORMATS = [
    ["english", T("英式（升价钟）", "English (ascending clock)")],
    ["dutch", T("荷式（降价钟）", "Dutch (descending clock)")],
    ["fpa", T("一价密封", "First-price sealed")],
    ["spa", T("二价密封", "Second-price sealed")],
  ];
  const shortName = { english: T("英式", "English"), dutch: T("荷式", "Dutch"), fpa: T("一价", "First-price"), spa: T("二价", "Second-price") };

  // ---- 均衡出价（估值按 [0,1] 计算再放大 100 倍）----
  // 一价/荷式：b(v) = v − ∫_r^v (s/v)^k ds, k = (n−1)/ρ, ρ = 1−γ（CRRA 效用 u(x)=x^ρ；Riley–Samuelson 1981 / Cox–Roberson–Smith 1982 的标准结果）
  //   r = 0, γ = 0 时化为 (n−1)v/n；r = 0 时化为 (n−1)v/(n−γ)。
  function fpBid(v100) {
    const v = v100 / 100, r = reserve / 100;
    if (v < r) return null;
    const rho = 1 - gamma, k = (n - 1) / rho;
    if (v <= 0) return 0;
    const b = v - (Math.pow(v, k + 1) - Math.pow(r, k + 1)) / ((k + 1) * Math.pow(v, k));
    return Math.max(b, r) * 100;
  }
  const spBid = (v) => (v < reserve ? null : v);

  // ---- 理论期望收入 ----
  // 二价/英式（任何 γ）：E[max(r, Y2)·1{Y1 ≥ r}]，闭式
  function theorySecond() {
    const r = reserve / 100;
    const val = n * Math.pow(r, n) * (1 - r) + n * (n - 1) * ((1 - Math.pow(r, n)) / n - (1 - Math.pow(r, n + 1)) / (n + 1));
    return val * 100;
  }
  // 一价/荷式：∫_r^1 b(y)·n·y^(n−1) dy，数值积分
  function theoryFirst() {
    const r = reserve / 100, N = 600;
    let s = 0;
    for (let i = 0; i < N; i++) {
      const y = r + (1 - r) * ((i + 0.5) / N);
      s += (fpBid(y * 100) / 100) * n * Math.pow(y, n - 1) * ((1 - r) / N);
    }
    return s * 100;
  }
  const theory = (f) => (f === "fpa" || f === "dutch" ? theoryFirst() : theorySecond());

  // ---- 一次拍卖的结算 ----
  const rnd = () => Math.random() * 100;
  function drawValues() { return Array.from({ length: n }, rnd); }
  function settle(f, values) {
    const bids = values.map((v) => (f === "fpa" || f === "dutch" ? fpBid(v) : spBid(v)));
    let win = -1;
    bids.forEach((b, i) => { if (b != null && (win < 0 || b > bids[win])) win = i; });
    if (win < 0) return { bids, win: -1, price: 0 };
    let price;
    if (f === "fpa" || f === "dutch") price = bids[win];
    else {
      let second = reserve;
      bids.forEach((b, i) => { if (i !== win && b != null && b > second) second = b; });
      price = second;
    }
    return { bids, win, price };
  }
  const f1 = (x) => (x == null ? "–" : (Math.round(x * 10) / 10).toFixed(1));

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🔨 拍卖模拟器：四种格式、一个结论", "🔨 Auction simulator: four formats, one conclusion")}</div>
      <div class="demo-grid-3">
        <div class="demo-block">
          <label class="demo-label">${T("买家人数 n =", "Bidders n =")} <b id="au-n-v">${n}</b></label>
          <input class="demo-slider" type="range" min="2" max="10" step="1" value="${n}" id="au-n" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("风险厌恶 γ（CRRA，0 = 中性）=", "Risk aversion γ (CRRA, 0 = neutral) =")} <b id="au-g-v">${gamma.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0" max="0.9" step="0.05" value="${gamma}" id="au-g" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("保留价 =", "Reserve price =")} <b id="au-r-v">${reserve}</b></label>
          <input class="demo-slider" type="range" min="0" max="80" step="5" value="${reserve}" id="au-r" />
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("拍卖格式（估值独立均匀分布在 [0, 100]）", "Auction format (valuations independent, uniform on [0, 100])")}</label>
        <div class="demo-seg" id="au-fmt">${FORMATS.map(([k, name]) => `<button data-f="${k}" class="${k === fmt ? "on" : ""}">${name}</button>`).join("")}</div>
        <div class="demo-btns">
          <button class="demo-btn" id="au-one">${T("▶ 拍一次", "▶ Run one auction")}</button>
          <button class="demo-btn" id="au-many">${T("⟳ 模拟 5,000 次（四种格式并排）", "⟳ Simulate 5,000 auctions (all four formats)")}</button>
        </div>
        <div class="stat-row">
          <div class="stat"><div class="k">${T("理论期望收入", "Expected revenue (theory)")}</div><div class="v acc" id="au-th">–</div></div>
          <div class="stat"><div class="k">${T("赢家剩余", "Winner's surplus")}</div><div class="v" id="au-sur">–</div></div>
          <div class="stat"><div class="k">${T("效率（最高估值者得物）", "Efficiency (highest value wins)")}</div><div class="v" id="au-eff">–</div></div>
          <div class="stat"><div class="k">${T("均衡出价规则", "Equilibrium bid rule")}</div><div class="v" id="au-rule" style="font-size:13px">–</div></div>
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("这一次的买家", "This auction's bidders")}</label>
          <div id="au-table"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("逐步日志", "Step-by-step log")}</label>
          <div class="demo-log" id="au-log"><div>${T("点“拍一次”。", "Click “Run one auction”.")}</div></div>
        </div>
      </div>
      <div class="demo-block" id="au-cmp-block" style="display:none">
        <label class="demo-label">${T("5,000 次平均收入：四种格式并排（同一批随机估值）", "Average revenue over 5,000 auctions, four formats side by side (same random draws)")}</label>
        <div id="au-bars"></div>
        <div class="cmp" id="au-cmp"></div>
        <div class="demo-meta" id="au-cmp-meta"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("一价/荷式的均衡出价函数 vs 二价/英式的 45° 真话线", "First-price/Dutch equilibrium bid vs the 45° truthful line of second-price/English")}</label>
        <div id="au-chart"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("手动出价（二价拍卖）：你的估值是", "Bid manually (second-price auction): your valuation is")} <b id="au-myv">–</b>${T("，对手为 n − 1 个随机买家（按真实估值出价）", ", against n − 1 random rivals who bid truthfully")}</label>
        <div class="demo-row" style="display:flex;gap:9px;flex-wrap:wrap;align-items:center">
          <input class="pm-in" id="au-bid" type="number" min="0" max="200" step="1" value="50" style="width:90px" />
          <button class="demo-btn" id="au-submit">${T("提交出价", "Submit bid")}</button>
          <button class="demo-btn" id="au-newv">${T("换一个估值", "New valuation")}</button>
        </div>
        <div class="demo-log" id="au-mlog" style="margin-top:9px"><div>${T("输入一个出价，看结果——以及说真话会不会更好。", "Enter a bid and see the outcome — and whether truth would have done better.")}</div></div>
      </div>
      <p class="demo-tip">${T(
        "先把 γ 和保留价放在 0，点“模拟 5,000 次”：<strong>四根柱子会收敛到同一个高度</strong>，都贴着理论值 (n−1)/(n+1)×100——这就是收入等价。然后把 γ 拉到 0.5：一价与荷式的柱子拉高，二价与英式不动（真话是占优策略，跟怕不怕输无关）。最后把 n 从 2 加到 3：四根柱子一起从 33 跳到 50——<strong>多一个买家带来的收入，比换任何格式都大</strong>。手动出价里，试试出高于估值、低于估值，看日志怎么解释。",
        "Start with γ and the reserve at 0 and click “Simulate 5,000”: <strong>all four bars converge to the same height</strong>, hugging the theoretical (n−1)/(n+1)×100 — revenue equivalence. Then drag γ to 0.5: the first-price and Dutch bars rise while second-price and English stay put (truth is dominant regardless of fear of losing). Finally raise n from 2 to 3: all four bars jump from 33 to 50 together — <strong>one extra bidder adds more revenue than any change of format</strong>. In manual bidding, try bidding above and below your valuation and read how the log explains it."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector(id);

  function ruleText() {
    if (fmt === "spa" || fmt === "english") return T("出价 = 估值（说真话）", "bid = value (truthful)");
    const k = (n - 1) / (1 - gamma);
    const base = reserve > 0 ? T("b(v) = v − ∫ᵣᵛ (s/v)ᵏ ds", "b(v) = v − ∫ᵣᵛ (s/v)ᵏ ds") : (gamma > 0 ? `b = ${(n - 1)}v / (${n} − ${gamma.toFixed(2)}) = ${((n - 1) / (n - gamma)).toFixed(3)}v` : `b = ${n - 1}v / ${n} = ${((n - 1) / n).toFixed(3)}v`);
    return reserve > 0 ? `${base}, k = ${k.toFixed(2)}` : base;
  }

  function paintHeader() {
    $("#au-th").textContent = theory(fmt).toFixed(1);
    $("#au-rule").textContent = ruleText();
  }

  function paintChart() {
    const res = lineChart({
      fns: [{ f: (v) => (fpBid(v) == null ? NaN : fpBid(v)), cls: "line" }, { f: (v) => v, cls: "line2" }],
      lo: 0, hi: 100, xlabel: T("估值 v", "valuation v"), forceZero: true, uid: "au",
      markerX: reserve > 0 ? reserve : null, markerLabel: reserve > 0 ? T("保留价", "reserve") : null,
    });
    $("#au-chart").innerHTML = chartBlock(res, [["var(--orange)", T("一价/荷式均衡出价", "first-price/Dutch equilibrium bid")], ["var(--blue)", T("二价/英式：b = v", "second-price/English: b = v")]]);
  }

  function runOne() {
    const values = drawValues();
    const s = settle(fmt, values);
    const rows = values.map((v, i) => {
      const isW = i === s.win;
      return `<tr${isW ? ' class="hl"' : ""}><th>B${i + 1}</th><td>${f1(v)}</td><td>${s.bids[i] == null ? T("不参与", "sits out") : f1(s.bids[i])}</td><td>${isW ? `<span class="pill ok">${T("赢", "wins")}</span>` : ""}</td></tr>`;
    });
    $("#au-table").innerHTML = `<table class="pm"><tr><th></th><th>${T("估值", "value")}</th><th>${T("出价/退出点", "bid / drop-out")}</th><th></th></tr>${rows.join("")}</table>`;

    const log = [];
    const maxV = Math.max(...values), maxI = values.indexOf(maxV);
    if (fmt === "english") {
      // 升价钟：步长 1，从保留价起；每个买家在钟价超过其估值时退出；只剩一人时成交
      let active = values.map((v, i) => ({ i, v })).filter((b) => b.v >= reserve);
      log.push(`<div>${T("钟从", "Clock starts at")} <b>${reserve}</b> ${T("开始上升（步长 1）。", "and rises in steps of 1.")}${active.length < n ? ` ${T("估值低于保留价的买家不进场：", "Bidders below the reserve stay out: ")}${values.map((v, i) => (v < reserve ? "B" + (i + 1) : null)).filter(Boolean).join(", ")}` : ""}</div>`);
      if (active.length === 0) {
        log.push(`<div class="bad">${T("没有人愿意出到保留价，流拍。", "Nobody reaches the reserve — no sale.")}</div>`);
      } else {
        const sorted = active.slice().sort((x, y) => y.v - x.v);
        const w = sorted[0];
        const secondV = sorted.length > 1 ? sorted[1].v : reserve;
        const price = Math.max(reserve, Math.ceil(secondV));
        const dropAt = {};
        for (const b of sorted.slice(1)) { const c = Math.ceil(b.v); (dropAt[c] = dropAt[c] || []).push(b); }
        Object.keys(dropAt).map(Number).sort((x, y) => x - y).forEach((c) => {
          log.push(`<div>${T("钟价", "Clock at")} <b>${c}</b>${T("：", ": ")}${dropAt[c].map((b) => `B${b.i + 1} ${T("退出（估值", "drops out (value")} ${f1(b.v)})`).join(T("；", "; "))}</div>`);
        });
        log.push(`<div class="ok">${T("只剩", "Only")} <b>B${w.i + 1}</b> ${T("在场，落槌价", "remains — hammer price")} <b>${f1(price)}</b>${T("（= 第二高估值向上取整到步长）。赢家剩余", " (= second-highest value rounded up to the step). Winner's surplus")} ${f1(w.v - price)}${T("。", ".")}</div>`);
        s.win = w.i; s.price = price;
      }
    } else if (fmt === "dutch") {
      const plan = s.bids.map((b, i) => ({ i, b })).filter((x) => x.b != null).sort((a, b) => b.b - a.b);
      log.push(`<div>${T("每个买家事先决定“钟走到多少我按钮”——这就是他的一价出价。钟从 100 往下走。", "Each bidder decides in advance “I press when the clock reaches …” — that is her first-price bid. The clock falls from 100.")}</div>`);
      if (!plan.length) log.push(`<div class="bad">${T("钟降到保留价", "The clock reaches the reserve")} ${reserve}${T("，无人按钮，流拍。", " with no button pressed — no sale.")}</div>`);
      else {
        const ticks = [];
        for (let c = 100; c > plan[0].b; c -= 10) ticks.push(c);
        log.push(`<div>${ticks.map((c) => c.toFixed(0)).join(" … ")}${ticks.length ? " … " : ""}<b>${f1(plan[0].b)}</b> → B${plan[0].i + 1} ${T("按钮！", "presses!")}</div>`);
        log.push(`<div class="ok">B${plan[0].i + 1} ${T("以", "buys at")} <b>${f1(plan[0].b)}</b> ${T("买下（估值", "(value")} ${f1(values[plan[0].i])}${T("，剩余", ", surplus")} ${f1(values[plan[0].i] - plan[0].b)}${T("）。", "). ")}${T("其他人本打算在", "Others planned to press at")} ${plan.slice(1).map((p) => f1(p.b)).join(", ") || "–"} ${T("按钮，来不及了。", "— too late.")}</div>`);
      }
    } else if (fmt === "fpa") {
      log.push(`<div>${T("密封出价：每人按均衡规则压价，", "Sealed bids: everyone shades by the equilibrium rule, ")}${ruleText()}${T("。", ".")}</div>`);
      if (s.win < 0) log.push(`<div class="bad">${T("所有估值都低于保留价，无人投标，流拍。", "All values below the reserve — no bids, no sale.")}</div>`);
      else log.push(`<div class="ok">${T("最高出价", "Highest bid")} <b>${f1(s.price)}</b> ${T("来自", "from")} B${s.win + 1}${T("（估值", " (value")} ${f1(values[s.win])}${T("），付自己的出价，剩余", "), pays her own bid, surplus")} ${f1(values[s.win] - s.price)}${T("。", ".")}</div>`);
    } else {
      log.push(`<div>${T("密封出价：说真话是占优策略，每人报出估值。", "Sealed bids: truth is dominant, everyone bids her valuation.")}</div>`);
      if (s.win < 0) log.push(`<div class="bad">${T("所有估值都低于保留价，流拍。", "All values below the reserve — no sale.")}</div>`);
      else log.push(`<div class="ok">B${s.win + 1} ${T("出价最高（", "bids highest (")}${f1(s.bids[s.win])}${T("），付第二高出价", "), pays the second-highest bid")} <b>${f1(s.price)}</b>${T("，剩余", ", surplus")} ${f1(values[s.win] - s.price)}${T("。", ".")}</div>`);
    }
    if (s.win >= 0) {
      const eff = s.win === maxI;
      log.push(`<div class="${eff ? "ok" : "warn"}">${eff ? T("效率：最高估值者得物 ✓", "Efficient: the highest valuation won ✓") : T("最高估值者没有得物 ✗", "The highest valuation did not win ✗")}</div>`);
      $("#au-sur").textContent = f1(values[s.win] - s.price);
      $("#au-eff").textContent = eff ? "✓" : "✗";
    } else { $("#au-sur").textContent = "–"; $("#au-eff").textContent = T("流拍", "no sale"); }
    log.push(`<div>${T("本次收入", "Revenue this time")}${T("：", ": ")}<b>${f1(s.price)}</b>${T("；理论期望", "; theoretical expectation")} ${theory(fmt).toFixed(1)}${T("。单次是随机的，等价说的是平均。", ". One sale is random; equivalence is about the average.")}</div>`);
    $("#au-log").innerHTML = log.join("");
  }

  function runMany() {
    const R = 5000, sum = { english: 0, dutch: 0, fpa: 0, spa: 0 }, sur = { english: 0, dutch: 0, fpa: 0, spa: 0 }, eff = { english: 0, dutch: 0, fpa: 0, spa: 0 };
    for (let t = 0; t < R; t++) {
      const values = drawValues();
      const maxI = values.indexOf(Math.max(...values));
      for (const f of Object.keys(sum)) {
        // 模拟里英式取钟步长→0 的极限（= 二价），荷式 = 一价
        const s = settle(f === "english" ? "spa" : f === "dutch" ? "fpa" : f, values);
        sum[f] += s.price;
        if (s.win >= 0) { sur[f] += values[s.win] - s.price; if (s.win === maxI) eff[f] += 1; }
      }
    }
    const avg = {}; for (const f of Object.keys(sum)) avg[f] = sum[f] / R;
    const best = Object.keys(avg).reduce((a, b) => (avg[b] > avg[a] + 0.3 ? b : a), "spa");
    const spread = Math.max(...Object.values(avg)) - Math.min(...Object.values(avg));
    $("#au-cmp-block").style.display = "";
    $("#au-bars").innerHTML = FORMATS.map(([k, name]) => `<div class="bar2"><div class="lab">${shortName[k]}</div><div class="track"><div class="fill" style="width:${Math.max(0, Math.min(100, avg[k]))}%;background:${k === "fpa" || k === "dutch" ? "var(--orange)" : "var(--blue)"}"></div></div><div class="val">${avg[k].toFixed(1)}</div></div>`).join("");
    $("#au-cmp").innerHTML = FORMATS.map(([k, name]) => `<div class="cmp-cell ${spread > 0.8 && k === best ? "hl" : ""}"><h5>${name}</h5><div><b style="font-size:20px">${avg[k].toFixed(1)}</b> <span style="color:var(--muted)">${T("平均收入", "avg revenue")}</span></div><div class="demo-meta">${T("理论", "theory")} ${theory(k).toFixed(1)} · ${T("赢家剩余", "winner surplus")} ${(sur[k] / R).toFixed(1)} · ${T("效率", "efficiency")} ${(100 * eff[k] / R).toFixed(1)}%</div></div>`).join("");
    const th0 = ((n - 1) / (n + 1)) * 100;
    let meta;
    if (gamma === 0 && reserve === 0) meta = T(`四个数都贴着 (n−1)/(n+1)×100 = ${th0.toFixed(1)}：收入等价。剩下的差异只是 5,000 次抽样的噪音（约 ±1）。`, `All four sit on (n−1)/(n+1)×100 = ${th0.toFixed(1)}: revenue equivalence. Whatever gap remains is sampling noise over 5,000 draws (about ±1).`);
    else if (gamma > 0) meta = T(`γ = ${gamma.toFixed(2)}：一价/荷式买家怕输、压价更少，收入高于二价/英式；二价里真话仍是占优策略，出价不变。风险中性基准 ${th0.toFixed(1)}。`, `γ = ${gamma.toFixed(2)}: first-price/Dutch bidders fear losing and shade less, so revenue exceeds second-price/English; in the second-price auction truth is still dominant and bids do not move. Risk-neutral benchmark ${th0.toFixed(1)}.`);
    else meta = T(`保留价 ${reserve}：两大格式仍互相等价（同一个保留价 = 同一个配置规则），但效率下降——估值最高者低于保留价时流拍。对比不设保留价的 ${th0.toFixed(1)}。`, `Reserve ${reserve}: the two families remain equivalent (same reserve = same allocation rule), but efficiency falls — no sale when the highest valuation is below the reserve. Compare ${th0.toFixed(1)} with no reserve.`);
    $("#au-cmp-meta").innerHTML = meta + " " + T("模拟里英式取钟步长→0 的极限；真实步长 Δ 的英式拍卖平均多收约 Δ/2。", "The simulation takes the English clock's step → 0; a real clock with step Δ collects about Δ/2 more on average.");
    $("#au-sur").textContent = (sur[fmt] / R).toFixed(1);
    $("#au-eff").textContent = (100 * eff[fmt] / R).toFixed(0) + "%";
  }

  // ---- 手动出价（二价）----
  let myV = Math.round(rnd());
  function newValue() { myV = Math.round(rnd()); $("#au-myv").textContent = myV; $("#au-bid").value = Math.round(myV * 0.8); }
  function submitBid() {
    const bid = parseFloat($("#au-bid").value);
    if (!isFinite(bid)) return;
    const rivals = Array.from({ length: n - 1 }, rnd);
    const top = Math.max(reserve, ...rivals);
    const win = bid > top && bid >= reserve;
    const truthWin = myV > top && myV >= reserve;
    const lines = [];
    lines.push(`<div>${T("你的估值", "Your valuation")} <b>${myV}</b>${T("，你出", ", you bid")} <b>${f1(bid)}</b>${T("；对手最高出价", "; highest rival bid")} <b>${f1(Math.max(...rivals))}</b>${reserve > 0 ? T(`（保留价 ${reserve}）`, ` (reserve ${reserve})`) : ""}${T("。", ".")}</div>`);
    if (win) {
      const sur = myV - top;
      lines.push(`<div class="${sur >= 0 ? "ok" : "bad"}">${T("你赢了，付第二高价", "You win and pay the second-highest price")} <b>${f1(top)}</b>${T("，剩余", ", surplus")} <b>${f1(sur)}</b>${T("。", ".")}</div>`);
    } else lines.push(`<div class="warn">${T("你输了，剩余 0。", "You lose; surplus 0.")}</div>`);
    // 与真话比较
    if (win && !truthWin) lines.push(`<div class="bad">${T("说真话（出", "Bidding your valuation (")} ${myV}${T("）你会输、剩余 0；抬价让你以", ") you would have lost with surplus 0; inflating made you pay")} ${f1(top)} ${T("买下只值", "for something worth")} ${myV} ${T("的东西——亏", "— a loss of")} ${f1(top - myV)}${T("。这是抬价唯一能改变结果的情形，而它是坏的。", ". This is the only case where inflating changes the outcome — and it hurts.")}</div>`);
    else if (!win && truthWin) lines.push(`<div class="bad">${T("说真话你会赢、付", "Bidding your valuation you would have won, paid")} ${f1(top)}${T("、赚", " and earned")} ${f1(myV - top)}${T("。压价没有让你少付一分钱（价格由对手定），只让你白白丢了这笔剩余。", ". Shading never lowers what you pay (rivals set the price); it only threw away that surplus.")}</div>`);
    else lines.push(`<div class="ok">${T("说真话的结果与你的出价完全相同——在二价拍卖里，你的出价只决定“赢不赢”，不决定“付多少”。", "Truth would have produced exactly the same outcome — in a second-price auction your bid decides only whether you win, never what you pay.")}</div>`);
    lines.push(`<div>${T("结论：无论对手出多少，出价 = 估值从不更差、有时更好——占优策略。", "Conclusion: whatever rivals bid, bid = valuation is never worse and sometimes better — a dominant strategy.")}</div>`);
    $("#au-mlog").innerHTML = lines.join("");
  }

  function refresh() { paintHeader(); paintChart(); $("#au-cmp-block").style.display = "none"; }

  $("#au-n").addEventListener("input", (e) => { n = +e.target.value; $("#au-n-v").textContent = n; refresh(); });
  $("#au-g").addEventListener("input", (e) => { gamma = +e.target.value; $("#au-g-v").textContent = gamma.toFixed(2); refresh(); });
  $("#au-r").addEventListener("input", (e) => { reserve = +e.target.value; $("#au-r-v").textContent = reserve; refresh(); });
  root.querySelectorAll("#au-fmt button").forEach((b) => b.addEventListener("click", () => {
    fmt = b.dataset.f;
    root.querySelectorAll("#au-fmt button").forEach((x) => x.classList.toggle("on", x === b));
    paintHeader();
  }));
  $("#au-one").addEventListener("click", runOne);
  $("#au-many").addEventListener("click", runMany);
  $("#au-submit").addEventListener("click", submitBid);
  $("#au-newv").addEventListener("click", newValue);

  newValue();
  refresh();
  runOne();
}
