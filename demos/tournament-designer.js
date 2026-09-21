// 交互演示：锦标赛设计器 —— 三页沙盘。
// 页 1：两人锦标赛（拉齐尔–罗森）：奖差、噪声、成本、能力差 → 由一阶条件 (W1−W2)·g(a) = k·e 解出均衡努力、胜率、期望收益与老板利润；
//       可开启“破坏”选项（Lazear 1989），看破坏随奖差一起上升。
// 页 2：塔洛克竞赛：奖品 V、人数 n、指数 r → 每人投入、总耗散份额，并画耗散份额随 n 的曲线。
// 页 3：8 人淘汰赛（Rosen 1986）：可编辑四级奖金 → 各轮“赢与输的差距”，标出最疲软的一轮；线性 / 凸奖金预设。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = 100; // 每单位产出的价值
  const SQ2PI = Math.sqrt(2 * Math.PI);
  const phi = (z) => Math.exp(-z * z / 2) / SQ2PI;
  const Phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2));
  function erf(x) {
    const t = 1 / (1 + 0.3275911 * Math.abs(x));
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return x < 0 ? -y : y;
  }
  const fmt = (x, d = 1) => (isFinite(x) ? (+x).toFixed(d).replace(/\.?0+$/, "") : "–");
  const money = (x) => (isFinite(x) ? Math.round(x).toLocaleString(en ? "en-US" : "zh-CN") : "–");

  // ---------- 状态 ----------
  const s1 = { spread: 1418, sigma: 4, k: 10, gap: 0, w2: 300, sab: false, m: 20 };
  const s2 = { V: 1000, n: 2, r: 1 };
  const s3 = { w: [100, 75, 50, 25] };
  let tab = 1;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🏆 锦标赛设计器：奖差、噪声、耗散与凸奖金", "🏆 The tournament designer: spread, noise, dissipation and convex prizes")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="td-tabs">
          <button data-tab="1" class="on">${T("① 两人锦标赛", "① Two-player tournament")}</button>
          <button data-tab="2">${T("② 塔洛克竞赛", "② Tullock contest")}</button>
          <button data-tab="3">${T("③ 淘汰赛奖金", "③ Elimination bracket")}</button>
        </div>
      </div>

      <div id="td-p1">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("奖差 W1 − W2 =", "Prize spread W1 − W2 =")} <b id="td-spread-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="3000" step="10" value="${s1.spread}" id="td-spread" />
            <label class="demo-label">${T("噪声 σ（每人产出的随机性）=", "Noise σ (randomness in each output) =")} <b id="td-sigma-v"></b></label>
            <input class="demo-slider" type="range" min="1" max="12" step="0.5" value="${s1.sigma}" id="td-sigma" />
            <label class="demo-label">${T("努力成本参数 k（边际成本 = k·e）=", "Effort cost parameter k (marginal cost = k·e) =")} <b id="td-k-v"></b></label>
            <input class="demo-slider" type="range" min="2" max="30" step="1" value="${s1.k}" id="td-k" />
            <label class="demo-label">${T("能力差 a（A 的产出天然高出多少单位）=", "Ability gap a (A's output is naturally this many units higher) =")} <b id="td-gap-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="15" step="0.5" value="${s1.gap}" id="td-gap" />
            <label class="demo-label">${T("亚军奖 W2 =", "Loser's prize W2 =")} <b id="td-w2-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="2000" step="10" value="${s1.w2}" id="td-w2" />
            <div class="demo-btns" style="margin-top:8px">
              <button class="demo-btn" id="td-sab">${T("破坏选项：关", "Sabotage option: off")}</button>
            </div>
            <div id="td-sab-box" style="display:none">
              <label class="demo-label">${T("破坏成本参数 m（每单位破坏的边际成本 = m·s）=", "Sabotage cost parameter m (marginal cost = m·s) =")} <b id="td-m-v"></b></label>
              <input class="demo-slider" type="range" min="5" max="60" step="1" value="${s1.m}" id="td-m" />
            </div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("均衡（每单位产出值 100；成本 c(e) = k·e²/2）", "Equilibrium (each unit of output worth 100; cost c(e) = k·e²/2)")}</label>
            <div class="demo-log" id="td-log1"></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label" id="td-chart1-lab"></label>
          <div id="td-chart1"></div>
        </div>
      </div>

      <div id="td-p2" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("奖品价值 V =", "Prize value V =")} <b id="td-V-v"></b></label>
            <input class="demo-slider" type="range" min="100" max="5000" step="100" value="${s2.V}" id="td-V" />
            <label class="demo-label">${T("参赛人数 n =", "Number of contestants n =")} <b id="td-n-v"></b></label>
            <input class="demo-slider" type="range" min="2" max="10" step="1" value="${s2.n}" id="td-n" />
            <label class="demo-label">${T("灵敏度指数 r（1 = 抽奖；越大越像全支付拍卖）=", "Sensitivity exponent r (1 = raffle; larger = closer to an all-pay auction) =")} <b id="td-r-v"></b></label>
            <input class="demo-slider" type="range" min="0.2" max="3" step="0.1" value="${s2.r}" id="td-r" />
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("对称均衡：p_i = x_i^r / Σ x_j^r", "Symmetric equilibrium: p_i = x_i^r / Σ x_j^r")}</label>
            <div class="demo-log" id="td-log2"></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("耗散份额（总投入 / 奖品价值）随参赛人数 n 的变化", "Dissipation share (total spending / prize value) as the field size n grows")}</label>
          <div id="td-chart2"></div>
        </div>
      </div>

      <div id="td-p3" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("8 人淘汰赛的四级奖金（可直接改）", "Prize ladder for an 8-player bracket (edit freely)")}</label>
            <table class="pm">
              <tr><th>${T("冠军 W1", "Champion W1")}</th><th>${T("决赛输家 W2", "Losing finalist W2")}</th><th>${T("半决赛输家 W3", "Semi-final losers W3")}</th><th>${T("首轮输家 W4", "First-round losers W4")}</th></tr>
              <tr><td><input class="pm-in" data-i="0" value="100" aria-label="W1" /></td><td><input class="pm-in" data-i="1" value="75" aria-label="W2" /></td><td><input class="pm-in" data-i="2" value="50" aria-label="W3" /></td><td><input class="pm-in" data-i="3" value="25" aria-label="W4" /></td></tr>
            </table>
            <div class="demo-btns">
              <button class="demo-btn active" data-preset="lin">${T("线性奖金 (100, 75, 50, 25)", "Linear prizes (100, 75, 50, 25)")}</button>
              <button class="demo-btn" data-preset="cvx">${T("凸奖金 (100, 60, 40, 20)", "Convex prizes (100, 60, 40, 20)")}</button>
              <button class="demo-btn" data-preset="wta">${T("赢者通吃 (100, 0, 0, 0)", "Winner-take-all (100, 0, 0, 0)")}</button>
            </div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("各轮“赢与输的差距”（假设每场胜率 ½，忽略后续努力成本）", "Per-round gap between winning and losing (coin-flip matches, later effort costs ignored)")}</label>
            <div id="td-rounds"></div>
            <div class="demo-log" id="td-log3"></div>
          </div>
        </div>
      </div>

      <div class="stat-row">
        <div class="stat"><div class="k">${T("均衡努力 e*", "Equilibrium effort e*")}</div><div class="v acc" id="td-s-eff">–</div></div>
        <div class="stat"><div class="k">${T("均衡破坏 s*", "Equilibrium sabotage s*")}</div><div class="v" id="td-s-sab">–</div></div>
        <div class="stat"><div class="k">${T("塔洛克耗散份额", "Tullock dissipation share")}</div><div class="v" id="td-s-dis">–</div></div>
        <div class="stat"><div class="k">${T("淘汰赛最弱一轮的差距", "Weakest-round gap in the bracket")}</div><div class="v" id="td-s-weak">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "先在第 ① 页拖大奖差：努力沿直线上升——再打开“破坏”，看破坏也沿同一条直线上升（同一个一阶条件）。然后把能力差从 0 拉到 10：密度 g(a) 掉进尾部，<strong>弱者放弃，强者也跟着松劲</strong>。第 ② 页把 n 从 2 拉到 10，耗散从 50% 涨到 90%。第 ③ 页用线性奖金时看哪一轮最疲软（总是决赛）——把奖金压平，找出没人愿意拼的那一轮；切到凸奖金，三轮的差距变得一样。",
        "On tab ① widen the spread: effort rises along a straight line — then switch on sabotage and watch it rise along the same line (same first-order condition). Now drag the ability gap from 0 to 10: the density g(a) slides into the tail and <strong>the underdog gives up — and the favorite coasts with them</strong>. On tab ② push n from 2 to 10 and dissipation climbs from 50% to 90%. On tab ③, with linear prizes, find the flattest round (always the final) — flatten the prizes further and find the round where nobody bothers; switch to convex prizes and the three gaps become equal."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);

  // ---------- 页 1：两人锦标赛 ----------
  function solve1(sp, gap) {
    const sx = s1.sigma * Math.SQRT2; // ξ = ε2 − ε1 的标准差
    const g = (a) => phi(a / sx) / sx;
    const e = sp * g(gap) / s1.k;
    const pA = Phi(gap / sx);
    const c = s1.k * e * e / 2;
    const sab = s1.sab ? sp * g(gap) / s1.m : 0;
    const csab = s1.sab ? s1.m * sab * sab / 2 : 0;
    const w1 = s1.w2 + sp;
    const uA = s1.w2 + pA * sp - c - csab, uB = s1.w2 + (1 - pA) * sp - c - csab;
    const output = 2 * e + gap - 2 * sab;
    const profit = P * output - (w1 + s1.w2);
    const eEff = P / s1.k;
    const spreadStar = P / g(0);
    return { g0: g(0), ga: g(gap), e, pA, c, sab, csab, w1, uA, uB, output, profit, eEff, spreadStar, sx };
  }

  function paint1() {
    $("td-spread-v").textContent = money(s1.spread);
    $("td-sigma-v").textContent = fmt(s1.sigma);
    $("td-k-v").textContent = fmt(s1.k);
    $("td-gap-v").textContent = fmt(s1.gap);
    $("td-w2-v").textContent = money(s1.w2);
    $("td-m-v").textContent = fmt(s1.m);
    $("td-sab-box").style.display = s1.sab ? "" : "none";
    $("td-sab").textContent = s1.sab ? T("破坏选项：开", "Sabotage option: on") : T("破坏选项：关", "Sabotage option: off");
    $("td-sab").classList.toggle("active", s1.sab);
    const r = solve1(s1.spread, s1.gap);
    const lines = [];
    lines.push(`<div>${T("噪声差 ξ 的密度：", "Density of the noise gap ξ: ")}g(0) = <b>${r.g0.toFixed(4)}</b>${s1.gap > 0 ? `${T("，g(a) = ", ", g(a) = ")}<b>${r.ga.toFixed(4)}</b>${T("（能力差把密度推进了尾部）", " (the ability gap pushes the density into the tail)")}` : ""}</div>`);
    lines.push(`<div class="${Math.abs(r.e - r.eEff) < 0.5 ? "ok" : ""}">${T("一阶条件 (W1 − W2)·g(a) = k·e ⇒ 均衡努力 e* = ", "FOC (W1 − W2)·g(a) = k·e ⇒ equilibrium effort e* = ")}<b>${fmt(r.e, 2)}</b>${T("（两人相同）；有效率的努力 e** = 100/k = ", " (same for both); efficient effort e** = 100/k = ")}<b>${fmt(r.eEff, 2)}</b>${T("，对应奖差 ≈ ", ", which needs a spread of ≈ ")}<b>${money(r.spreadStar)}</b></div>`);
    lines.push(`<div>${T("胜率：A ", "Win probability: A ")}<b>${(r.pA * 100).toFixed(0)}%</b>${T("，B ", ", B ")}<b>${((1 - r.pA) * 100).toFixed(0)}%</b>${T("；期望收益：A ", "; expected payoff: A ")}<b>${money(r.uA)}</b>${T("，B ", ", B ")}<b>${money(r.uB)}</b>${T("（努力成本各 ", " (effort cost ")}${money(r.c)}${T("）", " each)")}</div>`);
    if (s1.sab) lines.push(`<div class="bad">${T("破坏：同一条一阶条件 (W1 − W2)·g(a) = m·s ⇒ 每人破坏 s* = ", "Sabotage: the same FOC (W1 − W2)·g(a) = m·s ⇒ each sabotages s* = ")}<b>${fmt(r.sab, 2)}</b>${T("，两人合计毁掉 ", " units; together they destroy ")}<b>${fmt(2 * r.sab, 1)}</b>${T(" 单位产出——奖差每翻一倍，破坏也翻一倍。", " units of output — double the spread and sabotage doubles too.")}</div>`);
    lines.push(`<div class="${r.profit >= 0 ? "ok" : "bad"}">${T("老板：产出 ", "Owner: output ")}<b>${fmt(r.output, 1)}</b> × 100 − ${T("工资 ", "wages ")}(${money(r.w1)} + ${money(s1.w2)}) = ${T("利润 ", "profit ")}<b>${money(r.profit)}</b></div>`);
    if (s1.gap >= 8) lines.push(`<div class="warn">${T("能力差太大：强者不必拼，弱者拼了也没用——比赛名存实亡。给弱者加分（残疾赛）或分组比赛，把 g 拉回中心。", "The ability gap is too large: the favorite need not try and the underdog cannot win by trying. Handicap the underdog or run divisions to pull g back to the center.")}</div>`);
    if (r.e > r.eEff * 1.3) lines.push(`<div class="warn">${T("努力已超过有效率水平：最后几单位的成本高于它们值的 100。", "Effort exceeds the efficient level: the last units cost more than the 100 they are worth.")}</div>`);
    $("td-log1").innerHTML = lines.join("");
    // 曲线：努力 vs 奖差（含破坏）
    const fns = [{ f: (sp) => solve1(sp, s1.gap).e, cls: "line", label: "e*" }];
    if (s1.sab) fns.push({ f: (sp) => solve1(sp, s1.gap).sab, cls: "line3", label: "s*" });
    fns.push({ f: () => r.eEff, cls: "line4" });
    const res = lineChart({ fns, lo: 0, hi: 3000, xlabel: T("奖差 W1 − W2", "spread W1 − W2"), markerX: s1.spread, markerLabel: T("当前奖差", "current spread"), forceZero: true, uid: "td1" });
    const legend = [["var(--orange)", T("均衡努力 e*", "equilibrium effort e*")], ["var(--green)", T("有效率的努力 e**", "efficient effort e**")]];
    if (s1.sab) legend.push(["var(--red)", T("均衡破坏 s*", "equilibrium sabotage s*")]);
    $("td-chart1").innerHTML = chartBlock(res, legend);
    $("td-chart1-lab").textContent = T("均衡努力随奖差变化（能力差 a = " + fmt(s1.gap) + "）", "Equilibrium effort as the spread changes (ability gap a = " + fmt(s1.gap) + ")");
    $("td-s-eff").textContent = fmt(r.e, 2);
    $("td-s-sab").textContent = s1.sab ? fmt(r.sab, 2) : T("关", "off");
  }

  // ---------- 页 2：塔洛克 ----------
  function tullock(V, n, r) {
    const rmax = n / (n - 1);
    const pure = r <= rmax;
    const x = r * (n - 1) * V / (n * n);
    const total = r * (n - 1) * V / n;
    return { x, total, share: pure ? total / V : 1, pure, rmax };
  }
  function paint2() {
    $("td-V-v").textContent = money(s2.V);
    $("td-n-v").textContent = s2.n;
    $("td-r-v").textContent = fmt(s2.r, 1);
    const t = tullock(s2.V, s2.n, s2.r);
    const lines = [];
    if (t.pure) {
      lines.push(`<div>${T("每人投入 x* = r(n − 1)V/n² = ", "Each contestant spends x* = r(n − 1)V/n² = ")}<b>${money(t.x)}</b>${T("，胜率各 ", ", win probability ")}${(100 / s2.n).toFixed(0)}%${T("，每人期望净收益 ", ", expected net payoff each ")}<b>${money(s2.V / s2.n - t.x)}</b></div>`);
      lines.push(`<div class="${t.share > 0.75 ? "bad" : "warn"}">${T("总投入 = r(n − 1)V/n = ", "Total spending = r(n − 1)V/n = ")}<b>${money(t.total)}</b>${T("，耗散份额 = ", ", dissipation share = ")}<b>${(t.share * 100).toFixed(0)}%</b>${T(" 的奖品价值被竞争本身烧掉。", " of the prize's value is burned by the competition itself.")}</div>`);
      if (s2.n === 2 && Math.abs(s2.r - 1) < 1e-9) lines.push(`<div class="ok">${T("教科书情形：两人、r = 1，各花 V/4，合计 V/2。", "The textbook case: two contestants, r = 1, V/4 each, V/2 in total.")}</div>`);
    } else {
      lines.push(`<div class="bad">${T("r > n/(n − 1) = ", "r > n/(n − 1) = ")}${fmt(t.rmax, 2)}${T("：纯策略均衡不存在，选手只能混合策略（阶段 1.4）。在极限（全支付拍卖）里，Baye–Kovenock–de Vries 1996 证明期望总投入恰好等于 V——完全耗散。", ": no pure-strategy equilibrium exists; contestants must randomize (Stage 1.4). In the limit (the all-pay auction) Baye, Kovenock and de Vries 1996 showed expected total spending equals V exactly — full dissipation.")}</div>`);
    }
    lines.push(`<div>${T("组织者视角：只付奖品 ", "Organizer's view: pays only the prize ")}${money(s2.V)}${T("，却得到 ", " and receives ")}${money(t.pure ? t.total : s2.V)}${T(" 等值的努力——对组织者划算，对社会是耗散。Taylor 1995：限制名额或收报名费。", " worth of effort — a bargain for the organizer, dissipation for society. Taylor 1995: cap the field or charge entry.")}</div>`);
    $("td-log2").innerHTML = lines.join("");
    const res = lineChart({
      fns: [
        { f: (n) => tullock(1, n, s2.r).share, cls: "line" },
        { f: (n) => tullock(1, n, 1).share, cls: "line2" },
        { f: () => 1, cls: "line3" },
      ],
      lo: 2, hi: 10, xlabel: T("参赛人数 n", "contestants n"), markerX: s2.n, markerLabel: T("当前 n", "current n"), forceZero: true, uid: "td2",
    });
    $("td-chart2").innerHTML = chartBlock(res, [["var(--orange)", T("当前 r = " + fmt(s2.r, 1), "current r = " + fmt(s2.r, 1))], ["var(--blue)", T("r = 1（抽奖）", "r = 1 (raffle)")], ["var(--red)", T("全支付拍卖：100%", "all-pay auction: 100%")]]);
    $("td-s-dis").textContent = (t.share * 100).toFixed(0) + "%";
  }

  // ---------- 页 3：淘汰赛 ----------
  function bracket(w) {
    const [w1, w2, w3, w4] = w;
    const vF = (w1 + w2) / 2;          // 进入决赛的期望价值
    const vSF = (vF + w3) / 2;         // 进入半决赛的期望价值
    return [
      { name: T("决赛（2 → 1）", "Final (2 → 1)"), gap: w1 - w2, formula: "W1 − W2" },
      { name: T("半决赛（4 → 2）", "Semi-final (4 → 2)"), gap: vF - w3, formula: "(W1 + W2)/2 − W3" },
      { name: T("首轮（8 → 4）", "First round (8 → 4)"), gap: vSF - w4, formula: "[(W1 + W2)/2 + W3]/2 − W4" },
    ];
  }
  function paint3() {
    const rounds = bracket(s3.w);
    const mx = Math.max(...rounds.map((r) => Math.abs(r.gap)), 1e-9);
    const minGap = Math.min(...rounds.map((r) => r.gap));
    const weak = rounds.findIndex((r) => r.gap === minGap);
    const g0 = phi(0) / (s1.sigma * Math.SQRT2);
    $("td-rounds").innerHTML = rounds.map((r, i) => `<div class="bar2"><span class="lab">${r.name}</span><div class="track"><div class="fill" style="width:${Math.max(0, r.gap) / mx * 100}%;background:${i === weak ? "var(--red)" : "var(--orange)"}"></div></div><span class="val">${fmt(r.gap, 1)}</span></div>`).join("");
    const lines = [];
    rounds.forEach((r, i) => lines.push(`<div class="${i === weak ? "bad" : ""}">${r.name}${T("：", ": ")}${r.formula} = <b>${fmt(r.gap, 1)}</b>${T("；按第 ① 页的噪声与成本，该轮均衡努力 ≈ ", "; with tab ①'s noise and cost, effort in this round ≈ ")}${fmt(r.gap * g0 / s1.k, 2)}</div>`));
    const spreadOK = rounds.every((r) => r.gap > 0);
    if (!spreadOK) lines.push(`<div class="bad">${T("有一轮的差距 ≤ 0：赢了反而不如输——没有人会在那一轮出力。", "One round has a gap ≤ 0: winning is no better than losing — nobody will try in that round.")}</div>`);
    else if (rounds[0].gap < rounds[2].gap - 1e-9) lines.push(`<div class="warn">${T("决赛的差距小于首轮：越往上打越没动力。罗森 1986：要让各轮动力相等，顶端奖差必须大得不成比例（凸奖金）。", "The final's gap is smaller than the first round's: the higher you climb, the less there is to play for. Rosen 1986: to equalize, the top gap must be disproportionately large (convex prizes).")}</div>`);
    else if (Math.abs(rounds[0].gap - rounds[1].gap) < 1e-6 && Math.abs(rounds[1].gap - rounds[2].gap) < 1e-6) lines.push(`<div class="ok">${T("三轮差距完全相等——这就是罗森的凸奖金：冠亚军差是下面各级差的两倍。", "All three gaps are equal — Rosen's convex ladder: the top gap is double the lower ones.")}</div>`);
    else lines.push(`<div class="ok">${T("顶端奖差已足够大，最后一轮不是最疲软的。", "The top gap is large enough that the final is not the weakest round.")}</div>`);
    lines.push(`<div>${T("总奖金支出 = W1 + W2 + 2·W3 + 4·W4 = ", "Total prize bill = W1 + W2 + 2·W3 + 4·W4 = ")}<b>${money(s3.w[0] + s3.w[1] + 2 * s3.w[2] + 4 * s3.w[3])}</b></div>`);
    $("td-log3").innerHTML = lines.join("");
    $("td-s-weak").textContent = fmt(minGap, 1);
    $("td-s-weak").className = "v " + (minGap <= 0 ? "neg" : "");
  }

  // ---------- 事件 ----------
  root.querySelectorAll("#td-tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = +b.dataset.tab;
    root.querySelectorAll("#td-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    [1, 2, 3].forEach((i) => { $("td-p" + i).style.display = i === tab ? "" : "none"; });
  }));
  const bind = (id, obj, key, after) => $(id).addEventListener("input", (e) => { obj[key] = +e.target.value; after(); });
  bind("td-spread", s1, "spread", paint1);
  bind("td-sigma", s1, "sigma", () => { paint1(); paint3(); });
  bind("td-k", s1, "k", () => { paint1(); paint3(); });
  bind("td-gap", s1, "gap", paint1);
  bind("td-w2", s1, "w2", paint1);
  bind("td-m", s1, "m", paint1);
  $("td-sab").addEventListener("click", () => { s1.sab = !s1.sab; paint1(); });
  bind("td-V", s2, "V", paint2);
  bind("td-n", s2, "n", paint2);
  bind("td-r", s2, "r", paint2);
  root.querySelectorAll("#td-p3 input.pm-in").forEach((inp) => inp.addEventListener("change", () => {
    const v = parseFloat(inp.value);
    if (!isFinite(v)) { inp.value = fmt(s3.w[+inp.dataset.i]); return; }
    s3.w[+inp.dataset.i] = v;
    root.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
    paint3();
  }));
  const presets = { lin: [100, 75, 50, 25], cvx: [100, 60, 40, 20], wta: [100, 0, 0, 0] };
  root.querySelectorAll("[data-preset]").forEach((b) => b.addEventListener("click", () => {
    s3.w = [...presets[b.dataset.preset]];
    root.querySelectorAll("#td-p3 input.pm-in").forEach((inp) => { inp.value = fmt(s3.w[+inp.dataset.i]); });
    root.querySelectorAll("[data-preset]").forEach((x) => x.classList.toggle("active", x === b));
    paint3();
  }));

  paint1(); paint2(); paint3();
}
