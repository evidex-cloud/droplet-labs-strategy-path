// 交互演示：聚焦点实验室——三个小实验。
// (1) 城里碰头：5×5 地图，100 个模拟路人按“显眼度权重”挑格子；你点一格，看和陌生人碰上的概率；拖“跟随显眼度”滑块看协调概率怎么涨。
// (2) 猜数字 1–10：示意性的人类分布，点一个数看你的期望匹配率。
// (3) 标准之战：两家公司选 A/B，可编辑收益矩阵 + 安装基础滑块 + 信念滑块 + “公开宣布”按钮，实时算最优反应与翻转门槛。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const fmt = (x) => (Number.isInteger(x) ? String(x) : x.toFixed(2).replace(/\.?0+$/, ""));
  const pct = (x) => (x * 100).toFixed(x * 100 >= 10 ? 0 : 1) + "%";

  // ---------- 实验 1：城里碰头 ----------
  const N = 5;
  const landmarks = {
    "2,2": { name: T("中央车站", "Central Station"), w: 8 },
    "0,4": { name: T("钟楼", "Clock tower"), w: 4 },
    "3,0": { name: T("喷泉公园", "Fountain park"), w: 3 },
    "4,3": { name: T("码头", "Pier"), w: 2 },
    "1,1": { name: T("老桥", "Old bridge"), w: 2 },
  };
  const cellWeight = (r, c) => (landmarks[r + "," + c] ? landmarks[r + "," + c].w : 1);
  let alpha = 1;      // 跟随显眼度的程度：0 = 均匀
  let pick = null;    // 用户选中的格子 "r,c"
  let seed = 7;       // 抽样种子（“重新抽 100 人”会变）

  function rng(s) { // mulberry32
    let a = s >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function cityDist() {
    const w = [];
    let sum = 0;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const v = Math.pow(cellWeight(r, c), alpha); w.push(v); sum += v; }
    return w.map((v) => v / sum);
  }
  function cityCounts(p) {
    const counts = new Array(N * N).fill(0);
    const rand = rng(seed);
    for (let i = 0; i < 100; i++) {
      let u = rand(), k = 0;
      while (k < p.length - 1 && u > p[k]) { u -= p[k]; k++; }
      counts[k]++;
    }
    return counts;
  }

  // ---------- 实验 2：猜数字 ----------
  const numDist = [0.20, 0.05, 0.10, 0.04, 0.09, 0.04, 0.28, 0.04, 0.04, 0.12]; // 1..10，示意分布
  let numPick = null;

  // ---------- 实验 3：标准之战 ----------
  // m[r*2+c] = [firm1, firm2]；行 = 公司 1 选 A/B，列 = 公司 2 选 A/B
  let m = [[3, 3], [0, 0], [0, 0], [4, 4]];
  let s = 0.4;   // 已有用户中站在 A 的份额
  let q = 0.5;   // 每家公司相信“对方选 A”的概率
  let k = 6;     // 网络价值权重
  let announced = false;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🎯 聚焦点实验室：默契从哪里来", "🎯 The focal-point lab: where tacit agreement comes from")}</div>

      <div class="demo-block">
        <label class="demo-label">${T("实验 ① 城里碰头：你和一个陌生人要在这座城里碰面，无法联系。点一个格子。", "Experiment ① Meet in the city: you and a stranger must meet somewhere in this town, with no way to communicate. Click a cell.")}</label>
        <div id="fp-grid" style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:10px 0"></div>
        <label class="demo-label">${T("人们跟随“显眼度”的程度（0 = 完全均匀地乱挑）=", "How strongly people follow salience (0 = pick uniformly at random) =")} <b id="fp-alpha">${alpha.toFixed(1)}</b></label>
        <input class="demo-slider" type="range" min="0" max="3" step="0.1" value="${alpha}" id="fp-alpha-in" />
        <div class="demo-btns"><button class="demo-btn" id="fp-resample">${T("重新抽 100 个路人", "Redraw 100 passers-by")}</button></div>
        <div class="stat-row">
          <div class="stat"><div class="k">${T("你选的格子：与陌生人碰上的概率", "Your cell: chance of meeting a stranger")}</div><div class="v acc" id="fp-mine">–</div></div>
          <div class="stat"><div class="k">${T("100 人样本里站在你格子的人数", "Passers-by in your cell (of 100)")}</div><div class="v" id="fp-mine-n">–</div></div>
          <div class="stat"><div class="k">${T("两个陌生人碰上的概率 Σp²", "Two strangers meet: Σp²")}</div><div class="v" id="fp-pop">–</div></div>
          <div class="stat"><div class="k">${T("完全乱挑时的基准", "Uniform-random baseline")}</div><div class="v" id="fp-base">4%</div></div>
        </div>
        <div class="demo-log" id="fp-city-log"></div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("实验 ② 猜数字：和一个陌生人各写一个 1–10 的整数，写得一样才有奖。你写几？", "Experiment ② Pick a number: you and a stranger each write an integer from 1 to 10 and are paid only if you match. Which do you write?")}</label>
        <div class="demo-btns" id="fp-nums"></div>
        <div id="fp-bars"></div>
        <div class="stat-row">
          <div class="stat"><div class="k">${T("你的期望匹配率", "Your expected match rate")}</div><div class="v acc" id="fp-num-mine">–</div></div>
          <div class="stat"><div class="k">${T("两个陌生人匹配的概率 Σp²", "Two strangers match: Σp²")}</div><div class="v" id="fp-num-pop">–</div></div>
          <div class="stat"><div class="k">${T("完全乱写时的基准", "Uniform-random baseline")}</div><div class="v">10%</div></div>
        </div>
        <div class="demo-meta">${T("分布为示意（大致对应“7 与 1 最显眼”的常见结果），不来自某一项具体研究；不同人群的分布不同。", "Illustrative distribution (roughly the familiar “7 and 1 stand out” pattern), not taken from a specific study; different populations differ.")}</div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("实验 ③ 标准之战：两家公司各选接口标准 A 或 B（前一个数是公司 1 的收益，后一个是公司 2 的；可直接改）", "Experiment ③ Standards war: two firms each pick connector A or B (first number is firm 1's payoff, second is firm 2's; edit freely)")}</label>
        <div class="demo-grid">
          <div>
            <div id="fp-matrix"></div>
            <div class="pm-legend"><span><i style="background:var(--blue)"></i>${T("公司 1 的最优反应（给定信念 q 与份额 s）", "Firm 1's best response (given belief q and share s)")}</span><span><i style="background:var(--red)"></i>${T("公司 2 的最优反应", "Firm 2's best response")}</span></div>
          </div>
          <div>
            <label class="demo-label">${T("已有用户中站在 A 这边的份额 s =", "Share of existing users already on A, s =")} <b id="fp-s">${s.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.01" value="${s}" id="fp-s-in" />
            <label class="demo-label">${T("每家公司相信“对方选 A”的概率 q =", "Each firm's belief that the other picks A, q =")} <b id="fp-q">${q.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.01" value="${q}" id="fp-q-in" />
            <label class="demo-label">${T("网络价值权重 k（选 A 额外得 k·s，选 B 额外得 k·(1−s)）=", "Network weight k (A adds k·s, B adds k·(1−s)) =")} <b id="fp-k">${k}</b></label>
            <input class="demo-slider" type="range" min="0" max="12" step="0.5" value="${k}" id="fp-k-in" />
            <div class="demo-btns"><button class="demo-btn" id="fp-announce">${T("📣 公开宣布“我们全面转向 A”（把 q 推到 0.9）", "📣 Public announcement: “we are going all-in on A” (sets q to 0.9)")}</button><button class="demo-btn" id="fp-reset">${T("重置", "Reset")}</button></div>
          </div>
        </div>
        <div class="stat-row">
          <div class="stat"><div class="k">${T("两家落在同一标准的概率（各按 q 行动）", "Chance both land on the same standard (each acting on q)")}</div><div class="v" id="fp-coord">–</div></div>
          <div class="stat"><div class="k">${T("公司 1 最优反应的期望收益", "Firm 1's expected payoff at its best response")}</div><div class="v acc" id="fp-ev">–</div></div>
          <div class="stat"><div class="k">${T("翻转门槛：B 无望当 s ≥", "Tipping threshold: B is hopeless once s ≥")}</div><div class="v pos" id="fp-tipA">–</div></div>
          <div class="stat"><div class="k">${T("翻转门槛：A 无望当 s ≤", "Tipping threshold: A is hopeless once s ≤")}</div><div class="v neg" id="fp-tipB">–</div></div>
        </div>
        <div class="demo-log" id="fp-std-log"></div>
      </div>

      <p class="demo-tip">${T(
        "看什么：实验 ① 里<strong>收益矩阵一直没变</strong>（碰上得 1，没碰上得 0），可协调概率随着“跟随显眼度”滑块从 4% 一路涨——协调靠的是共享的显眼度，不是收益。把滑块拉到 0，中央车站和任何一个空格子没有区别。实验 ③ 里先把 s 慢慢拉高，找到 B 变得毫无希望的那个份额（默认参数下约 0.83）；再把 s 放回 0.4，按“公开宣布”：安装基础一点没动，最优反应却翻了——中间那段的均衡由预期决定。",
        "What to look for: in experiment ① <strong>the payoff matrix never changes</strong> (meet = 1, miss = 0), yet the coordination probability climbs from 4% as you raise the salience slider — coordination comes from shared salience, not from payoffs. Drag it to 0 and Central Station is no better than an empty block. In experiment ③, raise s slowly and find the installed-base share at which B becomes hopeless (about 0.83 with the default numbers); then put s back to 0.4 and press the announcement: the installed base has not moved, but the best responses flip — in the middle region, expectations decide."
      )}</p>
    </div>`;

  // ---------- 实验 1 渲染 ----------
  function paintCity() {
    const p = cityDist();
    const counts = cityCounts(p);
    const grid = root.querySelector("#fp-grid");
    const maxP = Math.max(...p);
    let html = "";
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      const key = r + "," + c, i = r * N + c;
      const lm = landmarks[key];
      const fillPct = Math.round((p[i] / maxP) * 100);
      html += `<button class="demo-btn ${pick === key ? "active" : ""}" data-cell="${key}" style="padding:7px 4px;min-height:58px;line-height:1.25;background:linear-gradient(to top, var(--orange-soft) ${fillPct}%, transparent ${fillPct}%)"><div style="font-size:12px;font-weight:${lm ? 700 : 400};color:${lm ? "var(--ink)" : "var(--muted)"}">${lm ? lm.name : "·"}</div><div style="font-size:11px;color:var(--muted)">${counts[i]}${T(" 人 · ", " · ")}${pct(p[i])}</div></button>`;
    }
    grid.innerHTML = html;
    grid.querySelectorAll("[data-cell]").forEach((b) => b.addEventListener("click", () => { pick = b.dataset.cell; paintCity(); }));

    const pop = p.reduce((a, v) => a + v * v, 0);
    root.querySelector("#fp-alpha").textContent = alpha.toFixed(1);
    root.querySelector("#fp-pop").textContent = pct(pop);
    root.querySelector("#fp-base").textContent = pct(1 / (N * N));
    const mine = root.querySelector("#fp-mine"), mineN = root.querySelector("#fp-mine-n");
    const log = root.querySelector("#fp-city-log");
    const lines = [];
    if (pick) {
      const [r, c] = pick.split(",").map(Number);
      const i = r * N + c;
      mine.textContent = pct(p[i]);
      mineN.textContent = String(counts[i]);
      const best = p.indexOf(maxP);
      if (alpha === 0) lines.push(`<div class="warn">${T("显眼度被关掉了：25 个格子一模一样，你选哪里都只有 4% ——纯理论看到的正是这个世界：所有均衡对称，无法选择。", "Salience is switched off: all 25 cells are identical and any pick gives you 4% — this is the world pure theory sees: symmetric equilibria, no way to choose.")}</div>`);
      else if (i === best) lines.push(`<div class="ok">${T("你选了最显眼的格子——这就是聚焦点。注意：收益矩阵没变，涨的是“别人也会想到这里”的概率。", "You picked the most salient cell — that is the focal point. Note the payoff matrix has not changed; what rose is the chance that others think of the same place.")}</div>`);
      else lines.push(`<div class="bad">${T("这里不是最显眼的格子。最显眼的是", "This is not the most salient cell. The most salient is")} <b>${landmarks[Math.floor(best / N) + "," + (best % N)].name}</b>${T("（", " (")}${pct(maxP)}${T("）。选它能把你的碰面概率提高到那个数——协调靠的是猜“别人觉得什么显眼”，不是自己喜欢哪里。", "). Picking it lifts your chance to that number — coordination is guessing what others find salient, not choosing what you like.")}</div>`);
    } else {
      mine.textContent = "–"; mineN.textContent = "–";
      lines.push(`<div>${T("点一个格子。格子里的数字是 100 个模拟路人里有多少人会去那里，以及精确的概率。", "Click a cell. Each cell shows how many of 100 simulated passers-by go there, and the exact probability.")}</div>`);
    }
    lines.push(`<div>${T("两个陌生人碰上的概率是各格概率的平方和 Σp² = ", "Two strangers meet with probability equal to the sum of squared cell probabilities, Σp² = ")}<b>${pct(pop)}</b>${T("；完全乱挑时是 1/25 = 4%。", "; with uniform picking it is 1/25 = 4%.")}</div>`);
    log.innerHTML = lines.join("");
  }

  // ---------- 实验 2 渲染 ----------
  function paintNums() {
    const btns = root.querySelector("#fp-nums");
    btns.innerHTML = numDist.map((_, i) => `<button class="demo-btn ${numPick === i ? "active" : ""}" data-num="${i}" style="min-width:42px">${i + 1}</button>`).join("");
    btns.querySelectorAll("[data-num]").forEach((b) => b.addEventListener("click", () => { numPick = +b.dataset.num; paintNums(); }));
    const maxP = Math.max(...numDist);
    root.querySelector("#fp-bars").innerHTML = numDist.map((p, i) => `<div class="bar2"><div class="lab">${T("写 ", "Write ")}${i + 1}</div><div class="track"><div class="fill" style="width:${(p / maxP) * 100}%;background:${numPick === i ? "var(--orange)" : "var(--blue)"}"></div></div><div class="val">${pct(p)}</div></div>`).join("");
    const pop = numDist.reduce((a, v) => a + v * v, 0);
    root.querySelector("#fp-num-pop").textContent = pct(pop);
    root.querySelector("#fp-num-mine").textContent = numPick === null ? "–" : pct(numDist[numPick]);
  }

  // ---------- 实验 3 计算与渲染 ----------
  const P1 = (r, c) => m[r * 2 + c][0], P2 = (r, c) => m[r * 2 + c][1];
  function solveStd() {
    // 公司 1：行；相信公司 2 选 A（列 0）的概率 q
    const u1A = q * P1(0, 0) + (1 - q) * P1(0, 1) + k * s;
    const u1B = q * P1(1, 0) + (1 - q) * P1(1, 1) + k * (1 - s);
    // 公司 2：列；相信公司 1 选 A（行 0）的概率 q
    const u2A = q * P2(0, 0) + (1 - q) * P2(1, 0) + k * s;
    const u2B = q * P2(0, 1) + (1 - q) * P2(1, 1) + k * (1 - s);
    // 翻转门槛：A 占优（即使对方选 B 也选 A）需要 P(A,B) + k s > P(B,B) + k(1−s)
    const tipA = (firm) => {
      const gain = firm === 1 ? P1(1, 1) - P1(0, 1) : P2(1, 1) - P2(1, 0);
      return k > 0 ? (gain + k) / (2 * k) : (gain < 0 ? -Infinity : Infinity);
    };
    // A 无望（即使对方选 A 也选 B）需要 P(A,A) + k s < P(B,A) + k(1−s)
    const tipB = (firm) => {
      const gain = firm === 1 ? P1(1, 0) - P1(0, 0) : P2(0, 1) - P2(0, 0);
      return k > 0 ? (gain + k) / (2 * k) : (gain > 0 ? Infinity : -Infinity);
    };
    return { u1A, u1B, u2A, u2B, sA: Math.max(tipA(1), tipA(2)), sB: Math.min(tipB(1), tipB(2)) };
  }

  function paintMatrix(r) {
    const br1 = r.u1A === r.u1B ? [true, true] : [r.u1A > r.u1B, r.u1B > r.u1A];
    const br2 = r.u2A === r.u2B ? [true, true] : [r.u2A > r.u2B, r.u2B > r.u2A];
    const cell = (ri, ci) => {
      const cls = [br1[ri] && br2[ci] ? "hl" : "", br1[ri] ? "br" : "", br2[ci] ? "br2" : ""].join(" ");
      return `<td class="${cls}"><input class="pm-in" data-r="${ri}" data-c="${ci}" data-p="0" value="${fmt(P1(ri, ci))}" aria-label="firm 1 payoff" />, <input class="pm-in" data-r="${ri}" data-c="${ci}" data-p="1" value="${fmt(P2(ri, ci))}" aria-label="firm 2 payoff" /></td>`;
    };
    root.querySelector("#fp-matrix").innerHTML = `<table class="pm">
      <tr><th></th><th><span class="p2">${T("公司 2", "Firm 2")}</span>: A</th><th><span class="p2">${T("公司 2", "Firm 2")}</span>: B</th></tr>
      <tr><th><span class="p1">${T("公司 1", "Firm 1")}</span>: A</th>${cell(0, 0)}${cell(0, 1)}</tr>
      <tr><th><span class="p1">${T("公司 1", "Firm 1")}</span>: B</th>${cell(1, 0)}${cell(1, 1)}</tr>
    </table>`;
    root.querySelectorAll("#fp-matrix input").forEach((inp) => {
      inp.addEventListener("change", () => {
        const v = parseFloat(inp.value);
        if (!isFinite(v)) { inp.value = fmt(m[+inp.dataset.r * 2 + +inp.dataset.c][+inp.dataset.p]); return; }
        m[+inp.dataset.r * 2 + +inp.dataset.c][+inp.dataset.p] = v;
        paintStd();
      });
    });
  }

  function paintStd() {
    const r = solveStd();
    paintMatrix(r);
    root.querySelector("#fp-s").textContent = s.toFixed(2);
    root.querySelector("#fp-q").textContent = q.toFixed(2);
    root.querySelector("#fp-k").textContent = fmt(k);
    const c1 = r.u1A > r.u1B ? "A" : r.u1A < r.u1B ? "B" : T("A 或 B（无差异）", "A or B (indifferent)");
    const c2 = r.u2A > r.u2B ? "A" : r.u2A < r.u2B ? "B" : T("A 或 B（无差异）", "A or B (indifferent)");
    root.querySelector("#fp-coord").textContent = pct(q * q + (1 - q) * (1 - q));
    root.querySelector("#fp-ev").textContent = fmt(Math.max(r.u1A, r.u1B));
    const showS = (v) => (v === Infinity ? T("永不", "never") : v === -Infinity ? T("总是", "always") : v > 1 ? T("> 1（永不）", "> 1 (never)") : v < 0 ? T("< 0（总是）", "< 0 (always)") : v.toFixed(2));
    root.querySelector("#fp-tipA").textContent = showS(r.sA);
    root.querySelector("#fp-tipB").textContent = showS(r.sB);

    const lines = [];
    lines.push(`<div>${T("公司 1：选 A 的期望收益", "Firm 1: expected payoff from A")} = <b>${fmt(r.u1A)}</b>${T("，选 B = ", ", from B = ")}<b>${fmt(r.u1B)}</b> → ${T("最优反应", "best response")} <b>${c1}</b>${T("。公司 2：A = ", ". Firm 2: A = ")}<b>${fmt(r.u2A)}</b>${T("，B = ", ", B = ")}<b>${fmt(r.u2B)}</b> → <b>${c2}</b>${T("。", ".")}</div>`);
    let regime;
    if (s >= r.sA) regime = `<div class="ok">${T("s 已过翻转门槛：无论对方怎么选、无论信念 q 是多少，两家都该选 A——B 毫无希望，就算它技术更好。", "s is past the tipping threshold: whatever the other firm does and whatever q is, both should pick A — B is hopeless, even if it is the better technology.")}</div>`;
    else if (s <= r.sB) regime = `<div class="bad">${T("s 太低：无论对方怎么选，两家都该选 B——A 毫无希望。安装基础压过了一切。", "s is too low: whatever the other firm does, both should pick B — A is hopeless. The installed base overrides everything.")}</div>`;
    else regime = `<div class="warn">${T("s 在两个门槛之间：都选 A 和都选 B 都是均衡，落在哪个只取决于预期 q。拖 q 或按“公开宣布”，看最优反应在安装基础不变的情况下翻转。", "s is between the two thresholds: both-on-A and both-on-B are equilibria, and which one you land on depends only on the belief q. Drag q or press the announcement and watch the best responses flip with the installed base unchanged.")}</div>`;
    lines.push(regime);
    if (announced) lines.push(`<div class="ok">${T("📣 公开宣布已生效：q = 0.9。安装基础 s 一点没动，只有预期变了。", "📣 Announcement in effect: q = 0.9. The installed base s has not moved; only expectations did.")}</div>`);
    root.querySelector("#fp-std-log").innerHTML = lines.join("");
  }

  // ---------- 事件 ----------
  root.querySelector("#fp-alpha-in").addEventListener("input", (e) => { alpha = +e.target.value; paintCity(); });
  root.querySelector("#fp-resample").addEventListener("click", () => { seed = (seed * 31 + 17) % 100003; paintCity(); });
  root.querySelector("#fp-s-in").addEventListener("input", (e) => { s = +e.target.value; paintStd(); });
  root.querySelector("#fp-q-in").addEventListener("input", (e) => { q = +e.target.value; announced = false; paintStd(); });
  root.querySelector("#fp-k-in").addEventListener("input", (e) => { k = +e.target.value; paintStd(); });
  root.querySelector("#fp-announce").addEventListener("click", () => { q = 0.9; announced = true; root.querySelector("#fp-q-in").value = "0.9"; paintStd(); });
  root.querySelector("#fp-reset").addEventListener("click", () => {
    m = [[3, 3], [0, 0], [0, 0], [4, 4]]; s = 0.4; q = 0.5; k = 6; announced = false;
    root.querySelector("#fp-s-in").value = "0.4"; root.querySelector("#fp-q-in").value = "0.5"; root.querySelector("#fp-k-in").value = "6";
    paintStd();
  });

  paintCity();
  paintNums();
  paintStd();
}
