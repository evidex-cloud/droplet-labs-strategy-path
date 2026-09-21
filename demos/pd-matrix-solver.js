// 交互演示：2×2 收益矩阵求解器——改任意格子里的数字，自动圈出每个玩家的最优反应、纯策略纳什均衡、
// 混合策略均衡（若存在），判断它是不是囚徒困境（T > R > P > S），并用贴现因子滑块看“重复博弈能不能撑住合作”。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // 预设：每个预设 = 行玩家/列玩家的策略名 + 4 格收益 [[a00,b00],[a01,b01],[a10,b10],[a11,b11]]
  const presets = {
    pd:     { name: T("囚徒困境", "Prisoner's dilemma"), rows: [T("合作", "Cooperate"), T("背叛", "Defect")], cols: [T("合作", "Cooperate"), T("背叛", "Defect")], m: [[3, 3], [0, 5], [5, 0], [1, 1]] },
    startup:{ name: T("创业补贴战", "Startup subsidy war"), rows: [T("不补贴", "No subsidy"), T("补贴", "Subsidize")], cols: [T("不补贴", "No subsidy"), T("补贴", "Subsidize")], m: [[3, 3], [-1, 4], [4, -1], [0, 0]] },
    stag:   { name: T("猎鹿博弈", "Stag hunt"), rows: [T("猎鹿", "Stag"), T("猎兔", "Hare")], cols: [T("猎鹿", "Stag"), T("猎兔", "Hare")], m: [[4, 4], [0, 3], [3, 0], [3, 3]] },
    chicken:{ name: T("胆小鬼博弈", "Chicken"), rows: [T("让路", "Swerve"), T("直冲", "Straight")], cols: [T("让路", "Swerve"), T("直冲", "Straight")], m: [[2, 2], [1, 3], [3, 1], [0, 0]] },
    bos:    { name: T("性别之战", "Battle of the sexes"), rows: [T("看球", "Football"), T("看剧", "Theater")], cols: [T("看球", "Football"), T("看剧", "Theater")], m: [[2, 1], [0, 0], [0, 0], [1, 2]] },
    pennies:{ name: T("猜硬币", "Matching pennies"), rows: [T("正面", "Heads"), T("反面", "Tails")], cols: [T("正面", "Heads"), T("反面", "Tails")], m: [[1, -1], [-1, 1], [-1, 1], [1, -1]] },
  };

  let cur = "pd";
  let names = { rows: [...presets.pd.rows], cols: [...presets.pd.cols] };
  let m = presets.pd.m.map((c) => [...c]); // m[idx] = [rowPlayer, colPlayer], idx = r*2+c
  let delta = 0.5;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🎯 2×2 博弈求解器：改数字，看均衡怎么跟着变", "🎯 The 2×2 game solver: change the numbers, watch the equilibrium move")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("预设博弈", "Preset games")}</label>
        <div class="demo-btns" id="pd-presets">
          ${Object.entries(presets).map(([k, p]) => `<button class="demo-btn ${k === cur ? "active" : ""}" data-preset="${k}">${p.name}</button>`).join("")}
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("收益矩阵（前一个数是行玩家 A 的收益，后一个是列玩家 B 的；直接改）", "Payoff matrix (first number is row player A's, second is column player B's; edit freely)")}</label>
          <div id="pd-matrix"></div>
          <div class="pm-legend"><span><i style="background:var(--blue)"></i>${T("A 的最优反应", "A's best response")}</span><span><i style="background:var(--red)"></i>${T("B 的最优反应", "B's best response")}</span><span><i style="background:var(--orange);border-radius:2px"></i>${T("纯策略纳什均衡", "Pure Nash equilibrium")}</span></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("求解结果", "Solution")}</label>
          <div class="demo-log" id="pd-log"></div>
        </div>
      </div>
      <div class="demo-block" id="pd-repeat">
        <label class="demo-label">${T("重复博弈：贴现因子 δ（明天的 1 块钱今天值多少）=", "Repeated game: discount factor δ (what a dollar tomorrow is worth today) =")} <b id="pd-delta">${delta.toFixed(2)}</b></label>
        <input class="demo-slider" type="range" min="0" max="0.99" step="0.01" value="${delta}" id="pd-delta-in" />
        <div class="stat-row">
          <div class="stat"><div class="k">${T("撑住合作所需的最低 δ", "Minimum δ to sustain cooperation")}</div><div class="v acc" id="pd-dstar">–</div></div>
          <div class="stat"><div class="k">${T("今天背叛多赚", "Gain from defecting today")}</div><div class="v" id="pd-gain">–</div></div>
          <div class="stat"><div class="k">${T("之后每期少赚", "Loss every period after")}</div><div class="v" id="pd-loss">–</div></div>
          <div class="stat"><div class="k">${T("结论", "Verdict")}</div><div class="v" id="pd-verdict">–</div></div>
        </div>
      </div>
      <p class="demo-tip">${T(
        "先看囚徒困境：<strong>两个蓝点都在下面一行、两个红点都在右边一列</strong>——背叛对谁都是占优策略，唯一的均衡格 (1, 1) 却比 (3, 3) 差。把左上格改成 6, 6 试试：困境消失了吗？再切到猎鹿博弈看两个均衡，切到猜硬币看“没有纯策略均衡、只有 50/50 的混合策略”。最后拖 δ：看未来的影子多重时，合作才撑得住。",
        "Start with the prisoner's dilemma: <strong>both blue dots sit on the bottom row and both red dots in the right column</strong> — defecting is dominant for both, yet the unique equilibrium cell (1, 1) is worse than (3, 3). Change the top-left cell to 6, 6: does the dilemma vanish? Switch to the stag hunt for two equilibria, and to matching pennies for “no pure equilibrium, only a 50/50 mix.” Finally drag δ to see how heavy the shadow of the future must be before cooperation holds."
      )}</p>
    </div>`;

  const A = (r, c) => m[r * 2 + c][0], B = (r, c) => m[r * 2 + c][1];
  const fmt = (x) => (Number.isInteger(x) ? String(x) : x.toFixed(2).replace(/\.?0+$/, ""));

  function solve() {
    // 最优反应
    const brA = [[false, false], [false, false]], brB = [[false, false], [false, false]];
    for (let c = 0; c < 2; c++) { const mx = Math.max(A(0, c), A(1, c)); for (let r = 0; r < 2; r++) if (A(r, c) === mx) brA[r][c] = true; }
    for (let r = 0; r < 2; r++) { const mx = Math.max(B(r, 0), B(r, 1)); for (let c = 0; c < 2; c++) if (B(r, c) === mx) brB[r][c] = true; }
    const ne = [];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) if (brA[r][c] && brB[r][c]) ne.push([r, c]);
    // 占优
    const domA = (A(0, 0) > A(1, 0) && A(0, 1) > A(1, 1)) ? 0 : (A(1, 0) > A(0, 0) && A(1, 1) > A(0, 1)) ? 1 : -1;
    const domB = (B(0, 0) > B(0, 1) && B(1, 0) > B(1, 1)) ? 0 : (B(0, 1) > B(0, 0) && B(1, 1) > B(1, 0)) ? 1 : -1;
    // 混合策略：p = A 选第 0 行的概率，使 B 无差异；q = B 选第 0 列的概率，使 A 无差异
    const dp = B(0, 0) - B(1, 0) - B(0, 1) + B(1, 1);
    const dq = A(0, 0) - A(0, 1) - A(1, 0) + A(1, 1);
    let mixed = null;
    if (dp !== 0 && dq !== 0) {
      const p = (B(1, 1) - B(1, 0)) / dp, q = (A(1, 1) - A(0, 1)) / dq;
      if (p > 0 && p < 1 && q > 0 && q < 1) mixed = { p, q };
    }
    // 帕累托：某格被另一格严格改进（两人都不差、至少一人更好）
    const dominated = (r, c) => {
      for (let r2 = 0; r2 < 2; r2++) for (let c2 = 0; c2 < 2; c2++) {
        if (r2 === r && c2 === c) continue;
        if (A(r2, c2) >= A(r, c) && B(r2, c2) >= B(r, c) && (A(r2, c2) > A(r, c) || B(r2, c2) > B(r, c))) return [r2, c2];
      }
      return null;
    };
    // 囚徒困境判定（以“第 1 行/第 1 列 = 背叛”的对称形式检查 T > R > P > S）
    const Tv = A(1, 0), Rv = A(0, 0), Pv = A(1, 1), Sv = A(0, 1);
    const Tb = B(0, 1), Rb = B(0, 0), Pb = B(1, 1), Sb = B(1, 0);
    const isPD = Tv > Rv && Rv > Pv && Pv > Sv && Tb > Rb && Rb > Pb && Pb > Sb;
    return { brA, brB, ne, domA, domB, mixed, dominated, isPD, T: Tv, R: Rv, P: Pv, S: Sv, Tb, Rb, Pb, Sb };
  }

  function paintMatrix(s) {
    const cell = (r, c) => {
      const ne = s.ne.some(([a, b]) => a === r && b === c);
      const cls = [ne ? "hl" : "", s.brA[r][c] ? "br" : "", s.brB[r][c] ? "br2" : ""].join(" ");
      return `<td class="${cls}"><input class="pm-in" data-r="${r}" data-c="${c}" data-p="0" value="${fmt(A(r, c))}" aria-label="A payoff" />, <input class="pm-in" data-r="${r}" data-c="${c}" data-p="1" value="${fmt(B(r, c))}" aria-label="B payoff" /></td>`;
    };
    root.querySelector("#pd-matrix").innerHTML = `<table class="pm">
      <tr><th></th><th><span class="p2">B</span>: ${names.cols[0]}</th><th><span class="p2">B</span>: ${names.cols[1]}</th></tr>
      <tr><th><span class="p1">A</span>: ${names.rows[0]}</th>${cell(0, 0)}${cell(0, 1)}</tr>
      <tr><th><span class="p1">A</span>: ${names.rows[1]}</th>${cell(1, 0)}${cell(1, 1)}</tr>
    </table>`;
    root.querySelectorAll("#pd-matrix input").forEach((inp) => {
      inp.addEventListener("change", () => {
        const v = parseFloat(inp.value);
        if (!isFinite(v)) { inp.value = fmt(m[+inp.dataset.r * 2 + +inp.dataset.c][+inp.dataset.p]); return; }
        m[+inp.dataset.r * 2 + +inp.dataset.c][+inp.dataset.p] = v;
        cur = null;
        root.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
        paint();
      });
    });
  }

  function paintLog(s) {
    const cellName = (r, c) => `(${names.rows[r]}, ${names.cols[c]}) = (${fmt(A(r, c))}, ${fmt(B(r, c))})`;
    const lines = [];
    const domTxt = (who, d, strat) => d < 0
      ? `${who}${T("：", ": ")}${T("没有占优策略——最优选择取决于对方怎么做。", "no dominant strategy — the best choice depends on the other player.")}`
      : `${who}${T("：", ": ")}<b>${strat[d]}</b> ${T("是严格占优策略（无论对方怎么选都更好）。", "is strictly dominant (better whatever the other player does).")}`;
    lines.push(`<div>${domTxt(en ? "A" : "A", s.domA, names.rows)}</div>`);
    lines.push(`<div>${domTxt(en ? "B" : "B", s.domB, names.cols)}</div>`);
    if (s.ne.length === 0) lines.push(`<div class="warn">${T("没有纯策略纳什均衡——每个格子里都有人想单方面改变。", "No pure-strategy Nash equilibrium — in every cell someone wants to deviate.")}</div>`);
    else lines.push(`<div class="ok">${T("纯策略纳什均衡", "Pure Nash equilibrium")}${s.ne.length > 1 ? T("（" + s.ne.length + " 个）", " (" + s.ne.length + ")") : ""}${T("：", ": ")}${s.ne.map(([r, c]) => "<b>" + cellName(r, c) + "</b>").join(T("；", "; "))}</div>`);
    if (s.mixed) {
      lines.push(`<div>${T("混合策略均衡：A 以概率", "Mixed-strategy equilibrium: A plays")} <b>${s.mixed.p.toFixed(2)}</b> ${T("选", "with probability")} ${names.rows[0]}${T("，B 以概率", "; B plays")} <b>${s.mixed.q.toFixed(2)}</b> ${T("选", "with probability")} ${names.cols[0]}${T("——各自让对方在两个选项之间无差异。", " — each makes the other indifferent between their two options.")}</div>`);
    }
    for (const [r, c] of s.ne) {
      const d = s.dominated(r, c);
      if (d) lines.push(`<div class="bad">${T("均衡", "The equilibrium")} ${cellName(r, c)} ${T("不是帕累托最优：", "is not Pareto efficient: ")}${cellName(d[0], d[1])} ${T("对两人都不更差、至少一人更好——理性把大家锁在了次优结果里。", "leaves nobody worse off and someone better off — rationality locks everyone into an inferior outcome.")}</div>`);
    }
    if (s.isPD) lines.push(`<div class="bad"><b>${T("这是一个囚徒困境", "This is a prisoner's dilemma")}</b>${T("：", ": ")}T=${fmt(s.T)} > R=${fmt(s.R)} > P=${fmt(s.P)} > S=${fmt(s.S)}${(2 * s.R > s.T + s.S) ? T("，且 2R > T + S（轮流背叛也不如一直合作）。", ", and 2R > T + S (alternating exploitation is worse than steady cooperation).") : T("，但 2R ≤ T + S：两人轮流背叛反而比一直合作更好，重复版本里合作不是最优的。", ", but 2R ≤ T + S: alternating defections beat steady cooperation, so in the repeated version cooperation is not the best deal.")}</div>`);
    else if (s.ne.length === 2 && s.ne.every(([r, c]) => r === c)) lines.push(`<div>${T("两个对角线均衡——这是一个协调/保证型博弈：问题不是“要不要合作”，而是“大家会落到哪一个均衡”。", "Two diagonal equilibria — a coordination/assurance game: the question is not whether to cooperate but which equilibrium everyone lands on.")}</div>`);
    else if (s.ne.length === 2 && s.ne.every(([r, c]) => r !== c)) lines.push(`<div>${T("两个反对角线均衡——胆小鬼型博弈：各自都想当“直冲”的那个，承诺与先动成了关键。", "Two off-diagonal equilibria — a chicken-type game: each wants to be the one who goes straight; commitment and moving first become decisive.")}</div>`);
    root.querySelector("#pd-log").innerHTML = lines.join("");
  }

  function paintRepeat(s) {
    const box = root.querySelector("#pd-repeat");
    root.querySelector("#pd-delta").textContent = delta.toFixed(2);
    // 冷酷触发策略维持 (行0, 列0) 的条件：δ ≥ (T − R)/(T − P)，两人各算一遍取较大者
    const coopA = A(0, 0), devA = Math.max(A(1, 0), A(0, 0)), punA = s.ne.length ? Math.min(...s.ne.map(([r, c]) => A(r, c))) : A(1, 1);
    const coopB = B(0, 0), devB = Math.max(B(0, 1), B(0, 0)), punB = s.ne.length ? Math.min(...s.ne.map(([r, c]) => B(r, c))) : B(1, 1);
    const gainA = devA - coopA, lossA = coopA - punA, gainB = devB - coopB, lossB = coopB - punB;
    const set = (id, v) => { root.querySelector(id).textContent = v; };
    const verdict = root.querySelector("#pd-verdict");
    verdict.className = "v";
    if (gainA <= 0 && gainB <= 0) {
      set("#pd-dstar", "0"); set("#pd-gain", fmt(Math.max(gainA, gainB))); set("#pd-loss", "–");
      verdict.textContent = T("左上格本来就是均衡，不需要未来的影子", "Top-left is already an equilibrium; no shadow of the future needed"); verdict.classList.add("pos");
      return;
    }
    if (lossA <= 0 && gainA > 0 || lossB <= 0 && gainB > 0) {
      set("#pd-dstar", "∞"); set("#pd-gain", fmt(Math.max(gainA, gainB))); set("#pd-loss", fmt(Math.min(lossA, lossB)));
      verdict.textContent = T("惩罚不比合作差，威胁没有牙齿——再有耐心也撑不住", "Punishment is no worse than cooperation, so the threat has no teeth — no amount of patience helps"); verdict.classList.add("neg");
      return;
    }
    const dA = gainA > 0 ? gainA / (gainA + lossA) : 0, dB = gainB > 0 ? gainB / (gainB + lossB) : 0;
    const dstar = Math.max(dA, dB);
    set("#pd-dstar", dstar.toFixed(2)); set("#pd-gain", fmt(Math.max(gainA, gainB))); set("#pd-loss", fmt(Math.min(lossA, lossB)));
    if (delta >= dstar) { verdict.textContent = T("δ 够高：“背叛一次就永远背叛”的威胁能撑住合作", "δ is high enough: the “defect once and I defect forever” threat sustains cooperation"); verdict.classList.add("pos"); }
    else { verdict.textContent = T("δ 太低：今天背叛的甜头大过未来的损失，合作崩溃", "δ too low: today's gain from defecting beats the future losses — cooperation collapses"); verdict.classList.add("neg"); }
  }

  function paint() {
    const s = solve();
    paintMatrix(s);
    paintLog(s);
    paintRepeat(s);
  }

  root.querySelectorAll("[data-preset]").forEach((btn) => btn.addEventListener("click", () => {
    cur = btn.dataset.preset;
    const p = presets[cur];
    names = { rows: [...p.rows], cols: [...p.cols] };
    m = p.m.map((c) => [...c]);
    root.querySelectorAll("[data-preset]").forEach((b) => b.classList.toggle("active", b === btn));
    paint();
  }));
  root.querySelector("#pd-delta-in").addEventListener("input", (e) => { delta = +e.target.value; paintRepeat(solve()); });
  paint();
}
