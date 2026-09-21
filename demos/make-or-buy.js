// 交互演示：做还是买（make-or-buy）计算器——用六个滑块描述一笔交易（资产专用性、质量可度量性、频率、
// 不确定性、战略重要性、规模），按一套显式、可编辑的成本模型算出市场 / 混合长约 / 自建三种治理模式的年成本，
// 给出推荐，并画出“成本 vs 专用性”的三条曲线（交点 = 威廉姆森的图）。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // 交易参数
  const P0 = { s: 0.5, m: 0.9, f: 12, u: 0.6, imp: 0.5, V: 20 };
  let p = { ...P0 };
  // 可编辑的模型系数
  const C0 = { vend: 0.30, vendScale: 0.20, search: 1.5, hold: 0.8, qual: 0.6, leak: 0.12, hyFix: 20, hyPer: 0.4, hyHold: 0.35, hyReneg: 0.15, hyQual: 0.5, inFix: 10, inDil: 0.06, inDilScale: 0.10, inHold: 0.10, inQual: 0.10 };
  let c = { ...C0 };
  let stdIface = false;

  const presets = {
    sales:   { name: T("自建销售 vs 渠道商", "In-house sales vs channel"),   p: { s: 0.55, m: 0.5, f: 50, u: 0.5, imp: 0.8, V: 30 } },
    ml:      { name: T("大模型：API vs 自研", "ML via API vs in-house"),     p: { s: 0.3, m: 0.8, f: 4, u: 0.5, imp: 0.4, V: 10 } },
    cloud:   { name: T("商品化云主机", "Commodity cloud hosting"),          p: { s: 0.1, m: 0.9, f: 12, u: 0.2, imp: 0.2, V: 20 } },
    coreip:  { name: T("核心知识产权", "Core IP"),                          p: { s: 0.95, m: 0.3, f: 20, u: 0.7, imp: 1.0, V: 25 } },
    foxconn: { name: T("富士康式代工", "Foxconn assembly"),                 p: { s: 0.35, m: 0.85, f: 40, u: 0.4, imp: 0.4, V: 100 } },
  };
  let cur = null;

  const SL = [
    { k: "s",   lab: T("资产专用性", "Asset specificity"),          min: 0, max: 1, step: 0.01 },
    { k: "m",   lab: T("质量可度量性", "Quality measurability"),    min: 0, max: 1, step: 0.01 },
    { k: "f",   lab: T("频率（次/年）", "Frequency (per year)"),    min: 1, max: 100, step: 1 },
    { k: "u",   lab: T("不确定性", "Uncertainty"),                  min: 0, max: 1, step: 0.01 },
    { k: "imp", lab: T("战略重要性", "Strategic importance"),       min: 0, max: 1, step: 0.01 },
    { k: "V",   lab: T("规模（年成本量级 = 10×规模）", "Scale (annual cost magnitude = 10×scale)"), min: 1, max: 100, step: 1 },
  ];
  const COEF = [
    { k: "vend", lab: T("供应商价格折扣（规模为 0 时）", "Vendor discount (at zero scale)") },
    { k: "search", lab: T("每次交易的搜寻/谈判成本", "Search/negotiation cost per transaction") },
    { k: "hold", lab: T("套牢权重", "Hold-up weight") },
    { k: "qual", lab: T("质量风险权重", "Quality-risk weight") },
    { k: "hyFix", lab: T("长约固定设立成本", "Hybrid contract fixed cost") },
    { k: "hyHold", lab: T("长约保留的套牢比例", "Hold-up left under hybrid") },
    { k: "hyReneg", lab: T("重新谈判权重", "Renegotiation weight") },
    { k: "inFix", lab: T("自建管理固定成本", "In-house fixed overhead") },
    { k: "inDil", lab: T("激励稀释（基础）", "Incentive dilution (base)") },
    { k: "inDilScale", lab: T("激励稀释（随规模）", "Incentive dilution (per scale)") },
  ];

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🏭 做还是买：一笔交易的三种治理成本", "🏭 Make or buy: three governance costs for one transaction")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("预设场景", "Preset scenarios")}</label>
        <div class="demo-btns" id="mob-presets">
          ${Object.entries(presets).map(([k, v]) => `<button class="demo-btn" data-preset="${k}">${v.name}</button>`).join("")}
          <button class="demo-btn" id="mob-iface">${T("标准化接口（专用性 ×0.4，可度量性 +0.15）", "Standardize the interface (specificity ×0.4, measurability +0.15)")}</button>
          <button class="demo-btn" id="mob-reset">${T("重置", "Reset")}</button>
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("这笔交易长什么样", "Describe the transaction")}</label>
          ${SL.map((x) => `<div class="demo-row"><label class="demo-label">${x.lab}${T("：", ": ")}<b id="mob-v-${x.k}"></b></label><input class="demo-slider" type="range" id="mob-${x.k}" min="${x.min}" max="${x.max}" step="${x.step}" /></div>`).join("")}
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("三种治理模式的年成本（越短越好）", "Annual cost under three governance modes (shorter is better)")}</label>
          <div id="mob-bars"></div>
          <div class="stat-row">
            <div class="stat"><div class="k">${T("市场", "Market")}</div><div class="v" id="mob-st-mk">–</div></div>
            <div class="stat"><div class="k">${T("混合（长约）", "Hybrid")}</div><div class="v" id="mob-st-hy">–</div></div>
            <div class="stat"><div class="k">${T("自建", "In-house")}</div><div class="v" id="mob-st-in">–</div></div>
            <div class="stat"><div class="k">${T("推荐", "Recommendation")}</div><div class="v acc" id="mob-st-rec">–</div></div>
            <div class="stat"><div class="k">${T("专用性阈值 k₁ / k₂", "Specificity thresholds k₁ / k₂")}</div><div class="v" id="mob-st-th">–</div></div>
          </div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("成本 vs 资产专用性（其他参数固定在当前值；竖线 = 当前专用性）", "Cost vs asset specificity (other parameters held at current values; vertical line = current specificity)")}</label>
        <div id="mob-chart"></div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("成本明细（模型是显式的，每一项都能对上）", "Cost breakdown (the model is explicit — every line adds up)")}</label>
          <div class="demo-log" id="mob-log"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("模型系数（可以改，改完自动重算）", "Model coefficients (editable; recomputes automatically)")}</label>
          <div id="mob-coef"></div>
        </div>
      </div>
      <p class="demo-tip">${T(
        "把<strong>资产专用性</strong>从 0 拖到 1，看最便宜的模式从市场走到混合再走到自建——三条线的两个交点就是威廉姆森的整张图。然后把<strong>质量可度量性</strong>拉低：即使专用性很低，公司也会扩张，因为验收不了的东西只能靠观察和权威。再试“标准化接口”按钮：边界立刻外移——这就是渠道、API 与贝索斯备忘录的经济学。",
        "Drag <strong>asset specificity</strong> from 0 to 1 and watch the cheapest mode march from market to hybrid to in-house — the two crossing points of the three lines are Williamson's whole picture. Then lower <strong>quality measurability</strong>: even at low specificity the firm expands, because what you can't inspect at acceptance has to be governed by observation and authority. Finally press “standardize the interface”: the boundary jumps outward — that is the economics of channels, APIs and the Bezos memo."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);

  // 核心成本模型：返回三种模式的明细与总额
  function costs(q) {
    const base = 10 * q.V;
    const holdFactor = c.hold * q.s * (0.3 + 0.7 * q.u);           // 期望套牢损失占比
    const qualFactor = c.qual * (1 - q.m) * (0.5 + 0.5 * q.imp);    // 质量风险占比
    const vendPrice = base * (1 - c.vend + c.vendScale * q.V / 100); // 供应商规模优势随你的规模缩小
    const mk = {
      price: vendPrice,
      search: c.search * q.f,
      hold: base * holdFactor,
      qual: base * qualFactor,
      leak: base * c.leak * q.imp,
    };
    const hy = {
      price: vendPrice + 0.05 * base,
      fix: c.hyFix + c.hyPer * q.f,
      hold: base * holdFactor * c.hyHold,
      reneg: base * c.hyReneg * q.u * q.s,
      qual: base * qualFactor * c.hyQual,
      leak: base * c.leak * 0.5 * q.imp,
    };
    const ih = {
      fix: c.inFix,
      wage: base,
      dil: base * (c.inDil + c.inDilScale * q.V / 100),
      hold: base * holdFactor * c.inHold,
      qual: base * qualFactor * c.inQual,
    };
    const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
    return { mk, hy, ih, tot: { mk: sum(mk), hy: sum(hy), ih: sum(ih) } };
  }
  const best = (tot) => (tot.mk <= tot.hy && tot.mk <= tot.ih) ? "mk" : (tot.hy <= tot.ih ? "hy" : "ih");
  const NAME = { mk: T("市场", "Market"), hy: T("混合（长约）", "Hybrid (long-term contract)"), ih: T("自建", "In-house") };
  const COLOR = { mk: "var(--orange)", hy: "var(--blue)", ih: "var(--green)" };

  // 沿专用性扫描，找到最便宜模式切换的阈值
  function thresholds() {
    const out = [];
    let prev = null;
    for (let i = 0; i <= 200; i++) {
      const s = i / 200;
      const b = best(costs({ ...p, s }).tot);
      if (prev !== null && b !== prev) out.push({ s, from: prev, to: b });
      prev = b;
    }
    return out;
  }

  function paintSliders() {
    for (const x of SL) {
      $("mob-" + x.k).value = p[x.k];
      $("mob-v-" + x.k).textContent = x.k === "f" || x.k === "V" ? String(p[x.k]) : p[x.k].toFixed(2);
    }
  }

  function paintCoef() {
    $("mob-coef").innerHTML = `<table class="pm">${COEF.map((x) => `<tr><th style="text-align:left;font-weight:500">${x.lab}</th><td><input class="pm-in" data-coef="${x.k}" value="${c[x.k]}" aria-label="${x.lab}" /></td></tr>`).join("")}</table>`;
    root.querySelectorAll("[data-coef]").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value);
      if (!isFinite(v) || v < 0) { inp.value = c[inp.dataset.coef]; return; }
      c[inp.dataset.coef] = v;
      paint();
    }));
  }

  function paint() {
    paintSliders();
    const r = costs(p);
    const b = best(r.tot);
    const mx = Math.max(r.tot.mk, r.tot.hy, r.tot.ih);
    $("mob-bars").innerHTML = ["mk", "hy", "ih"].map((k) => `<div class="bar2"><div class="lab">${NAME[k]}</div><div class="track"><div class="fill" style="width:${(100 * r.tot[k] / mx).toFixed(1)}%;background:${COLOR[k]};opacity:${k === b ? 1 : 0.45}"></div></div><div class="val">${f1(r.tot[k])}</div></div>`).join("");
    $("mob-st-mk").textContent = f1(r.tot.mk);
    $("mob-st-hy").textContent = f1(r.tot.hy);
    $("mob-st-in").textContent = f1(r.tot.ih);
    $("mob-st-rec").textContent = NAME[b];
    const th = thresholds();
    $("mob-st-th").textContent = th.length ? th.map((t) => t.s.toFixed(2)).join(" / ") : T("无切换", "no switch");

    // 折线图：成本 vs 专用性
    const fn = (k) => (s) => costs({ ...p, s }).tot[k];
    const res = lineChart({ fns: [{ f: fn("mk"), cls: "line" }, { f: fn("hy"), cls: "line2" }, { f: fn("ih"), cls: "line4" }], lo: 0, hi: 1, xlabel: T("资产专用性 k", "asset specificity k"), markerX: p.s, markerLabel: T("当前", "now"), uid: "mob" });
    $("mob-chart").innerHTML = chartBlock(res, [[COLOR.mk, NAME.mk], [COLOR.hy, NAME.hy], [COLOR.ih, NAME.ih]]);

    // 明细日志
    const L = [];
    const line = (lab, v) => `${lab} ${f1(v)}`;
    L.push(`<div>${T("年成本量级 base = 10 × 规模 =", "Annual cost magnitude base = 10 × scale =")} <b>${f1(10 * p.V)}</b>${T("；套牢系数 = 权重 × 专用性 × (0.3 + 0.7 × 不确定性) =", "; hold-up factor = weight × specificity × (0.3 + 0.7 × uncertainty) =")} <b>${(c.hold * p.s * (0.3 + 0.7 * p.u)).toFixed(3)}</b>${T("；质量风险系数 = 权重 × (1 − 可度量性) × (0.5 + 0.5 × 重要性) =", "; quality-risk factor = weight × (1 − measurability) × (0.5 + 0.5 × importance) =")} <b>${(c.qual * (1 - p.m) * (0.5 + 0.5 * p.imp)).toFixed(3)}</b></div>`);
    L.push(`<div class="${b === "mk" ? "ok" : ""}"><b>${NAME.mk}</b> = ${line(T("供应商价格", "vendor price"), r.mk.price)} + ${line(T("搜寻/谈判", "search/negotiation"), r.mk.search)} + ${line(T("期望套牢损失", "expected hold-up"), r.mk.hold)} + ${line(T("质量风险", "quality risk"), r.mk.qual)} + ${line(T("能力流失", "capability leakage"), r.mk.leak)} = <b>${f1(r.tot.mk)}</b></div>`);
    L.push(`<div class="${b === "hy" ? "ok" : ""}"><b>${NAME.hy}</b> = ${line(T("合同价", "contract price"), r.hy.price)} + ${line(T("设立与维护", "set-up & maintenance"), r.hy.fix)} + ${line(T("残余套牢", "residual hold-up"), r.hy.hold)} + ${line(T("重新谈判风险", "renegotiation risk"), r.hy.reneg)} + ${line(T("质量风险", "quality risk"), r.hy.qual)} + ${line(T("能力流失", "capability leakage"), r.hy.leak)} = <b>${f1(r.tot.hy)}</b></div>`);
    L.push(`<div class="${b === "ih" ? "ok" : ""}"><b>${NAME.ih}</b> = ${line(T("管理固定成本", "fixed overhead"), r.ih.fix)} + ${line(T("工资总额", "wage bill"), r.ih.wage)} + ${line(T("激励稀释", "incentive dilution"), r.ih.dil)} + ${line(T("残余套牢", "residual hold-up"), r.ih.hold)} + ${line(T("质量风险", "quality risk"), r.ih.qual)} = <b>${f1(r.tot.ih)}</b></div>`);
    const sorted = ["mk", "hy", "ih"].sort((a, z) => r.tot[a] - r.tot[z]);
    const margin = r.tot[sorted[1]] - r.tot[sorted[0]];
    L.push(`<div class="${margin < 0.03 * r.tot[sorted[0]] ? "warn" : "ok"}">${T("推荐", "Recommendation")}${T("：", ": ")}<b>${NAME[b]}</b>${T("，比次优的", ", ahead of ")}${NAME[sorted[1]]}${T(" 便宜 ", " by ")}${f1(margin)}${margin < 0.03 * r.tot[sorted[0]] ? T("——差距不到 3%，这是一个“边界上”的决定，任何一个系数的误差都会翻转它。", " — under 3%, a decision right on the boundary; an error in any coefficient flips it.") : T("。", ".")}</div>`);
    if (th.length) {
      L.push(`<div>${T("沿专用性扫描（其他参数不变）", "Sweeping specificity (other parameters fixed)")}${T("：", ": ")}${th.map((t) => `k = <b>${t.s.toFixed(2)}</b> ${NAME[t.from]} → ${NAME[t.to]}`).join(T("；", "; "))}${T("。这些交点就是威廉姆森图里的 k₁、k₂。", ". These crossings are k₁ and k₂ in Williamson's picture.")}</div>`);
    } else {
      L.push(`<div class="warn">${T("沿专用性扫描：最便宜的模式始终是", "Sweeping specificity: the cheapest mode is always")} <b>${NAME[best(costs({ ...p, s: 0 }).tot)]}</b>${T("——专用性在这个场景里不是决定性的维度（看看可度量性、频率或规模）。", " — specificity is not the decisive dimension here (look at measurability, frequency or scale).")}</div>`);
    }
    if (p.m < 0.5 && p.s < 0.3 && b !== "mk") L.push(`<div class="warn">${T("注意：专用性很低，但公司仍在扩张——因为质量验收不了，市场按结果付费的优势没了，只能靠观察与权威（霍姆斯特姆–罗伯茨 1998）。", "Note: specificity is low, yet the firm still expands — because quality can't be inspected at acceptance, pay-for-results loses its edge, and observation plus authority take over (Holmström–Roberts 1998).")}</div>`);
    if (stdIface) L.push(`<div class="ok">${T("“标准化接口”已生效：专用性 ×0.4、可度量性 +0.15——鲍德温–克拉克说的“接口处专用性归零，市场替代层级”。", "“Standardize the interface” is on: specificity ×0.4, measurability +0.15 — Baldwin–Clark's “specificity at the interface goes to zero and markets replace hierarchy.”")}</div>`);
    $("mob-log").innerHTML = L.join("");
    root.querySelectorAll("[data-preset]").forEach((btn) => btn.classList.toggle("active", btn.dataset.preset === cur));
    $("mob-iface").classList.toggle("active", stdIface);
  }

  // 事件
  for (const x of SL) $("mob-" + x.k).addEventListener("input", (e) => { p[x.k] = +e.target.value; cur = null; stdIface = false; paint(); });
  root.querySelectorAll("[data-preset]").forEach((btn) => btn.addEventListener("click", () => { cur = btn.dataset.preset; stdIface = false; p = { ...presets[cur].p }; paint(); }));
  $("mob-iface").addEventListener("click", () => {
    if (stdIface) return;
    stdIface = true;
    p = { ...p, s: Math.round(p.s * 0.4 * 100) / 100, m: Math.min(1, Math.round((p.m + 0.15) * 100) / 100) };
    paint();
  });
  $("mob-reset").addEventListener("click", () => { p = { ...P0 }; c = { ...C0 }; cur = null; stdIface = false; paintCoef(); paint(); });

  paintCoef();
  paint();
}
