// 交互演示：进入威慑实验室（迪克西特 1980 模型）——在位者先沉没产能 K，进入者看 K 决定进不进，进入后古诺竞争。
// 在位者在 K 以内边际成本 w、超过 K 为 r + w（折角最优反应）。算出三个区域（封锁 / 威慑 / 容纳）、威慑产能 K_d、
// 容纳最优 K_a、威慑代价，并画“在位者利润 vs K”“进入者利润 vs K”。另有“产能可退回”开关与柔道战略面板。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  const S = { a: 100, r: 24, w: 4, F: 289, K: 38, sunk: true, k2: 5, d: 6, Fj: 100 };
  const fmt = (x, n = 1) => (Math.abs(x - Math.round(x)) < 1e-4 ? String(Math.round(x)) : x.toFixed(n));
  const money = (x) => (x < 0 ? "−" : "") + fmt(Math.abs(x), 1);

  // ---------- 模型 ----------
  function model() {
    const { a, r, w, F, sunk } = S;
    const c = r + w;
    const mcLow = sunk ? w : c;                    // K 以内的边际成本
    const Kl = Math.max(0, (a - c) / 3);           // 无承诺古诺（贵成本）
    const Kh = Math.max(Kl, (a - 2 * mcLow + c) / 3); // 便宜成本下的古诺产量 = 可信承诺上界
    const Km = Math.max(0, (a - c) / 2);           // 独占产量（贵成本）
    const KmLow = Math.max(Km, (a - mcLow) / 2);   // 便宜成本下的独占产量
    const idle = (K, q1) => (sunk ? r * Math.max(0, K - q1) : 0);
    const post = (K) => {                           // 进入后的古诺均衡
      const q1 = Math.min(Math.max(K, Kl), Kh);
      const q2 = Math.max(0, (a - c - q1) / 2);
      const P = a - q1 - q2;
      return { q1, q2, P, pi1: (P - c) * q1 - idle(K, q1), pi2: (P - c) * q2 - F };
    };
    const mono = (K) => {                           // 无进入时的独占
      const q1 = Math.min(Math.max(K, Km), KmLow);
      const P = a - q1;
      return { q1, P, pi1: (P - c) * q1 - idle(K, q1) };
    };
    const entry = (K) => post(K).pi2 > 0;
    const profit = (K) => (entry(K) ? post(K).pi1 : mono(K).pi1);
    const piMono = mono(Km).pi1;
    // 求解
    const Ka = Math.min(Math.max(Km, Kl), Kh);      // 容纳时最优产能（斯塔克伯格领导者，受可信区间约束）
    const accPi = post(Ka).pi1;
    let regime, Kstar, Kd = null, detPi = null;
    if (!entry(Km)) { regime = "block"; Kstar = Km; }
    else if (!entry(Kh)) {
      Kd = Math.min(Kh, a - c - 2 * Math.sqrt(Math.max(F, 0)) + 1e-6);
      detPi = mono(Kd).pi1;
      if (detPi >= accPi) { regime = "deter"; Kstar = Kd; } else { regime = "accom"; Kstar = Ka; }
    } else { regime = "accom"; Kstar = Ka; }
    return { c, mcLow, Kl, Kh, Km, KmLow, post, mono, entry, profit, piMono, Ka, accPi, Kd, detPi, regime, Kstar };
  }

  // ---------- 骨架 ----------
  const slider = (id, label, min, max, step, val) => `
    <div>
      <label class="demo-label">${label} = <b id="eg-${id}-v">${fmt(val)}</b></label>
      <input class="demo-slider" type="range" id="eg-${id}" min="${min}" max="${max}" step="${step}" value="${val}" />
    </div>`;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🏭 进入威慑实验室：沉没产能 K 能把进入者挡在门外吗？", "🏭 The entry-deterrence lab: can sunk capacity K keep the entrant out?")}</div>
      <div class="demo-block">
        <div class="demo-row" style="justify-content:space-between;flex-wrap:wrap;gap:10px;align-items:center">
          <label class="demo-label" style="margin:0">${T("产能成本是否沉没", "Is the capacity cost sunk?")}</label>
          <div class="demo-seg" id="eg-sunk">
            <button class="on" data-v="1">${T("沉没（建了收不回）", "Sunk (cannot be undone)")}</button>
            <button data-v="0">${T("可退回（承诺不沉没）", "Reversible (commitment not sunk)")}</button>
          </div>
        </div>
        <div class="demo-grid" style="margin-top:10px">
          ${slider("a", T("需求截距 a（P = a − Q）", "Demand intercept a (P = a − Q)"), 60, 140, 1, S.a)}
          ${slider("F", T("进入者的固定进入成本 F", "Entrant's fixed entry cost F"), 0, 700, 1, S.F)}
          ${slider("r", T("每单位产能成本 r（沉没部分）", "Capacity cost per unit r (the sunk part)"), 0, 40, 1, S.r)}
          ${slider("w", T("每单位开工成本 w（可变部分）", "Operating cost per unit w (the variable part)"), 0, 20, 1, S.w)}
          ${slider("K", T("在位者的产能 K", "Incumbent's capacity K"), 0, 80, 0.5, S.K)}
          <div>
            <label class="demo-label">${T("一键求解（把 K 设到…）", "Solve (set K to …)")}</label>
            <div class="demo-btns">
              <button class="demo-btn" id="eg-btn-d">${T("威慑产能 K_d", "Deterring K_d")}</button>
              <button class="demo-btn" id="eg-btn-a">${T("容纳最优 K_a", "Accommodating K_a")}</button>
              <button class="demo-btn" id="eg-btn-m">${T("独占产能 K_m（封锁检验）", "Monopoly K_m (blockade check)")}</button>
            </div>
          </div>
        </div>
      </div>
      <div class="stat-row" id="eg-stats"></div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("在位者利润 vs 产能 K（阶跃处 = 进入者被挡住）", "Incumbent's profit vs capacity K (the jump = the entrant is kept out)")}</label>
          <div id="eg-chart1"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("进入者净利 vs 产能 K（穿过零线 = 威慑产能）", "Entrant's net profit vs capacity K (crossing zero = deterring capacity)")}</label>
          <div id="eg-chart2"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("算术日志（当前 K）", "The arithmetic (at the current K)")}</label>
        <div class="demo-log" id="eg-log"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("柔道面板（格尔曼–萨洛普 1983）：进入者故意做小，在位者还值得打吗？", "Judo panel (Gelman–Salop 1983): the entrant stays small — is it still worth fighting?")}</label>
        <div class="demo-grid-3">
          ${slider("k2", T("进入者的产能上限 k", "Entrant's capacity cap k"), 1, 30, 1, S.k2)}
          ${slider("d", T("进入者比在位者便宜 d", "Entrant undercuts by d"), 1, 20, 1, S.d)}
          ${slider("Fj", T("柔道进入者的固定成本", "Judo entrant's fixed cost"), 0, 300, 5, S.Fj)}
        </div>
        <div class="cmp" id="eg-judo" style="margin-top:10px"></div>
        <div class="demo-meta" id="eg-judo-meta"></div>
      </div>
      <p class="demo-tip">${T(
        "先把 F 从 200 拖到 400：看区域从<strong>容纳 → 威慑 → 封锁</strong>——K_d = a − c − 2√F 一路下降，直到落进独占产能以内。点“威慑产能 K_d”，看在位者只付几块钱的代价就把进入者的净利压到零。然后切到“可退回”：承诺区间坍缩成一个点，在位者的威胁瞬间蒸发，进入者重新进来——承诺活在你无法撤销的东西里。最后到柔道面板，把 k 调小，看在位者的最优反应从“打”翻到“容纳”。",
        "Drag F from 200 to 400 and watch the regime move <strong>accommodate → deter → blockade</strong>: K_d = a − c − 2√F falls until it sits inside the monopoly capacity. Click “Deterring K_d” to see the incumbent pay only a few units of profit to push the entrant's net profit to zero. Then switch to “Reversible”: the commitment range collapses to a point, the threat evaporates and the entrant walks in — commitment lives in what you can't undo. Finally, in the judo panel, shrink k and watch the incumbent's best response flip from fight to accommodate."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#eg-" + id);

  // ---------- 渲染 ----------
  const regimeName = (r) => r === "block" ? T("封锁：独占产能本来就够", "Blockaded: monopoly capacity already suffices")
    : r === "deter" ? T("威慑：多建一点产能挡住进入", "Deterred: over-build a little to keep entry out")
    : T("容纳：挡不住，做斯塔克伯格领导者", "Accommodated: cannot be stopped, lead à la Stackelberg");

  function paintStats(m) {
    const cur = m.post(S.K), enters = m.entry(S.K);
    const curPi = m.profit(S.K);
    const detCost = m.regime === "deter" ? m.piMono - m.detPi : m.regime === "block" ? 0 : null;
    const cls = m.regime === "block" ? "pos" : m.regime === "deter" ? "acc" : "neg";
    $("stats").innerHTML = `
      <div class="stat"><div class="k">${T("在位者的最优区域", "Incumbent's optimal regime")}</div><div class="v ${cls}" style="font-size:14px">${regimeName(m.regime)}</div></div>
      <div class="stat"><div class="k">${T("最优产能 K*", "Optimal capacity K*")}</div><div class="v acc">${fmt(m.Kstar)}</div></div>
      <div class="stat"><div class="k">${T("在位者利润（当前 K）", "Incumbent's profit (current K)")}</div><div class="v ${curPi >= m.accPi ? "pos" : "neg"}">${money(curPi)}</div></div>
      <div class="stat"><div class="k">${T("进入者净利（当前 K）", "Entrant's net profit (current K)")}</div><div class="v ${enters ? "neg" : "pos"}">${money(cur.pi2)} ${enters ? T("→ 进入", "→ enters") : T("→ 不进", "→ stays out")}</div></div>
      <div class="stat"><div class="k">${T("威慑代价（独占利润 − 威慑利润）", "Cost of deterrence (monopoly − deterring profit)")}</div><div class="v">${detCost == null ? T("不可行", "infeasible") : money(detCost)}</div></div>`;
  }

  // lineChart 只支持一条标记线；这里按同一几何再加两条（K_a 与 K_d）
  function extraMarkers(res, lo, hi, marks) {
    const plotL = 50, plotR = 546, plotT = 16, plotB = 248;
    const xMap = (x) => plotL + (x - lo) / (hi - lo) * (plotR - plotL);
    let add = "";
    for (const [x, label, color] of marks) {
      if (x == null || x < lo || x > hi) continue;
      const px = xMap(x).toFixed(1);
      add += `<line x1="${px}" y1="${plotT}" x2="${px}" y2="${plotB}" stroke="${color}" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text class="lbl-axis" x="${px}" y="${plotB + 26}" text-anchor="middle" style="fill:${color}">${label}</text>`;
    }
    res.svg = res.svg.replace("</svg>", add + "</svg>");
    return res;
  }

  function paintCharts(m) {
    const lo = 0, hi = Math.max(20, Math.ceil((m.Km + 24) / 10) * 10);
    const marks = [[m.Ka, "K_a", "var(--blue)"], [m.Kd, "K_d", "var(--red)"]];
    const r1 = extraMarkers(lineChart({ fns: [{ f: (K) => m.profit(K), cls: "line" }, { f: (K) => m.post(K).pi1, cls: "line2" }], lo, hi, xlabel: "K", markerX: S.K, markerLabel: "K", forceZero: true, uid: "eg1" }), lo, hi, marks);
    $("chart1").innerHTML = chartBlock(r1, [["var(--orange)", T("在位者利润（进入者按 K 决定进不进）", "Incumbent's profit (entrant decides given K)")], ["var(--blue)", T("若进入者一定进来", "If the entrant enters regardless")]]);
    const r2 = extraMarkers(lineChart({ fns: [{ f: (K) => m.post(K).pi2, cls: "line3" }], lo, hi, xlabel: "K", markerX: S.K, markerLabel: "K", forceZero: true, uid: "eg2" }), lo, hi, marks);
    $("chart2").innerHTML = chartBlock(r2, [["var(--red)", T("进入者净利 π₂ = ((a − c − q₁)/2)² − F", "Entrant's net profit π₂ = ((a − c − q₁)/2)² − F")]]);
  }

  function paintLog(m) {
    const { a, r, w, F, K, sunk } = S;
    const cur = m.post(K), mo = m.mono(K), enters = m.entry(K);
    const L = [];
    L.push(`<div>${T("单位总成本", "Total unit cost")} c = r + w = ${fmt(m.c)}${T("；在位者在 K 以内的边际成本", "; incumbent's marginal cost inside K")} = ${fmt(m.mcLow)}${sunk ? "" : T("（可退回 → 用产能也要付机会成本，等于没有承诺）", " (reversible → using capacity has an opportunity cost, so there is no commitment)")}</div>`);
    L.push(`<div>${T("可信承诺区间", "Credible commitment range")} [K_l, K_h] = [(a − c)/3, (a − 2·${fmt(m.mcLow)} + c)/3] = [<b>${fmt(m.Kl)}</b>, <b>${fmt(m.Kh)}</b>]${T("，宽度", ", width")} ${fmt(m.Kh - m.Kl)}${T("；独占产量", "; monopoly output")} K_m = (a − c)/2 = <b>${fmt(m.Km)}</b></div>`);
    L.push(`<div>${T("当前 K =", "Current K =")} ${fmt(K)} → ${T("进入后均衡", "post-entry equilibrium")} q₁ = ${fmt(cur.q1)}${cur.q1 !== K ? (cur.q1 > K ? T("（事后扩建到 K_l）", " (expands to K_l ex post)") : (sunk ? T("（用不满：便宜成本下也只想产 K_h）", " (under-used: even at the cheap cost it only wants K_h)") : T("（多余产能退掉，只产 K_h）", " (surplus capacity returned; produces only K_h)"))) : T("（产能刚好用满）", " (plant runs exactly full)")}, q₂ = (a − c − q₁)/2 = ${fmt(cur.q2)}, P = ${fmt(cur.P)}</div>`);
    L.push(`<div class="${enters ? "bad" : "ok"}">${T("进入者净利", "Entrant's net profit")} π₂ = (P − c)·q₂ − F = (${fmt(cur.P)} − ${fmt(m.c)}) × ${fmt(cur.q2)} − ${fmt(F)} = <b>${money(cur.pi2)}</b> → ${enters ? T("进入；在位者利润", "enters; incumbent's profit") + " (P − c)·q₁" + (sunk && K > cur.q1 ? T(" − 闲置产能 ", " − idle capacity ") + fmt(r) + "×" + fmt(K - cur.q1) : "") + " = <b>" + money(cur.pi1) + "</b>" : T("不进；在位者独占产 ", "stays out; the incumbent produces ") + fmt(mo.q1) + T("，价格 ", " alone at price ") + fmt(mo.P) + T("，利润 ", ", profit ") + "<b>" + money(mo.pi1) + "</b>"}</div>`);
    L.push(`<div>${T("封锁检验：在 K_m 时进入者净利 =", "Blockade check: entrant's net profit at K_m =")} ${money(m.post(m.Km).pi2)} → ${m.regime === "block" ? T("≤ 0，独占产能本来就挡住了进入者，不必多建", "≤ 0: monopoly capacity already blocks entry; no over-building needed") : T("> 0，独占产能挡不住，要么多建要么容纳", "> 0: monopoly capacity does not block; over-build or accommodate")}</div>`);
    if (m.regime !== "block") {
      if (m.Kd != null) L.push(`<div>${T("威慑产能", "Deterring capacity")} K_d = a − c − 2√F = ${fmt(a - m.c)} − 2×${fmt(Math.sqrt(F), 2)} = <b>${fmt(m.Kd)}</b>${T("（≤ K_h，可信）；威慑时独占利润", " (≤ K_h, credible); profit when deterring")} = <b>${money(m.detPi)}</b>${T("，比无威胁独占少", ", below the unthreatened monopoly by")} ${money(m.piMono - m.detPi)}</div>`);
      else L.push(`<div class="warn">${T("威慑不可行：即使 K = K_h，进入者净利仍为", "Deterrence infeasible: even at K = K_h the entrant nets")} ${money(m.post(m.Kh).pi2)} > 0${T("；再多的产能事后也不会被用，威胁不可信", "; more capacity would not be used ex post, so it cannot threaten")}</div>`);
      L.push(`<div>${T("容纳最优", "Best accommodation")} K_a = clamp(K_m, K_l, K_h) = <b>${fmt(m.Ka)}</b>${T("，在位者利润", ", incumbent's profit")} = <b>${money(m.accPi)}</b>${m.Kd != null ? T("；威慑 − 容纳 = ", "; deter − accommodate = ") + "<b>" + money(m.detPi - m.accPi) + "</b>" : ""}</div>`);
    }
    L.push(`<div class="${m.regime === "accom" ? "warn" : "ok"}"><b>${regimeName(m.regime)}</b>${T("；最优产能 K* =", "; optimal capacity K* =")} ${fmt(m.Kstar)}</div>`);
    $("log").innerHTML = L.join("");
  }

  function paintJudo(m) {
    // 在位者独占：产量 K_m、价格 P_m、单位毛利 P_m − c。进入者卡产能 k、便宜 d。
    const Pm = S.a - m.Km, margin = Pm - m.c;
    const k = Math.min(S.k2, m.Km), d = Math.min(S.d, margin);
    const lossAcc = margin * k;             // 容纳：丢 k 个客户
    const lossFight = d * m.Km;             // 跟进降价：全部客户各少赚 d
    const accommodate = lossAcc < lossFight;
    const kStar = margin > 0 ? lossFight / margin : 0;
    const entrantPi = (Pm - d - m.c) * k - S.Fj;
    $("judo").innerHTML = `
      <div class="cmp-cell ${accommodate ? "hl" : ""}"><h5>${T("在位者容纳", "Incumbent accommodates")}</h5>${T("丢掉", "Loses")} ${fmt(k)} ${T("个客户 × 毛利", "customers × margin")} ${fmt(margin)} = <b>${fmt(lossAcc)}</b></div>
      <div class="cmp-cell ${accommodate ? "" : "cold"}"><h5>${T("在位者跟进降价", "Incumbent matches the cut")}</h5>${fmt(m.Km)} ${T("个客户各少赚", "customers × ")} ${fmt(d)} = <b>${fmt(lossFight)}</b></div>`;
    $("judo-meta").innerHTML = `${T("独占价", "Monopoly price")} P_m = ${fmt(Pm)}${T("，毛利", ", margin")} ${fmt(margin)}${T("；临界规模", "; critical size")} k* = ${fmt(lossFight)}/${fmt(margin)} = <b>${fmt(kStar, 2)}</b> → <span class="pill ${accommodate ? "ok" : "bad"}">${accommodate ? T("k &lt; k*：在位者宁愿容纳", "k &lt; k*: the incumbent prefers to accommodate") : T("k ≥ k*：在位者会打", "k ≥ k*: the incumbent fights")}</span>
      ${T("；柔道进入者净利", "; judo entrant's net profit")} = (${fmt(Pm - d)} − ${fmt(m.c)}) × ${fmt(k)} − ${fmt(S.Fj)} = <b>${money(accommodate ? entrantPi : -S.Fj)}</b>${accommodate ? (entrantPi > 0 ? T("（小而活）", " (small and alive)") : T("（被容纳却付不起固定成本——柔道需要轻资产）", " (tolerated but cannot cover its fixed cost — judo needs a light asset base)")) : T("（被打，只剩沉没的固定成本）", " (fought; only the sunk fixed cost remains)")}`;
  }

  function paint() {
    const m = model();
    ["a", "r", "w", "F", "K", "k2", "d", "Fj"].forEach((id) => { $(id + "-v").textContent = fmt(S[id]); });
    paintStats(m); paintCharts(m); paintLog(m); paintJudo(m);
  }

  // ---------- 事件 ----------
  ["a", "r", "w", "F", "K", "k2", "d", "Fj"].forEach((id) => {
    $(id).addEventListener("input", (e) => { S[id] = +e.target.value; paint(); });
  });
  root.querySelectorAll("#eg-sunk button").forEach((b) => b.addEventListener("click", () => {
    S.sunk = b.dataset.v === "1";
    root.querySelectorAll("#eg-sunk button").forEach((x) => x.classList.toggle("on", x === b));
    paint();
  }));
  const setK = (v) => { S.K = Math.round(v * 2) / 2; $("K").value = S.K; paint(); };
  $("btn-d").addEventListener("click", () => { const m = model(); if (m.Kd == null) { setK(m.Kh); return; } let k = Math.round(m.Kd * 2) / 2; if (m.entry(k)) k += 0.5; setK(k); });
  $("btn-a").addEventListener("click", () => setK(model().Ka));
  $("btn-m").addEventListener("click", () => setK(model().Km));
  paint();
}
