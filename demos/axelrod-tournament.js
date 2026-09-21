// 交互演示：阿克塞尔罗德锦标赛引擎——真正的循环赛重复囚徒困境。十种策略（历史的函数）两两对战，
// 可调每场轮数、噪声 ε、参赛池与 T/R/P/S；“进化 30 代”按复制者动态更新份额；“单场追踪”看一次失误后的回声战与修复。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 可复现的伪随机数（每次运行换种子） ----------
  let seed = 20240401;
  let rngState = seed;
  const rng = () => {
    rngState |= 0; rngState = (rngState + 0x6D2B79F5) | 0;
    let t = Math.imul(rngState ^ (rngState >>> 15), 1 | rngState);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  // ---------- 策略：fn(me, opp, st) → "C" | "D"；me/opp 是本场双方的实际动作序列，st 是本场私有状态 ----------
  const G_DEFAULT = 1 / 3;
  const STRATS = [
    { id: "allc",   short: "ALL-C",  name: T("永远合作", "Always cooperate"), nice: true,
      fn: () => "C" },
    { id: "alld",   short: "ALL-D",  name: T("永远背叛", "Always defect"), nice: false,
      fn: () => "D" },
    { id: "tft",    short: "TFT",    name: T("以牙还牙", "Tit for tat"), nice: true,
      fn: (me, opp) => (opp.length ? opp[opp.length - 1] : "C") },
    { id: "gtft",   short: "GTFT",   name: T("宽容的以牙还牙（g = 1/3）", "Generous tit for tat (g = 1/3)"), nice: true,
      fn: (me, opp) => (!opp.length || opp[opp.length - 1] === "C") ? "C" : (rng() < G_DEFAULT ? "C" : "D") },
    { id: "ctft",   short: "CTFT",   name: T("悔过的以牙还牙", "Contrite tit for tat"), nice: true,
      fn: (me, opp, st) => {
        if (st.meBad) return "C";                    // 我处于“坏名声”：认罚，不回敬
        if (opp.length && opp[opp.length - 1] === "D" && st.oppBad) return "D"; // 对方无故背叛：回敬
        return "C";
      },
      after: (me, opp, st) => {                     // 用公开历史更新双方名声（standing）
        const myMove = me[me.length - 1], oppMove = opp[opp.length - 1];
        const meWasBad = st.meBad, oppWasBad = st.oppBad;
        if (myMove === "D" && !oppWasBad) st.meBad = true; else if (myMove === "C") st.meBad = false;
        if (oppMove === "D" && !meWasBad) st.oppBad = true; else if (oppMove === "C") st.oppBad = false;
      } },
    { id: "tf2t",   short: "TF2T",   name: T("两牙还牙（连背叛两次才报复）", "Tit for two tats"), nice: true,
      fn: (me, opp) => (opp.length >= 2 && opp[opp.length - 1] === "D" && opp[opp.length - 2] === "D") ? "D" : "C" },
    { id: "grim",   short: "Grim",   name: T("冷酷触发", "Grim trigger"), nice: true,
      fn: (me, opp, st) => { if (opp.length && opp[opp.length - 1] === "D") st.trig = true; return st.trig ? "D" : "C"; } },
    { id: "pavlov", short: "Pavlov", name: T("巴甫洛夫（赢则守、输则变）", "Pavlov (win-stay, lose-shift)"), nice: true,
      fn: (me, opp, st, pay) => {
        if (!me.length) return "C";
        const a = me[me.length - 1], b = opp[opp.length - 1];
        const got = a === "C" ? (b === "C" ? pay.R : pay.S) : (b === "C" ? pay.T : pay.P);
        return got >= pay.R ? a : (a === "C" ? "D" : "C");
      } },
    { id: "random", short: "Random", name: T("随机（各 50%）", "Random (50/50)"), nice: false,
      fn: () => (rng() < 0.5 ? "C" : "D") },
    { id: "stft",   short: "STFT",   name: T("多疑的以牙还牙（先背叛）", "Suspicious tit for tat (defects first)"), nice: false,
      fn: (me, opp) => (opp.length ? opp[opp.length - 1] : "D") },
  ];
  const byId = Object.fromEntries(STRATS.map((s) => [s.id, s]));

  // ---------- 参数 ----------
  let pool = new Set(["allc", "alld", "tft", "gtft", "tf2t", "grim", "pavlov", "random", "stft"]);
  let rounds = 200;
  let eps = 0;
  const pay = { T: 5, R: 3, P: 1, S: 0 };
  let lastResult = null;   // { ids, M, avg, coop }
  let tracePair = "tft";

  // ---------- 一场对局 ----------
  function playMatch(sa, sb, n, noise, forceErr) {
    const A = [], B = [];
    const stA = {}, stB = {};
    let scoreA = 0, scoreB = 0, coops = 0;
    for (let r = 0; r < n; r++) {
      let a = sa.fn(A, B, stA, pay), b = sb.fn(B, A, stB, pay);
      if (noise > 0) { if (rng() < noise) a = a === "C" ? "D" : "C"; if (rng() < noise) b = b === "C" ? "D" : "C"; }
      if (forceErr && r === forceErr.round) { if (forceErr.who === "A") a = "D"; else b = "D"; }
      A.push(a); B.push(b);
      if (sa.after) sa.after(A, B, stA); if (sb.after) sb.after(B, A, stB);
      if (a === "C") coops++; if (b === "C") coops++;
      if (a === "C" && b === "C") { scoreA += pay.R; scoreB += pay.R; }
      else if (a === "D" && b === "D") { scoreA += pay.P; scoreB += pay.P; }
      else if (a === "D") { scoreA += pay.T; scoreB += pay.S; }
      else { scoreA += pay.S; scoreB += pay.T; }
    }
    return { A, B, scoreA, scoreB, coops };
  }

  // ---------- 循环赛（含与自身副本对打） ----------
  function tournament() {
    const ids = STRATS.map((s) => s.id).filter((id) => pool.has(id));
    const k = ids.length;
    const M = ids.map(() => ids.map(() => 0));
    const reps = eps > 0 ? 4 : 1; // 有噪声时重复几场取平均，减少运气成分
    let totalC = 0, totalMoves = 0;
    for (let i = 0; i < k; i++) for (let j = i; j < k; j++) {
      let sa = 0, sb = 0;
      for (let rep = 0; rep < reps; rep++) {
        const m = playMatch(byId[ids[i]], byId[ids[j]], rounds, eps, null);
        sa += m.scoreA; sb += m.scoreB; totalC += m.coops; totalMoves += 2 * rounds;
      }
      if (i === j) M[i][i] = (sa + sb) / (2 * rounds * reps);
      else { M[i][j] = sa / (rounds * reps); M[j][i] = sb / (rounds * reps); }
    }
    const avg = ids.map((_, i) => M[i].reduce((a, b) => a + b, 0) / k);
    lastResult = { ids, M, avg, coop: totalC / totalMoves };
    return lastResult;
  }

  // ---------- 复制者动态 ----------
  function evolve(res, gens) {
    const k = res.ids.length;
    let x = new Array(k).fill(1 / k);
    const hist = [x.slice()];
    let domGen = null;
    for (let g = 1; g <= gens; g++) {
      const f = x.map((_, i) => res.M[i].reduce((acc, mij, j) => acc + mij * x[j], 0));
      const fbar = f.reduce((acc, fi, i) => acc + fi * x[i], 0);
      x = x.map((xi, i) => (fbar > 0 ? xi * f[i] / fbar : xi));
      hist.push(x.slice());
      if (domGen === null && Math.max(...x) >= 0.5) domGen = g;
    }
    return { hist, final: x, domGen };
  }

  // ---------- 界面 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🏆 阿克塞尔罗德锦标赛：谁来参赛、有没有噪声，决定谁赢", "🏆 Axelrod's tournament: who enters, and how noisy the world is, decides who wins")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("参赛策略（点击加入/移出）", "Entrants (click to add or remove)")}</label>
        <div class="demo-btns" id="ax-pool">
          ${STRATS.map((s) => `<button class="demo-btn ${pool.has(s.id) ? "active" : ""}" data-s="${s.id}" title="${s.name}">${s.short}${T("：", ": ")}${s.name}</button>`).join("")}
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("每场轮数 =", "Rounds per match =")} <b id="ax-rounds-v">${rounds}</b></label>
          <input class="demo-slider" type="range" min="50" max="500" step="10" value="${rounds}" id="ax-rounds" />
          <label class="demo-label" style="margin-top:10px">${T("噪声 ε（每轮手滑、做出相反动作的概率）=", "Noise ε (probability each round that a move slips to its opposite) =")} <b id="ax-eps-v">${eps.toFixed(3)}</b></label>
          <input class="demo-slider" type="range" min="0" max="0.1" step="0.005" value="${eps}" id="ax-eps" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("收益（行：我；列：对方；只填我的收益）", "Payoffs (row: me; column: them; my payoff only)")}</label>
          <table class="pm">
            <tr><th></th><th>${T("对方合作", "They cooperate")}</th><th>${T("对方背叛", "They defect")}</th></tr>
            <tr><th>${T("我合作", "I cooperate")}</th><td>R = <input class="pm-in" data-k="R" value="${pay.R}" /></td><td>S = <input class="pm-in" data-k="S" value="${pay.S}" /></td></tr>
            <tr><th>${T("我背叛", "I defect")}</th><td>T = <input class="pm-in" data-k="T" value="${pay.T}" /></td><td>P = <input class="pm-in" data-k="P" value="${pay.P}" /></td></tr>
          </table>
          <div class="demo-out-sm" id="ax-paynote"></div>
        </div>
      </div>
      <div class="demo-btns">
        <button class="demo-btn" id="ax-run">${T("▶ 跑一届锦标赛", "▶ Run tournament")}</button>
        <button class="demo-btn" id="ax-evolve">${T("🧬 进化 30 代", "🧬 Evolve 30 generations")}</button>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("冠军", "Winner")}</div><div class="v acc" id="ax-winner">–</div></div>
        <div class="stat"><div class="k">${T("冠军每轮均分", "Winner's score per round")}</div><div class="v" id="ax-score">–</div></div>
        <div class="stat"><div class="k">${T("全场合作率", "Cooperation rate")}</div><div class="v" id="ax-coop">–</div></div>
        <div class="stat"><div class="k">${T("多少代后有人过半", "Generations to majority")}</div><div class="v" id="ax-dom">–</div></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("排名：每轮平均得分（含与自身副本对打）", "Ranking: average score per round (including a match against its own copy)")}</label>
        <div id="ax-bars"><div class="demo-out-sm">${T("点“跑一届锦标赛”。", "Press “Run tournament.”")}</div></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("对战矩阵：行策略对列策略的每轮均分", "Head-to-head matrix: row strategy's score per round against column strategy")}</label>
        <div id="ax-matrix" style="overflow-x:auto"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("生态演化：份额按得分繁殖（虚线框 = 起始份额）", "Ecological evolution: shares reproduce in proportion to score (dashed box = starting share)")}</label>
        <div id="ax-evo"><div class="demo-out-sm">${T("点“进化 30 代”。", "Press “Evolve 30 generations.”")}</div></div>
        <div class="demo-log" id="ax-evolog" style="margin-top:8px"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("单场追踪：同一策略互打 12 轮，A 在第 4 轮被强制手滑（背叛）", "Trace one match: a strategy against itself for 12 rounds, with A forced to slip (defect) in round 4")}</label>
        <div class="demo-seg" id="ax-trace-seg">
          ${["tft", "gtft", "ctft", "pavlov", "grim"].map((id) => `<button data-t="${id}" class="${id === tracePair ? "on" : ""}">${byId[id].short}</button>`).join("")}
        </div>
        <div id="ax-trace"></div>
      </div>
      <p class="demo-tip">${T(
        "先用 ε = 0 跑一届：以牙还牙（TFT）在任何一场里都赢不了对手，却排在前列。把 ε 拖到 0.05 再跑：TFT 掉下来，宽容的 GTFT、悔过的 CTFT 与巴甫洛夫升上去——单场追踪里能看到原因：一次手滑后 TFT 陷入回声战，其他三个几轮就修好。然后把 ALL-C 移出参赛池、或只留 ALL-C / ALL-D / TFT 三个：排名跟着换——没有哪个策略对所有对手池都最优。最后点“进化 30 代”，看 ALL-D 先吃掉 ALL-C、再自己饿死。",
        "Run once with ε = 0: tit for tat (TFT) never beats anyone in a single match, yet finishes near the top. Drag ε to 0.05 and run again: TFT drops while generous GTFT, contrite CTFT and Pavlov rise — the trace panel shows why: after one slip TFT falls into an echo war, the other three repair it within a few rounds. Then remove ALL-C from the pool, or keep only ALL-C / ALL-D / TFT: the ranking changes — no strategy is best against every pool. Finally press “Evolve 30 generations” and watch ALL-D eat ALL-C first, then starve."
      )}</p>
    </div>`;

  const $ = (sel) => root.querySelector(sel);
  const fmt = (x) => (Math.round(x * 100) / 100).toFixed(2);

  function payNote() {
    const isPD = pay.T > pay.R && pay.R > pay.P && pay.P > pay.S;
    const el = $("#ax-paynote");
    if (isPD) el.innerHTML = T("T > R > P > S：这是囚徒困境。", "T > R > P > S: this is a prisoner's dilemma.") + (2 * pay.R > pay.T + pay.S ? T(" 且 2R > T + S。", " And 2R > T + S.") : T(" 但 2R ≤ T + S：轮流背叛比一直合作还好，锦标赛里“轮换者”会占便宜。", " But 2R ≤ T + S: alternating exploitation beats steady cooperation, so alternators gain an edge."));
    else el.innerHTML = `<span style="color:var(--red)">${T("不满足 T > R > P > S——这不是囚徒困境，结果会很不一样。", "T > R > P > S fails — this is not a prisoner's dilemma, and the results will look very different.")}</span>`;
  }

  function paintBars(res) {
    const order = res.ids.map((id, i) => i).sort((a, b) => res.avg[b] - res.avg[a]);
    const max = Math.max(...res.avg, 0.01);
    const bars = order.map((i, rank) => {
      const id = res.ids[i], s = byId[id];
      const color = rank === 0 ? "var(--orange)" : (s.nice ? "var(--blue)" : "var(--red)");
      return `<div class="bar2"><div class="lab" title="${s.name}">${rank + 1}. ${s.short}</div><div class="track"><div class="fill" style="width:${(100 * res.avg[i] / max).toFixed(1)}%;background:${color}"></div></div><div class="val">${fmt(res.avg[i])}</div></div>`;
    }).join("");
    $("#ax-bars").innerHTML = bars + `<div class="demo-out-sm">${T("蓝 = 善良策略（不先背叛），红 = 不善良，青 = 冠军。", "Blue = nice (never defects first), red = not nice, teal = winner.")}</div>`;
    const w = order[0];
    $("#ax-winner").textContent = byId[res.ids[w]].short;
    $("#ax-score").textContent = fmt(res.avg[w]);
    $("#ax-coop").textContent = (100 * res.coop).toFixed(0) + "%";
  }

  function paintMatrix(res) {
    const k = res.ids.length;
    const best = res.avg.indexOf(Math.max(...res.avg));
    let h = `<table class="pm"><tr><th></th>${res.ids.map((id) => `<th>${byId[id].short}</th>`).join("")}<th>${T("均分", "Avg")}</th></tr>`;
    for (let i = 0; i < k; i++) {
      h += `<tr><th>${byId[res.ids[i]].short}</th>`;
      for (let j = 0; j < k; j++) {
        const v = res.M[i][j];
        const cls = v > res.M[j][i] + 1e-9 ? "" : (v < res.M[j][i] - 1e-9 ? "" : "");
        h += `<td class="${cls}" style="font-size:12.5px;padding:6px 8px;min-width:48px;${v >= pay.R - 1e-9 ? "background:var(--green-soft)" : (v <= pay.P + 1e-9 ? "background:var(--red-soft)" : "")}">${fmt(v)}</td>`;
      }
      h += `<td class="${i === best ? "hl" : ""}" style="font-size:12.5px;padding:6px 8px">${fmt(res.avg[i])}</td></tr>`;
    }
    h += `</table><div class="demo-out-sm">${T("绿底 ≥ R（互相合作水平），红底 ≤ P（互相背叛水平）。看 TFT 那一行：它从没有一格高于对手的对应格，却一行都不差。", "Green ≥ R (mutual-cooperation level), red ≤ P (mutual-defection level). Look at the TFT row: it never scores above the mirror cell of its opponent, yet the whole row stays high.")}</div>`;
    $("#ax-matrix").innerHTML = h;
  }

  function paintEvolution(res, ev) {
    const k = res.ids.length;
    const order = res.ids.map((_, i) => i).sort((a, b) => ev.final[b] - ev.final[a]);
    const start = 1 / k;
    const bars = order.map((i) => {
      const s = byId[res.ids[i]];
      const pct = 100 * ev.final[i];
      return `<div class="stage-bar"><div class="lab" title="${s.name}">${s.short}</div><div class="track"><div class="fill" style="width:${pct.toFixed(1)}%;background:${s.nice ? "var(--orange)" : "var(--red)"}"></div><div class="fill ghost" style="width:${(100 * start).toFixed(1)}%"></div></div><div class="val">${pct.toFixed(1)}%</div></div>`;
    }).join("");
    $("#ax-evo").innerHTML = `<div class="stages">${bars}</div>`;
    const lines = [];
    for (const g of [0, 5, 10, 20, 30]) {
      const x = ev.hist[g];
      const top = x.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]).slice(0, 3);
      lines.push(`<div>${T("第", "Gen")} ${g} ${T("代", "")}${T("：", ": ")}${top.map(([v, i]) => byId[res.ids[i]].short + " " + (100 * v).toFixed(0) + "%").join(T("，", ", "))}</div>`);
    }
    const dom = order[0];
    lines.push(`<div class="${byId[res.ids[dom]].nice ? "ok" : "bad"}">${T("30 代后占主导：", "Dominant after 30 generations: ")}<b>${byId[res.ids[dom]].name}</b> (${(100 * ev.final[dom]).toFixed(1)}%)${ev.domGen ? T("，第 " + ev.domGen + " 代首次过半。", " — first majority at generation " + ev.domGen + ".") : T("，30 代内没有策略过半。", " — no strategy reached a majority within 30 generations.")}</div>`);
    if (res.ids.includes("alld") && res.ids.includes("allc")) {
      const iD = res.ids.indexOf("alld"), iC = res.ids.indexOf("allc");
      const peakD = Math.max(...ev.hist.map((x) => x[iD]));
      const peakGen = ev.hist.findIndex((x) => x[iD] === peakD);
      lines.push(`<div class="warn">${T("ALL-D 的份额在第", "ALL-D's share peaks at generation")} ${peakGen} ${T("代达到峰值", "with")} ${(100 * peakD).toFixed(0)}%${T("，此时 ALL-C 只剩", ", by which time ALL-C is down to")} ${(100 * ev.hist[peakGen][iC]).toFixed(0)}%${T("——吃掉食物之后，背叛者自己饿死。", " — having eaten its food, the defector starves.")}</div>`);
    }
    $("#ax-evolog").innerHTML = lines.join("");
    $("#ax-dom").textContent = ev.domGen ? String(ev.domGen) : "–";
  }

  function paintTrace() {
    const s = byId[tracePair];
    const saved = rngState; rngState = 777; // 追踪面板固定种子，便于反复比较
    const m = playMatch(s, s, 12, 0, { round: 3, who: "A" });
    rngState = saved;
    const cell = (mv, r) => `<div class="strip-cell ${r === 3 ? "on" : (mv === "C" ? "win" : "lose")}" title="${T("第", "Round")} ${r + 1}${T("：", ": ")}${mv === "C" ? T("合作", "cooperate") : T("背叛", "defect")}${r === 3 ? T("（手滑）", " (slip)") : ""}"></div>`;
    const rowPay = m.A.map((a, r) => { const b = m.B[r]; return a === "C" ? (b === "C" ? pay.R + "," + pay.R : pay.S + "," + pay.T) : (b === "C" ? pay.T + "," + pay.S : pay.P + "," + pay.P); });
    // 修复用了几轮：从第 5 轮起第一次连续两轮双方都合作
    let fixed = null;
    for (let r = 4; r < 11; r++) if (m.A[r] === "C" && m.B[r] === "C" && m.A[r + 1] === "C" && m.B[r + 1] === "C") { fixed = r - 3; break; }
    const avgAfter = (m.scoreA + m.scoreB) / 2 / 12;
    $("#ax-trace").innerHTML = `
      <div style="display:flex;gap:8px;align-items:center;margin-top:8px"><span style="width:20px;font-size:12px;color:var(--muted)">A</span><div class="strip" style="margin:0">${m.A.map(cell).join("")}</div></div>
      <div style="display:flex;gap:8px;align-items:center"><span style="width:20px;font-size:12px;color:var(--muted)">B</span><div class="strip" style="margin:0">${m.B.map((mv, r) => `<div class="strip-cell ${mv === "C" ? "win" : "lose"}"></div>`).join("")}</div></div>
      <div class="demo-out">A: ${m.A.join(" ")}<br>B: ${m.B.join(" ")}<br>${T("得分", "pay")}: ${rowPay.join("  ")}</div>
      <div class="demo-log">
        <div>${T("绿 = 合作，红 = 背叛，青 = 第 4 轮的强制手滑。", "Green = cooperate, red = defect, teal = the forced slip in round 4.")}</div>
        <div class="${fixed === null ? "bad" : "ok"}">${fixed === null
          ? T("12 轮内没有恢复到连续的互相合作——", "No return to sustained mutual cooperation within 12 rounds — ") + (tracePair === "tft" ? T("A 回敬 B、B 回敬 A，回声战永不结束。", "A punishes B, B punishes A, and the echo never ends.") : T("一次失误变成了永久的互相背叛。", "one slip became permanent mutual defection."))
          : T("失误后 " + fixed + " 轮回到互相合作。", "Back to mutual cooperation " + fixed + " round(s) after the slip.")}</div>
        <div>${T("这 12 轮的人均每轮得分：", "Average score per round over these 12 rounds: ")}<b>${fmt(avgAfter)}</b>${T("（无失误时为 " + pay.R + "）。", " (it would be " + pay.R + " with no slip).")}</div>
      </div>`;
  }

  // ---------- 事件 ----------
  root.querySelectorAll("#ax-pool [data-s]").forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.s;
    if (pool.has(id)) { if (pool.size <= 2) return; pool.delete(id); } else pool.add(id);
    b.classList.toggle("active", pool.has(id));
  }));
  $("#ax-rounds").addEventListener("input", (e) => { rounds = +e.target.value; $("#ax-rounds-v").textContent = rounds; });
  $("#ax-eps").addEventListener("input", (e) => { eps = +e.target.value; $("#ax-eps-v").textContent = eps.toFixed(3); });
  root.querySelectorAll(".pm-in[data-k]").forEach((inp) => inp.addEventListener("change", () => {
    const v = parseFloat(inp.value);
    if (!isFinite(v)) { inp.value = pay[inp.dataset.k]; return; }
    pay[inp.dataset.k] = v; payNote(); paintTrace();
  }));
  $("#ax-run").addEventListener("click", () => {
    seed += 1; rngState = seed;
    const res = tournament();
    paintBars(res); paintMatrix(res);
    $("#ax-dom").textContent = "–";
    $("#ax-evo").innerHTML = `<div class="demo-out-sm">${T("点“进化 30 代”，用这届的对战矩阵繁殖。", "Press “Evolve 30 generations” to breed from this tournament's matrix.")}</div>`;
    $("#ax-evolog").innerHTML = "";
  });
  $("#ax-evolve").addEventListener("click", () => {
    if (!lastResult || lastResult.ids.length !== pool.size || !lastResult.ids.every((id) => pool.has(id))) {
      seed += 1; rngState = seed; const res = tournament(); paintBars(res); paintMatrix(res);
    }
    const ev = evolve(lastResult, 30);
    paintEvolution(lastResult, ev);
  });
  root.querySelectorAll("#ax-trace-seg button").forEach((b) => b.addEventListener("click", () => {
    tracePair = b.dataset.t;
    root.querySelectorAll("#ax-trace-seg button").forEach((x) => x.classList.toggle("on", x === b));
    paintTrace();
  }));

  payNote();
  paintTrace();
}
