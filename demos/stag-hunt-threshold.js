// 交互演示：猎鹿博弈的信任门槛——可编辑 2×2 猎鹿矩阵，自动算纯策略/混合策略均衡与风险占优门槛 p*（把代数过程写出来）；
// 拖“信念”滑块看猎鹿 vs 猎兔的期望收益曲线在 p* 处交叉；n 人最小努力面板看 q^n 怎么随人数塌掉；
// “杠杆”面板用三个开关（兜底保险 / 公开承诺 / 缩小群体）看门槛与结果怎么变。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // m[r*2+c] = [行玩家 A 的收益, 列玩家 B 的收益]；行/列 0 = 猎鹿，1 = 猎兔
  let m = [[4, 4], [0, 3], [3, 0], [3, 3]];
  let belief = 0.6;   // 你相信对方猎鹿的概率
  let n = 6;          // 最小努力博弈的人数
  let q = 0.9;        // 每个成员独立选高努力的概率
  const lev = { ins: false, pledge: false, shrink: false };
  const INS_BONUS = 2, PLEDGE_BONUS = 0.2;

  const names = [T("猎鹿", "Stag"), T("猎兔", "Hare")];
  const fmt = (x) => (Number.isInteger(x) ? String(x) : (Math.round(x * 100) / 100).toString());
  const pct = (x) => (x * 100).toFixed(0) + "%";

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🦌 猎鹿博弈：信任的门槛 p* 在哪里，怎么把它挪下来", "🦌 The stag hunt: where the threshold of trust p* sits, and how to move it")}</div>

      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("收益矩阵（前一个数是行玩家 A 的，后一个是列玩家 B 的；直接改数字）", "Payoff matrix (first number is row player A's, second is column player B's; edit the numbers)")}</label>
          <div id="sh-matrix"></div>
          <div class="pm-legend"><span><i style="background:var(--blue)"></i>${T("A 的最优反应", "A's best response")}</span><span><i style="background:var(--red)"></i>${T("B 的最优反应", "B's best response")}</span><span><i style="background:var(--orange);border-radius:2px"></i>${T("纯策略纳什均衡", "Pure Nash equilibrium")}</span></div>
          <div class="demo-btns"><button class="demo-btn" id="sh-reset">${T("恢复经典猎鹿 (4,0,3,3)", "Reset to the classic stag hunt (4,0,3,3)")}</button><button class="demo-btn" id="sh-preset-thin">${T("兔子变瘦：猎兔只值 1", "Starve the hare: hare worth 1")}</button><button class="demo-btn" id="sh-preset-bank">${T("银行挤兑 (110,0,100,100)", "Bank run (110,0,100,100)")}</button></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("均衡与门槛（代数过程）", "Equilibria and the threshold (the algebra)")}</label>
          <div class="demo-log" id="sh-log"></div>
        </div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("你的信念 p（你相信对方猎鹿的概率）=", "Your belief p (probability the other hunts stag) =")} <b id="sh-p">${belief.toFixed(2)}</b></label>
        <input class="demo-slider" type="range" min="0" max="1" step="0.01" value="${belief}" id="sh-p-in" />
        <div id="sh-chart"></div>
        <div class="stat-row">
          <div class="stat"><div class="k">${T("门槛 p*", "Threshold p*")}</div><div class="v acc" id="sh-pstar">–</div></div>
          <div class="stat"><div class="k">${T("猎鹿的期望收益", "E[payoff | stag]")}</div><div class="v" id="sh-ev-stag">–</div></div>
          <div class="stat"><div class="k">${T("猎兔的期望收益", "E[payoff | hare]")}</div><div class="v" id="sh-ev-hare">–</div></div>
          <div class="stat"><div class="k">${T("你的最优反应", "Your best response")}</div><div class="v" id="sh-verdict">–</div></div>
        </div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("n 人最小努力博弈：最弱的一环决定结果", "n-player minimum-effort game: the weakest link sets the outcome")}</label>
        <div class="demo-grid">
          <div>
            <label class="demo-label">${T("团队人数 n =", "Team size n =")} <b id="sh-n">${n}</b></label>
            <input class="demo-slider" type="range" min="2" max="12" step="1" value="${n}" id="sh-n-in" />
          </div>
          <div>
            <label class="demo-label">${T("每个成员选高努力的概率 q =", "Each member's probability of high effort q =")} <b id="sh-q">${q.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0.5" max="1" step="0.01" value="${q}" id="sh-q-in" />
          </div>
        </div>
        <div class="stat-row">
          <div class="stat"><div class="k">${T("全员高努力的概率 q^n", "P(everyone high) = q^n")}</div><div class="v acc" id="sh-qn">–</div></div>
          <div class="stat"><div class="k">${T("其余 n−1 人都高努力", "P(the other n−1 all high)")}</div><div class="v" id="sh-qn1">–</div></div>
          <div class="stat"><div class="k">${T("我高努力的期望收益", "E[payoff | I go high]")}</div><div class="v" id="sh-ev-high">–</div></div>
          <div class="stat"><div class="k">${T("我低努力的期望收益", "E[payoff | I go low]")}</div><div class="v" id="sh-ev-low">–</div></div>
          <div class="stat"><div class="k">${T("撑住高努力所需的 q", "q needed to sustain high effort")}</div><div class="v" id="sh-qreq">–</div></div>
        </div>
        <div class="stages" id="sh-stages"></div>
        <div class="demo-meta" id="sh-me-note"></div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("设计杠杆：每一条要么降低 p*，要么抬高 p", "Design levers: each one either lowers p* or raises p")}</label>
        <div class="demo-btns">
          <button class="demo-btn" data-lev="ins">${T("🛡 兜底保险：被放鸽子的收益 +" + INS_BONUS, "🛡 Insurance: sucker payoff +" + INS_BONUS)}</button>
          <button class="demo-btn" data-lev="pledge">${T("📣 公开承诺：信念 p +" + PLEDGE_BONUS, "📣 Public pledge: belief p +" + PLEDGE_BONUS)}</button>
          <button class="demo-btn" data-lev="shrink">${T("✂️ 缩小群体：人数减半", "✂️ Shrink the group: halve n")}</button>
        </div>
        <div class="cmp" id="sh-cmp"></div>
      </div>

      <p class="demo-tip">${T(
        "盯住 <strong>p*</strong>：每一条杠杆要么把门槛拉低（兜底保险改的是“被放鸽子”那一格），要么把你的信念抬高（公开承诺不改矩阵，只改 p）。再拖最小努力面板的 n：哪怕每个人都 90% 靠谱，人数一过 4，高努力的期望收益就跌破安全的 3——合作塌得比直觉快得多。试试“兔子变瘦”和“银行挤兑”两个预设，看门槛分别掉到 1/4 和升到 0.91。",
        "Watch <strong>p*</strong>: every lever either pulls the threshold down (insurance edits the “stood up” cell) or pushes your belief up (a public pledge leaves the matrix alone and changes only p). Then drag n in the minimum-effort panel: even with everyone 90% reliable, once the team passes 4 people the expected payoff from high effort drops below the safe 3 — cooperation collapses far faster than intuition suggests. Try the “starve the hare” and “bank run” presets to see the threshold fall to 1/4 and rise to 0.91."
      )}</p>
    </div>`;

  const A = (r, c) => m[r * 2 + c][0], B = (r, c) => m[r * 2 + c][1];

  // 有效参数（杠杆叠加在当前矩阵/信念/人数之上，不改输入框）
  const eff = () => ({
    a: A(0, 0), b: A(0, 1) + (lev.ins ? INS_BONUS : 0), c: A(1, 0), d: A(1, 1),
    p: Math.min(1, belief + (lev.pledge ? PLEDGE_BONUS : 0)),
    n: lev.shrink ? Math.max(2, Math.ceil(n / 2)) : n,
  });

  // 行玩家的门槛：a·p + b(1−p) ≥ c·p + d(1−p) ⇔ p ≥ (d−b)/[(a−c)+(d−b)]
  function threshold(a, b, c, d) {
    const up = a - c, down = d - b, den = up + down;
    if (den === 0) return { p: up > 0 ? 0 : 1, up, down, den, note: "flat" };
    const p = down / den;
    return { p: Math.min(1, Math.max(0, p)), raw: p, up, down, den };
  }

  function solve() {
    const brA = [[false, false], [false, false]], brB = [[false, false], [false, false]];
    for (let c = 0; c < 2; c++) { const mx = Math.max(A(0, c), A(1, c)); for (let r = 0; r < 2; r++) if (A(r, c) === mx) brA[r][c] = true; }
    for (let r = 0; r < 2; r++) { const mx = Math.max(B(r, 0), B(r, 1)); for (let c = 0; c < 2; c++) if (B(r, c) === mx) brB[r][c] = true; }
    const ne = [];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) if (brA[r][c] && brB[r][c]) ne.push([r, c]);
    const tA = threshold(A(0, 0), A(0, 1), A(1, 0), A(1, 1));                 // A 对 B 猎鹿概率的门槛
    const tB = threshold(B(0, 0), B(1, 0), B(0, 1), B(1, 1));                 // B 对 A 猎鹿概率的门槛
    const isStag = ne.length === 2 && ne.every(([r, c]) => r === c) && A(0, 0) > A(1, 1) && B(0, 0) > B(1, 1);
    // 风险占优：偏离损失之积
    const prodStag = (A(0, 0) - A(1, 0)) * (B(0, 0) - B(0, 1));
    const prodHare = (A(1, 1) - A(0, 1)) * (B(1, 1) - B(1, 0));
    // 混合均衡：B 猎鹿概率 = tA.raw（让 A 无差异），A 猎鹿概率 = tB.raw（让 B 无差异）
    const mixed = (tA.raw > 0 && tA.raw < 1 && tB.raw > 0 && tB.raw < 1) ? { qB: tA.raw, pA: tB.raw } : null;
    return { brA, brB, ne, tA, tB, isStag, prodStag, prodHare, mixed };
  }

  function paintMatrix(s) {
    const cell = (r, c) => {
      const isNe = s.ne.some(([a, b]) => a === r && b === c);
      const cls = [isNe ? "hl" : "", s.brA[r][c] ? "br" : "", s.brB[r][c] ? "br2" : ""].join(" ");
      return `<td class="${cls}"><input class="pm-in" data-r="${r}" data-c="${c}" data-p="0" value="${fmt(A(r, c))}" aria-label="A payoff" />, <input class="pm-in" data-r="${r}" data-c="${c}" data-p="1" value="${fmt(B(r, c))}" aria-label="B payoff" /></td>`;
    };
    root.querySelector("#sh-matrix").innerHTML = `<table class="pm">
      <tr><th></th><th><span class="p2">B</span>${T("：", ": ")}${names[0]}</th><th><span class="p2">B</span>${T("：", ": ")}${names[1]}</th></tr>
      <tr><th><span class="p1">A</span>${T("：", ": ")}${names[0]}</th>${cell(0, 0)}${cell(0, 1)}</tr>
      <tr><th><span class="p1">A</span>${T("：", ": ")}${names[1]}</th>${cell(1, 0)}${cell(1, 1)}</tr>
    </table>`;
    root.querySelectorAll("#sh-matrix input").forEach((inp) => {
      inp.addEventListener("change", () => {
        const v = parseFloat(inp.value);
        const idx = +inp.dataset.r * 2 + +inp.dataset.c, k = +inp.dataset.p;
        if (!isFinite(v)) { inp.value = fmt(m[idx][k]); return; }
        m[idx][k] = v;
        paint();
      });
    });
  }

  function paintLog(s) {
    const cellName = (r, c) => `(${names[r]}, ${names[c]}) = (${fmt(A(r, c))}, ${fmt(B(r, c))})`;
    const L = [];
    if (s.ne.length === 0) L.push(`<div class="warn">${T("没有纯策略纳什均衡。", "No pure-strategy Nash equilibrium.")}</div>`);
    else L.push(`<div class="ok">${T("纯策略纳什均衡", "Pure Nash equilibria")}${T("：", ": ")}${s.ne.map(([r, c]) => "<b>" + cellName(r, c) + "</b>").join(T("；", "; "))}</div>`);
    if (s.isStag) L.push(`<div>${T("这是一个<b>猎鹿博弈</b>：两条对角线都是均衡，(猎鹿, 猎鹿) 对两人都更好（收益占优）。", "This is a <b>stag hunt</b>: both diagonal cells are equilibria, and (Stag, Stag) is better for both (payoff-dominant).")}</div>`);
    else L.push(`<div class="warn">${T("当前数字不构成猎鹿博弈（需要两条对角线都是均衡，且左上角对两人都更好）。", "These numbers are not a stag hunt (both diagonals must be equilibria and the top-left must be better for both).")}</div>`);
    const t = s.tA;
    L.push(`<div>${T("A 的门槛：猎鹿的期望收益 ", "A's threshold: E[stag] = ")}${fmt(A(0, 0))}·p + ${fmt(A(0, 1))}·(1−p)${T("，猎兔的期望收益 ", ", E[hare] = ")}${fmt(A(1, 0))}·p + ${fmt(A(1, 1))}·(1−p)${T("。猎鹿更好 ⇔ p ≥ (d − b)/[(a − c) + (d − b)] = ", ". Stag is better ⇔ p ≥ (d − b)/[(a − c) + (d − b)] = ")}(${fmt(A(1, 1))} − ${fmt(A(0, 1))})/[(${fmt(A(0, 0))} − ${fmt(A(1, 0))}) + (${fmt(A(1, 1))} − ${fmt(A(0, 1))})] = ${t.den === 0 ? "–" : fmt(t.down) + "/" + fmt(t.den)} = <b>${t.den === 0 ? T("无门槛", "no threshold") : fmt(t.raw)}</b>${t.raw < 0 ? T("（≤ 0：猎鹿是弱占优策略，不需要任何信任）", " (≤ 0: stag is weakly dominant — no trust needed)") : t.raw > 1 ? T("（> 1：猎兔占优，再信任也不猎鹿）", " (> 1: hare dominates — no amount of trust helps)") : ""}</div>`);
    L.push(`<div>${T("B 的门槛（对 A 猎鹿概率）= ", "B's threshold (on A hunting stag) = ")}<b>${s.tB.den === 0 ? "–" : fmt(s.tB.raw)}</b></div>`);
    if (s.mixed) L.push(`<div>${T("混合策略均衡：A 以 ", "Mixed equilibrium: A hunts stag with probability ")}<b>${fmt(s.mixed.pA)}</b>${T(" 猎鹿，B 以 ", ", B with ")}<b>${fmt(s.mixed.qB)}</b>${T(" 猎鹿——各自恰好让对方无差异。它就是两个吸引域的分界线（刀锋）。", " — each makes the other exactly indifferent. It is the knife edge between the two basins.")}</div>`);
    if (s.isStag) {
      const stagRD = s.prodStag >= s.prodHare;
      L.push(`<div class="${stagRD ? "ok" : "bad"}">${T("风险占优：偏离损失之积 ", "Risk dominance: product of deviation losses ")}(${T("猎鹿", "stag")}) ${fmt(A(0, 0) - A(1, 0))}×${fmt(B(0, 0) - B(0, 1))} = ${fmt(s.prodStag)} vs (${T("猎兔", "hare")}) ${fmt(A(1, 1) - A(0, 1))}×${fmt(B(1, 1) - B(1, 0))} = ${fmt(s.prodHare)}${T(" → ", " → ")}<b>${stagRD ? T("猎鹿风险占优（p* ≤ 1/2，各押一半也敢猎鹿）", "stag is risk-dominant (p* ≤ 1/2: even a 50/50 guesser hunts stag)") : T("猎兔风险占优（p* > 1/2，收益占优与风险占优分道扬镳）", "hare is risk-dominant (p* > 1/2: payoff dominance and risk dominance point to different cells)")}</b></div>`);
    }
    root.querySelector("#sh-log").innerHTML = L.join("");
  }

  function paintBelief(s) {
    const e = eff();
    const t = threshold(e.a, e.b, e.c, e.d);
    const evS = e.a * e.p + e.b * (1 - e.p), evH = e.c * e.p + e.d * (1 - e.p);
    root.querySelector("#sh-p").textContent = belief.toFixed(2) + (lev.pledge ? T("（承诺后 " + e.p.toFixed(2) + "）", " (after pledge " + e.p.toFixed(2) + ")") : "");
    const res = lineChart({
      fns: [{ f: (p) => e.a * p + e.b * (1 - p), cls: "line" }, { f: (p) => e.c * p + e.d * (1 - p), cls: "line2" }],
      lo: 0, hi: 1, xlabel: T("p = 你相信对方猎鹿的概率", "p = your belief that the other hunts stag"),
      markerX: t.den === 0 ? null : t.p, markerLabel: t.den === 0 ? "" : "p* = " + fmt(t.p), forceZero: true, uid: "sh",
    });
    root.querySelector("#sh-chart").innerHTML = chartBlock(res, [["var(--orange)", T("猎鹿的期望收益", "Stag: expected payoff")], ["var(--blue)", T("猎兔的期望收益", "Hare: expected payoff")]]);
    const set = (id, v) => { root.querySelector(id).textContent = v; };
    set("#sh-pstar", t.den === 0 ? "–" : fmt(t.p) + (lev.ins ? T("（保险后）", " (with insurance)") : ""));
    set("#sh-ev-stag", fmt(evS)); set("#sh-ev-hare", fmt(evH));
    const v = root.querySelector("#sh-verdict"); v.className = "v";
    if (evS > evH) { v.textContent = T("猎鹿 🦌", "Stag 🦌"); v.classList.add("pos"); }
    else if (evS < evH) { v.textContent = T("猎兔 🐇", "Hare 🐇"); v.classList.add("neg"); }
    else { v.textContent = T("无差异", "Indifferent"); }
  }

  function paintMinEffort() {
    const e = eff();
    const nn = e.n;
    const qn = Math.pow(q, nn), qn1 = Math.pow(q, nn - 1);
    const evHigh = e.a * qn1 + e.b * (1 - qn1), evLow = e.c * qn1 + e.d * (1 - qn1);
    const t = threshold(e.a, e.b, e.c, e.d);
    const qreq = t.den === 0 || t.raw <= 0 ? 0 : t.raw >= 1 ? 1 : Math.pow(t.raw, 1 / (nn - 1));
    root.querySelector("#sh-n").textContent = n + (lev.shrink ? T("（缩小后 " + nn + "）", " (shrunk to " + nn + ")") : "");
    root.querySelector("#sh-q").textContent = q.toFixed(2);
    const set = (id, v) => { root.querySelector(id).textContent = v; };
    set("#sh-qn", pct(qn)); set("#sh-qn1", pct(qn1));
    const hi = root.querySelector("#sh-ev-high"), lo = root.querySelector("#sh-ev-low");
    hi.textContent = fmt(evHigh); lo.textContent = fmt(evLow);
    hi.className = "v " + (evHigh >= evLow ? "pos" : "neg"); lo.className = "v";
    set("#sh-qreq", qreq === 0 ? T("任何 q", "any q") : qreq === 1 ? T("不可能", "impossible") : pct(qreq));
    // 各人数下全员高努力的概率条
    let bars = "";
    for (let k = 2; k <= 12; k++) {
      const pk = Math.pow(q, k);
      const cur = k === nn;
      bars += `<div class="stage-bar"><div class="lab">${cur ? "▶ " : ""}n = ${k}</div><div class="track"><div class="fill" style="width:${(pk * 100).toFixed(1)}%;${cur ? "" : "opacity:.45"}"></div></div><div class="val">${pct(pk)}</div></div>`;
    }
    root.querySelector("#sh-stages").innerHTML = bars;
    root.querySelector("#sh-me-note").innerHTML = evHigh >= evLow
      ? T("在 n = " + nn + "、q = " + q.toFixed(2) + " 下，高努力的期望收益 " + fmt(evHigh) + " ≥ 低努力的 " + fmt(evLow) + "——<b>高努力是最优反应</b>，团队能撑住。", "At n = " + nn + " and q = " + q.toFixed(2) + ", E[high] = " + fmt(evHigh) + " ≥ E[low] = " + fmt(evLow) + " — <b>high effort is the best response</b>; the team holds.")
      : T("在 n = " + nn + "、q = " + q.toFixed(2) + " 下，其余 " + (nn - 1) + " 人全部高努力的概率只有 " + pct(qn1) + "，高努力的期望收益 " + fmt(evHigh) + " &lt; 低努力的 " + fmt(evLow) + "——<b>理性的选择是划水</b>，然后每个人都这么算，团队滑向最低努力。要撑住，每人可靠度至少要 " + (qreq === 1 ? "100%" : pct(qreq)) + "。", "At n = " + nn + " and q = " + q.toFixed(2) + ", the other " + (nn - 1) + " all go high with probability only " + pct(qn1) + "; E[high] = " + fmt(evHigh) + " &lt; E[low] = " + fmt(evLow) + " — <b>the rational choice is to coast</b>, everyone does the same arithmetic, and the team slides to minimum effort. To hold, each member would need reliability of at least " + (qreq === 1 ? "100%" : pct(qreq)) + ".");
  }

  function paintLevers() {
    root.querySelectorAll("[data-lev]").forEach((b) => b.classList.toggle("active", !!lev[b.dataset.lev]));
    const base = { a: A(0, 0), b: A(0, 1), c: A(1, 0), d: A(1, 1), p: belief, n };
    const e = eff();
    const row = (o) => {
      const t = threshold(o.a, o.b, o.c, o.d);
      const evS = o.a * o.p + o.b * (1 - o.p), evH = o.c * o.p + o.d * (1 - o.p);
      const qn = Math.pow(q, o.n);
      const stag = evS > evH;
      return { pstar: t.den === 0 ? "–" : fmt(t.p), p: o.p.toFixed(2), n: o.n, qn: pct(qn), stag, gap: fmt(evS - evH) };
    };
    const b0 = row(base), b1 = row(e);
    const cell = (title, r, hl) => `<div class="cmp-cell ${hl ? "hl" : ""}"><h5>${title}</h5>
      <div>${T("门槛 p*", "Threshold p*")}${T("：", ": ")}<b>${r.pstar}</b></div>
      <div>${T("信念 p", "Belief p")}${T("：", ": ")}<b>${r.p}</b></div>
      <div>${T("两人博弈里你的选择", "Your choice in the 2-player game")}${T("：", ": ")}<span class="pill ${r.stag ? "ok" : "bad"}">${r.stag ? T("猎鹿", "Stag") : T("猎兔", "Hare")}</span> <span style="color:var(--muted)">(${T("猎鹿 − 猎兔 = ", "stag − hare = ")}${r.gap})</span></div>
      <div>${T("团队人数", "Team size")}${T("：", ": ")}<b>${r.n}</b>${T("，全员高努力的概率 ", ", P(everyone high) = ")}<b>${r.qn}</b></div>
    </div>`;
    const any = lev.ins || lev.pledge || lev.shrink;
    root.querySelector("#sh-cmp").innerHTML = cell(T("不用杠杆", "No levers"), b0, false) + cell(any ? T("用上杠杆之后", "With the levers on") : T("（打开上面的开关）", "(toggle a lever above)"), b1, any && (b1.stag && !b0.stag || b1.pstar !== b0.pstar || b1.n !== b0.n));
  }

  function paint() {
    const s = solve();
    paintMatrix(s);
    paintLog(s);
    paintBelief(s);
    paintMinEffort();
    paintLevers();
  }

  root.querySelector("#sh-p-in").addEventListener("input", (ev) => { belief = +ev.target.value; paintBelief(solve()); paintLevers(); });
  root.querySelector("#sh-n-in").addEventListener("input", (ev) => { n = +ev.target.value; paintMinEffort(); paintLevers(); });
  root.querySelector("#sh-q-in").addEventListener("input", (ev) => { q = +ev.target.value; paintMinEffort(); paintLevers(); });
  root.querySelectorAll("[data-lev]").forEach((b) => b.addEventListener("click", () => { lev[b.dataset.lev] = !lev[b.dataset.lev]; paintBelief(solve()); paintMinEffort(); paintLevers(); }));
  root.querySelector("#sh-reset").addEventListener("click", () => { m = [[4, 4], [0, 3], [3, 0], [3, 3]]; paint(); });
  root.querySelector("#sh-preset-thin").addEventListener("click", () => { m = [[4, 4], [0, 1], [1, 0], [1, 1]]; paint(); });
  root.querySelector("#sh-preset-bank").addEventListener("click", () => { m = [[110, 110], [0, 100], [100, 0], [100, 100]]; paint(); });
  paint();
}
