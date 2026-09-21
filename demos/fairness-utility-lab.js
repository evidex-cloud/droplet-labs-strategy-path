// 交互演示：费尔–施密特公平实验室。
// 标签 1「响应者」：拨 α、β 与蛋糕，画响应者效用 U(x) 随报价变化，标出拒绝门槛 100α/(1+2α)，判断某个报价接受还是拒绝。
// 标签 2「提议者面对人群」：α 在人群中的分布可编辑，算每个报价的期望收益、最优报价，与“理性报价 1”对比；
//   切换“响应者竞争”（1 个提议者、3 个响应者，任何一人接受即成交）看报价如何塌向零。
// 标签 3「公共品 + 惩罚」：4 人、10 轮，条件合作者与搭便车者混合，有/无代价惩罚（花 1 扣 3）两条平均贡献曲线。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "fs-";

  // ---------- 状态 ----------
  let tab = "resp";
  // Tab 1
  let alpha = 1, beta = 0.25, pie = 100, offer = 20;
  // Tab 2：人群 = 四种 α 类型的份额（%）
  const alphas = [0, 0.5, 1, 4];
  const mixes = {
    fs:      { name: T("费尔–施密特校准", "Fehr–Schmidt calibration"), w: [30, 30, 30, 10] },
    selfish: { name: T("大多自私", "Mostly selfish"), w: [70, 20, 10, 0] },
    fair:    { name: T("大多公平", "Mostly fair"), w: [5, 15, 50, 30] },
    uniform: { name: T("均匀", "Uniform"), w: [25, 25, 25, 25] },
  };
  let mix = "fs";
  let weights = [...mixes.fs.w];
  let comp = "bi"; // bi | comp | eq
  // Tab 3
  let freeRiders = 2, initC = 12, punishRatio = 3;

  const fmt = (x, d = 1) => (Number.isFinite(x) ? (Number.isInteger(x) ? String(x) : x.toFixed(d)) : "–");
  const thresholdOf = (a) => (100 * a) / (1 + 2 * a);

  // ---------- 骨架 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("⚖️ 费尔–施密特公平实验室：把“公平”写进效用，然后算", "⚖️ The Fehr–Schmidt fairness lab: write fairness into utility, then compute")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="${P}tabs">
          <button data-t="resp" class="on">${T("① 响应者", "① Responder")}</button>
          <button data-t="prop">${T("② 提议者面对人群", "② Proposer vs. population")}</button>
          <button data-t="pg">${T("③ 公共品与惩罚", "③ Public goods & punishment")}</button>
        </div>
      </div>
      <div id="${P}body"></div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("拒绝门槛 100α/(1+2α)", "Threshold 100α/(1+2α)")}</div><div class="v acc" id="${P}s-thr">–</div></div>
        <div class="stat"><div class="k">${T("最优报价", "Optimal offer")}</div><div class="v acc" id="${P}s-opt">–</div></div>
        <div class="stat"><div class="k">${T("最优期望收益", "Expected payoff at optimum")}</div><div class="v" id="${P}s-ev">–</div></div>
        <div class="stat"><div class="k">${T("第 10 轮贡献：无惩罚 / 有惩罚", "Round-10 contribution: no / with punishment")}</div><div class="v" id="${P}s-pg">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "先在 ① 把 α 拨到 0：任何报价都被接受——这就是理性人。拨到 1，门槛跳到 33.3。再到 ②：α = 0 的人群里报 1 是最优的；换成“大多公平”，报 1 的期望收益掉到几乎为零，最优报价跑到 45 附近——<strong>给 40% 不是善良，是算术</strong>。然后打开“响应者竞争”，看同一群在乎公平的人如何让报价塌向零：拒绝伤不到任何人，公平就输给了市场。最后到 ③ 看没有惩罚时合作逐轮衰减、加上“花 1 扣 3”后贡献回升。",
        "In ① set α to 0: every offer is accepted — that is homo economicus. Set α to 1 and the threshold jumps to 33.3. In ②, with an all-α = 0 population an offer of 1 is optimal; switch to “mostly fair” and the expected take from offering 1 collapses to almost nothing while the optimum moves to about 45 — <strong>offering 40% is not kindness, it is arithmetic</strong>. Then switch on responder competition and watch the same fairness-minded people let offers fall toward zero: a rejection hurts nobody, so fairness loses to the market. Finally, in ③, watch cooperation decay round by round without punishment and recover once “pay 1 to take 3” is allowed."
      )}</p>
    </div>`;

  const body = root.querySelector(`#${P}body`);
  root.querySelectorAll(`#${P}tabs button`).forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.t;
    root.querySelectorAll(`#${P}tabs button`).forEach((x) => x.classList.toggle("on", x === b));
    paint();
  }));

  // ---------- Tab 1：响应者 ----------
  function paintResp() {
    body.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("α（比对方少时的难受程度，吃亏厌恶）=", "α (aversion to being behind) =")} <b id="${P}a-v">${alpha.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0" max="4" step="0.05" value="${alpha}" id="${P}a" />
          <label class="demo-label">${T("β（比对方多时的内疚，须 ≤ α 且 < 1）=", "β (guilt when ahead; must be ≤ α and < 1) =")} <b id="${P}b-v">${beta.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0" max="0.95" step="0.05" value="${beta}" id="${P}b" />
          <label class="demo-label">${T("蛋糕 =", "Pie =")} <b id="${P}pie-v">${pie}</b></label>
          <input class="demo-slider" type="range" min="10" max="1000" step="10" value="${pie}" id="${P}pie" />
          <label class="demo-label">${T("提议者给你的报价 x =", "The proposer offers you x =")} <b id="${P}o-v">${offer}</b></label>
          <input class="demo-slider" type="range" min="0" max="${pie}" step="1" value="${offer}" id="${P}o" />
          <div class="demo-log" id="${P}r-log"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("响应者的效用 U(x) = x − α·max(pie − 2x, 0) − β·max(2x − pie, 0)；红线 = 拒绝得到的 0", "Responder utility U(x) = x − α·max(pie − 2x, 0) − β·max(2x − pie, 0); red line = the 0 from rejecting")}</label>
          <div id="${P}r-chart"></div>
        </div>
      </div>`;
    const bind = (id, fn) => body.querySelector(`#${P}${id}`).addEventListener("input", (e) => { fn(+e.target.value); paintResp(); });
    bind("a", (v) => { alpha = v; if (beta > alpha) beta = Math.min(alpha, 0.95); });
    bind("b", (v) => { beta = Math.min(v, alpha, 0.95); });
    bind("pie", (v) => { pie = v; if (offer > pie) offer = pie; });
    bind("o", (v) => { offer = v; });
    body.querySelector(`#${P}b`).value = beta;

    const U = (x) => x - alpha * Math.max(pie - 2 * x, 0) - beta * Math.max(2 * x - pie, 0);
    const thr = (pie * alpha) / (1 + 2 * alpha);
    const res = lineChart({
      fns: [{ f: U, cls: "line" }, { f: () => 0, cls: "line3" }],
      lo: 0, hi: pie, xlabel: T("报价 x", "offer x"), forceZero: true, uid: P + "r",
      markerX: thr, markerLabel: T("门槛 ", "threshold ") + fmt(thr),
    });
    body.querySelector(`#${P}r-chart`).innerHTML = chartBlock(res, [["var(--orange)", T("U(x)", "U(x)")], ["var(--red)", T("拒绝 = 0", "reject = 0")]]);

    const u = U(offer), accept = u >= 0;
    const log = body.querySelector(`#${P}r-log`);
    log.innerHTML = `
      <div>${T("接受得到", "Accepting yields")} U = ${offer} − ${alpha.toFixed(2)} × ${Math.max(pie - 2 * offer, 0)} − ${beta.toFixed(2)} × ${Math.max(2 * offer - pie, 0)} = <b>${fmt(u)}</b>${T("；拒绝得到 0。", "; rejecting yields 0.")}</div>
      <div class="${accept ? "ok" : "bad"}"><b>${accept ? T("接受", "ACCEPT") : T("拒绝", "REJECT")}</b>${T("：", ": ")}${accept
        ? T("拿到的钱压过了差距带来的难受。", "the money outweighs the pain of the gap.")
        : T("差距 " + (pie - 2 * offer) + " 乘以 α 的痛，超过了 " + offer + " 的价值——宁可两人都拿零。", "the gap of " + (pie - 2 * offer) + " times α hurts more than " + offer + " is worth — better that both get nothing.")}</div>
      <div class="warn">${T("门槛 = pie·α/(1+2α) = ", "Threshold = pie·α/(1+2α) = ")}<b>${fmt(thr)}</b>${T("（占蛋糕 " + (100 * thr / pie).toFixed(1) + "%）。α → ∞ 时门槛趋向 50%：没有人拒绝对半分。", " (" + (100 * thr / pie).toFixed(1) + "% of the pie). As α → ∞ the threshold approaches 50%: nobody rejects an even split.")}</div>`;
    setStat("s-thr", fmt(thr) + T(" / " + pie, " / " + pie), "acc");
  }

  // ---------- Tab 2：提议者面对人群 ----------
  function acceptProb(x) {
    const tot = weights.reduce((a, b) => a + b, 0) || 1;
    let p = 0;
    alphas.forEach((a, i) => { if (x > 0 && x >= thresholdOf(a) - 1e-9) p += weights[i] / tot; }); // 报 0 没人接受（1 好过 0）
    if (comp === "bi") return p;
    if (comp === "comp") return x > 0 ? 1 - Math.pow(1 - p, 3) : 0; // 3 个独立抽取的响应者，任一接受即成交
    return x > 0 ? 1 : 0; // 费尔–施密特均衡：拒绝减少不了不平等，任何正报价都被接受
  }
  const expected = (x) => (100 - x) * acceptProb(x);

  function paintProp() {
    body.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("人群里 α 的分布（各类型的份额 %，可直接改）", "Distribution of α in the population (share of each type in %, editable)")}</label>
          <div class="demo-btns" id="${P}mix">
            ${Object.entries(mixes).map(([k, m]) => `<button class="demo-btn ${k === mix ? "active" : ""}" data-m="${k}">${m.name}</button>`).join("")}
          </div>
          <table class="pm">
            <tr><th>α</th>${alphas.map((a) => `<th>${a}</th>`).join("")}</tr>
            <tr><th>${T("门槛", "threshold")}</th>${alphas.map((a) => `<td>${fmt(thresholdOf(a))}</td>`).join("")}</tr>
            <tr><th>${T("份额 %", "share %")}</th>${alphas.map((a, i) => `<td><input class="pm-in" data-i="${i}" value="${weights[i]}" aria-label="share" /></td>`).join("")}</tr>
          </table>
          <label class="demo-label" style="margin-top:12px">${T("市场结构", "Market structure")}</label>
          <div class="demo-seg" id="${P}comp">
            <button data-c="bi" class="${comp === "bi" ? "on" : ""}">${T("双边：1 对 1", "Bilateral: 1 vs 1")}</button>
            <button data-c="comp" class="${comp === "comp" ? "on" : ""}">${T("响应者竞争：3 人独立决定", "Responder competition: 3, independent")}</button>
            <button data-c="eq" class="${comp === "eq" ? "on" : ""}">${T("响应者竞争：均衡推理", "Responder competition: equilibrium")}</button>
          </div>
          <div class="demo-log" id="${P}p-log"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("提议者的期望收益 (100 − x) × P(接受 | x)，报价 x 从 0 到 100", "Proposer's expected payoff (100 − x) × P(accept | x), offers 0–100")}</label>
          <div id="${P}p-chart"></div>
        </div>
      </div>`;
    body.querySelectorAll(`#${P}mix button`).forEach((b) => b.addEventListener("click", () => { mix = b.dataset.m; weights = [...mixes[mix].w]; paintProp(); }));
    body.querySelectorAll(`.pm-in`).forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value);
      if (!isFinite(v) || v < 0) { inp.value = weights[+inp.dataset.i]; return; }
      weights[+inp.dataset.i] = v; mix = null; paintProp();
    }));
    body.querySelectorAll(`#${P}comp button`).forEach((b) => b.addEventListener("click", () => { comp = b.dataset.c; paintProp(); }));

    // 最优报价（整数 0–100）
    let best = 0, bestEv = -1;
    for (let x = 0; x <= 100; x++) { const ev = expected(x); if (ev > bestEv + 1e-9) { bestEv = ev; best = x; } }
    const ev1 = expected(1), ev50 = expected(50);
    const res = lineChart({
      fns: [{ f: expected, cls: "line" }, { f: (x) => 100 - x, cls: "line2" }],
      lo: 0, hi: 100, xlabel: T("报价 x", "offer x"), forceZero: true, uid: P + "p",
      markerX: best, markerLabel: T("最优 ", "optimum ") + best,
    });
    body.querySelector(`#${P}p-chart`).innerHTML = chartBlock(res, [["var(--orange)", T("期望收益", "expected payoff")], ["var(--blue)", T("若人人接受：100 − x", "if everyone accepted: 100 − x")]]);

    const log = body.querySelector(`#${P}p-log`);
    const lines = [];
    lines.push(`<div>${T("报 1：接受率 ", "Offer 1: acceptance ")}${(100 * acceptProb(1)).toFixed(0)}%${T("，期望 ", ", expected ")}<b>${fmt(ev1)}</b>${T("；报 50：期望 ", "; offer 50: expected ")}<b>${fmt(ev50)}</b>${T("。", ".")}</div>`);
    lines.push(`<div class="ok">${T("最优报价 ", "Optimal offer ")}<b>${best}</b>${T("（接受率 ", " (acceptance ")}${(100 * acceptProb(best)).toFixed(0)}%${T("），期望收益 ", "), expected payoff ")}<b>${fmt(bestEv)}</b>${T("，比报 1 多 ", ", beating the offer of 1 by ")}<b>${fmt(bestEv - ev1)}</b>${T("。", ".")}</div>`);
    if (comp === "bi") lines.push(`<div class="warn">${T("双边博弈：拒绝把差距 (100 − 2x) 变成 0，真的减少了不平等，所以在乎公平的人会拒绝低报价。", "Bilateral: rejecting closes the gap (100 − 2x) to 0 and really reduces inequality, so fairness-minded responders reject low offers.")}</div>`);
    else if (comp === "comp") lines.push(`<div class="warn">${T("3 个响应者各自按自己的门槛决定，任何一人接受即成交：只要人群里有一点自私者，低报价几乎总能找到买家。", "Three responders each apply their own threshold; any acceptance closes the deal. With even a few selfish types in the population, a low offer almost always finds a taker.")}</div>`);
    else lines.push(`<div class="bad">${T("费尔–施密特命题：在响应者竞争下，我拒绝、别人接受，提议者照样拿 100 − x，不平等一点没减少，我却从 x 变成 0。拒绝失去了牙齿——任何正报价都被接受，报价塌向 1。", "Fehr–Schmidt proposition: under responder competition, if I reject and someone else accepts, the proposer still gets 100 − x, inequality is untouched, and I go from x to 0. Rejection loses its teeth — any positive offer is accepted and offers collapse to 1.")}</div>`);
    log.innerHTML = lines.join("");
    setStat("s-opt", String(best), "acc");
    setStat("s-ev", fmt(bestEv), bestEv > ev1 + 1e-9 ? "pos" : "");
  }

  // ---------- Tab 3：公共品与惩罚 ----------
  function simulatePG(withPunish) {
    const n = 4, E = 20, mpcr = 0.4, rounds = 10;
    // 类型：0 = 搭便车者，1 = 条件合作者
    const type = Array.from({ length: n }, (_, i) => (i < freeRiders ? 0 : 1));
    let c = type.map((t) => (t ? initC : 0));
    const avg = [], pay = [];
    for (let r = 0; r < rounds; r++) {
      const total = c.reduce((a, b) => a + b, 0);
      const share = (mpcr * total);
      let profit = c.map((ci) => E - ci + share);
      let received = new Array(n).fill(0);
      if (withPunish) {
        const mean = total / n;
        for (let i = 0; i < n; i++) {
          if (!type[i]) continue; // 只有条件合作者会掏钱惩罚
          for (let j = 0; j < n; j++) {
            if (j === i || c[j] >= mean - 0.5) continue;
            const pts = Math.min(8, Math.ceil((mean - c[j]) / 2)); // 每差 2 个单位罚 1 点
            profit[i] -= pts; profit[j] -= punishRatio * pts; received[j] += pts;
          }
        }
      }
      avg.push(total / n); pay.push(profit.reduce((a, b) => a + b, 0) / n);
      // 下一轮
      const next = c.slice();
      for (let i = 0; i < n; i++) {
        const others = (total - c[i]) / (n - 1);
        if (withPunish) {
          if (received[i] > 0) next[i] = Math.min(E, c[i] + 0.6 * received[i] * punishRatio); // 被罚：按受罚力度提高贡献
          else if (type[i]) next[i] = Math.min(E, Math.max(0.85 * others, c[i]) + 2);          // 合作者：预期落后者会被罚，逐轮上调
          else next[i] = Math.max(0, c[i] - 2);                                                 // 没被罚的搭便车者：试探着少给
        } else {
          next[i] = type[i] ? Math.max(0, Math.min(E, 0.85 * others)) : 0; // 条件合作者跟随他人平均值的约 85%；搭便车者给 0
        }
      }
      c = next;
    }
    return { avg, pay };
  }

  function paintPG() {
    body.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("4 人一组，每人 20 个代币，公共池乘 1.6 平分（每投 1，自己回 0.4）。搭便车者人数 =", "Groups of 4, 20 tokens each; the pot is multiplied by 1.6 and shared (each token returns 0.4 to you). Free riders =")} <b id="${P}fr-v">${freeRiders}</b></label>
          <input class="demo-slider" type="range" min="0" max="3" step="1" value="${freeRiders}" id="${P}fr" />
          <label class="demo-label">${T("条件合作者第 1 轮的贡献 =", "Conditional cooperators' round-1 contribution =")} <b id="${P}ic-v">${initC}</b></label>
          <input class="demo-slider" type="range" min="0" max="20" step="1" value="${initC}" id="${P}ic" />
          <label class="demo-label">${T("惩罚效力：花 1 个代币，让对方扣", "Punishment technology: pay 1 token to take")} <b id="${P}pr-v">${punishRatio}</b></label>
          <div class="demo-seg" id="${P}pr">
            ${[1, 2, 3, 4].map((k) => `<button data-k="${k}" class="${k === punishRatio ? "on" : ""}">1${T("：", ":")}${k}</button>`).join("")}
          </div>
          <div class="demo-log" id="${P}g-log"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("10 轮里的平均贡献（0–20）", "Average contribution over 10 rounds (0–20)")}</label>
          <div id="${P}g-chart"></div>
        </div>
      </div>`;
    body.querySelector(`#${P}fr`).addEventListener("input", (e) => { freeRiders = +e.target.value; paintPG(); });
    body.querySelector(`#${P}ic`).addEventListener("input", (e) => { initC = +e.target.value; paintPG(); });
    body.querySelectorAll(`#${P}pr button`).forEach((b) => b.addEventListener("click", () => { punishRatio = +b.dataset.k; paintPG(); }));

    const no = simulatePG(false), yes = simulatePG(true);
    const step = (arr) => (r) => { const i = Math.min(9, Math.max(0, Math.round(r) - 1)); return arr[i]; };
    const res = lineChart({
      fns: [{ f: step(no.avg), cls: "line3" }, { f: step(yes.avg), cls: "line4" }],
      lo: 1, hi: 10, samples: 9, xlabel: T("轮次", "round"), forceZero: true, uid: P + "g",
    });
    body.querySelector(`#${P}g-chart`).innerHTML = chartBlock(res, [["var(--red)", T("无惩罚", "no punishment")], ["var(--green)", T("有惩罚（花 1 扣 " + punishRatio + "）", "with punishment (pay 1, take " + punishRatio + ")")]]);
    const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
    const log = body.querySelector(`#${P}g-log`);
    log.innerHTML = `
      <div class="bad">${T("无惩罚：第 1 轮 ", "No punishment: round 1 ")}${fmt(no.avg[0])}${T(" → 第 10 轮 ", " → round 10 ")}<b>${fmt(no.avg[9])}</b>${T("。条件合作者看到搭便车者后不愿再当傻瓜，合作逐轮衰减。", ". Conditional cooperators refuse to keep being suckers, and cooperation decays round by round.")}</div>
      <div class="ok">${T("有惩罚：第 1 轮 ", "With punishment: round 1 ")}${fmt(yes.avg[0])}${T(" → 第 10 轮 ", " → round 10 ")}<b>${fmt(yes.avg[9])}</b>${T("。合作者掏钱惩罚搭便车者（对自己毫无好处），搭便车者被罚后提高贡献。", ". Cooperators pay to punish free riders (gaining nothing themselves); punished free riders raise their contributions.")}</div>
      <div class="warn">${T("10 轮平均收益：无惩罚 ", "Mean payoff over 10 rounds: no punishment ")}<b>${fmt(mean(no.pay))}</b>${T("，有惩罚 ", ", with punishment ")}<b>${fmt(mean(yes.pay))}</b>${T("。惩罚在前几轮是净损失（花钱又扣钱），", ". Punishment is a net loss in early rounds (tokens spent and tokens destroyed), ")}${mean(yes.pay) > mean(no.pay) ? T("但十轮合计已经赢回来——这就是费尔–盖希特的“利他惩罚”。", "but over ten rounds it pays for itself — this is Fehr–Gächter's altruistic punishment.") : T("而且十轮合计还没赢回来——惩罚效力太弱或搭便车者太多时，惩罚只是烧钱。", "and over ten rounds it has not yet paid off — when punishment is weak or free riders are many, punishing just burns tokens.")}</div>`;
    setStat("s-pg", fmt(no.avg[9]) + " / " + fmt(yes.avg[9]), yes.avg[9] > no.avg[9] ? "pos" : "");
  }

  function setStat(id, v, cls) {
    const el = root.querySelector(`#${P}${id}`);
    el.textContent = v;
    el.className = "v" + (cls ? " " + cls : "");
  }

  function paint() {
    if (tab === "resp") paintResp();
    else if (tab === "prop") paintProp();
    else paintPG();
  }

  // 先把三块统计都算一遍，再画当前标签
  paintPG(); paintProp(); paintResp();
  paint();
}
