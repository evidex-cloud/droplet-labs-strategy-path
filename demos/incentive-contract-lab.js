// 交互演示：委托代理契约实验室——两种产出、两种努力的经典道德风险模型。
// 拖动概率 / 成本 / 外部选择 / 风险厌恶 / 噪声，亲手定 (w_低, w_高) 或一键求解次优合同，
// 看 IC、IR 是否成立，期望工资、风险溢价、委托人利润怎么变；再加上一个不可测的第二任务，看强激励为什么会反噬。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 状态 ----------
  const S = {
    pL: 0.4, pH: 0.8, c: 5, ub: 10, gamma: 0.5, yH: 100, yL: 20, noise: 0,
    wL: 5.6, wH: 19, multi: false, D: 40,
  };
  const B0 = 50; // 奖金差距达到 B0 时，代理人完全放弃不可测任务

  const fmt = (x, d = 2) => (!isFinite(x) ? "–" : Math.abs(x) < 1e-9 ? "0" : x.toFixed(d).replace(/\.?0+$/, ""));

  // ---------- 效用：在外部选择处校准的 CRRA（u(ub)=ub, u'(ub)=1；γ=0 风险中性，γ=0.5 即 √ 型）----------
  function u(w) {
    const g = S.gamma, b = S.ub;
    if (w < 0) return -1e9;
    if (g === 0) return w;
    if (Math.abs(g - 1) < 1e-9) return w <= 0 ? -1e9 : b + b * Math.log(w / b);
    if (w === 0 && g > 1) return -1e9;
    return b + Math.pow(b, g) * (Math.pow(w, 1 - g) - Math.pow(b, 1 - g)) / (1 - g);
  }
  function uinv(v) {
    const g = S.gamma, b = S.ub;
    if (g === 0) return v;
    if (Math.abs(g - 1) < 1e-9) return b * Math.exp((v - b) / b);
    const base = Math.pow(b, 1 - g) + (v - b) * (1 - g) / Math.pow(b, g);
    if (base < 0) return NaN; // 效用低到连 w = 0 都达不到（或高到无穷）
    return Math.pow(base, 1 / (1 - g));
  }
  // 观察到“高信号”的概率（噪声 ν：信号以概率 ν 被翻转）
  const qOf = (p) => p * (1 - 2 * S.noise) + S.noise;
  const Ey = (p) => p * S.yH + (1 - p) * S.yL;
  const multiLoss = (spread) => (S.multi ? S.D * Math.min(1, Math.max(0, spread) / B0) : 0);

  // ---------- 评估一份合同 ----------
  function evalContract(wL, wH) {
    const qH = qOf(S.pH), qL = qOf(S.pL);
    const uH = u(wH), uL = u(wL);
    const EU_H = qH * uH + (1 - qH) * uL - S.c;
    const EU_L = qL * uH + (1 - qL) * uL;
    const effortHigh = EU_H >= EU_L - 1e-9;
    const EU = effortHigh ? EU_H : EU_L;
    const accepts = EU >= S.ub - 1e-9;
    const q = effortHigh ? qH : qL, p = effortHigh ? S.pH : S.pL;
    const Ew = q * wH + (1 - q) * wL;
    const ce = uinv(EU + (effortHigh ? S.c : 0)); // 只看钱的确定性等价
    const rp = Ew - ce;
    const spread = wH - wL;
    const profit = accepts ? Ey(p) - Ew - multiLoss(spread) : NaN;
    return { qH, qL, uH, uL, EU_H, EU_L, effortHigh, accepts, Ew, ce, rp, spread, profit, Ey: Ey(p) };
  }

  // ---------- 第一最优 ----------
  function firstBest() {
    const wFB = uinv(S.ub + S.c); // 固定工资，努力可观察
    const profH = isFinite(wFB) ? Ey(S.pH) - wFB : -Infinity;
    const profL = Ey(S.pL) - S.ub;
    return profH >= profL ? { high: true, w: wFB, profit: profH, profL, profH } : { high: false, w: S.ub, profit: profL, profL, profH };
  }

  // ---------- 次优：诱导高努力的最便宜合同（解析 + 有限责任 w ≥ 0）----------
  function cheapestHigh() {
    const qH = qOf(S.pH), qL = qOf(S.pL), dq = qH - qL;
    if (dq <= 1e-9) return null;
    const gap = S.c / dq;                       // IC 要求的效用差距
    let uL = S.ub + S.c - qH * gap, uH = uL + gap; // IC 与 IR 同时绑住
    let wL = uinv(uL), wH = uinv(uH), rent = 0, note = "both";
    if (!isFinite(wL) || wL < 0) {
      // 有限责任：w_低 触底 0，IC 绑住；若 IR 仍成立则代理人拿租金，否则再拉高 w_高 让 IR 绑住
      wL = 0; const u0 = u(0);
      if (u0 <= -1e8) return null;
      uH = u0 + gap;
      const EU = qH * uH + (1 - qH) * u0 - S.c;
      if (EU >= S.ub) { rent = EU - S.ub; note = "ll-rent"; }
      else { uH = (S.ub + S.c - (1 - qH) * u0) / qH; note = "ll-ir"; }
      wH = uinv(uH);
    }
    if (!isFinite(wH) || wH > 100 * S.yH) return null;
    const r = evalContract(wL, wH);
    return { wL, wH, rent, note, ...r };
  }
  function secondBest() {
    const hi = cheapestHigh();
    const flat = { wL: S.ub, wH: S.ub, ...evalContract(S.ub, S.ub) }; // 固定工资 = 外部选择，接受低努力
    if (!hi || !(hi.profit >= flat.profit - 1e-9)) return { induce: false, best: flat, hi, flat };
    return { induce: true, best: hi, hi, flat };
  }

  // ---------- 利润 vs 奖金差距（给定差距 b，委托人选最小的可行 w_低）----------
  function profitAtSpread(b) {
    const maxW = Math.max(S.yH, S.ub * 3);
    let best = NaN;
    const N = 240;
    for (let i = 0; i <= N; i++) {
      const wL = (maxW * i) / N;
      const r = evalContract(wL, wL + b);
      if (!r.accepts) continue;
      if (!(best >= r.profit)) best = r.profit;
    }
    return best;
  }

  // ---------- UI ----------
  const slider = (id, label, min, max, step, val, hint) => `
    <div class="demo-block">
      <label class="demo-label">${label} <b id="ic-${id}-v">${fmt(val)}</b>${hint ? ` <span class="demo-meta">${hint}</span>` : ""}</label>
      <input class="demo-slider" type="range" id="ic-${id}" min="${min}" max="${max}" step="${step}" value="${val}" />
    </div>`;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧪 激励契约实验室：看不见努力，怎么给它定价", "🧪 Incentive contract lab: pricing effort you cannot see")}</div>

      <div class="demo-block">
        <label class="demo-label">${T("环境参数（代理人选择低/高努力；产出高或低；委托人只看得见产出信号）", "Environment (the agent picks low or high effort; output is high or low; the principal sees only the output signal)")}</label>
        <div class="demo-grid-3">
          ${slider("pL", T("低努力时高产出概率 p_低 =", "P(high output | low effort) p_L ="), 0, 0.95, 0.01, S.pL)}
          ${slider("pH", T("高努力时高产出概率 p_高 =", "P(high output | high effort) p_H ="), 0.05, 1, 0.01, S.pH)}
          ${slider("c", T("高努力的成本 c =", "Cost of high effort c ="), 0, 20, 0.5, S.c)}
          ${slider("ub", T("代理人的外部选择 =", "Agent's outside option ="), 1, 40, 0.5, S.ub)}
          ${slider("gamma", T("风险厌恶 γ =", "Risk aversion γ ="), 0, 2, 0.05, S.gamma, T("0 = 风险中性，0.5 = √ 型，1 = 对数", "0 = risk-neutral, 0.5 = square-root, 1 = log"))}
          ${slider("noise", T("信号噪声 ν =", "Signal noise ν ="), 0, 0.45, 0.01, S.noise, T("信号被翻转的概率", "probability the signal is flipped"))}
          ${slider("yH", T("高产出 =", "High output ="), 30, 300, 5, S.yH)}
          ${slider("yL", T("低产出 =", "Low output ="), 0, 100, 5, S.yL)}
        </div>
      </div>

      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("你的合同：低产出付 w_低，高产出付 w_高", "Your contract: pay w_low on low output, w_high on high output")}</label>
          ${slider("wL", T("w_低 =", "w_low ="), 0, 100, 0.01, S.wL)}
          ${slider("wH", T("w_高 =", "w_high ="), 0, 100, 0.01, S.wH)}
          <div class="demo-btns">
            <button class="demo-btn" id="ic-solve">${T("⚙ 求解次优合同", "⚙ Solve the second-best")}</button>
            <button class="demo-btn" id="ic-flat">${T("固定工资（不激励）", "Flat wage (no incentive)")}</button>
            <button class="demo-btn" id="ic-reset">${T("回到课文的数字", "Back to the lesson's numbers")}</button>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("两条约束（用当前合同逐项检验）", "The two constraints, checked against the current contract")}</label>
          <div class="demo-log" id="ic-log"></div>
        </div>
      </div>

      <div class="stat-row" id="ic-stats"></div>

      <div class="demo-block">
        <label class="demo-label">${T("三份合同对比", "Three contracts side by side")}</label>
        <div class="cmp-3" id="ic-cmp"></div>
      </div>

      <div class="demo-block">
        <div class="demo-row" style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between">
          <label class="demo-label" style="margin:0">${T("多任务：加入一个不可测的第二任务", "Multitasking: add a second, unmeasured task")}</label>
          <div class="demo-seg" id="ic-multi"><button data-v="0" class="on">${T("关", "Off")}</button><button data-v="1">${T("开", "On")}</button></div>
        </div>
        <div id="ic-multi-box" style="display:none">
          ${slider("D", T("第二任务对委托人的价值 D =", "Value of the unmeasured task to the principal D ="), 0, 80, 1, S.D, T("奖金差距越大，代理人越忽视它；差距达到 " + B0 + " 时完全放弃", "the wider the bonus spread, the more the agent neglects it; fully abandoned at a spread of " + B0))}
        </div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("委托人利润 vs 奖金差距 w_高 − w_低（每个差距下委托人都选最省钱的 w_低）", "Principal's profit vs bonus spread w_high − w_low (at each spread the principal picks the cheapest feasible w_low)")}</label>
        <div id="ic-chart"></div>
        <div class="demo-meta" id="ic-chart-note"></div>
      </div>

      <p class="demo-tip">${T(
        "先按“求解次优合同”，记下奖金差距与风险溢价。然后<strong>把风险厌恶 γ 往右拖</strong>：诱导高努力所需的奖金差距和它的代价（风险溢价）一路上升，直到“诱导努力”的利润跌破“固定工资、认了偷懒”的利润——曲线上的最优点会突然跳回差距 0。再拖噪声 ν，看信号越不能反映努力，激励越贵。最后打开多任务：同样的奖金差距现在还要付出第二任务被忽视的代价，强激励开始反噬。",
        "Press “Solve the second-best” and note the bonus spread and the risk premium. Then <strong>drag risk aversion γ to the right</strong>: the spread needed to induce high effort — and its price, the risk premium — climb until inducing effort earns less than “flat wage, accept shirking,” and the optimum on the curve jumps back to a spread of 0. Next drag the noise ν: the less the signal reflects effort, the more incentives cost. Finally switch multitasking on: the same bonus spread now also pays for the neglected second task, and strong incentives start to backfire."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#ic-" + id);

  // ---------- 渲染 ----------
  function paintLog(r) {
    const qH = r.qH, qL = r.qL;
    const lines = [];
    const eff = T("努力", "effort");
    const icL = `${fmt(qH)}·u(${fmt(S.wH)}) + ${fmt(1 - qH)}·u(${fmt(S.wL)}) − ${fmt(S.c)} = <b>${fmt(r.EU_H)}</b>`;
    const icR = `${fmt(qL)}·u(${fmt(S.wH)}) + ${fmt(1 - qL)}·u(${fmt(S.wL)}) = <b>${fmt(r.EU_L)}</b>`;
    lines.push(`<div class="${r.effortHigh ? "ok" : "bad"}">${T("激励相容 IC：", "Incentive compatibility (IC): ")}${icL} ${r.effortHigh ? "≥" : "&lt;"} ${icR} ${r.effortHigh ? "✓" : "✗"}${T("——代理人选择", " — the agent chooses ")}<b>${r.effortHigh ? T("高努力", "high effort") : T("低努力", "low effort")}</b>${T("。", ".")}</div>`);
    const EU = r.effortHigh ? r.EU_H : r.EU_L;
    lines.push(`<div class="${r.accepts ? "ok" : "bad"}">${T("参与约束 IR：", "Participation (IR): ")}${T("所选努力下的期望效用", "expected utility at the chosen effort")} <b>${fmt(EU)}</b> ${r.accepts ? "≥" : "&lt;"} u(${T("外部选择", "outside option")}) = <b>${fmt(S.ub)}</b> ${r.accepts ? "✓" : "✗"}${r.accepts ? T("——代理人接受合同。", " — the agent accepts.") : T("——代理人拒签，走人。", " — the agent walks away.")}</div>`);
    if (S.noise > 0) lines.push(`<div class="warn">${T("噪声让“看见高信号”的概率变成", "Noise turns the probability of seeing a high signal into")} q_${T("高", "H")} = ${fmt(qH)}、q_${T("低", "L")} = ${fmt(qL)}${T("：努力对信号的影响只剩", "; effort now moves the signal by only")} Δq = ${fmt(qH - qL)}${T("。", ".")}</div>`);
    if (S.gamma === 0) lines.push(`<div>${T("γ = 0：代理人风险中性。任何差距 ≥ c/Δq = ", "γ = 0: the agent is risk-neutral. Any spread ≥ c/Δq = ")}<b>${fmt(S.c / Math.max(1e-9, qH - qL))}</b>${T(" 都能诱导努力，且没有风险溢价——若允许负工资，“把公司卖给代理人”就是第一最优。", " induces effort with zero risk premium — and if negative wages were allowed, “selling the firm to the agent” would be first-best.")}</div>`);
    if (S.multi && r.spread > 0) lines.push(`<div class="warn">${T("多任务：奖金差距 ", "Multitasking: a spread of ")}${fmt(r.spread)}${T(" 让代理人忽视第二任务的 ", " makes the agent neglect ")}${fmt(100 * Math.min(1, r.spread / B0), 0)}%${T("，委托人为此损失 ", " of the second task, costing the principal ")}${fmt(multiLoss(r.spread))}${T("。", ".")}</div>`);
    $("log").innerHTML = lines.join("");
  }

  function stat(k, v, cls = "") { return `<div class="stat"><div class="k">${k}</div><div class="v ${cls}">${v}</div></div>`; }

  function paintStats(r) {
    $("stats").innerHTML = [
      stat(T("代理人选择", "Agent's choice"), !r.accepts ? T("拒签", "rejects") : r.effortHigh ? T("高努力", "high effort") : T("低努力", "low effort"), !r.accepts ? "neg" : r.effortHigh ? "pos" : ""),
      stat(T("期望工资", "Expected wage"), fmt(r.Ew), "acc"),
      stat(T("确定性等价", "Certainty equivalent"), fmt(r.ce)),
      stat(T("风险溢价", "Risk premium"), fmt(r.rp), r.rp > 0.005 ? "neg" : ""),
      stat(T("期望产出", "Expected output"), fmt(r.Ey)),
      stat(T("委托人利润", "Principal's profit"), r.accepts ? fmt(r.profit) : "–", r.accepts && r.profit > 0 ? "pos" : "neg"),
    ].join("");
  }

  function cell(title, body, cls = "") { return `<div class="cmp-cell ${cls}"><h5>${title}</h5>${body}</div>`; }
  function paintCmp(r, fb, sb) {
    const row = (k, v) => `<div style="display:flex;justify-content:space-between;gap:8px;font-size:13px;margin:3px 0"><span style="color:var(--muted)">${k}</span><b>${v}</b></div>`;
    const fbBody = fb.high
      ? row(T("合同", "Contract"), T("固定工资 ", "flat wage ") + fmt(fb.w)) + row(T("努力", "Effort"), T("高（写进合同）", "high (in the contract)")) + row(T("风险溢价", "Risk premium"), "0") + row(T("利润", "Profit"), fmt(fb.profit))
      : row(T("合同", "Contract"), T("固定工资 ", "flat wage ") + fmt(fb.w)) + row(T("努力", "Effort"), T("低——努力不值这个价", "low — effort isn't worth its cost")) + row(T("利润", "Profit"), fmt(fb.profit));
    const b = sb.best;
    const sbBody = sb.induce
      ? row("w_" + T("低", "low") + " / w_" + T("高", "high"), fmt(b.wL) + " / " + fmt(b.wH)) + row(T("奖金差距", "Spread"), fmt(b.spread)) + row(T("期望工资", "Expected wage"), fmt(b.Ew)) + row(T("风险溢价", "Risk premium"), fmt(b.rp)) + (b.rent > 0 ? row(T("有限责任租金", "Limited-liability rent"), fmt(b.rent)) : "") + row(T("利润", "Profit"), fmt(b.profit))
      : row(T("合同", "Contract"), T("固定工资 ", "flat wage ") + fmt(b.wL)) + row(T("努力", "Effort"), T("低——激励太贵，放弃", "low — incentives too expensive")) + (sb.hi ? row(T("若硬要诱导努力", "If effort were induced anyway"), T("利润 ", "profit ") + fmt(sb.hi.profit)) : "") + row(T("利润", "Profit"), fmt(b.profit));
    const curBody = row("w_" + T("低", "low") + " / w_" + T("高", "high"), fmt(S.wL) + " / " + fmt(S.wH)) + row(T("代理人", "Agent"), !r.accepts ? T("拒签", "rejects") : r.effortHigh ? T("高努力", "high effort") : T("低努力", "low effort")) + row(T("风险溢价", "Risk premium"), fmt(r.rp)) + row(T("利润", "Profit"), r.accepts ? fmt(r.profit) : "–");
    const gapTxt = (fb.profit - (sb.best.profit)) > 0.005 ? row(T("道德风险的代价", "Cost of moral hazard"), fmt(fb.profit - sb.best.profit)) : "";
    $("cmp").innerHTML =
      cell(T("① 第一最优（努力可观察）", "① First-best (effort observable)"), fbBody, "cold") +
      cell(T("② 你的合同", "② Your contract"), curBody) +
      cell(T("③ 次优（最优的可行合同）", "③ Second-best (best feasible contract)"), sbBody + gapTxt, "hl");
  }

  function paintChart(sb) {
    const bStar = sb.induce ? sb.best.spread : (sb.hi ? sb.hi.spread : 20);
    const hi = Math.max(20, Math.min(S.yH - S.yL + 10, Math.ceil(Math.max(bStar * 2.2, 30))));
    const flatProfit = sb.flat.profit;
    const res = lineChart({
      fns: [
        { f: (b) => profitAtSpread(b), cls: "line" },
        { f: () => flatProfit, cls: "line2" },
      ],
      lo: 0, hi, samples: 160, xlabel: T("奖金差距 w_高 − w_低", "bonus spread w_high − w_low"),
      markerX: sb.induce ? bStar : 0, markerLabel: sb.induce ? T("最优差距 ", "optimal spread ") + fmt(bStar) : T("最优：差距 0", "optimum: spread 0"), forceZero: true, uid: "ic",
    });
    $("chart").innerHTML = chartBlock(res, [["var(--orange)", T("委托人利润（最省钱的可行 w_低）", "principal's profit (cheapest feasible w_low)")], ["var(--blue)", T("固定工资、接受低努力", "flat wage, accept low effort")]]);
    $("chart-note").textContent = sb.induce
      ? T("曲线在最优差距处跳起——刚好够让代理人选高努力；再往右，IC 松了、IR 仍绑住，多出来的差距只是白白加风险（多任务时还加上第二任务的损失）。", "The curve jumps up at the optimal spread — just enough to make the agent choose high effort; to the right IC is slack while IR still binds, so extra spread only adds risk (and, with multitasking, the loss on the second task).")
      : T("此时诱导高努力的任何合同都不如固定工资：激励的价格（风险溢价 + 第二任务损失）超过了努力多带来的产出。", "Right now no effort-inducing contract beats a flat wage: the price of incentives (risk premium + second-task loss) exceeds the extra output effort brings.");
  }

  function paint() {
    const r = evalContract(S.wL, S.wH);
    const fb = firstBest();
    const sb = secondBest();
    paintLog(r); paintStats(r); paintCmp(r, fb, sb); paintChart(sb);
  }

  // ---------- 事件 ----------
  const bind = (id, key, after) => {
    const el = $(id);
    el.addEventListener("input", () => {
      S[key] = +el.value; $(id + "-v").textContent = fmt(S[key]);
      if (after) after();
      paint();
    });
  };
  bind("pL", "pL", () => { if (S.pH <= S.pL) { S.pH = Math.min(1, S.pL + 0.05); $("pH").value = S.pH; $("pH-v").textContent = fmt(S.pH); } });
  bind("pH", "pH", () => { if (S.pL >= S.pH) { S.pL = Math.max(0, S.pH - 0.05); $("pL").value = S.pL; $("pL-v").textContent = fmt(S.pL); } });
  bind("c", "c"); bind("ub", "ub"); bind("gamma", "gamma"); bind("noise", "noise");
  bind("yH", "yH", () => { if (S.yL >= S.yH) { S.yL = Math.max(0, S.yH - 5); $("yL").value = S.yL; $("yL-v").textContent = fmt(S.yL); } });
  bind("yL", "yL", () => { if (S.yH <= S.yL) { S.yH = S.yL + 5; $("yH").value = S.yH; $("yH-v").textContent = fmt(S.yH); } });
  bind("wL", "wL"); bind("wH", "wH"); bind("D", "D");

  const setW = (wL, wH) => {
    S.wL = Math.max(0, Math.min(100, Math.round(wL * 100) / 100)); S.wH = Math.max(0, Math.min(100, Math.round(wH * 100) / 100));
    $("wL").value = S.wL; $("wH").value = S.wH; $("wL-v").textContent = fmt(S.wL); $("wH-v").textContent = fmt(S.wH);
  };
  // 把解析解落到 0.01 的滑块刻度上，同时保证 IC/IR 仍然成立（w_低 向下取、w_高 向上取，必要时再抬一点 w_高）
  const snapFeasible = (wL, wH, wantHigh) => {
    let a = Math.floor(wL * 100) / 100, b = Math.ceil(wH * 100) / 100;
    for (let k = 0; k < 20; k++) {
      const r = evalContract(a, b);
      if (r.accepts && (!wantHigh || r.effortHigh)) break;
      b = Math.round((b + 0.01) * 100) / 100;
    }
    return [a, b];
  };
  $("solve").addEventListener("click", () => {
    const sb = secondBest();
    const [a, b] = sb.induce ? snapFeasible(sb.best.wL, sb.best.wH, true) : [sb.best.wL, sb.best.wH];
    setW(a, b); paint();
  });
  $("flat").addEventListener("click", () => { setW(S.ub, S.ub); paint(); });
  $("reset").addEventListener("click", () => {
    Object.assign(S, { pL: 0.4, pH: 0.8, c: 5, ub: 10, gamma: 0.5, yH: 100, yL: 20, noise: 0, D: 40 });
    for (const k of ["pL", "pH", "c", "ub", "gamma", "yH", "yL", "noise", "D"]) { $(k).value = S[k]; $(k + "-v").textContent = fmt(S[k]); }
    setW(5.6, 19); paint();
  });
  root.querySelectorAll("#ic-multi button").forEach((b) => b.addEventListener("click", () => {
    S.multi = b.dataset.v === "1";
    root.querySelectorAll("#ic-multi button").forEach((x) => x.classList.toggle("on", x === b));
    $("multi-box").style.display = S.multi ? "" : "none";
    paint();
  }));

  paint();
}
