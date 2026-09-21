// 交互演示：谈判桌——三个标签页。① 纳什解：拖蛋糕大小与两人的谈崩点，看“对半分剩余”与等积曲线；
// ② 鲁宾斯坦轮流出价：拖 δ₁、δ₂、谁先出价与有限轮数 T，看逆向归纳阶梯怎么收敛到 (1−δ₂)/(1−δ₁δ₂)；
// ③ 最后通牒：给响应者一个费尔–施密特 α，看“理性的 1% 报价”为什么是期望收益最差的报价。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const A = T("甲", "A"), B = T("乙", "B");
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  const pct = (x) => (x * 100).toFixed(1) + "%";

  let tab = "nash";
  // ① 纳什
  let S = 100, d1 = 20, d2 = 0, risk = 0;
  // ② 鲁宾斯坦
  let dA = 0.9, dB = 0.9, first = 0, horizon = 5;
  // ③ 最后通牒
  let offer = 40, alpha = 1, p0 = 0.3;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🤝 谈判桌：退路、耐心与公平感，三把尺子各量一次", "🤝 The bargaining table: outside options, patience and fairness — three rulers, one pie")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="bg-tabs">
          <button data-t="nash" class="on">${T("① 纳什解", "① Nash solution")}</button>
          <button data-t="rub">${T("② 鲁宾斯坦轮流出价", "② Rubinstein alternating offers")}</button>
          <button data-t="ult">${T("③ 最后通牒", "③ Ultimatum")}</button>
        </div>
      </div>
      <div id="bg-panel"></div>
      <p class="demo-tip">${T(
        "看三件事。<strong>① 纳什解</strong>：把甲的谈崩点从 0 拖到 40，甲的份额从 50 涨到 70——涨的是“剩余对半分”之后的部分，不是蛋糕对半分；再把甲切成风险厌恶，看他的份额怎么掉。<strong>② 鲁宾斯坦</strong>：把自己的 δ 从 0.8 拖到 0.99，看份额一路爬升；再把 T 从 2 拖到 10，看有限轮的阶梯怎么左右摆着收敛到无限轮的公式。<strong>③ 最后通牒</strong>：给响应者一点不公平厌恶（α = 1），再把报价拖到 1——期望收益是整条曲线上最差的一段。“理性”的报价，是最不赚钱的报价。",
        "Three things to watch. <strong>① Nash</strong>: drag A's disagreement payoff from 0 to 40 and A's share climbs from 50 to 70 — what is split in half is the <em>surplus</em>, not the pie; then make A risk-averse and watch the share fall. <strong>② Rubinstein</strong>: drag your own δ from 0.8 to 0.99 and watch your share climb; then drag T from 2 to 10 and watch the finite-horizon ladder swing left and right as it converges on the infinite-horizon formula. <strong>③ Ultimatum</strong>: give the responder some inequity aversion (α = 1), then drag the offer down to 1 — expected payoff is the worst stretch of the whole curve. The “rational” offer is the least profitable one."
      )}</p>
    </div>`;

  const panel = root.querySelector("#bg-panel");

  // ---------- ① 纳什解 ----------
  function nashSolve() {
    const surplus = S - d1 - d2;
    if (surplus <= 0) return { surplus, u1: NaN, u2: NaN, prod: 0 };
    if (risk === 0) {
      const u1 = d1 + surplus / 2;
      return { surplus, u1, u2: S - u1, prod: (u1 - d1) * (S - u1 - d2) };
    }
    // 甲风险厌恶：效用 √(u1 − d1)，数值搜索
    let best = d1, bv = -1;
    for (let i = 0; i <= 2000; i++) {
      const u1 = d1 + surplus * (i / 2000);
      const v = Math.sqrt(u1 - d1) * (S - u1 - d2);
      if (v > bv) { bv = v; best = u1; }
    }
    return { surplus, u1: best, u2: S - best, prod: bv };
  }

  function paintNash() {
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("蛋糕大小 S =", "Pie size S =")} <b id="bg-S">${S}</b></label>
          <input class="demo-slider" type="range" min="50" max="200" step="5" value="${S}" id="bg-S-in" />
          <label class="demo-label">${A}${T("的谈崩点 d₁ =", "'s disagreement payoff d₁ =")} <b id="bg-d1">${d1}</b></label>
          <input class="demo-slider" type="range" min="0" max="100" step="1" value="${d1}" id="bg-d1-in" />
          <label class="demo-label">${B}${T("的谈崩点 d₂ =", "'s disagreement payoff d₂ =")} <b id="bg-d2">${d2}</b></label>
          <input class="demo-slider" type="range" min="0" max="100" step="1" value="${d2}" id="bg-d2-in" />
          <div class="demo-row" style="margin-top:10px">
            <div class="demo-seg" id="bg-risk">
              <button data-r="0" class="${risk === 0 ? "on" : ""}">${A}${T("风险中性", " risk-neutral")}</button>
              <button data-r="1" class="${risk === 1 ? "on" : ""}">${A}${T("风险厌恶 (√)", " risk-averse (√)")}</button>
            </div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("纳什乘积 (u₁ − d₁)(u₂ − d₂) 随甲的份额 u₁ 变化", "The Nash product (u₁ − d₁)(u₂ − d₂) as A's share u₁ varies")}</label>
          <div id="bg-nash-chart"></div>
          <div class="demo-meta" id="bg-nash-meta"></div>
        </div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("谈判剩余 S − d₁ − d₂", "Surplus S − d₁ − d₂")}</div><div class="v" id="bg-n-sur">–</div></div>
        <div class="stat"><div class="k">${A}${T("的份额 u₁*", "'s share u₁*")}</div><div class="v acc" id="bg-n-u1">–</div></div>
        <div class="stat"><div class="k">${B}${T("的份额 u₂*", "'s share u₂*")}</div><div class="v" id="bg-n-u2">–</div></div>
        <div class="stat"><div class="k">${T("对半分蛋糕会给甲", "Naive 50/50 gives A")}</div><div class="v" id="bg-n-half">–</div></div>
      </div>`;
    const upd = () => {
      const r = nashSolve();
      const set = (id, v) => { panel.querySelector(id).textContent = v; };
      set("#bg-S", S); set("#bg-d1", d1); set("#bg-d2", d2);
      const chartBox = panel.querySelector("#bg-nash-chart"), meta = panel.querySelector("#bg-nash-meta");
      if (r.surplus <= 0) {
        chartBox.innerHTML = "";
        meta.innerHTML = `<span class="pill bad">${T("没有剩余可分：两人的退路加起来已经超过蛋糕，谈崩是唯一结果。", "No surplus to split: the two outside options already exceed the pie — disagreement is the only outcome.")}</span>`;
        set("#bg-n-sur", f1(r.surplus)); set("#bg-n-u1", "–"); set("#bg-n-u2", "–"); set("#bg-n-half", f1(S / 2));
        return;
      }
      const lo = d1, hi = S - d2;
      const f = risk === 0 ? (u) => (u - d1) * (S - u - d2) : (u) => Math.sqrt(Math.max(u - d1, 0)) * (S - u - d2);
      const res = lineChart({ fns: [{ f, cls: "line" }], lo, hi, xlabel: T("甲的份额 u₁", "A's share u₁"), markerX: r.u1, markerLabel: "u₁* = " + f1(r.u1), forceZero: true, uid: "bgn" });
      chartBox.innerHTML = chartBlock(res, [["var(--orange)", risk === 0 ? T("纳什乘积", "Nash product") : T("√(u₁ − d₁) × (u₂ − d₂)", "√(u₁ − d₁) × (u₂ − d₂)")]]);
      meta.innerHTML = risk === 0
        ? `${T("剩余", "Surplus")} ${f1(r.surplus)} ${T("对半分：", "split in half: ")}${A} = ${d1} + ${f1(r.surplus / 2)} = <b>${f1(r.u1)}</b>${T("，", ", ")}${B} = ${d2} + ${f1(r.surplus / 2)} = <b>${f1(r.u2)}</b>${T("。乘积最大值", ". Max product")} ${f1(r.prod)}${T("。", ".")}`
        : `${T("甲害怕谈崩（效用是凹的），等积曲线的切点向左移：甲只拿到剩余的约", "A fears breakdown (concave utility), so the tangency shifts left: A gets only about")} <b>${pct((r.u1 - d1) / r.surplus)}</b> ${T("而不是 50%。风险厌恶让你在谈判桌上吃亏。", "of the surplus instead of 50%. Risk aversion costs you at the table.")}`;
      set("#bg-n-sur", f1(r.surplus)); set("#bg-n-u1", f1(r.u1)); set("#bg-n-u2", f1(r.u2)); set("#bg-n-half", f1(S / 2));
    };
    panel.querySelector("#bg-S-in").addEventListener("input", (e) => { S = +e.target.value; upd(); });
    panel.querySelector("#bg-d1-in").addEventListener("input", (e) => { d1 = +e.target.value; upd(); });
    panel.querySelector("#bg-d2-in").addEventListener("input", (e) => { d2 = +e.target.value; upd(); });
    panel.querySelectorAll("#bg-risk button").forEach((b) => b.addEventListener("click", () => {
      risk = +b.dataset.r;
      panel.querySelectorAll("#bg-risk button").forEach((x) => x.classList.toggle("on", x === b));
      upd();
    }));
    upd();
  }

  // ---------- ② 鲁宾斯坦 ----------
  // 有限 T 轮逆向归纳：v[t] = 第 t 轮出价者在第 t 轮蛋糕里的份额。v[T] = 1；v[t] = 1 − δ(下一轮出价者) × v[t+1]
  function finiteLadder(Tn) {
    const prop = (t) => ((t - 1) % 2 === 0 ? first : 1 - first); // 第 t 轮谁出价（0 = 甲，1 = 乙）
    const delta = (p) => (p === 0 ? dA : dB);
    const v = new Array(Tn + 2).fill(0);
    v[Tn] = 1;
    for (let t = Tn - 1; t >= 1; t--) v[t] = 1 - delta(prop(t + 1)) * v[t + 1];
    return { v, prop };
  }

  function paintRub() {
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${A}${T("的贴现因子 δ₁ =", "'s discount factor δ₁ =")} <b id="bg-dA">${dA.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0.5" max="0.99" step="0.01" value="${dA}" id="bg-dA-in" />
          <label class="demo-label">${B}${T("的贴现因子 δ₂ =", "'s discount factor δ₂ =")} <b id="bg-dB">${dB.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0.5" max="0.99" step="0.01" value="${dB}" id="bg-dB-in" />
          <div class="demo-row" style="margin-top:10px">
            <span>${T("谁先出价", "Who proposes first")}${T("：", ": ")}</span>
            <div class="demo-seg" id="bg-first">
              <button data-f="0" class="${first === 0 ? "on" : ""}">${A}</button>
              <button data-f="1" class="${first === 1 ? "on" : ""}">${B}</button>
            </div>
          </div>
          <label class="demo-label" style="margin-top:10px">${T("有限轮数 T =", "Finite horizon T =")} <b id="bg-T">${horizon}</b> ${T("（第 T 轮谈不成，蛋糕消失）", "(if round T fails, the pie is gone)")}</label>
          <input class="demo-slider" type="range" min="2" max="10" step="1" value="${horizon}" id="bg-T-in" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("无限轮均衡（鲁宾斯坦 1982）", "Infinite-horizon equilibrium (Rubinstein 1982)")}</label>
          <div class="demo-out" id="bg-rub-formula"></div>
          <div class="demo-meta" id="bg-rub-meta"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("有限 T 轮的逆向归纳阶梯：若谈判走到第 t 轮，出价者会提什么、对方会不会接受", "Backward-induction ladder for T rounds: if round t were reached, what the proposer offers and whether it is accepted")}</label>
        <div id="bg-rub-table"></div>
        <div class="demo-meta">${T("均衡里第 1 轮就成交；后面每一行都是“如果走到那里会发生什么”——正是这些未走到的分支决定了第 1 轮的价格。", "In equilibrium the deal closes in round 1; every later row is “what would happen if we got there” — and those unreached branches are exactly what price round 1.")}</div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("第 1 轮出价者的份额随 T 变化（虚线框 = 无限轮公式）", "Round-1 proposer's share as T grows (dashed box = infinite-horizon formula)")}</label>
        <div class="stages" id="bg-rub-conv"></div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${A}${T("的份额（∞ 轮）", "'s share (∞ rounds)")}</div><div class="v acc" id="bg-r-a">–</div></div>
        <div class="stat"><div class="k">${B}${T("的份额（∞ 轮）", "'s share (∞ rounds)")}</div><div class="v" id="bg-r-b">–</div></div>
        <div class="stat"><div class="k">${T("先出价者份额（T 轮）", "First proposer's share (T rounds)")}</div><div class="v" id="bg-r-fin">–</div></div>
        <div class="stat"><div class="k">${T("每拖一轮的成本（蛋糕 = 100）", "Cost of one round's delay (pie = 100)")}</div><div class="v neg" id="bg-r-cost">–</div></div>
      </div>`;
    const upd = () => {
      const set = (id, v) => { panel.querySelector(id).textContent = v; };
      set("#bg-dA", dA.toFixed(2)); set("#bg-dB", dB.toFixed(2)); set("#bg-T", horizon);
      // 无限轮：先出价者 x = (1 − δ_other)/(1 − δ1δ2)
      const dF = first === 0 ? dA : dB, dO = first === 0 ? dB : dA;
      const xF = (1 - dO) / (1 - dA * dB);
      const shareA = first === 0 ? xF : 1 - xF, shareB = 1 - shareA;
      const nameF = first === 0 ? A : B, nameO = first === 0 ? B : A;
      panel.querySelector("#bg-rub-formula").innerHTML =
        `x*(${nameF}) = (1 − δ${first === 0 ? "₂" : "₁"}) / (1 − δ₁δ₂) = (1 − ${dO.toFixed(2)}) / (1 − ${dA.toFixed(2)}×${dB.toFixed(2)}) = ${(1 - dO).toFixed(2)} / ${(1 - dA * dB).toFixed(4)} = <b>${pct(xF)}</b><br>${nameO}${T("拿", " gets")} 1 − x* = <b>${pct(1 - xF)}</b>`;
      const patient = dA > dB ? A : dB > dA ? B : null;
      panel.querySelector("#bg-rub-meta").innerHTML =
        (patient ? `${T("更有耐心的是", "The more patient side is")} <b>${patient}</b>${T("，所以拿得多；", " — so it gets more; ")}` : T("两人一样耐心；", "Both equally patient; "))
        + T("先出价者相对对半分的差额是", "the first proposer's edge over 50/50 is") + ` <b>${(xF - 0.5 >= 0 ? "+" : "−") + pct(Math.abs(xF - 0.5))}</b>` + T("——δ → 1 时它趋于零，急性子先出价也可能是负的。成交发生在第 1 轮。", " — it shrinks to zero as δ → 1, and an impatient first mover can even see it turn negative. The deal closes in round 1.");
      // 有限阶梯
      const { v, prop } = finiteLadder(horizon);
      const rows = [];
      for (let t = 1; t <= Math.min(horizon, 5); t++) {
        const p = prop(t), keep = v[t], give = 1 - v[t];
        const last = t === horizon;
        const respTxt = last
          ? T("最后一轮：对方拒绝也是零，只能接受", "Last round: rejecting also yields zero — accept")
          : T("接受（拒绝后下一轮自己出价，折现后恰好不多于此）", "Accept (rejecting and proposing next round is worth no more, once discounted)");
        rows.push(`<tr><th>${t}${last ? T("（末轮）", " (last)") : ""}</th><td><span class="${p === 0 ? "p1" : "p2"}">${p === 0 ? A : B}</span></td><td>${pct(keep)}</td><td>${pct(give)}</td><td class="${t === 1 ? "hl" : ""}">${t === 1 ? T("✔ 成交", "✔ Deal") : respTxt}</td></tr>`);
      }
      if (horizon > 5) rows.push(`<tr><th>…</th><td colspan="4" style="color:var(--muted)">${T("第 6 到第", "rounds 6 to")} ${horizon} ${T("轮同理", "follow the same rule")}</td></tr>`);
      panel.querySelector("#bg-rub-table").innerHTML = `<table class="pm"><tr><th>${T("轮", "Round")}</th><th>${T("出价者", "Proposer")}</th><th>${T("出价者自留", "Proposer keeps")}</th><th>${T("给对方", "Offers")}</th><th>${T("对方反应", "Response")}</th></tr>${rows.join("")}</table>`;
      // 收敛条
      let bars = "";
      for (let Tn = 2; Tn <= 10; Tn++) {
        const s = finiteLadder(Tn).v[1];
        bars += `<div class="stage-bar"><span class="lab">T = ${Tn}${Tn === horizon ? " ◀" : ""}</span><div class="track"><div class="fill" style="width:${(s * 100).toFixed(1)}%"></div><div class="fill ghost" style="width:${(xF * 100).toFixed(1)}%"></div></div><span class="val">${pct(s)}</span></div>`;
      }
      panel.querySelector("#bg-rub-conv").innerHTML = bars;
      set("#bg-r-a", pct(shareA)); set("#bg-r-b", pct(shareB)); set("#bg-r-fin", pct(v[1]));
      set("#bg-r-cost", `${A} ${f1((1 - dA) * shareA * 100)} · ${B} ${f1((1 - dB) * shareB * 100)}`);
    };
    panel.querySelector("#bg-dA-in").addEventListener("input", (e) => { dA = +e.target.value; upd(); });
    panel.querySelector("#bg-dB-in").addEventListener("input", (e) => { dB = +e.target.value; upd(); });
    panel.querySelector("#bg-T-in").addEventListener("input", (e) => { horizon = +e.target.value; upd(); });
    panel.querySelectorAll("#bg-first button").forEach((b) => b.addEventListener("click", () => {
      first = +b.dataset.f;
      panel.querySelectorAll("#bg-first button").forEach((x) => x.classList.toggle("on", x === b));
      upd();
    }));
    upd();
  }

  // ---------- ③ 最后通牒 ----------
  // 费尔–施密特响应者：效用 = x − α·max((100 − x) − x, 0)，接受当且仅当 ≥ 0，即 x ≥ 100α/(1 + 2α)
  const threshold = (a) => (100 * a) / (1 + 2 * a);
  // 总体：p0 纯自利（α = 0），其余按 3:3:1 分给 α = 0.5 / 1 / 4（费尔–施密特 1999 的校准形状）
  function popAccept(x) {
    const rest = 1 - p0;
    let p = p0;
    if (x >= threshold(0.5)) p += rest * 3 / 7;
    if (x >= threshold(1)) p += rest * 3 / 7;
    if (x >= threshold(4)) p += rest * 1 / 7;
    return p;
  }
  const ev = (x) => (100 - x) * popAccept(x);
  function bestOffer() {
    let bx = 0, bv = -1;
    for (let i = 0; i <= 1000; i++) { const x = i / 10; const v = ev(x); if (v > bv + 1e-9) { bv = v; bx = x; } }
    return { x: bx, v: bv };
  }

  function paintUlt() {
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("提议者给响应者的报价 x（蛋糕 100）=", "Proposer's offer to the responder x (pie = 100) =")} <b id="bg-off">${offer}</b></label>
          <input class="demo-slider" type="range" min="0" max="100" step="1" value="${offer}" id="bg-off-in" />
          <label class="demo-label">${T("这位响应者的不公平厌恶 α（费尔–施密特）=", "This responder's inequity aversion α (Fehr–Schmidt) =")} <b id="bg-al">${alpha.toFixed(1)}</b></label>
          <input class="demo-slider" type="range" min="0" max="4" step="0.1" value="${alpha}" id="bg-al-in" />
          <label class="demo-label">${T("总体中纯自利者（α = 0）的比例 =", "Share of purely selfish responders (α = 0) in the population =")} <b id="bg-p0">${pct(p0)}</b></label>
          <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${p0}" id="bg-p0-in" />
          <div class="demo-meta">${T("其余的人按 3 : 3 : 1 分给 α = 0.5、1、4（费尔–施密特 1999 拟合实验数据的形状）。把比例拖到 100% 就是教科书里的理性人世界。", "The rest are split 3 : 3 : 1 across α = 0.5, 1 and 4 (the shape Fehr–Schmidt 1999 fitted to the data). Drag the share to 100% for the textbook world of homo economicus.")}</div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("提议者的期望收益（青）与总体接受概率 ×100（蓝）随报价变化", "Proposer's expected payoff (teal) and population acceptance probability ×100 (blue) by offer")}</label>
          <div id="bg-ult-chart"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("这位响应者怎么算", "How this responder computes")}</label>
        <div class="demo-out" id="bg-ult-calc"></div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("这位响应者", "This responder")}</div><div class="v" id="bg-u-acc">–</div></div>
        <div class="stat"><div class="k">${T("总体接受概率", "Population acceptance")}</div><div class="v" id="bg-u-p">–</div></div>
        <div class="stat"><div class="k">${T("当前报价的期望收益", "Expected payoff at this offer")}</div><div class="v" id="bg-u-ev">–</div></div>
        <div class="stat"><div class="k">${T("最优报价 → 期望收益", "Best offer → expected payoff")}</div><div class="v acc" id="bg-u-best">–</div></div>
        <div class="stat"><div class="k">${T("“理论”报价 1 → 期望收益", "“Theory” offer 1 → expected payoff")}</div><div class="v neg" id="bg-u-th">–</div></div>
      </div>`;
    const upd = () => {
      const set = (id, v) => { panel.querySelector(id).textContent = v; };
      set("#bg-off", offer); set("#bg-al", alpha.toFixed(1)); set("#bg-p0", pct(p0));
      const envy = Math.max((100 - offer) - offer, 0);
      const u = offer - alpha * envy;
      const acc = u >= 0;
      const th = threshold(alpha);
      panel.querySelector("#bg-ult-calc").innerHTML =
        `${T("效用", "Utility")} = x − α × max((100 − x) − x, 0) = ${offer} − ${alpha.toFixed(1)} × ${f1(envy)} = <b>${f1(u)}</b> ${u >= 0 ? "≥" : "<"} 0 → <b>${acc ? T("接受", "accept") : T("拒绝（宁可两人都拿零）", "reject (would rather both get zero)")}</b><br>${T("这位响应者的最低可接受报价：100α/(1 + 2α) =", "This responder's minimum acceptable offer: 100α/(1 + 2α) =")} <b>${f1(th)}</b>`;
      const p = popAccept(offer), best = bestOffer(), thEV = ev(1);
      const res = lineChart({ fns: [{ f: (x) => ev(x), cls: "line" }, { f: (x) => popAccept(x) * 100, cls: "line2" }], lo: 0, hi: 100, xlabel: T("给响应者的报价 x", "Offer to responder x"), markerX: best.x, markerLabel: T("最优 x = ", "best x = ") + f1(best.x), forceZero: true, uid: "bgu" });
      panel.querySelector("#bg-ult-chart").innerHTML = chartBlock(res, [["var(--orange)", T("提议者期望收益", "Proposer's expected payoff")], ["var(--blue)", T("接受概率 ×100", "Acceptance probability ×100")]]);
      const accEl = panel.querySelector("#bg-u-acc");
      accEl.textContent = acc ? T("接受", "Accepts") : T("拒绝", "Rejects");
      accEl.className = "v " + (acc ? "pos" : "neg");
      set("#bg-u-p", pct(p)); set("#bg-u-ev", f1(ev(offer)));
      set("#bg-u-best", `${f1(best.x)} → ${f1(best.v)}`);
      set("#bg-u-th", `1 → ${f1(thEV)}`);
    };
    panel.querySelector("#bg-off-in").addEventListener("input", (e) => { offer = +e.target.value; upd(); });
    panel.querySelector("#bg-al-in").addEventListener("input", (e) => { alpha = +e.target.value; upd(); });
    panel.querySelector("#bg-p0-in").addEventListener("input", (e) => { p0 = +e.target.value; upd(); });
    upd();
  }

  function paint() {
    if (tab === "nash") paintNash();
    else if (tab === "rub") paintRub();
    else paintUlt();
  }

  root.querySelectorAll("#bg-tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.t;
    root.querySelectorAll("#bg-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    paint();
  }));
  paint();
}
