// 交互演示：行为博弈论实验室——
// 标签 1「选美博弈」：p 滑块 + L0–L4 人群比例（或认知层级的泊松 τ），算每级的猜测、全体平均、目标数、哪一级赢，以及你自己的猜测离目标多远；
// 标签 2「量子反应均衡」：可编辑 2×2 矩阵 + λ 滑块，用二分法解 logit QRE，画 QRE 混合概率随 λ 收敛到纳什的曲线；
// 标签 3「旅行者困境」：奖惩 R 滑块，在 80–200 的报价格点上迭代离散 logit 不动点，对比纳什（80）与实验室均值（示意）。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  const f2 = (x) => x.toFixed(2);
  const sig = (x) => 1 / (1 + Math.exp(-x));

  // ---------- 状态 ----------
  let tab = "bc";
  let p = 0.67;
  let shares = [30, 35, 25, 8, 2]; // L0..L4 原始权重（默认接近纳格尔 1995 的首轮分布：平均约 34，目标约 23）
  let useCH = false, tau = 1.5;
  let myGuess = 33;
  let M = [[8, 1], [1, 2], [1, 2], [2, 1]]; // idx = r*2+c → [row, col]
  let lam = 1;
  let R = 5, lamTD = 0.1;

  const lv = (k) => "L" + k;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧠 行为博弈论实验室：人推几步、噪声多大", "🧠 The behavioral game theory lab: how many steps, how much noise")}</div>
      <div class="demo-row">
        <div class="demo-seg" id="bc-tabs">
          <button data-v="bc" class="on">${T("选美博弈", "Beauty contest")}</button>
          <button data-v="qre">${T("量子反应均衡", "QRE")}</button>
          <button data-v="td">${T("旅行者困境", "Traveler's dilemma")}</button>
        </div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("全体平均猜测", "Population average")}</div><div class="v" id="bc-s-avg">–</div></div>
        <div class="stat"><div class="k">${T("获胜猜测（哪一级赢）", "Winning guess (which level)")}</div><div class="v acc" id="bc-s-win">–</div></div>
        <div class="stat"><div class="k">${T("QRE 混合（行选上 / 列选左）", "QRE mix (Row Top / Col Left)")}</div><div class="v" id="bc-s-qre">–</div></div>
        <div class="stat"><div class="k">${T("旅行者困境 QRE 预测", "Traveler's dilemma QRE claim")}</div><div class="v" id="bc-s-td">–</div></div>
      </div>

      <div id="bc-pane-bc">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("目标 = p × 平均，p =", "Target = p × average, p =")} <b id="bc-p-v">${f2(p)}</b></label>
            <input class="demo-slider" type="range" min="0.5" max="0.9" step="0.01" value="${p}" id="bc-p" />
            <label class="demo-check" style="display:block;margin-top:10px"><input type="checkbox" id="bc-ch" /> ${T("认知层级模式：用泊松(τ) 代替手动比例，每级对下面各级的归一化混合做最优反应", "Cognitive hierarchy: replace the manual shares with Poisson(τ); each level best-responds to the normalized mix of lower levels")}</label>
            <div id="bc-tau-box" style="display:none">
              <label class="demo-label">${T("平均层级 τ =", "Average level τ =")} <b id="bc-tau-v">${f2(tau)}</b></label>
              <input class="demo-slider" type="range" min="0.3" max="3.5" step="0.05" value="${tau}" id="bc-tau" />
            </div>
            <div id="bc-shares-box">
              <label class="demo-label">${T("人群比例（相对权重，自动归一化）", "Population shares (relative weights, auto-normalized)")}</label>
              ${shares.map((s, k) => `<div class="demo-row" style="align-items:center;gap:8px"><span style="width:34px;font-size:13px;color:var(--muted)">${lv(k)}</span><input class="demo-slider" type="range" min="0" max="100" step="1" value="${s}" data-k="${k}" style="flex:1" /><b style="width:34px;text-align:right" id="bc-sh-${k}">${s}</b></div>`).join("")}
            </div>
            <label class="demo-label" style="margin-top:10px">${T("你的猜测（0–100）", "Your guess (0–100)")}</label>
            <input class="pm-in" type="number" min="0" max="100" step="1" value="${myGuess}" id="bc-my" style="width:90px" />
            <div class="demo-out" id="bc-my-out"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("每一级的猜测与比例", "Each level's guess and share")}</label>
            <div id="bc-bars"></div>
            <div class="demo-log" id="bc-log"></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("有反馈地重复：每轮所有人以上一轮的目标数为新的 L0 锚点，目标数一路向纳什的 0 收敛", "Repeat with feedback: each round everyone re-anchors L0 on last round's target; the target slides toward the Nash 0")}</label>
          <div id="bc-chart1"></div>
        </div>
      </div>

      <div id="bc-pane-qre" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("收益矩阵（前一个数是行玩家，后一个是列玩家；默认是不对称猜硬币，直接改）", "Payoff matrix (first number Row, second Column; default is asymmetric matching pennies — edit freely)")}</label>
            <div id="bc-matrix"></div>
            <label class="demo-label" style="margin-top:10px">${T("精度 λ =", "Precision λ =")} <b id="bc-lam-v">${f2(lam)}</b> ${T("（0 = 纯随机，越大越接近严格最优反应）", "(0 = pure noise; larger = closer to exact best response)")}</label>
            <input class="demo-slider" type="range" min="0" max="10" step="0.05" value="${lam}" id="bc-lam" />
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("求解结果", "Solution")}</label>
            <div class="demo-log" id="bc-qre-log"></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("QRE 混合概率随 λ 变化：两条曲线向纳什混合（水平线）收敛", "QRE mixing probabilities vs λ: both curves converge to the Nash mix (horizontal lines)")}</label>
          <div id="bc-chart2"></div>
        </div>
      </div>

      <div id="bc-pane-td" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("奖惩 R =", "Bonus / penalty R =")} <b id="bc-R-v">${R}</b> ${T("（报价范围 80–200；两人都按较低报价获赔，报低者 +R，报高者 −R）", "(claims 80–200; both paid the lower claim, lower claimant +R, higher −R)")}</label>
            <input class="demo-slider" type="range" min="2" max="100" step="1" value="${R}" id="bc-R" />
            <label class="demo-label" style="margin-top:10px">${T("精度 λ =", "Precision λ =")} <b id="bc-lamtd-v">${f2(lamTD)}</b></label>
            <input class="demo-slider" type="range" min="0.01" max="0.5" step="0.01" value="${lamTD}" id="bc-lamtd" />
            <div class="cmp-3" id="bc-td-cmp"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("QRE 下报价的概率分布（离散 logit 不动点）", "QRE distribution over claims (discrete logit fixed point)")}</label>
            <div id="bc-chart3"></div>
          </div>
        </div>
      </div>

      <p class="demo-tip">${T(
        "先把所有人设成 L1（其它比例拖到 0）：目标数正好落在 33 附近，L1 自己就是赢家。再加几个 L2 进去，看赢家怎么移到 L2——<strong>最好的猜测取决于“还有谁在玩”，不取决于纳什</strong>。然后切到 QRE，把 λ 从 0 一路拖大：行玩家先大幅偏向“上”（和实验一致），再慢慢滑回纳什的 0.5。最后在旅行者困境里把 R 从 5 拖到 80，看预测从贴近 200 掉到贴近 80，而纳什始终是 80。",
        "Start by setting everyone to L1 (drag the other shares to 0): the target lands right around 33 and L1 wins. Add a few L2s and watch the winner shift to L2 — <strong>the best guess depends on who else is playing, not on Nash</strong>. Then switch to QRE and drag λ from 0 upward: Row first leans hard toward Top (as in the lab) and then slides back to the Nash 0.5. Finally, in the traveler's dilemma, drag R from 5 to 80 and watch the prediction fall from near 200 to near 80 while Nash stays at 80."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);

  // ---------- 标签 1：选美 ----------
  const KMAX = 8;
  function poisson(t) {
    const w = []; let fact = 1;
    for (let k = 0; k <= KMAX; k++) { if (k > 0) fact *= k; w.push(Math.exp(-t) * Math.pow(t, k) / fact); }
    const Z = w.reduce((a, b) => a + b, 0);
    return w.map((x) => x / Z);
  }
  function levelsModel() {
    // 返回 { w: 各级比例, g: 各级猜测 }
    if (useCH) {
      const w = poisson(tau), g = [50];
      for (let k = 1; k <= KMAX; k++) {
        let s = 0, z = 0;
        for (let j = 0; j < k; j++) { s += w[j] * g[j]; z += w[j]; }
        g.push(z > 0 ? p * s / z : 50);
      }
      return { w, g };
    }
    const tot = shares.reduce((a, b) => a + b, 0) || 1;
    const w = shares.map((s) => s / tot), g = shares.map((_, k) => 50 * Math.pow(p, k));
    return { w, g };
  }
  function paintBC() {
    $("bc-p-v").textContent = f2(p);
    $("bc-tau-v").textContent = f2(tau);
    $("bc-tau-box").style.display = useCH ? "" : "none";
    $("bc-shares-box").style.display = useCH ? "none" : "";
    const { w, g } = levelsModel();
    const avg = w.reduce((a, wi, k) => a + wi * g[k], 0);
    const target = p * avg;
    let win = 0;
    g.forEach((gi, k) => { if (Math.abs(gi - target) < Math.abs(g[win] - target)) win = k; });
    // 条形
    const shown = useCH ? 6 : 5;
    let bars = "";
    for (let k = 0; k < shown; k++) {
      const col = k === win ? "var(--green)" : k === 0 ? "var(--blue)" : "var(--orange)";
      bars += `<div class="bar2"><span class="lab">${lv(k)}${k === win ? " ★" : ""}</span><div class="track"><div class="fill" style="width:${(w[k] * 100).toFixed(1)}%;background:${col}"></div></div><span class="val">${(w[k] * 100).toFixed(0)}% · ${f1(g[k])}</span></div>`;
    }
    $("bc-bars").innerHTML = bars;
    const lines = [];
    lines.push(`<div>${T("各级猜测：", "Level guesses: ")}${g.slice(0, shown).map((x, k) => lv(k) + "=" + f1(x)).join(T("，", ", "))}${useCH ? T("（认知层级：每级对下面各级的归一化混合做最优反应）", " (CH: each level best-responds to the normalized mix below it)") : T("（k 级：Lk = 50 · p^k）", " (level-k: Lk = 50 · p^k)")}</div>`);
    lines.push(`<div class="ok">${T("全体平均", "Population average")} = <b>${f1(avg)}</b>${T("，目标数 = p × 平均 = ", ", target = p × average = ")}<b>${f1(target)}</b>${T("，最接近的是 ", "; closest level: ")}<b>${lv(win)}</b>${T("（猜 ", " (guessing ")}${f1(g[win])})</div>`);
    lines.push(`<div class="warn">${T("纳什均衡：所有人猜 0。此时猜 0 离目标 ", "Nash: everyone picks 0. Here a guess of 0 misses the target by ")}<b>${f1(target)}</b>${T("——推到底的人输给了推一两步的人。", " — reasoning to the bottom loses to reasoning one or two steps.")}</div>`);
    $("bc-log").innerHTML = lines.join("");
    // 我的猜测
    const d = Math.abs(myGuess - target);
    const myLevel = p < 1 && myGuess > 0 ? Math.log(myGuess / 50) / Math.log(p) : Infinity;
    $("bc-my-out").innerHTML = `${T("你的猜测 ", "Your guess ")}<b>${myGuess}</b>${T(" 离目标 ", " is ")}<b>${f1(d)}</b>${T("；", " from the target; ")}${d <= Math.abs(g[win] - target) ? `<span class="pill ok">${T("你赢了这群人", "you beat the room")}</span>` : `<span class="pill bad">${T("输给 ", "beaten by ")}${lv(win)}</span>`}${isFinite(myLevel) && myLevel >= 0 ? T("（相当于 k ≈ ", " (equivalent to k ≈ ") + f1(myLevel) + T(" 级）", ")") : ""}`;
    // 重复学习：每轮以上一轮目标为 L0 锚点
    const factor = w.reduce((a, wi, k) => a + wi * Math.pow(p, k), 0); // 平均/锚点
    // 锚点 = 上轮目标：L0 猜锚点，Lk 猜锚点·p^k → 平均 = 锚点·factor，目标 = p·平均
    const seq = [target];
    for (let t = 1; t <= 10; t++) seq.push(p * factor * seq[t - 1]);
    const c1 = lineChart({ fns: [{ f: (t) => seq[Math.round(t)], cls: "line" }, { f: () => 0, cls: "line3" }], lo: 0, hi: 10, samples: 10, xlabel: T("轮次", "round"), forceZero: true, uid: "bcl" });
    $("bc-chart1").innerHTML = chartBlock(c1, [["var(--orange)", T("目标数", "target")], ["var(--red)", T("纳什均衡 0", "Nash = 0")]]);
    // 统计行
    $("bc-s-avg").textContent = f1(avg);
    $("bc-s-win").textContent = f1(g[win]) + " (" + lv(win) + ")";
  }

  // ---------- 标签 2：QRE ----------
  const A = (r, c) => M[r * 2 + c][0], B = (r, c) => M[r * 2 + c][1];
  function drow(q) { return (A(0, 0) * q + A(0, 1) * (1 - q)) - (A(1, 0) * q + A(1, 1) * (1 - q)); }
  function dcol(pp) { return (B(0, 0) * pp + B(1, 0) * (1 - pp)) - (B(0, 1) * pp + B(1, 1) * (1 - pp)); }
  function qreAt(l) {
    const F = (pp) => sig(l * drow(sig(l * dcol(pp)))) - pp;
    let lo = 0, hi = 1;
    for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (F(m) > 0) lo = m; else hi = m; }
    const pp = (lo + hi) / 2;
    return { p: pp, q: sig(l * dcol(pp)) };
  }
  function nashMix() {
    const dq = A(0, 0) - A(0, 1) - A(1, 0) + A(1, 1);
    const dp = B(0, 0) - B(1, 0) - B(0, 1) + B(1, 1);
    if (dq === 0 || dp === 0) return null;
    const q = (A(1, 1) - A(0, 1)) / dq, pp = (B(1, 1) - B(1, 0)) / dp;
    if (pp >= 0 && pp <= 1 && q >= 0 && q <= 1) return { p: pp, q };
    return null;
  }
  function pureNash() {
    const out = [];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
      if (A(r, c) >= A(1 - r, c) && B(r, c) >= B(r, 1 - c)) out.push([r, c]);
    }
    return out;
  }
  function paintMatrix() {
    const names = { r: [T("上", "Top"), T("下", "Bottom")], c: [T("左", "Left"), T("右", "Right")] };
    const cell = (r, c) => `<td><input class="pm-in" data-r="${r}" data-c="${c}" data-p="0" value="${A(r, c)}" aria-label="Row payoff" />, <input class="pm-in" data-r="${r}" data-c="${c}" data-p="1" value="${B(r, c)}" aria-label="Column payoff" /></td>`;
    $("bc-matrix").innerHTML = `<table class="pm">
      <tr><th></th><th><span class="p2">${T("列", "Col")}</span>: ${names.c[0]}</th><th><span class="p2">${T("列", "Col")}</span>: ${names.c[1]}</th></tr>
      <tr><th><span class="p1">${T("行", "Row")}</span>: ${names.r[0]}</th>${cell(0, 0)}${cell(0, 1)}</tr>
      <tr><th><span class="p1">${T("行", "Row")}</span>: ${names.r[1]}</th>${cell(1, 0)}${cell(1, 1)}</tr>
    </table>`;
    root.querySelectorAll("#bc-matrix input").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value);
      const idx = +inp.dataset.r * 2 + +inp.dataset.c, pi = +inp.dataset.p;
      if (!isFinite(v)) { inp.value = M[idx][pi]; return; }
      M[idx][pi] = v;
      paintQRE(false);
    }));
  }
  function paintQRE(withMatrix = true) {
    if (withMatrix) paintMatrix();
    $("bc-lam-v").textContent = f2(lam);
    const s = qreAt(lam), nm = nashMix(), pn = pureNash();
    const lines = [];
    lines.push(`<div class="ok">${T("λ = ", "λ = ")}${f2(lam)}${T(" 的 logit QRE：行选“上”的概率 ", " logit QRE: Row plays Top with probability ")}<b>${f2(s.p)}</b>${T("，列选“左”的概率 ", ", Column plays Left with probability ")}<b>${f2(s.q)}</b></div>`);
    lines.push(`<div>${T("行的期望收益：上 = ", "Row's expected payoffs: Top = ")}${f2(A(0, 0) * s.q + A(0, 1) * (1 - s.q))}${T("，下 = ", ", Bottom = ")}${f2(A(1, 0) * s.q + A(1, 1) * (1 - s.q))}${T("；列的期望收益：左 = ", "; Column's: Left = ")}${f2(B(0, 0) * s.p + B(1, 0) * (1 - s.p))}${T("，右 = ", ", Right = ")}${f2(B(0, 1) * s.p + B(1, 1) * (1 - s.p))}</div>`);
    if (nm) lines.push(`<div>${T("纳什混合策略（无差异条件）：行选“上” ", "Nash mixed strategy (indifference): Row Top ")}<b>${f2(nm.p)}</b>${T("，列选“左” ", ", Column Left ")}<b>${f2(nm.q)}</b>${T("——λ → ∞ 时 QRE 收敛到这里。", " — QRE converges here as λ → ∞.")}</div>`);
    else lines.push(`<div class="warn">${T("没有内部混合策略均衡", "No interior mixed equilibrium")}${pn.length ? T("；纯策略均衡：", "; pure equilibria: ") + pn.map(([r, c]) => "(" + (r ? T("下", "Bottom") : T("上", "Top")) + ", " + (c ? T("右", "Right") : T("左", "Left")) + ")").join(", ") : ""}${T("。QRE 仍然有定义，曲线会收敛到某个纳什均衡。", ". QRE is still defined and converges to one of the Nash equilibria.")}</div>`);
    const dev = nm ? Math.abs(s.p - nm.p) : 0;
    if (nm && dev > 0.1) lines.push(`<div class="bad">${T("行的 QRE 概率离纳什差 ", "Row's QRE probability is ")}<b>${f2(dev)}</b>${T("：对手一点点噪声被收益不对称放大成了系统性偏离。", " away from Nash: a little noise in the opponent is amplified by asymmetric payoffs into a systematic deviation.")}</div>`);
    $("bc-qre-log").innerHTML = lines.join("");
    const fns = [{ f: (l) => qreAt(l).p, cls: "line" }, { f: (l) => qreAt(l).q, cls: "line2" }];
    if (nm) { fns.push({ f: () => nm.p, cls: "line3" }); fns.push({ f: () => nm.q, cls: "line4" }); }
    const c2 = lineChart({ fns, lo: 0, hi: 10, samples: 100, xlabel: "λ", markerX: lam, markerLabel: "λ", forceZero: true, uid: "bcq" });
    const legend = [["var(--orange)", T("QRE：行选上", "QRE: Row Top")], ["var(--blue)", T("QRE：列选左", "QRE: Column Left")]];
    if (nm) { legend.push(["var(--red)", T("纳什：行", "Nash: Row")]); legend.push(["var(--green)", T("纳什：列", "Nash: Column")]); }
    $("bc-chart2").innerHTML = chartBlock(c2, legend);
    $("bc-s-qre").textContent = f2(s.p) + " / " + f2(s.q);
  }

  // ---------- 标签 3：旅行者困境 ----------
  const claims = []; for (let c = 80; c <= 200; c++) claims.push(c);
  function tdQRE(Rv, l) {
    const n = claims.length;
    let s = new Array(n).fill(1 / n);
    for (let it = 0; it < 300; it++) {
      const U = new Array(n).fill(0);
      for (let i = 0; i < n; i++) {
        const c = claims[i]; let u = 0;
        for (let j = 0; j < n; j++) { const d = claims[j]; u += s[j] * (c < d ? c + Rv : c > d ? d - Rv : c); }
        U[i] = u;
      }
      const mx = Math.max(...U);
      const e = U.map((u) => Math.exp(l * (u - mx)));
      const Z = e.reduce((a, b) => a + b, 0);
      s = s.map((x, j) => 0.6 * x + 0.4 * e[j] / Z);
    }
    let mean = 0, mode = 0;
    claims.forEach((c, j) => { mean += c * s[j]; if (s[j] > s[mode]) mode = j; });
    return { s, mean, mode: claims[mode] };
  }
  function paintTD() {
    $("bc-R-v").textContent = R;
    $("bc-lamtd-v").textContent = f2(lamTD);
    const r = tdQRE(R, lamTD);
    const lab = R <= 10 ? T("约 180–190", "roughly 180–190") : R >= 50 ? T("约 80–100", "roughly 80–100") : T("介于两者之间（随 R 递减）", "in between (falling with R)");
    $("bc-td-cmp").innerHTML = `
      <div class="cmp-cell cold"><h5>${T("纳什均衡", "Nash equilibrium")}</h5><div style="font-size:22px;font-weight:700">80</div><div style="font-size:12px;color:var(--muted)">${T("迭代剔除：对任何 R 都是 80", "Iterated elimination: 80 for every R")}</div></div>
      <div class="cmp-cell hl"><h5>${T("QRE 预测（λ = ", "QRE prediction (λ = ")}${f2(lamTD)})</h5><div style="font-size:22px;font-weight:700">${f1(r.mean)}</div><div style="font-size:12px;color:var(--muted)">${T("平均报价；众数 ", "mean claim; mode ")}${r.mode}</div></div>
      <div class="cmp-cell"><h5>${T("实验室均值（示意）", "Lab average (illustrative)")}</h5><div style="font-size:22px;font-weight:700">${lab}</div><div style="font-size:12px;color:var(--muted)">${T("Capra 等 1999：R = 5 时贴近 200，R = 80 时贴近 80", "Capra et al. 1999: near 200 at R = 5, near 80 at R = 80")}</div></div>`;
    const dens = (c) => { const i = Math.round(c) - 80; return i >= 0 && i < claims.length ? r.s[i] * 100 : 0; };
    const c3 = lineChart({ fns: [{ f: dens, cls: "line" }], lo: 80, hi: 200, samples: 120, xlabel: T("报价", "claim"), markerX: r.mean, markerLabel: T("均值", "mean"), forceZero: true, uid: "bct" });
    $("bc-chart3").innerHTML = chartBlock(c3, [["var(--orange)", T("QRE 概率（%）", "QRE probability (%)")]]);
    $("bc-s-td").textContent = f1(r.mean);
  }

  // ---------- 事件 ----------
  root.querySelectorAll("#bc-tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.v;
    root.querySelectorAll("#bc-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    $("bc-pane-bc").style.display = tab === "bc" ? "" : "none";
    $("bc-pane-qre").style.display = tab === "qre" ? "" : "none";
    $("bc-pane-td").style.display = tab === "td" ? "" : "none";
  }));
  $("bc-p").addEventListener("input", (e) => { p = +e.target.value; paintBC(); });
  $("bc-ch").addEventListener("change", (e) => { useCH = e.target.checked; paintBC(); });
  $("bc-tau").addEventListener("input", (e) => { tau = +e.target.value; paintBC(); });
  root.querySelectorAll("#bc-shares-box input[data-k]").forEach((inp) => inp.addEventListener("input", () => {
    shares[+inp.dataset.k] = +inp.value;
    $("bc-sh-" + inp.dataset.k).textContent = inp.value;
    paintBC();
  }));
  $("bc-my").addEventListener("input", (e) => { const v = parseFloat(e.target.value); if (isFinite(v)) { myGuess = Math.max(0, Math.min(100, v)); paintBC(); } });
  $("bc-lam").addEventListener("input", (e) => { lam = +e.target.value; paintQRE(false); });
  $("bc-R").addEventListener("input", (e) => { R = +e.target.value; paintTD(); });
  $("bc-lamtd").addEventListener("input", (e) => { lamTD = +e.target.value; paintTD(); });

  paintBC();
  paintQRE(true);
  paintTD();
}
