// 交互演示：信任博弈模拟器——一次性信任博弈的期望收益（接收者人口可编辑）、意图归因对返还的影响、
// “控制的隐性成本”（设最低返还反而让互惠者少还）、以及 20 轮重复博弈里“看不见 / 看得见声誉”的信任演化。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // —— 状态 ——
  const st = {
    tab: "one",
    s: 10,          // 送出金额
    k: 3,           // 乘数
    pop: "mixed",   // 人口预设
    shS: 0.5,       // 自利型占比
    rhoS: 0,        // 自利型返还率
    rhoR: 0.5,      // 互惠型返还率
    intDisc: 0.5,   // 意图折扣：随机分配时互惠型返还率乘 (1 − intDisc)
    m: 0,           // 最低返还（控制）
    ctrlSens: 0.6,  // 互惠型对控制的敏感度：被控制时自愿返还率乘 (1 − ctrlSens)
    rounds: 20,
  };
  const presets = {
    selfish:    { shS: 0.8, rhoS: 0, rhoR: 0.5 },
    reciprocal: { shS: 0.2, rhoS: 0, rhoR: 0.5 },
    mixed:      { shS: 0.5, rhoS: 0, rhoR: 0.5 },
  };
  const fmt = (x, d = 1) => (Math.abs(x - Math.round(x)) < 1e-9 ? String(Math.round(x)) : x.toFixed(d));
  const pct = (x) => Math.round(x * 100) + "%";

  // —— 核心计算 ——
  const rhoBar = () => st.shS * st.rhoS + (1 - st.shS) * st.rhoR;
  const expReturn = (s) => st.k * s * rhoBar();
  const payoff = (s) => 10 - s + expReturn(s);
  const breakEven = () => 1 / st.k;
  // 控制：互惠型自愿返还率缩水，返还取 max(下限, 自愿)
  const retCtrl = (s, m, shS) => {
    const recv = st.k * s;
    const mm = Math.min(m, recv);
    const r = Math.max(mm, recv * st.rhoR * (1 - st.ctrlSens));
    const sf = Math.max(mm, recv * st.rhoS);
    return shS * sf + (1 - shS) * r;
  };
  const retNoCtrl = (s, shS) => st.k * s * (shS * st.rhoS + (1 - shS) * st.rhoR);

  // —— 骨架 ——
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🤝 信任博弈模拟器：送多少、还多少、控制值不值", "🤝 Trust-game simulator: how much to send, how much comes back, and whether control pays")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("接收者人口（B 的类型分布）", "Receiver population (distribution of B types)")}</label>
        <div class="demo-row">
          <div class="demo-seg" id="tg-pop">
            <button data-v="selfish">${T("偏自利", "Mostly selfish")}</button>
            <button data-v="reciprocal">${T("偏互惠", "Mostly reciprocal")}</button>
            <button data-v="mixed" class="on">${T("混合", "Mixed")}</button>
          </div>
        </div>
        <div class="demo-grid-3">
          <div>
            <label class="demo-label">${T("自利型占比", "Share of selfish types")}${T("：", ": ")}<b id="tg-shS-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="100" step="5" id="tg-shS" />
          </div>
          <div>
            <label class="demo-label">${T("自利型返还率", "Selfish return fraction")}${T("：", ": ")}<b id="tg-rhoS-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.05" id="tg-rhoS" />
          </div>
          <div>
            <label class="demo-label">${T("互惠型返还率", "Reciprocal return fraction")}${T("：", ": ")}<b id="tg-rhoR-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.05" id="tg-rhoR" />
          </div>
        </div>
        <div class="demo-grid">
          <div>
            <label class="demo-label">${T("A 送出金额 s（0–10）", "Amount A sends, s (0–10)")}${T("：", ": ")}<b id="tg-s-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="10" step="1" id="tg-s" />
          </div>
          <div>
            <label class="demo-label">${T("乘数 k（钱在路上翻几倍）", "Multiplier k (how much the transfer grows)")}${T("：", ": ")}<b id="tg-k-v"></b></label>
            <input class="demo-slider" type="range" min="2" max="4" step="0.5" id="tg-k" />
          </div>
        </div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("期望返还", "Expected return")}</div><div class="v acc" id="tg-st-ret">–</div></div>
        <div class="stat"><div class="k">${T("A 的期望净变化", "A's expected net")}</div><div class="v" id="tg-st-net">–</div></div>
        <div class="stat"><div class="k">${T("回本返还率 1/k", "Break-even fraction 1/k")}</div><div class="v" id="tg-st-be">–</div></div>
        <div class="stat"><div class="k">${T("控制的效果（当前下限）", "Control effect (current floor)")}</div><div class="v" id="tg-st-ctrl">–</div></div>
      </div>
      <div class="demo-block">
        <div class="demo-btns" id="tg-tabs">
          <button class="demo-btn active" data-t="one">${T("① 一次性", "① One shot")}</button>
          <button class="demo-btn" data-t="int">${T("② 意图", "② Intentions")}</button>
          <button class="demo-btn" data-t="ctrl">${T("③ 控制的反噬", "③ Control backfires")}</button>
          <button class="demo-btn" data-t="rep">${T("④ 重复与声誉", "④ Repeated & reputation")}</button>
        </div>
        <div id="tg-panel"></div>
      </div>
      <p class="demo-tip">${T(
        "先用<strong>混合</strong>人口：把 s 拉到 10，期望返还约 7.5、A 净亏约 2.5——送出一切像一场抛硬币的投资，平均返还率 25% 低于回本线 33%。再切到 ③，把最低返还拉到 5：自利型被迫至少还 5，但互惠型把自愿返还从 15 缩到 6——总返还反而下降。控制不是免费的。最后看 ④：看得见声誉时，连自利型也会装作互惠者，直到最后两轮。",
        "Start with the <strong>mixed</strong> population: push s to 10 — expected return about 7.5, A's net about −2.5. Sending everything is a coin-flip investment: the average return fraction of 25% sits below the 33% break-even line. Then open ③ and raise the minimum return to 5: selfish types are forced to return at least 5, but reciprocal types shrink their voluntary return from 15 to 6 — total return falls. Control is not free. Finally ④: with reputation visible, even selfish types imitate reciprocators — until the last two rounds."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);

  // —— 顶部控件同步 ——
  function syncInputs() {
    $("tg-shS").value = Math.round(st.shS * 100); $("tg-shS-v").textContent = pct(st.shS);
    $("tg-rhoS").value = st.rhoS; $("tg-rhoS-v").textContent = pct(st.rhoS);
    $("tg-rhoR").value = st.rhoR; $("tg-rhoR-v").textContent = pct(st.rhoR);
    $("tg-s").value = st.s; $("tg-s-v").textContent = fmt(st.s);
    $("tg-k").value = st.k; $("tg-k-v").textContent = "×" + fmt(st.k);
    root.querySelectorAll("#tg-pop button").forEach((b) => b.classList.toggle("on", b.dataset.v === st.pop));
  }
  root.querySelectorAll("#tg-pop button").forEach((b) => b.addEventListener("click", () => {
    st.pop = b.dataset.v; Object.assign(st, presets[st.pop]); paint();
  }));
  const bind = (id, key, f) => $(id).addEventListener("input", (e) => { st[key] = f(+e.target.value); st.pop = null; paint(); });
  bind("tg-shS", "shS", (v) => v / 100);
  bind("tg-rhoS", "rhoS", (v) => v);
  bind("tg-rhoR", "rhoR", (v) => v);
  $("tg-s").addEventListener("input", (e) => { st.s = +e.target.value; paint(); });
  $("tg-k").addEventListener("input", (e) => { st.k = +e.target.value; paint(); });
  root.querySelectorAll("#tg-tabs button").forEach((b) => b.addEventListener("click", () => {
    st.tab = b.dataset.t;
    root.querySelectorAll("#tg-tabs button").forEach((x) => x.classList.toggle("active", x === b));
    paintPanel();
  }));

  // —— 统计行 ——
  function paintStats() {
    const ret = expReturn(st.s), net = ret - st.s;
    $("tg-st-ret").textContent = fmt(ret, 2);
    const netEl = $("tg-st-net"); netEl.textContent = (net >= 0 ? "+" : "") + fmt(net, 2);
    netEl.className = "v " + (net > 1e-9 ? "pos" : net < -1e-9 ? "neg" : "");
    $("tg-st-be").textContent = pct(breakEven()) + T("（当前 ρ̄ = ", " (current ρ̄ = ") + pct(rhoBar()) + ")";
    const c = retCtrl(st.s, st.m, st.shS) - retNoCtrl(st.s, st.shS);
    const cEl = $("tg-st-ctrl");
    if (st.s === 0) { cEl.textContent = "–"; cEl.className = "v"; }
    else { cEl.textContent = (c >= 0 ? "+" : "") + fmt(c, 2) + T("（下限 ", " (floor ") + fmt(st.m) + ")"; cEl.className = "v " + (c > 1e-9 ? "pos" : c < -1e-9 ? "neg" : ""); }
  }

  // —— ① 一次性 ——
  function panelOne() {
    const s = st.s, ret = expReturn(s), net = ret - s, be = breakEven(), rb = rhoBar();
    const pays = rb > be + 1e-9;
    const res = lineChart({
      fns: [{ f: (x) => payoff(x), cls: "line" }, { f: () => 10, cls: "line2" }],
      lo: 0, hi: 10, xlabel: T("A 送出的金额 s", "Amount sent, s"), markerX: s, markerLabel: T("当前 s", "current s"), forceZero: false, uid: "tgone",
    });
    const wS = st.shS, wR = 1 - st.shS;
    return `
      <div class="demo-grid">
        <div>
          ${chartBlock(res, [["var(--orange)", T("A 的期望收益 10 − s + k·s·ρ̄", "A's expected payoff 10 − s + k·s·ρ̄")], ["var(--blue)", T("不送（保留 10）", "Keep everything (10)")]])}
        </div>
        <div>
          <div class="demo-log">
            <div>${T("A 送出", "A sends")} <b>${fmt(s)}</b>${T("，B 收到", ", B receives")} <b>${fmt(st.k * s)}</b>${T("。", ".")}</div>
            <div>${T("自利型（", "Selfish (")}${pct(wS)}${T("）还", ") return")} <b>${fmt(st.k * s * st.rhoS, 2)}</b>${T("；互惠型（", "; reciprocal (")}${pct(wR)}${T("）还", ") return")} <b>${fmt(st.k * s * st.rhoR, 2)}</b>${T("。", ".")}</div>
            <div>${T("平均返还率 ρ̄ =", "Average return fraction ρ̄ =")} ${pct(wS)}×${pct(st.rhoS)} + ${pct(wR)}×${pct(st.rhoR)} = <b>${pct(rb)}</b>${T("；回本线 1/k =", "; break-even 1/k =")} <b>${pct(be)}</b>${T("。", ".")}</div>
            <div>${T("期望返还", "Expected return")} <b>${fmt(ret, 2)}</b>${T("，净变化", ", net")} <b>${(net >= 0 ? "+" : "") + fmt(net, 2)}</b>${T("；最好情况 +", "; best case +")}${fmt(st.k * s * st.rhoR - s, 2)}${T("，最坏情况 ", ", worst case ")}${fmt(st.k * s * st.rhoS - s, 2)}${T("。", ".")}</div>
            <div class="${pays ? "ok" : rb < be - 1e-9 ? "bad" : "warn"}">${pays
              ? T("ρ̄ > 1/k：信任划算——送得越多，期望收益越高（青线向上）。", "ρ̄ > 1/k: trust pays — the more A sends, the higher the expected payoff (teal line slopes up).")
              : rb < be - 1e-9
                ? T("ρ̄ < 1/k：信任在期望上亏钱——理性的 A 应该一分不送；能改的只有人口、乘数或规则。", "ρ̄ < 1/k: trust loses money in expectation — a rational A sends nothing; only the population, the multiplier or the rules can change that.")
                : T("ρ̄ = 1/k：恰好回本——送多送少期望相同，A 只是在赌方差。", "ρ̄ = 1/k: exactly break-even — every s gives the same expectation; A is only gambling on variance.")}</div>
          </div>
        </div>
      </div>`;
  }

  // —— ② 意图 ——
  function panelInt() {
    const s = st.s, recv = st.k * s;
    const rhoRand = st.rhoR * (1 - st.intDisc);
    const retChosen = recv * (st.shS * st.rhoS + (1 - st.shS) * st.rhoR);
    const retRandom = recv * (st.shS * st.rhoS + (1 - st.shS) * rhoRand);
    const bar = (lab, v, max, color) => `<div class="bar2"><div class="lab">${lab}</div><div class="track"><div class="fill" style="width:${max > 0 ? Math.min(100, v / max * 100) : 0}%;background:${color}"></div></div><div class="val">${fmt(v, 2)}</div></div>`;
    return `
      <label class="demo-label">${T("意图折扣：当 A 的送出是实验者随机分配（而非 A 自己选择）时，互惠型的返还率打多少折", "Intention discount: how much reciprocal types cut their return when A's transfer was assigned at random rather than chosen by A")}${T("：", ": ")}<b id="tg-int-v">${pct(st.intDisc)}</b></label>
      <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${st.intDisc}" id="tg-int" />
      <div class="cmp">
        <div class="cmp-cell hl"><h5>${T("A 自己选择送出 ", "A chose to send ")}${fmt(s)}</h5>
          ${bar(T("互惠型", "Reciprocal"), recv * st.rhoR, recv, "var(--orange)")}
          ${bar(T("自利型", "Selfish"), recv * st.rhoS, recv, "var(--muted)")}
          ${bar(T("人口平均", "Population"), retChosen, recv, "var(--green)")}
        </div>
        <div class="cmp-cell cold"><h5>${T("随机装置替 A 送出 ", "A random device sent ")}${fmt(s)}</h5>
          ${bar(T("互惠型", "Reciprocal"), recv * rhoRand, recv, "var(--blue)")}
          ${bar(T("自利型", "Selfish"), recv * st.rhoS, recv, "var(--muted)")}
          ${bar(T("人口平均", "Population"), retRandom, recv, "var(--green)")}
        </div>
      </div>
      <div class="demo-meta">${T(
        "同样收到 " + fmt(recv) + "，B 的返还从 " + fmt(retChosen, 2) + " 降到 " + fmt(retRandom, 2) + "：结果一模一样，意图不同，回报不同。这是布朗特（1995）与法尔克–费尔–费施巴赫（2008）的发现在信任博弈里的示意版：互惠回应的是“善意”，不是金额。自利型不受影响——他们本来就不回应善意。",
        "Same " + fmt(recv) + " received, but B's return drops from " + fmt(retChosen, 2) + " to " + fmt(retRandom, 2) + ": identical outcome, different intention, different reward. An illustrative version of Blount (1995) and Falk–Fehr–Fischbacher (2008) inside the trust game: reciprocity answers kindness, not amounts. Selfish types are unaffected — they never answered kindness in the first place."
      )}</div>`;
  }

  // —— ③ 控制的反噬 ——
  function panelCtrl() {
    const s = st.s, recv = st.k * s;
    const noC = retNoCtrl(s, st.shS), withC = retCtrl(s, st.m, st.shS);
    const diff = withC - noC;
    // 自利型占比从 0 到 100%：控制 vs 不控制的期望返还曲线，找交点
    let cross = null;
    for (let i = 0; i <= 100; i++) {
      const sh = i / 100;
      if (retCtrl(s, st.m, sh) >= retNoCtrl(s, sh) - 1e-9) { cross = sh; break; }
    }
    const res = lineChart({
      fns: [{ f: (x) => retNoCtrl(s, x / 100), cls: "line" }, { f: (x) => retCtrl(s, st.m, x / 100), cls: "line3" }],
      lo: 0, hi: 100, xlabel: T("自利型占比（%）", "Share of selfish types (%)"), markerX: st.shS * 100, markerLabel: T("当前人口", "current population"), forceZero: true, uid: "tgctrl",
    });
    const recR = Math.max(Math.min(st.m, recv), recv * st.rhoR * (1 - st.ctrlSens));
    return `
      <div class="demo-grid">
        <div>
          <label class="demo-label">${T("A 设置的最低返还 m（控制）", "Minimum return m imposed by A (control)")}${T("：", ": ")}<b id="tg-m-v">${fmt(st.m)}</b></label>
          <input class="demo-slider" type="range" min="0" max="${Math.max(1, Math.round(st.k * 10))}" step="1" value="${st.m}" id="tg-m" />
        </div>
        <div>
          <label class="demo-label">${T("互惠型对控制的敏感度（被控制时自愿返还缩水的比例）", "Reciprocal types' sensitivity to control (voluntary return shrinks by)")}${T("：", ": ")}<b id="tg-sens-v">${pct(st.ctrlSens)}</b></label>
          <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${st.ctrlSens}" id="tg-sens" />
        </div>
      </div>
      <div class="cmp">
        <div class="cmp-cell ${diff >= 0 ? "" : "hl"}"><h5>${T("不控制（信任）", "No control (trust)")}</h5>
          <div>${T("互惠型还", "Reciprocal return")} <b>${fmt(recv * st.rhoR, 2)}</b>${T("，自利型还", ", selfish return")} <b>${fmt(recv * st.rhoS, 2)}</b></div>
          <div>${T("期望返还", "Expected return")}${T("：", ": ")}<b>${fmt(noC, 2)}</b></div>
        </div>
        <div class="cmp-cell ${diff >= 0 ? "hl" : "cold"}"><h5>${T("控制（下限 ", "Control (floor ")}${fmt(st.m)})</h5>
          <div>${T("互惠型还", "Reciprocal return")} <b>${fmt(recR, 2)}</b>${T("，自利型还", ", selfish return")} <b>${fmt(Math.max(Math.min(st.m, recv), recv * st.rhoS), 2)}</b></div>
          <div>${T("期望返还", "Expected return")}${T("：", ": ")}<b>${fmt(withC, 2)}</b>
            <span class="pill ${diff > 1e-9 ? "ok" : diff < -1e-9 ? "bad" : ""}">${diff > 1e-9 ? T("控制有利 +", "control helps +") + fmt(diff, 2) : diff < -1e-9 ? T("控制反噬 ", "control backfires ") + fmt(diff, 2) : T("无差别", "no difference")}</span></div>
        </div>
      </div>
      ${chartBlock(res, [["var(--orange)", T("不控制的期望返还", "Expected return, no control")], ["var(--red)", T("控制（下限 " + fmt(st.m) + "）的期望返还", "Expected return with control (floor " + fmt(st.m) + ")")]])}
      <div class="demo-meta">${s === 0
        ? T("先把 s 拉到大于 0。", "Raise s above 0 first.")
        : cross === null
          ? T("在这个下限与敏感度下，无论人口怎么分布，控制都不如信任——下限太低，防不住自利型，却赶走了互惠。", "At this floor and sensitivity, control loses to trust for every population mix — the floor is too low to catch selfish types yet still drives reciprocity out.")
          : cross <= 0
            ? T("在这个下限下，控制对任何人口都不吃亏——下限已经高于互惠型的自愿返还，互惠被“执行”取代了。", "At this floor control never loses — the floor already exceeds what reciprocal types would give voluntarily; enforcement has replaced reciprocity.")
            : T("交点：自利型占比超过约 " + Math.round(cross * 100) + "% 时控制才开始划算；低于这个比例，控制赶走的互惠比它防住的背叛更多。法尔克与科斯费尔德（2006）的实验里，多数代理人正是互惠型——所以控制平均而言反噬。", "Crossover: control starts paying only once selfish types exceed roughly " + Math.round(cross * 100) + "% of the population; below that, control drives out more reciprocity than it prevents betrayal. In Falk and Kosfeld (2006) most agents were reciprocal — which is why control backfired on average.")}</div>`;
  }

  // —— ④ 重复与声誉 ——
  function simulate() {
    // 确定性伪随机
    let seed = 20250917;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
    const N = 40, R = st.rounds, k = st.k;
    const types = Array.from({ length: N }, (_, i) => (i / N < st.shS ? "S" : "R"));
    const rule = (rhoHat) => 10 * Math.min(1, Math.max(0, (rhoHat - 1 / k) * k + 0.5));
    // 世界 1：看不见历史——所有 A 依据上一轮人口平均返还率决定送多少
    const naive = [], rep = [];
    let rhoHatPop = 1 / k;
    for (let t = 1; t <= R; t++) {
      const s = rule(rhoHatPop);
      let sumFrac = 0;
      for (let i = 0; i < N; i++) { const rho = types[i] === "S" ? st.rhoS : st.rhoR; sumFrac += rho; }
      rhoHatPop = sumFrac / N;
      naive.push(s);
    }
    // 世界 2：看得见声誉——每个 B 有历史返还率，A 按它送；自利型在最后两轮之前模仿互惠型
    const score = Array(N).fill(1 / k), cnt = Array(N).fill(0);
    for (let t = 1; t <= R; t++) {
      let sumS = 0;
      const order = Array.from({ length: N }, (_, i) => i).sort(() => rnd() - 0.5);
      for (const i of order) {
        const s = rule(score[i]);
        sumS += s;
        const endgame = t > R - 2;
        const rho = types[i] === "S" ? (endgame ? st.rhoS : Math.max(st.rhoS, st.rhoR)) : st.rhoR;
        if (s > 0) { score[i] = (score[i] * cnt[i] + rho) / (cnt[i] + 1); cnt[i]++; }
      }
      rep.push(sumS / N);
    }
    return { naive, rep };
  }
  function panelRep() {
    const { naive, rep } = simulate();
    const R = st.rounds;
    const res = lineChart({
      fns: [{ f: (x) => naive[Math.min(R - 1, Math.max(0, Math.round(x) - 1))], cls: "line" }, { f: (x) => rep[Math.min(R - 1, Math.max(0, Math.round(x) - 1))], cls: "line2" }],
      lo: 1, hi: R, samples: R - 1, xlabel: T("轮次", "Round"), forceZero: true, uid: "tgrep",
    });
    const avg = (a) => a.reduce((x, y) => x + y, 0) / a.length;
    const aN = avg(naive), aR = avg(rep);
    const wealth = (a) => a.reduce((x, y) => x + (st.k - 1) * y, 0); // 每轮每对新增财富 (k−1)·s
    return `
      ${chartBlock(res, [["var(--orange)", T("看不见历史：A 只知道人口平均", "No history: A only knows the population average")], ["var(--blue)", T("看得见声誉：A 看到每个 B 的历史返还率", "Reputation visible: A sees each B's past return rate")]])}
      <div class="stat-row">
        <div class="stat"><div class="k">${T("平均送出（看不见历史）", "Avg sent (no history)")}</div><div class="v" id="tg-rep-a">${fmt(aN, 2)}</div></div>
        <div class="stat"><div class="k">${T("平均送出（看得见声誉）", "Avg sent (reputation)")}</div><div class="v acc">${fmt(aR, 2)}</div></div>
        <div class="stat"><div class="k">${T("每对新增财富（20 轮）", "Wealth created per pair (20 rounds)")}</div><div class="v ${aR >= aN ? "pos" : "neg"}">${fmt(wealth(rep), 1)} vs ${fmt(wealth(naive), 1)}</div></div>
      </div>
      <div class="demo-meta">${T(
        "看不见历史的世界里，A 只能按人口平均 ρ̄ 决定送多少：ρ̄ 高于 1/k 就稳定在某个水平，低于 1/k 就在第二轮塌到 0——一次背叛就毒化了整个市场。看得见声誉的世界里，A 按每个 B 的历史返还率送：互惠型很快拿到 10，自利型为了保住分数也模仿互惠（返还 " + pct(Math.max(st.rhoS, st.rhoR)) + "），直到最后两轮逆向归纳苏醒、分数不再值钱。这就是阶段 3.3 的声誉与阶段 17.1 的评分系统在做的事。",
        "Without history, A can only act on the population average ρ̄: above 1/k trust settles at some level, below 1/k it collapses to 0 by round two — one betrayal poisons the whole market. With reputation visible, A sends according to each B's past return rate: reciprocal types quickly receive 10, and selfish types imitate them (returning " + pct(Math.max(st.rhoS, st.rhoR)) + ") to protect their score — until the last two rounds, when backward induction wakes up and the score stops being worth anything. That is what Stage 3.3's reputation and Stage 17.1's rating systems do."
      )}</div>`;
  }

  function paintPanel() {
    const p = $("tg-panel");
    if (st.tab === "one") p.innerHTML = panelOne();
    else if (st.tab === "int") {
      p.innerHTML = panelInt();
      $("tg-int").addEventListener("input", (e) => { st.intDisc = +e.target.value; paintPanel(); });
    } else if (st.tab === "ctrl") {
      p.innerHTML = panelCtrl();
      $("tg-m").addEventListener("input", (e) => { st.m = +e.target.value; paintStats(); paintPanel(); });
      $("tg-sens").addEventListener("input", (e) => { st.ctrlSens = +e.target.value; paintStats(); paintPanel(); });
    } else p.innerHTML = panelRep();
  }

  function paint() {
    syncInputs();
    paintStats();
    paintPanel();
  }
  paint();
}
