// 交互演示：前景理论计算器——拖 λ / α / β / γ 看价值函数与概率加权函数怎么变形；
// 在“赌局评估器”里输入两个前景（各最多三个结果），比较期望值（线性效用）与前景理论价值谁选谁；
// 预设包含阿莱悖论两组、赢 150 输 100 的硬币、彩票、保险、反射效应；拖参照点把同一笔最终财富从“赚”改成“亏”。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 参数 ----------
  let lam = 2.25, alpha = 0.88, beta = 0.88, gamma = 0.61, ref = 0;
  let showFour = false;

  // 两个前景：每个最多三个结果 [amount, prob]；第三行概率自动 = 1 − p1 − p2
  const presets = {
    coin:   { name: T("硬币：赢 150 / 输 100", "Coin: +150 / −100"), L: [[150, 0.5], [-100, 0.5], [0, 0]], R: [[0, 1], [0, 0], [0, 0]],
              note: T("期望值 +25，但 v(−100) 的痛是 v(+150) 的 1.6 倍——前景理论拒绝。把 λ 拉到 1 看它变得可接受；把参照点拖到 +150（“我本来预期能赢 150”）——两个结果都成了损失，人转而追逐风险，同一枚硬币被接受了。", "Expected value +25, but v(−100) hurts 1.6× as much as v(+150) pleases — prospect theory rejects. Drag λ to 1 and it becomes acceptable; drag the reference point to +150 (“I expected to win 150”) — both outcomes become losses, you turn risk-seeking, and the very same coin gets accepted.") },
    allais1:{ name: T("阿莱 题一：A vs B", "Allais 1: A vs B"), L: [[2500, 0.33], [2400, 0.66], [0, 0.01]], R: [[2400, 1], [0, 0], [0, 0]],
              note: T("约 82% 的人选 B（确定的 2,400）。期望值说选 A（2,409 > 2,400）；前景理论因为 w(1) − w(0.99) 很大而选 B。记住这个结果，再看题二。", "About 82% choose B (a sure 2,400). Expected value says A (2,409 > 2,400); prospect theory picks B because w(1) − w(0.99) is large. Remember this, then load Allais 2.") },
    allais2:{ name: T("阿莱 题二：C vs D", "Allais 2: C vs D"), L: [[2500, 0.33], [0, 0.67], [0, 0]], R: [[2400, 0.34], [0, 0.66], [0, 0]],
              note: T("约 83% 的人选 C。任何期望效用函数若在题一选 B 就必须在题二选 D——但前景理论在两题里都和多数人一致：w(0.34) − w(0.33) 太小，C 的更大奖金胜出。", "About 83% choose C. Any expected-utility function that picks B in problem 1 must pick D here — yet prospect theory agrees with the majority in both: w(0.34) − w(0.33) is tiny, so C's bigger prize wins.") },
    reflG:  { name: T("反射：收益端", "Reflection: gains"), L: [[4000, 0.8], [0, 0.2], [0, 0]], R: [[3000, 1], [0, 0], [0, 0]],
              note: T("80% 的人选稳拿 3,000：收益端凹 + w(0.8) ≈ 0.61 打折。", "80% take the sure 3,000: concave gains plus w(0.8) ≈ 0.61 discounting.") },
    reflL:  { name: T("反射：损失端", "Reflection: losses"), L: [[-4000, 0.8], [0, 0.2], [0, 0]], R: [[-3000, 1], [0, 0], [0, 0]],
              note: T("92% 的人选赌：损失端凸 + 确定的损失最痛。把 β 拉到 1 看凸性消失后会怎样。", "92% gamble: convex losses plus a sure loss hurting most. Drag β to 1 and watch what happens when the convexity disappears.") },
    lottery:{ name: T("彩票", "Lottery ticket"), L: [[999998, 0.000001], [-2, 0.999999], [0, 0]], R: [[0, 1], [0, 0], [0, 0]],
              note: T("花 2 元买百万分之一中 100 万：期望值 −1。w(10⁻⁶) 把概率放大约 200 倍，所以买。把 γ 拉到 1（不加权）看它被拒绝。", "Pay 2 for a one-in-a-million shot at 1,000,000: expected value −1. w(10⁻⁶) inflates the probability about 200-fold, so buy. Drag γ to 1 (no weighting) and watch it get rejected.") },
    insure: { name: T("保险", "Insurance"), L: [[-10000, 0.01], [0, 0.99], [0, 0]], R: [[-120, 1], [0, 0], [0, 0]],
              note: T("1% 概率损失 10,000，保费 120（期望损失只有 100，保费不划算）。同一条 w(p) 让人既买彩票又买保险。", "A 1% chance of losing 10,000, premium 120 (expected loss only 100, so the premium is unfair). The same w(p) makes a person buy both lottery tickets and insurance.") },
    four:   { name: T("四重模式", "Fourfold pattern"), four: true },
  };
  let cur = "coin";
  let L = presets.coin.L.map((o) => [...o]), R = presets.coin.R.map((o) => [...o]);

  // ---------- 数学 ----------
  const v = (x) => (x >= 0 ? Math.pow(x, alpha) : -lam * Math.pow(-x, beta));
  const w = (p) => {
    if (p <= 0) return 0; if (p >= 1) return 1;
    const a = Math.pow(p, gamma), b = Math.pow(1 - p, gamma);
    return a / Math.pow(a + b, 1 / gamma);
  };
  // 累积前景理论：收益从大到小、损失从小到大累积加权
  function cpt(outs) {
    const rel = outs.filter(([, p]) => p > 0).map(([x, p]) => [x - ref, p]);
    const gains = rel.filter(([x]) => x > 0).sort((a, b) => b[0] - a[0]);
    const losses = rel.filter(([x]) => x < 0).sort((a, b) => a[0] - b[0]);
    let V = 0, c = 0;
    for (const [x, p] of gains) { V += (w(c + p) - w(c)) * v(x); c += p; }
    c = 0;
    for (const [x, p] of losses) { V += (w(c + p) - w(c)) * v(x); c += p; }
    return V;
  }
  const ev = (outs) => outs.reduce((s, [x, p]) => s + x * p, 0);
  const fmt = (x) => {
    if (!isFinite(x)) return "–";
    const a = Math.abs(x);
    if (a >= 100000) return (x / 1000).toFixed(0) + "k";
    if (a >= 1000) return x.toFixed(0);
    if (a >= 100) return x.toFixed(1);
    return x.toFixed(2).replace(/\.?0+$/, "");
  };
  const fp = (p) => (p >= 0.01 || p === 0 ? (p * 100).toFixed(p * 100 % 1 ? 1 : 0) + "%" : (p * 100).toPrecision(2) + "%");

  // ---------- DOM ----------
  const slider = (id, label, min, max, step, val) => `
    <div>
      <label class="demo-label">${label} = <b id="pt-${id}-v">${val}</b></label>
      <input class="demo-slider" type="range" id="pt-${id}" min="${min}" max="${max}" step="${step}" value="${val}" />
    </div>`;
  const row = (side, i) => `<tr><th>${side}${i + 1}</th><td><input class="pm-in" style="width:84px" data-side="${side}" data-i="${i}" data-k="0" /></td><td><input class="pm-in" style="width:70px" data-side="${side}" data-i="${i}" data-k="1" ${i === 2 ? "disabled" : ""} /></td><td id="pt-${side}${i}-rel"></td></tr>`;
  const table = (side, title) => `<table class="pm"><tr><th></th><th>${title}</th><th>${T("概率", "prob.")}</th><th>${T("相对参照点", "vs reference")}</th></tr>${[0, 1, 2].map((i) => row(side, i)).join("")}</table>`;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("📐 前景理论计算器：拖参数，看同一个赌局怎么从“拒绝”变“接受”", "📐 The prospect-theory calculator: drag the parameters and watch the same gamble flip from “reject” to “accept”")}</div>
      <div class="demo-block">
        <div class="demo-grid">
          ${slider("lam", T("λ 损失厌恶", "λ loss aversion"), 1, 4, 0.05, lam)}
          ${slider("gamma", T("γ 概率加权（1 = 不加权）", "γ probability weighting (1 = none)"), 0.3, 1, 0.01, gamma)}
          ${slider("alpha", T("α 收益端曲率", "α gain curvature"), 0.5, 1, 0.01, alpha)}
          ${slider("beta", T("β 损失端曲率", "β loss curvature"), 0.5, 1, 0.01, beta)}
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block"><label class="demo-label">${T("价值函数 v(x)，x = 相对参照点的得失", "Value function v(x), x = gain/loss relative to the reference")}</label><div id="pt-chart-v"></div></div>
        <div class="demo-block"><label class="demo-label">${T("概率加权 w(p) 与 45° 线", "Weighting function w(p) and the 45° line")}</label><div id="pt-chart-w"></div></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("预设赌局", "Preset gambles")}</label>
        <div class="demo-btns" id="pt-presets">${Object.entries(presets).map(([k, p]) => `<button class="demo-btn ${k === cur ? "active" : ""}" data-preset="${k}">${p.name}</button>`).join("")}</div>
      </div>
      <div class="demo-block" id="pt-four" style="display:none">
        <label class="demo-label">${T("风险态度的四重模式：每格比较“p 概率得 ±1,000”与期望值相同的确定金额，前景理论选哪个？", "The fourfold pattern: each cell compares “±1,000 with probability p” against a sure amount with the same expected value. Which does prospect theory pick?")}</label>
        <div class="cmp" id="pt-four-grid"></div>
      </div>
      <div class="demo-block" id="pt-eval">
        <label class="demo-label">${T("赌局评估器：前景 L 对前景 R（金额为最终结果；第三行概率自动补齐；把 R 的第一行概率设为 1 就是“确定金额”）", "Gamble evaluator: prospect L vs prospect R (amounts are final outcomes; the third probability fills itself in; set R's first probability to 1 for a sure amount)")}</label>
        <div class="demo-grid">
          <div>${table("L", T("前景 L", "Prospect L"))}</div>
          <div>${table("R", T("前景 R", "Prospect R"))}</div>
        </div>
        <label class="demo-label" style="margin-top:10px">${T("参照点 r（同一笔最终结果，减去 r 才是心里的得失）=", "Reference point r (the same final outcome minus r is what you feel as gain or loss) =")} <b id="pt-ref-v">${ref}</b></label>
        <input class="demo-slider" type="range" id="pt-ref" min="-200" max="200" step="5" value="${ref}" />
        <div class="stat-row">
          <div class="stat"><div class="k">${T("前景价值 V(L)", "Prospect value V(L)")}</div><div class="v acc" id="pt-vl">–</div></div>
          <div class="stat"><div class="k">${T("前景价值 V(R)", "Prospect value V(R)")}</div><div class="v acc" id="pt-vr">–</div></div>
          <div class="stat"><div class="k">${T("前景理论选", "PT chooses")}</div><div class="v" id="pt-pt">–</div></div>
          <div class="stat"><div class="k">${T("期望值 EV(L) / EV(R)", "Expected value EV(L) / EV(R)")}</div><div class="v" id="pt-ev">–</div></div>
          <div class="stat"><div class="k">${T("线性效用选", "Linear EU chooses")}</div><div class="v" id="pt-eu">–</div></div>
          <div class="stat"><div class="k">${T("L 的盈亏平衡赢额 G*", "Break-even win G* for L")}</div><div class="v" id="pt-g">–</div></div>
        </div>
        <div class="demo-log" id="pt-log"></div>
      </div>
      <p class="demo-tip">${T(
        "先看硬币预设：期望值 +25，前景价值却是负的。<strong>把 λ 拉到 1，硬币立刻变得有吸引力；拉回 2.25，再看“盈亏平衡赢额 G*”——要赢到约 251 才肯扔一枚可能输 100 的硬币。</strong>这个 100 到 251 的差距，就是每一个“免费试用 → 付费”流程在对抗的东西。然后加载阿莱题一、题二：前景理论两题都和多数人一致，而线性期望值（或任何期望效用）做不到。最后拖参照点：同一笔最终财富，r 一变，选择就翻。",
        "Start with the coin preset: expected value +25, prospect value negative. <strong>Drag λ to 1 and the coin becomes attractive at once; drag it back to 2.25 and look at “break-even win G*” — you need to win about 251 before you'll flip a coin that might cost you 100.</strong> That gap from 100 to 251 is what every “free trial → paid” flow is fighting. Then load Allais 1 and Allais 2: prospect theory agrees with the majority in both, while linear expected value (or any expected utility) cannot. Finally drag the reference point: same final wealth, but move r and the choice flips."
      )}</p>
    </div>`;

  // ---------- 绘制 ----------
  function paintCharts() {
    const rv = lineChart({ fns: [{ f: (x) => v(x), cls: "line" }], lo: -200, hi: 200, xlabel: T("相对参照点的得失 x", "gain / loss relative to reference x"), markerX: 0, markerLabel: T("参照点", "reference"), forceZero: true, uid: "ptv", W: 420, H: 240 });
    root.querySelector("#pt-chart-v").innerHTML = chartBlock(rv, [["var(--orange)", "v(x) · " + T("λ", "λ") + " = " + lam.toFixed(2)]]);
    const rw = lineChart({ fns: [{ f: (p) => w(p), cls: "line2" }, { f: (p) => p, cls: "line4" }], lo: 0, hi: 1, xlabel: T("客观概率 p", "objective probability p"), forceZero: true, uid: "ptw", W: 420, H: 240 });
    root.querySelector("#pt-chart-w").innerHTML = chartBlock(rw, [["var(--blue)", "w(p) · γ = " + gamma.toFixed(2)], ["var(--green)", T("45° 线（理性人）", "45° line (rational)")]]);
  }

  function normalize(side) {
    const arr = side === "L" ? L : R;
    const p3 = Math.max(0, Math.min(1, 1 - arr[0][1] - arr[1][1]));
    arr[2][1] = +p3.toFixed(6);
  }

  function paintTables() {
    for (const side of ["L", "R"]) {
      const arr = side === "L" ? L : R;
      normalize(side);
      root.querySelectorAll(`input[data-side="${side}"]`).forEach((inp) => {
        const i = +inp.dataset.i, k = +inp.dataset.k;
        inp.value = k === 0 ? String(arr[i][0]) : String(arr[i][1]);
      });
      for (let i = 0; i < 3; i++) {
        const cell = root.querySelector(`#pt-${side}${i}-rel`);
        if (arr[i][1] <= 0) { cell.innerHTML = `<span style="color:var(--muted)">–</span>`; continue; }
        const d = arr[i][0] - ref;
        const cls = d > 0 ? "var(--green)" : d < 0 ? "var(--red)" : "var(--muted)";
        cell.innerHTML = `<span style="color:${cls};font-weight:600">${d > 0 ? "+" : ""}${fmt(d)}</span> <span style="color:var(--muted);font-size:12px">${d > 0 ? T("收益", "gain") : d < 0 ? T("损失", "loss") : ""}</span>`;
      }
    }
  }

  function breakEven() {
    // 若 L 恰有一个收益结果与一个损失结果（相对参照点），解 G 使 V(L) = 0
    const rel = L.filter(([, p]) => p > 0).map(([x, p]) => [x - ref, p]);
    const g = rel.filter(([x]) => x > 0), l = rel.filter(([x]) => x < 0);
    if (g.length !== 1 || l.length !== 1) return null;
    const [, pg] = g[0], [xl, pl] = l[0];
    const wg = w(pg), wl = w(pl);
    if (wg <= 0) return null;
    const G = Math.pow((wl * lam * Math.pow(-xl, beta)) / wg, 1 / alpha);
    return G + ref;
  }

  function paintEval() {
    const VL = cpt(L), VR = cpt(R), EL = ev(L), ER = ev(R);
    const set = (id, t) => { root.querySelector(id).textContent = t; };
    set("#pt-vl", fmt(VL)); set("#pt-vr", fmt(VR));
    set("#pt-ev", fmt(EL) + " / " + fmt(ER));
    const pt = root.querySelector("#pt-pt"), eu = root.querySelector("#pt-eu");
    const pick = (a, b) => (Math.abs(a - b) < 1e-9 ? T("无差异", "indifferent") : a > b ? "L" : "R");
    pt.textContent = pick(VL, VR); eu.textContent = pick(EL, ER);
    pt.className = "v " + (pick(VL, VR) === "L" ? "pos" : "neg"); eu.className = "v " + (pick(EL, ER) === "L" ? "pos" : "neg");
    const G = breakEven();
    set("#pt-g", G == null ? "–" : fmt(G));
    const lines = [];
    const p = presets[cur];
    if (p && p.note) lines.push(`<div>${p.note}</div>`);
    if (pick(VL, VR) !== pick(EL, ER)) lines.push(`<div class="warn">${T("前景理论与线性期望值的选择不同——这就是“异常”所在。", "Prospect theory and linear expected value disagree — this is where the anomaly lives.")}</div>`);
    else lines.push(`<div class="ok">${T("两种理论此时选择一致。", "Both theories agree here.")}</div>`);
    if (G != null) {
      const gain = L.map(([x, p2]) => [x - ref, p2]).find(([x, p2]) => p2 > 0 && x > 0);
      lines.push(`<div>${T("盈亏平衡：把 L 的收益结果从", "Break-even: raise L's gain outcome from")} <b>${fmt(gain[0] + ref)}</b> ${T("提高到", "to")} <b>${fmt(G)}</b>${T("，前景价值恰好为 0；再高才会接受。", " and the prospect value is exactly 0; anything higher gets accepted.")}</div>`);
    }
    if (ref !== 0) lines.push(`<div>${T("参照点 r = ", "Reference point r = ")}<b>${ref}</b>${T("：金额没变，但每个结果的“得失”都平移了。参照点是可以被设计的——预期、买入价、上一轮估值。", ": the amounts haven't changed, but every outcome's gain/loss has shifted. Reference points can be designed — expectations, purchase prices, last round's valuation.")}</div>`);
    root.querySelector("#pt-log").innerHTML = lines.join("");
  }

  function paintFour() {
    const box = root.querySelector("#pt-four");
    box.style.display = showFour ? "" : "none";
    if (!showFour) return;
    const cells = [
      { k: T("小概率 · 收益", "Small p · gains"), g: [[1000, 0.05], [0, 0.95], [0, 0]], s: 50, ex: T("彩票、天使投资", "lottery, angel bets") },
      { k: T("大概率 · 收益", "Large p · gains"), g: [[1000, 0.95], [0, 0.05], [0, 0]], s: 950, ex: T("提前锁定利润", "lock in profits") },
      { k: T("小概率 · 损失", "Small p · losses"), g: [[-1000, 0.05], [0, 0.95], [0, 0]], s: -50, ex: T("买保险、延保", "insurance, warranties") },
      { k: T("大概率 · 损失", "Large p · losses"), g: [[-1000, 0.95], [0, 0.05], [0, 0]], s: -950, ex: T("抱着亏损股不卖", "holding the losing stock") },
    ];
    const savedRef = ref; ref = 0;
    root.querySelector("#pt-four-grid").innerHTML = cells.map((c) => {
      const Vg = cpt(c.g), Vs = v(c.s);
      const gamble = Vg > Vs;
      return `<div class="cmp-cell ${gamble ? "hl" : "cold"}"><h5>${c.k}</h5>
        <div>${fp(c.g[0][1])} ${T("得", "→")} ${fmt(c.g[0][0])} ${T("vs 确定", "vs sure")} ${fmt(c.s)}</div>
        <div style="font-size:12.5px;color:var(--muted)">V(${T("赌", "gamble")}) = ${fmt(Vg)} · V(${T("确定", "sure")}) = ${fmt(Vs)}</div>
        <div style="margin-top:6px"><span class="pill ${gamble ? "bad" : "ok"}">${gamble ? T("追逐风险：选赌", "risk-seeking: gamble") : T("规避风险：选确定", "risk-averse: sure thing")}</span></div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px">${c.ex}</div></div>`;
    }).join("");
    ref = savedRef;
  }

  function paintAll() { paintCharts(); paintTables(); paintEval(); paintFour(); }

  // ---------- 事件 ----------
  const bind = (id, fn) => root.querySelector(`#pt-${id}`).addEventListener("input", (e) => { const x = +e.target.value; root.querySelector(`#pt-${id}-v`).textContent = id === "ref" ? String(x) : x.toFixed(2); fn(x); paintAll(); });
  bind("lam", (x) => { lam = x; }); bind("alpha", (x) => { alpha = x; }); bind("beta", (x) => { beta = x; }); bind("gamma", (x) => { gamma = x; }); bind("ref", (x) => { ref = x; });

  root.querySelectorAll("#pt-eval input.pm-in").forEach((inp) => inp.addEventListener("change", () => {
    const arr = inp.dataset.side === "L" ? L : R;
    const i = +inp.dataset.i, k = +inp.dataset.k;
    const x = parseFloat(inp.value);
    if (!isFinite(x)) { paintTables(); return; }
    if (k === 0) arr[i][0] = x; else arr[i][1] = Math.max(0, Math.min(1, x));
    if (k === 1 && arr[0][1] + arr[1][1] > 1) arr[1 - i][1] = +(1 - arr[i][1]).toFixed(6);
    cur = null;
    root.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
    paintTables(); paintEval();
  }));

  root.querySelectorAll("[data-preset]").forEach((btn) => btn.addEventListener("click", () => {
    const k = btn.dataset.preset, p = presets[k];
    if (p.four) {
      showFour = !showFour;
      btn.classList.toggle("active", showFour);
      paintFour();
      return;
    }
    cur = k;
    L = p.L.map((o) => [...o]); R = p.R.map((o) => [...o]);
    ref = 0; root.querySelector("#pt-ref").value = "0"; root.querySelector("#pt-ref-v").textContent = "0";
    root.querySelectorAll("[data-preset]").forEach((b) => { if (!presets[b.dataset.preset].four) b.classList.toggle("active", b === btn); });
    paintTables(); paintEval();
  }));

  paintAll();
}
