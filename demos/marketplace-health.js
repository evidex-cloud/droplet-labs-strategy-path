// 交互演示：双边市场健康度模拟器——按罗斯的三原则（厚度 / 拥堵 / 安全）给一个市场打分。
// 30 天队列模型：买家与卖家按日到达；在每个撮合窗口里买家向卖家发申请，卖家在评估时间预算内逐条评估，
// 评估不完的申请过期；配对成功后有一部分漏到场外、一部分产生纠纷；纠纷吓退后续买家、场外交易带走卖家（反馈回路）。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 参数 ----------
  const P = {
    buyers: 200,      // 买家/天
    sellers: 150,     // 卖家/天
    evalMin: 5,       // 评估一条申请所需分钟
    batch: 6,         // 撮合窗口（小时）；0.25 = 连续撮合
    cap: 5,           // 每个买家最多申请数（50 = 不设上限）
    dispute: 0.01,    // 纠纷率
    leak: 0.10,       // 场外交易概率
    lowq: 0.10,       // 低质量买家占比（机器人/垃圾申请）
    escrow: false,    // 托管与保障
    reput: false,     // 声誉预筛
  };

  const presets = {
    craigslist: { name: T("Craigslist 2008", "Craigslist 2008"), v: { buyers: 300, sellers: 300, evalMin: 3, batch: 0.25, cap: 50, dispute: 0.06, leak: 0.50, lowq: 0.20, escrow: false, reput: false } },
    nyc:        { name: T("纽约高中 2003 年前", "NYC schools pre-2003"), v: { buyers: 900, sellers: 800, evalMin: 60, batch: 0.25, cap: 5, dispute: 0.01, leak: 0.05, lowq: 0.0, escrow: false, reput: false } },
    healthy:    { name: T("健康的市场", "Healthy marketplace"), v: { buyers: 200, sellers: 150, evalMin: 5, batch: 6, cap: 5, dispute: 0.01, leak: 0.10, lowq: 0.10, escrow: true, reput: true } },
    bots:       { name: T("被机器人淹没", "Swamped by bots"), v: { buyers: 2000, sellers: 150, evalMin: 5, batch: 6, cap: 50, dispute: 0.01, leak: 0.10, lowq: 0.80, escrow: true, reput: false } },
  };

  const batchOpts = [
    { v: 0.25, label: T("连续撮合", "Continuous") },
    { v: 1, label: T("每 1 小时", "Every 1h") },
    { v: 6, label: T("每 6 小时", "Every 6h") },
    { v: 24, label: T("每 24 小时", "Every 24h") },
  ];

  // ---------- 模拟 ----------
  // 返回 { daily:[], onDaily:[], thick, inqPerSeller, expiredShare, medianWait, onShare, disputeRate, totals }
  function simulate(p) {
    const days = 30;
    // 杠杆对参数的作用
    const evalMin = p.reput ? p.evalMin * 0.4 : p.evalMin;         // 声誉预筛：先看分数再读，评估时间 −60%
    const lowq = p.reput ? p.lowq * 0.3 : p.lowq;                   // 低质量申请被预筛掉 70%
    const dispute = p.escrow ? p.dispute * 0.3 : p.dispute;         // 托管+保障：纠纷 −70%
    const leak = p.escrow ? p.leak * 0.6 : p.leak;                  // 场内独有的保障让场外交易 −40%
    const H = p.batch;
    const wpd = Math.round(24 / H);                                 // 每天窗口数
    const evalCapWin = (480 / evalMin) / wpd;                       // 每个卖家每窗口（按每天 8 小时）能评估的申请数
    // 信任反馈（静态近似）：纠纷吓退买家；场外交易让卖家不再回来挂单
    const trustB = Math.max(0.3, 1 - 2.5 * dispute);
    const trustS = Math.max(0.4, 1 - 0.6 * leak);
    const OMEGA = 0.6;                                              // 卖家阅读顺序的“同质性”：越高，大家越只看同一批申请

    let sellerPool = p.sellers * trustS * 3;                         // 初始挂单池
    let cohorts = [];                                                // 买家队列 {n, age, good}
    const daily = [], onDaily = [];
    let sumThick = 0, sumInq = 0, nWin = 0;
    let expired = 0, evaluated = 0;
    const waitHist = new Array(80).fill(0);
    let totMatches = 0, totOn = 0, totDisp = 0, totAbandon = 0, totArrive = 0;

    for (let d = 0; d < days; d++) {
      let dayM = 0, dayOn = 0;
      const arriveGood = p.buyers * trustB * (1 - lowq), arriveBot = p.buyers * trustB * lowq;
      totArrive += arriveGood;
      for (let w = 0; w < wpd; w++) {
        // 到达
        cohorts.push({ n: arriveGood / wpd, age: 0, good: true });
        if (arriveBot > 0) cohorts.push({ n: arriveBot / wpd, age: 0, good: false });
        sellerPool += (p.sellers * trustS) / wpd;
        // 队列状态
        let G = 0, Bt = 0;
        for (const c of cohorts) { if (c.good) G += c.n; else Bt += c.n; }
        const Sv = sellerPool;
        sumThick += Sv; nWin++;
        if (Sv < 0.5 || G + Bt < 1e-6) { for (const c of cohorts) c.age += H; cohorts = cohorts.filter((c) => (c.good ? c.age <= 72 : c.age <= 24)); continue; }
        const k = Math.min(p.cap >= 50 ? Sv : p.cap, Sv);          // 每个买家的申请数
        const apps = (G + Bt) * k;
        const a = apps / Sv;                                         // 每个卖家收到的申请
        sumInq += a;
        const e = Math.min(a, evalCapWin);                           // 能评估的
        const f = e / a;                                             // 单条申请被评估的概率
        expired += (a - e) * Sv; evaluated += e * Sv;
        const shareGood = G / (G + Bt);
        // 超载的卖家会干脆不回（“没人回”现象）：负荷 ρ = 收到 / 能评估
        const rho = a / evalCapWin;
        // 分批撮合让报价在窗口内被协调（像延迟接受那样：卖家只需给看过的申请排序，不用逐条回复），窗口越长协调越充分
        const coord = H >= 24 ? 1 : H >= 6 ? 0.35 : H >= 1 ? 0.1 : 0;
        const respond = rho <= 1 ? 1 : Math.pow(rho, -0.8 * (1 - coord));
        // 会发出录用/报价的卖家：还在回复，且评估过的申请里至少有一条优质（泊松近似）
        const offering = Sv * respond * (1 - Math.exp(-e * shareGood));
        // 被“某个卖家”看到过的不同优质买家数：
        //   独立阅读：G·(1−(1−f)^k)；同质阅读（大家都只看排在前面的同一批）：Sv·e·shareGood / k
        const dIndep = G * (1 - Math.pow(1 - f, k));
        const dCommon = Math.min(G, (Sv * e * shareGood) / k);
        const D = Math.pow(Math.max(dIndep, 1e-9), 1 - OMEGA) * Math.pow(Math.max(dCommon, 1e-9), OMEGA);
        // 报价撞车：连续撮合时 offering 个卖家各挑一个自己看过的买家，买家只接一个（球入箱）；分批时被协调
        const collide = D > 0 ? D * (1 - Math.exp(-offering / D)) : 0;
        let m = coord * Math.min(offering, D) + (1 - coord) * collide;
        m = Math.min(m, G, Sv);
        // 从优质买家队列里按比例移除配对成功者，记录等待时间
        if (m > 0 && G > 0) {
          const frac = m / G;
          for (const c of cohorts) {
            if (!c.good) continue;
            const taken = c.n * frac;
            waitHist[Math.min(79, Math.round(c.age + H / 2))] += taken;
            c.n -= taken;
          }
        }
        sellerPool -= m;                                             // 成交的挂单离场
        // 安全：场外与纠纷
        const leaked = m * leak, on = m - leaked;
        totMatches += m; totOn += on; totDisp += on * dispute;
        dayM += m; dayOn += on;
        // 老化与离场：买家 72 小时放弃；机器人 24 小时后消失
        for (const c of cohorts) c.age += H;
        const keep = [];
        for (const c of cohorts) {
          if (c.n < 1e-6) continue;
          if (c.good && c.age > 72) { totAbandon += c.n; continue; }
          if (!c.good && c.age > 24) continue;
          keep.push(c);
        }
        cohorts = keep;
      }
      sellerPool *= (1 - 1 / 14);                                    // 未成交挂单平均 14 天过期
      daily.push(dayM); onDaily.push(dayOn);
    }
    // 中位等待
    let acc = 0, medianWait = 0; const half = totMatches / 2;
    for (let i = 0; i < waitHist.length; i++) { acc += waitHist[i]; if (acc >= half) { medianWait = i; break; } }
    return {
      daily, onDaily,
      thick: sumThick / nWin, inqPerSeller: sumInq / nWin,
      expiredShare: expired + evaluated > 0 ? expired / (expired + evaluated) : 0,
      medianWait,
      onShare: 1 - leak, disputeRate: dispute,
      abandonShare: totArrive > 0 ? totAbandon / totArrive : 0,
      totMatches, totOn, totDisp, totAbandon,
    };
  }

  // ---------- UI ----------
  const sliders = [
    { k: "buyers", min: 10, max: 2000, step: 10, lab: T("买家 / 天", "Buyers per day"), fmt: (v) => String(v) },
    { k: "sellers", min: 10, max: 1000, step: 10, lab: T("卖家 / 天", "Sellers per day"), fmt: (v) => String(v) },
    { k: "evalMin", min: 1, max: 60, step: 1, lab: T("评估一条申请所需分钟", "Minutes to evaluate one offer"), fmt: (v) => v + T(" 分", " min") },
    { k: "cap", min: 1, max: 50, step: 1, lab: T("每个买家最多申请数", "Max applications per buyer"), fmt: (v) => (v >= 50 ? T("不限", "no cap") : String(v)) },
    { k: "dispute", min: 0, max: 0.2, step: 0.005, lab: T("纠纷 / 欺诈率", "Dispute / fraud rate"), fmt: (v) => (v * 100).toFixed(1) + "%" },
    { k: "leak", min: 0, max: 0.8, step: 0.05, lab: T("场外交易概率", "Off-platform leakage probability"), fmt: (v) => Math.round(v * 100) + "%" },
    { k: "lowq", min: 0, max: 0.9, step: 0.05, lab: T("低质量买家占比（机器人 / 垃圾申请）", "Low-quality buyers (bots / spam)"), fmt: (v) => Math.round(v * 100) + "%" },
  ];

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🩺 市场体检仪：用罗斯的三原则给一个双边市场打分", "🩺 Marketplace check-up: score a two-sided market on Roth's three principles")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("预设场景", "Presets")}</label>
        <div class="demo-btns" id="mh-presets">${Object.entries(presets).map(([k, p]) => `<button class="demo-btn" data-preset="${k}">${p.name}</button>`).join("")}</div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("市场参数（30 天模拟）", "Market parameters (30-day simulation)")}</label>
          ${sliders.map((s) => `
            <div class="demo-row"><span>${s.lab}${T("：", ": ")}<b id="mh-v-${s.k}"></b></span></div>
            <input class="demo-slider" type="range" id="mh-in-${s.k}" min="${s.min}" max="${s.max}" step="${s.step}" />`).join("")}
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("撮合窗口（分批 vs 连续）", "Matching window (batched vs continuous)")}</label>
          <div class="demo-seg" id="mh-batch">${batchOpts.map((o) => `<button data-b="${o.v}">${o.label}</button>`).join("")}</div>
          <label class="demo-label" style="margin-top:14px">${T("设计杠杆（点击开关，右侧显示对总配对数的影响）", "Design levers (toggle; the effect on total matches is shown)")}</label>
          <div class="demo-btns">
            <button class="demo-btn" id="mh-escrow">${T("托管 + 保障", "Escrow + guarantee")}</button>
            <button class="demo-btn" id="mh-reput">${T("声誉预筛", "Reputation pre-screen")}</button>
          </div>
          <div class="demo-log" id="mh-levers"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("三个仪表", "Three gauges")}</label>
        <div class="cmp-3" id="mh-gauges"></div>
        <div class="stat-row">
          <div class="stat"><div class="k">${T("30 天总配对", "Matches, 30 days")}</div><div class="v acc" id="mh-tot"></div></div>
          <div class="stat"><div class="k">${T("场内完成", "Completed on-platform")}</div><div class="v" id="mh-on"></div></div>
          <div class="stat"><div class="k">${T("纠纷单数", "Disputes")}</div><div class="v neg" id="mh-disp"></div></div>
          <div class="stat"><div class="k">${T("等不到而离开的买家", "Buyers who gave up")}</div><div class="v" id="mh-ab"></div></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("每日配对数（30 天）", "Daily matches (30 days)")}</label>
        <div id="mh-chart"></div>
      </div>
      <p class="demo-tip">${T(
        "先切到“健康的市场”，然后把<strong>买家/天拉到最大、申请数改成“不限”</strong>：厚度仪表（每个卖家收到的申请）飙升，可拥堵仪表同时爆掉——过期申请过半、成交反而下跌。再把申请上限调回 3～5，或把撮合窗口改成每 24 小时，看配对数恢复。最后试试“Craigslist 2008”：把买家和卖家各加十倍，成交是多了，安全仪表照样是红的——<strong>安全不能靠流量修</strong>，只有托管与保障（再把场外交易概率压下去）能让它变绿。",
        "Start with “Healthy marketplace,” then <strong>drag buyers per day to the maximum and set applications to “no cap”</strong>: the thickness gauge (inquiries per seller) soars, but congestion explodes with it — more than half the applications expire and matches actually fall. Now bring the cap back to 3–5, or switch the window to every 24h, and watch matches recover. Finally try “Craigslist 2008”: ten times the buyers and sellers means more matches, yet the safety gauge stays red — <strong>safety cannot be fixed with volume</strong>; only escrow and guarantees (and pushing leakage down) turn it green."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);
  const fmtN = (x) => Math.round(x).toLocaleString(en ? "en-US" : "zh-CN");
  const fmtD = (x) => (x >= 0 ? "+" : "−") + fmtN(Math.abs(x));

  function gauge(label, val, max, color, txt) {
    const w = Math.max(0, Math.min(100, (val / max) * 100));
    return `<div class="bar2"><span class="lab">${label}</span><div class="track"><div class="fill" style="width:${w.toFixed(1)}%;background:${color}"></div></div><span class="val">${txt}</span></div>`;
  }
  const pill = (ok, okTxt, badTxt) => `<span class="pill ${ok ? "ok" : "bad"}">${ok ? okTxt : badTxt}</span>`;

  function paintGauges(r) {
    const thickOk = r.thick >= 5 && r.inqPerSeller >= 1;
    const congOk = r.expiredShare <= 0.25 && r.medianWait <= 24;
    const safeOk = r.onShare >= 0.8 && r.disputeRate <= 0.02;
    $("mh-gauges").innerHTML = `
      <div class="cmp-cell ${thickOk ? "hl" : ""}"><h5>${T("① 厚度", "① Thickness")} ${pill(thickOk, T("够厚", "thick enough"), r.thick < 5 ? T("太薄", "too thin") : T("卖家没人问", "sellers idle"))}</h5>
        ${gauge(T("买家可见卖家", "options / buyer"), r.thick, 60, "var(--orange)", r.thick.toFixed(1))}
        ${gauge(T("卖家收到申请", "inquiries / seller"), r.inqPerSeller, 100, "var(--orange)", r.inqPerSeller.toFixed(1))}
        <div class="demo-meta">${T("每个撮合窗口里，一个买家平均能看到几个卖家、一个卖家平均收到几条申请。目标：买家至少 5 个选项。", "Per matching window: sellers visible to a buyer, and inquiries received by a seller. Target: at least 5 options per buyer.")}</div></div>
      <div class="cmp-cell ${congOk ? "hl" : ""}"><h5>${T("② 拥堵", "② Congestion")} ${pill(congOk, T("不堵", "uncongested"), T("堵了", "congested"))}</h5>
        ${gauge(T("过期申请", "expired offers"), r.expiredShare * 100, 100, r.expiredShare > 0.25 ? "var(--red)" : "var(--blue)", Math.round(r.expiredShare * 100) + "%")}
        ${gauge(T("中位成交时长", "median time-to-match"), r.medianWait, 72, r.medianWait > 24 ? "var(--red)" : "var(--blue)", r.medianWait + "h")}
        <div class="demo-meta">${T("卖家评估不完的申请就过期；买家等超过 72 小时就放弃。目标：过期 ≤ 25%，中位时长 ≤ 24 小时。", "Offers a seller cannot evaluate in time expire; buyers give up after 72 hours. Target: expired ≤ 25%, median ≤ 24h.")}</div></div>
      <div class="cmp-cell ${safeOk ? "hl" : ""}"><h5>${T("③ 安全", "③ Safety")} ${pill(safeOk, T("安全", "safe"), T("不安全", "unsafe"))}</h5>
        ${gauge(T("场内完成率", "on-platform share"), r.onShare * 100, 100, r.onShare < 0.8 ? "var(--red)" : "var(--green)", Math.round(r.onShare * 100) + "%")}
        ${gauge(T("纠纷率", "dispute rate"), r.disputeRate * 100, 20, r.disputeRate > 0.02 ? "var(--red)" : "var(--green)", (r.disputeRate * 100).toFixed(1) + "%")}
        <div class="demo-meta">${T("场外交易带走卖家（供给变薄），纠纷吓退后续买家（需求变薄）。目标：场内 ≥ 80%，纠纷 ≤ 2%。", "Leakage removes sellers (supply thins); disputes scare off later buyers (demand thins). Target: on-platform ≥ 80%, disputes ≤ 2%.")}</div></div>`;
    $("mh-tot").textContent = fmtN(r.totMatches);
    $("mh-on").textContent = fmtN(r.totOn);
    $("mh-disp").textContent = fmtN(r.totDisp);
    $("mh-ab").textContent = fmtN(r.totAbandon);
  }

  function paintLevers(cur) {
    // 每个杠杆：把它翻转后总配对数的变化
    const alt = (mod) => simulate({ ...P, ...mod }).totMatches - cur.totMatches;
    const contin = P.batch <= 0.25;
    const noCap = P.cap >= 50;
    const rows = [
      [T("分批撮合", "Batching"), contin ? T("当前：连续 → 改为每 24 小时", "now continuous → every 24h") : T("当前：分批 → 改为连续", "now batched → continuous"), alt({ batch: contin ? 24 : 0.25 })],
      [T("申请上限", "Application cap"), noCap ? T("当前：不限 → 改为 5", "now no cap → 5") : T("当前：" + P.cap + " → 不限", "now " + P.cap + " → no cap"), alt({ cap: noCap ? 5 : 50 })],
      [T("托管 + 保障", "Escrow + guarantee"), P.escrow ? T("当前：开 → 关", "now on → off") : T("当前：关 → 开", "now off → on"), alt({ escrow: !P.escrow })],
      [T("声誉预筛", "Reputation pre-screen"), P.reput ? T("当前：开 → 关", "now on → off") : T("当前：关 → 开", "now off → on"), alt({ reput: !P.reput })],
    ];
    $("mh-levers").innerHTML = rows.map(([n, s, d]) => `<div class="${d > 0 ? "ok" : d < 0 ? "bad" : ""}"><b>${n}</b> · ${s}${T("：总配对 ", ": matches ")}<b>${fmtD(d)}</b></div>`).join("");
  }

  function paintChart(r) {
    const res = lineChart({
      fns: [
        { f: (x) => r.daily[Math.min(29, Math.max(0, Math.round(x) - 1))], cls: "line" },
        { f: (x) => r.onDaily[Math.min(29, Math.max(0, Math.round(x) - 1))], cls: "line4" },
      ],
      lo: 1, hi: 30, samples: 29, xlabel: T("第几天", "day"), forceZero: true, uid: "mh",
    });
    $("mh-chart").innerHTML = chartBlock(res, [["var(--orange)", T("配对数", "matches")], ["var(--green)", T("其中场内完成", "completed on-platform")]]);
  }

  function syncControls() {
    for (const s of sliders) { $("mh-in-" + s.k).value = P[s.k]; $("mh-v-" + s.k).textContent = s.fmt(P[s.k]); }
    root.querySelectorAll("#mh-batch button").forEach((b) => b.classList.toggle("on", +b.dataset.b === P.batch));
    $("mh-escrow").classList.toggle("active", P.escrow);
    $("mh-reput").classList.toggle("active", P.reput);
  }

  function paint() {
    syncControls();
    const r = simulate(P);
    paintGauges(r);
    paintLevers(r);
    paintChart(r);
  }

  // 事件
  for (const s of sliders) {
    $("mh-in-" + s.k).addEventListener("input", (e) => {
      P[s.k] = +e.target.value;
      root.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
      paint();
    });
  }
  root.querySelectorAll("#mh-batch button").forEach((b) => b.addEventListener("click", () => {
    P.batch = +b.dataset.b;
    root.querySelectorAll("[data-preset]").forEach((x) => x.classList.remove("active"));
    paint();
  }));
  $("mh-escrow").addEventListener("click", () => { P.escrow = !P.escrow; paint(); });
  $("mh-reput").addEventListener("click", () => { P.reput = !P.reput; paint(); });
  root.querySelectorAll("[data-preset]").forEach((b) => b.addEventListener("click", () => {
    Object.assign(P, presets[b.dataset.preset].v);
    root.querySelectorAll("[data-preset]").forEach((x) => x.classList.toggle("active", x === b));
    paint();
  }));

  Object.assign(P, presets.healthy.v);
  root.querySelector('[data-preset="healthy"]').classList.add("active");
  paint();
}
