// 交互演示：信号分离器。Tab 1「柠檬市场」：拖买家估价倍数与质量分布，看价格一轮一轮按 p → k·E[v|v≤p] 收敛到均衡
// （阿克洛夫 1970 的 0.75p 逻辑一般化），画 WTP(p) 与 45° 线的交点，并用「检验/质保」开关把质量以概率 q 公开、恢复交易。
// Tab 2「斯宾塞」：拖生产力、信号成本 c_L / c_H、高类型占比，算分离均衡的 e 区间、最省 e*（直觉标准）、工资与效用，
// 对比混同工资，列出低类型「模仿 / 不模仿」收益表；「成本均等化」滑块把 c_L 推向 c_H，看分离区间收缩到零。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 状态 ----------
  let tab = "lemons";
  // 柠檬市场
  let k = 1.5, vmin = 0, vmax = 2000, inspect = false, q = 0.5;
  // 斯宾塞
  let thL = 100, thH = 200, cL = 20, cH = 10, lam = 0.5, eq = 0, probe = null; // probe = 用户试探的 e（null = 跟随 e*）

  const money = (x) => (Math.abs(x) >= 10000 ? (x / 1000).toFixed(x % 1000 === 0 ? 0 : 2).replace(/\.?0+$/, "") + "k" : Number.isInteger(x) ? String(x) : x.toFixed(2).replace(/\.?0+$/, ""));
  const num = (x, d = 2) => (Number.isFinite(x) ? (Number.isInteger(x) ? String(x) : x.toFixed(d).replace(/\.?0+$/, "")) : "–");
  const pct = (x) => (x * 100).toFixed(x > 0 && x < 0.01 ? 2 : 0) + "%";

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🍋 信号分离器：柠檬市场的塌陷 × 斯宾塞的分离均衡", "🍋 The signaling separator: the collapse of the lemons market × Spence's separating equilibrium")}</div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("柠檬市场均衡价", "Lemons: equilibrium price")}</div><div class="v acc" id="sg-st-price">–</div></div>
        <div class="stat"><div class="k">${T("成交比例", "Fraction of cars traded")}</div><div class="v" id="sg-st-frac">–</div></div>
        <div class="stat"><div class="k">${T("最省分离信号 e*", "Least-cost separating e*")}</div><div class="v acc" id="sg-st-estar">–</div></div>
        <div class="stat"><div class="k">${T("混同工资", "Pooling wage")}</div><div class="v" id="sg-st-pool">–</div></div>
      </div>
      <div class="demo-block">
        <div class="demo-seg" id="sg-tabs">
          <button class="on" data-tab="lemons">${T("① 柠檬市场（阿克洛夫）", "① Lemons (Akerlof)")}</button>
          <button data-tab="spence">${T("② 文凭信号（斯宾塞）", "② Diploma signal (Spence)")}</button>
        </div>
      </div>

      <div id="sg-panel-lemons">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("买家估价 = 卖家估价 × k，k =", "Buyer's value = seller's value × k, k =")} <b id="sg-k-v">${k.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="1" max="2" step="0.05" value="${k}" id="sg-k" />
            <label class="demo-label">${T("最好的车在卖家眼里值（上限 b）=", "Best car's value to its seller (upper bound b) =")} <b id="sg-vmax-v">${vmax}</b></label>
            <input class="demo-slider" type="range" min="500" max="5000" step="100" value="${vmax}" id="sg-vmax" />
            <label class="demo-label">${T("最差的车在卖家眼里值（下限 a）=", "Worst car's value to its seller (lower bound a) =")} <b id="sg-vmin-v">${vmin}</b></label>
            <input class="demo-slider" type="range" min="0" max="1500" step="50" value="${vmin}" id="sg-vmin" />
            <label class="demo-switch"><input type="checkbox" id="sg-inspect" /> ${T("加入检验 / 质保：以概率 q 公开一辆车的真实质量", "Add inspection / warranty: reveal a car's true quality with probability q")}</label>
            <div id="sg-q-wrap" style="display:none">
              <label class="demo-label">${T("揭示概率 q =", "Reveal probability q =")} <b id="sg-q-v">${q.toFixed(2)}</b></label>
              <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${q}" id="sg-q" />
            </div>
            <div class="bar2"><span class="lab">${T("成交比例", "Traded")}</span><span class="track"><span class="fill" id="sg-frac-fill" style="width:0%"></span></span><span class="val" id="sg-frac-val">0%</span></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("买家愿付价 WTP(p) = k × E[v | v ≤ p] 与 45° 线 p：交点就是均衡", "Buyer's WTP(p) = k × E[v | v ≤ p] against the 45° line p: the crossing is the equilibrium")}</label>
            <div id="sg-chart"></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("一轮一轮地更新：买家按在售车辆的平均质量出价 → 更好的车退出 → 再出价……", "Round by round: buyers bid the average quality on offer → better cars withdraw → bid again …")}</label>
          <div class="demo-log" id="sg-lemons-log"></div>
        </div>
      </div>

      <div id="sg-panel-spence" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("低类型生产力 θ_L =", "Low type's productivity θ_L =")} <b id="sg-thL-v">${thL}</b></label>
            <input class="demo-slider" type="range" min="50" max="150" step="5" value="${thL}" id="sg-thL" />
            <label class="demo-label">${T("高类型生产力 θ_H =", "High type's productivity θ_H =")} <b id="sg-thH-v">${thH}</b></label>
            <input class="demo-slider" type="range" min="150" max="300" step="5" value="${thH}" id="sg-thH" />
            <label class="demo-label">${T("低类型每单位信号成本 c_L =", "Low type's cost per unit of signal c_L =")} <b id="sg-cL-v">${cL}</b></label>
            <input class="demo-slider" type="range" min="2" max="40" step="1" value="${cL}" id="sg-cL" />
            <label class="demo-label">${T("高类型每单位信号成本 c_H =", "High type's cost per unit of signal c_H =")} <b id="sg-cH-v">${cH}</b></label>
            <input class="demo-slider" type="range" min="1" max="30" step="1" value="${cH}" id="sg-cH" />
            <label class="demo-label">${T("高类型占比 λ =", "Share of high types λ =")} <b id="sg-lam-v">${lam.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${lam}" id="sg-lam" />
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("成本均等化（AI 让信号变得人人造得起）：把 c_L 推向 c_H，进度", "Cost equalizer (AI makes the signal cheap for everyone): push c_L toward c_H, progress")} <b id="sg-eq-v">0%</b> → ${T("有效 c_L =", "effective c_L =")} <b id="sg-cLeff-v">${cL}</b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.02" value="0" id="sg-eq" />
            <label class="demo-label">${T("试一个信号水平 e =", "Probe a signal level e =")} <b id="sg-probe-v">–</b> <button class="demo-btn" id="sg-probe-reset" style="margin-left:8px">${T("回到 e*", "Back to e*")}</button></label>
            <input class="demo-slider" type="range" min="0" max="30" step="0.5" value="5" id="sg-probe" />
            <div id="sg-range"></div>
            <div class="demo-log" id="sg-spence-log"></div>
          </div>
        </div>
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("低类型的账：模仿还是不模仿？（给定雇主相信「e ≥ e 门槛 = 高类型」）", "The low type's ledger: mimic or not? (given employers believe “e ≥ threshold = high type”)")}</label>
            <div id="sg-table-L"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("高类型的账：发信号还是不发？", "The high type's ledger: signal or not?")}</label>
            <div id="sg-table-H"></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("分离 vs 混同：谁更喜欢哪个？", "Separating vs pooling: who prefers which?")}</label>
          <div id="sg-cmp"></div>
        </div>
      </div>

      <p class="demo-tip">${T(
        "柠檬市场死掉<strong>不是因为买家傻，而是因为他们更新得对</strong>：每一轮出价都是在售车辆平均质量的 k 倍，可这恰恰把更好的车赶了出去。把下限 a 从 0 拉高、或打开检验开关，看交易怎么回来。切到斯宾塞：拖「成本均等化」——<strong>分离区间在坏类型负担得起信号的那一刻消失</strong>；再把 λ 拉到 0.7 以上，看所有人都更喜欢混同、却仍被锁在分离里。",
        "The lemons market dies <strong>not because buyers are stupid but because they update correctly</strong>: every round they bid k times the average quality on offer, and that is exactly what drives the better cars out. Raise the floor a above 0, or switch on inspection, and watch trade return. Then switch to Spence and drag the cost equalizer — <strong>separation disappears the moment the bad type can afford the signal</strong>. Push λ above 0.7 and see everyone prefer pooling while remaining locked in separation."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);

  // ---------- 柠檬市场计算 ----------
  // 在售车辆：v ∈ [a, min(p, b)]（p < a 时无人卖）。E[v | v ≤ p] = (a + min(p,b)) / 2。
  function lemons() {
    const a = vmin, b = Math.max(vmax, vmin + 50);
    const avg = (p) => (p < a ? NaN : (a + Math.min(p, b)) / 2);
    const wtp = (p) => k * avg(p);
    const offered = (p) => (p < a ? 0 : Math.min(1, (Math.min(p, b) - a) / (b - a)));
    // 闭式解
    let pstar, allTrade = false;
    if (k >= 2 || (k * a) / (2 - k) >= b) { pstar = (k * (a + b)) / 2; allTrade = true; }
    else pstar = (k * a) / (2 - k);
    const frac = allTrade ? 1 : a === 0 ? 0 : (pstar - a) / (b - a);
    // 迭代日志
    const rounds = [];
    let p = (k * (a + b)) / 2;
    for (let i = 0; i <= 60; i++) {
      const o = offered(p), av = avg(p), w = wtp(p);
      rounds.push({ i, p, o, av, w });
      if (Math.abs(w - p) < 0.05 || p < 0.5) break;
      p = w;
    }
    return { a, b, avg, wtp, offered, pstar, frac, allTrade, rounds };
  }

  function paintLemons() {
    const s = lemons();
    $("sg-k-v").textContent = k.toFixed(2); $("sg-vmax-v").textContent = String(vmax); $("sg-vmin-v").textContent = String(vmin);
    $("sg-q-v").textContent = q.toFixed(2);
    $("sg-q-wrap").style.display = inspect ? "" : "none";
    const total = inspect ? q + (1 - q) * s.frac : s.frac;
    // 图
    const hi = Math.max(k * s.b, 1);
    const res = lineChart({
      fns: [{ f: (p) => s.wtp(p), cls: "line" }, { f: (p) => p, cls: "line2" }],
      lo: 0, hi, xlabel: T("市价 p", "market price p"), forceZero: true,
      markerX: s.pstar, markerLabel: T("均衡 p* = ", "equilibrium p* = ") + money(s.pstar), uid: "sg",
    });
    $("sg-chart").innerHTML = chartBlock(res, [["var(--orange)", T("买家愿付 WTP(p)", "Buyer's WTP(p)")], ["var(--blue)", T("45° 线（WTP = p）", "45° line (WTP = p)")]]);
    // 日志
    const lines = [];
    const show = s.rounds.length > 9 ? [...s.rounds.slice(0, 6), null, ...s.rounds.slice(-2)] : s.rounds;
    for (const r of show) {
      if (r === null) { lines.push(`<div>…${T("（每轮乘以 ", " (each round multiplies by ")}${(k / 2).toFixed(3)}${T("）", ")")}</div>`); continue; }
      if (r.o === 0 && r.p < s.a) { lines.push(`<div class="bad">${T("第 ", "Round ")}${r.i}${T(" 轮：价格 ", ": price ")}${money(r.p)} ${T("低于最差的车的价值，没有人卖。", "is below the worst car's value; nobody sells.")}</div>`); continue; }
      lines.push(`<div>${T("第 ", "Round ")}${r.i}${T(" 轮：价格 ", ": price ")}<b>${money(r.p)}</b> → ${T("在售：v ≤ ", "on offer: v ≤ ")}${money(Math.min(r.p, s.b))}${T("（占全部车的 ", " (")}${pct(r.o)}${T("），平均质量 ", " of all cars), average quality ")}${money(r.av)}${T("，买家只愿付 ", ", buyers will pay only ")}<b>${money(r.w)}</b></div>`);
    }
    if (s.allTrade) lines.push(`<div class="ok">${T("k 足够大（买家溢价 ≥ 100%，或最差的车也够值钱）：所有车都成交，价格 ", "k is large enough (buyer's premium ≥ 100%, or even the worst car is worth enough): every car trades at ")}${money(s.pstar)}${T("。", ".")}</div>`);
    else if (s.a === 0) lines.push(`<div class="bad">${T("极限：价格 → 0，成交量 → 0。每一笔交易本来都能创造 ", "Limit: price → 0, volume → 0. Every trade would have created ")}${pct(k - 1)}${T(" 的价值，一笔也没做成——买家每一步都算对了。", " of value, and none happened — buyers got every step right.")}</div>`);
    else lines.push(`<div class="warn">${T("收敛到 p* = k·a/(2 − k) = ", "Converges to p* = k·a/(2 − k) = ")}${money(s.pstar)}${T("：只有 v ≤ ", ": only cars with v ≤ ")}${money(s.pstar)}${T(" 的车成交（", " trade (")}${pct(s.frac)}${T("），更好的车被逆向选择挤出市场。", "); the better cars are squeezed out by adverse selection.")}</div>`);
    if (inspect) lines.push(`<div class="ok">${T("检验 / 质保：", "Inspection / warranty: ")}${pct(q)}${T(" 的车质量公开，按真实价值（v 到 k·v 之间）全部成交；其余 ", " of cars have their quality revealed and all trade at true value (between v and k·v); the remaining ")}${pct(1 - q)}${T(" 仍在匿名池里按柠檬逻辑定价。总成交比例 = ", " stay in the anonymous pool priced by lemons logic. Total traded = ")}${pct(q)} + ${pct(1 - q)} × ${pct(s.frac)} = <b>${pct(total)}</b>${T("。信息公开越多，市场活得越好——这就是 CarFax、认证二手车与平台评分存在的理由。", ". The more information is public, the more the market lives — the reason CarFax, certified pre-owned programs and platform ratings exist.")}</div>`);
    $("sg-lemons-log").innerHTML = lines.join("");
    // 条与统计
    $("sg-frac-fill").style.width = (total * 100).toFixed(1) + "%"; $("sg-frac-val").textContent = pct(total);
    $("sg-st-price").textContent = s.a === 0 && !s.allTrade ? "0" : money(s.pstar);
    const fv = $("sg-st-frac"); fv.textContent = pct(total); fv.className = "v " + (total === 0 ? "neg" : total >= 0.99 ? "pos" : "");
  }

  // ---------- 斯宾塞计算 ----------
  function spence() {
    const cLe = cH + (1 - eq) * (cL - cH);
    const d = thH - thL;
    const sep = cLe > cH + 1e-9;
    const eLo = d / cLe, eHi = d / cH; // 低类型不模仿：e ≥ d/c_L；高类型愿意：e ≤ d/c_H
    const estar = sep ? eLo : NaN;
    const wPool = lam * thH + (1 - lam) * thL;
    const uHsep = sep ? thH - cH * estar : NaN, uLsep = thL;
    const waste = sep ? lam * cH * estar : 0;
    const e = probe == null ? (sep ? estar : 0) : probe;
    return { cLe, d, sep, eLo, eHi, estar, wPool, uHsep, uLsep, waste, e };
  }

  function rangeSvg(s) {
    const W = 560, H = 78, L = 30, R = W - 20;
    const emax = Math.max(s.eHi * 1.3, s.e * 1.15, 1);
    const X = (e) => L + (Math.min(e, emax) / emax) * (R - L);
    let g = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" style="width:100%;display:block;margin-top:8px">`;
    g += `<line x1="${L}" y1="44" x2="${R}" y2="44" stroke="var(--line)" stroke-width="1.5"/>`;
    for (let i = 0; i <= 5; i++) { const ev = (emax * i) / 5, x = X(ev); g += `<line x1="${x.toFixed(1)}" y1="40" x2="${x.toFixed(1)}" y2="48" stroke="var(--line)"/><text x="${x.toFixed(1)}" y="62" text-anchor="middle" font-size="10" fill="var(--muted)">${num(ev, 1)}</text>`; }
    g += `<text x="${R}" y="76" text-anchor="end" font-size="10" fill="var(--muted)">${T("信号水平 e →", "signal level e →")}</text>`;
    if (s.sep) {
      const x1 = X(s.eLo), x2 = X(s.eHi);
      g += `<rect x="${x1.toFixed(1)}" y="30" width="${Math.max(2, x2 - x1).toFixed(1)}" height="28" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="1.5" rx="3"/>`;
      g += `<text x="${((x1 + x2) / 2).toFixed(1)}" y="22" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--orange-ink)">${T("分离区间 ", "separating range ")}${num(s.eLo)} ≤ e ≤ ${num(s.eHi)}</text>`;
      g += `<circle cx="${x1.toFixed(1)}" cy="44" r="5" fill="var(--orange)"/>`;
    } else {
      g += `<text x="${((L + R) / 2).toFixed(1)}" y="22" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--red)">${T("没有分离区间：坏类型负担得起同样的信号（c_L ≤ c_H）", "No separating range: the bad type can afford the same signal (c_L ≤ c_H)")}</text>`;
    }
    const xe = X(s.e);
    g += `<line x1="${xe.toFixed(1)}" y1="26" x2="${xe.toFixed(1)}" y2="62" stroke="var(--blue)" stroke-width="2" stroke-dasharray="4 3"/><text x="${xe.toFixed(1)}" y="74" text-anchor="${xe > R - 40 ? "end" : "middle"}" font-size="10" fill="var(--blue)">e = ${num(s.e)}</text>`;
    g += `</svg>`;
    return g;
  }

  function paintSpence() {
    const s = spence();
    $("sg-thL-v").textContent = String(thL); $("sg-thH-v").textContent = String(thH); $("sg-cL-v").textContent = String(cL); $("sg-cH-v").textContent = String(cH);
    $("sg-lam-v").textContent = lam.toFixed(2); $("sg-eq-v").textContent = pct(eq); $("sg-cLeff-v").textContent = num(s.cLe);
    $("sg-probe-v").textContent = num(s.e) + (probe == null ? T("（= e*）", " (= e*)") : "");
    const ps = $("sg-probe"); ps.max = String(Math.max(30, Math.ceil(s.eHi * 1.5))); if (probe == null) ps.value = String(Number.isFinite(s.e) ? s.e : 0);
    $("sg-range").innerHTML = rangeSvg(s);

    // 给定门槛 e：雇主相信 e ≥ 门槛为高类型
    const e = s.e;
    const Lmimic = thH - s.cLe * e, Lstay = thL;
    const Hsig = thH - cH * e, Hstay = thL;
    const lMim = Lmimic > Lstay + 1e-9, hSig = Hsig >= Hstay - 1e-9;
    const lines = [];
    if (s.sep) {
      lines.push(`<div>${T("低类型不模仿需要 e ≥ (θ_H − θ_L)/c_L = ", "Low type won't mimic when e ≥ (θ_H − θ_L)/c_L = ")}${s.d}/${num(s.cLe)} = <b>${num(s.eLo)}</b>${T("；高类型愿意发信号需要 e ≤ (θ_H − θ_L)/c_H = ", "; high type is willing when e ≤ (θ_H − θ_L)/c_H = ")}${s.d}/${cH} = <b>${num(s.eHi)}</b>${T("。", ".")}</div>`);
      lines.push(`<div class="ok">${T("直觉标准（赵–克雷普斯 1987）只留下最省的一个：", "The Intuitive Criterion (Cho–Kreps 1987) keeps only the cheapest: ")}<b>e* = ${num(s.estar)}</b>${T("。高类型净得 ", ". High type nets ")}${thH} − ${cH} × ${num(s.estar)} = <b>${num(s.uHsep)}</b>${T("，低类型得 ", ", low type gets ")}<b>${thL}</b>${T("；社会为这个信号付出 λ·c_H·e* = ", "; society pays λ·c_H·e* = ")}${num(s.waste)}${T(" / 人，而产出一点没变。", " per worker for a signal that adds no output.")}</div>`);
    } else {
      lines.push(`<div class="bad">${T("有效 c_L = ", "Effective c_L = ")}${num(s.cLe)} ≤ c_H = ${cH}${T("：低类型模仿任何信号都不比高类型更贵，单交叉条件失效，任何 e 都分不出人——只剩混同均衡，所有人拿 ", ": mimicking any signal is no costlier for the low type than for the high type; single crossing fails and no e can separate — only pooling survives, everyone earns ")}<b>${num(s.wPool)}</b>${T("。", ".")}</div>`);
    }
    if (probe != null) {
      if (lMim && hSig) lines.push(`<div class="warn">${T("在 e = ", "At e = ")}${num(e)}${T("：低类型也会模仿（净得 ", ": the low type mimics too (nets ")}${num(Lmimic)} > ${thL}${T("），雇主的信念被证伪——两类人都发信号，回到混同。", "), so the employer's belief is falsified — both types signal and we are back to pooling.")}</div>`);
      else if (!hSig) lines.push(`<div class="warn">${T("在 e = ", "At e = ")}${num(e)}${T("：信号太贵，高类型也不愿意发（净得 ", ": the signal is too dear even for the high type (nets ")}${num(Hsig)} < ${thL}${T("），没人发信号。", "); nobody signals.")}</div>`);
      else lines.push(`<div class="ok">${T("在 e = ", "At e = ")}${num(e)}${T("：低类型不模仿、高类型愿意——这是一个分离均衡", ": the low type won't mimic and the high type is willing — a separating equilibrium")}${e > s.eLo + 1e-9 ? T("，但比 e* 更浪费（直觉标准会淘汰它：高类型偏离到略高于 " + num(s.eLo) + " 的 e 会更好，而低类型绝不会跟）。", ", but more wasteful than e* (the Intuitive Criterion discards it: a high type deviating to an e just above " + num(s.eLo) + " does better, and a low type would never follow).") : T("，而且是最省的。", ", and the cheapest one.")}</div>`);
    }
    $("sg-spence-log").innerHTML = lines.join("");

    // 低类型 / 高类型的账（.pm 表）
    const row = (label, w, c, net, hl) => `<tr><th>${label}</th><td>${num(w)}</td><td>${num(c)}</td><td class="${hl ? "hl" : ""}">${num(net)}</td></tr>`;
    const head = `<tr><th></th><th>${T("工资", "Wage")}</th><th>${T("信号成本", "Signal cost")}</th><th>${T("净收益", "Net")}</th></tr>`;
    $("sg-table-L").innerHTML = `<table class="pm">${head}${row(T("不发信号（被当作低类型）", "No signal (treated as low)"), thL, 0, Lstay, !lMim)}${row(T("模仿：e = ", "Mimic: e = ") + num(e) + T("（被当作高类型）", " (treated as high)"), thH, s.cLe * e, Lmimic, lMim)}</table><div class="demo-meta">${lMim ? T("模仿更划算 → 信号失效。", "Mimicking pays → the signal fails.") : Math.abs(Lmimic - Lstay) < 1e-6 ? T("恰好无差异：这正是最省分离均衡 e* 的定义。", "Exactly indifferent: that is the definition of the least-cost e*.") : T("不模仿更划算 → 低类型自我暴露。", "Not mimicking pays → the low type reveals himself.")}</div>`;
    $("sg-table-H").innerHTML = `<table class="pm">${head}${row(T("不发信号（被当作低类型）", "No signal (treated as low)"), thL, 0, Hstay, !hSig)}${row(T("发信号：e = ", "Signal: e = ") + num(e), thH, cH * e, Hsig, hSig)}</table><div class="demo-meta">${hSig ? T("发信号更划算 → 高类型愿意付这个代价。", "Signaling pays → the high type accepts the cost.") : T("信号太贵 → 高类型也放弃。", "Too expensive → even the high type gives up.")}</div>`;

    // 分离 vs 混同
    const hPrefPool = s.sep ? s.wPool > s.uHsep + 1e-9 : true;
    $("sg-cmp").innerHTML = `<div class="cmp">
      <div class="cmp-cell ${s.sep && !hPrefPool ? "hl" : "cold"}"><h5>${T("分离均衡（e* = ", "Separating equilibrium (e* = ")}${s.sep ? num(s.estar) : "–"}${T("）", ")")}</h5>
        <div>${T("高类型净得 ", "High type nets ")}<b>${s.sep ? num(s.uHsep) : "–"}</b>${T("，低类型得 ", ", low type gets ")}<b>${thL}</b></div>
        <div class="demo-meta">${T("信息被揭示，但高类型烧掉了 ", "Information is revealed, but the high type burns ")}${s.sep ? num(cH * s.estar) : "–"}${T(" 的真实资源。", " of real resources.")}</div></div>
      <div class="cmp-cell ${hPrefPool ? "hl" : "cold"}"><h5>${T("混同均衡（无人发信号）", "Pooling equilibrium (nobody signals)")}</h5>
        <div>${T("所有人拿期望生产力 ", "Everyone earns expected productivity ")}${lam.toFixed(2)} × ${thH} + ${(1 - lam).toFixed(2)} × ${thL} = <b>${num(s.wPool)}</b></div>
        <div class="demo-meta">${s.sep ? (hPrefPool ? T("高类型也更喜欢混同（" + num(s.wPool) + " > " + num(s.uHsep) + "），可只要雇主会读信号，他就被迫发——一场没人想要的军备竞赛。", "Even the high type prefers pooling (" + num(s.wPool) + " > " + num(s.uHsep) + "), yet as long as employers read signals he is forced to send one — an arms race nobody wants.") : T("高类型更喜欢分离（" + num(s.uHsep) + " > " + num(s.wPool) + "）：他宁可花钱证明自己。", "The high type prefers separation (" + num(s.uHsep) + " > " + num(s.wPool) + "): he would rather pay to prove himself.")) : T("这是唯一剩下的均衡。", "This is the only equilibrium left.")}</div></div>
    </div>`;

    const ev = $("sg-st-estar"); ev.textContent = s.sep ? num(s.estar) : T("无（混同）", "none (pooling)"); ev.className = "v " + (s.sep ? "acc" : "neg");
    $("sg-st-pool").textContent = num(s.wPool);
  }

  // ---------- 事件 ----------
  root.querySelectorAll("#sg-tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.tab;
    root.querySelectorAll("#sg-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    $("sg-panel-lemons").style.display = tab === "lemons" ? "" : "none";
    $("sg-panel-spence").style.display = tab === "spence" ? "" : "none";
  }));
  const on = (id, fn) => $(id).addEventListener("input", (e) => { fn(e.target); });
  on("sg-k", (t) => { k = +t.value; paintLemons(); });
  on("sg-vmax", (t) => { vmax = +t.value; if (vmin > vmax - 50) { vmin = Math.max(0, vmax - 50); $("sg-vmin").value = String(vmin); } paintLemons(); });
  on("sg-vmin", (t) => { vmin = Math.min(+t.value, vmax - 50); t.value = String(vmin); paintLemons(); });
  on("sg-q", (t) => { q = +t.value; paintLemons(); });
  $("sg-inspect").addEventListener("change", (e) => { inspect = e.target.checked; paintLemons(); });
  on("sg-thL", (t) => { thL = +t.value; paintSpence(); });
  on("sg-thH", (t) => { thH = +t.value; paintSpence(); });
  on("sg-cL", (t) => { cL = +t.value; paintSpence(); });
  on("sg-cH", (t) => { cH = +t.value; paintSpence(); });
  on("sg-lam", (t) => { lam = +t.value; paintSpence(); });
  on("sg-eq", (t) => { eq = +t.value; paintSpence(); });
  on("sg-probe", (t) => { probe = +t.value; paintSpence(); });
  $("sg-probe-reset").addEventListener("click", () => { probe = null; paintSpence(); });

  paintLemons();
  paintSpence();
}
