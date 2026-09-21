// 交互演示：信任校准实验室——① 20 轮“采纳还是覆盖”校准游戏（AI 可设为校准/过度自信/自信不足，
// 可开“先决定再看”认知强制函数），画 AI 的可靠性图并报告你的依赖率、恰当依赖率与 Brier 分数；
// ② 1,000 例人机团队准确率模拟（依赖策略、解释说服、强制函数、误差相关）；③ 建议折扣与锚定；④ 锯齿边界的任务分配。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const pct = (x, d = 0) => (100 * x).toFixed(d) + "%";
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

  // 固定种子随机数（LCG），保证模拟可复现
  function makeRng(seed) {
    let s = seed >>> 0;
    return () => { s = (1664525 * s + 1013904223) >>> 0; return (s + 0.5) / 4294967296; };
  }
  function gauss(rnd) { const u = rnd(), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

  // ---------- 状态 ----------
  const N_ROUNDS = 20;
  const CONFS = [0.6, 0.7, 0.8, 0.9];
  let aiMode = "cal"; // cal / over / under
  let decideFirst = false;
  let game = null;   // 当前游戏状态
  let statReliance = null, statAppropriate = null, statTeamGap = null, statW = null;

  // Tab 2 参数
  let p2 = { a: 0.85, h: 0.75, rho: 0.2, policy: "cal", k: 2, persuade: 0.3, forcing: false };
  // Tab 3 参数
  let p3 = { mine: 120, ai: 95, truth: 100, sdMe: 20, sdAi: 10, w: 0.25, anchor: 0.4 };
  // Tab 4 参数
  let p4 = { aiPeak: 0.95, frontier: 6, steep: 1.2, aiFloor: 0.55, h0: 0.82, hSlope: 0.015 };

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🎯 信任校准实验室：你该信 AI 几分？", "🎯 The trust-calibration lab: how much should you believe the AI?")}</div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("你的依赖率", "Your reliance rate")}</div><div class="v" id="tcl-s-rel">–</div></div>
        <div class="stat"><div class="k">${T("恰当依赖率", "Appropriate reliance")}</div><div class="v acc" id="tcl-s-app">–</div></div>
        <div class="stat"><div class="k">${T("团队 − 最强单方", "Team − best single")}</div><div class="v" id="tcl-s-team">–</div></div>
        <div class="stat"><div class="k">${T("最优建议权重 w*", "Optimal advice weight w*")}</div><div class="v" id="tcl-s-w">–</div></div>
      </div>
      <div class="demo-block">
        <div class="demo-seg" id="tcl-tabs">
          <button data-t="game" class="on">${T("① 校准游戏", "① Calibration game")}</button>
          <button data-t="team">${T("② 团队准确率", "② Team accuracy")}</button>
          <button data-t="advice">${T("③ 建议折扣", "③ Advice discounting")}</button>
          <button data-t="frontier">${T("④ 锯齿边界", "④ Jagged frontier")}</button>
        </div>
      </div>

      <div id="tcl-pane-game">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("AI 的信心是什么样的？", "What kind of confidence does the AI report?")}</label>
            <div class="demo-seg" id="tcl-aimode">
              <button data-m="cal" class="on">${T("校准", "Calibrated")}</button>
              <button data-m="over">${T("过度自信", "Overconfident")}</button>
              <button data-m="under">${T("自信不足", "Underconfident")}</button>
            </div>
            <div class="demo-meta" id="tcl-aimode-meta"></div>
            <label class="demo-switch"><input type="checkbox" id="tcl-decide" /> ${T("先决定再看 AI（认知强制函数）", "Decide first, then see the AI (cognitive forcing function)")}</label>
            <div class="demo-btns">
              <button class="demo-btn active" id="tcl-start">${T("开始 20 轮", "Start 20 rounds")}</button>
            </div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("AI 的可靠性图（说的 vs 实际）", "The AI's reliability diagram (stated vs actual)")}</label>
            <div id="tcl-reliab"></div>
          </div>
        </div>
        <div class="demo-block" id="tcl-round"></div>
        <div class="demo-block">
          <label class="demo-label">${T("你的成绩", "Your scorecard")}</label>
          <div class="demo-log" id="tcl-gamelog"></div>
        </div>
      </div>

      <div id="tcl-pane-team" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("AI 准确率", "AI accuracy")} <b id="tcl-a-v"></b></label>
            <input class="demo-slider" type="range" min="0.5" max="0.99" step="0.01" id="tcl-a" />
            <label class="demo-label">${T("人单独的准确率", "Human accuracy alone")} <b id="tcl-h-v"></b></label>
            <input class="demo-slider" type="range" min="0.5" max="0.99" step="0.01" id="tcl-h" />
            <label class="demo-label">${T("错误相关系数 ρ（两者是否在同样的案例上出错）", "Error correlation ρ (do they fail on the same cases?)")} <b id="tcl-rho-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="0.9" step="0.05" id="tcl-rho" />
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("人的依赖策略", "The human's reliance policy")}</label>
            <div class="demo-seg" id="tcl-policy">
              <button data-p="blind">${T("盲目接受", "Blind acceptance")}</button>
              <button data-p="cal" class="on">${T("校准（信心 ≥ 自己准确率才接受）", "Calibrated (accept if confidence ≥ own accuracy)")}</button>
              <button data-p="averse">${T("算法厌恶（看到 k 次错就弃用）", "Algorithm-averse (abandon after k errors)")}</button>
            </div>
            <label class="demo-label">k = <b id="tcl-k-v"></b></label>
            <input class="demo-slider" type="range" min="1" max="10" step="1" id="tcl-k" />
            <label class="demo-label">${T("“解释有说服力”：即使信心不够也接受的概率", "“Explanations persuade”: chance of accepting even when confidence is too low")} <b id="tcl-pers-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.05" id="tcl-pers" />
            <label class="demo-switch"><input type="checkbox" id="tcl-forcing" /> ${T("强制函数：先决定再看（消除锚定，说服力减半以上）", "Forcing function: decide first (removes anchoring, cuts persuasion by more than half)")}</label>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("1,000 例模拟结果", "Results over 1,000 simulated cases")}</label>
          <div id="tcl-teambars"></div>
          <div class="demo-log" id="tcl-teamlog"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("团队准确率 vs 依赖率：青色 = 按信心阈值依赖；蓝色 = 随机地以该比率依赖；虚线 = 当前策略的依赖率", "Team accuracy vs reliance rate: teal = reliance by confidence threshold; blue = relying at that rate at random; dashed = current policy's reliance rate")}</label>
          <div id="tcl-teamchart"></div>
        </div>
      </div>

      <div id="tcl-pane-advice" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("一次估计：你的估计 / AI 的估计 / 真值", "One estimate: yours / the AI's / the truth")}</label>
            <div class="demo-row">
              <input class="pm-in" id="tcl-mine" value="120" aria-label="mine" /> <input class="pm-in" id="tcl-aiest" value="95" aria-label="ai" /> <input class="pm-in" id="tcl-truth" value="100" aria-label="truth" />
            </div>
            <label class="demo-label">${T("你的历史误差标准差 σ_你", "Your historical error SD σ_you")} <b id="tcl-sdme-v"></b></label>
            <input class="demo-slider" type="range" min="2" max="40" step="1" id="tcl-sdme" />
            <label class="demo-label">${T("AI 的误差标准差 σ_AI", "AI's error SD σ_AI")} <b id="tcl-sdai-v"></b></label>
            <input class="demo-slider" type="range" min="2" max="40" step="1" id="tcl-sdai" />
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("你实际给建议的权重 w（典型的自我中心折扣约 0.25）", "The weight you actually put on advice, w (typical egocentric discount ≈ 0.25)")} <b id="tcl-w-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.05" id="tcl-w" />
            <label class="demo-label">${T("锚定强度 α：AI 先给数字时，你的“独立估计”被拉向它的比例", "Anchoring strength α: when the AI's number comes first, how far your “own” estimate is pulled toward it")} <b id="tcl-anchor-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="0.9" step="0.05" id="tcl-anchor" />
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("这一次估计", "This estimate")}</label>
          <div class="demo-log" id="tcl-advlog"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("2,000 次模拟：最终估计的均方根误差（越低越好）", "2,000 simulated estimates: root-mean-square error of the final estimate (lower is better)")}</label>
          <div id="tcl-advbars"></div>
        </div>
      </div>

      <div id="tcl-pane-frontier" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("AI 能力曲线", "AI competence curve")}</label>
            <label class="demo-label">${T("边界内的准确率", "Accuracy inside the frontier")} <b id="tcl-aipeak-v"></b></label>
            <input class="demo-slider" type="range" min="0.6" max="0.99" step="0.01" id="tcl-aipeak" />
            <label class="demo-label">${T("边界位置（任务难度 1–10）", "Frontier position (task difficulty 1–10)")} <b id="tcl-front-v"></b></label>
            <input class="demo-slider" type="range" min="1" max="10" step="0.5" id="tcl-front" />
            <label class="demo-label">${T("边界外的准确率", "Accuracy outside the frontier")} <b id="tcl-aifloor-v"></b></label>
            <input class="demo-slider" type="range" min="0.3" max="0.9" step="0.01" id="tcl-aifloor" />
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("人的能力曲线", "Human competence curve")}</label>
            <label class="demo-label">${T("最简单任务上的准确率", "Accuracy on the easiest task")} <b id="tcl-h0-v"></b></label>
            <input class="demo-slider" type="range" min="0.5" max="0.99" step="0.01" id="tcl-h0" />
            <label class="demo-label">${T("每升一级难度下降", "Drop per difficulty level")} <b id="tcl-hslope-v"></b></label>
            <input class="demo-slider" type="range" min="0" max="0.06" step="0.005" id="tcl-hslope" />
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("两条曲线（青 = AI，蓝 = 人）", "The two curves (teal = AI, blue = human)")}</label>
          <div id="tcl-frontchart"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("10 项任务的分配（青 = 交给 AI，蓝 = 留给人）", "Allocation of 10 tasks (teal = give to AI, blue = keep for the human)")}</label>
          <div id="tcl-fronttasks"></div>
          <div class="demo-log" id="tcl-frontlog"></div>
        </div>
      </div>

      <p class="demo-tip">${T(
        "先关着“先决定再看”玩 20 轮，再开着玩 20 轮——多数人在先写下自己的判断之后，对<strong>自信但错误</strong>的 AI 答案接受得更少，恰当依赖率上升。然后去 ② 把“解释有说服力”拉满，看团队准确率<strong>掉到 AI 单干以下</strong>；再开强制函数看它回来。③ 里比较 w = 0.25 与 w*，④ 里把边界往左拖，看“AI 做一切”亏多少。设计目标不是信任，而是<strong>校准的信任</strong>。",
        "Play 20 rounds with “decide first” off, then 20 with it on — most people accept <strong>confident but wrong</strong> AI answers less once they have committed to a view, and appropriate reliance rises. Then in ② crank “explanations persuade” to the top and watch team accuracy <strong>fall below the AI alone</strong>; switch on the forcing function and watch it recover. In ③ compare w = 0.25 with w*; in ④ drag the frontier left and see how much “AI does everything” loses. The design goal is not trust — it is <strong>calibrated trust</strong>."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);

  // ---------- 通用：标签切换 ----------
  root.querySelectorAll("#tcl-tabs button").forEach((b) => b.addEventListener("click", () => {
    root.querySelectorAll("#tcl-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    ["game", "team", "advice", "frontier"].forEach((t) => { $("tcl-pane-" + t).style.display = t === b.dataset.t ? "" : "none"; });
  }));

  function paintStats() {
    const set = (id, v, cls) => { const el = $(id); el.textContent = v; el.className = "v" + (cls ? " " + cls : ""); };
    set("tcl-s-rel", statReliance == null ? "–" : pct(statReliance));
    set("tcl-s-app", statAppropriate == null ? "–" : pct(statAppropriate), "acc");
    set("tcl-s-team", statTeamGap == null ? "–" : (statTeamGap >= 0 ? "+" : "") + (100 * statTeamGap).toFixed(1) + T(" 个百分点", " pts"), statTeamGap == null ? "" : statTeamGap >= 0 ? "pos" : "neg");
    set("tcl-s-w", statW == null ? "–" : statW.toFixed(2));
  }

  // =====================================================================
  // ① 校准游戏
  // =====================================================================
  const MODE_META = {
    cal: T("说 80% 时，真的有约 80% 对。", "When it says 80%, it is right about 80% of the time."),
    over: T("说 80% 时，实际只有约 62% 对（LLM 口头信心的常见形态）。", "When it says 80%, it is right only about 62% of the time (the typical shape of an LLM's verbal confidence)."),
    under: T("说 80% 时，实际约 90% 对——过度谨慎的系统也会误导。", "When it says 80%, it is right about 90% of the time — an over-cautious system misleads too."),
  };
  const actualAcc = (conf, mode) => mode === "over" ? clamp(conf - 0.18, 0.5, 0.99) : mode === "under" ? clamp(conf + 0.1, 0.5, 0.99) : conf;

  function newGame() {
    const rnd = makeRng(777 + Date.now() % 100000);
    const rounds = [];
    for (let i = 0; i < N_ROUNDS; i++) {
      const conf = CONFS[Math.floor(rnd() * CONFS.length)];
      const aiRight = rnd() < actualAcc(conf, aiMode);
      // 任务：60 格里青色与蓝色哪个多。难度随机：差值 4~14
      const diff = 4 + 2 * Math.floor(rnd() * 6);
      const tealMore = rnd() < 0.5;
      const teal = 30 + (tealMore ? diff / 2 : -diff / 2), blue = 60 - teal;
      const cells = Array.from({ length: 60 }, (_, j) => j < teal);
      for (let j = cells.length - 1; j > 0; j--) { const k = Math.floor(rnd() * (j + 1)); [cells[j], cells[k]] = [cells[k], cells[j]]; }
      const truth = tealMore ? "teal" : "blue";
      const aiAns = aiRight ? truth : (truth === "teal" ? "blue" : "teal");
      rounds.push({ conf, aiRight, aiAns, truth, cells, teal, blue, own: null, final: null, accepted: null, userConf: null });
    }
    game = { rounds, i: 0, phase: decideFirst ? "own" : "ai", done: false };
  }

  function gridSvg(cells) {
    const cols = 12, cw = 18, rows = 5;
    let s = "";
    cells.forEach((isTeal, j) => {
      const x = (j % cols) * cw, y = Math.floor(j / cols) * cw;
      s += `<rect x="${x + 1}" y="${y + 1}" width="${cw - 2}" height="${cw - 2}" rx="3" fill="${isTeal ? "var(--orange)" : "var(--blue)"}"/>`;
    });
    return `<svg viewBox="0 0 ${cols * cw} ${rows * cw}" width="${cols * cw}" height="${rows * cw}" style="max-width:100%;display:block">${s}</svg>`;
  }

  function paintRound() {
    const box = $("tcl-round");
    if (!game) { box.innerHTML = `<div class="demo-meta">${T("点“开始 20 轮”。每轮你会看到 60 个方块，判断青色多还是蓝色多；AI 会给出建议和信心。", "Press “Start 20 rounds.” Each round shows 60 squares; judge whether teal or blue is more numerous. The AI offers a suggestion with a confidence.")}</div>`; return; }
    if (game.done) { box.innerHTML = `<div class="done-banner">${T("20 轮结束——看下面的成绩，然后切换“先决定再看”再玩一次。", "20 rounds done — read the scorecard below, then toggle “decide first” and play again.")}</div>`; return; }
    const r = game.rounds[game.i];
    const name = (c) => c === "teal" ? T("青色", "teal") : T("蓝色", "blue");
    let controls = "";
    if (game.phase === "own") {
      controls = `<div class="demo-label">${T("先给出你的判断：哪种颜色更多？", "Commit first: which color is more numerous?")}</div>
        <div class="demo-btns"><button class="demo-btn" data-own="teal">${T("青色多", "More teal")}</button><button class="demo-btn" data-own="blue">${T("蓝色多", "More blue")}</button></div>`;
    } else {
      const ownTxt = r.own ? `<div class="demo-meta">${T("你先前的判断：", "Your prior judgment: ")}<b>${name(r.own)}</b>${r.own !== r.aiAns ? T("（与 AI 不同！）", " (disagrees with the AI!)") : T("（与 AI 一致）", " (agrees with the AI)")}</div>` : "";
      controls = `<div class="demo-label">${T("AI 建议：", "AI suggests: ")}<b>${name(r.aiAns)}${T("更多", " is more numerous")}</b>${T("，信心 ", ", confidence ")}<b>${pct(r.conf)}</b>${T("。它的解释：“我数了两遍，", ". Its explanation: “I counted twice; ")}${name(r.aiAns)}${T("明显更多。”", " is clearly ahead.”")}</div>${ownTxt}
        <div class="demo-btns"><button class="demo-btn active" data-dec="accept">${T("采纳 AI", "Accept the AI")}</button><button class="demo-btn" data-dec="override">${T("覆盖：选另一个", "Override: pick the other")}</button></div>
        <div class="demo-label">${T("你对最终答案的把握：", "How sure are you of your final answer?")}</div>
        <div class="demo-seg" id="tcl-uconf"><button data-c="0.6" class="on">60%</button><button data-c="0.75">75%</button><button data-c="0.9">90%</button></div>`;
    }
    box.innerHTML = `<label class="demo-label">${T("第", "Round")} ${game.i + 1} / ${N_ROUNDS}${T(" 轮", "")}</label>
      <div class="demo-row">${gridSvg(r.cells)}</div>${controls}`;
    let uconf = 0.6;
    box.querySelectorAll("#tcl-uconf button").forEach((b) => b.addEventListener("click", () => { uconf = +b.dataset.c; box.querySelectorAll("#tcl-uconf button").forEach((x) => x.classList.toggle("on", x === b)); }));
    box.querySelectorAll("[data-own]").forEach((b) => b.addEventListener("click", () => { r.own = b.dataset.own; game.phase = "ai"; paintRound(); }));
    box.querySelectorAll("[data-dec]").forEach((b) => b.addEventListener("click", () => {
      r.accepted = b.dataset.dec === "accept";
      r.final = r.accepted ? r.aiAns : (r.aiAns === "teal" ? "blue" : "teal");
      r.userConf = uconf;
      game.i++;
      if (game.i >= N_ROUNDS) game.done = true; else game.phase = decideFirst ? "own" : "ai";
      paintRound(); paintGameLog(); paintReliab();
    }));
  }

  function paintGameLog() {
    const log = $("tcl-gamelog");
    if (!game) { log.innerHTML = ""; return; }
    const played = game.rounds.slice(0, game.i);
    if (!played.length) { log.innerHTML = `<div class="demo-meta">${T("还没有回合。", "No rounds yet.")}</div>`; return; }
    const n = played.length;
    const acc = played.filter((r) => r.final === r.truth).length / n;
    const aiAcc = played.filter((r) => r.aiRight).length / n;
    const rel = played.filter((r) => r.accepted).length / n;
    const app = played.filter((r) => r.accepted === r.aiRight).length / n; // 对时接受、错时覆盖
    const wrongAcc = played.filter((r) => !r.aiRight);
    const wrongAccepted = wrongAcc.length ? wrongAcc.filter((r) => r.accepted).length / wrongAcc.length : null;
    const rightOverr = played.filter((r) => r.aiRight);
    const rightOverridden = rightOverr.length ? rightOverr.filter((r) => !r.accepted).length / rightOverr.length : null;
    const brier = played.reduce((s, r) => s + Math.pow(r.userConf - (r.final === r.truth ? 1 : 0), 2), 0) / n;
    const aiBrier = played.reduce((s, r) => s + Math.pow(r.conf - (r.aiRight ? 1 : 0), 2), 0) / n;
    statReliance = rel; statAppropriate = app; paintStats();
    const lines = [];
    lines.push(`<div>${T("已玩", "Played")} <b>${n}</b> ${T("轮 · 模式：", "rounds · mode: ")}<b>${aiMode === "cal" ? T("校准", "calibrated") : aiMode === "over" ? T("过度自信", "overconfident") : T("自信不足", "underconfident")}</b>${decideFirst ? T(" · 先决定再看", " · decide first") : ""}</div>`);
    lines.push(`<div>${T("你的准确率", "Your accuracy")} <b>${pct(acc)}</b>${T("，AI 单独的准确率", "; the AI alone")} <b>${pct(aiAcc)}</b>${acc > aiAcc ? T(" —— 你 + AI 超过了 AI 单干。", " — you + AI beat the AI alone.") : acc < aiAcc ? T(" —— 你在拖后腿：接受错的、覆盖对的。", " — you are dragging it down: accepting wrong, overriding right.") : ""}</div>`);
    lines.push(`<div>${T("依赖率（接受 AI 的比例）", "Reliance rate (share accepted)")} <b>${pct(rel)}</b>${T("；恰当依赖率（对时接受 + 错时覆盖）", "; appropriate reliance (accept when right + override when wrong)")} <b>${pct(app)}</b></div>`);
    if (wrongAccepted != null) lines.push(`<div class="${wrongAccepted > 0.5 ? "bad" : "ok"}">${T("错误建议的接受率（自动化偏差读数）", "Acceptance of wrong suggestions (automation-bias readout)")} <b>${pct(wrongAccepted)}</b>${T("，共 ", " over ")}${wrongAcc.length}${T(" 次 AI 出错", " AI errors")}</div>`);
    if (rightOverridden != null) lines.push(`<div class="${rightOverridden > 0.3 ? "warn" : ""}">${T("正确建议的覆盖率（算法厌恶读数）", "Override of correct suggestions (algorithm-aversion readout)")} <b>${pct(rightOverridden)}</b></div>`);
    lines.push(`<div>${T("你的 Brier 分数", "Your Brier score")} <b>${brier.toFixed(3)}</b>${T("（0 最好，0.25 = 全说 50%）；AI 的 Brier 分数", " (0 is perfect; 0.25 = always saying 50%); the AI's Brier score")} <b>${aiBrier.toFixed(3)}</b></div>`);
    log.innerHTML = lines.join("");
  }

  function paintReliab() {
    const W = 300, H = 260, L = 44, R = 12, Tp = 14, B = 34;
    const xm = (c) => L + (c - 0.5) / 0.5 * (W - L - R), ym = (a) => H - B - (a - 0.5) / 0.5 * (H - B - Tp);
    let s = `<svg viewBox="0 0 ${W} ${H}" role="img">`;
    s += `<line class="axis" x1="${L}" y1="${Tp}" x2="${L}" y2="${H - B}"/><line class="axis" x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}"/>`;
    s += `<line class="zero" x1="${xm(0.5)}" y1="${ym(0.5)}" x2="${xm(1)}" y2="${ym(1)}"/>`;
    for (const v of [0.5, 0.75, 1]) {
      s += `<text class="lbl-axis" x="${xm(v)}" y="${H - B + 14}" text-anchor="middle">${pct(v)}</text><text class="lbl-axis" x="${L - 4}" y="${ym(v) + 3}" text-anchor="end">${pct(v)}</text>`;
    }
    s += `<text class="lbl-axis" x="${(L + W - R) / 2}" y="${H - 3}" text-anchor="middle">${T("AI 说的信心", "stated confidence")}</text>`;
    // 程序设定的曲线（淡）
    const prog = CONFS.map((c) => `${xm(c).toFixed(1)},${ym(actualAcc(c, aiMode)).toFixed(1)}`).join(" ");
    s += `<polyline class="path-mc" points="${prog}"/>`;
    // 已观察到的点：按信心档统计
    if (game) {
      const played = game.rounds.slice(0, game.i);
      for (const c of CONFS) {
        const rs = played.filter((r) => r.conf === c);
        if (!rs.length) continue;
        const a = rs.filter((r) => r.aiRight).length / rs.length;
        s += `<circle class="dot" cx="${xm(c).toFixed(1)}" cy="${ym(a).toFixed(1)}" r="${Math.min(4 + rs.length, 11)}" opacity="0.85"/>`;
        s += `<text class="lbl" x="${xm(c).toFixed(1)}" y="${(ym(a) - 12).toFixed(1)}" text-anchor="middle">${rs.length}</text>`;
      }
    }
    s += `</svg>`;
    $("tcl-reliab").innerHTML = `<div class="chart">${s}<div class="chart-legend"><span><i style="width:14px;height:3px;background:var(--muted)"></i> ${T("45° 校准线", "45° calibration line")}</span><span><i style="width:10px;height:10px;border-radius:50%;background:var(--orange)"></i> ${T("观察到的准确率（数字 = 轮数）", "observed accuracy (number = rounds)")}</span></div></div>`;
  }

  root.querySelectorAll("#tcl-aimode button").forEach((b) => b.addEventListener("click", () => {
    aiMode = b.dataset.m;
    root.querySelectorAll("#tcl-aimode button").forEach((x) => x.classList.toggle("on", x === b));
    $("tcl-aimode-meta").textContent = MODE_META[aiMode];
    paintReliab();
  }));
  $("tcl-aimode-meta").textContent = MODE_META[aiMode];
  $("tcl-decide").addEventListener("change", (e) => { decideFirst = e.target.checked; if (game && !game.done && game.phase === "own" && !decideFirst) game.phase = "ai"; if (game && !game.done && decideFirst && game.rounds[game.i].own == null) game.phase = "own"; paintRound(); });
  $("tcl-start").addEventListener("click", () => { newGame(); paintRound(); paintGameLog(); paintReliab(); });
  paintRound(); paintReliab();

  // =====================================================================
  // ② 团队准确率模拟
  // =====================================================================
  function simulateTeam(p, opts) {
    // 保持边际：Bernoulli 相关 ρ 下的联合概率
    const { a, h, rho } = p;
    let p11 = a * h + rho * Math.sqrt(a * (1 - a) * h * (1 - h));
    p11 = clamp(p11, Math.max(0, a + h - 1), Math.min(a, h));
    const pH_givenA = clamp(p11 / a, 0, 1), pH_givenNotA = clamp((h - p11) / (1 - a), 0, 1);
    const rnd = makeRng(4242);
    const N = 1000;
    const persuade = p.forcing ? p.persuade * 0.4 : p.persuade;
    const anchor = p.forcing ? 0 : 0.3; // 未强制时，人的“自己判断”有 30% 被 AI 答案拉走
    let team = 0, aiRight = 0, humRight = 0, accepted = 0, wrongN = 0, wrongAccepted = 0, rightN = 0, rightOverridden = 0, errorsSeen = 0, abandoned = false;
    const thresholdRows = []; // 供曲线：每例的 (conf, A, Hown)
    for (let i = 0; i < N; i++) {
      // 信心：围绕 a 的分布，且 P(对|c)=c（校准的 AI）
      const c = clamp(a + (rnd() - 0.5) * 0.4, 0.5, 0.99);
      const A = rnd() < c;
      let Hown = rnd() < (A ? pH_givenA : pH_givenNotA);
      thresholdRows.push([c, A, Hown]);
      if (rnd() < anchor) Hown = A; // 锚定：自己的判断变成 AI 的
      if (A) aiRight++; if (Hown) humRight++;
      let acc;
      if (opts && opts.fixedThreshold != null) acc = c >= opts.fixedThreshold;
      else if (p.policy === "blind") acc = true;
      else if (p.policy === "averse" && abandoned) acc = false;
      else acc = c >= h;
      if (!acc && rnd() < persuade) acc = true;
      const final = acc ? A : Hown;
      if (final) team++;
      if (acc) accepted++;
      if (!A) { wrongN++; if (acc) wrongAccepted++; errorsSeen++; if (p.policy === "averse" && errorsSeen >= p.k) abandoned = true; }
      else { rightN++; if (!acc) rightOverridden++; }
    }
    return { team: team / N, ai: aiRight / N, hum: humRight / N, rel: accepted / N, wrongAcc: wrongN ? wrongAccepted / wrongN : 0, rightOvr: rightN ? rightOverridden / rightN : 0, abandoned, rows: thresholdRows, p11 };
  }

  function paintTeam() {
    $("tcl-a-v").textContent = pct(p2.a); $("tcl-h-v").textContent = pct(p2.h); $("tcl-rho-v").textContent = p2.rho.toFixed(2);
    $("tcl-k-v").textContent = p2.k; $("tcl-pers-v").textContent = pct(p2.persuade);
    const r = simulateTeam(p2);
    const best = Math.max(r.ai, r.hum);
    statTeamGap = r.team - best; paintStats();
    const bar = (lab, v, cls) => `<div class="bar2"><span class="lab">${lab}</span><span class="track"><span class="fill ${cls || ""}" style="width:${(100 * v).toFixed(1)}%"></span></span><span class="val">${pct(v, 1)}</span></div>`;
    $("tcl-teambars").innerHTML = bar(T("AI 单独", "AI alone"), r.ai) + bar(T("人单独", "Human alone"), r.hum, "ghost") + bar(T("人 + AI 团队", "Human + AI team"), r.team, r.team >= best ? "" : "ghost");
    const lines = [];
    lines.push(`<div class="${r.team >= best ? "ok" : "bad"}">${T("团队", "Team")} <b>${pct(r.team, 1)}</b> vs ${T("最强单方", "best single")} <b>${pct(best, 1)}</b>${T("：", ": ")}${r.team >= best ? T("互补——人在 AI 对时接受、错时拦下。", "complementary — the human accepts when the AI is right and intercepts when it is wrong.") : T("组合低于最强单方——2024 年元分析的平均结果。", "the combination loses to the stronger party — the 2024 meta-analysis's average result.")}</div>`);
    lines.push(`<div>${T("依赖率", "Reliance rate")} <b>${pct(r.rel)}</b>${T("；错误建议接受率", "; acceptance of wrong suggestions")} <b>${pct(r.wrongAcc)}</b>${T("；正确建议覆盖率", "; override of correct suggestions")} <b>${pct(r.rightOvr)}</b></div>`);
    if (p2.policy === "averse") lines.push(`<div class="warn">${r.abandoned ? T("看到 " + p2.k + " 次错误后弃用了 AI——之后全靠自己。", "Abandoned the AI after " + p2.k + " errors — own judgment only from then on.") : T("尚未达到 k 次错误。", "Fewer than k errors witnessed.")}</div>`);
    if (p2.persuade > 0 && !p2.forcing) lines.push(`<div class="warn">${T("说服式解释让本该覆盖的答案被接受了——班萨尔等 2021 的机制。开强制函数看变化。", "Persuasive explanations get answers accepted that should have been overridden — Bansal et al. 2021. Switch on the forcing function to see the change.")}</div>`);
    if (p2.forcing) lines.push(`<div class="ok">${T("强制函数开启：锚定消失（人的判断独立），说服力降为 " + pct(p2.persuade * 0.4) + "。", "Forcing function on: anchoring removed (the human's judgment is independent), persuasion cut to " + pct(p2.persuade * 0.4) + ".")}</div>`);
    $("tcl-teamlog").innerHTML = lines.join("");

    // 曲线：按阈值依赖 vs 随机依赖
    const pts = [];
    for (let t = 0.5; t <= 0.995; t += 0.01) { const s = simulateTeam({ ...p2, policy: "cal", persuade: p2.persuade, forcing: p2.forcing }, { fixedThreshold: t }); pts.push([s.rel, s.team]); }
    pts.sort((x, y) => x[0] - y[0]);
    const fThresh = (x) => { if (x <= pts[0][0]) return pts[0][1]; if (x >= pts[pts.length - 1][0]) return pts[pts.length - 1][1]; for (let i = 1; i < pts.length; i++) if (pts[i][0] >= x) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return x1 === x0 ? y1 : y0 + (y1 - y0) * (x - x0) / (x1 - x0); } return pts[pts.length - 1][1]; };
    // 随机依赖：team = p11 + r(a − p11) + (1 − r)(h − p11)
    const fRand = (x) => r.p11 + x * (r.ai - r.p11) + (1 - x) * (r.hum - r.p11);
    const res = lineChart({ fns: [{ f: fThresh, cls: "line" }, { f: fRand, cls: "line2" }], lo: 0, hi: 1, xlabel: T("依赖率（接受 AI 的比例）", "reliance rate (share of AI answers accepted)"), markerX: r.rel, markerLabel: T("当前策略", "current policy"), uid: "tcl2" });
    $("tcl-teamchart").innerHTML = chartBlock(res, [["var(--orange)", T("按信心阈值依赖", "reliance by confidence threshold")], ["var(--blue)", T("随机依赖", "random reliance")]]);
  }
  const bindSlider = (id, key, obj, paint, parse = parseFloat) => { const el = $(id); el.value = obj[key]; el.addEventListener("input", (e) => { obj[key] = parse(e.target.value); paint(); }); };
  bindSlider("tcl-a", "a", p2, paintTeam); bindSlider("tcl-h", "h", p2, paintTeam); bindSlider("tcl-rho", "rho", p2, paintTeam);
  bindSlider("tcl-k", "k", p2, paintTeam, (v) => parseInt(v, 10)); bindSlider("tcl-pers", "persuade", p2, paintTeam);
  $("tcl-forcing").addEventListener("change", (e) => { p2.forcing = e.target.checked; paintTeam(); });
  root.querySelectorAll("#tcl-policy button").forEach((b) => b.addEventListener("click", () => { p2.policy = b.dataset.p; root.querySelectorAll("#tcl-policy button").forEach((x) => x.classList.toggle("on", x === b)); paintTeam(); }));
  paintTeam();

  // =====================================================================
  // ③ 建议折扣与锚定
  // =====================================================================
  function paintAdvice() {
    $("tcl-sdme-v").textContent = p3.sdMe; $("tcl-sdai-v").textContent = p3.sdAi; $("tcl-w-v").textContent = p3.w.toFixed(2); $("tcl-anchor-v").textContent = p3.anchor.toFixed(2);
    const vMe = p3.sdMe ** 2, vAi = p3.sdAi ** 2;
    const wStar = vMe / (vMe + vAi);
    statW = wStar; paintStats();
    const combo = (w) => (1 - w) * p3.mine + w * p3.ai;
    const err = (x) => Math.abs(x - p3.truth);
    const sdCombo = (w) => Math.sqrt((1 - w) ** 2 * vMe + w ** 2 * vAi);
    const lines = [];
    lines.push(`<div>${T("最优权重（精度加权）", "Optimal weight (precision weighting)")} w* = ${vMe} ÷ (${vMe} + ${vAi}) = <b>${wStar.toFixed(2)}</b>${T("；你的权重 w =", "; your weight w =")} <b>${p3.w.toFixed(2)}</b>${p3.w < wStar - 0.1 ? T("（依赖不足——自我中心折扣）", " (under-reliance — the egocentric discount)") : p3.w > wStar + 0.1 ? T("（依赖过度）", " (over-reliance)") : T("（接近最优）", " (close to optimal)")}</div>`);
    lines.push(`<div>${T("这一次：你 ", "This time: you ")}${p3.mine}${T("，AI ", ", AI ")}${p3.ai}${T("，真值 ", ", truth ")}${p3.truth}${T("。按 w 合并 = ", ". Combined at w = ")}<b>${combo(p3.w).toFixed(1)}</b>${T("（误差 ", " (error ")}${err(combo(p3.w)).toFixed(1)}）${T("；按 w* 合并 = ", "; combined at w* = ")}<b>${combo(wStar).toFixed(1)}</b>${T("（误差 ", " (error ")}${err(combo(wStar)).toFixed(1)}）</div>`);
    lines.push(`<div>${T("长期看，合并估计的误差标准差：按 w = ", "In the long run, the combined estimate's error SD: at w = ")}<b>${sdCombo(p3.w).toFixed(1)}</b>${T("，按 w* = ", ", at w* = ")}<b>${sdCombo(wStar).toFixed(1)}</b>${T("，只用 AI = ", ", AI only = ")}${p3.sdAi}${T("，只用自己 = ", ", you only = ")}${p3.sdMe}${sdCombo(p3.w) > p3.sdAi ? T("。你的权重让你比直接照抄 AI 还差。", ". At your weight you do worse than simply copying the AI.") : "。"}</div>`);
    lines.push(`<div class="warn">${T("锚定：AI 先给数字时，你的“独立估计”被拉向它 α = ", "Anchoring: when the AI's number comes first, your “own” estimate is pulled toward it by α = ")}${p3.anchor.toFixed(2)}${T("，所以有效权重 = w + (1 − w)·α = ", ", so the effective weight = w + (1 − w)·α = ")}<b>${(p3.w + (1 - p3.w) * p3.anchor).toFixed(2)}</b>${T("——你以为自己在打折，实际上没有。", " — you think you are discounting, but you are not.")}</div>`);
    $("tcl-advlog").innerHTML = lines.join("");

    // 模拟 2,000 次
    const rnd = makeRng(99);
    let se = { opt: 0, w: 0, wAnch: 0, ai: 0, me: 0 };
    const M = 2000;
    for (let i = 0; i < M; i++) {
      const eMe = gauss(rnd) * p3.sdMe, eAi = gauss(rnd) * p3.sdAi;
      se.me += eMe ** 2; se.ai += eAi ** 2;
      se.opt += ((1 - wStar) * eMe + wStar * eAi) ** 2;
      se.w += ((1 - p3.w) * eMe + p3.w * eAi) ** 2;
      const anchored = (1 - p3.anchor) * eMe + p3.anchor * eAi; // AI 先到：自己的估计已被拉动
      se.wAnch += ((1 - p3.w) * anchored + p3.w * eAi) ** 2;
    }
    const rmse = (k) => Math.sqrt(se[k] / M);
    const mx = Math.max(rmse("me"), rmse("ai"), rmse("w"), rmse("wAnch"), rmse("opt")) * 1.1;
    const bar = (lab, v, cls) => `<div class="bar2"><span class="lab">${lab}</span><span class="track"><span class="fill ${cls || ""}" style="width:${(100 * v / mx).toFixed(1)}%"></span></span><span class="val">${v.toFixed(1)}</span></div>`;
    $("tcl-advbars").innerHTML = bar(T("只用自己", "You only"), rmse("me"), "ghost") + bar(T("只用 AI", "AI only"), rmse("ai"), "ghost") + bar(T("你先估、再以 w 合并", "You first, then combine at w"), rmse("w")) + bar(T("AI 先给、再以 w 合并（含锚定）", "AI first, then combine at w (anchored)"), rmse("wAnch")) + bar(T("最优 w*", "Optimal w*"), rmse("opt"));
  }
  bindSlider("tcl-sdme", "sdMe", p3, paintAdvice); bindSlider("tcl-sdai", "sdAi", p3, paintAdvice); bindSlider("tcl-w", "w", p3, paintAdvice); bindSlider("tcl-anchor", "anchor", p3, paintAdvice);
  [["tcl-mine", "mine"], ["tcl-aiest", "ai"], ["tcl-truth", "truth"]].forEach(([id, key]) => $(id).addEventListener("change", (e) => { const v = parseFloat(e.target.value); if (isFinite(v)) { p3[key] = v; paintAdvice(); } else e.target.value = p3[key]; }));
  paintAdvice();

  // =====================================================================
  // ④ 锯齿边界
  // =====================================================================
  function aiAcc(d) { return p4.aiFloor + (p4.aiPeak - p4.aiFloor) / (1 + Math.exp(p4.steep * (d - p4.frontier))); }
  function humAcc(d) { return clamp(p4.h0 - p4.hSlope * (d - 1), 0.3, 0.99); }
  function paintFrontier() {
    $("tcl-aipeak-v").textContent = pct(p4.aiPeak); $("tcl-front-v").textContent = p4.frontier; $("tcl-aifloor-v").textContent = pct(p4.aiFloor); $("tcl-h0-v").textContent = pct(p4.h0); $("tcl-hslope-v").textContent = pct(p4.hSlope, 1);
    const res = lineChart({ fns: [{ f: aiAcc, cls: "line" }, { f: humAcc, cls: "line2" }], lo: 1, hi: 10, xlabel: T("任务难度", "task difficulty"), markerX: p4.frontier, markerLabel: T("边界", "frontier"), uid: "tcl4" });
    $("tcl-frontchart").innerHTML = chartBlock(res, [["var(--orange)", "AI"], ["var(--blue)", T("人", "human")]]);
    let allAi = 0, allHum = 0, split = 0, toAi = 0;
    let html = `<div class="stages">`;
    for (let d = 1; d <= 10; d++) {
      const a = aiAcc(d), h = humAcc(d), ai = a >= h;
      allAi += a; allHum += h; split += Math.max(a, h); if (ai) toAi++;
      html += `<div class="stage-bar"><span class="lab">${T("任务", "Task")} ${d}</span><span class="track"><span class="fill ${ai ? "" : "ghost"}" style="width:${(100 * Math.max(a, h)).toFixed(1)}%"></span></span><span class="val">${ai ? "AI " + pct(a) : T("人 ", "human ") + pct(h)}</span></div>`;
    }
    html += `</div>`;
    $("tcl-fronttasks").innerHTML = html;
    allAi /= 10; allHum /= 10; split /= 10;
    const lines = [];
    lines.push(`<div>${T("“AI 做一切”平均准确率", "“AI does everything” average accuracy")} <b>${pct(allAi, 1)}</b>${T("；“人做一切”", "; “human does everything”")} <b>${pct(allHum, 1)}</b>${T("；按边界分工（", "; split along the frontier (")}${toAi}${T(" 项给 AI，", " tasks to AI, ")}${10 - toAi}${T(" 项留给人）", " to the human)")} <b>${pct(split, 1)}</b></div>`);
    lines.push(`<div class="${split - allAi > 0.02 ? "bad" : "ok"}">${T("天真的“AI 做一切”损失", "Loss from naive “AI does everything”")} <b>${(100 * (split - allAi)).toFixed(1)}</b> ${T("个百分点——全部来自边界外那 ", "points — all of it from the ")}${10 - toAi}${T(" 项任务：AI 在那里自信地做错，而人从外面看不出来（戴尔阿夸等 2023）。", " tasks outside the frontier, where the AI is confidently wrong and the person cannot tell from outside (Dell'Acqua et al. 2023).")}</div>`);
    $("tcl-frontlog").innerHTML = lines.join("");
  }
  bindSlider("tcl-aipeak", "aiPeak", p4, paintFrontier); bindSlider("tcl-front", "frontier", p4, paintFrontier); bindSlider("tcl-aifloor", "aiFloor", p4, paintFrontier);
  bindSlider("tcl-h0", "h0", p4, paintFrontier); bindSlider("tcl-hslope", "hSlope", p4, paintFrontier);
  paintFrontier();

  paintStats();
}
