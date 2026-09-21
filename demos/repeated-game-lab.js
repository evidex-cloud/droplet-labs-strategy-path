// 交互演示：重复博弈实验室——可编辑囚徒困境收益 (T,R,P,S) + 贴现因子 δ 滑块；
// 算冷酷触发与 k 期惩罚的门槛 δ*，画“合作 vs 背叛”的现值曲线（在 δ* 相交）；
// 有限轮次 vs 随机终止的切换（逆向归纳让合作崩塌；连续概率把它救回来）；
// 噪声滑块：模拟 200 轮冷酷触发 / 以牙还牙 / 两报还一牙，看谁扛得住误会。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---- 状态 ----
  const pay = { T: 5, R: 3, P: 1, S: 0 };
  let delta = 0.6;
  let k = 3;
  let chartMode = "pv";        // 'pv' 现值 | 'avg' 平均每期
  let horizon = "inf";         // 'inf' 无限期 | 'fin' 已知 N 轮 | 'rand' 随机终止
  let N = 10;                  // 已知轮数
  let pCont = 0.9;             // 每轮之后继续的概率
  let eps = 0.05;              // 噪声：意图合作被记录为背叛的概率
  let seed = 7;
  let ctlMode = "";           // 当前已渲染的时间结构控件
  const ROUNDS = 200;

  const fmt = (x, d = 2) => (!isFinite(x) ? "∞" : Number.isInteger(x) ? String(x) : x.toFixed(d).replace(/\.?0+$/, ""));

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🔁 重复博弈实验室：未来的影子多重，合作才撑得住？", "🔁 The repeated-game lab: how heavy must the shadow of the future be?")}</div>

      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("阶段博弈收益（对称；直接改 T、R、P、S）", "Stage-game payoffs (symmetric; edit T, R, P, S directly)")}</label>
          <div id="rg-matrix"></div>
          <div class="demo-log" id="rg-pdlog"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("贴现因子 δ（明天的 1 块钱今天值多少）=", "Discount factor δ (what a dollar tomorrow is worth today) =")} <b id="rg-delta-v">${delta.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0" max="0.99" step="0.01" value="${delta}" id="rg-delta" />
          <label class="demo-label" style="margin-top:10px">${T("有限惩罚长度 k（背叛后互相背叛几期再回到合作）=", "Punishment length k (periods of mutual defection before returning to cooperation) =")} <b id="rg-k-v">${k}</b></label>
          <input class="demo-slider" type="range" min="1" max="12" step="1" value="${k}" id="rg-k" />
          <div class="demo-out" id="rg-formula"></div>
        </div>
      </div>

      <div class="stat-row">
        <div class="stat"><div class="k">${T("δ*（冷酷触发）", "δ* (grim trigger)")}</div><div class="v acc" id="rg-dstar">–</div></div>
        <div class="stat"><div class="k">${T("δ*（k 期惩罚）", "δ* (k-period punishment)")}</div><div class="v acc" id="rg-dstar-k">–</div></div>
        <div class="stat"><div class="k">${T("合作的现值", "PV of cooperating")}</div><div class="v" id="rg-pv-c">–</div></div>
        <div class="stat"><div class="k">${T("背叛的现值", "PV of deviating")}</div><div class="v" id="rg-pv-d">–</div></div>
        <div class="stat"><div class="k">${T("结论", "Verdict")}</div><div class="v" id="rg-verdict">–</div></div>
      </div>

      <div class="demo-block">
        <div class="demo-row">
          <label class="demo-label" style="margin:0">${T("合作 vs 背叛的价值随 δ 变化（两条线在 δ* 相交）", "Value of cooperating vs deviating as δ varies (the lines cross at δ*)")}</label>
          <div class="demo-seg" id="rg-cmode">
            <button class="on" data-m="pv">${T("现值", "Present value")}</button>
            <button data-m="avg">${T("平均每期", "Per-period average")}</button>
          </div>
        </div>
        <div id="rg-chart"></div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("时间结构：终点是否已知？", "Time structure: is the endpoint known?")}</label>
        <div class="demo-seg" id="rg-horizon">
          <button class="on" data-h="inf">${T("无限期", "Indefinite")}</button>
          <button data-h="fin">${T("已知 N 轮", "Known N rounds")}</button>
          <button data-h="rand">${T("随机终止（概率 p 继续）", "Random end (continue with prob. p)")}</button>
        </div>
        <div id="rg-hctl"></div>
        <div class="demo-log" id="rg-hlog"></div>
      </div>

      <div class="demo-block">
        <div class="demo-row">
          <label class="demo-label" style="margin:0">${T("噪声 ε（意图合作被执行/记录为背叛的概率）=", "Noise ε (probability an intended cooperation is executed/recorded as a defection) =")} <b id="rg-eps-v">${eps.toFixed(2)}</b></label>
          <button class="demo-btn" id="rg-rerun">${T("重跑 200 轮", "Re-run 200 rounds")}</button>
        </div>
        <input class="demo-slider" type="range" min="0" max="0.25" step="0.01" value="${eps}" id="rg-eps" />
        <div id="rg-sim"></div>
      </div>

      <p class="demo-tip">${T(
        "先把 δ 从 0.3 拖到 0.7：越过 δ* = 0.5 的那一刻，结论从“合作崩溃”翻成“合作撑得住”，两条曲线正好在这里交叉。再把惩罚长度 k 调到 1——门槛跳到 ∞，只罚一期根本没有威慑。切到“已知 N 轮”：不管 δ 多高，逆向归纳让每一轮都背叛；改成“随机终止”，合作又回来了。最后把噪声调到 0.05：<strong>冷酷触发的收益掉到底</strong>，以牙还牙在报复循环里打转，而“两报还一牙”几乎不受影响——宽容不是软弱。",
        "Drag δ from 0.3 to 0.7: the moment it crosses δ* = 0.5 the verdict flips from “cooperation collapses” to “cooperation holds,” and the two curves cross exactly there. Set punishment length k to 1 — the threshold jumps to ∞; a one-period punishment deters nothing. Switch to “Known N rounds”: however high δ is, backward induction makes every round a defection; switch to “Random end” and cooperation returns. Finally set noise to 0.05: <strong>grim trigger's payoff falls to the floor</strong>, tit for tat spins in retaliation cycles, and tit-for-two-tats is barely touched — forgiveness is not weakness."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);

  // ---- 阈值计算 ----
  function thresholds() {
    const { T: t, R: r, P: p } = pay;
    const gain = t - r, loss = r - p;
    let grim;
    if (gain <= 0) grim = 0;               // 没有诱惑，本来就是均衡
    else if (loss <= 0) grim = Infinity;   // 惩罚没牙
    else grim = gain / (t - p);
    // k 期惩罚：loss · δ(1−δ^k)/(1−δ) ≥ gain，左边在 (0,1) 上单调递增，δ→1 时极限 = loss·k
    let kk;
    if (gain <= 0) kk = 0;
    else if (loss <= 0 || loss * k <= gain) kk = Infinity; // 需要 δ ≥ 1：不可能
    else {
      let lo = 0, hi = 1;
      const f = (d) => loss * d * (1 - Math.pow(d, k)) / (1 - d) - gain;
      for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (f(mid) >= 0) hi = mid; else lo = mid; }
      kk = hi;
    }
    return { grim, kk, gain, loss };
  }
  const pvCoop = (d) => pay.R / (1 - d);
  const pvDev = (d) => pay.T + d * pay.P / (1 - d);

  // ---- 收益矩阵（可编辑，对称） ----
  function paintMatrix() {
    const cell = (a, b, key1, key2, cls) => `<td class="${cls || ""}"><input class="pm-in" data-k="${key1}" value="${fmt(a)}" aria-label="${key1}" />, <input class="pm-in" data-k="${key2}" value="${fmt(b)}" aria-label="${key2}" /></td>`;
    const C = T("合作", "Cooperate"), D = T("背叛", "Defect");
    $("rg-matrix").innerHTML = `<table class="pm">
      <tr><th></th><th><span class="p2">B</span>: ${C}</th><th><span class="p2">B</span>: ${D}</th></tr>
      <tr><th><span class="p1">A</span>: ${C}</th>${cell(pay.R, pay.R, "R", "R2")}${cell(pay.S, pay.T, "S", "T2")}</tr>
      <tr><th><span class="p1">A</span>: ${D}</th>${cell(pay.T, pay.S, "T", "S2")}${cell(pay.P, pay.P, "P", "P2", "hl")}</tr>
    </table>`;
    root.querySelectorAll("#rg-matrix input").forEach((inp) => {
      inp.addEventListener("change", () => {
        const v = parseFloat(inp.value);
        const key = inp.dataset.k.replace("2", "");
        if (!isFinite(v)) { inp.value = fmt(pay[key]); return; }
        pay[key] = v;
        paintAll();
      });
    });
    const { T: t, R: r, P: p, S: s } = pay;
    const isPD = t > r && r > p && p > s;
    const lines = [];
    if (isPD) lines.push(`<div class="ok">${T("囚徒困境：T > R > P > S。一次性博弈的唯一均衡是（背叛，背叛）。", "Prisoner's dilemma: T > R > P > S. The one-shot game's only equilibrium is (Defect, Defect).")}${2 * r > t + s ? "" : T(" 但 2R ≤ T + S：轮流剥削比一直合作更好，重复博弈里“都合作”不是最优目标。", " But 2R ≤ T + S: alternating exploitation beats steady cooperation, so mutual cooperation is not the best target in the repeated game.")}</div>`);
    else lines.push(`<div class="warn">${T("这不是囚徒困境（需要 T > R > P > S）。下面的公式仍然成立，但“合作”可能本来就是均衡，或惩罚没有牙齿。", "Not a prisoner's dilemma (needs T > R > P > S). The formulas below still apply, but cooperation may already be an equilibrium, or the punishment may have no teeth.")}</div>`);
    lines.push(`<div>${T("T = 诱惑", "T = temptation")} ${fmt(t)}${T("，R = 奖励", ", R = reward")} ${fmt(r)}${T("，P = 惩罚", ", P = punishment")} ${fmt(p)}${T("，S = 傻瓜", ", S = sucker")} ${fmt(s)}</div>`);
    $("rg-pdlog").innerHTML = lines.join("");
  }

  // ---- 阈值 + 公式 + 统计行 ----
  function paintStats() {
    const th = thresholds();
    const { T: t, R: r, P: p } = pay;
    $("rg-delta-v").textContent = delta.toFixed(2);
    $("rg-k-v").textContent = String(k);
    $("rg-formula").innerHTML = [
      `${T("冷酷触发", "Grim trigger")}${T("：", ": ")}R/(1−δ) ≥ T + δP/(1−δ) ⇒ δ* = (T−R)/(T−P) = (${fmt(t)}−${fmt(r)})/(${fmt(t)}−${fmt(p)}) = <b>${fmt(th.grim, 3)}</b>`,
      `${T("k 期惩罚", "k-period punishment")}${T("：", ": ")}(R−P)·δ(1−δ^k)/(1−δ) ≥ T−R ⇒ ${fmt(th.loss)}·δ(1−δ^${k})/(1−δ) ≥ ${fmt(th.gain)} ⇒ δ* ≈ <b>${fmt(th.kk, 3)}</b>${!isFinite(th.kk) && th.gain > 0 ? T("（k·(R−P) < T−R：再有耐心也罚不够）", " (k·(R−P) < T−R: no amount of patience makes the punishment big enough)") : ""}`,
    ].join("<br>");
    const vc = pvCoop(delta), vd = pvDev(delta);
    $("rg-dstar").textContent = fmt(th.grim, 3);
    $("rg-dstar-k").textContent = fmt(th.kk, 3);
    $("rg-pv-c").textContent = fmt(vc, 1);
    $("rg-pv-d").textContent = fmt(vd, 1);
    const v = $("rg-verdict"); v.className = "v";
    if (horizon === "fin") { v.textContent = T("已知终点：全程背叛", "Known end: defect throughout"); v.classList.add("neg"); return; }
    const dEff = horizon === "rand" ? delta * pCont : delta;
    const ok = dEff >= th.grim - 1e-12;
    v.textContent = ok ? T("合作撑得住", "Cooperation holds") : T("合作崩溃", "Cooperation collapses");
    v.classList.add(ok ? "pos" : "neg");
  }

  // ---- 曲线图 ----
  function paintChart() {
    const th = thresholds();
    const hi = 0.95;
    let fns, xlabel;
    if (chartMode === "pv") {
      fns = [{ f: pvCoop, cls: "line" }, { f: pvDev, cls: "line2" }];
      xlabel = T("δ（现值 = 未来所有收益折到今天）", "δ (present value of all future payoffs)");
    } else {
      fns = [{ f: () => pay.R, cls: "line" }, { f: (d) => (1 - d) * pay.T + d * pay.P, cls: "line2" }];
      xlabel = T("δ（乘以 (1−δ) 后的平均每期收益）", "δ (per-period average, i.e. PV × (1−δ))");
    }
    const markerX = isFinite(th.grim) && th.grim > 0 && th.grim <= hi ? th.grim : null;
    const res = lineChart({ fns, lo: 0, hi, xlabel, markerX, markerLabel: markerX != null ? "δ* = " + fmt(th.grim, 2) : "", forceZero: true, uid: "rg" });
    $("rg-chart").innerHTML = chartBlock(res, [["var(--orange)", T("一直合作（R 每期）", "Cooperate forever (R per period)")], ["var(--blue)", T("今天背叛，之后被永远惩罚（T，然后 P）", "Deviate today, punished forever (T, then P)")]]);
  }

  // ---- 时间结构 ----
  function paintHorizon() {
    const th = thresholds();
    const ctl = $("rg-hctl"), log = $("rg-hlog");
    root.querySelectorAll("#rg-horizon button").forEach((b) => b.classList.toggle("on", b.dataset.h === horizon));
    if (horizon === "inf") {
      ctl.innerHTML = ""; ctlMode = "inf";
      const ok = delta >= th.grim - 1e-12;
      log.innerHTML = `<div class="${ok ? "ok" : "bad"}">${T("无限期重复：δ = ", "Indefinitely repeated: δ = ")}${delta.toFixed(2)} ${ok ? "≥" : "<"} δ* = ${fmt(th.grim, 3)}${T("，", ", ")}${ok ? T("“背叛一次我就永远背叛”的威胁足以撑住合作。", "the threat “defect once and I defect forever” sustains cooperation.") : T("今天背叛的甜头大过未来的损失，合作崩溃。", "today's gain from defecting beats the future losses — cooperation collapses.")}</div>
        <div>${T("每期合作", "Cooperating each period")} ${fmt(pay.R)} → ${T("现值", "PV")} ${fmt(pvCoop(delta), 1)}${T("；今天拿", "; take")} ${fmt(pay.T)} ${T("然后每期", "today then")} ${fmt(pay.P)} → ${T("现值", "PV")} ${fmt(pvDev(delta), 1)}</div>`;
      return;
    }
    if (horizon === "fin") {
      if (ctlMode !== "fin") {
        ctl.innerHTML = `<label class="demo-label">${T("已知总轮数 N =", "Known number of rounds N =")} <b id="rg-N-v">${N}</b></label><input class="demo-slider" type="range" min="2" max="30" step="1" value="${N}" id="rg-N" />`;
        $("rg-N").addEventListener("input", (e) => { N = +e.target.value; paintHorizon(); paintStats(); });
        ctlMode = "fin";
      }
      $("rg-N-v").textContent = String(N);
      // 逆向归纳：从第 N 轮往前，每一轮都是一次性博弈
      const steps = [];
      steps.push(`<div class="bad"><b>${T("第", "Round")} ${N}${T(" 轮", "")}</b>${T("：最后一轮，没有明天可报复 → 一次性囚徒困境 → 背叛占优。", ": the last round, no tomorrow to retaliate → one-shot dilemma → defection dominant.")}</div>`);
      if (N > 2) steps.push(`<div class="bad"><b>${T("第", "Round")} ${N - 1}${T(" 轮", "")}</b>${T("：下一轮已注定（背叛，背叛），今天的合作换不来任何回报 → 背叛。", ": the next round is already (Defect, Defect); cooperating today buys nothing → defect.")}</div>`);
      steps.push(`<div class="bad"><b>${T("… 一路推回第 1 轮", "… all the way back to round 1")}</b>${T("：每一轮都背叛。这与 δ 无关——δ = ", ": every round is a defection. δ is irrelevant — δ = ")}${delta.toFixed(2)}${T(" 也一样。", " changes nothing.")}</div>`);
      const strip = `<div class="strip">${Array.from({ length: N }, () => `<div class="strip-cell lose" title="D/D"></div>`).join("")}</div>`;
      steps.push(strip);
      steps.push(`<div>${T("唯一的子博弈完美均衡：", "Unique subgame perfect equilibrium: ")}${N} × P = <b>${fmt(N * pay.P)}</b>${T("；若能全程合作本可各得 ", "; full cooperation would have paid ")}${N} × R = <b>${fmt(N * pay.R)}</b>${T("。多米诺从已知的终点倒回起点。", ". The dominoes fall from the known end back to the start.")}</div>`);
      log.innerHTML = steps.join("");
      return;
    }
    // rand
    if (ctlMode !== "rand") {
      ctl.innerHTML = `<label class="demo-label">${T("每轮之后继续的概率 p =", "Probability of another round p =")} <b id="rg-p-v">${pCont.toFixed(2)}</b>${T("（期望轮数 1/(1−p) ≈ ", " (expected length 1/(1−p) ≈ ")}<b id="rg-p-len">${fmt(1 / (1 - pCont), 1)}</b>${T("）", ")")}</label><input class="demo-slider" type="range" min="0.5" max="0.99" step="0.01" value="${pCont}" id="rg-p" />`;
      $("rg-p").addEventListener("input", (e) => { pCont = +e.target.value; paintHorizon(); paintStats(); });
      ctlMode = "rand";
    }
    $("rg-p-v").textContent = pCont.toFixed(2);
    $("rg-p-len").textContent = fmt(1 / (1 - pCont), 1);
    const dEff = delta * pCont;
    const ok = dEff >= th.grim - 1e-12;
    log.innerHTML = `<div>${T("没有一轮“确定”是最后一轮，多米诺找不到第一块牌。有效贴现因子 δ_eff = δ × p = ", "No round is known to be the last, so the dominoes have no first tile. Effective discount factor δ_eff = δ × p = ")}${delta.toFixed(2)} × ${pCont.toFixed(2)} = <b>${dEff.toFixed(3)}</b></div>
      <div class="${ok ? "ok" : "bad"}">δ_eff ${ok ? "≥" : "<"} δ* = ${fmt(th.grim, 3)}${T("：", ": ")}${ok ? T("合作撑得住——哪怕期望轮数和“已知 N 轮”一样。差别不在长度，在终点是否可知。", "cooperation holds — even if the expected length equals a known N. The difference is not length but whether the end is known.") : T("合作崩溃：不耐心和“可能再也不见”在数学上是一回事。提高 p 或 δ 试试。", "cooperation collapses: impatience and “we may never meet again” are the same thing mathematically. Raise p or δ.")}</div>`;
  }

  // ---- 噪声模拟 ----
  function rng() { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }
  function simulate(strategy) {
    // 两个相同策略的玩家对战；hist[i] = 对手的（被记录的）行动序列
    const act = [[], []]; // 实际执行/记录的行动 'C'/'D'
    const grim = [false, false];
    let total = [0, 0], punish = 0;
    for (let r = 0; r < ROUNDS; r++) {
      const intent = [0, 1].map((i) => {
        const opp = act[1 - i];
        if (strategy === "grim") { if (opp.length && opp[opp.length - 1] === "D") grim[i] = true; return grim[i] ? "D" : "C"; }
        if (strategy === "tft") return opp.length && opp[opp.length - 1] === "D" ? "D" : "C";
        // tf2t：对方连续两次背叛才报复
        return opp.length >= 2 && opp[opp.length - 1] === "D" && opp[opp.length - 2] === "D" ? "D" : "C";
      });
      const played = intent.map((a) => (a === "C" && rng() < eps ? "D" : a));
      const payoff = (a, b) => (a === "C" ? (b === "C" ? pay.R : pay.S) : (b === "C" ? pay.T : pay.P));
      total[0] += payoff(played[0], played[1]); total[1] += payoff(played[1], played[0]);
      if (played[0] === "D" || played[1] === "D") punish++;
      act[0].push(played[0]); act[1].push(played[1]);
    }
    return { avg: (total[0] + total[1]) / (2 * ROUNDS), punish: punish / ROUNDS };
  }
  function paintSim() {
    $("rg-eps-v").textContent = eps.toFixed(2);
    const strategies = [
      ["grim", T("冷酷触发", "Grim trigger")],
      ["tft", T("以牙还牙", "Tit for tat")],
      ["tf2t", T("两报还一牙", "Tit for two tats")],
    ];
    const results = strategies.map(([s, name]) => ({ name, ...simulate(s) }));
    const top = Math.max(pay.T, pay.R, 0.001);
    const bar = (lab, val, max, txt, color) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${Math.max(0, Math.min(100, val / max * 100)).toFixed(1)}%;background:${color}"></div></div><span class="val">${txt}</span></div>`;
    let html = `<label class="demo-label" style="margin-top:10px">${T("平均每期收益（同种策略互相对战，200 轮；合作上限 R = ", "Average payoff per period (each strategy vs. its twin, 200 rounds; cooperative ceiling R = ")}${fmt(pay.R)}${T("，都背叛 P = ", ", mutual defection P = ")}${fmt(pay.P)}${T("）", ")")}</label>`;
    html += results.map((x) => bar(x.name, x.avg, top, fmt(x.avg, 2), x.avg >= pay.R - 0.15 * (pay.R - pay.P) ? "var(--green)" : x.avg <= pay.P + 0.15 * (pay.R - pay.P) ? "var(--red)" : "var(--orange)")).join("");
    html += `<label class="demo-label" style="margin-top:10px">${T("处于惩罚状态的时间占比（至少一方背叛的轮次）", "Share of time in punishment (rounds in which at least one side defected)")}</label>`;
    html += results.map((x) => bar(x.name, x.punish, 1, (x.punish * 100).toFixed(0) + "%", x.punish > 0.5 ? "var(--red)" : "var(--blue)")).join("");
    const g = results[0], f = results[2];
    html += `<div class="demo-log" style="margin-top:8px"><div class="${g.avg < f.avg - 0.2 ? "bad" : "ok"}">${eps === 0
      ? T("没有噪声时三种策略都全程合作，收益都是 R——严厉与宽容看不出区别。把 ε 调上去。", "With no noise all three cooperate throughout and earn R — severity and forgiveness are indistinguishable. Raise ε.")
      : T("有噪声时，冷酷触发被第一次误会永久引爆；以牙还牙陷入报复循环，直到另一次误会碰巧解开；两报还一牙要连续两次误会才发作，几乎不受影响。", "With noise, grim trigger is permanently triggered by the first misunderstanding; tit for tat falls into retaliation cycles until another error happens to break them; tit for two tats needs two errors in a row and is barely affected.")}</div></div>`;
    $("rg-sim").innerHTML = html;
  }

  function paintAll() { paintMatrix(); paintStats(); paintChart(); paintHorizon(); paintSim(); }

  // ---- 事件 ----
  $("rg-delta").addEventListener("input", (e) => { delta = +e.target.value; paintStats(); paintChart(); paintHorizon(); });
  $("rg-k").addEventListener("input", (e) => { k = +e.target.value; paintStats(); });
  root.querySelectorAll("#rg-cmode button").forEach((b) => b.addEventListener("click", () => {
    chartMode = b.dataset.m;
    root.querySelectorAll("#rg-cmode button").forEach((x) => x.classList.toggle("on", x === b));
    paintChart();
  }));
  root.querySelectorAll("#rg-horizon button").forEach((b) => b.addEventListener("click", () => { horizon = b.dataset.h; paintHorizon(); paintStats(); }));
  $("rg-eps").addEventListener("input", (e) => { eps = +e.target.value; seed = 7; paintSim(); });
  $("rg-rerun").addEventListener("click", () => { seed = (seed + 1013) % 4294967296; paintSim(); });

  paintAll();
}
