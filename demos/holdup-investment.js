// 交互演示：敲竹杠沙盘——一个供应商要不要做专用性投资？事后按讨价还价分蛋糕，所有权改变威胁点；
// 双边投资面板展示 GHM 的核心权衡：把资产给一方会提高它的投资、压低另一方的投资；再加三种“所有权之外”的解法。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 状态 ----------
  const S = {
    I: 35,        // 供应商的投资成本
    dV: 60,       // 投资带来的价值增量
    s: 0.3,       // 投资的外部价值份额（0 = 完全专用）
    alpha: 0.5,   // 供应商的讨价还价力
    omega: 0.5,   // 所有者独自能实现的价值份额（剩余控制权的“牙齿”）
    regime: "joint",   // supplier / buyer / joint / integrated
    embedded: true,    // 投资是否嵌在资产里（所有者能拿走对方投资的一部分）
    IB: 30, dVB: 50,   // 买方投资
    ltc: false, rep: false, multi: false,
  };
  const INT_ALPHA = 0.5;   // 一体化后供应商讨价还价力的折扣
  const INT_COST = 0.10;   // 一体化的官僚成本（占实现价值的比例）
  const LTC_LOSS = 0.15;   // 固定价格契约的僵化损失
  const REP_F = 20;        // 声誉：赖账方未来的损失
  const MH_GAIN = 0.4, MH_COST = 0.10; // 多归属：外部份额 +0.4，成本占 ΔV 的 10%

  const REG = {
    supplier: T("供应商所有", "Supplier owns"),
    buyer: T("买方所有", "Buyer owns"),
    joint: T("共同所有", "Joint ownership"),
    integrated: T("纵向一体化", "Integrated"),
  };
  const fmt = (x, d = 1) => (Number.isInteger(x) ? String(x) : (+x).toFixed(d).replace(/\.?0+$/, ""));
  const pct = (x) => Math.round(x * 100) + "%";

  // ---------- 核心计算 ----------
  // 返回某个所有权体制下，双方各自投资的“边际回报份额”与投资决策、总剩余
  function evalRegime(regime) {
    const oS = regime === "supplier" ? 1 : 0;
    const oB = regime === "buyer" || regime === "integrated" ? 1 : 0;
    const alphaS = regime === "integrated" ? S.alpha * INT_ALPHA : S.alpha;
    let s = S.s;
    if (regime === "integrated") s = 0; // 雇员带不走
    if (S.multi) s = Math.min(1, s + MH_GAIN);
    const om = S.omega;
    const cap = S.embedded ? om : 0; // 所有者能拿走对方投资的份额
    // 威胁点份额
    const tSS = oS ? Math.min(1, s + om) : s;   // 供应商独自从自己投资里拿到
    const tBS = oB ? cap : 0;                    // 买方独自从供应商投资里拿到
    const tBB = oB ? om : 0;                     // 买方独自从自己投资里拿到
    const tSB = oS ? cap : 0;                    // 供应商独自从买方投资里拿到
    let rS = tSS + alphaS * Math.max(0, 1 - tSS - tBS);
    let rB = tBB + (1 - alphaS) * Math.max(0, 1 - tBB - tSB);
    rS = Math.min(1, rS); rB = Math.min(1, rB);
    // 解法
    let retS = rS * S.dV, retB = rB * S.dVB;
    if (S.ltc) { retS = S.dV; retB = S.dVB; }
    if (S.rep) { retS = Math.min(S.dV, retS + REP_F); retB = Math.min(S.dVB, retB + REP_F); }
    const investS = retS >= S.I, investB = retB >= S.IB;
    let surplus = (investS ? S.dV - S.I : 0) + (investB ? S.dVB - S.IB : 0);
    const realized = (investS ? S.dV : 0) + (investB ? S.dVB : 0);
    let frictions = 0;
    if (regime === "integrated") frictions += INT_COST * realized;
    if (S.ltc) frictions += LTC_LOSS * realized;
    if (S.multi) frictions += MH_COST * (investS ? S.dV : 0);
    surplus -= frictions;
    return { regime, rS, rB, retS, retB, investS, investB, surplus, frictions, tSS, tBS, tBB, tSB, alphaS };
  }
  const firstBest = () => Math.max(0, S.dV - S.I) + Math.max(0, S.dVB - S.IB);
  const firstBestOne = () => Math.max(0, S.dV - S.I);

  // ---------- DOM ----------
  const slider = (id, label, min, max, step, val, note) => `
    <div class="demo-row">
      <label class="demo-label">${label} <b id="hu-${id}-v">${fmt(val, 2)}</b>${note ? `<span class="demo-meta"> · ${note}</span>` : ""}</label>
      <input class="demo-slider" type="range" id="hu-${id}" min="${min}" max="${max}" step="${step}" value="${val}" />
    </div>`;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🔧 敲竹杠沙盘：谁拥有资产，谁才敢投资", "🔧 The hold-up sandbox: whoever owns the asset dares to invest")}</div>

      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("供应商的专用性投资", "The supplier's specific investment")}</label>
          ${slider("I", T("投资成本 I =", "Investment cost I ="), 0, 80, 1, S.I)}
          ${slider("dV", T("投资带来的价值增量 ΔV =", "Value created by investing ΔV ="), 10, 120, 1, S.dV)}
          ${slider("s", T("外部价值份额 s（0 = 完全专用）=", "Outside value share s (0 = fully specific) ="), 0, 1, 0.05, S.s)}
          ${slider("alpha", T("供应商的讨价还价力 α =", "Supplier's bargaining power α ="), 0, 1, 0.05, S.alpha)}
          ${slider("omega", T("所有者独自能实现的份额 ω =", "What the owner can realize alone ω ="), 0, 1, 0.05, S.omega, T("剩余控制权的“牙齿”", "the teeth of residual control"))}
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("所有权体制（谁掌握剩余控制权）", "Ownership regime (who holds residual control)")}</label>
          <div class="demo-seg" id="hu-regime">
            ${Object.entries(REG).map(([k, v]) => `<button data-v="${k}" class="${k === S.regime ? "on" : ""}">${v}</button>`).join("")}
          </div>
          <div class="demo-row" style="margin-top:10px">
            <label class="demo-label">${T("投资的类型", "Type of investment")}</label>
            <div class="demo-seg" id="hu-type">
              <button data-v="1" class="on">${T("嵌在资产里（所有者能拿走一部分）", "Embedded in the asset (owner captures part)")}</button>
              <button data-v="0">${T("人力资本（离开人就没用）", "Human capital (useless without the person)")}</button>
            </div>
          </div>
          <div class="demo-row" style="margin-top:10px">
            <label class="demo-label">${T("所有权之外的解法", "Solutions beyond ownership")}</label>
            <div class="demo-btns">
              <button class="demo-btn" id="hu-ltc">${T("长期固定价格契约", "Long-term fixed-price contract")}</button>
              <button class="demo-btn" id="hu-rep">${T("声誉（赖账损失 " + REP_F + "）", "Reputation (reneging costs " + REP_F + ")")}</button>
              <button class="demo-btn" id="hu-multi">${T("多归属（s + 0.4）", "Multi-homing (s + 0.4)")}</button>
            </div>
          </div>
          <div class="demo-log" id="hu-log"></div>
        </div>
      </div>

      <div class="stat-row" id="hu-stats"></div>

      <div class="demo-block">
        <label class="demo-label">${T("供应商的投资回报 vs 讨价还价力 α（当前所有权体制；红线 = 投资成本）", "Supplier's return vs bargaining power α (current regime; red line = investment cost)")}</label>
        <div id="hu-chart"></div>
        <div class="demo-meta" id="hu-chart-note"></div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("双边投资：买方也要投资——GHM 的权衡", "Two-sided investment: the buyer invests too — the GHM trade-off")}</label>
        <div class="demo-grid">
          ${slider("IB", T("买方的投资成本 I_B =", "Buyer's investment cost I_B ="), 0, 80, 1, S.IB)}
          ${slider("dVB", T("买方投资的价值增量 ΔV_B =", "Value created by the buyer ΔV_B ="), 10, 120, 1, S.dVB)}
        </div>
        <div class="cmp" id="hu-cmp"></div>
        <div class="demo-meta" id="hu-cmp-note"></div>
      </div>

      <p class="demo-tip">${T(
        "默认 α = 0.5：供应商每创造 1 块钱，事后只分到一半。<strong>把外部价值份额 s 拖到 0（完全专用），看供应商停止投资</strong>——投资本身有效率（ΔV > I），但私人回报被砍了一半。然后把所有权切到“供应商所有”：它的威胁点变高，又投了；再看下面的双边面板——买方的回报同时缩水，买方停止投资。切到“人力资本”类型，会发现共同所有被单方所有弱占优（哈特–穆尔 1990）。所有权是一个旋钮，不是修理工具：四种体制里没有一种能达到第一最优，只能选损失最小的那个。",
        "At the default α = 0.5 the supplier keeps only half of every dollar it creates. <strong>Drag the outside value share s to 0 (fully specific) and watch the supplier stop investing</strong> — the investment is efficient (ΔV > I) but its private return has been cut in half. Now switch ownership to “Supplier owns”: the supplier's threat point rises and it invests again; then look at the two-sided panel — the buyer's return shrinks at the same time and the buyer stops investing. Switch the investment type to “human capital” and joint ownership becomes weakly dominated by single ownership (Hart–Moore 1990). Ownership is a dial, not a fix: none of the four regimes reaches first-best; you can only pick the one that loses least."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#hu-" + id);
  const stat = (k, v, cls = "") => `<div class="stat"><div class="k">${k}</div><div class="v ${cls}">${v}</div></div>`;

  // ---------- 渲染 ----------
  function paintLog(r) {
    const lines = [];
    const regime = REG[r.regime];
    lines.push(`<div>${T("体制", "Regime")}${T("：", ": ")}<b>${regime}</b>${T("。供应商独自能从自己的投资拿到 ", ". Alone, the supplier keeps ")}<b>${pct(r.tSS)}</b>${T("·ΔV，买方独自能从供应商的投资拿到 ", "·ΔV of its own investment; alone, the buyer keeps ")}<b>${pct(r.tBS)}</b>${T("·ΔV。", "·ΔV of it.")}</div>`);
    lines.push(`<div>${T("事后纳什讨价还价：供应商回报 = 威胁点 + α × 剩余 = ", "Ex post Nash bargaining: supplier's return = threat point + α × surplus = ")}${fmt(r.tSS * S.dV)} + ${fmt(r.alphaS, 2)} × (${fmt(S.dV)} − ${fmt(r.tSS * S.dV)} − ${fmt(r.tBS * S.dV)}) = <b>${fmt(r.rS * S.dV)}</b>${T("，即每 1 块钱 ΔV 里的 ", ", i.e. ")}<b>${pct(r.rS)}</b>${T("。", " of every dollar of ΔV.")}</div>`);
    if (S.ltc) lines.push(`<div class="warn">${T("长期固定价格契约：价格事先写死，供应商拿到全部 ΔV——但契约无法随状态调整，僵化损失 = ", "Long-term fixed-price contract: the price is locked in and the supplier keeps all of ΔV — but the contract cannot adapt to the state, rigidity loss = ")}${Math.round(LTC_LOSS * 100)}%${T(" 的实现价值。", " of realized value.")}</div>`);
    if (S.rep) lines.push(`<div class="warn">${T("声誉：买方若压价，未来损失 ", "Reputation: if the buyer squeezes, it loses ")}${REP_F}${T("（阶段 3.1 的未来的影子），所以最多只能压到 ΔV − ", " in the future (the shadow of the future), so it can squeeze the supplier at most down to ΔV − ")}${REP_F}${T(" 之上。", ".")}</div>`);
    if (S.multi) lines.push(`<div class="warn">${T("多归属：投资可以搬到第二个买方，外部份额 +", "Multi-homing: the investment can move to a second buyer, outside share +")}${MH_GAIN}${T("，代价是 ", ", at a cost of ")}${Math.round(MH_COST * 100)}%${T(" 的 ΔV（兼容两套接口）。", " of ΔV (supporting two interfaces).")}</div>`);
    if (r.regime === "integrated") lines.push(`<div class="warn">${T("一体化：供应商成了雇员，讨价还价力 × ", "Integration: the supplier is now an employee, bargaining power × ")}${INT_ALPHA}${T("，带不走投资（s = 0），公司多付 ", ", cannot take the investment elsewhere (s = 0), and the firm pays ")}${Math.round(INT_COST * 100)}%${T(" 的官僚成本（阶段 10.4）。", " in bureaucratic cost.")}</div>`);
    lines.push(`<div class="${r.investS ? "ok" : "bad"}">${T("投资决策：回报 ", "Investment decision: return ")}<b>${fmt(r.retS)}</b> ${r.investS ? "≥" : "&lt;"} ${T("成本", "cost")} <b>${fmt(S.I)}</b> → ${r.investS ? T("投资 ✓", "invest ✓") : T("不投资 ✗", "no investment ✗")}${!r.investS && S.dV > S.I ? T("——尽管投资有效率（ΔV − I = " + fmt(S.dV - S.I) + " > 0）。这就是敲竹杠造成的投资不足。", " — even though it is efficient (ΔV − I = " + fmt(S.dV - S.I) + " > 0). This is hold-up-induced underinvestment.") : ""}</div>`);
    $("log").innerHTML = lines.join("");
  }

  function paintStats(r, all) {
    const fb = firstBestOne();
    const oneSided = (r.investS ? S.dV - S.I : 0) - (r.regime === "integrated" && r.investS ? INT_COST * S.dV : 0) - (S.ltc && r.investS ? LTC_LOSS * S.dV : 0) - (S.multi && r.investS ? MH_COST * S.dV : 0);
    const best = all.reduce((a, b) => (b.surplus > a.surplus ? b : a), all[0]);
    $("stats").innerHTML = [
      stat(T("供应商的边际份额", "Supplier's marginal share"), pct(r.rS), "acc"),
      stat(T("净回报（回报 − 成本）", "Net return (return − cost)"), fmt(r.retS - S.I), r.retS - S.I >= 0 ? "pos" : "neg"),
      stat(T("投资？", "Invest?"), r.investS ? T("是", "Yes") : T("否", "No"), r.investS ? "pos" : "neg"),
      stat(T("单边剩余 / 第一最优", "One-sided surplus / first-best"), `${fmt(oneSided)} / ${fmt(fb)}`, oneSided >= fb - 1e-9 ? "pos" : "neg"),
      stat(T("双边最优体制", "Best regime (two-sided)"), REG[best.regime], "acc"),
    ].join("");
  }

  function paintChart(r) {
    // 供应商回报关于 α 的函数（其它参数不变）
    const saved = S.alpha;
    const retAt = (a) => { S.alpha = a; const q = evalRegime(S.regime); S.alpha = saved; return q.retS; };
    const f = (a) => retAt(a);
    // 找盈亏平衡 α*
    let star = null;
    for (let i = 0; i <= 200; i++) { const a = i / 200; if (f(a) >= S.I) { star = a; break; } }
    const res = lineChart({
      fns: [{ f, cls: "line" }, { f: () => S.I, cls: "line3" }],
      lo: 0, hi: 1, xlabel: "α", forceZero: true, uid: "hu",
      markerX: star, markerLabel: star != null ? T("盈亏平衡 α* = " + fmt(star, 2), "break-even α* = " + fmt(star, 2)) : undefined,
    });
    $("chart").innerHTML = chartBlock(res, [["var(--orange)", T("供应商回报", "Supplier's return")], ["var(--red)", T("投资成本 I", "Investment cost I")]]);
    $("chart-note").textContent = star == null
      ? T("在这个体制下，无论讨价还价力多大，供应商的回报都够不到成本——要么改所有权，要么换解法。", "Under this regime no bargaining power is enough to cover the cost — change ownership, or change the remedy.")
      : (star === 0 ? T("威胁点已经覆盖了成本：哪怕 α = 0 供应商也会投资。", "The threat point alone covers the cost: the supplier invests even at α = 0.")
        : T("α 低于 " + fmt(star, 2) + " 时供应商不投资。讨价还价力越低、专用性越强，投资不足越严重。", "Below α = " + fmt(star, 2) + " the supplier does not invest. The lower its bargaining power and the more specific the asset, the worse the underinvestment."));
  }

  function paintCmp(all) {
    const fb = firstBest();
    const best = all.reduce((a, b) => (b.surplus > a.surplus ? b : a), all[0]);
    const mark = (ok) => ok ? `<span class="pill ok">${T("投", "invests")}</span>` : `<span class="pill bad">${T("不投", "no")}</span>`;
    $("cmp").innerHTML = all.map((q) => `
      <div class="cmp-cell ${q.regime === best.regime ? "hl" : ""}${q.regime === S.regime ? " cold" : ""}">
        <h5>${REG[q.regime]}${q.regime === best.regime ? T(" · 最优", " · best") : ""}${q.regime === S.regime ? T(" · 当前", " · current") : ""}</h5>
        <div class="demo-out-sm">${T("供应商份额 ", "Supplier share ")}<b>${pct(q.rS)}</b> → ${fmt(q.retS)} vs ${fmt(S.I)} ${mark(q.investS)}</div>
        <div class="demo-out-sm">${T("买方份额 ", "Buyer share ")}<b>${pct(q.rB)}</b> → ${fmt(q.retB)} vs ${fmt(S.IB)} ${mark(q.investB)}</div>
        <div class="demo-out-sm">${T("总剩余 ", "Total surplus ")}<b>${fmt(q.surplus)}</b>${q.frictions > 0 ? T("（含摩擦 −" + fmt(q.frictions) + "）", " (incl. frictions −" + fmt(q.frictions) + ")") : ""}</div>
      </div>`).join("");
    const gap = fb - best.surplus;
    $("cmp-note").textContent = T(
      "第一最优 = " + fmt(fb) + "（两个投资只要 ΔV > I 就都该做）。最优体制 " + REG[best.regime] + " 达到 " + fmt(best.surplus) + (gap > 1e-9 ? "，仍差 " + fmt(gap) + "：所有权只能把资产给“投资更要紧”的那一方。" : "，恰好达到第一最优。"),
      "First-best = " + fmt(fb) + " (both investments should happen whenever ΔV > I). The best regime, " + REG[best.regime] + ", reaches " + fmt(best.surplus) + (gap > 1e-9 ? ", still " + fmt(gap) + " short: ownership can only hand the asset to the side whose investment matters more." : ", exactly first-best.")
    );
  }

  function paint() {
    const all = ["supplier", "buyer", "joint", "integrated"].map(evalRegime);
    const r = all.find((q) => q.regime === S.regime);
    paintLog(r);
    paintStats(r, all);
    paintChart(r);
    paintCmp(all);
  }

  // ---------- 事件 ----------
  for (const id of ["I", "dV", "s", "alpha", "omega", "IB", "dVB"]) {
    $(id).addEventListener("input", (e) => { S[id] = +e.target.value; $(id + "-v").textContent = fmt(S[id], 2); paint(); });
  }
  $("regime").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    S.regime = b.dataset.v;
    $("regime").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    paint();
  }));
  $("type").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    S.embedded = b.dataset.v === "1";
    $("type").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    paint();
  }));
  const toggle = (id, key) => $(id).addEventListener("click", () => { S[key] = !S[key]; $(id).classList.toggle("active", S[key]); paint(); });
  toggle("ltc", "ltc"); toggle("rep", "rep"); toggle("multi", "multi");
  paint();
}
