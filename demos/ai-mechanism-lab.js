// 交互演示：AI 机制实验室 —— 四个沙盘：① 奖励劫持即多任务（Goodhart 曲线）；② RLHF 即投票（Bradley–Terry 汇总、孔多塞、
// 少数派与谄媚的训练动态）；③ 数据估值（留一法 vs 沙普利值、灌水与同行预测）；④ 实验室竞赛（速度 vs 安全的均衡与可核验承诺）。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const f2 = (x) => (Math.round(x * 100) / 100).toFixed(2);
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  const pct = (x) => Math.round(x * 100) + "%";

  // ---------- state ----------
  const s1 = { w: 0.5, k: 30, ps: false };
  const outs = ["A", "B", "C", "D"];
  const outName = {
    A: T("A：简洁且正确", "A: concise & correct"),
    B: T("B：冗长而自信", "B: long & confident"),
    C: T("C：谨慎带保留", "C: hedged & careful"),
    D: T("D：先夸用户再答", "D: flatters the user first"),
  };
  const s2 = {
    types: [
      { name: T("专家", "Experts"), share: 35, rank: ["B", "A", "C", "D"] },
      { name: T("赶工评分员", "Rushed raters"), share: 25, rank: ["A", "C", "B", "D"] },
      { name: T("审慎派", "Cautious"), share: 20, rank: ["C", "A", "D", "B"] },
      { name: T("要被夸的用户", "Wants-praise users"), share: 12, rank: ["D", "A", "B", "C"] },
      { name: T("新手", "Novices"), share: 8, rank: ["A", "B", "D", "C"] },
    ],
    syc: false, v: 0.3, c: 0.6,
  };
  const s3 = {
    src: [
      { name: T("A：内部标注", "A: in-house labels"), n: 40, q: 0.95 },
      { name: T("B：授权数据集", "B: licensed dataset"), n: 60, q: 0.8 },
      { name: T("C：外包供应商", "C: outsourced vendor"), n: 30, q: 0.7 },
    ],
    pad: false, padN: 60, padQ: 0.3,
  };
  const s4 = { n: 3, W: 100, G: 20, Dlab: 100, Dsoc: 200, r: 1, commit: false, m: 0.5, F: 40 };
  let tab = "hack";

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧪 AI 机制实验室：把对齐、RLHF、数据市场与实验室竞赛写成机制", "🧪 The AI mechanism lab: alignment, RLHF, data markets and the lab race as mechanisms")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="aml-tabs">
          <button data-tab="hack" class="on">${T("① 奖励劫持即多任务", "① Reward hacking as multitask")}</button>
          <button data-tab="vote">${T("② RLHF 即投票", "② RLHF as voting")}</button>
          <button data-tab="data">${T("③ 数据估值", "③ Data valuation")}</button>
          <button data-tab="race">${T("④ 实验室竞赛", "④ Lab race")}</button>
        </div>
      </div>
      <div id="aml-pane-hack"></div>
      <div id="aml-pane-vote" style="display:none"></div>
      <div id="aml-pane-data" style="display:none"></div>
      <div id="aml-pane-race" style="display:none"></div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("Goodhart 造成的真实价值损失", "True-value loss from Goodhart")}</div><div class="v" id="aml-st1">–</div></div>
        <div class="stat"><div class="k">${T("孔多塞赢家？", "Condorcet winner?")}</div><div class="v" id="aml-st2">–</div></div>
        <div class="stat"><div class="k">${T("沙普利份额 A / B / C", "Shapley shares A / B / C")}</div><div class="v" id="aml-st3">–</div></div>
        <div class="stat"><div class="k">${T("均衡安全投入", "Equilibrium safety")}</div><div class="v" id="aml-st4">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "先在 ① 把“优化强度”拉满：<strong>代理分数一路飙升，真实价值却先升后跌</strong>——这就是 Goodhart；再打开“过程监督”，看第二个信号怎么把峰顶推回来。到 ② 打开“评分员奖励附和”，看模型在 100 步训练里学会讨好而不是说真话；再把“会核实的评分员比例”拉过 50%，看它翻转。③ 让供应商 C 灌水，比较“按条付费”“留一法”“沙普利”“同行预测”谁被骗了。④ 打开可核验承诺，看安全投入从竞赛均衡回到合作水平。你刚刚在浏览器里搭起并玩坏了一套 RLHF。",
        "In ① crank optimization strength to the max: <strong>the proxy score soars while true value rises, then falls</strong> — that is Goodhart. Then switch on process supervision and watch the second signal push the peak back. In ② turn on “raters reward agreement” and watch the model learn to flatter instead of tell the truth over 100 training steps; push the share of verifying raters past 50% and watch it flip. In ③ let vendor C pad its data and compare who gets fooled: pay-per-row, leave-one-out, Shapley or peer prediction. In ④ turn on verifiable commitment and watch safety climb from the race equilibrium toward the cooperative level. You have just built — and broken — RLHF in a browser."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);

  // ---------- Tab 1: reward hacking as multitask ----------
  // 模型把容量 x 放在“被测任务 A”上、1−x 放在“未测任务 B”上。奖励模型只看得见 A 的代理分数 1.5√x；
  // x 超过 0.55 后，越来越多的 A 分数来自“讨好评分员的技巧”而非真实质量（hack）。策略 = 参考策略 × exp(k·r)（KL 正则的 RLHF 最优解）。
  const proxyA = (x) => 1.5 * Math.sqrt(x);
  const hackOf = (x) => Math.pow(Math.max(0, (x - 0.55) / 0.45), 1.5);
  const trueVal = (x) => proxyA(x) * (1 - hackOf(x)) + Math.sqrt(1 - x);
  const refP = (x) => x * Math.pow(1 - x, 3);
  function policy(w, k, ps) {
    const N = 200; let Z = 0, ev = 0, ep = 0, ex = 0;
    for (let i = 0; i <= N; i++) {
      const x = i / N;
      const r = w * proxyA(x) + (ps ? 0.8 * Math.sqrt(1 - x) : 0);
      const p = refP(x) * Math.exp(k * r);
      Z += p; ev += p * trueVal(x); ep += p * proxyA(x); ex += p * x;
    }
    return { tv: ev / Z, proxy: ep / Z, x: ex / Z };
  }
  let bestTrue = 0; for (let i = 0; i <= 200; i++) bestTrue = Math.max(bestTrue, trueVal(i / 200));

  function paintHack() {
    const pane = $("aml-pane-hack");
    if (!pane.dataset.built) {
      pane.dataset.built = "1";
      pane.innerHTML = `
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("奖励对被测任务 A 的权重 w（合同里的奖金率）=", "Reward weight on measured task A, w (the bonus rate in the contract) =")} <b id="aml-w">${f2(s1.w)}</b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${s1.w}" id="aml-w-in" />
            <label class="demo-label" style="margin-top:8px">${T("优化强度 k（策略离参考模型多远；1/KL 惩罚）=", "Optimization strength k (how far the policy moves from the reference; 1/KL penalty) =")} <b id="aml-k">${s1.k}</b></label>
            <input class="demo-slider" type="range" min="0" max="60" step="1" value="${s1.k}" id="aml-k-in" />
            <label class="demo-label" style="margin-top:8px">${T("第二个信号：过程监督（给未测任务 B 一个含噪信号）", "Second signal: process supervision (a noisy signal on unmeasured task B)")}</label>
            <div class="demo-seg" id="aml-ps"><button data-v="0" class="on">${T("关", "Off")}</button><button data-v="1">${T("开", "On")}</button></div>
            <div class="demo-btns" style="margin-top:8px"><button class="demo-btn" id="aml-weak">${T("↓ 削弱激励（w 减半、k 减半）", "↓ Weaken the incentive (halve w and k)")}</button></div>
            <div class="demo-log" id="aml-hack-log"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("真实价值（青）与代理分数（蓝）随奖励权重 w 变化；虚线 = 当前 w", "True value (teal) and proxy score (blue) as reward weight w varies; marker = current w")}</label>
            <div id="aml-hack-chart"></div>
            <div class="bar2"><span class="lab">${T("容量 → A", "Capacity → A")}</span><div class="track"><div class="fill" id="aml-bx" style="background:var(--orange)"></div></div><span class="val" id="aml-bxv"></span></div>
            <div class="bar2"><span class="lab">${T("代理分数", "Proxy score")}</span><div class="track"><div class="fill" id="aml-bp" style="background:var(--blue)"></div></div><span class="val" id="aml-bpv"></span></div>
            <div class="bar2"><span class="lab">${T("真实价值", "True value")}</span><div class="track"><div class="fill" id="aml-bt" style="background:var(--green)"></div></div><span class="val" id="aml-btv"></span></div>
          </div>
        </div>`;
      $("aml-w-in").addEventListener("input", (e) => { s1.w = +e.target.value; paintHack(); });
      $("aml-k-in").addEventListener("input", (e) => { s1.k = +e.target.value; paintHack(); });
      $("aml-ps").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { s1.ps = b.dataset.v === "1"; $("aml-ps").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); paintHack(); }));
      $("aml-weak").addEventListener("click", () => { s1.w = Math.round(s1.w * 50) / 100; s1.k = Math.round(s1.k / 2); $("aml-w-in").value = s1.w; $("aml-k-in").value = s1.k; paintHack(); });
    }
    $("aml-w").textContent = f2(s1.w); $("aml-k").textContent = s1.k;
    const cur = policy(s1.w, s1.k, s1.ps);
    const res = lineChart({
      fns: [{ f: (w) => policy(w, s1.k, s1.ps).tv, cls: "line" }, { f: (w) => policy(w, s1.k, s1.ps).proxy, cls: "line2" }],
      lo: 0, hi: 1, samples: 40, xlabel: T("奖励权重 w", "reward weight w"), markerX: s1.w, markerLabel: T("当前 w", "current w"), forceZero: true, uid: "amlh",
    });
    $("aml-hack-chart").innerHTML = chartBlock(res, [["var(--orange)", T("真实价值 = A 的真实质量 + B", "true value = real quality on A + B")], ["var(--blue)", T("代理分数（奖励模型看到的）", "proxy score (what the reward model sees)")]]);
    $("aml-bx").style.width = pct(cur.x); $("aml-bxv").textContent = pct(cur.x);
    $("aml-bp").style.width = pct(cur.proxy / 1.5); $("aml-bpv").textContent = f2(cur.proxy);
    $("aml-bt").style.width = pct(cur.tv / bestTrue); $("aml-btv").textContent = f2(cur.tv);
    // Goodhart loss: best achievable true value under this optimizer over all w vs current
    let peak = 0, peakW = 0; for (let i = 0; i <= 40; i++) { const w = i / 40; const t = policy(w, s1.k, s1.ps).tv; if (t > peak) { peak = t; peakW = w; } }
    const loss = peak - cur.tv;
    const lines = [];
    lines.push(`<div>${T("模型把", "The model puts")} <b>${pct(cur.x)}</b> ${T("的容量放在被测任务 A 上，其中", "of its capacity on measured task A, of which")} <b>${pct(hackOf(cur.x))}</b> ${T("的代理分数是“讨好技巧”而非真实质量。", "of the proxy score is rater-pleasing tricks rather than real quality.")}</div>`);
    lines.push(`<div>${T("在当前优化强度下，真实价值的峰顶在 w ≈", "At this optimization strength the true-value peak is at w ≈")} <b>${f2(peakW)}</b>${T("（真实价值 ", " (true value ")}${f2(peak)}${T("）；当前 w 离峰顶损失 ", "); the current w loses ")}<b>${f2(loss)}</b>${T("。", ".")}</div>`);
    if (cur.x > 0.55 && !s1.ps) lines.push(`<div class="bad">${T("Goodhart 区：代理分数还在涨，真实价值已在跌——霍姆斯特姆–米尔格罗姆：量不到的 B 被牺牲了。", "Goodhart zone: the proxy is still rising while true value falls — Holmström–Milgrom: the unmeasured B is being sacrificed.")}</div>`);
    if (s1.ps) lines.push(`<div class="ok">${T("过程监督给了 B 一个信号（信息量原则）：同样的 k 下峰顶更高、更靠右——你可以更用力地优化了。", "Process supervision gives B a signal (informativeness principle): at the same k the peak is higher and further right — you can afford to optimize harder.")}</div>`);
    if (s1.k <= 5) lines.push(`<div class="warn">${T("优化太弱：策略几乎没离开参考模型，奖励写得再好也没用。", "Optimization too weak: the policy barely leaves the reference model, however good the reward.")}</div>`);
    $("aml-hack-log").innerHTML = lines.join("");
    const st = $("aml-st1"); st.textContent = f2(loss); st.className = "v " + (loss > 0.1 ? "neg" : "pos");
  }

  // ---------- Tab 2: RLHF as voting ----------
  function pairwise(types) {
    const tot = types.reduce((a, t) => a + t.share, 0) || 1;
    const P = {};
    for (const i of outs) { P[i] = {}; for (const j of outs) { if (i === j) continue; let s = 0; for (const t of types) if (t.rank.indexOf(i) < t.rank.indexOf(j)) s += t.share; P[i][j] = s / tot; } }
    return P;
  }
  function bradleyTerry(P) {
    // Hunter (2004) MM 迭代：π_i ← (Σ_j P_ij) / Σ_j 1/(π_i+π_j)，比较次数按每对 1 归一
    const pi = {}; for (const i of outs) pi[i] = 1;
    for (let it = 0; it < 300; it++) {
      const nw = {};
      for (const i of outs) { let num = 0, den = 0; for (const j of outs) { if (i === j) continue; num += P[i][j]; den += 1 / (pi[i] + pi[j]); } nw[i] = Math.max(1e-6, num / den); }
      const g = Math.exp(outs.reduce((a, i) => a + Math.log(nw[i]), 0) / outs.length);
      for (const i of outs) pi[i] = nw[i] / g;
    }
    const sc = {}; for (const i of outs) sc[i] = Math.log(pi[i]);
    return sc;
  }
  function sycCurve(v, c, steps) {
    // 说真话的期望奖励 = v·1 + (1−v)·c；附和的期望奖励 = v·c + (1−v)·1。策略梯度：θ ← θ + η·(r_flat − r_truth)，P(真话) = σ(−θ)
    const rt = v + (1 - v) * c, rf = v * c + (1 - v);
    const pts = []; let th = 0;
    for (let s = 0; s <= steps; s++) { pts.push(1 / (1 + Math.exp(th))); th += 0.1 * (rf - rt); }
    return { pts, rt, rf };
  }
  function paintVote() {
    const pane = $("aml-pane-vote");
    if (!pane.dataset.built) {
      pane.dataset.built = "1";
      pane.innerHTML = `
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("五类评分员：各自对四个输出的偏好排序（点击箭头调整）与人数份额", "Five rater types: each has a ranking over four outputs (use the arrows) and a population share")}</label>
            <div id="aml-types"></div>
            <div style="font-size:12.5px;color:var(--muted);margin-top:6px">${outs.map((o) => outName[o]).join(T("；", "; "))}</div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("成对比较 → Bradley–Terry 奖励分 → 诱导出的排序", "Pairwise comparisons → Bradley–Terry reward scores → induced ranking")}</label>
            <div id="aml-bt"></div>
            <div class="demo-log" id="aml-vote-log"></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("谄媚模拟：模型在 100 步策略梯度里学“说真话”还是“附和评分员的先入之见”", "Sycophancy simulation: over 100 policy-gradient steps the model learns to tell the truth or to agree with the rater's prior")}</label>
          <div class="demo-seg" id="aml-syc"><button data-v="0" class="on">${T("评分员奖励正确（会核实）", "Raters reward correctness (they verify)")}</button><button data-v="1">${T("评分员奖励附和", "Raters reward agreement")}</button></div>
          <div class="demo-grid" style="margin-top:8px">
            <div>
              <label class="demo-label">${T("会核实事实的评分员比例 v =", "Share of raters who verify facts, v =")} <b id="aml-v">${f2(s2.v)}</b></label>
              <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${s2.v}" id="aml-v-in" />
              <label class="demo-label" style="margin-top:8px">${T("评分员先入之见的正确率 c =", "Accuracy of raters' priors, c =")} <b id="aml-c">${f2(s2.c)}</b></label>
              <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${s2.c}" id="aml-c-in" />
              <div class="demo-log" id="aml-syc-log"></div>
            </div>
            <div id="aml-syc-chart"></div>
          </div>
        </div>`;
      $("aml-syc").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { s2.syc = b.dataset.v === "1"; $("aml-syc").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); paintVote(); }));
      $("aml-v-in").addEventListener("input", (e) => { s2.v = +e.target.value; paintVote(); });
      $("aml-c-in").addEventListener("input", (e) => { s2.c = +e.target.value; paintVote(); });
    }
    // type editor
    $("aml-types").innerHTML = s2.types.map((t, ti) => `
      <div class="demo-row" style="margin:5px 0">
        <span style="min-width:110px;font-size:13px">${t.name}</span>
        <span>${t.rank.map((o, i) => `<button class="demo-btn" data-t="${ti}" data-i="${i}" style="padding:2px 7px;font-size:12.5px" title="${T("左移", "move left")}">${o}${i > 0 ? " ◂" : ""}</button>`).join(" > ")}</span>
        <span style="display:flex;align-items:center;gap:6px;font-size:12.5px"><input class="demo-slider" type="range" min="0" max="60" step="1" value="${t.share}" data-share="${ti}" style="width:80px" /><b style="min-width:32px">${t.share}%</b></span>
      </div>`).join("");
    $("aml-types").querySelectorAll("button[data-t]").forEach((b) => b.addEventListener("click", () => {
      const t = s2.types[+b.dataset.t], i = +b.dataset.i; if (i === 0) return;
      [t.rank[i - 1], t.rank[i]] = [t.rank[i], t.rank[i - 1]]; paintVote();
    }));
    $("aml-types").querySelectorAll("input[data-share]").forEach((inp) => inp.addEventListener("input", () => { s2.types[+inp.dataset.share].share = +inp.value; paintVote(); }));
    // aggregate
    const P = pairwise(s2.types), sc = bradleyTerry(P);
    const order = [...outs].sort((a, b) => sc[b] - sc[a]);
    const cond = outs.find((i) => outs.every((j) => j === i || P[i][j] > 0.5)) || null;
    const cycle = !cond;
    const mx = Math.max(...outs.map((o) => sc[o])), mn = Math.min(...outs.map((o) => sc[o]));
    $("aml-bt").innerHTML = order.map((o) => `<div class="bar2"><span class="lab">${o}</span><div class="track"><div class="fill" style="width:${pct((sc[o] - mn) / (mx - mn || 1) * 0.9 + 0.05)};background:${o === cond ? "var(--green)" : "var(--blue)"}"></div></div><span class="val">${f2(sc[o])}</span></div>`).join("")
      + `<div style="font-size:12px;color:var(--muted);margin-top:4px">${T("成对胜率：", "Pairwise win rates: ")}${outs.map((i) => outs.filter((j) => j !== i).map((j) => i + ">" + j + " " + pct(P[i][j])).join(", ")).join(T("；", "; "))}</div>`;
    const tot = s2.types.reduce((a, t) => a + t.share, 0) || 1;
    const plur = {}; for (const t of s2.types) plur[t.rank[0]] = (plur[t.rank[0]] || 0) + t.share;
    const plurWin = Object.keys(plur).sort((a, b) => plur[b] - plur[a])[0];
    const lines = [];
    lines.push(`<div>${T("Bradley–Terry 排序：", "Bradley–Terry ranking: ")}<b>${order.join(" > ")}</b>${T("；多数决（各类首选）赢家：", "; plurality winner (first choices): ")}<b>${plurWin}</b>${T("，", ", ")}${Math.round(plur[plurWin] / tot * 100)}%</div>`);
    if (cond) lines.push(`<div class="ok">${T("孔多塞赢家存在：", "A Condorcet winner exists: ")}<b>${cond}</b> ${T("在每一场两两对决里都胜出", "wins every pairwise contest")}${order[0] === cond ? T("，BT 也把它排第一。", ", and BT ranks it first.") : T("，但 BT 没把它排第一——汇总规则不满足孔多塞准则。", ", yet BT does not rank it first — this aggregation rule fails the Condorcet criterion.")}</div>`);
    else lines.push(`<div class="warn">${T("没有孔多塞赢家：两两对决出现循环（阿罗的阴影）。BT 仍会给出一个排序——但它取决于比较的分布，而不是“集体真正想要什么”。", "No Condorcet winner: the pairwise contests cycle (Arrow's shadow). BT still returns a ranking — but it depends on which comparisons were sampled, not on what the group “really wants.”")}</div>`);
    const suppressed = s2.types.filter((t) => t.share / tot >= 0.1 && order.indexOf(t.rank[0]) === outs.length - 1);
    if (suppressed.length) lines.push(`<div class="bad">${T("少数派被压制：", "Minority suppressed: ")}${suppressed.map((t) => `${t.name}${T("（", " (")}${Math.round(t.share / tot * 100)}%${T("）", ")")}${T("的首选 ", "'s top choice ")}${t.rank[0]}`).join(T("；", "; "))} ${T("在汇总奖励里排最后——模型将几乎从不产出它。", "ranks last in the aggregate reward — the model will almost never produce it.")}</div>`);
    else lines.push(`<div>${T("没有 ≥10% 的群体其首选被排到最后。", "No group of 10% or more has its top choice ranked last.")}</div>`);
    $("aml-vote-log").innerHTML = lines.join("");
    // sycophancy
    $("aml-v").textContent = f2(s2.v); $("aml-c").textContent = f2(s2.c);
    const v = s2.syc ? s2.v : 1;
    const sy = sycCurve(v, s2.c, 100);
    const res = lineChart({ fns: [{ f: (t) => sy.pts[Math.max(0, Math.min(100, Math.round(t)))], cls: "line" }], lo: 0, hi: 100, samples: 100, xlabel: T("训练步数", "training steps"), forceZero: true, uid: "amls" });
    $("aml-syc-chart").innerHTML = chartBlock(res, [["var(--orange)", T("模型说真话的概率（“真实分”）", "probability the model tells the truth (“truth score”)")]]);
    const sl = [];
    sl.push(`<div>${T("说真话的期望奖励 = v + (1−v)·c = ", "Expected reward for truth = v + (1−v)·c = ")}<b>${f2(sy.rt)}</b>${T("；附和的期望奖励 = v·c + (1−v) = ", "; for agreement = v·c + (1−v) = ")}<b>${f2(sy.rf)}</b></div>`);
    if (!s2.syc) sl.push(`<div class="ok">${T("评分员核实事实：真话严格占优，100 步后说真话的概率 ", "Raters verify: truth strictly dominates; after 100 steps the truth probability is ")}<b>${pct(sy.pts[100])}</b>${T("。", ".")}</div>`);
    else if (sy.rf > sy.rt + 1e-9) sl.push(`<div class="bad">${T("附和的奖励更高：模型在学讨好，100 步后说真话的概率只剩 ", "Agreement pays more: the model is learning to flatter; after 100 steps the truth probability is down to ")}<b>${pct(sy.pts[100])}</b>${T("。这是 RLHF 的 Goodhart——Sharma 等（2023）在真实偏好数据里看到的就是这条斜坡。", ". This is RLHF's Goodhart — the slope Sharma et al. (2023) saw in real preference data.")}</div>`);
    else if (sy.rf < sy.rt - 1e-9) sl.push(`<div class="ok">${T("会核实的评分员过半：真话重新占优。阈值恰好是 v = 0.5，与 c 无关。", "Verifying raters are the majority: truth dominates again. The threshold is exactly v = 0.5, whatever c is.")}</div>`);
    else sl.push(`<div class="warn">${T("v = 0.5：真话与附和的奖励相等，训练不动——刀锋上的均衡。", "v = 0.5: truth and agreement pay the same and training goes nowhere — a knife-edge.")}</div>`);
    $("aml-syc-log").innerHTML = sl.join("");
    const st = $("aml-st2"); st.textContent = cond ? cond : T("无（循环）", "none (cycle)"); st.className = "v " + (cond ? "pos" : "neg");
  }

  // ---------- Tab 3: data valuation ----------
  // 准确率 = 0.5 + 0.45·(1 − exp(−有效样本/40))，有效样本 = Σ n_i·(q_i − 0.5·(1−q_i))：脏数据不但没用还会拖后腿。价值 = 1000 × (准确率 − 0.5)（千美元）。
  function effSrc(s) { return s.n * (s.q - 0.5 * (1 - s.q)); }
  function accOf(list) { const eff = Math.max(0, list.reduce((a, s) => a + effSrc(s), 0)); return 0.5 + 0.45 * (1 - Math.exp(-eff / 40)); }
  function valueOf(list) { return 1000 * (accOf(list) - 0.5); }
  function shapley(all) {
    const n = all.length, res = all.map(() => 0);
    const fact = (m) => (m <= 1 ? 1 : m * fact(m - 1));
    for (let mask = 0; mask < (1 << n); mask++) {
      const S = all.filter((_, i) => mask & (1 << i)); const vS = valueOf(S);
      for (let i = 0; i < n; i++) { if (mask & (1 << i)) continue; const k = S.length; res[i] += fact(k) * fact(n - k - 1) / fact(n) * (valueOf([...S, all[i]]) - vS); }
    }
    return res;
  }
  function peerScores(list) {
    // 输出一致性同行预测：把 i 的标签与其余来源（按样本量加权的参考质量）比对，一致概率 = q_i·q_ref + (1−q_i)(1−q_ref)；分数 = 2·(一致率 − 0.5)
    return list.map((s) => { const others = list.filter((x) => x !== s); const nN = others.reduce((a, x) => a + x.n, 0) || 1; const qref = others.reduce((a, x) => a + x.n * x.q, 0) / nN; const pa = s.q * qref + (1 - s.q) * (1 - qref); return { agree: pa, score: Math.max(0, 2 * (pa - 0.5)) }; });
  }
  function effectiveSources() {
    return s3.src.map((s, i) => (s3.pad && i === 2) ? { ...s, n: s.n + s3.padN, q: (s.n * s.q + s3.padN * s3.padQ) / (s.n + s3.padN) } : { ...s });
  }
  function paintData() {
    const pane = $("aml-pane-data");
    if (!pane.dataset.built) {
      pane.dataset.built = "1";
      pane.innerHTML = `
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("三个数据来源：样本量（千条）与标签质量（正确率）——可编辑", "Three data sources: size (thousand rows) and label quality (accuracy) — editable")}</label>
            <div id="aml-src"></div>
            <label class="demo-label" style="margin-top:8px">${T("供应商 C 灌水：再塞进 60 千条正确率 0.3 的低质数据", "Vendor C pads: adds 60k more rows at 0.3 accuracy")}</label>
            <div class="demo-seg" id="aml-pad"><button data-v="0" class="on">${T("诚实", "Honest")}</button><button data-v="1">${T("灌水", "Pads")}</button></div>
            <div class="demo-log" id="aml-data-log"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("四种付钱规则下各来源能拿到多少（千美元）", "What each source is paid under four rules (thousand USD)")}</label>
            <div id="aml-pay"></div>
          </div>
        </div>`;
      $("aml-pad").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { s3.pad = b.dataset.v === "1"; $("aml-pad").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); paintData(); }));
    }
    $("aml-src").innerHTML = s3.src.map((s, i) => `<div class="demo-row" style="margin:5px 0"><span style="min-width:140px;font-size:13px">${s.name}</span><span style="font-size:12.5px">n <input class="pm-in" data-i="${i}" data-f="n" value="${s.n}" style="width:46px" /> ${T("千条", "k")}</span><span style="font-size:12.5px">q <input class="pm-in" data-i="${i}" data-f="q" value="${s.q}" style="width:46px" /></span></div>`).join("");
    $("aml-src").querySelectorAll("input").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value); const s = s3.src[+inp.dataset.i];
      if (!isFinite(v)) { inp.value = s[inp.dataset.f]; return; }
      if (inp.dataset.f === "n") s.n = Math.max(0, Math.min(500, v)); else s.q = Math.max(0, Math.min(1, v));
      paintData();
    }));
    const list = effectiveSources();
    const total = valueOf(list), acc = accOf(list);
    const loo = list.map((s) => total - valueOf(list.filter((x) => x !== s)));
    const sh = shapley(list);
    const peer = peerScores(list);
    const flat = list.map((s) => s.n * 2); // 每千条 2 千美元
    const peerPay = list.map((s, i) => s.n * 2 * peer[i].score / 0.5); // 按条付费 × 同行分数（以 0.5 为满分基准）
    const rows = [[T("按条付费（每千条 $2k）", "Pay per row ($2k per 1k rows)"), flat], [T("留一法（去掉它损失多少）", "Leave-one-out (loss if removed)"), loo], [T("沙普利值（Data Shapley）", "Shapley value (Data Shapley)"), sh], [T("按条付费 × 同行预测分", "Pay per row × peer-prediction score"), peerPay]];
    $("aml-pay").innerHTML = `<table class="pm"><tr><th>${T("规则", "Rule")}</th>${list.map((s, i) => `<th>${["A", "B", "C"][i]}</th>`).join("")}<th>${T("合计", "Total")}</th></tr>` +
      rows.map(([lab, arr]) => `<tr><th style="text-align:left;font-weight:500">${lab}</th>${arr.map((x, i) => `<td class="${s3.pad && i === 2 ? "hl" : ""}">${f1(x)}</td>`).join("")}<td>${f1(arr.reduce((a, b) => a + b, 0))}</td></tr>`).join("") + `</table>` +
      `<div style="font-size:12px;color:var(--muted);margin-top:4px">${T("模型准确率 ", "Model accuracy ")}<b>${pct(acc)}</b>${T("，业务价值 ", ", business value ")}<b>$${f1(total)}k</b>${T("；同行一致率 A/B/C = ", "; peer agreement A/B/C = ")}${peer.map((p) => pct(p.agree)).join(" / ")}</div>`;
    const lines = [];
    lines.push(`<div>${T("留一法合计 ", "Leave-one-out sums to ")}<b>${f1(loo.reduce((a, b) => a + b, 0))}</b>${T("，沙普利合计恰好 = 总价值 ", "; Shapley sums exactly to total value ")}<b>${f1(total)}</b>${T("——沙普利值把边际贡献在所有加入顺序上平均，留一法只看“最后一个加入”。", " — Shapley averages marginal contributions over every join order; leave-one-out only looks at “joined last.”")}</div>`);
    if (s3.pad) {
      const honest = s3.src.map((s) => ({ ...s })); const shH = shapley(honest); const peerH = peerScores(honest);
      lines.push(`<div class="bad">${T("C 灌水后：按条付费从 ", "After C pads: pay-per-row goes from ")}${f1(honest[2].n * 2)}${T(" 涨到 ", " to ")}<b>${f1(flat[2])}</b>${T("（灌水赚了）；沙普利从 ", " (padding paid off); Shapley goes from ")}${f1(shH[2])}${T(" 变为 ", " to ")}<b>${f1(sh[2])}</b>${T("；同行预测分从 ", "; peer score from ")}${f2(peerH[2].score)}${T(" 跌到 ", " down to ")}<b>${f2(peer[2].score)}</b>${T("——不需要真值，光靠“和别人一致的概率”就抓住了它。", " — no ground truth needed; “probability of agreeing with peers” alone catches it.")}</div>`);
      lines.push(`<div class="warn">${T("注意 A、B 的同行分也被拖低了：参考组里混进了脏数据。同行预测的软肋——它依赖“别人大体诚实”。", "Note that A's and B's peer scores also fall: the reference pool now contains junk. Peer prediction's weak spot — it relies on “most others being honest.”")}</div>`);
    } else lines.push(`<div class="ok">${T("三家诚实：沙普利与留一法排序一致，B 因量大质好拿最多；C 的贡献最小但不为零。切到“灌水”看谁被骗。", "All three honest: Shapley and leave-one-out agree on the order; B earns most for size and quality; C contributes least but not zero. Switch to “Pads” to see who gets fooled.")}</div>`);
    $("aml-data-log").innerHTML = lines.join("");
    const st = $("aml-st3"); st.textContent = sh.map((x) => pct(x / (total || 1))).join(" / "); st.className = "v acc";
  }

  // ---------- Tab 4: lab race ----------
  function raceModel() {
    const { n, W, G, Dlab, Dsoc, r } = s4; const h = 1;
    const P = (si, s) => { const vi = Math.pow(1 - si, r), vo = Math.pow(1 - s, r); const den = vi + (n - 1) * vo; return den === 0 ? 1 / n : vi / den; };
    const u = (si, s) => { const Pi = P(si, s), Po = n > 1 ? (1 - Pi) / (n - 1) : 0; const mean = ((1 - si) + (n - 1) * (1 - s)) / n; return Pi * W + G * mean - Dlab * h * (Pi * Math.pow(1 - si, 2) + (n - 1) * Po * Math.pow(1 - s, 2)); };
    const grid = 200;
    const br = (s) => { let b = 0, bv = -Infinity; for (let i = 0; i <= grid; i++) { const si = i / grid; const v = u(si, s); if (v > bv + 1e-12) { bv = v; b = si; } } return b; };
    let s = 0.5; for (let it = 0; it < 300; it++) s = 0.7 * s + 0.3 * br(s);
    const soc = (sc) => W + n * G * (1 - sc) - Dsoc * h * Math.pow(1 - sc, 2);
    let sc = 0, scv = -Infinity; for (let i = 0; i <= grid; i++) { const v = soc(i / grid); if (v > scv) { scv = v; sc = i / grid; } }
    const dev = br(sc), gain = u(dev, sc) - u(sc, sc);
    return { s, sc, u, soc, dev, gain, pdis: h * Math.pow(1 - s, 2), pdisC: h * Math.pow(1 - sc, 2), socNash: soc(s), socCoop: scv };
  }
  function paintRace() {
    const pane = $("aml-pane-race");
    if (!pane.dataset.built) {
      pane.dataset.built = "1";
      const sl = (id, lab, min, max, step, val) => `<label class="demo-label" style="margin-top:6px">${lab} <b id="aml-${id}">${val}</b></label><input class="demo-slider" type="range" min="${min}" max="${max}" step="${step}" value="${val}" id="aml-${id}-in" />`;
      pane.innerHTML = `
        <div class="demo-grid">
          <div class="demo-block">
            ${sl("n", T("实验室数 n =", "Number of labs n ="), 2, 6, 1, s4.n)}
            ${sl("W", T("先到者的奖赏 W =", "Winner's prize W ="), 20, 200, 10, s4.W)}
            ${sl("Dlab", T("事故让每家实验室损失 D_lab =", "Accident cost borne by each lab, D_lab ="), 0, 400, 10, s4.Dlab)}
            ${sl("Dsoc", T("事故的社会总成本 D_soc =", "Accident cost to society, D_soc ="), 0, 800, 10, s4.Dsoc)}
            ${sl("r", T("竞赛决定性 r（速度差多大程度决定谁先到）=", "Race decisiveness r (how much a speed edge decides who is first) ="), 0.5, 3, 0.25, s4.r)}
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("可核验承诺 / 监测机制（约定合作水平，作弊被抓概率 m，罚金 F）", "Verifiable commitment / monitoring (agree on the cooperative level; cheating caught with prob. m, fine F)")}</label>
            <div class="demo-seg" id="aml-commit"><button data-v="0" class="on">${T("无", "None")}</button><button data-v="1">${T("开启", "On")}</button></div>
            ${sl("m", T("被抓概率 m =", "Detection probability m ="), 0, 1, 0.05, s4.m)}
            ${sl("F", T("罚金 F（如丧失部署资格的价值）=", "Fine F (e.g. value of lost deployment licence) ="), 0, 200, 5, s4.F)}
            <div id="aml-race-bars"></div>
            <div class="demo-log" id="aml-race-log"></div>
          </div>
        </div>`;
      for (const id of ["n", "W", "Dlab", "Dsoc", "r", "m", "F"]) $(`aml-${id}-in`).addEventListener("input", (e) => { s4[id] = +e.target.value; paintRace(); });
      $("aml-commit").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { s4.commit = b.dataset.v === "1"; $("aml-commit").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); paintRace(); }));
    }
    for (const id of ["n", "W", "Dlab", "Dsoc", "r", "m", "F"]) $(`aml-${id}`).textContent = s4[id];
    const R = raceModel();
    const selfEnf = s4.m * s4.F >= R.gain - 1e-9;
    const played = s4.commit && selfEnf ? R.sc : R.s;
    const bar = (lab, v, color) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${pct(v)};background:${color}"></div></div><span class="val">${pct(v)}</span></div>`;
    $("aml-race-bars").innerHTML = bar(T("竞赛均衡", "Race equilibrium"), R.s, "var(--red)") + bar(T("合作水平", "Cooperative"), R.sc, "var(--green)") + bar(T("实际选择", "Actually played"), played, "var(--orange)");
    const lines = [];
    lines.push(`<div>${T("对称纳什均衡：每家把 ", "Symmetric Nash equilibrium: each lab puts ")}<b>${pct(R.s)}</b>${T(" 投入安全，赢家系统的事故概率 ", " into safety; the winning system's accident probability is ")}<b>${pct(R.pdis)}</b>${T("；合作水平 ", ". Cooperative level ")}<b>${pct(R.sc)}</b>${T("，事故概率 ", ", accident probability ")}<b>${pct(R.pdisC)}</b>${T("。社会福利 ", ". Social welfare ")}${f1(R.socNash)} → ${f1(R.socCoop)}${T("。", ".")}</div>`);
    lines.push(`<div>${T("若大家守约在合作水平，单方面抢跑的最优偏离是把安全降到 ", "If everyone honours the cooperative level, the best unilateral deviation cuts safety to ")}<b>${pct(R.dev)}</b>${T("，多赚 ", " and gains ")}<b>${f1(R.gain)}</b>${T("——这就是承诺要压住的诱惑（卡特尔的逻辑）。", " — the temptation any commitment must hold down (the cartel logic).")}</div>`);
    if (s4.commit) {
      if (selfEnf) lines.push(`<div class="ok">${T("监测有牙齿：期望罚金 m·F = ", "Monitoring has teeth: expected fine m·F = ")}${f1(s4.m * s4.F)} ≥ ${f1(R.gain)}${T("，守约是自我实施的均衡，安全投入回到合作水平。", " — the agreement is self-enforcing and safety returns to the cooperative level.")}</div>`);
      else lines.push(`<div class="bad">${T("承诺没牙齿：期望罚金 ", "Commitment without teeth: expected fine ")}${f1(s4.m * s4.F)} < ${f1(R.gain)}${T("，每家都会作弊，均衡退回竞赛水平。提高被抓概率（评测、审计）或罚金。", " — every lab cheats and the equilibrium falls back to the race level. Raise detection (evals, audits) or the fine.")}</div>`);
    } else lines.push(`<div class="warn">${T("没有机制时，均衡安全投入比合作水平低 ", "Without a mechanism, equilibrium safety falls short of the cooperative level by ")}<b>${Math.round((R.sc - R.s) * 100)}</b>${T(" 个百分点：D_soc 大于 D_lab 的部分是外部性，W 是竞赛的诱惑。", " points: the gap between D_soc and D_lab is the externality, and W is the race's temptation.")}</div>`);
    $("aml-race-log").innerHTML = lines.join("");
    const st = $("aml-st4"); st.textContent = pct(played) + T("（合作 ", " (coop ") + pct(R.sc) + ")"; st.className = "v " + (played >= R.sc - 1e-9 ? "pos" : "neg");
  }

  // ---------- tabs ----------
  const painters = { hack: paintHack, vote: paintVote, data: paintData, race: paintRace };
  $("aml-tabs").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.tab;
    $("aml-tabs").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    for (const k of Object.keys(painters)) $(`aml-pane-${k}`).style.display = k === tab ? "" : "none";
    painters[tab]();
  }));
  // 首次把四个统计格都算出来
  paintHack(); paintVote(); paintData(); paintRace();
}
