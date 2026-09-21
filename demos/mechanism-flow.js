// 交互演示：机制流程——同一个目标（把一个稀缺位子给估值更高的卖家），五套规则，看每套规则诱导出什么行为。
// 每个卖家有私人估值 v1、v2（滑块）。选一个机制，演示替每个卖家算出最优反应（消息），
// 再按结果函数算出谁得位、谁付多少、是否有效率、设计者收入，并给出 IC / IR / 效率 / 预算 四项检查。
// “抽 1,000 次”按钮：估值从 U[0,100] 独立抽样，比较五个机制的期望效率与期望收入。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const MAX = 100;

  const MECHS = {
    random:  { name: T("先到先得", "First come"),   long: T("先到先得（随机）：没有消息，不付钱，谁先点到谁得", "First come, first served (random): no messages, no payment") },
    report:  { name: T("自报估值", "Self-report"),  long: T("自报估值：报得高者得，不付钱", "Self-reported value: highest report wins, pays nothing") },
    fp:      { name: T("一价密封", "First-price"),  long: T("一价密封拍卖：出价高者得，付自己的出价", "First-price sealed bid: highest bid wins, pays own bid") },
    sp:      { name: T("二价密封", "Second-price"), long: T("二价密封拍卖：出价高者得，付第二高价（维克里）", "Second-price sealed bid: highest bid wins, pays the second-highest bid (Vickrey)") },
    lottery: { name: T("付费抽签", "Paid lottery"), long: T("付费抽签：交入场费的人里随机抽一个", "Lottery with entry fee: pay to enter, the winner is drawn at random among entrants") },
  };
  const ORDER = ["random", "report", "fp", "sp", "lottery"];

  let mech = "report";
  let v = [100, 60];
  let fee = 20;
  let coins = [Math.random(), Math.random()];
  let sim = null;

  // 付费抽签的对称均衡入场门槛 t：估值 ≥ t 才参加（对手估值 ~ U[0,100]）
  // 在 v = t 处期望收益为零：t·(t/100) + (t/2)·(1 − t/100) − f = 0 → t² + 100t − 200f = 0
  const threshold = (f) => (-100 + Math.sqrt(10000 + 800 * f)) / 2;

  function play(id, vals, rng) {
    const [v1, v2] = vals;
    const hi = v1 === v2 ? -1 : (v1 > v2 ? 0 : 1);
    const r = { id, msgs: [null, null], winner: -1, pays: [0, 0], entered: [true, true], hi, threshold: null };
    const flip = () => (rng() < 0.5 ? 0 : 1);
    const argmax = (a, b) => (a === b ? flip() : (a > b ? 0 : 1));
    if (id === "random") {
      r.winner = flip();
    } else if (id === "report") {
      r.msgs = [MAX, MAX];
      r.winner = flip();
    } else if (id === "fp") {
      r.msgs = [v1 / 2, v2 / 2];
      r.winner = argmax(r.msgs[0], r.msgs[1]);
      r.pays[r.winner] = r.msgs[r.winner];
    } else if (id === "sp") {
      r.msgs = [v1, v2];
      r.winner = argmax(r.msgs[0], r.msgs[1]);
      r.pays[r.winner] = r.msgs[1 - r.winner];
    } else {
      const t = threshold(fee);
      r.threshold = t;
      r.entered = [v1 >= t, v2 >= t];
      const ins = [0, 1].filter((i) => r.entered[i]);
      ins.forEach((i) => { r.pays[i] = fee; });
      r.winner = ins.length === 2 ? flip() : (ins.length === 1 ? ins[0] : -1);
    }
    r.revenue = r.pays[0] + r.pays[1];
    r.surplus = r.winner >= 0 ? vals[r.winner] : 0;
    r.best = Math.max(v1, v2);
    r.efficient = r.winner >= 0 && (hi < 0 || r.winner === hi);
    r.net = [0, 1].map((i) => (r.winner === i ? vals[i] : 0) - r.pays[i]);
    return r;
  }

  // 每个机制的性质清单（与课文 ② 的四条约束对应）
  function props(id) {
    const ok = (t) => ({ ok: true, t }), bad = (t) => ({ ok: false, t });
    const P = {
      random: {
        eff: bad(T("一半时间给错人", "wrong half the time")),
        ic: ok(T("没有消息，无可操纵", "no messages to manipulate")),
        ir: ok(T("不付钱，参与不亏", "free to join, never lose")),
        bud: ok(T("收入 0，无需补贴", "revenue 0, no subsidy")),
      },
      report: {
        eff: bad(T("全员报满 → 等于抛硬币", "everyone reports the cap → a coin flip")),
        ic: bad(T("说谎零成本，真话必输", "lying is free, honesty loses")),
        ir: ok(T("不付钱，参与不亏", "free to join, never lose")),
        bud: ok(T("收入 0，无需补贴", "revenue 0, no subsidy")),
      },
      fp: {
        eff: ok(T("出价随估值单调，高者得", "bids rise with value, so the higher value wins")),
        ic: bad(T("均衡出价 = v/2，不是真话", "equilibrium bid = v/2, not the truth")),
        ir: ok(T("出价 ≤ 估值，赢了也不亏", "bid ≤ value, winning never hurts")),
        bud: ok(T("赢者付款，无需补贴", "winner pays, no subsidy")),
      },
      sp: {
        eff: ok(T("如实出价，高者得", "truthful bids, the higher value wins")),
        ic: ok(T("说真话是占优策略", "truth-telling is dominant")),
        ir: ok(T("付第二高价 ≤ 自己估值", "pays second price ≤ own value")),
        bud: ok(T("赢者付款，无需补贴", "winner pays, no subsidy")),
      },
      lottery: {
        eff: bad(T("入场者里随机抽，可能无人入场", "random among entrants; maybe nobody enters")),
        ic: ok(T("只有进/不进，没有可谎报的消息", "only enter / stay out — nothing to misreport")),
        ir: ok(T("自愿入场，期望不亏", "voluntary entry, non-negative expected payoff")),
        bud: ok(T("入场费即收入", "entry fees are the revenue")),
      },
    };
    return P[id];
  }

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🎯 机制流程：同一个目标，五套规则——先定规则，再看行为", "🎯 Mechanism flow: one goal, five rule-sets — design the rule, then watch the behavior")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("目标：把一个稀缺位子（比如首页推荐位）给估值更高的卖家。选一套规则：", "Goal: give one scarce slot (say, a featured listing) to the seller who values it more. Pick a rule-set:")}</label>
        <div class="demo-seg" id="mf-seg">${ORDER.map((k) => `<button data-m="${k}" class="${k === mech ? "on" : ""}">${MECHS[k].name}</button>`).join("")}</div>
        <div class="demo-meta" id="mf-long"></div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("卖家 1 的私人估值 v₁ =", "Seller 1's private value v₁ =")} <b id="mf-v1">${v[0]}</b></label>
          <input class="demo-slider" type="range" min="0" max="${MAX}" step="1" value="${v[0]}" id="mf-v1-in" />
          <label class="demo-label">${T("卖家 2 的私人估值 v₂ =", "Seller 2's private value v₂ =")} <b id="mf-v2">${v[1]}</b></label>
          <input class="demo-slider" type="range" min="0" max="${MAX}" step="1" value="${v[1]}" id="mf-v2-in" />
          <div id="mf-fee-box" style="display:none">
            <label class="demo-label">${T("入场费 f =", "Entry fee f =")} <b id="mf-fee">${fee}</b></label>
            <input class="demo-slider" type="range" min="0" max="50" step="1" value="${fee}" id="mf-fee-in" />
          </div>
          <div class="demo-meta">${T("设计者看不到这两个数字——它只能通过规则把它们“逼”出来。", "The designer never sees these two numbers — the rule has to coax them out.")}</div>
          <div class="demo-btns"><button class="demo-btn" id="mf-reroll">${T("🎲 重掷硬币（平局 / 随机机制）", "🎲 Re-flip the coin (ties / random rules)")}</button></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("每个卖家的最优反应 → 结果", "Each seller's best response → outcome")}</label>
          <div class="demo-log" id="mf-log"></div>
        </div>
      </div>
      <div class="cmp" id="mf-players"></div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("谁得位", "Winner")}</div><div class="v" id="mf-win">–</div></div>
        <div class="stat"><div class="k">${T("配置有效率？", "Efficient?")}</div><div class="v" id="mf-eff">–</div></div>
        <div class="stat"><div class="k">${T("设计者收入", "Designer revenue")}</div><div class="v acc" id="mf-rev">–</div></div>
        <div class="stat"><div class="k">${T("实现价值 / 最优", "Realized / best value")}</div><div class="v" id="mf-sur">–</div></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("性质检查（课文 ② 的四条约束）", "Property check (the four constraints of section ②)")}</label>
        <div id="mf-props" class="demo-log"></div>
      </div>
      <div class="demo-block">
        <div class="demo-btns"><button class="demo-btn" id="mf-sim">${T("抽 1,000 次：估值 ~ U[0, 100]，五个机制并排比", "Run 1,000 draws: values ~ U[0, 100], all five side by side")}</button></div>
        <div id="mf-cmp"></div>
        <div class="demo-meta" id="mf-cmp-note"></div>
      </div>
      <p class="demo-tip">${T(
        "同一个目标，五套规则，五种行为。先选<strong>自报估值</strong>：两人都报满 100，规则瞬间坍塌成抛硬币——“问他们”是最自然也最没用的规则。再切到<strong>二价密封</strong>：谁也没被要求诚实，可说真话成了占优策略，位子每次都落到估值高的人手里——真话是免费拿到的。拖动 v₂ 越过 v₁，看一价与二价谁先换赢家；再按“抽 1,000 次”，注意一价与二价的期望收入几乎一样——这就是阶段 6.1 的收入等价定理。",
        "One goal, five rule-sets, five behaviors. Start with <strong>Self-report</strong>: both sellers report the cap of 100 and the rule collapses into a coin flip — “just ask them” is the most natural rule and the most useless. Switch to <strong>Second-price</strong>: nobody is asked to be honest, yet honesty becomes the dominant strategy and the slot lands on the higher value every time — the truth comes for free. Drag v₂ past v₁ and watch when first-price and second-price change winners; then hit “Run 1,000 draws” and notice that first- and second-price expected revenue are nearly identical — that is the revenue equivalence theorem of Stage 6.1."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);
  const fmt = (x) => (Number.isInteger(x) ? String(x) : x.toFixed(1));
  const name = (i) => T("卖家 " + (i + 1), "Seller " + (i + 1));

  function msgText(r, i) {
    if (r.id === "random") return T("（无消息）", "(no message)");
    if (r.id === "report") return T("报 " + MAX + "（上限）", "reports " + MAX + " (the cap)");
    if (r.id === "fp") return T("出价 " + fmt(r.msgs[i]) + " = v/2", "bids " + fmt(r.msgs[i]) + " = v/2");
    if (r.id === "sp") return T("出价 " + fmt(r.msgs[i]) + " = v", "bids " + fmt(r.msgs[i]) + " = v");
    return r.entered[i] ? T("入场，交 " + fee, "enters, pays " + fee) : T("不入场", "stays out");
  }

  function reasoning(r) {
    const t = r.threshold;
    switch (r.id) {
      case "random": return T("没有消息可发，也就没有什么可以博弈：规则对估值完全失明。", "There is no message to send, so nothing to game: the rule is blind to values.");
      case "report": return T("报高没有成本、报低必输，所以每个人的最优反应都是报上限 " + MAX + "。两人平局，规则退化成抛硬币。", "Reporting high is free and reporting low loses for sure, so each seller's best response is the cap of " + MAX + ". They tie, and the rule degenerates into a coin flip.");
      case "fp": return T("对手估值 ~ U[0,100] 时的对称均衡：出价 b = v/2（压价一半）。出价随估值单调，所以高估值者仍然赢——但设计者只收到一半。", "Symmetric equilibrium when the rival's value is ~ U[0,100]: bid b = v/2 (shade by half). Bids rise with value, so the higher value still wins — but the designer collects only half.");
      case "sp": return T("付多少只取决于对手的出价，与自己的出价无关：出价 = 估值是占优策略。设计者不知道 v₁、v₂，却把位子给对了人。", "What you pay depends only on the rival's bid, never on your own: bidding your value is dominant. The designer never learns v₁ or v₂, yet gives the slot to the right seller.");
      default: return T("入场费 " + fee + " 下的对称均衡门槛 t ≈ " + fmt(t) + "：估值 ≥ t 才值得入场（在 v = t 处入场的期望收益恰好为零）。入场者之间随机抽签。", "With entry fee " + fee + " the symmetric-equilibrium threshold is t ≈ " + fmt(t) + ": enter only if your value is at least t (at v = t the expected payoff from entering is exactly zero). The winner is drawn at random among entrants.");
    }
  }

  function paint() {
    $("mf-long").textContent = MECHS[mech].long;
    $("mf-fee-box").style.display = mech === "lottery" ? "" : "none";
    $("mf-v1").textContent = v[0]; $("mf-v2").textContent = v[1]; $("mf-fee").textContent = fee;
    let k = 0; const rng = () => coins[(k++) % coins.length];
    const r = play(mech, v, rng);

    const lines = [`<div>${reasoning(r)}</div>`];
    if (r.winner < 0) lines.push(`<div class="bad">${T("没有人入场，位子空着——设计者一分钱没收到，价值也没实现。", "Nobody enters, the slot stays empty — no revenue and no value realized.")}</div>`);
    else lines.push(`<div class="${r.efficient ? "ok" : "bad"}"><b>${name(r.winner)}</b> ${T("得位，付", "wins and pays")} <b>${fmt(r.pays[r.winner])}</b>${T("。", ".")} ${r.efficient ? T("估值更高的人拿到了位子 ✓", "The higher value got the slot ✓") : T("位子给了估值更低的人 ✗（损失 " + fmt(r.best - r.surplus) + "）", "The slot went to the lower value ✗ (value lost: " + fmt(r.best - r.surplus) + ")")}</div>`);
    if (mech === "report") lines.push(`<div class="warn">${T("注意：这条规则收集到的信息量恰好是零。", "Note: the information this rule collects is exactly zero.")}</div>`);
    if (mech === "sp") lines.push(`<div class="ok">${T("IC、IR、效率、预算四项同时满足——这就是维克里 1961 年的发现。", "IC, IR, efficiency and budget all hold at once — Vickrey's 1961 discovery.")}</div>`);
    $("mf-log").innerHTML = lines.join("");

    $("mf-players").innerHTML = [0, 1].map((i) => `
      <div class="cmp-cell ${r.winner === i ? "hl" : ""}">
        <h5>${name(i)}${r.winner === i ? T(" · 得位", " · wins") : ""}</h5>
        <div>${T("私人估值", "Private value")}${T("：", ": ")}<b>${v[i]}</b></div>
        <div>${T("消息", "Message")}${T("：", ": ")}<b>${msgText(r, i)}</b></div>
        <div>${T("支付", "Pays")}${T("：", ": ")}<b>${fmt(r.pays[i])}</b></div>
        <div>${T("净收益", "Net payoff")}${T("：", ": ")}<b>${fmt(r.net[i])}</b></div>
      </div>`).join("");

    $("mf-win").textContent = r.winner < 0 ? T("无人", "nobody") : name(r.winner);
    const eff = $("mf-eff"); eff.className = "v " + (r.efficient ? "pos" : "neg"); eff.textContent = r.efficient ? T("是", "yes") : T("否", "no");
    $("mf-rev").textContent = fmt(r.revenue);
    $("mf-sur").textContent = fmt(r.surplus) + " / " + fmt(r.best);

    const p = props(mech);
    const pill = (lab, x) => `<div><span class="pill ${x.ok ? "ok" : "bad"}">${x.ok ? "✓" : "✗"} ${lab}</span> <span class="demo-meta" style="display:inline">${x.t}</span></div>`;
    $("mf-props").innerHTML = pill(T("配置效率", "Efficient"), p.eff) + pill(T("激励相容", "Incentive-compatible"), p.ic) + pill(T("个体理性", "Individually rational"), p.ir) + pill(T("预算可行", "Budget-feasible"), p.bud);

    if (sim) paintSim();
  }

  function runSim() {
    const N = 1000;
    const acc = {};
    ORDER.forEach((k) => { acc[k] = { right: 0, sur: 0, best: 0, rev: 0 }; });
    for (let n = 0; n < N; n++) {
      const vals = [Math.random() * MAX, Math.random() * MAX];
      ORDER.forEach((k) => {
        const r = play(k, vals, Math.random);
        const a = acc[k];
        a.right += r.efficient ? 1 : 0; a.sur += r.surplus; a.best += r.best; a.rev += r.revenue;
      });
    }
    sim = {};
    ORDER.forEach((k) => { const a = acc[k]; sim[k] = { right: a.right / N, ratio: a.sur / a.best, rev: a.rev / N }; });
    paintSim();
  }

  function paintSim() {
    $("mf-cmp").innerHTML = `<div class="cmp-3">${ORDER.map((k) => {
      const s = sim[k];
      return `<div class="cmp-cell ${k === mech ? "hl" : ""}"><h5>${MECHS[k].name}</h5>
        <div>${T("给对人的比例", "Right seller wins")}${T("：", ": ")}<b>${(s.right * 100).toFixed(1)}%</b></div>
        <div>${T("实现价值 / 最优", "Realized / best value")}${T("：", ": ")}<b>${(s.ratio * 100).toFixed(1)}%</b></div>
        <div>${T("期望收入", "Expected revenue")}${T("：", ": ")}<b>${s.rev.toFixed(1)}</b></div></div>`;
    }).join("")}</div>`;
    $("mf-cmp-note").innerHTML = T(
      "理论值（两人、U[0,100]）：随机 / 自报的实现价值占最优的 75%（50 ÷ 66.7），收入 0；一价与二价都 100% 有效率，期望收入都是 33.3（第二高估值的期望）——出价规则不同，收入却一样；付费抽签的收入 = 入场费 × 期望入场人数；它的效率并不比随机高多少——门槛挡掉了一些低估值者，但入场者之间仍是随机，而且可能无人入场。",
      "Theory (two sellers, U[0,100]): random / self-report realize 75% of the best value (50 ÷ 66.7) with zero revenue; first- and second-price are both 100% efficient with expected revenue 33.3 (the expected second-highest value) — different bidding rules, same revenue; the paid lottery's revenue = fee × expected number of entrants; its efficiency is barely better than random — the threshold screens out some low values, but the draw among entrants is still random, and sometimes nobody enters."
    );
  }

  root.querySelectorAll("#mf-seg button").forEach((b) => b.addEventListener("click", () => {
    mech = b.dataset.m;
    root.querySelectorAll("#mf-seg button").forEach((x) => x.classList.toggle("on", x === b));
    paint();
  }));
  $("mf-v1-in").addEventListener("input", (e) => { v[0] = +e.target.value; paint(); });
  $("mf-v2-in").addEventListener("input", (e) => { v[1] = +e.target.value; paint(); });
  $("mf-fee-in").addEventListener("input", (e) => { fee = +e.target.value; sim = null; $("mf-cmp").innerHTML = ""; $("mf-cmp-note").innerHTML = ""; paint(); });
  $("mf-reroll").addEventListener("click", () => { coins = [Math.random(), Math.random()]; paint(); });
  $("mf-sim").addEventListener("click", runSim);
  paint();
}
