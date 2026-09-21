// 交互演示：两类型菜单设计器（甄别）。
// 标签 1「菜单」：卖家不知道顾客是高估值还是低估值，只能开一份 (质量, 价格) 菜单让顾客自选。
//   拖动 θ_H / θ_L / 高类型占比 λ / 成本参数 k，再手动拖菜单（q_L, q_H, p_L, p_H），或一键求最优菜单（二等最优，含排除低类型的情形），
//   或切到“完全信息”看一等最优为什么在信息不对称下站不住（高类型会去买低档）。表格显示每类顾客从每个套餐得到的效用与实际选择，
//   日志用红色标出 IR / IC 违反；折线图画“利润随 q_L 变化”，标出完全信息下的 q_L，看向下扭曲。
// 标签 2「保险」：罗斯柴尔德–斯蒂格利茨 1976。p_H / p_L / 高风险占比 / 风险厌恶 / 混同合同的保障比例；
//   算混同合同能否活过“撇奶油”，并给出分离菜单（高风险全额公平保费、低风险部分保障），以及分离菜单本身会不会被混同合同打败（无均衡）。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ───────── 状态 ─────────
  const S = {
    tab: "menu",
    thH: 20, thL: 12, lam: 0.5, k: 1,
    qL: 4, qH: 20, pL: 48, pH: 368,
    mode: "sb", // manual | sb (second-best) | fb (first-best)
    // 保险
    ipH: 0.3, ipL: 0.1, lamH: 0.3, gamma: 2, cov: 1.0,
  };
  const W0 = 20000, LOSS = 10000;

  const fmt = (x, d = 0) => {
    if (!isFinite(x)) return "–";
    const s = Math.abs(x) >= 1000 ? Math.round(x).toLocaleString("en-US") : (Number.isInteger(+x.toFixed(d)) ? String(Math.round(x)) : x.toFixed(d));
    return s;
  };
  const f1 = (x) => (Number.isInteger(x) ? String(x) : x.toFixed(1).replace(/\.0$/, ""));

  // ───────── 菜单模型 ─────────
  const cost = (q) => (S.k * q * q) / 2;
  function secondBest() {
    const d = S.thH - S.thL;
    const qH = S.thH / S.k;
    const virt = S.thL - (S.lam / (1 - S.lam)) * d; // 低类型的“虚拟价值”
    const qL = Math.max(0, virt / S.k);
    const pL = S.thL * qL;
    const pH = S.thH * qH - d * qL;
    return { qL, qH, pL, pH, excluded: qL <= 0 };
  }
  function firstBest() {
    const qL = S.thL / S.k, qH = S.thH / S.k;
    return { qL, qH, pL: S.thL * qL, pH: S.thH * qH };
  }
  function applyMenu(m) {
    S.qL = Math.round(m.qL * 10) / 10; S.qH = Math.round(m.qH * 10) / 10;
    S.pL = Math.round(m.pL * 10) / 10; S.pH = Math.round(m.pH * 10) / 10;
  }
  // 给定菜单，算每类的效用、选择、利润
  function evalMenu() {
    const basicOffered = !(S.qL === 0 && S.pL === 0);
    const pk = { none: { q: 0, p: 0 }, basic: { q: S.qL, p: S.pL }, prem: { q: S.qH, p: S.pH } };
    const u = (th, key) => th * pk[key].q - pk[key].p;
    const choose = (th, intended) => {
      const keys = basicOffered ? ["none", "basic", "prem"] : ["none", "prem"];
      let best = intended, bu = u(th, intended);
      for (const kk of keys) { const v = u(th, kk); if (v > bu + 1e-9) { best = kk; bu = v; } }
      return best;
    };
    const cL = choose(S.thL, basicOffered ? "basic" : "none"), cH = choose(S.thH, "prem");
    const margin = (key) => (key === "none" ? 0 : pk[key].p - cost(pk[key].q));
    const profit = (1 - S.lam) * margin(cL) + S.lam * margin(cH);
    return {
      basicOffered, pk, u, cL, cH, profit,
      irL: u(S.thL, "basic") >= -1e-9, irH: u(S.thH, "prem") >= -1e-9,
      icH: u(S.thH, "prem") >= u(S.thH, "basic") - 1e-9, icL: u(S.thL, "basic") >= u(S.thL, "prem") - 1e-9,
      rentH: u(S.thH, cH), rentL: u(S.thL, cL),
    };
  }
  const fbProfit = () => { const f = firstBest(); return S.lam * (f.pH - cost(f.qH)) + (1 - S.lam) * (f.pL - cost(f.qL)); };
  const sbProfit = () => { const s = secondBest(); return S.lam * (s.pH - cost(s.qH)) + (1 - S.lam) * (s.excluded ? 0 : s.pL - cost(s.qL)); };

  // ───────── 保险模型（CRRA）─────────
  const uC = (w) => (S.gamma === 1 ? Math.log(w) : (Math.pow(w, 1 - S.gamma) - 1) / (1 - S.gamma));
  const invU = (v) => (S.gamma === 1 ? Math.exp(v) : Math.pow(v * (1 - S.gamma) + 1, 1 / (1 - S.gamma)));
  const EU = (p, x, prem) => (W0 - prem > 1 && W0 - LOSS - prem + x > 1) ? (1 - p) * uC(W0 - prem) + p * uC(W0 - LOSS - prem + x) : -Infinity;
  const CE = (p, x, prem) => { const v = EU(p, x, prem); return isFinite(v) ? invU(v) : NaN; };

  function insurance() {
    const pH = S.ipH, pL = S.ipL, lamH = S.lamH;
    const pbar = lamH * pH + (1 - lamH) * pL;
    const xPool = S.cov * LOSS, premPool = pbar * xPool;
    const buyL = EU(pL, xPool, premPool) > EU(pL, 0, 0), buyH = EU(pH, xPool, premPool) > EU(pH, 0, 0);
    // 撇奶油：找一份低类型更爱、高类型不爱、对低类型有利可图的合同
    let skim = null;
    if (buyL && buyH) {
      const uLp = EU(pL, xPool, premPool), uHp = EU(pH, xPool, premPool);
      for (const m of [0.02, 0.05, 0.1, 0.2, 0.3]) {
        for (let x = xPool - 250; x >= 250; x -= 250) {
          const prem = pL * x * (1 + m);
          if (EU(pL, x, prem) > uLp && EU(pH, x, prem) < uHp) { const cand = { x, prem, profitL: prem - pL * x }; if (!skim || cand.profitL > skim.profitL) skim = cand; }
        }
      }
    }
    // 分离菜单：高风险全额公平；低风险部分保障 x*，使高风险恰好不想换
    const premHfull = pH * LOSS, uHfull = EU(pH, LOSS, premHfull);
    let lo = 0, hi = LOSS;
    for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (EU(pH, mid, pL * mid) < uHfull) lo = mid; else hi = mid; }
    const xL = lo, premL = pL * xL;
    const uLsep = EU(pL, xL, premL);
    // 分离菜单会不会被一份（微利的）混同合同打败？
    let breaker = null;
    for (let c = 0.1; c <= 1.0001; c += 0.05) {
      const x = c * LOSS, prem = pbar * x * 1.001;
      if (EU(pL, x, prem) > uLsep && EU(pH, x, prem) > uHfull) { breaker = { x, prem }; break; }
    }
    return { pbar, xPool, premPool, buyL, buyH, skim, xL, premL, premHfull, breaker };
  }

  // ───────── 骨架 ─────────
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧾 菜单设计器：让不知道的一方，靠菜单让对方自己说出真话", "🧾 The menu designer: the uninformed side writes a menu, and the types reveal themselves")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="md-tabs">
          <button class="on" data-tab="menu">${T("① 卖家的菜单（穆萨–罗森）", "① The seller's menu (Mussa–Rosen)")}</button>
          <button data-tab="ins">${T("② 保险（罗斯柴尔德–斯蒂格利茨）", "② Insurance (Rothschild–Stiglitz)")}</button>
        </div>
      </div>

      <div id="md-t1">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("市场（卖家看不见谁是谁）", "The market (the seller cannot see who is who)")}</label>
            <div class="demo-row"><span>${T("高类型每单位质量的估值 θ_H =", "High type's value per unit of quality θ_H =")} <b id="md-thH-v"></b></span></div>
            <input class="demo-slider" type="range" min="8" max="40" step="1" id="md-thH" />
            <div class="demo-row"><span>${T("低类型的估值 θ_L =", "Low type's value θ_L =")} <b id="md-thL-v"></b></span></div>
            <input class="demo-slider" type="range" min="2" max="39" step="1" id="md-thL" />
            <div class="demo-row"><span>${T("高类型占比 λ =", "Share of high types λ =")} <b id="md-lam-v"></b></span></div>
            <input class="demo-slider" type="range" min="0.05" max="0.95" step="0.05" id="md-lam" />
            <div class="demo-row"><span>${T("成本参数 k（成本 = k·q²/2）=", "Cost parameter k (cost = k·q²/2) =")} <b id="md-k-v"></b></span></div>
            <input class="demo-slider" type="range" min="0.5" max="2" step="0.25" id="md-k" />
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("卖家的菜单：两个套餐 (质量 q, 价格 p)", "The seller's menu: two packages (quality q, price p)")}</label>
            <div class="demo-seg" id="md-mode">
              <button data-mode="manual">${T("手动", "Manual")}</button>
              <button class="on" data-mode="sb">${T("求最优菜单（IR_L + IC_H）", "Solve optimal menu (IR_L + IC_H)")}</button>
              <button data-mode="fb">${T("完全信息（类型可见）", "First-best (types observable)")}</button>
            </div>
            <div class="demo-row"><span>${T("基础版质量 q_L =", "Basic quality q_L =")} <b id="md-qL-v"></b></span></div>
            <input class="demo-slider" type="range" min="0" max="40" step="0.5" id="md-qL" />
            <div class="demo-row"><span>${T("基础版价格 p_L =", "Basic price p_L =")} <b id="md-pL-v"></b></span></div>
            <input class="demo-slider" type="range" min="0" max="800" step="1" id="md-pL" />
            <div class="demo-row"><span>${T("高级版质量 q_H =", "Premium quality q_H =")} <b id="md-qH-v"></b></span></div>
            <input class="demo-slider" type="range" min="0" max="40" step="0.5" id="md-qH" />
            <div class="demo-row"><span>${T("高级版价格 p_H =", "Premium price p_H =")} <b id="md-pH-v"></b></span></div>
            <input class="demo-slider" type="range" min="0" max="1600" step="1" id="md-pH" />
          </div>
        </div>
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("每类顾客从每个套餐得到的效用 θ·q − p（高亮 = 他实际会选的）", "Each type's utility θ·q − p from each package (highlight = what they actually pick)")}</label>
            <div id="md-table"></div>
            <div class="stat-row">
              <div class="stat"><div class="k">${T("每位顾客的期望利润", "Expected profit per customer")}</div><div class="v acc" id="md-profit">–</div></div>
              <div class="stat"><div class="k">${T("完全信息下的利润（上限）", "First-best profit (the ceiling)")}</div><div class="v" id="md-fb">–</div></div>
              <div class="stat"><div class="k">${T("留给高类型的信息租金", "Information rent left to the high type")}</div><div class="v" id="md-rent">–</div></div>
              <div class="stat"><div class="k">${T("最优菜单的 q_L（完全信息 q_L）", "Optimal q_L (first-best q_L)")}</div><div class="v" id="md-qstar">–</div></div>
            </div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("约束检查", "Constraint check")}</label>
            <div class="demo-log" id="md-log"></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("利润随基础版质量 q_L 变化（价格取到约束刚好绑住：p_L = θ_L·q_L，p_H = θ_H·q_H − (θ_H − θ_L)·q_L；q_H 取当前值）", "Profit as a function of basic quality q_L (prices set where the constraints just bind: p_L = θ_L·q_L, p_H = θ_H·q_H − (θ_H − θ_L)·q_L; q_H at its current value)")}</label>
          <div id="md-chart"></div>
        </div>
      </div>

      <div id="md-t2" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("风险池（保险公司看不见谁是高风险）", "The risk pool (the insurer cannot see who is high-risk)")}</label>
            <div class="demo-row"><span>${T("高风险出事概率 p_H =", "High-risk loss probability p_H =")} <b id="md-ipH-v"></b></span></div>
            <input class="demo-slider" type="range" min="0.05" max="0.6" step="0.01" id="md-ipH" />
            <div class="demo-row"><span>${T("低风险出事概率 p_L =", "Low-risk loss probability p_L =")} <b id="md-ipL-v"></b></span></div>
            <input class="demo-slider" type="range" min="0.01" max="0.59" step="0.01" id="md-ipL" />
            <div class="demo-row"><span>${T("高风险占比 λ_H =", "Share of high-risk customers λ_H =")} <b id="md-ilam-v"></b></span></div>
            <input class="demo-slider" type="range" min="0.05" max="0.95" step="0.05" id="md-ilam" />
            <div class="demo-row"><span>${T("风险厌恶（CRRA γ）", "Risk aversion (CRRA γ)")}</span></div>
            <div class="demo-seg" id="md-gamma"><button data-g="1">γ = 1</button><button class="on" data-g="2">γ = 2</button><button data-g="3">γ = 3</button></div>
            <div class="demo-meta">${T("初始财富 20,000，损失 10,000。表中数字是“确定性等价”：这份合同在你眼里值多少稳稳的财富——越大越好。", "Initial wealth 20,000, loss 10,000. Table entries are certainty equivalents: how much sure wealth the contract is worth to you — bigger is better.")}</div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("一张给所有人的混同合同", "One pooled contract for everyone")}</label>
            <div class="demo-row"><span>${T("保障比例（赔付 / 损失）=", "Coverage (payout / loss) =")} <b id="md-cov-v"></b></span></div>
            <input class="demo-slider" type="range" min="0.1" max="1" step="0.05" id="md-cov" />
            <div class="demo-meta">${T("保费按池子的平均风险定：p̄ × 赔付额。", "Premium set at the pool's average risk: p̄ × payout.")}</div>
            <div id="md-itable1"></div>
          </div>
        </div>
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("罗斯柴尔德–斯蒂格利茨分离菜单（各按自己的真实风险付公平保费）", "The Rothschild–Stiglitz separating menu (each pays the fair premium for their true risk)")}</label>
            <div id="md-itable2"></div>
            <div class="stat-row">
              <div class="stat"><div class="k">${T("混同保费", "Pooled premium")}</div><div class="v" id="md-ipool">–</div></div>
              <div class="stat"><div class="k">${T("低风险在分离菜单里的保障", "Low-risk coverage in the separating menu")}</div><div class="v acc" id="md-ixL">–</div></div>
              <div class="stat"><div class="k">${T("低风险因此损失的确定性等价", "Low type's certainty-equivalent loss")}</div><div class="v neg" id="md-iloss">–</div></div>
              <div class="stat"><div class="k">${T("结论", "Verdict")}</div><div class="v" id="md-iverdict">–</div></div>
            </div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("推理过程", "Reasoning")}</label>
            <div class="demo-log" id="md-ilog"></div>
          </div>
        </div>
      </div>

      <p class="demo-tip">${T(
        "盯住 <strong>IC 那一行</strong>：先点“求最优菜单”，高类型对两个套餐恰好无差异（效用都是 32）——这就是激励相容约束绑住的样子。现在把基础版质量 q_L 往上拖一格，或把 p_L 往下拉一点，基础版一旦“太好”，高类型立刻换到便宜的那档，利润掉下来；这就是为什么专业版被故意做得残缺。再切到“完全信息”：卖家想榨干两类人的全部剩余，结果高类型跑去买低档——一等最优在看不见类型时根本站不住。你不得不留给高类型的那 32，就是“不知道他是谁”的价格。切到保险标签：拖低 λ_H，看混同合同先被撇奶油，然后分离菜单也被打败——市场连一个均衡都没有。",
        "Watch the <strong>IC line</strong>. Click “Solve optimal menu”: the high type is exactly indifferent between the two packages (utility 32 from each) — that is what a binding incentive-compatibility constraint looks like. Now nudge basic quality q_L up one notch, or p_L down a little: the moment the basic tier is “too good,” the high type drops down to the cheap package and profit falls. That is why the pro tier is deliberately crippled. Switch to “First-best”: the seller tries to extract every unit of surplus from both types, and the high type simply buys the low package — the first-best cannot stand when types are hidden. The 32 you are forced to leave the high type is the price of not knowing who they are. Then open the insurance tab and drag λ_H down: first the pooled contract is cream-skimmed, then even the separating menu is beaten — the market has no equilibrium at all."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);

  // ───────── 渲染：菜单标签 ─────────
  function syncMenuInputs() {
    $("md-thH").value = S.thH; $("md-thL").value = S.thL; $("md-lam").value = S.lam; $("md-k").value = S.k;
    $("md-qL").value = S.qL; $("md-qH").value = S.qH; $("md-pL").value = S.pL; $("md-pH").value = S.pH;
    $("md-thH-v").textContent = S.thH; $("md-thL-v").textContent = S.thL; $("md-lam-v").textContent = S.lam.toFixed(2); $("md-k-v").textContent = S.k;
    $("md-qL-v").textContent = f1(S.qL); $("md-qH-v").textContent = f1(S.qH); $("md-pL-v").textContent = f1(S.pL); $("md-pH-v").textContent = f1(S.pH);
    root.querySelectorAll("#md-mode button").forEach((b) => b.classList.toggle("on", b.dataset.mode === S.mode));
  }

  function paintMenu() {
    if (S.mode === "sb") applyMenu(secondBest());
    if (S.mode === "fb") applyMenu(firstBest());
    syncMenuInputs();
    const r = evalMenu();
    const sb = secondBest(), fb = firstBest();
    const nm = { none: T("不买", "Buy nothing"), basic: T("基础版", "Basic"), prem: T("高级版", "Premium") };
    const cell = (th, key, chosen) => `<td class="${chosen === key ? "hl" : ""}">${f1(r.u(th, key))}</td>`;
    $("md-table").innerHTML = `<table class="pm">
      <tr><th></th><th>${nm.none}</th><th>${nm.basic}<br><span class="p2">(q=${f1(S.qL)}, p=${f1(S.pL)})</span>${r.basicOffered ? "" : "<br>" + T("（未提供）", "(not offered)")}</th><th>${nm.prem}<br><span class="p1">(q=${f1(S.qH)}, p=${f1(S.pH)})</span></th></tr>
      <tr><th>${T("低类型 θ_L = ", "Low type θ_L = ")}${S.thL}<br><span class="p2">${T("占比", "share")} ${(1 - S.lam).toFixed(2)}</span></th>${cell(S.thL, "none", r.cL)}${cell(S.thL, "basic", r.cL)}${cell(S.thL, "prem", r.cL)}</tr>
      <tr><th>${T("高类型 θ_H = ", "High type θ_H = ")}${S.thH}<br><span class="p1">${T("占比", "share")} ${S.lam.toFixed(2)}</span></th>${cell(S.thH, "none", r.cH)}${cell(S.thH, "basic", r.cH)}${cell(S.thH, "prem", r.cH)}</tr>
    </table>`;

    const fbP = fbProfit(), sbP = sbProfit();
    $("md-profit").textContent = fmt(r.profit, 1);
    $("md-fb").textContent = fmt(fbP, 1);
    $("md-rent").textContent = fmt(Math.max(0, r.rentH), 1);
    $("md-qstar").textContent = (sb.excluded ? T("0（排除低类型）", "0 (exclude low type)") : f1(Math.round(sb.qL * 10) / 10)) + " (" + f1(Math.round(fb.qL * 10) / 10) + ")";

    const L = [];
    const chosenTxt = (who, c) => `${who}${T("实际选择：", " actually picks: ")}<b>${nm[c]}</b>`;
    // IR / IC
    if (r.basicOffered) {
      L.push(`<div class="${r.irL ? "ok" : "bad"}">IR_L${T("（低类型愿意买基础版）：", " (low type is willing to buy Basic): ")}${f1(r.u(S.thL, "basic"))} ${r.irL ? "≥" : "&lt;"} 0 ${r.irL ? "✓" : T("✗ 违反——低类型宁可不买", "✗ violated — the low type walks away")}</div>`);
    } else {
      L.push(`<div class="warn">${T("基础版未提供：菜单只服务高类型（排除低类型）。", "No Basic package: the menu serves only the high type (exclusion).")}</div>`);
    }
    L.push(`<div class="${r.irH ? "ok" : "bad"}">IR_H${T("（高类型愿意买高级版）：", " (high type is willing to buy Premium): ")}${f1(r.u(S.thH, "prem"))} ${r.irH ? "≥" : "&lt;"} 0 ${r.irH ? "✓" : "✗"}</div>`);
    if (r.basicOffered) {
      const uHp = r.u(S.thH, "prem"), uHb = r.u(S.thH, "basic");
      L.push(`<div class="${r.icH ? "ok" : "bad"}"><b>IC_H</b>${T("（高类型不想换到基础版）：", " (high type does not want to switch down to Basic): ")}u_H(${T("高级", "Premium")}) = ${f1(uHp)} ${r.icH ? "≥" : "&lt;"} u_H(${T("基础", "Basic")}) = ${f1(uHb)} ${r.icH ? (Math.abs(uHp - uHb) < 1e-6 ? T("✓ 恰好绑住——高类型无差异", "✓ binding — the high type is exactly indifferent") : "✓") : T("✗ 违反——基础版太划算，高类型换到低档", "✗ violated — Basic is too good a deal, the high type drops down")}</div>`);
      L.push(`<div class="${r.icL ? "ok" : "bad"}">IC_L${T("（低类型不想换到高级版）：", " (low type does not want to switch up to Premium): ")}${f1(r.u(S.thL, "basic"))} ${r.icL ? "≥" : "&lt;"} ${f1(r.u(S.thL, "prem"))} ${r.icL ? "✓" : "✗"}</div>`);
    }
    L.push(`<div>${chosenTxt(T("低类型", "Low type"), r.cL)}${T("；", "; ")}${chosenTxt(T("高类型", "High type"), r.cH)}${T("。", ".")}</div>`);
    // 利润解读
    const gap = fbP - r.profit;
    L.push(`<div>${T("利润 = ", "Profit = ")}${(1 - S.lam).toFixed(2)} × (${T("低类型带来的边际", "margin on the low type")} ${f1(r.cL === "none" ? 0 : r.pk[r.cL].p - cost(r.pk[r.cL].q))}) + ${S.lam.toFixed(2)} × (${T("高类型带来的边际", "margin on the high type")} ${f1(r.cH === "none" ? 0 : r.pk[r.cH].p - cost(r.pk[r.cH].q))}) = <b>${fmt(r.profit, 1)}</b>${T("，比完全信息少 ", ", which is ")}${fmt(gap, 1)}${T("。", " below the first-best.")}</div>`);
    if (S.mode === "fb") L.push(`<div class="bad">${T("完全信息菜单把两类人的剩余都榨到 0——但高类型只要假装是低类型，就能白拿 ", "The first-best menu squeezes both types to zero surplus — but the high type, by pretending to be low, pockets ")}${f1(r.u(S.thH, "basic"))}${T("。类型看不见时，这份菜单根本不激励相容。", ". With hidden types this menu is simply not incentive compatible.")}</div>`);
    if (S.mode === "sb") {
      L.push(`<div class="ok">${T("二等最优：q_H = θ_H/k = ", "Second-best: q_H = θ_H/k = ")}${f1(sb.qH)}${T("（顶端无扭曲）；q_L = [θ_L − λ/(1−λ)·(θ_H − θ_L)]/k = ", " (no distortion at the top); q_L = [θ_L − λ/(1−λ)·(θ_H − θ_L)]/k = ")}${sb.excluded ? T("≤ 0，所以干脆不卖给低类型", "≤ 0, so the low type is excluded outright") : f1(Math.round(sb.qL * 100) / 100) + T("（向下扭曲，完全信息应为 ", " (distorted down from the first-best ") + f1(fb.qL) + ")"}${T("；高类型的租金 = (θ_H − θ_L)·q_L = ", "; the high type's rent = (θ_H − θ_L)·q_L = ")}<b>${f1(Math.round((S.thH - S.thL) * sb.qL * 10) / 10)}</b>${T("。", ".")}</div>`);
    } else if (r.profit < sbP - 1e-6) {
      L.push(`<div class="warn">${T("这份菜单的利润 ", "This menu earns ")}${fmt(r.profit, 1)}${T(" 低于最优菜单的 ", ", below the optimal menu's ")}${fmt(sbP, 1)}${T("——点“求最优菜单”看差在哪。", " — click “Solve optimal menu” to see the gap.")}</div>`);
    }
    $("md-log").innerHTML = L.join("");

    // 折线图：利润 vs q_L（约束绑住的价格）
    const d = S.thH - S.thL, qH = S.qH;
    const hi = Math.max(fb.qL * 1.6, 4);
    const fSB = (qL) => S.lam * (S.thH * qH - d * qL - cost(qH)) + (1 - S.lam) * (S.thL * qL - cost(qL));
    const fFB = (qL) => S.lam * (S.thH * qH - cost(qH)) + (1 - S.lam) * (S.thL * qL - cost(qL));
    const res = lineChart({ fns: [{ f: fSB, cls: "line" }, { f: fFB, cls: "line2" }], lo: 0, hi, xlabel: "q_L", markerX: fb.qL, markerLabel: T("完全信息 q_L = ", "first-best q_L = ") + f1(fb.qL), forceZero: true, uid: "md" });
    $("md-chart").innerHTML = chartBlock(res, [["var(--orange)", T("类型不可见：p_H 必须留下租金 → 峰值在 q_L = " + (sb.excluded ? "0" : f1(Math.round(sb.qL * 10) / 10)), "Hidden types: p_H must leave a rent → peak at q_L = " + (sb.excluded ? "0" : f1(Math.round(sb.qL * 10) / 10)))], ["var(--blue)", T("类型可见：无租金 → 峰值在 q_L = " + f1(fb.qL), "Observable types: no rent → peak at q_L = " + f1(fb.qL))]]);
  }

  // ───────── 渲染：保险标签 ─────────
  function syncInsInputs() {
    $("md-ipH").value = S.ipH; $("md-ipL").value = S.ipL; $("md-ilam").value = S.lamH; $("md-cov").value = S.cov;
    $("md-ipH-v").textContent = S.ipH.toFixed(2); $("md-ipL-v").textContent = S.ipL.toFixed(2); $("md-ilam-v").textContent = S.lamH.toFixed(2); $("md-cov-v").textContent = Math.round(S.cov * 100) + "%";
    root.querySelectorAll("#md-gamma button").forEach((b) => b.classList.toggle("on", +b.dataset.g === S.gamma));
  }
  function paintIns() {
    syncInsInputs();
    const r = insurance();
    const ceL = (x, prem) => CE(S.ipL, x, prem), ceH = (x, prem) => CE(S.ipH, x, prem);
    const td = (v, hl) => `<td class="${hl ? "hl" : ""}">${isFinite(v) ? fmt(v) : "–"}</td>`;
    // 表 1：混同世界
    const cols1 = [[T("不投保", "No insurance"), 0, 0], [T("混同合同", "Pooled"), r.xPool, r.premPool]];
    if (r.skim) cols1.push([T("对手的撇奶油合同", "Rival's cream-skim offer"), r.skim.x, r.skim.prem]);
    const bestIdx = (p) => { let bi = 0, bv = -Infinity; cols1.forEach(([, x, pr], i) => { const v = CE(p, x, pr); if (v > bv + 1e-9) { bv = v; bi = i; } }); return bi; };
    const bL1 = bestIdx(S.ipL), bH1 = bestIdx(S.ipH);
    $("md-itable1").innerHTML = `<table class="pm"><tr><th></th>${cols1.map(([n, x, pr]) => `<th>${n}<br><span class="p2">${T("赔", "pays ")}${fmt(x)}${T("，保费", ", premium ")} ${fmt(pr)}</span></th>`).join("")}</tr>
      <tr><th>${T("低风险", "Low-risk")} (p=${S.ipL.toFixed(2)})</th>${cols1.map(([, x, pr], i) => td(ceL(x, pr), i === bL1)).join("")}</tr>
      <tr><th>${T("高风险", "High-risk")} (p=${S.ipH.toFixed(2)})</th>${cols1.map(([, x, pr], i) => td(ceH(x, pr), i === bH1)).join("")}</tr></table>`;
    // 表 2：分离菜单（+ 可能打败它的混同合同）
    const cols2 = [[T("不投保", "No insurance"), 0, 0], [T("部分保障（给低风险）", "Partial (for low-risk)"), r.xL, r.premL], [T("全额保障（给高风险）", "Full (for high-risk)"), LOSS, r.premHfull]];
    if (r.breaker) cols2.push([T("搅局的混同合同", "Pooled spoiler"), r.breaker.x, r.breaker.prem]);
    const bestIdx2 = (p) => { let bi = 0, bv = -Infinity; cols2.forEach(([, x, pr], i) => { const v = CE(p, x, pr); if (v > bv + 1e-9) { bv = v; bi = i; } }); return bi; };
    const bL2 = bestIdx2(S.ipL), bH2 = bestIdx2(S.ipH);
    $("md-itable2").innerHTML = `<table class="pm"><tr><th></th>${cols2.map(([n, x, pr]) => `<th>${n}<br><span class="p2">${T("赔", "pays ")}${fmt(x)}${T("，保费", ", premium ")} ${fmt(pr)}</span></th>`).join("")}</tr>
      <tr><th>${T("低风险", "Low-risk")}</th>${cols2.map(([, x, pr], i) => td(ceL(x, pr), i === bL2)).join("")}</tr>
      <tr><th>${T("高风险", "High-risk")}</th>${cols2.map(([, x, pr], i) => td(ceH(x, pr), i === bH2)).join("")}</tr></table>`;

    $("md-ipool").textContent = fmt(r.premPool);
    $("md-ixL").textContent = Math.round((r.xL / LOSS) * 100) + "% (" + fmt(r.xL) + ")";
    $("md-iloss").textContent = fmt(ceL(LOSS, S.ipL * LOSS) - ceL(r.xL, r.premL));
    const verdict = $("md-iverdict"); verdict.className = "v";

    const L = [];
    L.push(`<div>${T("池子的平均风险 p̄ = ", "Average risk in the pool p̄ = ")}${S.lamH.toFixed(2)}×${S.ipH.toFixed(2)} + ${(1 - S.lamH).toFixed(2)}×${S.ipL.toFixed(2)} = <b>${r.pbar.toFixed(3)}</b>${T("；混同保费 = p̄ × 赔付 ", "; pooled premium = p̄ × payout ")}${fmt(r.xPool)} = <b>${fmt(r.premPool)}</b>${T("。低风险的公平保费本该是 ", ". The low type's fair premium would be ")}${fmt(S.ipL * r.xPool)}${T("——他在补贴高风险。", " — they are subsidizing the high-risk.")}</div>`);
    if (!r.buyL && r.buyH) {
      L.push(`<div class="bad">${T("低风险不买（补贴太重），只有高风险买——保费按平均风险定，却只赔高风险：每单亏 ", "The low-risk decline (the subsidy is too heavy); only the high-risk buy — premium priced for the average, payouts at the high rate: a loss of ")}${fmt(S.ipH * r.xPool - r.premPool)}${T("。这是阿克洛夫式的逆向选择死亡螺旋（阶段 4.2）。", " per policy. Akerlof's adverse-selection death spiral (Stage 4.2).")}</div>`);
      verdict.textContent = T("混同合同没人愿意补贴，直接崩", "Pooled contract collapses: nobody stays to subsidize"); verdict.classList.add("neg");
    } else if (!r.buyL && !r.buyH) {
      L.push(`<div class="bad">${T("这份混同合同谁都不买。", "Nobody buys this pooled contract.")}</div>`);
      verdict.textContent = T("混同合同无人问津", "Pooled contract finds no takers"); verdict.classList.add("neg");
    } else if (r.skim) {
      L.push(`<div class="bad">${T("混同合同两类人都买——但对手可以撇奶油：提供赔付 ", "Both types buy the pooled contract — but a rival can cream-skim: offer payout ")}${fmt(r.skim.x)}${T("、保费 ", " for premium ")}${fmt(r.skim.prem)}${T("。低风险的确定性等价从 ", ". The low type's certainty equivalent rises from ")}${fmt(ceL(r.xPool, r.premPool))}${T(" 升到 ", " to ")}${fmt(ceL(r.skim.x, r.skim.prem))}${T("（换！），高风险的从 ", " (they switch); the high type's would fall from ")}${fmt(ceH(r.xPool, r.premPool))}${T(" 降到 ", " to ")}${fmt(ceH(r.skim.x, r.skim.prem))}${T("（不换）。对手每单低风险赚 ", " (they stay). The rival earns ")}${fmt(r.skim.profitL)}${T("；原保险公司只剩高风险，每单亏 ", " per low-risk policy; the incumbent is left with only high-risks and loses ")}${fmt(S.ipH * r.xPool - r.premPool)}${T("。", " per policy.")}</div>`);
      verdict.textContent = T("混同合同活不过撇奶油", "Pooled contract does not survive cream-skimming"); verdict.classList.add("neg");
    } else {
      L.push(`<div class="warn">${T("两类人都买，且在这张粗网格上没找到能撇奶油的合同（理论上只要两类人的无差异曲线在混同点斜率不同，就总能找到——试试更细的保障比例）。", "Both types buy and no cream-skimming offer was found on this coarse grid (in theory one always exists when the two types' indifference curves cross at the pooled point — try other coverage levels).")}</div>`);
      verdict.textContent = T("混同合同暂时站住（网格未找到偏离）", "Pooled contract stands on this grid"); verdict.classList.add("pos");
    }
    L.push(`<div>${T("分离菜单：高风险全额保障，公平保费 ", "Separating menu: full coverage for the high-risk at the fair premium ")}${fmt(r.premHfull)}${T("；低风险只能买到赔付 ", "; the low-risk can only buy payout ")}<b>${fmt(r.xL)}</b>${T("（保障 ", " (coverage ")}${Math.round((r.xL / LOSS) * 100)}%${T("），公平保费 ", "), fair premium ")}${fmt(r.premL)}${T("——保障额定在让高风险恰好不想冒充的位置（IC 绑住）。低风险为“高风险的存在”付出的代价：确定性等价少了 ", " — the coverage is set exactly where the high-risk just stops wanting to imitate (IC binds). The low type's price for the high type's existence: ")}<b>${fmt(ceL(LOSS, S.ipL * LOSS) - ceL(r.xL, r.premL))}</b>${T("（对比全额公平保险）。", " of certainty equivalent (versus full fair insurance).")}</div>`);
    if (r.breaker) {
      L.push(`<div class="bad">${T("但高风险太少（λ_H 低），一份赔付 ", "But with so few high-risks (low λ_H), a pooled contract paying ")}${fmt(r.breaker.x)}${T("、保费 ", " for premium ")}${fmt(r.breaker.prem)}${T(" 的混同合同让两类人都比分离菜单更满意，而且不亏钱——分离菜单也被打败。罗斯柴尔德–斯蒂格利茨 1976：此时不存在（纯策略）均衡。后续修补见莱利 1979 与威尔逊 1977。", " makes both types happier than the separating menu and still breaks even — the separating menu is beaten too. Rothschild–Stiglitz 1976: no (pure-strategy) equilibrium exists. For the repairs see Riley 1979 and Wilson 1977.")}</div>`);
      verdict.textContent = T("连分离菜单也站不住：无均衡", "Even the separating menu fails: no equilibrium"); verdict.classList.add("neg");
    } else {
      L.push(`<div class="ok">${T("没有混同合同能同时吸引两类人还不亏钱——分离菜单是这个市场的均衡。", "No pooled contract attracts both types without losing money — the separating menu is the market's equilibrium.")}</div>`);
    }
    $("md-ilog").innerHTML = L.join("");
  }

  // ───────── 事件 ─────────
  root.querySelectorAll("#md-tabs button").forEach((b) => b.addEventListener("click", () => {
    S.tab = b.dataset.tab;
    root.querySelectorAll("#md-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    $("md-t1").style.display = S.tab === "menu" ? "" : "none";
    $("md-t2").style.display = S.tab === "ins" ? "" : "none";
    if (S.tab === "ins") paintIns(); else paintMenu();
  }));
  root.querySelectorAll("#md-mode button").forEach((b) => b.addEventListener("click", () => { S.mode = b.dataset.mode; paintMenu(); }));
  const onMarket = (key, id, clampFn) => $(id).addEventListener("input", (e) => { S[key] = +e.target.value; if (clampFn) clampFn(); paintMenu(); });
  onMarket("thH", "md-thH", () => { if (S.thL >= S.thH) S.thL = S.thH - 1; });
  onMarket("thL", "md-thL", () => { if (S.thL >= S.thH) S.thL = S.thH - 1; });
  onMarket("lam", "md-lam");
  onMarket("k", "md-k");
  for (const [key, id] of [["qL", "md-qL"], ["qH", "md-qH"], ["pL", "md-pL"], ["pH", "md-pH"]]) {
    $(id).addEventListener("input", (e) => { S[key] = +e.target.value; S.mode = "manual"; paintMenu(); });
  }
  const onIns = (key, id, clampFn) => $(id).addEventListener("input", (e) => { S[key] = +e.target.value; if (clampFn) clampFn(); paintIns(); });
  onIns("ipH", "md-ipH", () => { if (S.ipL >= S.ipH) S.ipL = Math.max(0.01, S.ipH - 0.01); });
  onIns("ipL", "md-ipL", () => { if (S.ipL >= S.ipH) S.ipL = Math.max(0.01, S.ipH - 0.01); });
  onIns("lamH", "md-ilam");
  onIns("cov", "md-cov");
  root.querySelectorAll("#md-gamma button").forEach((b) => b.addEventListener("click", () => { S.gamma = +b.dataset.g; paintIns(); }));

  paintMenu();
  paintIns();
}
