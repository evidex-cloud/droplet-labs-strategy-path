// 交互演示：寡头实验室——同一条需求 P = a − bQ、同一个成本 c，切换古诺 / 同质伯特兰 / 差异化伯特兰 / 斯塔克伯格，
// 实时算均衡产量、价格、利润、消费者剩余、无谓损失、HHI 与勒纳指数；画最优反应曲线；古诺“轮流最优反应”动画；
// 克雷普斯–谢因克曼“先定产能、再争价格”开关。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  const S = { a: 100, b: 1, c: 10, n: 2, d: 1, model: "cournot", ks: false, k: 30 };
  let timer = null, path = null;

  const fmt = (x, dp = 1) => {
    if (!isFinite(x)) return "–";
    const r = Math.round(x * 100) / 100;
    if (Number.isInteger(r)) return String(r);
    return r.toFixed(Math.abs(r) < 10 ? 2 : dp).replace(/\.?0+$/, "");
  };

  // ---------- 均衡计算 ----------
  function welfare(P, Q) {
    const { a, b, c } = S;
    const Qc = Math.max(0, (a - c) / b);
    const CS = b * Q * Q / 2;
    const DWL = Math.max(0, (P - c) * (Qc - Q) / 2);
    return { CS, DWL };
  }
  function competitive() {
    const { a, b, c } = S; const Q = Math.max(0, (a - c) / b);
    return { P: c, Q, pi: 0, HHI: 0, ...welfare(c, Q) };
  }
  function monopoly() {
    const { a, b, c } = S; const q = Math.max(0, (a - c) / (2 * b)); const P = a - b * q;
    return { P, Q: q, pi: (P - c) * q, HHI: 1, ...welfare(P, q) };
  }
  function cournot(n) {
    const { a, b, c } = S; const q = Math.max(0, (a - c) / (b * (n + 1))); const Q = n * q; const P = a - b * Q;
    return { P, Q, q, pi: n * (P - c) * q, piEach: (P - c) * q, HHI: 1 / n, ...welfare(P, Q) };
  }
  function stackelberg(n) {
    const { a, b, c } = S;
    if (n <= 1) { const m = monopoly(); return { ...m, q1: m.Q, qf: 0, pi1: m.pi, pif: 0 }; }
    const q1 = Math.max(0, (a - c) / (2 * b)); const qf = Math.max(0, (a - c) / (2 * b * n));
    const Q = q1 + (n - 1) * qf; const P = a - b * Q;
    const pi1 = (P - c) * q1, pif = (P - c) * qf;
    const HHI = Q > 0 ? (q1 / Q) ** 2 + (n - 1) * (qf / Q) ** 2 : 1;
    return { P, Q, q1, qf, pi1, pif, pi: pi1 + (n - 1) * pif, HHI, ...welfare(P, Q) };
  }
  function bertrandH(n) {
    if (n <= 1) return monopoly();
    const comp = competitive(); return { ...comp, HHI: 1 / n };
  }
  // 差异化：Qᵢ = a − (2b + d)Pᵢ + d·P̄ⱼ（对称时 Qᵢ = a − 2bP：d 只改变客户在厂商之间的流动，不改变市场总量）
  function bertrandD(n, d) {
    const { a, b, c } = S; const beta = 2 * b + d;
    if (n <= 1) { const m = monopoly(); return { ...m, qi: m.Q, piEach: m.pi, CS: NaN, DWL: NaN }; }
    const P = (a + beta * c) / (4 * b + d);
    const qi = Math.max(0, a - 2 * b * P); const Q = n * qi;
    return { P, Q, qi, piEach: (P - c) * qi, pi: n * (P - c) * qi, HHI: 1 / n, CS: NaN, DWL: NaN, beta };
  }
  // 差异化价格领导（n = 2）：追随者 P₂ = (a + βc + dP₁)/(2β)，领导者代入后最大化
  function priceLeader(d) {
    const { a, b, c } = S; const beta = 2 * b + d;
    const A = a + d * (a + beta * c) / (2 * beta), B = beta - d * d / (2 * beta);
    const P1 = (A + B * c) / (2 * B); const P2 = (a + beta * c + d * P1) / (2 * beta);
    const q1 = a - beta * P1 + d * P2, q2 = a - beta * P2 + d * P1;
    return { P1, P2, pi1: (P1 - c) * q1, pi2: (P2 - c) * q2 };
  }
  // 克雷普斯–谢因克曼：对称产能 k、n 家，价格阶段的结果
  function ksOutcome(n, k) {
    const { a, b, c } = S; const Qc = Math.max(0, (a - c) / b);
    if (n * k >= Qc) return { P: c, Q: Qc, pi: 0, binding: false, ...welfare(c, Qc) };
    const Q = n * k; const P = a - b * Q;
    return { P, Q, pi: n * (P - c) * k, binding: true, ...welfare(P, Q) };
  }

  function current() {
    const { n, d, k, model, ks } = S;
    if (model === "cournot") return cournot(n);
    if (model === "stackelberg") return stackelberg(n);
    if (model === "bertrandD") return bertrandD(n, d);
    return ks ? { ...ksOutcome(n, k), HHI: 1 / n } : bertrandH(n);
  }

  // ---------- 骨架 ----------
  const modelNames = {
    cournot: T("古诺（争产量）", "Cournot (quantities)"),
    bertrand: T("伯特兰（同质）", "Bertrand (homogeneous)"),
    bertrandD: T("伯特兰（差异化）", "Bertrand (differentiated)"),
    stackelberg: T("斯塔克伯格（先动）", "Stackelberg (leader–follower)"),
  };
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🏭 寡头实验室：同一个市场，四种规则，四个均衡", "🏭 The oligopoly lab: one market, four rules, four equilibria")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("竞争模型", "Competition model")}</label>
        <div class="demo-seg" id="ol-seg">${Object.entries(modelNames).map(([k, v]) => `<button data-m="${k}" class="${k === S.model ? "on" : ""}">${v}</button>`).join("")}</div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("需求截距 a（P = a − bQ）=", "Demand intercept a (P = a − bQ) =")} <b id="ol-a-v">${S.a}</b></label>
          <input class="demo-slider" type="range" min="40" max="200" step="1" value="${S.a}" id="ol-a" />
          <label class="demo-label">${T("需求斜率 b =", "Demand slope b =")} <b id="ol-b-v">${S.b}</b></label>
          <input class="demo-slider" type="range" min="0.5" max="3" step="0.1" value="${S.b}" id="ol-b" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("单位成本 c =", "Unit cost c =")} <b id="ol-c-v">${S.c}</b></label>
          <input class="demo-slider" type="range" min="0" max="60" step="1" value="${S.c}" id="ol-c" />
          <label class="demo-label">${T("厂商数 n =", "Number of firms n =")} <b id="ol-n-v">${S.n}</b></label>
          <input class="demo-slider" type="range" min="1" max="8" step="1" value="${S.n}" id="ol-n" />
        </div>
      </div>
      <div class="demo-block" id="ol-dblock" hidden>
        <label class="demo-label">${T("替代程度 d（0 = 两款产品互不相干；越大越像同质；需求 Qᵢ = a − (2b + d)Pᵢ + d·P̄ⱼ）=", "Substitutability d (0 = unrelated products; larger = closer to homogeneous; demand Qᵢ = a − (2b + d)Pᵢ + d·P̄ⱼ) =")} <b id="ol-d-v">${S.d}</b></label>
        <input class="demo-slider" type="range" min="0" max="20" step="0.5" value="${S.d}" id="ol-d" />
      </div>
      <div class="demo-block" id="ol-ksblock" hidden>
        <div class="demo-btns">
          <button class="demo-btn" id="ol-ks">${T("先定产能、再争价格（克雷普斯–谢因克曼 1983）", "Capacity first, then price (Kreps–Scheinkman 1983)")}</button>
        </div>
        <div id="ol-kwrap" hidden>
          <label class="demo-label">${T("每家厂商的产能 k =", "Capacity per firm k =")} <b id="ol-k-v">${S.k}</b></label>
          <input class="demo-slider" type="range" min="0" max="120" step="0.5" value="${S.k}" id="ol-k" />
        </div>
      </div>
      <div class="stat-row" id="ol-stats"></div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label" id="ol-chart-label"></label>
          <div id="ol-chart"></div>
          <div class="demo-btns" id="ol-tat-wrap"><button class="demo-btn" id="ol-tat">${T("▶ 轮流最优反应（tâtonnement）", "▶ Alternate best responses (tâtonnement)")}</button></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("解读", "Reading the result")}</label>
          <div class="demo-log" id="ol-log"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("同一组参数下的六种市场结构（青色行 = 当前模型）", "Six market structures for the current parameters (highlighted row = current model)")}</label>
        <div id="ol-table"></div>
      </div>
      <p class="demo-tip">${T(
        "先在古诺里把 n 从 1 拖到 8，看价格一步一步<strong>爬</strong>向成本、每多一家效果越小。再切到同质伯特兰：n = 2 价格就<strong>直接跳</strong>到成本、利润归零。然后切到差异化伯特兰，把 d 从 20 往 0 拖——利润一点点回来了：这个差，就是“定位”值多少钱。最后到斯塔克伯格看领导者的点为什么在对手的反应曲线上、而不在交点上。",
        "Start in Cournot and drag n from 1 to 8: price <strong>crawls</strong> toward cost, each extra firm mattering less. Switch to homogeneous Bertrand: at n = 2 price <strong>jumps</strong> straight to cost and profit vanishes. Then switch to differentiated Bertrand and drag d from 20 toward 0 — margins creep back; that gap is what “positioning” is worth. Finally, in Stackelberg, see why the leader's point sits on the rival's reaction curve rather than at the crossing."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);
  const modelName = () => modelNames[S.model];

  // ---------- 图 ----------
  const W = 560, H = 280, mL = 50, mR = 14, mT = 16, mB = 32;
  const overlay = (res, lo, hi, items) => {
    const xMap = (x) => mL + (x - lo) / (hi - lo) * (W - mR - mL);
    const yMap = (y) => (H - mB) - (y - res.ymin) / (res.ymax - res.ymin) * (H - mB - mT);
    let extra = "";
    for (const it of items) {
      if (it.type === "dot") {
        extra += `<circle cx="${xMap(it.x).toFixed(1)}" cy="${yMap(it.y).toFixed(1)}" r="6" fill="${it.fill}" stroke="${it.stroke}" stroke-width="2"/>`
          + `<text x="${(xMap(it.x) + 9).toFixed(1)}" y="${(yMap(it.y) - 8).toFixed(1)}" style="fill:var(--ink);font-size:11px;font-weight:700">${it.label}</text>`;
      } else if (it.type === "path") {
        const pts = it.pts.map(([x, y]) => `${xMap(x).toFixed(1)},${yMap(y).toFixed(1)}`).join(" ");
        extra += `<polyline points="${pts}" fill="none" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="3 3"/>`;
        const [lx, ly] = it.pts[it.pts.length - 1];
        extra += `<circle cx="${xMap(lx).toFixed(1)}" cy="${yMap(ly).toFixed(1)}" r="4" fill="var(--muted)"/>`;
      }
    }
    return res.svg.replace("</svg>", extra + "</svg>");
  };

  function drawChart() {
    const { a, b, c, n, d, model } = S;
    const box = $("ol-chart"), lab = $("ol-chart-label");
    $("ol-tat-wrap").hidden = !(model === "cournot" && n >= 2);
    if (a <= c) { box.innerHTML = ""; lab.textContent = T("a ≤ c：没有人愿意生产。", "a ≤ c: nobody wants to produce."); return; }
    if (model === "bertrand") {
      lab.textContent = T("均衡价格 vs 厂商数：古诺一步步爬，伯特兰一步到底", "Equilibrium price vs number of firms: Cournot crawls, Bertrand jumps");
      const res = lineChart({
        fns: [
          { f: (m) => (a + Math.round(m) * c) / (Math.round(m) + 1), cls: "line" },
          { f: (m) => (Math.round(m) <= 1 ? (a + c) / 2 : c), cls: "line2" },
          { f: () => c, cls: "line3" },
        ], lo: 1, hi: 8, samples: 140, xlabel: "n", markerX: n, markerLabel: `n = ${n}`, forceZero: true, uid: "olp",
      });
      box.innerHTML = chartBlock(res, [["var(--orange)", T("古诺价格", "Cournot price")], ["var(--blue)", T("同质伯特兰价格", "Homogeneous Bertrand price")], ["var(--red)", T("成本 c", "Cost c")]]);
      return;
    }
    if (model === "bertrandD") {
      lab.textContent = n === 2
        ? T("价格空间里的最优反应曲线（向上倾斜 = 战略互补）", "Best-response curves in price space (upward-sloping = strategic complements)")
        : T("价格空间里的最优反应曲线（横轴 P₁，纵轴：其余厂商的对称价格）", "Best-response curves in price space (x: P₁, y: the other firms' symmetric price)");
      const beta = 2 * b + d; const eq = bertrandD(Math.max(n, 2), d);
      const lo = c, hi = Math.max(eq.P * 1.6, c + 10);
      const brOthers = (p1) => (a + beta * c + d * p1) / (2 * beta); // 其余厂商对 P₁ 的最优反应（对称）
      const fns = [{ f: brOthers, cls: "line2" }];
      if (d > 0.05) fns.push({ f: (p1) => { const y = (2 * beta * p1 - a - beta * c) / d; return y >= lo && y <= hi * 1.2 ? y : NaN; }, cls: "line" });
      const res = lineChart({ fns, lo, hi, xlabel: "P₁", markerX: eq.P, markerLabel: `P* = ${fmt(eq.P)}`, uid: "olpd" });
      const items = [{ type: "dot", x: eq.P, y: eq.P, fill: "var(--orange-soft)", stroke: "var(--orange)", label: T("同时定价", "Simultaneous") }];
      if (n === 2 && d > 0.05) { const L = priceLeader(d); items.push({ type: "dot", x: L.P1, y: L.P2, fill: "var(--green-soft)", stroke: "var(--green)", label: T("价格领导", "Price leader") }); }
      box.innerHTML = chartBlock({ ...res, svg: overlay(res, lo, hi, items) }, [["var(--orange)", T("厂商 1 的最优反应", "Firm 1's best response")], ["var(--blue)", T("其余厂商的最优反应", "Other firms' best response")]]);
      return;
    }
    // 古诺 / 斯塔克伯格：产量空间
    if (n < 2) { lab.textContent = T("n = 1 是垄断：没有对手可反应。", "n = 1 is monopoly: no rival to respond to."); box.innerHTML = ""; return; }
    lab.textContent = n === 2
      ? T("产量空间里的最优反应曲线（向下倾斜 = 战略替代）", "Best-response curves in quantity space (downward-sloping = strategic substitutes)")
      : T("最优反应曲线（横轴 q₁，纵轴：其余每家厂商的对称产量）", "Best-response curves (x: q₁, y: each other firm's symmetric output)");
    const lo = 0, hi = (a - c) / b;
    const brOthers = (q1) => Math.max(0, (a - c - b * q1) / (b * n));
    const br1inv = (q1) => { const y = (a - c - 2 * b * q1) / (b * (n - 1)); return y >= 0 ? y : NaN; };
    const res = lineChart({ fns: [{ f: br1inv, cls: "line" }, { f: brOthers, cls: "line2" }], lo, hi, xlabel: "q₁", forceZero: true, uid: "olq" });
    const cq = cournot(n), st = stackelberg(n);
    const items = [{ type: "dot", x: cq.q, y: cq.q, fill: "var(--orange-soft)", stroke: "var(--orange)", label: T("古诺", "Cournot") }];
    if (model === "stackelberg") items.push({ type: "dot", x: st.q1, y: st.qf, fill: "var(--green-soft)", stroke: "var(--green)", label: T("斯塔克伯格", "Stackelberg") });
    if (path && path.length > 1) items.push({ type: "path", pts: path });
    box.innerHTML = chartBlock({ ...res, svg: overlay(res, lo, hi, items) }, [["var(--orange)", T("厂商 1 的最优反应", "Firm 1's best response")], ["var(--blue)", T("其余厂商的最优反应", "Other firms' best response")]]);
  }

  // ---------- 统计与表 ----------
  function drawStats() {
    const cur = current(); const { c } = S;
    const L = cur.P > 0 ? (cur.P - c) / cur.P : 0;
    const cell = (k, v, cls = "") => `<div class="stat"><div class="k">${k}</div><div class="v ${cls}">${v}</div></div>`;
    $("ol-stats").innerHTML =
      cell(T("均衡价格 P", "Price P"), fmt(cur.P), "acc") +
      cell(T("总产量 Q", "Total output Q"), fmt(cur.Q)) +
      cell(T("行业利润", "Industry profit"), fmt(cur.pi), cur.pi > 0 ? "pos" : "") +
      cell("HHI", fmt(cur.HHI, 2)) +
      cell(T("勒纳指数 (P − c)/P", "Lerner index (P − c)/P"), fmt(L, 2), L > 0 ? "neg" : "pos");
  }

  function drawTable() {
    const { n, d, c, model, ks, k } = S;
    const rows = [
      ["mono", T("垄断 / 完美卡特尔", "Monopoly / perfect cartel"), monopoly()],
      ["cournot", T("古诺，n = " + n, "Cournot, n = " + n), cournot(n)],
      ["stackelberg", T("斯塔克伯格（1 领 " + (n - 1) + " 从）", "Stackelberg (1 leader, " + (n - 1) + " followers)"), stackelberg(n)],
      ["bertrand", (ks ? T("产能 k = " + fmt(k) + " 后争价格，n = " + n, "Capacity k = " + fmt(k) + " then price, n = " + n) : T("伯特兰（同质），n = " + n, "Bertrand (homogeneous), n = " + n)), model === "bertrand" && ks ? { ...ksOutcome(n, k), HHI: 1 / n } : bertrandH(n)],
      ["bertrandD", T("伯特兰（差异化 d = " + d + "），n = " + n, "Bertrand (differentiated, d = " + d + "), n = " + n), bertrandD(n, d)],
      ["comp", T("完全竞争", "Perfect competition"), competitive()],
    ];
    const tr = (key, name, r) => {
      const hl = key === model ? ' class="hl"' : "";
      const L = r.P > 0 ? (r.P - c) / r.P : 0;
      return `<tr><th>${name}</th><td${hl}>${fmt(r.P)}</td><td${hl}>${fmt(r.Q)}</td><td${hl}>${fmt(r.pi)}</td><td${hl}>${fmt(r.CS)}</td><td${hl}>${fmt(r.DWL)}</td><td${hl}>${fmt(r.HHI, 2)}</td><td${hl}>${fmt(L, 2)}</td></tr>`;
    };
    $("ol-table").innerHTML = `<table class="pm"><tr><th></th><th>P</th><th>Q</th><th>${T("行业利润", "Industry π")}</th><th>${T("消费者剩余", "Consumer surplus")}</th><th>${T("无谓损失", "Deadweight loss")}</th><th>HHI</th><th>${T("勒纳", "Lerner")}</th></tr>${rows.map((r) => tr(...r)).join("")}</table>`
      + `<div class="demo-out-sm">${T("差异化一行的总产量是 n 家各自销量之和；它的消费者剩余取决于消费者怎么给“多样性”估值，这里不作比较（–）。", "In the differentiated row, Q sums the n firms' sales; its consumer surplus depends on how consumers value variety, so it is not compared here (–).")}</div>`;
  }

  // ---------- 解读 ----------
  function drawLog() {
    const { a, b, c, n, d, model, ks, k } = S; const lines = [];
    const push = (t, cls = "") => lines.push(`<div class="${cls}">${t}</div>`);
    if (a <= c) { push(T("需求截距 a 不高于成本 c：任何产量都亏钱，市场不存在。", "The demand intercept a is not above cost c: every unit loses money, so there is no market."), "bad"); $("ol-log").innerHTML = lines.join(""); return; }
    const mono = monopoly(), cq = cournot(n), comp = competitive();
    if (model === "cournot") {
      push(T(`最优反应：qᵢ = (a − c − b·Q₋ᵢ)/(2b)——对手每多产 1 单位，我最优少产 ${fmt(1 / 2, 2)} 单位（反应曲线向下倾斜：<b>战略替代</b>）。`, `Best response: qᵢ = (a − c − b·Q₋ᵢ)/(2b) — for each extra unit a rival produces, I cut ${fmt(1 / 2, 2)} unit (downward-sloping reaction curve: <b>strategic substitutes</b>).`));
      push(T(`均衡：每家 q* = (a − c)/(b(n + 1)) = <b>${fmt(cq.q)}</b>，P* = (a + nc)/(n + 1) = <b>${fmt(cq.P)}</b>，每家利润 <b>${fmt(cq.piEach)}</b>。`, `Equilibrium: each firm q* = (a − c)/(b(n + 1)) = <b>${fmt(cq.q)}</b>, P* = (a + nc)/(n + 1) = <b>${fmt(cq.P)}</b>, per-firm profit <b>${fmt(cq.piEach)}</b>.`), "ok");
      if (n >= 2) {
        const prev = cournot(n - 1);
        push(T(`从 n = ${n - 1} 到 n = ${n}：价格 ${fmt(prev.P)} → ${fmt(cq.P)}，在位者每家利润 ${fmt(prev.piEach)} → ${fmt(cq.piEach)}（掉了 ${fmt((1 - cq.piEach / prev.piEach) * 100, 0)}%）。`, `From n = ${n - 1} to n = ${n}: price ${fmt(prev.P)} → ${fmt(cq.P)}, each incumbent's profit ${fmt(prev.piEach)} → ${fmt(cq.piEach)} (a ${fmt((1 - cq.piEach / prev.piEach) * 100, 0)}% drop).`), "warn");
      }
      const eps = cq.Q > 0 ? cq.P / (b * cq.Q) : NaN;
      push(T(`勒纳指数 = HHI/ε 验算：(P − c)/P = ${fmt((cq.P - c) / cq.P, 3)}；HHI = 1/n = ${fmt(1 / n, 3)}，ε = P/(bQ) = ${fmt(eps, 3)}，HHI/ε = ${fmt((1 / n) / eps, 3)} ✓`, `Lerner = HHI/ε check: (P − c)/P = ${fmt((cq.P - c) / cq.P, 3)}; HHI = 1/n = ${fmt(1 / n, 3)}, ε = P/(bQ) = ${fmt(eps, 3)}, HHI/ε = ${fmt((1 / n) / eps, 3)} ✓`));
      push(T(`对比：垄断 P = ${fmt(mono.P)}、行业利润 ${fmt(mono.pi)}；完全竞争 P = ${fmt(comp.P)}。n → ∞ 时古诺价格趋向成本，但永远不到。`, `Compare: monopoly P = ${fmt(mono.P)}, industry profit ${fmt(mono.pi)}; perfect competition P = ${fmt(comp.P)}. As n → ∞ the Cournot price approaches cost but never reaches it.`));
    } else if (model === "stackelberg") {
      const st = stackelberg(n);
      if (n < 2) push(T("只有一家厂商，先动没有意义：这就是垄断。", "With one firm there is nobody to lead: this is monopoly."), "warn");
      else {
        push(T(`追随者的最优反应：q_f = (a − c − b·q₁)/(b·n)。领导者把它代入自己的利润 π₁ = q₁(a − c − b·q₁)/n，最大化得 <b>q₁ = (a − c)/(2b) = ${fmt(st.q1)}</b>——正好是垄断产量，与 n 无关。`, `The followers' best response: q_f = (a − c − b·q₁)/(b·n). The leader substitutes it into π₁ = q₁(a − c − b·q₁)/n and maximizes: <b>q₁ = (a − c)/(2b) = ${fmt(st.q1)}</b> — exactly the monopoly quantity, whatever n is.`));
        push(T(`每个追随者 q_f = <b>${fmt(st.qf)}</b>，P = <b>${fmt(st.P)}</b>；领导者利润 <b>${fmt(st.pi1)}</b>，追随者各 <b>${fmt(st.pif)}</b>（古诺时各 ${fmt(cq.piEach)}）。`, `Each follower q_f = <b>${fmt(st.qf)}</b>, P = <b>${fmt(st.P)}</b>; leader's profit <b>${fmt(st.pi1)}</b>, each follower's <b>${fmt(st.pif)}</b> (vs ${fmt(cq.piEach)} each under Cournot).`), "ok");
        push(T(`等利润线的直觉：领导者的每一条等利润线在它自己的反应曲线上达到最高点；沿着<b>对手</b>的反应曲线（蓝线）往右走，能碰到的等利润线越来越高，直到与蓝线相切——切点就是 (${fmt(st.q1)}, ${fmt(st.qf)})。它在交点右下方：领导者多产、对手让路。`, `Isoprofit intuition: each of the leader's isoprofit curves peaks on the leader's own reaction curve; moving right along the <b>rival's</b> reaction curve (blue) reaches ever higher isoprofits until one is tangent to it — the tangency is (${fmt(st.q1)}, ${fmt(st.qf)}), to the lower right of the crossing: the leader produces more and the rival gives way.`));
        push(T(`行业利润 ${fmt(st.pi)} < 古诺 ${fmt(cq.pi)}：先动优势是从对手和行业总利润里挖出来的；消费者受益（P 从 ${fmt(cq.P)} 降到 ${fmt(st.P)}）。承诺必须可观察、不可逆，否则退回古诺。`, `Industry profit ${fmt(st.pi)} < Cournot's ${fmt(cq.pi)}: the first-mover advantage is carved out of the rival and of total profit; consumers gain (P falls from ${fmt(cq.P)} to ${fmt(st.P)}). The commitment must be observable and irreversible, or the game slides back to Cournot.`), "warn");
      }
    } else if (model === "bertrandD") {
      const bd = bertrandD(n, d);
      if (n < 2) push(T("只有一家厂商：垄断。", "With one firm: monopoly."), "warn");
      else {
        push(T(`需求 Qᵢ = a − (2b + d)Pᵢ + d·P̄ⱼ。最优反应 Pᵢ = (a + (2b + d)c + d·P̄ⱼ)/(2(2b + d))：对手涨价 1，我最优涨 ${fmt(d / (2 * (2 * b + d)), 2)}（反应曲线向上倾斜：<b>战略互补</b>）。`, `Demand Qᵢ = a − (2b + d)Pᵢ + d·P̄ⱼ. Best response Pᵢ = (a + (2b + d)c + d·P̄ⱼ)/(2(2b + d)): when the rival raises price by 1, I raise by ${fmt(d / (2 * (2 * b + d)), 2)} (upward-sloping: <b>strategic complements</b>).`));
        push(T(`对称均衡 P* = (a + (2b + d)c)/(4b + d) = <b>${fmt(bd.P)}</b>，加成 P* − c = ${fmt(bd.P - c)}；每家销量 ${fmt(bd.qi)}，利润 <b>${fmt(bd.piEach)}</b>。d → ∞ 时 P* → c（伯特兰悖论）；d = 0 时每家是自己细分市场的垄断者。`, `Symmetric equilibrium P* = (a + (2b + d)c)/(4b + d) = <b>${fmt(bd.P)}</b>, markup P* − c = ${fmt(bd.P - c)}; each firm sells ${fmt(bd.qi)} and earns <b>${fmt(bd.piEach)}</b>. As d → ∞, P* → c (the Bertrand paradox); at d = 0 each firm is a monopolist in its own niche.`), "ok");
        if (n === 2 && d > 0.05) {
          const L = priceLeader(d);
          push(T(`价格领导（先公布价目表）：领导者 P₁ = ${fmt(L.P1)}，追随者 P₂ = ${fmt(L.P2)}；利润领导者 ${fmt(L.pi1)} vs 追随者 <b>${fmt(L.pi2)}</b>——<b>后动者赚得更多</b>：战略互补下先动是劣势。`, `Price leadership (publishing the first price list): leader P₁ = ${fmt(L.P1)}, follower P₂ = ${fmt(L.P2)}; profits leader ${fmt(L.pi1)} vs follower <b>${fmt(L.pi2)}</b> — <b>the second mover earns more</b>: under strategic complements, moving first is a disadvantage.`), "warn");
        }
        push(T(`差异化的现金价值：同质伯特兰利润 0，这里每家 ${fmt(bd.piEach)}——这就是“定位”值多少钱。`, `The cash value of differentiation: homogeneous Bertrand earns 0; here each firm earns ${fmt(bd.piEach)} — that is what “positioning” is worth.`));
      }
    } else {
      if (n < 2) push(T("只有一家厂商：垄断。", "With one firm: monopoly."), "warn");
      else if (!ks) {
        push(T(`任何高于 c 的对称价格都能被降价一分钱击破（抢到全部市场）；低于 c 亏钱。唯一均衡 <b>P = c = ${fmt(c)}</b>，Q = ${fmt(comp.Q)}，利润 0——n = ${n} 与 n = 100 一样。`, `Any symmetric price above c is broken by a one-cent cut that takes the whole market; below c loses money. Unique equilibrium <b>P = c = ${fmt(c)}</b>, Q = ${fmt(comp.Q)}, profit 0 — n = ${n} is the same as n = 100.`), "bad");
        push(T(`伯特兰悖论：n 从 1 到 2，价格从 ${fmt(mono.P)} 直接跳到 ${fmt(c)}。挡住这场自由落体的四条通道：产能有限（点上方按钮）、产品差异（切到差异化）、重复互动、搜寻成本。`, `The Bertrand paradox: as n goes from 1 to 2, price jumps from ${fmt(mono.P)} straight to ${fmt(c)}. Four things stop the free fall: capacity limits (press the button above), differentiation (switch models), repeated interaction, search costs.`));
      } else {
        const o = ksOutcome(n, k);
        if (!o.binding) push(T(`总产能 n·k = ${fmt(n * k)} ≥ 竞争产量 ${fmt(comp.Q)}：产能不构成约束，回到伯特兰悖论，P = c。`, `Total capacity n·k = ${fmt(n * k)} ≥ competitive output ${fmt(comp.Q)}: capacity does not bind, back to the Bertrand paradox, P = c.`), "bad");
        else {
          push(T(`产能有限：每家最多卖 k = ${fmt(k)}。市场出清价 P = a − b·n·k = <b>${fmt(o.P)}</b>，每家利润 ${fmt((o.P - c) * k)}。`, `Capacity binds: each firm can sell at most k = ${fmt(k)}. The market-clearing price is P = a − b·n·k = <b>${fmt(o.P)}</b>, each firm earns ${fmt((o.P - c) * k)}.`), "ok");
          push(T(`为什么不降价？你已经满负荷卖出 k 单位，降价一分钱抢来的订单接不下——只是白送钱。所以价格阶段停在出清价（产能不高于古诺水平时这是唯一均衡；更大的产能要用混合策略处理）。`, `Why not undercut? You already sell all k units at capacity; the extra orders a cut would win cannot be served — the cut just gives money away. So the price stage settles at the market-clearing price (the unique equilibrium when capacities are at or below Cournot levels; larger capacities need mixed strategies).`));
        }
        const brK = Math.max(0, (a - c - b * (n - 1) * k) / (2 * b));
        push(T(`产能阶段：给定对手各建 k = ${fmt(k)}，你的最优产能是 (a − c − b(n − 1)k)/(2b) = <b>${fmt(brK)}</b>——正是古诺的最优反应。大家同时这样选，不动点就是古诺产量 <b>${fmt(cq.q)}</b>，价格 ${fmt(cq.P)}：先定产能、再争价格 = 古诺。`, `Capacity stage: given rivals each build k = ${fmt(k)}, your best capacity is (a − c − b(n − 1)k)/(2b) = <b>${fmt(brK)}</b> — exactly the Cournot best response. When everyone chooses this way, the fixed point is the Cournot quantity <b>${fmt(cq.q)}</b> and price ${fmt(cq.P)}: capacity first, then price = Cournot.`), Math.abs(k - cq.q) < 0.3 ? "ok" : "warn");
      }
    }
    $("ol-log").innerHTML = lines.join("");
  }

  // ---------- tâtonnement ----------
  function stopTat() { if (timer) { clearInterval(timer); timer = null; } $("ol-tat").classList.remove("active"); }
  function startTat() {
    const { a, b, c, n } = S; if (n < 2 || a <= c) return;
    stopTat(); path = [[0, 0]]; let x = 0, y = 0, step = 0, turn = 0;
    const eq = cournot(n).q;
    $("ol-tat").classList.add("active");
    const log = $("ol-log");
    log.innerHTML = `<div>${T("从 (0, 0) 出发，厂商 1 与其余厂商轮流对彼此做最优反应：", "Starting from (0, 0), firm 1 and the other firms take turns best-responding to each other:")}</div>`;
    timer = setInterval(() => {
      if (turn === 0) x = Math.max(0, (a - c - b * (n - 1) * y) / (2 * b)); else y = Math.max(0, (a - c - b * x) / (b * n));
      path.push([x, y]); step++; turn = 1 - turn;
      log.innerHTML += `<div>${T("第", "Step")} ${step}${T("步：", ": ")}${turn === 1 ? T("厂商 1 → q₁ = ", "firm 1 → q₁ = ") : T("其余厂商 → q = ", "others → q = ")}<b>${fmt(turn === 1 ? x : y, 2)}</b></div>`;
      drawChart();
      if (step >= 14 || (Math.abs(x - eq) < 0.05 && Math.abs(y - eq) < 0.05)) {
        log.innerHTML += `<div class="ok">${T(`收敛到古诺均衡 (${fmt(eq)}, ${fmt(eq)})：每一步的调整幅度是上一步的 (n − 1)/(2n) = ${fmt((n - 1) / (2 * n), 2)} 倍，所以一定收敛。`, `Converges to the Cournot equilibrium (${fmt(eq)}, ${fmt(eq)}): each adjustment is (n − 1)/(2n) = ${fmt((n - 1) / (2 * n), 2)} times the previous one, so it must converge.`)}</div>`;
        stopTat();
      }
    }, 450);
  }

  // ---------- 渲染与事件 ----------
  function paint() {
    $("ol-dblock").hidden = S.model !== "bertrandD";
    $("ol-ksblock").hidden = S.model !== "bertrand";
    $("ol-kwrap").hidden = !S.ks;
    $("ol-ks").classList.toggle("active", S.ks);
    drawStats(); drawChart(); drawLog(); drawTable();
  }
  const bind = (id, key, out, parse = parseFloat) => $(id).addEventListener("input", (e) => {
    S[key] = parse(e.target.value); $(out).textContent = S[key]; stopTat(); path = null; paint();
  });
  bind("ol-a", "a", "ol-a-v"); bind("ol-b", "b", "ol-b-v"); bind("ol-c", "c", "ol-c-v"); bind("ol-n", "n", "ol-n-v", (v) => parseInt(v, 10)); bind("ol-d", "d", "ol-d-v"); bind("ol-k", "k", "ol-k-v");
  $("ol-seg").querySelectorAll("button").forEach((btn) => btn.addEventListener("click", () => {
    S.model = btn.dataset.m; stopTat(); path = null;
    $("ol-seg").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === btn));
    paint();
  }));
  $("ol-ks").addEventListener("click", () => { S.ks = !S.ks; if (S.ks) { S.k = Math.round(cournot(S.n).q * 2) / 2; $("ol-k").value = S.k; $("ol-k-v").textContent = S.k; } paint(); });
  $("ol-tat").addEventListener("click", () => { if (timer) { stopTat(); drawLog(); } else startTat(); });
  paint();
}
