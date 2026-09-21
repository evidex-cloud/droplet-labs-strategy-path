// 交互演示：价值网分析器。
// 标签 1：定义你、对手、供应商、买家、互补者，穷举所有子集算 V(S)，得到每个玩家的加入价值 AV(i) = V(N) − V(N∖{i})；
//         “复制一个供应商”按钮看原供应商的加入价值归零，“互补者”开关看你的加入价值上升。
// 标签 2：五力 → 五个模型参数（古诺 n、进入成本 F、供应商外部选择、买家外部选择、替代品接近度）→ 利润指数 + 雷达图。
// 标签 3：加入还是对抗巨头的 2×2 可编辑收益矩阵，自动圈最优反应与纳什均衡。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const fmt = (x) => (Number.isInteger(x) ? String(x) : (Math.round(x * 10) / 10).toFixed(1).replace(/\.0$/, ""));

  // ---------- 状态 ----------
  const st = {
    tab: 1,
    // 标签 1
    youCost: 20,
    rivalOn: false, rivalWtp: 85, rivalCost: 55,
    sup: [40],            // 供应商成本数组（1–2 个）
    buyers: [{ wtp: 100, boost: 30 }], // 买家：对你产品的 WTP，互补品带来的加价
    compOn: false, compCost: 10,
    // 标签 2
    rivalry: 1, barriers: 250, supConc: 0.2, buyConc: 0.2, subst: 0.2,
    // 标签 3
    m: [[6, 10], [2, 7], [5, 4], [-2, 3]], // [创业公司, 巨头]，idx = r*2+c；行 0=互补 1=竞争；列 0=欢迎 1=打压
  };

  // ---------- 合作博弈：V(S) 与加入价值 ----------
  function players() {
    const p = [{ id: "you", name: T("你", "You"), kind: "you" }];
    if (st.rivalOn) p.push({ id: "rival", name: T("对手", "Rival"), kind: "rival" });
    st.sup.forEach((c, i) => p.push({ id: "s" + i, name: T("供应商 ", "Supplier ") + String.fromCharCode(65 + i), kind: "sup", i }));
    st.buyers.forEach((b, i) => p.push({ id: "b" + i, name: T("买家 ", "Buyer ") + (i + 1), kind: "buyer", i }));
    if (st.compOn) p.push({ id: "comp", name: T("互补者", "Complementor"), kind: "comp" });
    return p;
  }
  // 子集 S 用位掩码表示；每个买家最多买一单位：从你（需你 + 至少一个供应商；互补者在场则可加价）或从对手买，取最好者
  function V(mask, P) {
    const has = (id) => P.some((p, k) => p.id === id && (mask >> k) & 1);
    const youIn = has("you"), rivalIn = has("rival"), compIn = has("comp");
    let minSup = Infinity;
    P.forEach((p, k) => { if (p.kind === "sup" && (mask >> k) & 1) minSup = Math.min(minSup, st.sup[p.i]); });
    let total = 0;
    P.forEach((p, k) => {
      if (p.kind !== "buyer" || !((mask >> k) & 1)) return;
      const b = st.buyers[p.i];
      let best = 0;
      if (youIn && minSup < Infinity) {
        const base = b.wtp - st.youCost - minSup;
        best = Math.max(best, base, compIn ? base + b.boost - st.compCost : -Infinity);
      }
      if (rivalIn) best = Math.max(best, st.rivalWtp - st.rivalCost);
      total += best;
    });
    return total;
  }
  function analyze() {
    const P = players();
    const full = (1 << P.length) - 1;
    const VN = V(full, P);
    const rows = P.map((p, k) => { const without = V(full & ~(1 << k), P); return { ...p, without, av: VN - without }; });
    return { P, VN, rows, subsets: 1 << P.length };
  }

  // ---------- 五力 → 参数 → 利润指数 ----------
  function forces() {
    const n0 = Math.round(st.rivalry);                 // 在位者数量
    const F = st.barriers;                             // 进入沉没成本
    const c = 20 + 30 * st.supConc;                    // 供应商外部选择越好，进价越高
    const a = 100 - 30 * st.buyConc;                   // 买家外部选择越好，需求截距越低
    const b = 1 + 2 * st.subst;                        // 替代品越近，需求越陡
    const pi = (n) => Math.max(0, (a - c) * (a - c) / (b * (n + 1) * (n + 1)));
    let n = n0;
    while (n < 8 && pi(n + 1) >= F) n++;               // 进入者只要 π(n+1) ≥ F 就进来
    const entrants = n - n0;
    const prof = pi(n);
    const best = 80 * 80 / 4;                          // a=100, c=20, b=1, n=1 的基准
    const index = Math.round(100 * prof / best);
    return { n0, n, entrants, F, a, b, c, prof, index, piNext: pi(n + 1) };
  }

  // ---------- 2×2 求解 ----------
  function solve2x2() {
    const A = (r, c) => st.m[r * 2 + c][0], B = (r, c) => st.m[r * 2 + c][1];
    const brA = [[false, false], [false, false]], brB = [[false, false], [false, false]];
    for (let c = 0; c < 2; c++) { const mx = Math.max(A(0, c), A(1, c)); for (let r = 0; r < 2; r++) if (A(r, c) === mx) brA[r][c] = true; }
    for (let r = 0; r < 2; r++) { const mx = Math.max(B(r, 0), B(r, 1)); for (let c = 0; c < 2; c++) if (B(r, c) === mx) brB[r][c] = true; }
    const ne = [];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) if (brA[r][c] && brB[r][c]) ne.push([r, c]);
    const domA = (A(0, 0) > A(1, 0) && A(0, 1) > A(1, 1)) ? 0 : (A(1, 0) > A(0, 0) && A(1, 1) > A(0, 1)) ? 1 : -1;
    const credible = B(1, 1) > B(1, 0); // 对着“竞争者”，巨头打压是否是最优反应
    return { brA, brB, ne, domA, credible };
  }
  const rowNames = [T("做互补者", "Complement"), T("做竞争者", "Compete")];
  const colNames = [T("欢迎", "Welcome"), T("打压", "Retaliate")];

  // ---------- 骨架 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🕸 价值网分析器：算加入价值、把五力变成参数、决定加入还是对抗", "🕸 The value-net analyzer: compute added value, turn five forces into parameters, decide whether to join or fight")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="vn-tabs">
          <button class="on" data-tab="1">${T("① 价值网与加入价值", "① Value net & added value")}</button>
          <button data-tab="2">${T("② 五力即博弈", "② Five forces as a game")}</button>
          <button data-tab="3">${T("③ 加入还是对抗", "③ Join or fight")}</button>
        </div>
      </div>
      <div id="vn-panel"></div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("你的加入价值", "Your added value")}</div><div class="v acc" id="vn-st-av">–</div></div>
        <div class="stat"><div class="k">${T("你最多能捕获的份额", "Max share you can capture")}</div><div class="v" id="vn-st-share">–</div></div>
        <div class="stat"><div class="k">${T("五力利润指数", "Five-forces profit index")}</div><div class="v" id="vn-st-index">–</div></div>
        <div class="stat"><div class="k">${T("加入/对抗博弈的均衡", "Join-or-fight equilibrium")}</div><div class="v" id="vn-st-ne">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "先在标签 ① 点“复制一个供应商”：<strong>供应商 A 的加入价值瞬间归零</strong>——它的成本和产品都没变，变的只是买家有了替代者；谈判力就是别人找不到替代者的程度。再把“互补者”打开：买家愿付更多，<strong>你的加入价值上升</strong>，而你的产品一个字没改。然后到标签 ② 拖五个滑块看利润指数怎么被结构决定，到标签 ③ 把“竞争者–欢迎”格里创业公司的 5 改成 8，看均衡从“加入”翻成“对抗”。",
        "In tab ① click “duplicate a supplier”: <strong>supplier A's added value collapses to zero</strong> — nothing about its cost or product changed, only that the buyer now has an alternative; bargaining power is the absence of substitutes. Then switch the complementor on: buyers pay more and <strong>your own added value rises</strong> without touching your product. In tab ② drag the five sliders to see how structure sets the profit index, and in tab ③ change the startup's 5 in the Compete–Welcome cell to 8 to watch the equilibrium flip from joining to fighting."
      )}</p>
    </div>`;

  const panel = root.querySelector("#vn-panel");

  // ---------- 标签 1 ----------
  function paintTab1() {
    const r = analyze();
    const colorOf = { you: "var(--orange)", rival: "var(--red)", sup: "var(--blue)", buyer: "var(--green)", comp: "var(--blue)" };
    const bars = r.rows.map((p) => {
      const w = r.VN > 0 ? Math.max(0, Math.min(100, 100 * p.av / r.VN)) : 0;
      return `<div class="bar2"><div class="lab">${p.name}</div><div class="track"><div class="fill" style="width:${w}%;background:${colorOf[p.kind]}"></div></div><div class="val"><b>${fmt(p.av)}</b></div></div>`;
    }).join("");
    const table = `<table class="pm"><tr><th>${T("玩家", "Player")}</th><th>${T("V(全体)", "V(all)")}</th><th>${T("V(去掉他)", "V(without)")}</th><th>${T("加入价值", "Added value")}</th></tr>${r.rows.map((p) => `<tr><th>${p.name}</th><td>${fmt(r.VN)}</td><td>${fmt(p.without)}</td><td class="${p.kind === "you" ? "hl" : ""}">${fmt(p.av)}</td></tr>`).join("")}</table>`;
    const sumAV = r.rows.reduce((s, p) => s + p.av, 0);
    const supRows = st.sup.map((c, i) => `<div class="demo-row"><span>${T("供应商 ", "Supplier ")}${String.fromCharCode(65 + i)}${T(" 的成本", " cost")}</span><span><input class="pm-in" data-k="sup" data-i="${i}" value="${fmt(c)}" /> ${i > 0 ? `<button class="demo-btn" data-act="rmsup" data-i="${i}">${T("移除", "Remove")}</button>` : ""}</span></div>`).join("");
    const buyerRows = st.buyers.map((b, i) => `<div class="demo-row"><span>${T("买家 ", "Buyer ")}${i + 1}${T("：对你产品的 WTP / 互补品加价", ": WTP for you / boost from complement")}</span><span><input class="pm-in" data-k="bwtp" data-i="${i}" value="${fmt(b.wtp)}" /> / <input class="pm-in" data-k="bboost" data-i="${i}" value="${fmt(b.boost)}" /> ${i > 0 ? `<button class="demo-btn" data-act="rmbuyer" data-i="${i}">${T("移除", "Remove")}</button>` : ""}</span></div>`).join("");
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("玩家与参数（可直接改数字）", "Players and parameters (edit the numbers)")}</label>
          <div class="demo-row"><span>${T("你的自有成本（不含进价）", "Your own cost (excluding the input)")}</span><input class="pm-in" data-k="youCost" value="${fmt(st.youCost)}" /></div>
          ${supRows}
          ${buyerRows}
          <div class="demo-row"><span>${T("对手：买家对它的 WTP / 它的成本", "Rival: buyers' WTP for it / its cost")}</span><span><input class="pm-in" data-k="rivalWtp" value="${fmt(st.rivalWtp)}" ${st.rivalOn ? "" : "disabled"} /> / <input class="pm-in" data-k="rivalCost" value="${fmt(st.rivalCost)}" ${st.rivalOn ? "" : "disabled"} /></span></div>
          <div class="demo-row"><span>${T("互补者的单位成本", "Complementor's unit cost")}</span><input class="pm-in" data-k="compCost" value="${fmt(st.compCost)}" ${st.compOn ? "" : "disabled"} /></div>
          <div class="demo-btns">
            <button class="demo-btn" data-act="dupsup" ${st.sup.length >= 2 ? "disabled" : ""}>${T("复制一个供应商", "Duplicate a supplier")}</button>
            <button class="demo-btn" data-act="addbuyer" ${st.buyers.length >= 2 ? "disabled" : ""}>${T("加一个买家", "Add a buyer")}</button>
            <button class="demo-btn ${st.compOn ? "active" : ""}" data-act="comp">${T("互补者", "Complementor")}${T("：", ": ")}${st.compOn ? T("开", "on") : T("关", "off")}</button>
            <button class="demo-btn ${st.rivalOn ? "active" : ""}" data-act="rival">${T("对手", "Rival")}${T("：", ": ")}${st.rivalOn ? T("在场", "present") : T("不在", "absent")}</button>
          </div>
          <div class="demo-meta">${T("模型：每个买家最多买一单位——从你这里买（需要你和至少一个供应商；互补者在场时买家多付“加价”、互补者收成本），或从对手那里买；V(S) = 子集 S 内所有买家能得到的最大净剩余之和。", "Model: each buyer buys at most one unit — from you (needs you plus at least one supplier; with the complementor present the buyer pays the boost and the complementor charges its cost) or from the rival; V(S) is the total net surplus attainable inside subset S.")} ${T("穷举了", "Enumerated")} <b>${r.subsets}</b> ${T("个子集。", "subsets.")}</div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("加入价值 AV(i) = V(全体) − V(全体去掉 i)（条长 = 占蛋糕的比例）", "Added value AV(i) = V(all) − V(all minus i) (bar length = share of the pie)")}</label>
          ${bars}
          <div class="demo-out">${T("蛋糕 V(全体) = ", "Pie V(all) = ")}<b>${fmt(r.VN)}</b>${T("；所有人加入价值之和 = ", "; sum of added values = ")}<b>${fmt(sumAV)}</b>${sumAV > r.VN + 1e-9 ? T("——大于蛋糕，所以没有人能拿到全部加入价值，分法要靠谈判（阶段 2.5）。", " — larger than the pie, so nobody gets their full added value; the split is bargaining (Stage 2.5).") : sumAV < r.VN - 1e-9 ? T("——小于蛋糕，有一部分价值“没有主人”，谁拿到看谈判力。", " — smaller than the pie, so part of the value has no owner; who gets it is bargaining power.") : T("——恰好等于蛋糕，核里只有一种分法。", " — exactly the pie: the core has a single allocation.")}</div>
          ${table}
        </div>
      </div>`;
    panel.querySelectorAll("input.pm-in").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value); if (!isFinite(v)) { paint(); return; }
      const k = inp.dataset.k, i = +inp.dataset.i;
      if (k === "sup") st.sup[i] = v; else if (k === "bwtp") st.buyers[i].wtp = v; else if (k === "bboost") st.buyers[i].boost = v; else st[k] = v;
      paint();
    }));
    panel.querySelectorAll("[data-act]").forEach((btn) => btn.addEventListener("click", () => {
      const a = btn.dataset.act, i = +btn.dataset.i;
      if (a === "dupsup" && st.sup.length < 2) st.sup.push(st.sup[0]);
      if (a === "rmsup") st.sup.splice(i, 1);
      if (a === "addbuyer" && st.buyers.length < 2) st.buyers.push({ wtp: 90, boost: 20 });
      if (a === "rmbuyer") st.buyers.splice(i, 1);
      if (a === "comp") st.compOn = !st.compOn;
      if (a === "rival") st.rivalOn = !st.rivalOn;
      paint();
    }));
  }

  // ---------- 标签 2 ----------
  function radar(vals, labels) {
    const cx = 160, cy = 130, R = 92, n = vals.length;
    const pt = (k, r) => { const ang = -Math.PI / 2 + (2 * Math.PI * k) / n; return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)]; };
    const rings = [0.33, 0.66, 1].map((f) => `<polygon points="${vals.map((_, k) => pt(k, R * f).join(",")).join(" ")}" fill="none" stroke="var(--line)" />`).join("");
    const axes = vals.map((_, k) => { const [x, y] = pt(k, R); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--line)" />`; }).join("");
    const poly = `<polygon points="${vals.map((v, k) => pt(k, R * Math.max(0.03, v)).join(",")).join(" ")}" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2" />`;
    const labs = vals.map((v, k) => { const [x, y] = pt(k, R + 22); const anchor = Math.abs(x - cx) < 6 ? "middle" : x > cx ? "start" : "end"; return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${anchor}" font-size="11" fill="var(--ink)">${labels[k]} <tspan fill="var(--muted)">${Math.round(v * 100)}%</tspan></text>`; }).join("");
    return `<svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif" style="width:100%;max-width:340px;display:block;margin:0 auto">${rings}${axes}${poly}${labs}<text x="160" y="252" text-anchor="middle" font-size="10.5" fill="var(--muted)">${T("红色面积越大，五力越强，利润越薄", "Bigger red area = stronger forces = thinner profit")}</text></svg>`;
  }
  function paintTab2() {
    const f = forces();
    const slider = (key, label, min, max, step, val, map) => `
      <div class="demo-block">
        <label class="demo-label">${label}${T("：", ": ")}<b>${val}</b> <span style="color:var(--muted)">→ ${map}</span></label>
        <input class="demo-slider" type="range" min="${min}" max="${max}" step="${step}" value="${st[key]}" data-key="${key}" />
      </div>`;
    const strength = [
      Math.min(1, (f.n - 1) / 6),
      1 - Math.min(1, f.F / 600),
      st.supConc, st.buyConc, st.subst,
    ];
    const labels = [T("对手竞争", "Rivalry"), T("进入威胁", "Entry threat"), T("供应商力量", "Supplier power"), T("买家力量", "Buyer power"), T("替代品", "Substitutes")];
    panel.innerHTML = `
      <div class="demo-grid">
        <div>
          ${slider("rivalry", T("① 对手竞争强度（在位者数量）", "① Rivalry (number of incumbents)"), 1, 6, 1, f.n0, T("古诺 n₀ = " + f.n0, "Cournot n₀ = " + f.n0))}
          ${slider("barriers", T("② 进入壁垒（进入沉没成本 F）", "② Entry barriers (sunk cost F)"), 0, 600, 10, f.F, T("进入者只要 π(n+1) ≥ F 就进来", "entrants come in while π(n+1) ≥ F"))}
          ${slider("supConc", T("③ 供应商集中度（供应商的外部选择）", "③ Supplier concentration (supplier's outside option)"), 0, 1, 0.05, st.supConc.toFixed(2), T("进价 c = 20 + 30×" + st.supConc.toFixed(2) + " = " + fmt(f.c), "input cost c = 20 + 30×" + st.supConc.toFixed(2) + " = " + fmt(f.c)))}
          ${slider("buyConc", T("④ 买家集中度（买家的外部选择）", "④ Buyer concentration (buyer's outside option)"), 0, 1, 0.05, st.buyConc.toFixed(2), T("需求截距 a = 100 − 30×" + st.buyConc.toFixed(2) + " = " + fmt(f.a), "demand intercept a = 100 − 30×" + st.buyConc.toFixed(2) + " = " + fmt(f.a)))}
          ${slider("subst", T("⑤ 替代品接近度（交叉弹性）", "⑤ Substitute closeness (cross-elasticity)"), 0, 1, 0.05, st.subst.toFixed(2), T("需求斜率 b = 1 + 2×" + st.subst.toFixed(2) + " = " + fmt(f.b), "demand slope b = 1 + 2×" + st.subst.toFixed(2) + " = " + fmt(f.b)))}
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("五力雷达（每根轴 = 该力量的强度）", "Five-forces radar (each axis = strength of that force)")}</label>
          ${radar(strength, labels)}
          <div class="demo-out">π(n) = (a − c)² / [b(n + 1)²] = (${fmt(f.a)} − ${fmt(f.c)})² / [${fmt(f.b)} × (${f.n} + 1)²] = <b>${fmt(f.prof)}</b><br/>${T("在位者 ", "incumbents ")}${f.n0}${T("，进入者 ", ", entrants ")}${f.entrants}${T("（进入直到 π(n+1) = ", " (entry stops when π(n+1) = ")}${fmt(f.piNext)} &lt; F = ${f.F}${T("）→ 稳定企业数 n = ", ") → stable n = ")}<b>${f.n}</b><br/>${T("利润指数（以 a=100, c=20, b=1, n=1 的垄断利润 1600 为 100）= ", "profit index (monopoly profit 1600 at a=100, c=20, b=1, n=1 = 100) = ")}<b>${f.index}</b></div>
          <div class="demo-meta">${T("每根滑块都是一个你学过的模型参数：① 阶段 11.1 的古诺 n；② 阶段 11.2 的进入成本 F；③④ 阶段 2.5 讨价还价里的外部选择——供应商的外部选择抬高你的进价，买家的外部选择压低你能收的价；⑤ 替代品让需求更陡。波特的“挑一个好行业”= 挑一组参数；“建壁垒”= 抬高 F。", "Each slider is a model parameter you have met: ① Cournot n from Stage 11.1; ② the entry cost F from Stage 11.2; ③④ the outside options of Stage 2.5's bargaining — a supplier's outside option raises your input cost, a buyer's lowers the price you can charge; ⑤ substitutes steepen demand. Porter's “pick a good industry” = pick a parameter set; “build barriers” = raise F.")}</div>
        </div>
      </div>`;
    panel.querySelectorAll("input.demo-slider").forEach((s) => s.addEventListener("input", () => { st[s.dataset.key] = +s.value; paint(); }));
  }

  // ---------- 标签 3 ----------
  function paintTab3() {
    const s = solve2x2();
    const A = (r, c) => st.m[r * 2 + c][0], B = (r, c) => st.m[r * 2 + c][1];
    const cell = (r, c) => {
      const isNe = s.ne.some(([a, b]) => a === r && b === c);
      const cls = [isNe ? "hl" : "", s.brA[r][c] ? "br" : "", s.brB[r][c] ? "br2" : ""].join(" ");
      return `<td class="${cls}"><input class="pm-in" data-r="${r}" data-c="${c}" data-p="0" value="${fmt(A(r, c))}" aria-label="startup" />, <input class="pm-in" data-r="${r}" data-c="${c}" data-p="1" value="${fmt(B(r, c))}" aria-label="incumbent" /></td>`;
    };
    const lines = [];
    lines.push(`<div>${T("巨头对“做竞争者”的最优反应：", "Incumbent's best response to “compete”: ")}<b>${s.credible ? colNames[1] : colNames[0]}</b>${s.credible ? T("——打压可信（例如靠阶段 3.3 的声誉），对抗的代价是真的。", " — retaliation is credible (e.g. via Stage 3.3 reputation); fighting really costs.") : T("——打压不可信（连锁店悖论，阶段 3.3）：事到临头它宁可容忍。", " — retaliation is not credible (chain-store paradox, Stage 3.3): when the moment comes it would rather tolerate.")}</div>`);
    if (s.domA >= 0) lines.push(`<div class="ok">${T("创业公司的占优策略：", "Startup's dominant strategy: ")}<b>${rowNames[s.domA]}</b></div>`);
    else lines.push(`<div>${T("创业公司没有占优策略——该加入还是对抗，取决于巨头会怎么做。", "The startup has no dominant strategy — join or fight depends on what the incumbent will do.")}</div>`);
    if (s.ne.length === 0) lines.push(`<div class="warn">${T("没有纯策略均衡：双方都在猜对方。", "No pure-strategy equilibrium: both sides are guessing.")}</div>`);
    else lines.push(`<div class="${s.ne.some(([r]) => r === 0) ? "ok" : "bad"}">${T("纯策略纳什均衡：", "Pure Nash equilibrium: ")}${s.ne.map(([r, c]) => `<b>(${rowNames[r]}, ${colNames[c]})</b>`).join(T("；", "; "))}</div>`);
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("收益（创业公司, 巨头）——直接改数字", "Payoffs (startup, incumbent) — edit the numbers")}</label>
          <table class="pm">
            <tr><th></th><th><span class="p2">${T("巨头", "Incumbent")}</span>${T("：", ": ")}${colNames[0]}</th><th><span class="p2">${T("巨头", "Incumbent")}</span>${T("：", ": ")}${colNames[1]}</th></tr>
            <tr><th><span class="p1">${T("创业公司", "Startup")}</span>${T("：", ": ")}${rowNames[0]}</th>${cell(0, 0)}${cell(0, 1)}</tr>
            <tr><th><span class="p1">${T("创业公司", "Startup")}</span>${T("：", ": ")}${rowNames[1]}</th>${cell(1, 0)}${cell(1, 1)}</tr>
          </table>
          <div class="pm-legend"><span><i style="background:var(--blue)"></i>${T("创业公司的最优反应", "Startup's best response")}</span><span><i style="background:var(--red)"></i>${T("巨头的最优反应", "Incumbent's best response")}</span><span><i style="background:var(--orange);border-radius:2px"></i>${T("纳什均衡", "Nash equilibrium")}</span></div>
          <div class="demo-btns">
            <button class="demo-btn" data-preset="base">${T("课文默认", "Lesson default")}</button>
            <button class="demo-btn" data-preset="judo">${T("柔道：竞争天花板 8", "Judo: compete ceiling 8")}</button>
            <button class="demo-btn" data-preset="cred">${T("可信打压：声誉让打压得 6", "Credible retaliation: 6 via reputation")}</button>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("求解", "Solution")}</label>
          <div class="demo-log">${lines.join("")}</div>
          <div class="demo-meta">${T("这是阶段 11.2 柔道策略与阶段 3.3 连锁店悖论的合体：创业公司该加入还是对抗，取决于两个数——它作为竞争者被容忍时的收益天花板，和巨头打压的可信度。", "This combines Stage 11.2's judo strategy with Stage 3.3's chain-store paradox: whether the startup joins or fights depends on two numbers — its payoff ceiling as a tolerated competitor, and the credibility of the incumbent's retaliation.")}</div>
        </div>
      </div>`;
    panel.querySelectorAll("input.pm-in").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value); if (!isFinite(v)) { paint(); return; }
      st.m[+inp.dataset.r * 2 + +inp.dataset.c][+inp.dataset.p] = v; paint();
    }));
    panel.querySelectorAll("[data-preset]").forEach((b) => b.addEventListener("click", () => {
      const p = b.dataset.preset;
      if (p === "base") st.m = [[6, 10], [2, 7], [5, 4], [-2, 3]];
      if (p === "judo") st.m = [[6, 10], [2, 7], [8, 4], [-2, 3]];
      if (p === "cred") st.m = [[6, 10], [2, 7], [5, 4], [-2, 6]];
      paint();
    }));
  }

  // ---------- 统计行 ----------
  function paintStats() {
    const r = analyze();
    const you = r.rows.find((p) => p.kind === "you");
    const f = forces();
    const s = solve2x2();
    const set = (id, v, cls) => { const el = root.querySelector(id); el.textContent = v; el.className = "v" + (cls ? " " + cls : ""); };
    set("#vn-st-av", fmt(you.av), you.av > 0 ? "acc" : "neg");
    set("#vn-st-share", r.VN > 0 ? Math.round(100 * Math.max(0, you.av) / r.VN) + "%" : "–", you.av > 0 ? "pos" : "neg");
    set("#vn-st-index", String(f.index), f.index >= 40 ? "pos" : f.index >= 15 ? "" : "neg");
    set("#vn-st-ne", s.ne.length ? s.ne.map(([rr, cc]) => rowNames[rr] + " / " + colNames[cc]).join(T("；", "; ")) : T("无纯策略均衡", "none (pure)"), s.ne.some(([rr]) => rr === 0) ? "pos" : "neg");
  }

  function paint() {
    if (st.tab === 1) paintTab1(); else if (st.tab === 2) paintTab2(); else paintTab3();
    paintStats();
  }
  root.querySelectorAll("#vn-tabs button").forEach((b) => b.addEventListener("click", () => {
    st.tab = +b.dataset.tab;
    root.querySelectorAll("#vn-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    paint();
  }));
  paint();
}
