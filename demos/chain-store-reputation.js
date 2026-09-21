// 交互演示：连锁店声誉模拟器——一个在位者依次面对 N 个进入者。进入者不知道在位者是“强硬型”（永远打）还是“软弱型”（打是亏的），
// 只有先验 ε；每次观察到“打”，就用贝叶斯更新信念。软弱型的计划是“打前 k 个进入者，然后妥协”。
// 演示真算每个 k 的贴现总收益，找出最优 k，并逐市场动画展示：进/不进、打/妥协、后验概率。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "csr-";

  // 状态
  let N = 20;            // 市场数
  let eps = 0.05;        // 先验：在位者是强硬型的概率
  let q = 0.5;           // 进入者的猜想：软弱型在（非最后一个）市场里打的概率
  let delta = 1.0;       // 贴现因子
  let k = 4;             // 软弱型的计划：打前 k 个进入者
  let oneShot = false;
  // 收益 [进入者, 在位者]：不进 / 进+妥协 / 进+打
  let pay = { out: [0, 5], acc: [2, 2], fight: [-1, 0] };
  let timer = [];

  const fmt = (x) => (Number.isInteger(x) ? String(x) : (Math.round(x * 100) / 100).toString());

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🏪 连锁店声誉模拟器：一点点怀疑，能撬动多少市场", "🏪 The chain-store reputation simulator: how much can a little doubt deter?")}</div>

      <div class="demo-block">
        <div class="demo-row">
          <label class="demo-label" style="margin:0">${T("局面", "Horizon")}</label>
          <div class="demo-seg" id="${P}seg">
            <button data-v="many" class="on">${T("多个市场（连锁店）", "Many markets (a chain)")}</button>
            <button data-v="one">${T("一次性（N = 1）", "One-shot (N = 1)")}</button>
          </div>
        </div>
      </div>

      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("市场数 N =", "Number of markets N =")} <b id="${P}n-v">${N}</b></label>
          <input class="demo-slider" type="range" min="5" max="30" step="1" value="${N}" id="${P}n" />
          <label class="demo-label" style="margin-top:12px">${T("先验 ε：在位者是“强硬型”（打是它的本能）的概率 =", "Prior ε: probability the incumbent is a “tough” type (fighting is its nature) =")} <b id="${P}eps-v">${eps.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0" max="0.3" step="0.01" value="${eps}" id="${P}eps" />
          <label class="demo-label" style="margin-top:12px">${T("进入者的猜想 q：一个软弱型在位者（最后一个市场除外）打的概率 =", "Entrants' conjecture q: probability a weak incumbent fights (except in the last market) =")} <b id="${P}q-v">${q.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0" max="0.9" step="0.05" value="${q}" id="${P}q" />
          <label class="demo-label" style="margin-top:12px">${T("贴现因子 δ =", "Discount factor δ =")} <b id="${P}d-v">${delta.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0.5" max="1" step="0.01" value="${delta}" id="${P}d" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("每个市场的收益（前一个数是进入者的，后一个是在位者的；可直接改）", "Per-market payoffs (first number: entrant, second: incumbent; edit freely)")}</label>
          <div id="${P}pm"></div>
          <div class="demo-meta" id="${P}thr"></div>
        </div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("软弱型在位者的计划：打前 k 个进入者，之后妥协。k =", "The weak incumbent's plan: fight the first k entrants, then accommodate. k =")} <b id="${P}k-v">${k}</b></label>
        <input class="demo-slider" type="range" min="0" max="${N}" step="1" value="${k}" id="${P}k" />
        <div class="demo-btns">
          <button class="demo-btn" id="${P}best">${T("用最优 k", "Use the best k")}</button>
          <button class="demo-btn" id="${P}zero">${T("k = 0（从头妥协）", "k = 0 (accommodate from the start)")}</button>
          <button class="demo-btn" id="${P}replay">${T("重放动画", "Replay")}</button>
        </div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("逐市场推演（按顺序播放）", "Market by market (played in order)")}</label>
        <div class="strip" id="${P}strip"></div>
        <div class="strip" id="${P}post"></div>
        <div class="demo-meta">
          <span class="pill ok">${T("绿：进入者不进，在位者独占", "Green: entrant stays out, incumbent keeps the monopoly")}</span>
          <span class="pill bad">${T("红：进入，在位者打", "Red: entry, incumbent fights")}</span>
          <span class="pill" style="background:var(--orange-soft);color:var(--orange-ink)">${T("青：进入，在位者妥协", "Teal: entry, incumbent accommodates")}</span>
          ${T("· 第二行是进入者在该市场行动前对“强硬型”的信念 p", "· second row: the entrant's belief p that the incumbent is tough, before acting")}
        </div>
      </div>

      <div class="stat-row">
        <div class="stat"><div class="k">${T("最优 k", "Best k")}</div><div class="v acc" id="${P}s-best">–</div></div>
        <div class="stat"><div class="k">${T("当前 k 的总收益", "Total payoff at this k")}</div><div class="v" id="${P}s-tot">–</div></div>
        <div class="stat"><div class="k">${T("从头妥协的总收益", "Always accommodate")}</div><div class="v" id="${P}s-acc">–</div></div>
        <div class="stat"><div class="k">${T("被吓退的进入者", "Entries deterred")}</div><div class="v" id="${P}s-det">–</div></div>
        <div class="stat"><div class="k">${T("最终后验 p", "Final posterior p")}</div><div class="v" id="${P}s-p">–</div></div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("在位者的贴现总收益 V(k)：打前 k 个进入者", "The incumbent's discounted total V(k) from fighting the first k entrants")}</label>
        <div id="${P}chart"></div>
      </div>

      <div class="demo-block">
        <div class="demo-log" id="${P}log"></div>
      </div>

      <p class="demo-tip">${T(
        "先把 ε 拖到 0：无论 k 多大，打都不划算——没有怀疑，就没有可以杠杆的声誉。再把 ε 调回 0.05：看红格之后有多少绿格——软弱型只要咬牙打过几个，进入者的信念就跨过门槛，之后十几个市场没人敢进。注意 V(k) 的形状：<strong>打一两个就停手，比从头妥协还差</strong>；声誉是要么不投资、要么投到够用。最后切到“一次性”：没有未来，打永远是净亏。",
        "First drag ε to 0: no k makes fighting pay — without doubt there is no reputation to leverage. Now set ε back to 0.05 and count the green cells after the red ones: once the weak type grits its teeth through a few fights, entrants' beliefs cross the threshold and a dozen-plus markets go unchallenged. Watch the shape of V(k): <strong>fighting one or two and then stopping is worse than never fighting</strong> — reputation is an investment you either skip or fund to the threshold. Finally switch to one-shot: with no future, fighting is a pure loss."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + P + id);

  // 进入者的门槛：打的概率 ≥ b 时不进（期望收益 ≤ 不进的收益）
  function threshold() {
    const [oE] = pay.out, [aE] = pay.acc, [fE] = pay.fight;
    if (aE <= oE) return 0;          // 进都不划算
    if (fE >= oE) return Infinity;   // 被打也划算，永远进
    return (aE - oE) / (aE - fE);
  }

  // 模拟软弱型“打前 k 个”的整条路径
  function simulate(kk) {
    let p = eps, total = 0, deterred = 0, fights = 0, entries = 0;
    const cells = [];
    const b = threshold();
    for (let t = 1; t <= N; t++) {
      const remaining = N - t + 1;
      const qt = remaining === 1 ? 0 : q;
      const pf = p + (1 - p) * qt;
      const disc = Math.pow(delta, t - 1);
      const pBefore = p;
      const enter = pf < b; // 严格：期望收益 > 不进的收益才进
      if (!enter) {
        total += disc * pay.out[1]; deterred++;
        cells.push({ t, enter: false, fight: false, p: pBefore, pAfter: p });
        continue;
      }
      entries++;
      const fight = t <= kk;
      if (fight) {
        total += disc * pay.fight[1]; fights++;
        if (qt > 0) p = p / (p + (1 - p) * qt);
        else p = p > 0 ? 1 : 0;
      } else {
        total += disc * pay.acc[1];
        p = 0;
      }
      cells.push({ t, enter: true, fight, p: pBefore, pAfter: p });
    }
    return { total, deterred, fights, entries, finalP: p, cells };
  }

  function allK() {
    const V = [];
    let best = 0;
    for (let kk = 0; kk <= N; kk++) { V.push(simulate(kk).total); if (V[kk] > V[best] + 1e-9) best = kk; }
    return { V, best };
  }

  function paintMatrix() {
    const row = (key, lab) => `<tr><th>${lab}</th><td><input class="pm-in" data-key="${key}" data-i="0" value="${fmt(pay[key][0])}" aria-label="entrant" />, <input class="pm-in" data-key="${key}" data-i="1" value="${fmt(pay[key][1])}" aria-label="incumbent" /></td></tr>`;
    $("pm").innerHTML = `<table class="pm">
      <tr><th></th><th><span class="p1">${T("进入者", "Entrant")}</span>, <span class="p2">${T("在位者", "Incumbent")}</span></th></tr>
      ${row("out", T("不进入", "Stay out"))}
      ${row("acc", T("进入 · 在位者妥协", "Enter · accommodate"))}
      ${row("fight", T("进入 · 在位者打", "Enter · fight"))}
    </table>`;
    $("pm").querySelectorAll("input").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value);
      if (!isFinite(v)) { inp.value = fmt(pay[inp.dataset.key][+inp.dataset.i]); return; }
      pay[inp.dataset.key][+inp.dataset.i] = v;
      paint();
    }));
  }

  function paintStrip(sim) {
    timer.forEach(clearTimeout); timer = [];
    const strip = $("strip"), post = $("post");
    const w = N <= 12 ? 40 : N <= 20 ? 30 : 24;
    strip.innerHTML = sim.cells.map((c) => {
      const cls = !c.enter ? "win" : c.fight ? "lose" : "on";
      const title = !c.enter ? T("不进入", "stays out") : c.fight ? T("进入，被打", "enters, is fought") : T("进入，在位者妥协", "enters, accommodated");
      return `<div class="strip-cell ${cls}" title="${T("市场", "Market")} ${c.t}${T("：", ": ")}${title}" style="width:${w}px;height:34px;display:flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:700;color:var(--surface);opacity:.12;transition:opacity .25s">${c.t}</div>`;
    }).join("");
    post.innerHTML = sim.cells.map((c) => `<div class="strip-cell" style="width:${w}px;height:16px;display:flex;align-items:center;justify-content:center;font-size:${N > 20 ? 8.5 : 9.5}px;color:var(--muted);background:none;border:none;opacity:.12;transition:opacity .25s">${c.p >= 0.995 ? "1" : c.p < 0.005 ? "0" : "." + Math.round(c.p * 100).toString().padStart(2, "0")}</div>`).join("");
    const a = strip.children, b = post.children;
    for (let i = 0; i < a.length; i++) {
      timer.push(setTimeout(() => { a[i].style.opacity = "1"; b[i].style.opacity = "1"; }, 70 + i * Math.max(40, Math.min(110, 1800 / N))));
    }
  }

  function paintChart(V, best) {
    const acc = V[0];
    const res = lineChart({
      fns: [
        { f: (x) => V[Math.max(0, Math.min(N, Math.round(x)))], cls: "line" },
        { f: () => acc, cls: "line2" },
      ],
      lo: 0, hi: N, samples: Math.max(60, N * 8), xlabel: T("k（打前 k 个进入者）", "k (fight the first k entrants)"),
      markerX: best, markerLabel: T("最优 k = ", "best k = ") + best, forceZero: true, uid: "csr",
    });
    $("chart").innerHTML = chartBlock(res, [["var(--orange)", T("V(k)：打前 k 个", "V(k): fight the first k")], ["var(--blue)", T("从头妥协 V(0)", "Always accommodate V(0)")]]);
  }

  function paintLog(sim, V, best) {
    const b = threshold();
    const lines = [];
    const bTxt = b === Infinity ? "∞" : b.toFixed(2);
    lines.push(`<div>${T("进入者的门槛：只要它相信“被打”的概率 ≥ b = (进入且妥协的收益 − 不进的收益)/(进入且妥协的收益 − 被打的收益) = ", "The entrant's threshold: it stays out once it believes P(fight) ≥ b = (payoff if accommodated − payoff of staying out)/(payoff if accommodated − payoff if fought) = ")}<b>${bTxt}</b>${T("，就不进。它相信的 P(打) = p + (1 − p)·q，其中 p 是它对“强硬型”的信念，每看到一次打就按贝叶斯法则上调。", ". It believes P(fight) = p + (1 − p)·q, where p is its belief that the incumbent is tough — updated by Bayes' rule after every observed fight.")}</div>`);
    if (oneShot) {
      lines.push(`<div class="bad">${T("一次性局面：没有下一个市场可以吓退。打的收益 ", "One-shot: there is no next market to deter. Fighting pays ")}${fmt(pay.fight[1])}${T("，妥协的收益 ", ", accommodating pays ")}${fmt(pay.acc[1])}${T("——", " — ")}${pay.fight[1] < pay.acc[1] ? T("打是净亏，最优 k = 0。这就是逆向归纳最后一步的逻辑。", "fighting is a pure loss and the best k is 0. This is the last step of backward induction.") : T("这组收益里打本身就不亏，那就不是塞尔滕的悖论了。", "with these payoffs fighting is not costly, so this is no longer Selten's paradox.")}</div>`);
    }
    if (eps === 0) {
      lines.push(`<div class="bad">${T("ε = 0：进入者确知在位者是软弱型，打再多次信念也不会动（0 更新后还是 0）。每一次打都是白白损失 ", "ε = 0: entrants know for sure the incumbent is weak; no number of fights moves the belief (0 updates to 0). Every fight simply throws away ")}${fmt(pay.acc[1] - pay.fight[1])}${T("。这是塞尔滕 1978 的连锁店悖论：完全信息下，声誉无从建立。", ". This is Selten's 1978 chain-store paradox: under complete information there is nothing to build a reputation on.")}</div>`);
    } else if (!oneShot) {
      if (q >= b) lines.push(`<div class="warn">${T("注意：q ≥ b。进入者一开始就相信软弱型也大概率会打，于是干脆不进——在位者不必真的打就得到了威慑。但这种信念从未被检验，不能自我确认；克雷普斯–威尔逊的均衡正是用“最后阶段的混合”把 q 钉死在门槛附近。把 q 拖低一些，看声誉是怎么被“打”出来的。", "Note: q ≥ b. Entrants already believe a weak incumbent would probably fight, so they stay out and the incumbent is never tested. Such a belief is never checked and cannot confirm itself; the Kreps–Wilson equilibrium pins q near the threshold with end-game mixing. Lower q to see reputation being fought for.")}</div>`);
      lines.push(`<div>${T("当前 k = ", "At the current k = ")}${k}${T("：进入 ", ": entries ")}${sim.entries}${T(" 次，其中被打 ", ", of which fought ")}${sim.fights}${T(" 次；被吓退 ", "; deterred ")}${sim.deterred}${T(" 个市场。每打一次少赚 ", " markets. Each fight forgoes ")}${fmt(pay.acc[1] - pay.fight[1])}${T("，每吓退一个多赚 ", ", each deterred entry earns an extra ")}${fmt(pay.out[1] - pay.acc[1])}${T("（独占减妥协）。", " (monopoly minus accommodation).")}</div>`);
      const minGain = pay.out[1] - pay.acc[1] > 0 ? (pay.acc[1] - pay.fight[1]) / (pay.out[1] - pay.acc[1]) : Infinity;
      lines.push(`<div>${T("盈亏平衡：一次打要吓退至少 ", "Break-even: one fight must deter at least ")}<b>${minGain === Infinity ? "∞" : fmt(Math.ceil(minGain * 100) / 100)}</b>${T(" 个未来进入者才划算（不计贴现）。", " future entrants to pay for itself (ignoring discounting).")}</div>`);
      if (best > 0) {
        lines.push(`<div class="ok">${T("最优 k = ", "Best k = ")}${best}${T("：总收益 ", ": total payoff ")}${fmt(V[best])}${T("，比从头妥协的 ", " versus ")}${fmt(V[0])}${T(" 多 ", " from always accommodating — a gain of ")}${fmt(V[best] - V[0])}${T("。", ".")}</div>`);
        const dip = V.slice(1, best).some((v) => v < V[0] - 1e-9);
        if (dip) lines.push(`<div class="warn">${T("注意 V(k) 先降后升：打了一两个就停，进入者看到妥协立刻把 p 归零，之前的打全白费——比从头妥协还差。半吊子的声誉是最贵的声誉。", "Note that V(k) dips before it rises: fight once or twice and then stop, and the first accommodation resets p to zero, wasting every earlier fight — worse than never fighting. A half-built reputation is the most expensive kind.")}</div>`);
      } else {
        lines.push(`<div class="bad">${T("在这组参数下，打任何一个进入者都不划算：最优 k = 0。", "With these parameters no amount of fighting pays: best k = 0.")}</div>`);
      }
    }
    $("log").innerHTML = lines.join("");
  }

  function paint() {
    $("n-v").textContent = N; $("eps-v").textContent = eps.toFixed(2); $("q-v").textContent = q.toFixed(2); $("d-v").textContent = delta.toFixed(2);
    const kIn = $("k"); kIn.max = N; if (k > N) k = N; kIn.value = k; $("k-v").textContent = k;
    const { V, best } = allK();
    const sim = simulate(k);
    paintStrip(sim);
    paintChart(V, best);
    paintLog(sim, V, best);
    $("s-best").textContent = best;
    const tot = $("s-tot"); tot.textContent = fmt(sim.total); tot.className = "v " + (sim.total > V[0] + 1e-9 ? "pos" : sim.total < V[0] - 1e-9 ? "neg" : "");
    $("s-acc").textContent = fmt(V[0]);
    $("s-det").textContent = sim.deterred;
    $("s-p").textContent = sim.finalP.toFixed(2);
  }

  // 事件
  $("n").addEventListener("input", (e) => { N = +e.target.value; paint(); });
  $("eps").addEventListener("input", (e) => { eps = +e.target.value; paint(); });
  $("q").addEventListener("input", (e) => { q = +e.target.value; paint(); });
  $("d").addEventListener("input", (e) => { delta = +e.target.value; paint(); });
  $("k").addEventListener("input", (e) => { k = +e.target.value; paint(); });
  $("best").addEventListener("click", () => { k = allK().best; paint(); });
  $("zero").addEventListener("click", () => { k = 0; paint(); });
  $("replay").addEventListener("click", () => paintStrip(simulate(k)));
  root.querySelectorAll("#" + P + "seg button").forEach((btn) => btn.addEventListener("click", () => {
    root.querySelectorAll("#" + P + "seg button").forEach((x) => x.classList.toggle("on", x === btn));
    oneShot = btn.dataset.v === "one";
    const nIn = $("n");
    if (oneShot) { N = 1; nIn.disabled = true; k = Math.min(k, 1); }
    else { N = +nIn.value; nIn.disabled = false; if (k < 1) k = 4; }
    paint();
  }));

  paintMatrix();
  paint();
}
