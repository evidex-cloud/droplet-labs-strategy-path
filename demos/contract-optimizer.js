// 交互演示：最优契约优化器——三个标签页。
// ① 似然比：编辑三种产出在低/高努力下的概率，按霍姆斯特姆公式（√ 效用）数值求解次优工资、期望工资与风险溢价；
//    可加一个有信息/无信息的第二信号，看工资单怎么变。
// ② 相对绩效：两个代理人面对共同冲击，比较“绝对业绩”与“相对业绩”诱导努力所需的奖金，画奖金–共同冲击方差曲线。
// ③ 多任务：可量化任务 A 与不可量化任务 B 争夺注意力，扫描 A 的奖金率，画利润曲线并标出最优；可“拆分职务”。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "co-";

  // ---------- 状态 ----------
  let tab = 1;
  const s1 = { fL: [0.5, 0.3, 0.2], fH: [0.2, 0.3, 0.5], c: 1, ubar: 3, signal: "none", gH: 0.7, gL: 0.3 };
  const s2 = { sigC: 2, sigI: 1, cost: 10 };
  const s3 = { s: 0.5, b: 0.05, vA: 1, vB: 1.5, m: 0.3, rho: 0.1, ubar: 0, split: false, M: 0.15 };
  const stats = { Ew: null, rp: null, Babs: null, bstar: null };

  const f2 = (x) => (isFinite(x) ? (Math.abs(x) >= 100 ? x.toFixed(0) : x.toFixed(2)) : "–");
  const f1 = (x) => (isFinite(x) ? x.toFixed(1) : "–");

  // ---------- 数学 ----------
  // 标准正态 CDF
  function Phi(x0) {
    const x = x0 / Math.SQRT2; // Φ(x0) = ½(1 + erf(x0/√2))
    const t = 1 / (1 + 0.3275911 * Math.abs(x));
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return 0.5 * (1 + (x >= 0 ? y : -y));
  }

  // 霍姆斯特姆次优合同（√ 效用）：v_i = max(0, a + b·(1 − LR_i))，数值搜索 a（IR）与 b（IC）
  function solveContract(fL, fH, c, ubar) {
    const n = fL.length;
    const oneMinusLR = fH.map((p, i) => (p <= 0 ? -Infinity : 1 - fL[i] / p));
    const vOf = (a, b) => oneMinusLR.map((z) => (z === -Infinity ? 0 : Math.max(0, a + b * z)));
    const EH = (v) => v.reduce((s, x, i) => s + fH[i] * x, 0);
    const EL = (v) => v.reduce((s, x, i) => s + fL[i] * x, 0);
    const target = ubar + c;
    const aFor = (b) => { // 二分找 a 使 E_H[v] = ubar + c
      let lo = -50, hi = 50;
      for (let k = 0; k < 60; k++) { const mid = (lo + hi) / 2; if (EH(vOf(mid, b)) < target) lo = mid; else hi = mid; }
      return (lo + hi) / 2;
    };
    const icGap = (b) => { const v = vOf(aFor(b), b); return EH(v) - EL(v) - c; };
    if (icGap(200) < -1e-6) return null; // 无法诱导努力
    let lo = 0, hi = 200;
    for (let k = 0; k < 60; k++) { const mid = (lo + hi) / 2; if (icGap(mid) < 0) lo = mid; else hi = mid; }
    const b = (lo + hi) / 2, a = aFor(b);
    const v = vOf(a, b), w = v.map((x) => x * x);
    const Ew = w.reduce((s, x, i) => s + fH[i] * x, 0);
    const wFB = target * target;
    const info = fH.reduce((s, p, i) => s + (oneMinusLR[i] === -Infinity ? p : p * oneMinusLR[i] * oneMinusLR[i]), 0);
    return { a, b, v, w, Ew, wFB, rp: Ew - wFB, info, LR: fH.map((p, i) => (p <= 0 ? Infinity : fL[i] / p)) };
  }

  // 多任务：代理人最优努力
  function effort(b, s, m) {
    let eA = (b + m - s * m) / (1 - s * s), eB = m - s * eA;
    if (eB < 0) { eB = 0; eA = b + m; }
    return [eA, eB];
  }
  function profitAt(b, o) {
    const [eA, eB] = effort(b, o.s, o.m);
    const V = o.vA * Math.sqrt(eA) + o.vB * Math.sqrt(eB);
    const C = 0.5 * (eA * eA + eB * eB) + o.s * eA * eB;
    const wage = o.ubar + C - o.m * (eA + eB) + (o.rho / 2) * b * b;
    return { eA, eB, V, wage, profit: V - wage };
  }
  function bestB(o, lo, hi) {
    let best = null;
    for (let b = lo; b <= hi + 1e-9; b += 0.005) { const r = profitAt(b, o); if (!best || r.profit > best.profit) best = { b, ...r }; }
    return best;
  }
  function splitPlan(o) { // A 给代理人 1（奖金 b），B 给代理人 2（监督下按第一最优努力），监督成本 M
    let bA = null;
    for (let b = 0; b <= 2; b += 0.005) {
      const eA = b + o.m; const pr = o.vA * Math.sqrt(eA) - (o.ubar + 0.5 * eA * eA - o.m * eA + (o.rho / 2) * b * b);
      if (!bA || pr > bA.profit) bA = { b, eA, profit: pr };
    }
    let bB = null;
    for (let e = 0; e <= 3; e += 0.005) { const pr = o.vB * Math.sqrt(e) - (o.ubar + 0.5 * e * e - o.m * e); if (!bB || pr > bB.profit) bB = { e, profit: pr }; }
    return { bA, bB, total: bA.profit + bB.profit - o.M };
  }

  // ---------- 骨架 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧮 最优契约优化器：似然比 · 相对绩效 · 多任务", "🧮 Contract optimizer: likelihood ratio · relative performance · multitask")}</div>
      <div class="demo-row">
        <div class="demo-seg" id="${P}tabs">
          <button class="on" data-tab="1">${T("① 似然比", "① Likelihood ratio")}</button>
          <button data-tab="2">${T("② 相对绩效", "② Relative performance")}</button>
          <button data-tab="3">${T("③ 多任务", "③ Multitask")}</button>
        </div>
      </div>
      <div id="${P}panel"></div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("期望工资（次优）", "Expected wage (second best)")}</div><div class="v" id="${P}st-ew">–</div></div>
        <div class="stat"><div class="k">${T("风险溢价", "Risk premium")}</div><div class="v neg" id="${P}st-rp">–</div></div>
        <div class="stat"><div class="k">${T("所需奖金（绝对 → 相对）", "Required bonus (absolute → relative)")}</div><div class="v" id="${P}st-b">–</div></div>
        <div class="stat"><div class="k">${T("多任务最优奖金率 b*", "Optimal multitask bonus b*")}</div><div class="v acc" id="${P}st-bstar">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "先在 ① 里点“加一个有信息的信号”：<strong>工资单从 3 格变成 6 格，期望工资和风险溢价一起下降</strong>——信息就是钱；再换成“无信息的信号”，什么都不变。然后到 ③：把奖金率 b 一路推高，看任务 B 的努力先掉到 0、利润随后崩塌；把替代性 s 拉到 0，同样的奖金又变成好主意。",
        "Start in ① and click “add an informative signal”: <strong>the wage table grows from 3 cells to 6 and both the expected wage and the risk premium fall</strong> — information is money; switch to the uninformative signal and nothing changes. Then go to ③: push the bonus rate b up and watch task B's effort hit zero and profit collapse after it; drag substitutability s to 0 and the same bonus becomes a good idea again."
      )}</p>
    </div>`;

  const panel = root.querySelector(`#${P}panel`);
  const q = (sel) => root.querySelector(sel);

  function paintStats() {
    q(`#${P}st-ew`).textContent = stats.Ew == null ? "–" : f2(stats.Ew);
    q(`#${P}st-rp`).textContent = stats.rp == null ? "–" : f2(stats.rp);
    q(`#${P}st-b`).textContent = stats.Babs == null ? "–" : `${f1(stats.Babs[0])} → ${f1(stats.Babs[1])}`;
    q(`#${P}st-bstar`).textContent = stats.bstar == null ? "–" : f2(stats.bstar);
  }

  // ---------- 标签页 ① ----------
  function paintTab1() {
    const names = [T("低", "Low"), T("中", "Mid"), T("高", "High")];
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("三种产出在两种努力下的概率（直接改；每行会自动归一化）", "Probability of each outcome under each effort (edit; rows renormalize)")}</label>
          <table class="pm">
            <tr><th></th>${names.map((n) => `<th>${T("产出", "Output")} ${n}</th>`).join("")}<th>${T("似然比 f_L/f_H", "Ratio f_L/f_H")}</th></tr>
            <tr><th>${T("低努力 f_L", "Low effort f_L")}</th>${[0, 1, 2].map((i) => `<td><input class="pm-in" data-e="L" data-i="${i}" value="${s1.fL[i].toFixed(2)}" aria-label="fL"/></td>`).join("")}<td rowspan="2" id="${P}lr"></td></tr>
            <tr><th>${T("高努力 f_H", "High effort f_H")}</th>${[0, 1, 2].map((i) => `<td><input class="pm-in" data-e="H" data-i="${i}" value="${s1.fH[i].toFixed(2)}" aria-label="fH"/></td>`).join("")}</tr>
          </table>
          <label class="demo-label">${T("努力成本 c（效用单位）=", "Effort cost c (utility units) =")} <b id="${P}c-v">${s1.c.toFixed(1)}</b></label>
          <input class="demo-slider" type="range" min="0.2" max="2.5" step="0.1" value="${s1.c}" id="${P}c"/>
          <label class="demo-label">${T("外部选择 ū（效用；√w 型效用下相当于稳定工资 ū²）=", "Outside option ū (utility; with √w utility, a safe wage of ū²) =")} <b id="${P}u-v">${s1.ubar.toFixed(1)}</b></label>
          <input class="demo-slider" type="range" min="1" max="5" step="0.1" value="${s1.ubar}" id="${P}u"/>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("第二个信号（例如主管评价）", "A second signal (e.g. a supervisor rating)")}</label>
          <div class="demo-btns">
            <button class="demo-btn ${s1.signal === "none" ? "active" : ""}" data-sig="none">${T("不加信号", "No signal")}</button>
            <button class="demo-btn ${s1.signal === "info" ? "active" : ""}" data-sig="info">${T("加一个有信息的信号", "Add an informative signal")}</button>
            <button class="demo-btn ${s1.signal === "noise" ? "active" : ""}" data-sig="noise">${T("加一个无信息的信号", "Add an uninformative signal")}</button>
          </div>
          <div id="${P}sigctl" style="${s1.signal === "info" ? "" : "display:none"}">
            <label class="demo-label">${T("高努力时信号为“好”的概率 =", "P(good | high effort) =")} <b id="${P}gh-v">${s1.gH.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0.5" max="0.99" step="0.01" value="${s1.gH}" id="${P}gh"/>
            <label class="demo-label">${T("低努力时信号为“好”的概率 =", "P(good | low effort) =")} <b id="${P}gl-v">${s1.gL.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0.01" max="0.5" step="0.01" value="${s1.gL}" id="${P}gl"/>
          </div>
          <div class="demo-log" id="${P}log1"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("次优工资单 w(x[, s])：√w = a + b·(1 − 似然比)，a、b 由参与约束与激励相容约束数值解出", "Second-best wage schedule w(x[, s]): √w = a + b·(1 − ratio), with a, b solved numerically from IR and IC")}</label>
        <div id="${P}wages"></div>
      </div>`;

    panel.querySelectorAll("input.pm-in").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value);
      const arr = inp.dataset.e === "L" ? s1.fL : s1.fH;
      if (!isFinite(v) || v < 0) { inp.value = arr[+inp.dataset.i].toFixed(2); return; }
      arr[+inp.dataset.i] = v;
      const sum = arr.reduce((a, b) => a + b, 0) || 1;
      for (let i = 0; i < 3; i++) arr[i] = arr[i] / sum;
      panel.querySelectorAll(`input.pm-in[data-e="${inp.dataset.e}"]`).forEach((x) => { x.value = arr[+x.dataset.i].toFixed(2); });
      compute1();
    }));
    panel.querySelector(`#${P}c`).addEventListener("input", (e) => { s1.c = +e.target.value; q(`#${P}c-v`).textContent = s1.c.toFixed(1); compute1(); });
    panel.querySelector(`#${P}u`).addEventListener("input", (e) => { s1.ubar = +e.target.value; q(`#${P}u-v`).textContent = s1.ubar.toFixed(1); compute1(); });
    panel.querySelectorAll("[data-sig]").forEach((btn) => btn.addEventListener("click", () => {
      s1.signal = btn.dataset.sig;
      panel.querySelectorAll("[data-sig]").forEach((b) => b.classList.toggle("active", b === btn));
      q(`#${P}sigctl`).style.display = s1.signal === "info" ? "" : "none";
      compute1();
    }));
    panel.querySelector(`#${P}gh`).addEventListener("input", (e) => { s1.gH = +e.target.value; q(`#${P}gh-v`).textContent = s1.gH.toFixed(2); compute1(); });
    panel.querySelector(`#${P}gl`).addEventListener("input", (e) => { s1.gL = +e.target.value; q(`#${P}gl-v`).textContent = s1.gL.toFixed(2); compute1(); });
    compute1();
  }

  function compute1() {
    const names = [T("低", "Low"), T("中", "Mid"), T("高", "High")];
    const base = solveContract(s1.fL, s1.fH, s1.c, s1.ubar);
    q(`#${P}lr`).innerHTML = base ? base.LR.map((r) => (isFinite(r) ? r.toFixed(2) : "∞")).join(" / ") : "–";
    const log = [];
    const wagesEl = q(`#${P}wages`);
    if (!base) {
      log.push(`<div class="bad">${T("两种努力下的分布完全相同：产出对努力没有任何信息，任何合同都无法诱导努力。", "The two distributions coincide: output carries no information about effort, and no contract can induce it.")}</div>`);
      q(`#${P}log1`).innerHTML = log.join(""); wagesEl.innerHTML = ""; stats.Ew = null; stats.rp = null; paintStats(); return;
    }
    let res = base, labels = names.map((n) => `${T("产出", "Output")} ${n}`), probs = s1.fH;
    if (s1.signal !== "none") {
      const gH = s1.signal === "info" ? s1.gH : 0.5, gL = s1.signal === "info" ? s1.gL : 0.5;
      const L = [], H = []; labels = [];
      for (let i = 0; i < 3; i++) {
        H.push(s1.fH[i] * gH, s1.fH[i] * (1 - gH)); L.push(s1.fL[i] * gL, s1.fL[i] * (1 - gL));
        labels.push(`${names[i]} · ${T("好", "good")}`, `${names[i]} · ${T("差", "bad")}`);
      }
      res = solveContract(L, H, s1.c, s1.ubar) || base; probs = H;
    }
    // 工资表
    wagesEl.innerHTML = `<table class="pm"><tr><th></th>${labels.map((l) => `<th>${l}</th>`).join("")}</tr>
      <tr><th>${T("高努力下概率", "Prob. under high effort")}</th>${probs.map((p) => `<td>${p.toFixed(2)}</td>`).join("")}</tr>
      <tr><th>${T("似然比", "Ratio")}</th>${res.LR.map((r) => `<td>${isFinite(r) ? r.toFixed(2) : "∞"}</td>`).join("")}</tr>
      <tr><th>${T("工资 w", "Wage w")}</th>${res.w.map((w, i) => `<td class="${w === Math.max(...res.w) ? "hl" : ""}">${f2(w)}</td>`).join("")}</tr></table>`;
    // 日志
    log.push(`<div>${T("参数解：a = ", "Solution: a = ")}<b>${f2(res.a)}</b>${T("（= ū + c，决定工资水平），b = ", " (= ū + c, sets the level), b = ")}<b>${f2(res.b)}</b>${T("（决定工资对证据的敏感度）；似然比的方差（信息量）= ", " (sets sensitivity to evidence); variance of the ratio (informativeness) = ")}<b>${f2(res.info)}</b></div>`);
    log.push(`<div class="ok">${T("期望工资 ", "Expected wage ")}<b>${f2(res.Ew)}</b>${T("，第一最优固定工资 ", ", first-best flat wage ")}<b>${f2(res.wFB)}</b>${T("，风险溢价 = ", ", risk premium = ")}<b>${f2(res.rp)}</b></div>`);
    if (s1.signal === "info") log.push(`<div class="ok">${T("加入信号后期望工资从 ", "With the signal the expected wage falls from ")}<b>${f2(base.Ew)}</b>${T(" 降到 ", " to ")}<b>${f2(res.Ew)}</b>${T("——省下的 ", " — the ")}<b>${f2(base.Ew - res.Ew)}</b>${T(" 就是这个信号的价值（信息量原则）。", " saved is the value of the signal (informativeness principle).")}</div>`);
    if (s1.signal === "noise") log.push(`<div class="warn">${T("这个信号在两种努力下的分布一样，联合似然比等于原似然比：六格工资只是三格的复制，期望工资纹丝不动——无信息的信号不该进合同。", "This signal has the same distribution under both efforts, so the joint ratio equals the original: the six wages are copies of the three, and the expected wage does not move — an uninformative signal does not belong in the contract.")}</div>`);
    const outIdx = (i) => (s1.signal === "none" ? i : Math.floor(i / 2));
    let nonMono = false;
    for (let i = 0; i < res.w.length; i++) for (let j = 0; j < res.w.length; j++) if (outIdx(i) < outIdx(j) && res.w[i] > res.w[j] + 1e-9) nonMono = true;
    if (s1.signal === "none" && nonMono) log.push(`<div class="warn">${T("注意：工资不随产出单调递增——某个较低的产出反而是更强的努力证据。数学上最优，现实中没人敢签；这提醒你别把模型太当字面。", "Note: pay is not monotone in output — a lower outcome is stronger evidence of effort. Mathematically optimal, practically unsignable; a reminder not to take the model literally.")}</div>`);
    else if (s1.signal !== "none" && nonMono) log.push(`<div>${T("看：产出低但信号“好”的格子，工资可能高于产出高但信号“差”的格子——合同在为“证据”付钱，不是为“产出”付钱。", "Look: a low-output cell with a “good” signal can pay more than a high-output cell with a “bad” one — the contract pays for evidence, not output.")}</div>`);
    q(`#${P}log1`).innerHTML = log.join("");
    stats.Ew = res.Ew; stats.rp = res.rp; paintStats();
  }

  // ---------- 标签页 ② ----------
  function paintTab2() {
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("共同冲击的标准差 σ_η（行业景气、大盘）=", "Common-shock std. dev. σ_η (industry, market) =")} <b id="${P}sc-v">${s2.sigC.toFixed(1)}</b></label>
          <input class="demo-slider" type="range" min="0" max="4" step="0.1" value="${s2.sigC}" id="${P}sc"/>
          <label class="demo-label">${T("个人噪声的标准差 σ_ε =", "Idiosyncratic-noise std. dev. σ_ε =")} <b id="${P}si-v">${s2.sigI.toFixed(1)}</b></label>
          <input class="demo-slider" type="range" min="0.2" max="3" step="0.1" value="${s2.sigI}" id="${P}si"/>
          <label class="demo-label">${T("努力成本 c（货币）=", "Effort cost c (money) =")} <b id="${P}cc-v">${s2.cost}</b></label>
          <input class="demo-slider" type="range" min="2" max="30" step="1" value="${s2.cost}" id="${P}cc"/>
          <div class="demo-log" id="${P}log2"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("诱导努力所需的奖金 B，随共同冲击方差 σ_η² 变化", "Bonus B needed to induce effort, as the common-shock variance σ_η² rises")}</label>
          <div id="${P}chart2"></div>
        </div>
      </div>`;
    const bind = (id, key, vid, fmt) => panel.querySelector(`#${P}${id}`).addEventListener("input", (e) => { s2[key] = +e.target.value; q(`#${P}${vid}`).textContent = fmt(s2[key]); compute2(); });
    bind("sc", "sigC", "sc-v", (v) => v.toFixed(1)); bind("si", "sigI", "si-v", (v) => v.toFixed(1)); bind("cc", "cost", "cc-v", (v) => String(v));
    compute2();
  }
  // 门槛奖金模型：努力把业绩均值抬高 1，门槛设在两均值中点；努力/不努力拿到奖金的概率差 = 2Φ(0.5/σ) − 1
  function bonusFor(sigma, c) { const p1 = Phi(0.5 / sigma), d = 2 * p1 - 1; return { B: d > 1e-9 ? c / d : Infinity, p1, p0: 1 - p1 }; }
  function compute2() {
    const sa = Math.sqrt(s2.sigC ** 2 + s2.sigI ** 2), sr = Math.sqrt(2) * s2.sigI;
    const A = bonusFor(sa, s2.cost), R = bonusFor(sr, s2.cost);
    const log = [];
    log.push(`<div>${T("绝对业绩 y_i = e_i + η + ε_i：噪声标准差 √(σ_η² + σ_ε²) = ", "Absolute pay on y_i = e_i + η + ε_i: noise std. dev. √(σ_η² + σ_ε²) = ")}<b>${f2(sa)}</b>${T("；努力把拿奖金的概率从 ", "; effort lifts the bonus probability from ")}<b>${A.p0.toFixed(2)}</b>${T(" 抬到 ", " to ")}<b>${A.p1.toFixed(2)}</b>${T("，所需奖金 B = c / 概率差 = ", ", required bonus B = c / difference = ")}<b>${f1(A.B)}</b>${T("，期望支出 ", ", expected outlay ")}<b>${f1(A.p1 * A.B)}</b></div>`);
    log.push(`<div>${T("相对业绩 y_i − y_j：共同冲击抵消，噪声标准差 √2·σ_ε = ", "Relative pay on y_i − y_j: the common shock cancels, noise std. dev. √2·σ_ε = ")}<b>${f2(sr)}</b>${T("；概率从 ", "; probability from ")}<b>${R.p0.toFixed(2)}</b>${T(" 抬到 ", " to ")}<b>${R.p1.toFixed(2)}</b>${T("，所需奖金 B = ", ", required bonus B = ")}<b>${f1(R.B)}</b>${T("，期望支出 ", ", expected outlay ")}<b>${f1(R.p1 * R.B)}</b></div>`);
    if (R.B < A.B - 1e-9) log.push(`<div class="ok">${T("相对绩效更便宜：共同冲击的方差 ", "Relative pay is cheaper: common-shock variance ")}${f2(s2.sigC ** 2)} ${T("大于个人噪声的方差", "exceeds idiosyncratic variance")} ${f2(s2.sigI ** 2)}${T("——滤掉共同冲击省下的钱，超过了引入同事噪声多花的钱。", " — filtering the common shock saves more than importing the colleague's noise costs.")}</div>`);
    else log.push(`<div class="warn">${T("绝对绩效更便宜（或持平）：共同冲击太小，相对制反而把同事的个人噪声加了进来。信息量原则说：只有携带努力信息的信号才该进合同——这里同事的业绩几乎不携带。", "Absolute pay is cheaper (or equal): the common shock is too small, so relative pay merely imports the colleague's noise. The informativeness principle: only signals that carry information about effort belong in the contract — here the peer's output barely does.")}</div>`);
    log.push(`<div>${T("交叉点在 σ_η² = σ_ε²（此处 ", "The crossover is at σ_η² = σ_ε² (here ")}${f2(s2.sigI ** 2)}${T("）。阶段 10.2 会讲相对绩效的副作用：破坏与串通。", "). Stage 10.2 covers the side effects of relative pay: sabotage and collusion.")}</div>`);
    q(`#${P}log2`).innerHTML = log.join("");
    const hi = Math.max(4, s2.sigC ** 2 * 1.3 + 1);
    const res = lineChart({
      fns: [
        { f: (v) => bonusFor(Math.sqrt(v + s2.sigI ** 2), s2.cost).B, cls: "line" },
        { f: () => R.B, cls: "line2" },
      ],
      lo: 0, hi, xlabel: T("共同冲击方差 σ_η²", "Common-shock variance σ_η²"), markerX: s2.sigC ** 2, markerLabel: T("当前", "now"), forceZero: true, uid: P + "c2",
    });
    q(`#${P}chart2`).innerHTML = chartBlock(res, [["var(--orange)", T("绝对业绩所需奖金", "Bonus under absolute pay")], ["var(--blue)", T("相对业绩所需奖金", "Bonus under relative pay")]]);
    stats.Babs = [A.B, R.B]; paintStats();
  }

  // ---------- 标签页 ③ ----------
  function paintTab3() {
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("替代性 s（A 与 B 争夺同一份注意力的程度）=", "Substitutability s (how much A and B compete for attention) =")} <b id="${P}s-v">${s3.s.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0" max="0.95" step="0.05" value="${s3.s}" id="${P}s"/>
          <label class="demo-label">${T("可量化任务 A 的奖金率 b =", "Bonus rate b on measurable task A =")} <b id="${P}b-v">${s3.b.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0" max="1.2" step="0.01" value="${s3.b}" id="${P}b"/>
          <label class="demo-label">${T("不可量化任务 B 的价值 v_B（A 的价值 v_A = 1）=", "Value of unmeasurable task B, v_B (v_A = 1) =")} <b id="${P}vb-v">${s3.vB.toFixed(1)}</b></label>
          <input class="demo-slider" type="range" min="0.3" max="3" step="0.1" value="${s3.vB}" id="${P}vb"/>
          <label class="demo-label">${T("A 的测量噪声 × 风险厌恶 ρ（风险溢价 = ρ·b²/2）=", "Noise in A × risk aversion ρ (risk premium = ρ·b²/2) =")} <b id="${P}rho-v">${s3.rho.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0" max="0.6" step="0.05" value="${s3.rho}" id="${P}rho"/>
          <div class="demo-btns"><button class="demo-btn ${s3.split ? "active" : ""}" id="${P}split">${T("拆分职务：把 B 交给第二个人并监督（监督成本 0.15）", "Split the job: give B to a second person under monitoring (cost 0.15)")}</button></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("委托人的利润随 A 的奖金率 b 变化（竖线 = 当前 b；最优 b* 见日志）", "Principal's profit as the bonus rate b on A varies (vertical line = current b; b* in the log)")}</label>
          <div id="${P}chart3"></div>
          <div class="bar2"><span class="lab">${T("A 的努力 e_A", "Effort on A")}</span><div class="track"><div class="fill" id="${P}barA" style="width:0%"></div></div><span class="val" id="${P}barA-v">–</span></div>
          <div class="bar2"><span class="lab">${T("B 的努力 e_B", "Effort on B")}</span><div class="track"><div class="fill" id="${P}barB" style="width:0%;background:var(--blue)"></div></div><span class="val" id="${P}barB-v">–</span></div>
        </div>
      </div>
      <div class="demo-log" id="${P}log3"></div>`;
    const bind = (id, key, vid, fmt) => panel.querySelector(`#${P}${id}`).addEventListener("input", (e) => { s3[key] = +e.target.value; q(`#${P}${vid}`).textContent = fmt(s3[key]); compute3(); });
    bind("s", "s", "s-v", (v) => v.toFixed(2)); bind("b", "b", "b-v", (v) => v.toFixed(2)); bind("vb", "vB", "vb-v", (v) => v.toFixed(1)); bind("rho", "rho", "rho-v", (v) => v.toFixed(2));
    panel.querySelector(`#${P}split`).addEventListener("click", (e) => { s3.split = !s3.split; e.currentTarget.classList.toggle("active", s3.split); compute3(); });
    compute3();
  }
  function compute3() {
    const cur = profitAt(s3.b, s3), best = bestB(s3, 0, 1.2), naive = bestB({ ...s3, s: 0 }, 0, 1.2);
    const sp = splitPlan(s3);
    const res = lineChart({
      fns: [{ f: (b) => profitAt(b, s3).profit, cls: "line" }].concat(s3.split ? [{ f: () => sp.total, cls: "line4" }] : []),
      lo: 0, hi: 1.2, xlabel: T("A 的奖金率 b", "Bonus rate b on A"), markerX: s3.b, markerLabel: `b = ${s3.b.toFixed(2)}`, uid: P + "c3",
    });
    q(`#${P}chart3`).innerHTML = chartBlock(res, [["var(--orange)", T("单人合同的利润", "Profit, one agent does both")]].concat(s3.split ? [["var(--green)", T("拆分职务后的总利润", "Total profit after splitting the job")]] : []));
    const pct = (e) => Math.max(0, Math.min(100, e / 1.5 * 100)).toFixed(0) + "%";
    q(`#${P}barA`).style.width = pct(cur.eA); q(`#${P}barA-v`).textContent = f2(cur.eA);
    q(`#${P}barB`).style.width = pct(cur.eB); q(`#${P}barB-v`).textContent = f2(cur.eB);
    const log = [];
    log.push(`<div>${T("当前 b = ", "At b = ")}<b>${s3.b.toFixed(2)}</b>${T("：e_A = ", ": e_A = ")}<b>${f2(cur.eA)}</b>${T("，e_B = m − s·e_A = ", ", e_B = m − s·e_A = ")}<b>${f2(cur.eB)}</b>${T("；产出价值 ", "; value produced ")}<b>${f2(cur.V)}</b>${T("，期望工资（外部选择归零）", ", expected wage (outside option normalized to 0) ")}<b>${f2(cur.wage)}</b>${T("，利润 ", ", profit ")}<b>${f2(cur.profit)}</b></div>`);
    log.push(`<div class="ok">${T("最优奖金率 b* = ", "Optimal bonus rate b* = ")}<b>${f2(best.b)}</b>${T("（利润 ", " (profit ")}${f2(best.profit)}${T("）。若 B 不与 A 争夺注意力（s = 0），“为你能量化的东西付钱”会给出 b = ", "). If B did not compete with A (s = 0), “pay for what you measure” would give b = ")}<b>${f2(naive.b)}</b>${T("——在当前的 s 下用这个奖金率，利润只有 ", " — at the current s that rate yields profit ")}<b>${f2(profitAt(naive.b, s3).profit)}</b>${T("，B 的努力 ", ", with effort on B of ")}<b>${f2(effort(naive.b, s3.s, s3.m)[1])}</b>${T("。", ".")}</div>`);
    if (cur.eB <= 1e-9 && s3.b > 0) log.push(`<div class="bad">${T("任务 B 已经归零：奖金把全部注意力抽到了 A 上——钉子厂、富国银行、应试教育都停在这一格。", "Task B has hit zero: the bonus pulled all attention onto A — the nail factory, Wells Fargo and teaching to the test all live in this cell.")}</div>`);
    if (best.b < 0.03) log.push(`<div class="warn">${T("在这个替代性下，最优激励几乎是零：霍姆斯特姆–米尔格罗姆的“要么都强、要么都弱”——量不了 B，就别激励 A。", "At this substitutability the optimal incentive is essentially zero — Holmström–Milgrom's “all strong or all weak”: if you cannot measure B, do not reward A.")}</div>`);
    if (s3.split) log.push(`<div class="${sp.total > best.profit ? "ok" : "warn"}">${T("拆分职务：代理人 1 只做 A（奖金率 ", "Split job: agent 1 does only A (bonus rate ")}${f2(sp.bA.b)}${T("），代理人 2 在监督下做 B（努力 ", "), agent 2 does B under monitoring (effort ")}${f2(sp.bB.e)}${T("），扣掉监督成本后总利润 ", "); total profit net of monitoring ")}<b>${f2(sp.total)}</b>${sp.total > best.profit ? T("——高于单人合同的最优 " + f2(best.profit) + "：让每个人的工作“可量化程度一致”，是职务设计的核心。", " — above the one-agent optimum of " + f2(best.profit) + ": making each job uniformly measurable is the heart of job design.") : T("——低于单人合同的最优 " + f2(best.profit) + "：替代性低时，拆分只是多付一份外部选择和监督成本。", " — below the one-agent optimum of " + f2(best.profit) + ": with low substitutability, splitting just pays an extra outside option and the monitoring cost.")}</div>`);
    q(`#${P}log3`).innerHTML = log.join("");
    stats.bstar = best.b; paintStats();
  }

  // ---------- 标签切换 ----------
  root.querySelectorAll(`#${P}tabs button`).forEach((btn) => btn.addEventListener("click", () => {
    tab = +btn.dataset.tab;
    root.querySelectorAll(`#${P}tabs button`).forEach((b) => b.classList.toggle("on", b === btn));
    if (tab === 1) paintTab1(); else if (tab === 2) paintTab2(); else paintTab3();
  }));

  // 预热：把三个标签页的统计都算一遍，让统计行一开始就有数
  (function warm() {
    const base = solveContract(s1.fL, s1.fH, s1.c, s1.ubar);
    if (base) { stats.Ew = base.Ew; stats.rp = base.rp; }
    const sa = Math.sqrt(s2.sigC ** 2 + s2.sigI ** 2), sr = Math.sqrt(2) * s2.sigI;
    stats.Babs = [bonusFor(sa, s2.cost).B, bonusFor(sr, s2.cost).B];
    stats.bstar = bestB(s3, 0, 1.2).b;
  })();
  paintTab1();
}
