// 交互演示：决策 vs 博弈——同一个定价问题，左边面对一条固定的需求曲线（大自然），右边面对一个会最优反应的对手。
// 左：Q = 100 − 2P，单位成本 10，最优价 30、利润 800。
// 右：差异化伯特兰，Q_i = 100 − 2P_i + P_j，对手最优反应 P_j = (120 + P_i)/4；按钮让双方轮流最优反应，收敛到纳什均衡 (40, 40)。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  const C = 10; // 单位成本
  const qDec = (p) => Math.max(0, 100 - 2 * p);
  const piDec = (p) => (p - C) * qDec(p);
  const qGame = (pi, pj) => Math.max(0, 100 - 2 * pi + pj);
  const piGame = (pi, pj) => (pi - C) * qGame(pi, pj);
  // 对手利润 (P_j − 10)(100 − 2P_j + P_i) 对 P_j 求导：120 − 4P_j + P_i = 0 → P_j = (120 + P_i)/4
  const BR = (pOther) => (100 + 2 * C + pOther) / 4;
  const P_DEC = 30, PI_DEC = piDec(P_DEC);
  const P_NASH = (100 + 2 * C) / 3, PI_NASH = piGame(P_NASH, P_NASH); // 40, 1800
  // 蓝线顶点：max_p (p − 10)(100 − 2p + BR(p)) = (p − 10)(130 − 1.75p) → p = 147.5/3.5 ≈ 42.14（斯塔克伯格领导者价，需要先承诺）
  const P_LEAD = (130 + 1.75 * C) / 3.5, PI_LEAD = piGame(P_LEAD, BR(P_LEAD));

  let pD = 22;      // 决策模式：我的价格
  let pG = 30;      // 博弈模式：我的价格（默认把“决策最优价”原样搬过来）
  let pR = BR(pG);  // 对手当前价格（总是对我的价格作最优反应）
  let rounds = [];  // 反应日志

  const f1 = (x) => { const r = Math.round(x * 10) / 10; return Number.isInteger(r) ? String(r) : r.toFixed(1); };
  const f2 = (x) => x.toFixed(2);

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🎯 决策 vs 博弈：同一个价格滑块，对面是大自然还是对手？", "🎯 Decision vs game: same price slider, but is the other side nature or a rival?")}</div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("左：决策模式——需求曲线 Q = 100 − 2P 固定不动，单位成本 10", "Left: decision mode — the demand curve Q = 100 − 2P sits still; unit cost 10")}</label>
          <div class="demo-row"><span>${T("我的价格 P =", "My price P =")} <b id="dvg-pd">${f1(pD)}</b></span><span class="pill ok" id="dvg-pd-pill"></span></div>
          <input class="demo-slider" type="range" min="12" max="48" step="0.5" value="${pD}" id="dvg-pd-in" />
          <div id="dvg-chart-dec"></div>
          <div class="stat-row">
            <div class="stat"><div class="k">${T("销量 Q", "Quantity Q")}</div><div class="v" id="dvg-qd">–</div></div>
            <div class="stat"><div class="k">${T("我的利润", "My profit")}</div><div class="v" id="dvg-pid">–</div></div>
            <div class="stat"><div class="k">${T("最优价 → 利润", "Optimum → profit")}</div><div class="v acc">${f1(P_DEC)} → ${f1(PI_DEC)}</div></div>
          </div>
          <p class="demo-meta">${T("这里的“对面”是一条曲线。曲线不会因为你定了什么价而改变形状，所以答案是一个数：P* = 30。", "The other side here is a curve. It does not change shape because of what you charge, so the answer is a number: P* = 30.")}</p>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("右：博弈模式——对手成本也是 10，需求 Qᵢ = 100 − 2Pᵢ + Pⱼ，对手总会对你的价格作最优反应", "Right: game mode — a rival with the same cost 10, demand Qᵢ = 100 − 2Pᵢ + Pⱼ; the rival always best-responds to your price")}</label>
          <div class="demo-row"><span>${T("我的价格 Pᵢ =", "My price Pᵢ =")} <b id="dvg-pg">${f1(pG)}</b></span><span>${T("对手的最优反应 Pⱼ =", "Rival's best response Pⱼ =")} <b id="dvg-pr">–</b></span></div>
          <input class="demo-slider" type="range" min="20" max="60" step="0.5" value="${pG}" id="dvg-pg-in" />
          <div id="dvg-chart-game"></div>
          <div class="stat-row">
            <div class="stat"><div class="k">${T("我的实际利润", "My realized profit")}</div><div class="v" id="dvg-pig">–</div></div>
            <div class="stat"><div class="k">${T("蓝线顶点（要先承诺才拿得到）", "Blue peak (needs commitment first)")}</div><div class="v" id="dvg-pilead">–</div></div>
            <div class="stat"><div class="k">${T("纳什均衡 (40, 40) 利润", "Nash (40, 40) profit")}</div><div class="v acc">${f1(PI_NASH)}</div></div>
          </div>
          <p class="demo-meta">${T("蓝线在 42.1 附近到顶（利润约 1808），可那不是均衡：对手对 42.1 的反应是 40.5，而你对 40.5 的最优反应是 40.1——你自己会想往回改。只有能先承诺“定了不改”的人才拿得到蓝线顶点（阶段 1.5 与 11.1 的斯塔克伯格）。", "The blue curve peaks near 42.1 (profit about 1808), but that is not an equilibrium: the rival's reply to 42.1 is 40.5, and your best response to 40.5 is 40.1 — you would want to move back. Only someone who can commit first to “set it and never change it” collects the blue peak (Stackelberg, Stages 1.5 and 11.1).")}</p>
          <div class="demo-btns">
            <button class="demo-btn" id="dvg-one">${T("让对手反应一轮，我再重新最优", "Let the rival react one round, then I re-optimize")}</button>
            <button class="demo-btn" id="dvg-all">${T("一直反应到没人想再动", "Keep reacting until nobody wants to move")}</button>
            <button class="demo-btn" id="dvg-reset">${T("重置到 30", "Reset to 30")}</button>
          </div>
          <div class="demo-log" id="dvg-log"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("两条最优反应曲线：横轴是我的价格，纵轴是对手的价格。青线＝对手对我的最优反应；蓝线＝我对对手的最优反应（换轴画出来）。交点就是纳什均衡。", "The two best-response curves: my price on the x-axis, the rival's on the y-axis. Teal = the rival's best response to me; blue = my best response to the rival (drawn with axes swapped). Where they cross is the Nash equilibrium.")}</label>
        <div id="dvg-chart-br"></div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("决策模式最优利润", "Decision-mode optimum")}</div><div class="v">${f1(PI_DEC)}</div></div>
        <div class="stat"><div class="k">${T("把 30 原样搬进博弈", "Carrying 30 into the game")}</div><div class="v neg" id="dvg-carry">–</div></div>
        <div class="stat"><div class="k">${T("博弈模式（当前价）", "Game mode (current price)")}</div><div class="v" id="dvg-now">–</div></div>
        <div class="stat"><div class="k">${T("纳什均衡", "Nash equilibrium")}</div><div class="v pos">${f1(PI_NASH)}</div></div>
      </div>
      <p class="demo-tip">${T(
        "先看左边：把滑块拖到 30，利润曲线到顶，800。再看右边：同样是 30，对手反应到 37.5，你的利润 1550——但蓝线告诉你，<strong>只要对手会反应，30 就不再是最优价</strong>，青线（“假设对手不动”的幻觉）的顶点和蓝线（“对手会反应”的真相）的顶点根本不在一个位置。点“一直反应”：两人你来我往，30 → 37.5 → 39.4 → 39.8 → … 停在 40/40。最下面那张图里，两条最优反应曲线恰好在 (40, 40) 相交——<strong>均衡不是谁算出来的最优价，而是两个人的最优反应互相咬合的那一点</strong>。",
        "Start on the left: drag the slider to 30 and the profit curve peaks at 800. Now the right: at the same 30 the rival reacts to 37.5 and you earn 1550 — but the blue curve shows that <strong>once the rival reacts, 30 is no longer your best price</strong>: the peak of the teal curve (the illusion that the rival stays put) and the peak of the blue curve (the truth once they respond) are in different places. Click “keep reacting”: the two of you trade moves, 30 → 37.5 → 39.4 → 39.8 → … and stop at 40/40. In the bottom chart the two best-response curves cross exactly at (40, 40) — <strong>the equilibrium is not anyone's computed optimum; it is the one point where the two best responses lock into each other</strong>."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector(id);

  function paintDec() {
    $("#dvg-pd").textContent = f1(pD);
    $("#dvg-qd").textContent = f1(qDec(pD));
    const pi = piDec(pD);
    const el = $("#dvg-pid"); el.textContent = f1(pi); el.className = "v " + (Math.abs(pD - P_DEC) < 0.26 ? "pos" : "");
    const pill = $("#dvg-pd-pill");
    if (Math.abs(pD - P_DEC) < 0.26) { pill.className = "pill ok"; pill.textContent = T("已是最优", "At the optimum"); }
    else { pill.className = "pill bad"; pill.textContent = pD < P_DEC ? T("定低了：涨价能多赚", "Too low: raising price earns more") : T("定高了：降价能多赚", "Too high: cutting price earns more"); }
    const res = lineChart({ fns: [{ f: piDec, cls: "line" }], lo: 10, hi: 50, xlabel: T("我的价格 P", "My price P"), markerX: pD, markerLabel: T("我的价格", "my price"), forceZero: true, uid: "dvgdec", H: 220 });
    $("#dvg-chart-dec").innerHTML = chartBlock(res, [["var(--orange)", T("利润 (P − 10)(100 − 2P)，顶点在 P = 30", "Profit (P − 10)(100 − 2P), peak at P = 30")]]);
  }

  function paintGame() {
    pR = BR(pG);
    $("#dvg-pg").textContent = f1(pG);
    $("#dvg-pr").textContent = f2(pR);
    const real = piGame(pG, pR);
    $("#dvg-pig").textContent = f1(real);
    $("#dvg-pilead").textContent = f1(P_LEAD) + " → " + f1(PI_LEAD);
    $("#dvg-now").textContent = f1(real);
    $("#dvg-carry").textContent = f1(piGame(P_DEC, BR(P_DEC)));
    const frozen = pR;
    const res = lineChart({
      fns: [
        { f: (p) => piGame(p, frozen), cls: "line" },
        { f: (p) => piGame(p, BR(p)), cls: "line2" },
      ],
      lo: 20, hi: 60, xlabel: T("我的价格 Pᵢ", "My price Pᵢ"), markerX: pG, markerLabel: T("我的价格", "my price"), forceZero: true, uid: "dvggame", H: 220,
    });
    $("#dvg-chart-game").innerHTML = chartBlock(res, [
      ["var(--orange)", T("幻觉：对手价格钉在 " + f2(frozen) + " 不动（顶点 " + f2(BR(frozen)) + "）", "Illusion: rival pinned at " + f2(frozen) + " (peak at " + f2(BR(frozen)) + ")")],
      ["var(--blue)", T("真相：对手对每个价格都最优反应", "Truth: the rival best-responds to every price")],
    ]);
    // 最优反应曲线
    const br = lineChart({
      fns: [
        { f: (x) => BR(x), cls: "line" },
        { f: (x) => 4 * x - (100 + 2 * C), cls: "line2" },
      ],
      lo: 32, hi: 48, xlabel: T("我的价格 Pᵢ（纵轴：对手价格 Pⱼ）", "My price Pᵢ (y-axis: rival's price Pⱼ)"), markerX: pG, markerLabel: T("我现在", "me now"), uid: "dvgbr", W: 900, H: 260,
    });
    $("#dvg-chart-br").innerHTML = chartBlock(br, [
      ["var(--orange)", T("对手的最优反应 Pⱼ = 30 + Pᵢ/4", "Rival's best response Pⱼ = 30 + Pᵢ/4")],
      ["var(--blue)", T("我的最优反应 Pᵢ = 30 + Pⱼ/4", "My best response Pᵢ = 30 + Pⱼ/4")],
    ]);
  }

  function paintLog() {
    const box = $("#dvg-log");
    if (!rounds.length) { box.innerHTML = `<div>${T("还没有人反应。现在对手已经对你的价格作了最优反应；按按钮看你再反应、他再反应……会停在哪里。", "Nobody has reacted yet. The rival has already best-responded to your price; press a button to see where “you react, they react, …” ends up.")}</div>`; return; }
    const lines = rounds.map((r) => `<div class="${r.done ? "ok" : ""}">${T("第 ", "Round ")}${r.k}${T(" 轮：我看到对手在 ", ": seeing the rival at ")}${f2(r.seen)}${T("，我改到 ", ", I move to ")}<b>${f2(r.me)}</b>${T("；对手再反应到 ", "; the rival re-responds to ")}<b>${f2(r.rival)}</b>${T("；我的利润 ", "; my profit ")}${f1(r.pi)}${r.done ? T("——差距小于 0.01，谁也不想再动：这就是纳什均衡。", " — the gap is under 0.01, nobody wants to move: that is the Nash equilibrium.") : ""}</div>`);
    box.innerHTML = lines.join("");
  }

  function step() {
    const seen = pR;
    const me = BR(seen);
    const rival = BR(me);
    const k = rounds.length + 1;
    const done = Math.abs(me - pG) < 0.01 || k >= 12;
    pG = me; pR = rival;
    rounds.push({ k, seen, me, rival, pi: piGame(me, rival), done });
    $("#dvg-pg-in").value = Math.min(60, Math.max(20, Math.round(pG * 2) / 2));
    return done;
  }

  $("#dvg-pd-in").addEventListener("input", (e) => { pD = +e.target.value; paintDec(); });
  $("#dvg-pg-in").addEventListener("input", (e) => { pG = +e.target.value; rounds = []; paintGame(); paintLog(); });
  $("#dvg-one").addEventListener("click", () => { if (rounds.length && rounds[rounds.length - 1].done) return; step(); paintGame(); paintLog(); });
  $("#dvg-all").addEventListener("click", () => { if (rounds.length && rounds[rounds.length - 1].done) return; let guard = 0; while (!step() && guard++ < 20) {} paintGame(); paintLog(); });
  $("#dvg-reset").addEventListener("click", () => { pG = 30; rounds = []; $("#dvg-pg-in").value = 30; paintGame(); paintLog(); });

  paintDec();
  paintGame();
  paintLog();
}
