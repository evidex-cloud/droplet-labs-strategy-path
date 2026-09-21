// 交互演示：假设账本（Assumption ledger）——你和一个对手在打差异化价格战（Qi = 100 − 2Pi + Pj，成本 10）。
// 四个开关分别切换“对手被动 / 会最优反应”“一次性 / 重复（δ）”“对手成本已知 / 不确定”“理性 / 黏性”，
// 每一种组合都真算出预测价格、你的利润和一句结论，并把“哪条假设改变了答案、改了多少”记进账本。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 模型核心 ----------
  const CM = 10;                                 // 你的单位成本
  const PM = 55;                                 // 联合垄断价（成本 10 时，两人当一家公司会定的价）
  const q = (pi, pj) => 100 - 2 * pi + pj;       // 你的销量
  const prof = (pi, pj, c) => (pi - c) * q(pi, pj);
  const br = (pj, c) => (100 + 2 * c + pj) / 4;  // 成本为 c 的玩家对价格 pj 的最优反应

  const state = { rival: "br", game: "once", cost: "known", mind: "rational", anchor: 50, delta: 0.8 };
  const TYPES = (s) => (s.cost === "unc" ? [5, 15] : [10]);

  // 完全信息纳什均衡（我成本 10，对手成本 c）
  function nash(c) { let pi = 40, pj = 40; for (let k = 0; k < 200; k++) { pi = br(pj, CM); pj = br(pi, c); } return { pi, pj }; }

  // 一次性预测：迭代到“我对对手期望价格最优反应、对手按自己的规则回应”的静止点
  function oneShot(s) {
    const types = TYPES(s), lam = s.mind === "sticky" ? 0.5 : 1;
    let pi = 40, pjs = types.map(() => s.anchor);
    for (let k = 0; k < 300; k++) {
      const epj = pjs.reduce((a, b) => a + b, 0) / pjs.length;
      pi = br(epj, CM);
      pjs = types.map((c) => (s.rival === "passive" ? s.anchor : s.anchor + lam * (br(pi, c) - s.anchor)));
    }
    const profs = pjs.map((pj) => prof(pi, pj, CM));
    return { pi, pjs, profs, profit: profs.reduce((a, b) => a + b, 0) / profs.length };
  }

  // 重复博弈：默契维持 55；谁偷偷降价，对手就以速度 lam 退回纳什价（理性 = 立刻，黏性 = 每期一半），我每期最优反应
  function devValueMe(delta, c, lam) {
    const n = nash(c);
    let pj = PM, pi = br(PM, CM), V = prof(pi, pj, CM), d = 1;
    for (let t = 1; t < 300; t++) { d *= delta; pj += lam * (n.pj - pj); pi = br(pj, CM); V += d * prof(pi, pj, CM); }
    return V;
  }
  const collValueMe = (delta) => prof(PM, PM, CM) / (1 - delta);
  function devValueRival(delta, c) { const n = nash(c); return prof(br(PM, c), PM, c) + (delta / (1 - delta)) * prof(n.pj, n.pi, c); }
  const collValueRival = (delta, c) => prof(PM, PM, c) / (1 - delta);
  function dstar(dev, coll) { let lo = 0, hi = 0.999; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; if (coll(m) >= dev(m)) hi = m; else lo = m; } return hi; }

  // 完整预测：返回 { pi, pjs, profit, profs, kind, extra }
  function predict(s) {
    if (s.rival === "passive" || s.game === "once") return Object.assign(oneShot(s), { kind: s.rival === "passive" ? "passive" : "once" });
    const lam = s.mind === "sticky" ? 0.5 : 1;
    const types = TYPES(s);
    const per = types.map((c) => {
      const dMe = dstar((d) => devValueMe(d, c, lam), (d) => collValueMe(d));
      const dR = dstar((d) => devValueRival(d, c), (d) => collValueRival(d, c));
      const need = Math.max(dMe, dR);
      const holds = s.delta >= need;
      let pi, pj, profit;
      if (holds) { pi = PM; pj = PM; profit = prof(PM, PM, CM); }
      else if (lam === 1) { const n = nash(c); pi = n.pi; pj = n.pj; profit = prof(pi, pj, CM); }
      else { const o = oneShot(s); pi = o.pi; pj = o.pjs[types.indexOf(c)]; profit = prof(pi, pj, CM); }
      return { c, dMe, dR, need, holds, pi, pj, profit };
    });
    const profit = per.reduce((a, r) => a + r.profit, 0) / per.length;
    const pi = per.reduce((a, r) => a + r.pi, 0) / per.length;
    return { pi, pis: per.map((r) => r.pi), pjs: per.map((r) => r.pj), profs: per.map((r) => r.profit), profit, kind: "repeated", per };
  }

  // ---------- 文案 ----------
  const L = {
    rival: { passive: T("被动：维持现价", "Passive: holds its price"), br: T("会最优反应", "Best-responds") },
    game: { once: T("一次性", "One-shot"), rep: T("重复（δ）", "Repeated (δ)") },
    cost: { known: T("已知 = 10", "Known = 10"), unc: T("不确定：5 或 15", "Uncertain: 5 or 15") },
    mind: { rational: T("完全理性", "Fully rational"), sticky: T("黏性：每期只调一半", "Sticky: adjusts halfway") },
  };
  const NAME = { rival: T("对手", "Rival"), game: T("博弈", "Game"), cost: T("对手成本", "Rival's cost"), mind: T("玩家", "Players") };
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  const f2 = (x) => x.toFixed(2);
  const sign = (x) => (Math.abs(x) < 0.05 ? "±" : x > 0 ? "+" : "−") + f1(Math.abs(x));

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("📒 假设账本：同一个定价博弈，四条假设，答案怎么变", "📒 The assumption ledger: one pricing game, four assumptions, and how the answer moves")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("模型：你和一个对手卖略有差异的产品，你的销量 Q = 100 − 2 × 你的价格 + 对手价格，单位成本 10。每个开关都是一条“写在账本上的假设”。", "The model: you and a rival sell slightly different products; your sales Q = 100 − 2 × your price + rival's price; unit cost 10. Every switch is an assumption written on the ledger.")}</label>
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("① 对手怎么反应？", "① How does the rival react?")}</label>
            <div class="demo-seg" data-k="rival"><button data-v="passive">${L.rival.passive}</button><button data-v="br" class="on">${L.rival.br}</button></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("② 只玩一次，还是每个季度都再玩？", "② Played once, or every quarter again?")}</label>
            <div class="demo-seg" data-k="game"><button data-v="once" class="on">${L.game.once}</button><button data-v="rep">${L.game.rep}</button></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("③ 你知道对手的成本吗？", "③ Do you know the rival's cost?")}</label>
            <div class="demo-seg" data-k="cost"><button data-v="known" class="on">${L.cost.known}</button><button data-v="unc">${L.cost.unc}</button></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("④ 对手是精算师，还是反应慢半拍？", "④ Is the rival a calculator, or slow to move?")}</label>
            <div class="demo-seg" data-k="mind"><button data-v="rational" class="on">${L.mind.rational}</button><button data-v="sticky">${L.mind.sticky}</button></div>
          </div>
        </div>
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("对手现在的挂牌价（被动 / 黏性对手的起点）=", "Rival's current list price (starting point for a passive / sticky rival) =")} <b id="ast-anchor-v">50</b></label>
            <input class="demo-slider" type="range" min="30" max="70" step="1" value="50" id="ast-anchor" />
          </div>
          <div class="demo-block" id="ast-delta-box">
            <label class="demo-label">${T("贴现因子 δ（下个季度的 1 块钱今天值多少）=", "Discount factor δ (what next quarter's dollar is worth today) =")} <b id="ast-delta-v">0.80</b></label>
            <input class="demo-slider" type="range" min="0.30" max="0.99" step="0.01" value="0.8" id="ast-delta" />
          </div>
        </div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("预测：你的价格", "Predicted: your price")}</div><div class="v acc" id="ast-pi">–</div></div>
        <div class="stat"><div class="k">${T("预测：对手价格", "Predicted: rival's price")}</div><div class="v" id="ast-pj">–</div></div>
        <div class="stat"><div class="k">${T("你的利润（期望）", "Your profit (expected)")}</div><div class="v" id="ast-profit">–</div></div>
        <div class="stat"><div class="k">${T("最敏感的假设", "Most sensitive assumption")}</div><div class="v" id="ast-top">–</div></div>
      </div>
      <div class="demo-out" id="ast-verdict"></div>
      <div class="demo-block">
        <label class="demo-label">${T("敏感度：从当前配置出发，单独翻转某一条假设，利润会动多少", "Sensitivity: from the current configuration, flip one assumption alone — how far does profit move?")}</label>
        <div id="ast-sens"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("账本：哪条假设改变了答案，改了多少（最新在上）", "Ledger: which assumption changed the answer, and by how much (newest first)")}</label>
        <div class="demo-log" id="ast-log"></div>
      </div>
      <p class="demo-tip">${T(
        "重点不是数字，而是<strong>答案取决于一张你能写出来的假设清单</strong>。先把对手从“被动”切成“会最优反应”：利润从 2112.5 掉到 1800——最赚钱的预测往往只是最偷懒的假设。再打开“重复”并把 δ 拖过 0.53：价格跳到 55，因为未来的报复撑住了默契。然后把对手成本改成“不确定”：一次性时期望利润纹丝不动（线性模型的巧合），重复时却需要 δ ≥ 0.70 才撑得住——同一条假设，在一个设定下无关紧要，在另一个设定下决定成败。最后看敏感度条：排第一的那条，就是你下周该去验证的那条。",
        "The point is not the numbers but that <strong>the answer depends on a list of assumptions you can write down</strong>. First flip the rival from “passive” to “best-responds”: profit drops from 2112.5 to 1800 — the most profitable forecast is usually just the laziest assumption. Then switch on “repeated” and drag δ past 0.53: the price jumps to 55, because future retaliation now sustains the tacit deal. Next make the rival's cost “uncertain”: in the one-shot game expected profit does not move at all (an accident of a linear model), but in the repeated game the deal now needs δ ≥ 0.70 — the same assumption is irrelevant in one setting and decisive in another. Finally read the sensitivity bars: the one on top is the one you should go verify next week."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);
  const log = [];
  let last = null;

  function rivalPriceText(r, s) {
    if (s.cost === "unc" && r.pjs.length === 2 && Math.abs(r.pjs[0] - r.pjs[1]) > 0.05) return f1(r.pjs[0]) + " / " + f1(r.pjs[1]) + T("（低成本 / 高成本）", " (low-cost / high-cost)");
    return f1(r.pjs[0]);
  }

  function verdictText(r, s) {
    if (r.kind === "passive") {
      const rep = s.game === "rep" ? T("“重复”“理性/黏性”两个开关在这里不起作用：不会反应的对手也不会惩罚。", " The “repeated” and “rational/sticky” switches do nothing here: a rival who never reacts can never punish either.") : "";
      return T("你对对手的挂牌价 " + s.anchor + " 做最优反应，定价 " + f1(r.pi) + "，利润 " + f1(r.profit) + "。这是最舒服的预测，也是最危险的：它假设对手永远不看你的价格。", "You best-respond to the rival's list price of " + s.anchor + ": price " + f1(r.pi) + ", profit " + f1(r.profit) + ". The most comfortable forecast and the most dangerous one: it assumes the rival never looks at your price.") + rep;
    }
    if (r.kind === "once") {
      if (s.mind === "sticky") return T("对手只朝最优反应挪一半：静止点是你 " + f1(r.pi) + "、对手 " + f1(r.pjs[0]) + (s.cost === "unc" ? "/" + f1(r.pjs[1]) : "") + "。比“被动”少赚，比“完全理性”多赚——黏性是被动与理性之间的一条滑轨。", "The rival moves only halfway toward its best response: the resting point is you " + f1(r.pi) + ", rival " + f1(r.pjs[0]) + (s.cost === "unc" ? "/" + f1(r.pjs[1]) : "") + ". Less than against a passive rival, more than against a fully rational one — stickiness is a dial between the two.");
      if (s.cost === "unc") return T("贝叶斯纳什均衡：你定 40，对手按自己的成本定 37.5 或 42.5。期望利润仍是 1800，但落在 1725 到 1875 之间——这条假设没有移动预测的均值，只加宽了它的分布。", "Bayesian Nash equilibrium: you price at 40; the rival prices at 37.5 or 42.5 depending on its cost. Expected profit is still 1800, but it lands between 1725 and 1875 — this assumption did not move the mean of the prediction, only widened its spread.");
      return T("纳什均衡：两人都对对方最优反应，各定 40，各赚 1800。比“被动对手”少 312.5——那 312.5 从来不存在，它只是一条假设的幻影。", "Nash equilibrium: each best-responds to the other, both price at 40 and earn 1800. That is 312.5 less than against a passive rival — those 312.5 never existed; they were the ghost of an assumption.");
    }
    // repeated
    const per = r.per;
    const needs = per.map((p) => f2(p.need)).join(" / ");
    const allHold = per.every((p) => p.holds), noneHold = per.every((p) => !p.holds);
    const who = per.map((p) => (p.dMe >= p.dR ? T("你的诱惑", "your temptation") : T("对手的诱惑", "the rival's temptation")));
    let txt = T("撑住 55 的默契需要 δ ≥ " + needs + (per.length > 1 ? "（低成本 / 高成本对手）" : "") + "，卡住的是" + who.join(T("、", ", ")) + "。", "Sustaining the tacit price of 55 needs δ ≥ " + needs + (per.length > 1 ? " (low-cost / high-cost rival)" : "") + "; the binding constraint is " + who.join(", ") + ".");
    if (allHold) txt += T(" 当前 δ = " + f2(s.delta) + " 够高：预测价格 55，各赚 2025——未来的影子把一次性的价格战改写成了默契。", " Current δ = " + f2(s.delta) + " is high enough: predicted price 55, profit 2025 each — the shadow of the future rewrites the one-shot price war into a tacit deal.");
    else if (noneHold) txt += T(" 当前 δ = " + f2(s.delta) + " 不够：默契崩溃，退回" + (s.mind === "sticky" ? "黏性静止点" : "纳什均衡") + "，利润 " + f1(r.profit) + "。", " Current δ = " + f2(s.delta) + " is not enough: the deal collapses back to " + (s.mind === "sticky" ? "the sticky resting point" : "Nash equilibrium") + ", profit " + f1(r.profit) + ".");
    else txt += T(" 当前 δ = " + f2(s.delta) + "：默契只对高成本对手成立（它没什么可偷的），对低成本对手崩溃。你不知道面对的是谁，期望利润 " + f1(r.profit) + "。", " Current δ = " + f2(s.delta) + ": the deal holds only against a high-cost rival (it has little to gain by cheating) and collapses against a low-cost one. You do not know which you face, so expected profit is " + f1(r.profit) + ".");
    if (s.mind === "sticky") txt += T(" 黏性对手惩罚得慢，所以偷降价更划算——需要的 δ 比理性对手更高。", " A sticky rival punishes slowly, so cheating pays more — the required δ is higher than against a rational rival.");
    return txt;
  }

  function sensitivity(s) {
    const base = predict(s).profit;
    const flips = { rival: s.rival === "passive" ? "br" : "passive", game: s.game === "once" ? "rep" : "once", cost: s.cost === "known" ? "unc" : "known", mind: s.mind === "rational" ? "sticky" : "rational" };
    return Object.keys(flips).map((k) => {
      const alt = Object.assign({}, s, { [k]: flips[k] });
      const d = predict(alt).profit - base;
      return { k, to: flips[k], d };
    }).sort((a, b) => Math.abs(b.d) - Math.abs(a.d));
  }

  function paint(changedKey, before) {
    const s = state;
    const r = predict(s);
    $("ast-pi").textContent = r.pis && r.pis.length === 2 && Math.abs(r.pis[0] - r.pis[1]) > 0.05 ? f1(r.pis[0]) + " / " + f1(r.pis[1]) : f1(r.pi);
    $("ast-pj").textContent = rivalPriceText(r, s);
    const pv = $("ast-profit"); pv.textContent = f1(r.profit); pv.className = "v " + (last && r.profit > last.profit + 0.05 ? "pos" : last && r.profit < last.profit - 0.05 ? "neg" : "");
    $("ast-verdict").innerHTML = verdictText(r, s);
    $("ast-delta-box").style.opacity = s.game === "rep" && s.rival !== "passive" ? "1" : ".45";

    const sens = sensitivity(s);
    const mx = Math.max(1, ...sens.map((x) => Math.abs(x.d)));
    $("ast-sens").innerHTML = sens.map((x, i) => `<div class="bar2"><div class="lab">${NAME[x.k]}</div><div class="track"><div class="fill" style="width:${Math.max(2, (Math.abs(x.d) / mx) * 100)}%;background:${i === 0 ? "var(--orange)" : "var(--blue)"}"></div></div><div class="val">${sign(x.d)}</div></div>`).join("");
    const top = sens[0];
    $("ast-top").textContent = Math.abs(top.d) < 0.05 ? T("都不动", "none moves it") : NAME[top.k] + " " + sign(top.d);

    if (changedKey && before) {
      const dP = r.profit - before.profit, dPi = r.pi - before.pi;
      const cls = Math.abs(dP) < 0.05 ? "warn" : dP > 0 ? "ok" : "bad";
      const label = changedKey === "anchor" ? T("对手挂牌价", "Rival's list price") + " " + before.val + " → " + s.anchor
        : changedKey === "delta" ? "δ " + f2(before.val) + " → " + f2(s.delta)
        : NAME[changedKey] + T("：", ": ") + L[changedKey][before.val] + " → " + L[changedKey][s[changedKey]];
      const note = Math.abs(dP) < 0.05 ? T("这条假设没有改变答案", "this assumption did not change the answer") : T("答案变了", "the answer changed");
      log.unshift(`<div class="${cls}">#${log.length + 1} ${label} · ${T("利润", "profit")} ${f1(before.profit)} → ${f1(r.profit)}${T("（", " (")}${sign(dP)}${T("）", ")")} · ${T("价格", "price")} ${f1(before.pi)} → ${f1(r.pi)}${T("（", " (")}${sign(dPi)}${T("）", ")")} · ${note}</div>`);
      if (log.length > 12) log.pop();
    } else if (!log.length) {
      log.push(`<div>#1 ${T("起点", "Starting point")}${T("：", ": ")}${[L.rival[s.rival], L.game[s.game], L.cost[s.cost], L.mind[s.mind]].join(" · ")} · ${T("价格", "price")} ${f1(r.pi)} · ${T("利润", "profit")} ${f1(r.profit)}</div>`);
    }
    $("ast-log").innerHTML = log.join("");
    last = r;
  }

  root.querySelectorAll(".demo-seg[data-k]").forEach((seg) => {
    const k = seg.dataset.k;
    seg.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      if (state[k] === b.dataset.v) return;
      const before = { profit: last.profit, pi: last.pi, val: state[k] };
      state[k] = b.dataset.v;
      seg.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
      paint(k, before);
    }));
  });
  // 滑块：拖动时实时重算，松手时才记一条账
  const pending = {};
  function slider(id, key, show) {
    const el = $(id);
    el.addEventListener("input", (e) => {
      if (!pending[key]) pending[key] = { profit: last.profit, pi: last.pi, val: state[key] };
      state[key] = +e.target.value; show(state[key]);
      paint();
    });
    el.addEventListener("change", () => { const b = pending[key]; pending[key] = null; if (b && b.val !== state[key]) paint(key, b); });
  }
  slider("ast-anchor", "anchor", (v) => { $("ast-anchor-v").textContent = String(v); });
  slider("ast-delta", "delta", (v) => { $("ast-delta-v").textContent = f2(v); });
  paint();
}
