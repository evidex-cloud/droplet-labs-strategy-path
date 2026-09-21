// 交互演示：校准训练器——三页。① 区间校准：对 10 个稳定事实给出 90% 区间，看命中几个（应为 9）；
// ② 规划谬误模拟器：输入你的工期估计、选参考类，看外部视角的超期分布、按期完工概率与 80% 把握所需的日期；
// ③ 高置：给自己 5 项技能打百分位，看“人人都在平均线以上”的算术不可能。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 数据 ----------
  const QS = [
    { q: T("珠穆朗玛峰海拔（米）", "Height of Mount Everest (metres)"), a: 8849 },
    { q: T("首次颁发诺贝尔奖的年份", "Year the first Nobel Prizes were awarded"), a: 1901 },
    { q: T("成年人体骨骼数量", "Number of bones in the adult human body"), a: 206 },
    { q: T("海平面水的沸点（°F）", "Boiling point of water at sea level (°F)"), a: 212 },
    { q: T("地月平均距离（公里）", "Average Earth–Moon distance (km)"), a: 384400 },
    { q: T("标准钢琴的琴键数", "Number of keys on a standard piano"), a: 88 },
    { q: T("柏林墙倒塌的年份", "Year the Berlin Wall fell"), a: 1989 },
    { q: T("真空中光速（公里/秒）", "Speed of light in vacuum (km/s)"), a: 299792 },
    { q: T("联合国成员国数量", "Number of UN member states"), a: 193 },
    { q: T("金的原子序数", "Atomic number of gold"), a: 79 },
  ];
  // 参考类：中位倍数与对数标准差（示意，取自 Flyvbjerg / Buehler 类研究的量级）
  const CLASSES = {
    software:     { name: T("软件功能", "Software feature"),   med: 1.4, sig: 0.35 },
    construction: { name: T("建设工程", "Construction"),       med: 1.45, sig: 0.4 },
    thesis:       { name: T("学位论文", "Thesis"),             med: 1.6, sig: 0.3 },
    launch:       { name: T("产品发布", "Product launch"),     med: 1.9, sig: 0.5 },
  };
  const SKILLS = [
    T("开车", "Driving"),
    T("看人（判断他人）", "Judging people"),
    T("估工期", "Estimating timelines"),
    T("谈判", "Negotiating"),
    T("识别自己的偏差", "Spotting your own biases"),
  ];

  let tab = "interval";
  let scored = null; // {hits, results[]}
  let est = 30;
  let cls = "software";
  let skills = [50, 50, 50, 50, 50];

  const fmtInt = (x) => Math.round(x).toLocaleString(en ? "en-US" : "zh-CN");
  const pct = (x) => (x * 100).toFixed(0) + "%";

  // 标准正态 CDF（Abramowitz–Stegun 近似）
  function Phi(z) {
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = 0.3989423 * Math.exp(-z * z / 2);
    let p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return z > 0 ? 1 - p : p;
  }
  // 二项分布 P(X ≤ k), n=10, p=0.9
  function binomLE(k, n, p) {
    let s = 0;
    for (let i = 0; i <= k; i++) {
      let c = 1;
      for (let j = 0; j < i; j++) c = (c * (n - j)) / (j + 1);
      s += c * Math.pow(p, i) * Math.pow(1 - p, n - i);
    }
    return s;
  }
  // 固定种子的正态随机数（Box–Muller + LCG），让直方图稳定
  function normals(n, seed) {
    let s = seed >>> 0;
    const rnd = () => { s = (1664525 * s + 1013904223) >>> 0; return (s + 0.5) / 4294967296; };
    const out = [];
    for (let i = 0; i < n; i++) {
      const u = rnd(), v = rnd();
      out.push(Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v));
    }
    return out;
  }
  const Z = normals(2000, 20240918);

  // ---------- 骨架 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🎯 校准训练器：你的 90% 到底是多少", "🎯 The calibration trainer: how much is your 90% really worth?")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="ct-tabs">
          <button data-t="interval" class="on">${T("① 区间校准", "① Interval calibration")}</button>
          <button data-t="plan">${T("② 规划谬误模拟器", "② Planning-fallacy simulator")}</button>
          <button data-t="place">${T("③ 高置", "③ Overplacement")}</button>
        </div>
      </div>

      <div id="ct-pane-interval">
        <div class="demo-block">
          <label class="demo-label">${T("对每个问题给出一个你有 90% 把握包住真值的区间（下限 / 上限）。别查资料——这测的是你对自己无知程度的判断。", "For each question give a range you are 90% sure contains the true value (low / high). Don't look anything up — this measures how well you judge your own ignorance.")}</label>
          <div id="ct-qs"></div>
          <div class="demo-btns">
            <button class="demo-btn active" id="ct-score">${T("评分", "Score my intervals")}</button>
            <button class="demo-btn" id="ct-reset">${T("清空", "Clear")}</button>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("命中数 vs 应有命中数", "Hits vs expected hits")}</label>
          <div id="ct-calbars"></div>
          <div class="demo-log" id="ct-callog"></div>
        </div>
      </div>

      <div id="ct-pane-plan" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("你的估计（内部视角）：", "Your estimate (inside view):")} <b id="ct-est-v">${est}</b> ${T("天", "days")}</label>
            <input class="demo-slider" type="range" min="5" max="200" step="1" value="${est}" id="ct-est" />
            <label class="demo-label">${T("参考类（外部视角）", "Reference class (outside view)")}</label>
            <div class="demo-seg" id="ct-cls">${Object.entries(CLASSES).map(([k, c]) => `<button data-c="${k}" class="${k === cls ? "on" : ""}">${c.name}</button>`).join("")}</div>
            <div class="demo-meta" id="ct-clsmeta"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("外部视角的结果", "What the outside view says")}</label>
            <div class="demo-log" id="ct-planlog"></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("模拟 2,000 个同类项目：实际工期 ÷ 你的估计（每根条 = 一个区间的项目占比；青色 = 你的估计所在的区间及以下）", "2,000 simulated projects of this class: actual ÷ your estimate (each bar = share of projects in that bin; teal = at or below your estimate)")}</label>
          <div id="ct-hist"></div>
        </div>
      </div>

      <div id="ct-pane-place" style="display:none">
        <div class="demo-block">
          <label class="demo-label">${T("和你的同行比，你在每项技能上排第几个百分位？（50 = 正中间）", "Compared with your peers, what percentile are you in for each skill? (50 = exactly median)")}</label>
          <div id="ct-skills"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("算术检验", "The arithmetic check")}</label>
          <div id="ct-placebars"></div>
          <div class="demo-log" id="ct-placelog"></div>
        </div>
      </div>

      <div class="stat-row">
        <div class="stat"><div class="k">${T("区间命中（应为 9/10）", "Interval hits (should be 9/10)")}</div><div class="v" id="ct-s-hits">–</div></div>
        <div class="stat"><div class="k">${T("按你的日期完工的概率", "Chance of finishing by your date")}</div><div class="v" id="ct-s-p">–</div></div>
        <div class="stat"><div class="k">${T("80% 把握所需工期", "Days needed for 80% confidence")}</div><div class="v" id="ct-s-80">–</div></div>
        <div class="stat"><div class="k">${T("自我百分位均值", "Average self-placement")}</div><div class="v" id="ct-s-place">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "大多数人 10 个“90% 区间”只命中 4–6 个，而按定义应命中 9 个——<strong>把区间加宽到让你难受为止</strong>。然后切到第二页：把你的工期估计放进参考类，看外部视角把你的发布日期推到哪里、按你原来的日期完工的概率有多低。第三页请你诚实打分，再看“人人都在平均线以上”这道算术为什么不可能成立。",
        "Most people hit only 4–6 of 10 “90% intervals” when by definition they should hit 9 — <strong>widen your intervals until it hurts</strong>. Then switch to tab ②: drop your schedule estimate into a reference class and watch where the outside view pushes your launch date, and how low the chance of hitting your original date really is. Tab ③ asks you to rate yourself honestly, then shows why “everyone is above average” cannot add up."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);

  // ---------- 页签 ----------
  root.querySelectorAll("#ct-tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.t;
    root.querySelectorAll("#ct-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    ["interval", "plan", "place"].forEach((k) => { $("ct-pane-" + k).style.display = k === tab ? "" : "none"; });
  }));

  // ---------- ① 区间校准 ----------
  function paintQs() {
    $("ct-qs").innerHTML = QS.map((it, i) => {
      const r = scored ? scored.results[i] : null;
      const tag = r ? (r.hit ? `<span class="pill ok">${T("命中", "hit")}</span>` : r.empty ? `<span class="pill bad">${T("未填", "blank")}</span>` : `<span class="pill bad">${T("错过", "miss")}</span>`) : "";
      const truth = scored ? ` <span style="color:var(--muted);font-size:12px">${T("真值", "truth")} <b>${fmtInt(it.a)}</b></span>` : "";
      return `<div class="demo-row" style="align-items:center;gap:8px;flex-wrap:wrap;margin:6px 0">
        <span style="flex:1 1 220px;font-size:13.5px">${i + 1}. ${it.q}${truth}</span>
        <input type="number" class="pm-in" style="width:96px" data-i="${i}" data-k="lo" placeholder="${T("下限", "low")}" aria-label="low" />
        <span style="color:var(--muted)">–</span>
        <input type="number" class="pm-in" style="width:96px" data-i="${i}" data-k="hi" placeholder="${T("上限", "high")}" aria-label="high" />
        ${tag}
      </div>`;
    }).join("");
  }
  const vals = () => QS.map((_, i) => {
    const lo = parseFloat(root.querySelector(`input[data-i="${i}"][data-k="lo"]`).value);
    const hi = parseFloat(root.querySelector(`input[data-i="${i}"][data-k="hi"]`).value);
    return { lo, hi };
  });
  function scoreIntervals() {
    const v = vals();
    const results = QS.map((it, i) => {
      const { lo, hi } = v[i];
      const empty = !isFinite(lo) || !isFinite(hi);
      const a = Math.min(lo, hi), b = Math.max(lo, hi);
      return { empty, hit: !empty && it.a >= a && it.a <= b };
    });
    const hits = results.filter((r) => r.hit).length;
    scored = { hits, results };
    // 重绘题目但保留输入
    paintQs();
    QS.forEach((_, i) => {
      root.querySelector(`input[data-i="${i}"][data-k="lo"]`).value = isFinite(v[i].lo) ? v[i].lo : "";
      root.querySelector(`input[data-i="${i}"][data-k="hi"]`).value = isFinite(v[i].hi) ? v[i].hi : "";
    });
    paintCal();
  }
  function paintCal() {
    const hits = scored ? scored.hits : null;
    const bar = (lab, n, color) => `<div class="bar2"><div class="lab">${lab}</div><div class="track"><div class="fill" style="width:${n * 10}%;background:${color}"></div></div><div class="val">${n}/10</div></div>`;
    $("ct-calbars").innerHTML = bar(T("你的命中", "Your hits"), hits === null ? 0 : hits, hits !== null && hits >= 8 ? "var(--green)" : "var(--orange)") + bar(T("应有命中", "Expected"), 9, "var(--blue)");
    const log = [];
    if (hits === null) {
      log.push(`<div>${T("填好 10 个区间后点“评分”。", "Fill in all ten intervals, then click “Score my intervals.”")}</div>`);
      $("ct-s-hits").textContent = "–"; $("ct-s-hits").className = "v";
    } else {
      const pLE = binomLE(hits, 10, 0.9);
      const claimed = 0.9, actual = hits / 10;
      log.push(`<div>${T("你宣称 90%，实际命中率", "You claimed 90%; your actual hit rate is")} <b>${pct(actual)}</b>${T("。", ".")}</div>`);
      if (hits <= 6) log.push(`<div class="bad">${T("如果你的区间真是 90% 区间，10 题命中 ≤ " + hits + " 题的概率只有", "If these really were 90% intervals, the chance of hitting " + hits + " or fewer out of 10 would be only")} <b>${(pLE * 100).toFixed(1)}%</b>${T("——这不是运气差，是区间画得太窄：典型的过度精确。", " — that is not bad luck; the intervals are too narrow. Textbook overprecision.")}</div>`);
      else if (hits <= 8) log.push(`<div class="warn">${T("略偏窄。命中 " + hits + " 题在 90% 区间下的概率约", "Slightly too narrow. Hitting " + hits + " under true 90% intervals has probability about")} <b>${(pLE * 100).toFixed(0)}%</b>${T("，再放宽一点。", "; widen a little further.")}</div>`);
      else if (hits === 9) log.push(`<div class="ok">${T("校准得很好：说 90% 就对了 90%。", "Well calibrated: you said 90% and were right 90% of the time.")}</div>`);
      else log.push(`<div class="ok">${T("10/10——可能略偏宽（不足自信），但比过度精确便宜得多。", "10/10 — possibly slightly too wide (underconfident), which is far cheaper than overprecision.")}</div>`);
      log.push(`<div>${T("过度精确 = 宣称 − 实际 =", "Overprecision = claimed − actual =")} <b>${((claimed - actual) * 100).toFixed(0)} ${T("个百分点", "points")}</b>${T("。天气预报员的这个数接近 0；实验室里典型受试者约 30–50。", ". Weather forecasters score near 0; typical lab subjects about 30–50.")}</div>`);
      $("ct-s-hits").textContent = hits + "/10";
      $("ct-s-hits").className = "v " + (hits >= 8 ? "pos" : "neg");
    }
    $("ct-callog").innerHTML = log.join("");
  }
  paintQs(); paintCal();
  $("ct-score").addEventListener("click", scoreIntervals);
  $("ct-reset").addEventListener("click", () => { scored = null; paintQs(); paintCal(); });

  // ---------- ② 规划谬误 ----------
  function paintPlan() {
    const c = CLASSES[cls];
    $("ct-est-v").textContent = est;
    root.querySelectorAll("#ct-cls button").forEach((b) => b.classList.toggle("on", b.dataset.c === cls));
    $("ct-clsmeta").textContent = T(
      `示意分布：实际 ÷ 计划 服从对数正态，中位数 ×${c.med}，对数标准差 ${c.sig}（量级参考 Flyvbjerg 2002、Buehler 等 1994）。`,
      `Illustrative distribution: actual ÷ planned is lognormal with median ×${c.med} and log-sd ${c.sig} (magnitudes after Flyvbjerg 2002, Buehler et al. 1994).`
    );
    // 概率与分位
    const mu = Math.log(c.med);
    const pByEst = Phi((0 - mu) / c.sig);               // P(M ≤ 1)
    const medDays = est * c.med;
    const d80 = est * Math.exp(mu + 0.8416 * c.sig);
    const d90 = est * Math.exp(mu + 1.2816 * c.sig);
    const pWorst = 1 - Phi((Math.log(1.5) - mu) / c.sig); // P(超过 1.5 倍)
    // 直方图
    const edges = []; for (let x = 0.5; x <= 4.0001; x += 0.25) edges.push(+x.toFixed(2));
    const counts = new Array(edges.length - 1).fill(0);
    let over4 = 0;
    for (const z of Z) {
      const m = Math.exp(mu + c.sig * z);
      if (m >= 4) { over4++; continue; }
      if (m < 0.5) { counts[0]++; continue; }
      const k = Math.min(counts.length - 1, Math.floor((m - 0.5) / 0.25));
      counts[k]++;
    }
    const mx = Math.max(...counts, over4);
    const bars = counts.map((n, k) => {
      const lo = edges[k], hi = edges[k + 1];
      const mine = hi <= 1.0001;
      return `<div class="bar2"><div class="lab">×${lo.toFixed(2)}–${hi.toFixed(2)}</div><div class="track"><div class="fill" style="width:${(100 * n / mx).toFixed(1)}%;background:${mine ? "var(--orange)" : "var(--blue)"}"></div></div><div class="val">${(100 * n / Z.length).toFixed(1)}%</div></div>`;
    });
    bars.push(`<div class="bar2"><div class="lab">×4+</div><div class="track"><div class="fill" style="width:${(100 * over4 / mx).toFixed(1)}%;background:var(--red)"></div></div><div class="val">${(100 * over4 / Z.length).toFixed(1)}%</div></div>`);
    $("ct-hist").innerHTML = bars.join("");
    // 日志
    $("ct-planlog").innerHTML = [
      `<div>${T("内部视角：", "Inside view:")} <b>${est}</b> ${T("天。", "days.")}</div>`,
      `<div class="${pByEst < 0.3 ? "bad" : "warn"}">${T("按这个日期完工的概率只有", "Chance of finishing by that date: only")} <b>${pct(pByEst)}</b>${T("。", ".")}</div>`,
      `<div>${T("外部视角中位数：", "Outside-view median:")} <b>${fmtInt(medDays)}</b> ${T("天（×" + c.med + "）。", "days (×" + c.med + ").")}</div>`,
      `<div class="ok">${T("要有 80% 把握，需给到", "For 80% confidence, allow")} <b>${fmtInt(d80)}</b> ${T("天；90% 把握需", "days; for 90%,")} <b>${fmtInt(d90)}</b> ${T("天。", "days.")}</div>`,
      `<div>${T("超过你估计 1.5 倍的概率：", "Chance of running more than 1.5× your estimate:")} <b>${pct(pWorst)}</b>${T("——这就是为什么“最坏情况”乘 1.5–2 才是真的上界。", " — which is why your “worst case” times 1.5–2 is the real upper bound.")}</div>`,
      `<div style="color:var(--muted)">${T("对外承诺用 80% 分位，对内冲刺用中位数，别用内部视角的原始数。", "Commit externally at the 80th percentile, sprint internally at the median, never use the raw inside-view number.")}</div>`,
    ].join("");
    $("ct-s-p").textContent = pct(pByEst); $("ct-s-p").className = "v " + (pByEst < 0.4 ? "neg" : "pos");
    $("ct-s-80").textContent = fmtInt(d80); $("ct-s-80").className = "v acc";
  }
  $("ct-est").addEventListener("input", (e) => { est = +e.target.value; paintPlan(); });
  root.querySelectorAll("#ct-cls button").forEach((b) => b.addEventListener("click", () => { cls = b.dataset.c; paintPlan(); }));
  paintPlan();

  // ---------- ③ 高置 ----------
  $("ct-skills").innerHTML = SKILLS.map((s, i) => `
    <div class="demo-row" style="align-items:center;gap:10px;margin:6px 0">
      <span style="flex:0 0 170px;font-size:13.5px">${s}</span>
      <input class="demo-slider" type="range" min="1" max="99" step="1" value="${skills[i]}" data-s="${i}" style="flex:1" />
      <b style="width:64px;text-align:right" id="ct-sk-${i}">${skills[i]}</b>
    </div>`).join("");
  function paintPlace() {
    const avg = skills.reduce((a, b) => a + b, 0) / skills.length;
    const above = skills.filter((x) => x > 50).length;
    skills.forEach((v, i) => { $("ct-sk-" + i).textContent = v; });
    const bar = (lab, v, color, val) => `<div class="bar2"><div class="lab">${lab}</div><div class="track"><div class="fill" style="width:${v}%;background:${color}"></div></div><div class="val">${val}</div></div>`;
    $("ct-placebars").innerHTML =
      bar(T("你的均值", "Your average"), avg, avg > 55 ? "var(--orange)" : "var(--green)", avg.toFixed(0)) +
      bar(T("人群真实均值", "True population mean"), 50, "var(--blue)", "50") +
      bar(T("调查里的典型均值", "Typical survey mean"), 70, "var(--red)", T("约 65–75", "~65–75"));
    const gap = avg - 50;
    const log = [];
    log.push(`<div>${T("你在", "You put yourself above the median in")} <b>${above}/5</b> ${T("项技能上把自己放在中位数以上；五项均值", "skills; average self-placement")} <b>${avg.toFixed(0)}</b>${T("。", ".")}</div>`);
    log.push(`<div>${T("算术：任何人群的真实百分位均值恒为 50。如果一屋子人都像你这样答，屋里的“平均自评”是", "Arithmetic: the true mean percentile of any population is always 50. If a room full of people answered like you, the room's average self-rating would be")} <b>${avg.toFixed(0)}</b>${T("，比可能的真值高出", ", exceeding what is possible by")} <b>${gap.toFixed(0)}</b> ${T("个百分点——这就是高置的大小。", "points — that is the size of the overplacement.")}</div>`);
    if (gap > 10) log.push(`<div class="bad">${T("斯文森 1981：约 93% 的美国司机自评在中位数以上。你的答卷和他们在同一个方向上。注意：高置在“容易、日常”的技能上最强——对“识别自己的偏差”这一项，你也打了高分吗？", "Svenson 1981: about 93% of U.S. drivers rated themselves above the median. Your answers lean the same way. Note that overplacement is strongest for easy, everyday skills — did you also rate yourself high on “spotting your own biases”?")}</div>`);
    else if (gap < -10) log.push(`<div class="warn">${T("你把自己放在了中位数以下——难任务上常见的“低置”。穆尔–希利：难任务→高估自己分数但低置自己；易任务→反过来。", "You placed yourself below the median — the “underplacement” common on hard tasks. Moore–Healy: hard tasks produce overestimation but underplacement; easy tasks the reverse.")}</div>`);
    else log.push(`<div class="ok">${T("均值接近 50：至少在算术上，你的自评是可能成立的。", "An average near 50: at least arithmetically, your self-ratings could be true.")}</div>`);
    log.push(`<div style="color:var(--muted)">${T("“调查里的典型均值”为示意量级：多数“比一般人强吗”调查里，自评均值落在 65–75 百分位。", "“Typical survey mean” is an illustrative magnitude: in most better-than-average surveys the mean self-rating lands around the 65th–75th percentile.")}</div>`);
    $("ct-placelog").innerHTML = log.join("");
    $("ct-s-place").textContent = avg.toFixed(0);
    $("ct-s-place").className = "v " + (Math.abs(gap) > 10 ? "neg" : "pos");
  }
  root.querySelectorAll("#ct-skills input").forEach((inp) => inp.addEventListener("input", () => { skills[+inp.dataset.s] = +inp.value; paintPlace(); }));
  paintPlace();
}
