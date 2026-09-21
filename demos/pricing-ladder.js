// 交互演示：价格歧视沙盘（阶段 11.3）。
// 标签 1「三个等级」：线性需求 P = a − bQ、成本 c，算统一定价 / 完美歧视的利润、消费者剩余、无谓损失；
//   再把市场拆成两个可编辑的线性细分（Q_i = A_i − B_i·P），算第三级歧视的分组价（含逆弹性法则校验）、
//   跨组统一价（网格搜索）、总产量与总福利的变化，并画需求曲线与各价格标记。
// 标签 2「搭梯子」：四个细分（人数 + 对四个版本的愿付价可编辑），对所选版本集合暴力搜索“单调分配”，
//   用向下绑紧的激励相容链解出价格，核对每个细分的真实选择，标出蚕食；价格可手改；对比最优单一价格；
//   「损坏商品」开关加入一个廉价基础版并用“损坏程度”滑块看它何时扩大市场而不蚕食上层。
// 标签 3「捆绑」：两件商品、四个顾客的估值可编辑，暴力搜索分开卖 / 纯捆绑 / 混合捆绑的最优价并比较利润。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "pl-";
  const $ = (id) => root.querySelector("#" + P + id);

  const S = {
    tab: "deg",
    a: 100, b: 1, c: 20,
    seg: [{ A: 100, B: 2 }, { A: 120, B: 1 }],
    // 梯子
    tiers: [T("基础版", "Basic"), T("专业版", "Pro"), T("团队版", "Team"), T("企业版", "Enterprise")],
    segs: [
      { name: T("学生", "Students"), n: 1000, w: [5, 8, 8, 8] },
      { name: T("自由职业者", "Freelancers"), n: 400, w: [10, 25, 28, 30] },
      { name: T("小团队", "Small teams"), n: 150, w: [15, 40, 90, 100] },
      { name: T("企业", "Enterprises"), n: 30, w: [20, 60, 150, 400] },
    ],
    offered: [false, true, true, true],
    damaged: false, damage: 0,
    prices: null, // 手改价格（按 tier 索引），null = 用 IC 链解
    // 捆绑
    cust: [[90, 10], [60, 40], [40, 60], [10, 90]],
    cost: [0, 0],
  };

  const fmt = (x, d = 0) => {
    if (!isFinite(x)) return "–";
    const r = Math.round(x * Math.pow(10, d)) / Math.pow(10, d);
    return Math.abs(r) >= 1000 ? Math.round(r).toLocaleString("en-US") : String(r);
  };
  const f1 = (x) => fmt(x, 1);
  const bar = (lab, val, max, color) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${max > 0 ? Math.max(0, Math.min(100, (val / max) * 100)) : 0}%;background:${color}"></div></div><span class="val">${fmt(val)}</span></div>`;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🎯 价格歧视沙盘：三个等级、搭一把梯子、打一个包", "🎯 The price-discrimination sandbox: three degrees, one ladder, one bundle")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="${P}tabs">
          <button class="on" data-tab="deg">${T("① 三个等级", "① Three degrees")}</button>
          <button data-tab="lad">${T("② 搭梯子", "② Build a ladder")}</button>
          <button data-tab="bun">${T("③ 捆绑", "③ Bundling")}</button>
        </div>
      </div>

      <div id="${P}t-deg">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("整体需求 P = a − bQ，成本 c", "Market demand P = a − bQ, cost c")}</label>
            <div class="demo-row"><span>a = <b id="${P}a-v">${S.a}</b></span><input class="demo-slider" type="range" min="40" max="200" step="5" value="${S.a}" id="${P}a"></div>
            <div class="demo-row"><span>b = <b id="${P}b-v">${S.b}</b></span><input class="demo-slider" type="range" min="0.25" max="3" step="0.25" value="${S.b}" id="${P}b"></div>
            <div class="demo-row"><span>c = <b id="${P}c-v">${S.c}</b></span><input class="demo-slider" type="range" min="0" max="80" step="5" value="${S.c}" id="${P}c"></div>
            <div id="${P}deg-bars"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("两个细分（第三级）：Q_i = A_i − B_i·P，可编辑", "Two segments (third degree): Q_i = A_i − B_i·P, editable")}</label>
            <table class="pm">
              <tr><th></th><th>A</th><th>B</th><th>${T("最高愿付价", "Choke price")}</th></tr>
              <tr><th>${T("学生", "Students")}</th><td><input class="pm-in" data-s="0" data-k="A" value="${S.seg[0].A}"></td><td><input class="pm-in" data-s="0" data-k="B" value="${S.seg[0].B}"></td><td id="${P}ch0"></td></tr>
              <tr><th>${T("专业用户", "Professionals")}</th><td><input class="pm-in" data-s="1" data-k="A" value="${S.seg[1].A}"></td><td><input class="pm-in" data-s="1" data-k="B" value="${S.seg[1].B}"></td><td id="${P}ch1"></td></tr>
            </table>
            <div class="demo-log" id="${P}seg-log"></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("细分需求 Q(P)（横轴 = 价格）：橙色虚线 = 跨组统一价，蓝/绿虚线 = 各组分开定价", "Segment demand Q(P) (x-axis = price): orange dashes = single price across groups, blue/green dashes = separate prices")}</label>
          <div id="${P}chart"></div>
          <div id="${P}seg-bars"></div>
        </div>
      </div>

      <div id="${P}t-lad" style="display:none">
        <div class="demo-block">
          <label class="demo-label">${T("四个细分：人数与对四个版本的每月愿付价（可编辑；从低类型到高类型排列）", "Four segments: size and monthly willingness to pay for four tiers (editable; ordered low type to high type)")}</label>
          <div id="${P}wtp"></div>
        </div>
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("提供哪些版本", "Which tiers to offer")}</label>
            <div class="demo-btns" id="${P}offer"></div>
            <div class="demo-row" style="margin-top:8px"><button class="demo-btn" id="${P}dmg">${T("损坏商品：加一个廉价基础版", "Damaged goods: add a cheap Basic tier")}</button></div>
            <div class="demo-row" id="${P}dmg-row" style="display:none"><span>${T("损坏程度（上层用户对基础版的估值打折）", "Damage level (discount on how much higher types value Basic)")} = <b id="${P}dmg-v">0%</b></span><input class="demo-slider" type="range" min="0" max="100" step="5" value="0" id="${P}dmg-in"></div>
            <label class="demo-label" style="margin-top:10px">${T("价格（可手改；点“按 IC 链求解”恢复）", "Prices (editable; click “Solve IC chain” to reset)")}</label>
            <div id="${P}prices"></div>
            <div class="demo-btns"><button class="demo-btn active" id="${P}solve">${T("按 IC 链求解", "Solve IC chain")}</button></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("每个细分的剩余与实际选择（高亮 = 选中；红 = 蚕食/违反 IC）", "Each segment's surplus and actual choice (highlight = chosen; red = cannibalization / IC violated)")}</label>
            <div id="${P}choice"></div>
            <div class="demo-log" id="${P}lad-log"></div>
          </div>
        </div>
      </div>

      <div id="${P}t-bun" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("四个顾客对两件商品的估值（可编辑）与每件的成本", "Four customers' valuations of two goods (editable) and per-unit cost")}</label>
            <table class="pm" id="${P}bun-in">
              <tr><th></th><th>${T("商品 1", "Good 1")}</th><th>${T("商品 2", "Good 2")}</th><th>${T("捆绑包", "Bundle")}</th></tr>
              ${S.cust.map((v, i) => `<tr><th>${T("顾客", "Customer")} ${"ABCD"[i]}</th><td><input class="pm-in" data-i="${i}" data-g="0" value="${v[0]}"></td><td><input class="pm-in" data-i="${i}" data-g="1" value="${v[1]}"></td><td id="${P}sum${i}">${v[0] + v[1]}</td></tr>`).join("")}
              <tr><th>${T("成本", "Cost")}</th><td><input class="pm-in" data-cost="0" value="0"></td><td><input class="pm-in" data-cost="1" value="0"></td><td></td></tr>
            </table>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("三种方案（在估值点上暴力搜索最优价）", "Three schemes (brute-force search over valuation points)")}</label>
            <div class="cmp-3" id="${P}bun-cmp"></div>
            <div class="demo-log" id="${P}bun-log"></div>
          </div>
        </div>
      </div>

      <div class="stat-row">
        <div class="stat"><div class="k">${T("统一价利润", "Uniform profit")}</div><div class="v" id="${P}s1">–</div></div>
        <div class="stat"><div class="k">${T("第三级利润", "3rd-degree profit")}</div><div class="v" id="${P}s2">–</div></div>
        <div class="stat"><div class="k">${T("完美歧视利润", "Perfect-discr. profit")}</div><div class="v acc" id="${P}s3">–</div></div>
        <div class="stat"><div class="k">${T("梯子 vs 单一价", "Ladder vs single price")}</div><div class="v" id="${P}s4">–</div></div>
        <div class="stat"><div class="k">${T("最佳捆绑方案", "Best bundling scheme")}</div><div class="v" id="${P}s5">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "先看标签 ①：把 c 拖高拖低，<strong>完美歧视让无谓损失归零，但消费者剩余也同时归零</strong>——效率与分配在这里彻底分家；再改学生的 A、B，找出“第三级歧视让总产量增加”的那条线，那正是福利上升的必要条件。然后到标签 ②：点“按 IC 链求解”，把企业版价格往上一点点加——<strong>找到企业用户跳到团队版的那个价格</strong>，325 与 400 之间的差就是阶段 4.3 的信息租金；再打开“损坏商品”，把损坏程度从 0 拖到 100%，看基础版何时从蚕食上层变成纯粹扩大市场。最后到标签 ③：把 A 的商品 2 与 D 的商品 1 改成 2，混合捆绑开始胜出。",
        "Start on tab ①: drag c up and down — <strong>perfect discrimination drives deadweight loss to zero, but consumer surplus vanishes at the same time</strong>; efficiency and distribution part ways completely. Then edit the students' A and B and find the line where third-degree discrimination raises total output — the necessary condition for welfare to rise. On tab ②, click “Solve IC chain,” then nudge the Enterprise price upward — <strong>find the price at which the enterprise buyer defects to Team</strong>; the gap between 325 and 400 is the information rent of Stage 4.3. Then switch on “Damaged goods” and drag the damage level from 0 to 100% to see when the Basic tier stops cannibalizing the tiers above and purely expands the market. Finally, on tab ③, set A's good 2 and D's good 1 to 2 and watch mixed bundling take the lead."
      )}</p>
    </div>`;

  // ───────────── 标签 1：三个等级 ─────────────
  function degCompute() {
    const { a, b, c } = S;
    const m = Math.max(0, a - c);
    const uni = { Q: m / (2 * b), P: (a + c) / 2, pi: (m * m) / (4 * b), cs: (m * m) / (8 * b), dwl: (m * m) / (8 * b) };
    const perf = { Q: m / b, pi: (m * m) / (2 * b), cs: 0, dwl: 0 };
    return { uni, perf };
  }
  function segOpt(s, c) {
    // Q = A − B·P → P(Q) = A/B − Q/B；MR = A/B − 2Q/B = c
    const choke = s.A / s.B;
    if (choke <= c) return { P: choke, Q: 0, pi: 0, cs: 0, eps: Infinity, choke };
    const P = (choke + c) / 2, Q = s.A - s.B * P;
    return { P, Q, pi: (P - c) * Q, cs: 0.5 * Q * (choke - P), eps: (s.B * P) / Q, choke };
  }
  function segUniform(c) {
    let best = { P: c, pi: 0 };
    const hi = Math.max(...S.seg.map((s) => s.A / s.B));
    const N = 2000;
    for (let i = 0; i <= N; i++) {
      const P = c + ((hi - c) * i) / N;
      const Q = S.seg.reduce((t, s) => t + Math.max(0, s.A - s.B * P), 0);
      const pi = (P - c) * Q;
      if (pi > best.pi + 1e-9) best = { P, pi, Q };
    }
    const Qs = S.seg.map((s) => Math.max(0, s.A - s.B * best.P));
    const cs = S.seg.reduce((t, s, i) => t + 0.5 * Qs[i] * Math.max(0, s.A / s.B - best.P), 0);
    return { ...best, Q: Qs.reduce((x, y) => x + y, 0), Qs, cs };
  }
  function paintDeg() {
    const { a, b, c } = S;
    $("a-v").textContent = a; $("b-v").textContent = b; $("c-v").textContent = c;
    const { uni, perf } = degCompute();
    const mx = perf.pi || 1;
    $("deg-bars").innerHTML = `
      <div class="demo-meta">${T("统一价", "Uniform price")} P = ${f1(uni.P)}, Q = ${f1(uni.Q)}${T("；完美歧视卖到", "; perfect discrimination sells to")} Q = ${f1(perf.Q)}</div>
      ${bar(T("统一价·利润", "Uniform π"), uni.pi, mx, "var(--orange)")}
      ${bar(T("统一价·CS", "Uniform CS"), uni.cs, mx, "var(--blue)")}
      ${bar(T("统一价·DWL", "Uniform DWL"), uni.dwl, mx, "var(--red)")}
      ${bar(T("完美·利润", "Perfect π"), perf.pi, mx, "var(--orange)")}
      ${bar(T("完美·CS", "Perfect CS"), 0, mx, "var(--blue)")}
      ${bar(T("完美·DWL", "Perfect DWL"), 0, mx, "var(--red)")}`;
    $("s1").textContent = fmt(uni.pi);
    $("s3").textContent = fmt(perf.pi);

    // 两个细分
    const opt = S.seg.map((s) => segOpt(s, c));
    const un = segUniform(c);
    $("ch0").textContent = f1(S.seg[0].A / S.seg[0].B);
    $("ch1").textContent = f1(S.seg[1].A / S.seg[1].B);
    const piD = opt[0].pi + opt[1].pi, QD = opt[0].Q + opt[1].Q, csD = opt[0].cs + opt[1].cs;
    const eff = S.seg.reduce((t, s) => { const ch = s.A / s.B; return ch > c ? t + 0.5 * (ch - c) * (s.A - s.B * c) : t; }, 0);
    const wD = piD + csD, wU = un.pi + un.cs;
    const names = [T("学生", "Students"), T("专业用户", "Professionals")];
    const lines = [];
    opt.forEach((o, i) => {
      if (o.Q <= 0) lines.push(`<div class="warn">${names[i]}${T("：最高愿付价 ≤ 成本，不服务。", ": choke price ≤ cost, not served.")}</div>`);
      else lines.push(`<div>${names[i]}${T("：", ": ")}P = <b>${f1(o.P)}</b>, Q = ${f1(o.Q)}, π = ${fmt(o.pi)}${T("；弹性", "; elasticity")} ε = ${f1(o.eps, 2)} → c/(1 − 1/ε) = ${f1(c / (1 - 1 / o.eps))} ✓</div>`);
    });
    lines.push(`<div>${T("跨组统一价", "Single price across groups")}${T("：", ": ")}P = <b>${f1(un.P)}</b>, Q = ${f1(un.Q)} (${f1(un.Qs[0])} + ${f1(un.Qs[1])}), π = ${fmt(un.pi)}</div>`);
    lines.push(`<div>${T("分开定价", "Separate prices")}${T("：", ": ")}π = <b>${fmt(piD)}</b> (${piD > un.pi ? "+" : ""}${fmt(piD - un.pi)}), ${T("总产量", "total output")} ${f1(un.Q)} → <b>${f1(QD)}</b></div>`);
    const dW = wD - wU;
    if (QD > un.Q + 1e-6 && dW > 0) lines.push(`<div class="ok">${T("总产量增加，总福利上升", "Total output rises and total welfare rises")} ${fmt(wU)} → ${fmt(wD)}${T("：歧视开辟了新市场。", ": discrimination opened a market.")}</div>`);
    else if (QD > un.Q + 1e-6) lines.push(`<div class="warn">${T("总产量增加但福利仍下降", "Output rises but welfare still falls")} ${fmt(wU)} → ${fmt(wD)}${T("：产量增加只是必要条件。", ": more output is only a necessary condition.")}</div>`);
    else lines.push(`<div class="bad">${T("总产量没有增加，总福利", "Output does not rise; total welfare")} ${fmt(wU)} → ${fmt(wD)}${T("——只是在两群人之间搬运产量（罗宾逊 1933 / 施马兰西 1981）。", " — units are merely shuffled between groups (Robinson 1933 / Schmalensee 1981).")}</div>`);
    $("seg-log").innerHTML = lines.join("");
    const mx2 = Math.max(eff, 1);
    $("seg-bars").innerHTML = `
      ${bar(T("统一价·利润", "Uniform π"), un.pi, mx2, "var(--orange)")}
      ${bar(T("统一价·CS", "Uniform CS"), un.cs, mx2, "var(--blue)")}
      ${bar(T("统一价·DWL", "Uniform DWL"), Math.max(0, eff - wU), mx2, "var(--red)")}
      ${bar(T("分组价·利润", "Separate π"), piD, mx2, "var(--orange)")}
      ${bar(T("分组价·CS", "Separate CS"), csD, mx2, "var(--blue)")}
      ${bar(T("分组价·DWL", "Separate DWL"), Math.max(0, eff - wD), mx2, "var(--red)")}`;
    $("s2").textContent = fmt(piD);

    // 图：Q(P)
    const hi = Math.max(...S.seg.map((s) => s.A / s.B)) * 1.05;
    const res = lineChart({
      fns: [
        { f: (p) => Math.max(0, S.seg[0].A - S.seg[0].B * p), cls: "line2" },
        { f: (p) => Math.max(0, S.seg[1].A - S.seg[1].B * p), cls: "line4" },
        { f: (p) => S.seg.reduce((t, s) => t + Math.max(0, s.A - s.B * p), 0), cls: "line" },
      ],
      lo: 0, hi, xlabel: "P", markerX: un.P, markerLabel: T("统一价 ", "uniform ") + f1(un.P), forceZero: true, uid: P + "ch",
    });
    // 叠加分组价竖线（与 _chart.js 的边距一致：W=560, mL=50, mR=14, mT=16, mB=32）
    const xMap = (x) => 50 + ((x - 0) / (hi - 0)) * (560 - 14 - 50);
    let extra = "";
    opt.forEach((o, i) => {
      if (o.Q <= 0) return;
      const px = xMap(o.P).toFixed(1);
      const col = i === 0 ? "var(--blue)" : "var(--green)";
      extra += `<line x1="${px}" y1="16" x2="${px}" y2="${280 - 32}" stroke="${col}" stroke-width="1.5" stroke-dasharray="2 3"/><text class="lbl-axis" x="${px}" y="${28 + i * 12}" text-anchor="middle" style="fill:${col}">${names[i]} ${f1(o.P)}</text>`;
    });
    res.svg = res.svg.replace("</svg>", extra + "</svg>");
    $("chart").innerHTML = chartBlock(res, [["var(--blue)", names[0]], ["var(--green)", names[1]], ["var(--orange)", T("合计", "Total")]]);
  }

  // ───────────── 标签 2：搭梯子 ─────────────
  function effWTP() {
    // 损坏商品：上层细分对基础版（tier 0）的估值按损坏程度打折
    return S.segs.map((s, i) => s.w.map((v, t) => (t === 0 && i > 0 && S.damaged ? v * (1 - S.damage) : v)));
  }
  function offeredIdx() { return S.tiers.map((_, t) => t).filter((t) => S.offered[t]); }
  // 给定“各细分买哪个版本（-1 = 排除）”的单调分配，用向下绑紧的 IC 链解价格
  function chainPrices(assign, W) {
    const prices = {};
    for (let i = 0; i < S.segs.length; i++) {
      const t = assign[i];
      if (t < 0) continue;
      if (prices[t] != null) continue;
      let lower = 0;
      for (const t2 of Object.keys(prices)) { const s = W[i][+t2] - prices[+t2]; if (s > lower) lower = s; }
      prices[t] = Math.max(0, W[i][t] - lower);
    }
    return prices;
  }
  // 给定价格，每个细分的真实选择（剩余最大且 ≥ 0；平局偏向意向版本，否则偏向更贵的）
  function choices(prices, W, intended) {
    const off = Object.keys(prices).map(Number);
    return S.segs.map((s, i) => {
      let best = -1, bu = 0; // 不买的剩余为 0；剩余为 0 时偏向购买（IR 恰好绑紧）
      for (const t of off) {
        const u = W[i][t] - prices[t];
        if (u < -1e-9) continue;
        if (best < 0) { best = t; bu = u; continue; }
        if (u > bu + 1e-9) { best = t; bu = u; }
        else if (Math.abs(u - bu) <= 1e-9) {
          const iT = intended ? intended[i] : -2;
          if (t === iT) best = t;
          else if (best !== iT && prices[t] > prices[best]) best = t;
        }
      }
      return { t: best, u: bu };
    });
  }
  function revenue(ch, prices) { return S.segs.reduce((r, s, i) => r + (ch[i].t >= 0 ? s.n * prices[ch[i].t] : 0), 0); }
  function bestLadder(W) {
    const off = offeredIdx();
    if (!off.length) return null;
    let best = null;
    const n = S.segs.length;
    const rec = (i, prev, assign) => {
      if (i === n) {
        if (!assign.some((t) => t >= 0)) return;
        const prices = chainPrices(assign, W);
        const ch = choices(prices, W, assign);
        if (ch.some((c, k) => c.t !== assign[k])) return; // IC 不成立的分配跳过
        const rev = revenue(ch, prices);
        if (!best || rev > best.rev + 1e-9) best = { assign: [...assign], prices, rev };
        return;
      }
      // 单调：低类型排除或买更低的版本
      const opts = prev < 0 ? [-1, ...off] : off.filter((t) => t >= prev);
      for (const t of opts) { assign[i] = t; rec(i + 1, t, assign); }
    };
    rec(0, -1, []);
    return best;
  }
  function bestSingle(W) {
    const off = offeredIdx();
    const top = off.length ? off[off.length - 1] : S.tiers.length - 1;
    let best = { p: 0, rev: 0 };
    for (const s of S.segs) {
      const p = W[S.segs.indexOf(s)][top];
      const rev = S.segs.reduce((r, x, i) => r + (W[i][top] >= p ? x.n * p : 0), 0);
      if (rev > best.rev) best = { p, rev, tier: top };
    }
    return best;
  }
  function paintWTP() {
    $("wtp").innerHTML = `<table class="pm"><tr><th></th><th>${T("人数", "Size")}</th>${S.tiers.map((t) => `<th>${t}</th>`).join("")}</tr>
      ${S.segs.map((s, i) => `<tr><th>${s.name}</th><td><input class="pm-in" data-n="${i}" value="${s.n}"></td>${s.w.map((v, t) => `<td><input class="pm-in" data-i="${i}" data-t="${t}" value="${v}"></td>`).join("")}</tr>`).join("")}</table>`;
    $("wtp").querySelectorAll("input").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value);
      if (!isFinite(v) || v < 0) { paintWTP(); return; }
      if (inp.dataset.n != null) S.segs[+inp.dataset.n].n = v; else S.segs[+inp.dataset.i].w[+inp.dataset.t] = v;
      S.prices = null; paintLadder();
    }));
  }
  function paintOffer() {
    $("offer").innerHTML = S.tiers.map((t, i) => `<button class="demo-btn ${S.offered[i] ? "active" : ""}" data-t="${i}">${t}</button>`).join("");
    $("offer").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      const t = +b.dataset.t;
      S.offered[t] = !S.offered[t];
      if (t === 0 && !S.offered[0]) S.damaged = false;
      S.prices = null; paintOffer(); paintLadder();
    }));
    $("dmg").classList.toggle("active", S.damaged);
    $("dmg-row").style.display = S.damaged ? "" : "none";
  }
  function paintLadder() {
    const W = effWTP();
    const off = offeredIdx();
    const best = bestLadder(W);
    let prices, assign;
    if (S.prices) { prices = {}; off.forEach((t) => { prices[t] = S.prices[t]; }); assign = null; }
    else if (best) { prices = best.prices; assign = best.assign; }
    else { prices = {}; assign = null; }
    // 意向：按最优梯子的分配（若手改价格则按“该价格下的最优梯子分配”做参照）
    const intended = assign || (best ? best.assign : S.segs.map(() => -1));
    const ch = choices(prices, W, intended);
    const rev = revenue(ch, prices);
    const single = bestSingle(W);

    $("prices").innerHTML = off.length ? off.map((t) => `<div class="demo-row"><span style="min-width:90px">${S.tiers[t]}</span><input class="pm-in" data-p="${t}" value="${fmt(prices[t] ?? 0, 1)}" style="width:80px"></div>`).join("") : `<div class="demo-meta">${T("至少选一个版本。", "Offer at least one tier.")}</div>`;
    $("prices").querySelectorAll("input").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value);
      if (!isFinite(v) || v < 0) { paintLadder(); return; }
      if (!S.prices) { S.prices = {}; off.forEach((t) => { S.prices[t] = prices[t]; }); }
      S.prices[+inp.dataset.p] = v;
      paintLadder();
    }));

    // 选择表
    const viol = [];
    $("choice").innerHTML = `<table class="pm"><tr><th></th>${off.map((t) => `<th>${S.tiers[t]}<br><span class="p2">${fmt(prices[t] ?? 0, 1)}</span></th>`).join("")}<th>${T("买", "Buys")}</th></tr>
      ${S.segs.map((s, i) => {
        const bad = ch[i].t !== intended[i];
        if (bad) viol.push(i);
        return `<tr><th>${s.name} (${fmt(s.n)})</th>${off.map((t) => { const u = W[i][t] - prices[t]; const cls = ch[i].t === t ? (bad ? "br" : "hl") : ""; return `<td class="${cls}">${fmt(u, 1)}</td>`; }).join("")}<td>${ch[i].t >= 0 ? S.tiers[ch[i].t] : T("不买", "none")}</td></tr>`;
      }).join("")}</table>`;

    const lines = [];
    if (assign) {
      lines.push(`<div class="ok">${T("IC 链已求解（向下绑紧）：", "IC chain solved (downward binding): ")}${off.map((t) => `${S.tiers[t]} = <b>${fmt(prices[t], 1)}</b>`).join(T("，", ", "))}</div>`);
      S.segs.forEach((s, i) => { if (ch[i].t >= 0 && ch[i].u > 1e-9) lines.push(`<div>${s.name}${T("留有信息租金", " keeps information rent")} <b>${fmt(ch[i].u, 1)}</b>${T("——这是让他不往下跳的报酬。", " — the payment for not stepping down.")}</div>`); });
      const excluded = S.segs.filter((_, i) => assign[i] < 0).map((s) => s.name);
      if (excluded.length) lines.push(`<div class="warn">${T("被排除：", "Excluded: ")}${excluded.join(T("、", ", "))}${T("——服务他们要把整条链压低，得不偿失。", " — serving them would pull the whole chain down.")}</div>`);
    } else if (S.prices) {
      if (viol.length) lines.push(`<div class="bad">${T("蚕食：", "Cannibalization: ")}${viol.map((i) => `${S.segs[i].name} → ${ch[i].t >= 0 ? S.tiers[ch[i].t] : T("不买", "none")}`).join(T("；", "; "))}${T("——某个版本相对太便宜（或太贵），IC 被违反。", " — some tier is too cheap (or too dear) relative to its neighbor; IC is violated.")}</div>`);
      else lines.push(`<div class="ok">${T("手改价格下 IC 仍成立。", "IC still holds at your prices.")}</div>`);
      if (best) lines.push(`<div>${T("最优 IC 梯子的收入是", "The best IC ladder earns")} <b>${fmt(best.rev)}</b>${T("；点“按 IC 链求解”恢复。", "; click “Solve IC chain” to restore it.")}</div>`);
    }
    lines.push(`<div>${T("梯子收入", "Ladder revenue")} <b>${fmt(rev)}</b> vs ${T("最优单一价", "best single price")} ${fmt(single.p)}${T("（只卖", " (selling only ")}${S.tiers[single.tier]}${T("）收入", ") ")} ${fmt(single.rev)}${T("：", ": ")}<b>${rev >= single.rev ? "+" : ""}${fmt(single.rev ? ((rev - single.rev) / single.rev) * 100 : 0)}%</b></div>`);
    if (S.damaged) {
      const wasOff = [...S.offered]; const wasD = S.damaged;
      S.offered[0] = false; S.damaged = false;
      const b0 = bestLadder(effWTP());
      S.offered = wasOff; S.damaged = wasD;
      if (b0 && best) lines.push(`<div class="${best.rev > b0.rev + 1e-9 ? "ok" : "bad"}">${T("损坏商品：无基础版时最优收入", "Damaged goods: best revenue without Basic")} ${fmt(b0.rev)} → ${T("有基础版", "with Basic")} ${fmt(best.rev)}${best.rev > b0.rev + 1e-9 ? T("——扩大市场的收益盖过了向上传递的租金。", " — the new market outweighs the rent cascading upward.") : T("——基础版对上层太有吸引力，把整条链压低了；加大损坏程度。", " — Basic is too attractive to higher types and drags the chain down; increase the damage.")}</div>`);
    }
    $("lad-log").innerHTML = lines.join("");
    $("s4").textContent = `${fmt(rev)} / ${fmt(single.rev)}`;
    $("s4").className = "v " + (rev > single.rev ? "pos" : rev < single.rev ? "neg" : "");
  }

  // ───────────── 标签 3：捆绑 ─────────────
  function bundleCompute() {
    const V = S.cust, c = S.cost;
    const uniq = (arr) => [...new Set(arr)].sort((x, y) => x - y);
    const v1 = uniq(V.map((v) => v[0])), v2 = uniq(V.map((v) => v[1])), vb = uniq(V.map((v) => v[0] + v[1]));
    const INF = Infinity;
    // 给定 (p1, p2, pB)，每个顾客在 {无, 1, 2, 1+2, 包} 中选剩余最大者，平局偏向卖家利润高的
    const evalScheme = (p1, p2, pB) => {
      let profit = 0; const pick = [];
      for (const [a, b] of V) {
        const opts = [
          { k: "none", u: 0, pr: 0 },
          { k: "1", u: a - p1, pr: p1 - c[0] },
          { k: "2", u: b - p2, pr: p2 - c[1] },
          { k: "1+2", u: a + b - p1 - p2, pr: p1 + p2 - c[0] - c[1] },
          { k: "B", u: a + b - pB, pr: pB - c[0] - c[1] },
        ].filter((o) => isFinite(o.u));
        let best = opts[0];
        for (const o of opts) if (o.u > best.u + 1e-9 || (Math.abs(o.u - best.u) <= 1e-9 && o.pr > best.pr)) best = o;
        profit += best.pr; pick.push(best.k);
      }
      return { p1, p2, pB, profit, pick };
    };
    let sep = null, pure = null, mixed = null;
    for (const p1 of v1) for (const p2 of v2) { const r = evalScheme(p1, p2, INF); if (!sep || r.profit > sep.profit) sep = r; }
    for (const pB of vb) { const r = evalScheme(INF, INF, pB); if (!pure || r.profit > pure.profit) pure = r; }
    for (const p1 of [...v1, INF]) for (const p2 of [...v2, INF]) for (const pB of [...vb, INF]) { const r = evalScheme(p1, p2, pB); if (!mixed || r.profit > mixed.profit + 1e-9) mixed = r; }
    return { sep, pure, mixed };
  }
  function paintBundle() {
    S.cust.forEach((v, i) => { $("sum" + i).textContent = fmt(v[0] + v[1]); });
    const { sep, pure, mixed } = bundleCompute();
    const top = Math.max(sep.profit, pure.profit, mixed.profit);
    const pk = (k) => ({ none: T("不买", "none"), "1": T("商品 1", "good 1"), "2": T("商品 2", "good 2"), "1+2": T("两件单买", "both singly"), B: T("捆绑包", "bundle") }[k]);
    const cell = (name, r, desc) => `<div class="cmp-cell ${Math.abs(r.profit - top) < 1e-9 ? "hl" : ""}"><h5>${name}</h5><div style="font-size:20px;font-weight:700">${fmt(r.profit)}</div><div class="demo-meta">${desc}</div><div class="demo-meta">${r.pick.map((k, i) => "ABCD"[i] + ": " + pk(k)).join(T("；", "; "))}</div></div>`;
    const pf = (x) => (isFinite(x) ? fmt(x) : "–");
    $("bun-cmp").innerHTML =
      cell(T("分开卖", "Separate"), sep, `p1 = ${pf(sep.p1)}, p2 = ${pf(sep.p2)}`) +
      cell(T("纯捆绑", "Pure bundle"), pure, `pB = ${pf(pure.pB)}`) +
      cell(T("混合捆绑", "Mixed bundling"), mixed, `p1 = ${pf(mixed.p1)}, p2 = ${pf(mixed.p2)}, pB = ${pf(mixed.pB)}`);
    const sums = S.cust.map((v) => v[0] + v[1]);
    const sd = (arr) => { const m = arr.reduce((x, y) => x + y, 0) / arr.length; return Math.sqrt(arr.reduce((t, x) => t + (x - m) * (x - m), 0) / arr.length); };
    const lines = [];
    lines.push(`<div>${T("估值离散度（标准差）：商品 1", "Dispersion (s.d.): good 1")} ${f1(sd(S.cust.map((v) => v[0])))}${T("，商品 2", ", good 2")} ${f1(sd(S.cust.map((v) => v[1])))}${T("，捆绑包", ", bundle")} <b>${f1(sd(sums))}</b>${T("——捆绑把参差不齐的估值压平了多少。", " — how much bundling flattens the valuations.")}</div>`);
    const bestName = mixed.profit > pure.profit + 1e-9 && mixed.profit > sep.profit + 1e-9 ? T("混合捆绑", "Mixed bundling") : pure.profit >= sep.profit ? T("纯捆绑", "Pure bundle") : T("分开卖", "Separate");
    if (pure.profit > sep.profit + 1e-9) lines.push(`<div class="ok">${T("纯捆绑胜过分开卖", "Pure bundling beats separate sales")} ${fmt(sep.profit)} → ${fmt(pure.profit)}${T("（斯蒂格勒 1963 / 亚当斯–耶伦 1976）。", " (Stigler 1963 / Adams–Yellen 1976).")}</div>`);
    else lines.push(`<div class="warn">${T("这组估值下捆绑不占优——估值正相关或成本太高时，捆绑会把商品卖给估值低于成本的人。", "Bundling does not win here — with positively correlated valuations or high costs, a bundle sells goods to people who value them below cost.")}</div>`);
    if (mixed.profit > pure.profit + 1e-9) lines.push(`<div class="ok">${T("混合捆绑再胜纯捆绑", "Mixed bundling beats the pure bundle")} ${fmt(pure.profit)} → ${fmt(mixed.profit)}${T("：极端顾客买单品，中间顾客买套餐。", ": extreme customers buy a component, middle customers buy the bundle.")}</div>`);
    $("bun-log").innerHTML = lines.join("");
    $("s5").textContent = `${bestName} ${fmt(top)}`;
  }

  // ───────────── 事件 ─────────────
  root.querySelectorAll(`#${P}tabs button`).forEach((b) => b.addEventListener("click", () => {
    S.tab = b.dataset.tab;
    root.querySelectorAll(`#${P}tabs button`).forEach((x) => x.classList.toggle("on", x === b));
    ["deg", "lad", "bun"].forEach((k) => { $("t-" + k).style.display = S.tab === k ? "" : "none"; });
  }));
  [["a", "a"], ["b", "b"], ["c", "c"]].forEach(([id, key]) => $(id).addEventListener("input", (e) => { S[key] = +e.target.value; paintDeg(); }));
  root.querySelectorAll(`#${P}t-deg input[data-s]`).forEach((inp) => inp.addEventListener("change", () => {
    const v = parseFloat(inp.value);
    if (!isFinite(v) || v <= 0) { inp.value = S.seg[+inp.dataset.s][inp.dataset.k]; return; }
    S.seg[+inp.dataset.s][inp.dataset.k] = v; paintDeg();
  }));
  $("dmg").addEventListener("click", () => { S.damaged = !S.damaged; S.offered[0] = S.damaged; S.prices = null; paintOffer(); paintLadder(); });
  $("dmg-in").addEventListener("input", (e) => { S.damage = +e.target.value / 100; $("dmg-v").textContent = Math.round(S.damage * 100) + "%"; S.prices = null; paintLadder(); });
  $("solve").addEventListener("click", () => { S.prices = null; paintLadder(); });
  root.querySelectorAll(`#${P}bun-in input`).forEach((inp) => inp.addEventListener("change", () => {
    const v = parseFloat(inp.value);
    if (!isFinite(v) || v < 0) { paintBundle(); return; }
    if (inp.dataset.cost != null) S.cost[+inp.dataset.cost] = v; else S.cust[+inp.dataset.i][+inp.dataset.g] = v;
    paintBundle();
  }));

  paintDeg();
  paintWTP();
  paintOffer();
  paintLadder();
  paintBundle();
}
