// 交互演示：场景 → 收益矩阵构建器。选一个创业场景（发布时机 / 咖啡店定价 / 坦诚或隐瞒 / 自定义），
// 读故事，把收益填进可编辑的 2×2（或 3×3）表格，按“检查排序”核对你填的数字是否满足故事里说的每一条偏好；
// 全部填完后显示完成的矩阵，用“看谁的收益”按钮把另一个玩家的数字变淡，并预告最优反应与均衡格。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // rule: { p: 0|1 (whose payoff), a:[r,c], b:[r,c], t: text } 表示 payoff_p(a) > payoff_p(b)
  const scenarios = {
    launch: {
      name: T("发布时机", "Launch timing"),
      p: [T("甲", "A"), T("乙", "B")],
      rows: [T("早发", "Early"), T("晚发", "Late")],
      cols: [T("早发", "Early"), T("晚发", "Late")],
      story: T(
        "两家初创公司甲和乙做同类产品。各自可以本季度“早发”（功能不全但抢先）或下季度“晚发”（打磨好再上）。对角线两格已经填好，把另外两格填进去。",
        "Two startups, A and B, build similar products. Each can launch “early” this quarter (incomplete but first) or “late” next quarter (polished). The diagonal cells are filled in; fill the other two."
      ),
      prefs: [
        T("(1) 对方晚发时，你宁愿早发——抢占媒体与早期用户。", "(1) When the rival launches late, you'd rather launch early — grab the press and early adopters."),
        T("(2) 对方早发时，你宁愿晚发——让他先挨早期用户的骂。", "(2) When the rival launches early, you'd rather launch late — let him absorb the early complaints."),
        T("(3) 两家都打磨好再发，比两家都仓促好。", "(3) Both launching polished beats both launching rushed."),
        T("(4) 当抢先者比当追随者好。", "(4) Being the first mover beats being the follower."),
      ],
      given: { "0,0": [1, 1], "1,1": [3, 3] },
      answer: [[1, 1], [5, 2], [2, 5], [3, 3]],
      rules: [
        { p: 0, a: [0, 1], b: [1, 1], t: T("(1) 甲：乙晚发时，早发 > 晚发", "(1) A: when B is late, Early > Late") },
        { p: 1, a: [1, 0], b: [1, 1], t: T("(1) 乙：甲晚发时，早发 > 晚发", "(1) B: when A is late, Early > Late") },
        { p: 0, a: [1, 0], b: [0, 0], t: T("(2) 甲：乙早发时，晚发 > 早发", "(2) A: when B is early, Late > Early") },
        { p: 1, a: [0, 1], b: [0, 0], t: T("(2) 乙：甲早发时，晚发 > 早发", "(2) B: when A is early, Late > Early") },
        { p: 0, a: [1, 1], b: [0, 0], t: T("(3) 甲：都晚发 > 都早发", "(3) A: both late > both early") },
        { p: 1, a: [1, 1], b: [0, 0], t: T("(3) 乙：都晚发 > 都早发", "(3) B: both late > both early") },
        { p: 0, a: [0, 1], b: [1, 0], t: T("(4) 甲：当抢先者 > 当追随者", "(4) A: first mover > follower") },
        { p: 1, a: [1, 0], b: [0, 1], t: T("(4) 乙：当抢先者 > 当追随者", "(4) B: first mover > follower") },
      ],
    },
    coffee: {
      name: T("咖啡店定价", "Coffee-shop pricing"),
      p: [T("店 A", "Shop A"), T("店 B", "Shop B")],
      rows: [T("高价", "High"), T("低价", "Low")],
      cols: [T("高价", "High"), T("低价", "Low")],
      story: T(
        "同一条街上的两家咖啡店，各自可以定高价或低价。单位：万元/月。对角线两格已填好（都高 6, 6；都低 3, 3），把另外两格填进去。",
        "Two coffee shops on the same street each set a high or a low price. Units: thousands of dollars per month. The diagonal is filled in (both high 6, 6; both low 3, 3); fill the other two."
      ),
      prefs: [
        T("(1) 无论对方定什么价，你降价都能多赚。", "(1) Whatever the rival charges, cutting your price earns you more."),
        T("(2) 两家都高价比两家都低价赚得多。", "(2) Both high earns more than both low."),
        T("(3) 最糟的是对方低价、你高价。", "(3) The worst case is the rival low while you are high."),
      ],
      given: { "0,0": [6, 6], "1,1": [3, 3] },
      answer: [[6, 6], [2, 8], [8, 2], [3, 3]],
      rules: [
        { p: 0, a: [1, 0], b: [0, 0], t: T("(1) A：B 高价时，低价 > 高价", "(1) A: when B is high, Low > High") },
        { p: 0, a: [1, 1], b: [0, 1], t: T("(1) A：B 低价时，低价 > 高价", "(1) A: when B is low, Low > High") },
        { p: 1, a: [0, 1], b: [0, 0], t: T("(1) B：A 高价时，低价 > 高价", "(1) B: when A is high, Low > High") },
        { p: 1, a: [1, 1], b: [1, 0], t: T("(1) B：A 低价时，低价 > 高价", "(1) B: when A is low, Low > High") },
        { p: 0, a: [0, 0], b: [1, 1], t: T("(2) A：都高价 > 都低价", "(2) A: both high > both low") },
        { p: 1, a: [0, 0], b: [1, 1], t: T("(2) B：都高价 > 都低价", "(2) B: both high > both low") },
        { p: 0, a: [1, 1], b: [0, 1], t: T("(3) A：都低价 > 自己高价、对方低价", "(3) A: both low > me high, rival low") },
        { p: 1, a: [1, 1], b: [1, 0], t: T("(3) B：都低价 > 自己高价、对方低价", "(3) B: both low > me high, rival low") },
      ],
    },
    share: {
      name: T("坦诚或隐瞒", "Share or withhold"),
      p: [T("创始人", "Founder"), T("投资人", "Investor")],
      rows: [T("坦诚", "Share"), T("隐瞒", "Withhold")],
      cols: [T("坦诚", "Share"), T("隐瞒", "Withhold")],
      story: T(
        "创始人（行）可以在数据室里“坦诚”留存率下滑的问题，或“隐瞒”；投资人（列）可以“坦诚”说出真实顾虑与估值区间，或“隐瞒”底牌压价。这个博弈不对称——两人在乎的不一样。对角线已填好（都坦诚 4, 4；都隐瞒 2, 2）。",
        "The founder (rows) can “share” the slide in retention in the data room or “withhold” it; the investor (columns) can “share” real concerns and the real valuation range or “withhold” and anchor low. This game is asymmetric — the two care about different things. The diagonal is filled (both share 4, 4; both withhold 2, 2)."
      ),
      prefs: [
        T("创始人 (1) 都坦诚快速成交，好过都藏牌拖死；(2) 投资人坦诚时，隐瞒短期能抬高估值——诱惑存在；(3) 最糟的是自己坦诚、对方拿着弱点压价。", "Founder: (1) mutual candor and a fast close beats both hiding while diligence dies; (2) when the investor is candid, withholding lifts the valuation short-term — the temptation is real; (3) the worst is being candid while the other side uses your weakness."),
        T("投资人 (4) 都坦诚最好；(5) 占了坦诚创始人的便宜会在创始人圈子里传开——对方坦诚时自己也坦诚更好（声誉）；(6) 对方藏牌时，自己也别亮牌。", "Investor: (4) mutual candor is best; (5) exploiting a candid founder gets around the founder community — when the founder is candid, candor is better (reputation); (6) when the founder hides cards, don't show yours."),
      ],
      given: { "0,0": [4, 4], "1,1": [2, 2] },
      answer: [[4, 4], [1, 3], [5, 1], [2, 2]],
      rules: [
        { p: 0, a: [0, 0], b: [1, 1], t: T("(1) 创始人：都坦诚 > 都隐瞒", "(1) Founder: both share > both withhold") },
        { p: 0, a: [1, 0], b: [0, 0], t: T("(2) 创始人：投资人坦诚时，隐瞒 > 坦诚", "(2) Founder: when the investor shares, Withhold > Share") },
        { p: 0, a: [1, 1], b: [0, 1], t: T("(3) 创始人：都隐瞒 > 自己坦诚、对方隐瞒", "(3) Founder: both withhold > me share, investor withhold") },
        { p: 0, a: [0, 0], b: [0, 1], t: T("(3) 创始人：都坦诚 > 自己坦诚、对方隐瞒", "(3) Founder: both share > me share, investor withhold") },
        { p: 1, a: [0, 0], b: [1, 0], t: T("(4) 投资人：都坦诚 > 创始人隐瞒、自己坦诚", "(4) Investor: both share > founder withhold, me share") },
        { p: 1, a: [0, 0], b: [0, 1], t: T("(5) 投资人：创始人坦诚时，坦诚 > 隐瞒", "(5) Investor: when the founder shares, Share > Withhold") },
        { p: 1, a: [1, 1], b: [1, 0], t: T("(6) 投资人：创始人隐瞒时，隐瞒 > 坦诚", "(6) Investor: when the founder withholds, Withhold > Share") },
        { p: 1, a: [0, 0], b: [1, 1], t: T("(4) 投资人：都坦诚 > 都隐瞒", "(4) Investor: both share > both withhold") },
      ],
    },
    custom: {
      name: T("自定义", "Custom"),
      p: [T("甲", "A"), T("乙", "B")],
      story: T(
        "写你自己的局势：先在纸上列出玩家、策略和故事里的偏好，再把数字填进来。策略名可以直接改。自定义场景没有预设偏好可核对，“检查排序”会改为列出每个玩家在对方每个选择下的最优反应，供你对照自己的故事。",
        "Write your own situation: list the players, strategies and the story's preferences on paper first, then fill in the numbers. Strategy names are editable. A custom scenario has no preset preferences to check, so “check ordering” instead lists each player's best reply to each choice of the other, for you to compare with your story."
      ),
      prefs: [],
      given: {},
      answer: null,
      rules: [],
    },
  };

  let cur = "launch";
  let n = 2;
  let names = { rows: [], cols: [] };
  let m = []; // m[r*n+c] = [payoff of row player | null, payoff of column player | null]
  let view = "both"; // both | p1 | p2

  const fmt = (x) => (x === null || x === undefined ? "" : Number.isInteger(x) ? String(x) : String(+x.toFixed(2)));
  const cell = (r, c) => m[r * n + c];
  const cellName = (r, c) => "(" + names.rows[r] + ", " + names.cols[c] + ")";

  function load(key, size) {
    cur = key;
    const s = scenarios[key];
    n = key === "custom" ? size || n : 2;
    if (key === "custom") {
      names = { rows: [], cols: [] };
      for (let i = 0; i < n; i++) { names.rows.push(T("策略 " + (i + 1), "S" + (i + 1))); names.cols.push(T("策略 " + (i + 1), "S" + (i + 1))); }
      m = Array.from({ length: n * n }, () => [null, null]);
    } else {
      names = { rows: [...s.rows], cols: [...s.cols] };
      m = Array.from({ length: 4 }, (_, i) => { const g = s.given[Math.floor(i / 2) + "," + (i % 2)]; return g ? [...g] : [null, null]; });
    }
  }
  load("launch");

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧱 场景 → 收益矩阵：把故事写成一张表，再检查排序", "🧱 Scenario → payoff matrix: write the story as a table, then check the ordering")}</div>
      <div class="demo-block">
        <div class="demo-row">
          <div>
            <label class="demo-label">${T("场景", "Scenario")}</label>
            <div class="demo-seg" id="mb-scn">${Object.entries(scenarios).map(([k, s]) => `<button data-scn="${k}" class="${k === cur ? "on" : ""}">${s.name}</button>`).join("")}</div>
          </div>
          <div id="mb-size-wrap" style="display:none">
            <label class="demo-label">${T("表格大小", "Table size")}</label>
            <div class="demo-seg" id="mb-size"><button data-size="2" class="on">2×2</button><button data-size="3">3×3</button></div>
          </div>
        </div>
      </div>
      <div class="scn" id="mb-story"></div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label" id="mb-mat-label"></label>
          <div id="mb-matrix"></div>
          <div class="demo-btns">
            <button class="demo-btn" id="mb-check">${T("检查排序", "Check ordering")}</button>
            <button class="demo-btn" id="mb-fill">${T("填一个示例答案", "Fill an example answer")}</button>
            <button class="demo-btn" id="mb-clear">${T("清空", "Clear")}</button>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("核对结果", "Check results")}</label>
          <div class="demo-log" id="mb-log"><div>${T("填好格子后按“检查排序”。", "Fill the cells, then press “Check ordering.”")}</div></div>
        </div>
      </div>
      <div class="demo-block" id="mb-done" style="display:none">
        <label class="demo-label">${T("完成的矩阵（看谁的收益）", "The completed matrix (whose payoff?)")}</label>
        <div class="demo-btns" id="mb-view">
          <button class="demo-btn active" data-view="both">${T("两人都看", "Both players")}</button>
          <button class="demo-btn" data-view="p1" id="mb-view-p1"></button>
          <button class="demo-btn" data-view="p2" id="mb-view-p2"></button>
        </div>
        <div id="mb-final"></div>
        <div class="pm-legend"><span><i style="background:var(--blue)"></i><span id="mb-leg1"></span></span><span><i style="background:var(--red)"></i><span id="mb-leg2"></span></span><span><i style="background:var(--orange);border-radius:2px"></i>${T("两点同格 = 纳什均衡（阶段 1.3 预告）", "Both dots = Nash equilibrium (preview of Stage 1.3)")}</span></div>
        <div class="demo-meta" id="mb-final-note"></div>
      </div>
      <p class="demo-tip">${T(
        "这张表是一个<strong>关于每个玩家想要什么的假设</strong>。先把排序弄对，再去解任何东西：故事里的每一条偏好，都应该对应表里某两个数字的大小关系。试试故意把发布时机场景的右上格填成 2, 5——“检查排序”会告诉你哪几条偏好被违反了。填完后切换“只看甲/只看乙”：一次只读一个玩家的数字，是找最优反应的正确姿势（阶段 1.2）。",
        "The table is a <strong>hypothesis about what each player wants</strong>. Get the ordering right before you solve anything: every preference in the story should correspond to an inequality between two numbers in the table. Try deliberately entering 2, 5 in the top-right cell of the launch scenario — “Check ordering” will tell you which preferences are violated. Once complete, toggle “A only / B only”: reading one player's numbers at a time is the right way to find best responses (Stage 1.2)."
      )}</p>
    </div>`;

  const $ = (sel) => root.querySelector(sel);

  function paintStory() {
    const s = scenarios[cur];
    $("#mb-story").innerHTML = `<div class="scn-q">${s.story}</div>` + (s.prefs.length ? `<div class="scn-meta"><b>${T("故事给出的偏好：", "Preferences stated by the story:")}</b><br>${s.prefs.join("<br>")}</div>` : "");
    $("#mb-mat-label").textContent = T("收益矩阵：前一个数是行玩家 " + s.p[0] + " 的，后一个是列玩家 " + s.p[1] + " 的（直接改）", "Payoff matrix: first number is the row player " + s.p[0] + "'s, second is the column player " + s.p[1] + "'s (edit freely)");
    $("#mb-fill").style.display = s.answer ? "" : "none";
    $("#mb-size-wrap").style.display = cur === "custom" ? "" : "none";
    $("#mb-view-p1").textContent = T("只看 " + s.p[0], s.p[0] + " only");
    $("#mb-view-p2").textContent = T("只看 " + s.p[1], s.p[1] + " only");
    $("#mb-leg1").textContent = T(s.p[0] + " 的最优反应（阶段 1.2 预告）", s.p[0] + "'s best response (preview of Stage 1.2)");
    $("#mb-leg2").textContent = T(s.p[1] + " 的最优反应", s.p[1] + "'s best response");
  }

  const dimStyle = (who) => (view === "both" || view === who ? "" : ' style="opacity:.22"');

  function paintMatrix() {
    const s = scenarios[cur];
    const editable = cur === "custom";
    const th = (txt, kind, i) => editable
      ? `<th><input class="pm-in" style="width:64px" data-name="${kind}" data-i="${i}" value="${txt}" /></th>`
      : `<th><span class="${kind === "row" ? "p1" : "p2"}">${s.p[kind === "row" ? 0 : 1]}</span>${T("：", ": ")}${txt}</th>`;
    let html = `<table class="pm"><tr><th></th>${names.cols.map((c, j) => th(c, "col", j)).join("")}</tr>`;
    for (let r = 0; r < n; r++) {
      html += `<tr>${th(names.rows[r], "row", r)}`;
      for (let c = 0; c < n; c++) {
        const v = cell(r, c);
        html += `<td><span class="p1"${dimStyle("p1")}><input class="pm-in" data-r="${r}" data-c="${c}" data-p="0" value="${fmt(v[0])}" placeholder="?" aria-label="row payoff" /></span>, <span class="p2"${dimStyle("p2")}><input class="pm-in" data-r="${r}" data-c="${c}" data-p="1" value="${fmt(v[1])}" placeholder="?" aria-label="column payoff" /></span></td>`;
      }
      html += "</tr>";
    }
    html += "</table>";
    $("#mb-matrix").innerHTML = html;
    root.querySelectorAll("#mb-matrix input[data-p]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const idx = +inp.dataset.r * n + +inp.dataset.c, p = +inp.dataset.p;
        if (inp.value.trim() === "") { m[idx][p] = null; paintFinal(); return; }
        const v = parseFloat(inp.value);
        if (!isFinite(v)) { inp.value = fmt(m[idx][p]); return; }
        m[idx][p] = v;
        inp.value = fmt(v);
        paintFinal();
      });
    });
    root.querySelectorAll("#mb-matrix input[data-name]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const t = inp.value.trim() || (inp.dataset.name === "row" ? T("策略 ", "S") : T("策略 ", "S")) + (+inp.dataset.i + 1);
        (inp.dataset.name === "row" ? names.rows : names.cols)[+inp.dataset.i] = t;
        inp.value = t;
        paintFinal();
      });
    });
  }

  function complete() { return m.every((v) => v[0] !== null && v[1] !== null); }

  function bestResponses() {
    const brA = [], brB = [];
    for (let r = 0; r < n; r++) { brA.push([]); brB.push([]); for (let c = 0; c < n; c++) { brA[r].push(false); brB[r].push(false); } }
    for (let c = 0; c < n; c++) { let mx = -Infinity; for (let r = 0; r < n; r++) mx = Math.max(mx, cell(r, c)[0]); for (let r = 0; r < n; r++) if (cell(r, c)[0] === mx) brA[r][c] = true; }
    for (let r = 0; r < n; r++) { let mx = -Infinity; for (let c = 0; c < n; c++) mx = Math.max(mx, cell(r, c)[1]); for (let c = 0; c < n; c++) if (cell(r, c)[1] === mx) brB[r][c] = true; }
    const ne = [];
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (brA[r][c] && brB[r][c]) ne.push([r, c]);
    return { brA, brB, ne };
  }

  function check() {
    const s = scenarios[cur];
    const lines = [];
    const val = (p, rc) => cell(rc[0], rc[1])[p];
    if (!complete()) {
      const missing = [];
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const v = cell(r, c); if (v[0] === null || v[1] === null) missing.push(cellName(r, c)); }
      lines.push(`<div class="warn">${T("还有格子没填：", "Cells still empty: ")}${missing.join(T("、", ", "))}${T("。表没填完，排序就无法核对——这本身就是写表的第一条纪律。", ". Ordering cannot be checked on an incomplete table — that is the first discipline of writing one.")}</div>`);
    }
    if (s.rules.length) {
      let okN = 0, testable = 0;
      for (const rule of s.rules) {
        const va = val(rule.p, rule.a), vb = val(rule.p, rule.b);
        if (va === null || vb === null) continue;
        testable++;
        const who = s.p[rule.p];
        if (va > vb) { okN++; lines.push(`<div class="ok">✓ ${rule.t}${T("：", ": ")}${fmt(va)} > ${fmt(vb)}</div>`); }
        else lines.push(`<div class="bad">✗ ${rule.t}${T("：", ": ")}${fmt(va)} ${va === vb ? "=" : "<"} ${fmt(vb)}${T("——违反。看 ", " — violated. Check ")}${who}${T(" 在格 ", "'s number in ")}${cellName(rule.a[0], rule.a[1])}${T(" 与 ", " and ")}${cellName(rule.b[0], rule.b[1])}${T(" 的数字。", ".")}</div>`);
      }
      if (testable) {
        if (okN === s.rules.length) lines.unshift(`<div class="ok"><b>${T("排序通过：", "Ordering passes: ")}${okN}/${s.rules.length}</b>${T(" 条偏好全部体现在表里。这张表现在是一个可以拿去解的假设——阶段 1.2 与 1.3 会告诉你怎么解。", " preferences are all reflected in the table. It is now a hypothesis you can solve — Stages 1.2 and 1.3 show how.")}</div>`);
        else lines.unshift(`<div class="warn"><b>${okN}/${s.rules.length}</b>${T(" 条偏好满足。数字和故事打架时，先改数字——表是故事的翻译，不是故事的替代。", " preferences satisfied. When the numbers fight the story, fix the numbers — the table translates the story, it does not replace it.")}</div>`);
      }
    } else if (complete()) {
      const { brA, brB, ne } = bestResponses();
      lines.push(`<div>${T("自定义场景没有预设偏好。下面是表里隐含的偏好，请对照你的故事：", "No preset preferences for a custom scenario. Here are the preferences implied by your table; compare them with your story:")}</div>`);
      for (let c = 0; c < n; c++) { const best = []; for (let r = 0; r < n; r++) if (brA[r][c]) best.push(names.rows[r]); lines.push(`<div>${s.p[0]}${T("：当 ", ": when ")}${s.p[1]}${T(" 选 ", " picks ")}<b>${names.cols[c]}</b>${T("，最好选 ", ", best reply is ")}<b>${best.join(" / ")}</b></div>`); }
      for (let r = 0; r < n; r++) { const best = []; for (let c = 0; c < n; c++) if (brB[r][c]) best.push(names.cols[c]); lines.push(`<div>${s.p[1]}${T("：当 ", ": when ")}${s.p[0]}${T(" 选 ", " picks ")}<b>${names.rows[r]}</b>${T("，最好选 ", ", best reply is ")}<b>${best.join(" / ")}</b></div>`); }
      const ties = [];
      for (let c = 0; c < n; c++) { let k = 0; for (let r = 0; r < n; r++) if (brA[r][c]) k++; if (k > 1) ties.push(s.p[0] + T("（当对方选 ", " (when the other picks ") + names.cols[c] + ")"); }
      for (let r = 0; r < n; r++) { let k = 0; for (let c = 0; c < n; c++) if (brB[r][c]) k++; if (k > 1) ties.push(s.p[1] + T("（当对方选 ", " (when the other picks ") + names.rows[r] + ")"); }
      if (ties.length) lines.push(`<div class="warn">${T("最优反应并列：", "Tied best replies: ")}${ties.join(T("；", "; "))}${T("。并列意味着“无所谓”——故事里真的无所谓吗？", ". A tie means “indifferent” — is the story really indifferent?")}</div>`);
      lines.push(`<div>${ne.length ? T("两点同格的格子（预告纳什均衡）：", "Cells with both dots (preview of Nash equilibrium): ") + ne.map(([r, c]) => "<b>" + cellName(r, c) + "</b>").join(T("、", ", ")) : T("没有两点同格的格子——每个格子里都有人想改。阶段 1.4 会讲这种表怎么办。", "No cell has both dots — in every cell someone wants to move. Stage 1.4 handles such tables.")}</div>`);
    }
    $("#mb-log").innerHTML = lines.join("");
  }

  function paintFinal() {
    const s = scenarios[cur];
    const box = $("#mb-done");
    if (!complete()) { box.style.display = "none"; return; }
    box.style.display = "";
    const { brA, brB, ne } = bestResponses();
    let html = `<table class="pm"><tr><th></th>${names.cols.map((c) => `<th><span class="p2">${s.p[1]}</span>${T("：", ": ")}${c}</th>`).join("")}</tr>`;
    for (let r = 0; r < n; r++) {
      html += `<tr><th><span class="p1">${s.p[0]}</span>${T("：", ": ")}${names.rows[r]}</th>`;
      for (let c = 0; c < n; c++) {
        const isNE = ne.some(([a, b]) => a === r && b === c);
        const cls = [isNE ? "hl" : "", brA[r][c] ? "br" : "", brB[r][c] ? "br2" : ""].join(" ").trim();
        html += `<td class="${cls}"><span class="p1"${dimStyle("p1")}>${fmt(cell(r, c)[0])}</span>, <span class="p2"${dimStyle("p2")}>${fmt(cell(r, c)[1])}</span></td>`;
      }
      html += "</tr>";
    }
    html += "</table>";
    $("#mb-final").innerHTML = html;
    const who = view === "p1" ? s.p[0] : view === "p2" ? s.p[1] : null;
    $("#mb-final-note").innerHTML = who
      ? T("现在只看 " + who + " 的数字：在对方的每个选择下，找出 " + who + " 最大的那个——这就是最优反应，阶段 1.2 的全部动作。", "Now reading only " + who + "'s numbers: for each choice of the other player, find " + who + "'s largest — that is a best response, the whole move of Stage 1.2.")
      : T("两人的数字混在一起时很难“看到”最优反应。切换到“只看”模式，一次只读一个玩家。", "With both players' numbers mixed together it is hard to see best responses. Switch to a single-player view and read one player at a time.");
  }

  function paintAll() { paintStory(); paintMatrix(); paintFinal(); $("#mb-log").innerHTML = `<div>${T("填好格子后按“检查排序”。", "Fill the cells, then press “Check ordering.”")}</div>`; }

  root.querySelectorAll("#mb-scn button").forEach((b) => b.addEventListener("click", () => {
    root.querySelectorAll("#mb-scn button").forEach((x) => x.classList.toggle("on", x === b));
    load(b.dataset.scn, n);
    if (cur !== "custom") { n = 2; }
    root.querySelectorAll("#mb-size button").forEach((x) => x.classList.toggle("on", +x.dataset.size === n));
    paintAll();
  }));
  root.querySelectorAll("#mb-size button").forEach((b) => b.addEventListener("click", () => {
    root.querySelectorAll("#mb-size button").forEach((x) => x.classList.toggle("on", x === b));
    load("custom", +b.dataset.size);
    paintAll();
  }));
  root.querySelectorAll("#mb-view button").forEach((b) => b.addEventListener("click", () => {
    view = b.dataset.view;
    root.querySelectorAll("#mb-view button").forEach((x) => x.classList.toggle("active", x === b));
    paintMatrix();
    paintFinal();
  }));
  $("#mb-check").addEventListener("click", check);
  $("#mb-fill").addEventListener("click", () => {
    const s = scenarios[cur];
    if (!s.answer) return;
    m = s.answer.map((v) => [...v]);
    paintMatrix(); paintFinal(); check();
  });
  $("#mb-clear").addEventListener("click", () => { load(cur, n); paintAll(); });

  paintAll();
}
