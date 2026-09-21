// 交互演示：β–δ 沙盘——用两个滑块（β 现时偏差、δ 长期耐心）看三件事：
// ① 偏好反转（100 现在 vs X 之后，同一对选择推后 365 天）与贴现函数 D(t) 的形状；
// ② 健身房：签约那天“计划去几次” vs 每天早上“真的去几次”，天真者 vs 清醒者的签约选择；
// ③ 承诺装置：一个今天付成本、以后得好处的任务，天真者/清醒者/理性人各在哪一天动手，以及让“今天就做”成为最优的最低罚金。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  const S = {
    beta: 0.7, delta: 0.95, tab: "rev",
    // ① 偏好反转
    X: 110, d: 1, shift: 365,
    // ② 健身房
    fee: 70, pass: 10, b: 25, cmax: 60, N: 30, soph: false,
    // ③ 承诺装置
    c0: 10, g: 0, Tdays: 10, pen: 0,
  };

  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  const f2 = (x) => x.toFixed(2);

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("⏳ β–δ 沙盘：今天的我 vs 明天的我", "⏳ The β–δ planner: today's self vs tomorrow's self")}</div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("β（现时偏差：“现在”以外的一切额外打的折）=", "β (present bias: the extra discount on everything that is not “now”) =")} <b id="bd-beta-v">${f2(S.beta)}</b></label>
          <input class="demo-slider" type="range" min="0.3" max="1" step="0.01" value="${S.beta}" id="bd-beta" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("δ（长期耐心：每过一期打的折）=", "δ (long-run patience: the per-period discount) =")} <b id="bd-delta-v">${S.delta.toFixed(3)}</b></label>
          <input class="demo-slider" type="range" min="0.8" max="1" step="0.005" value="${S.delta}" id="bd-delta" />
        </div>
      </div>
      <div class="demo-block">
        <div class="demo-seg" id="bd-tabs">
          <button data-tab="rev" class="on">${T("① 偏好反转", "① Preference reversal")}</button>
          <button data-tab="gym">${T("② 健身房", "② The gym")}</button>
          <button data-tab="com">${T("③ 承诺装置", "③ Commitment device")}</button>
        </div>
      </div>
      <div id="bd-ctl"></div>
      <div id="bd-out"></div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("偏好反转？", "Reversal?")}</div><div class="v" id="bd-s1">–</div></div>
        <div class="stat"><div class="k">${T("到馆：实际 / 计划", "Gym visits: actual / planned")}</div><div class="v" id="bd-s2">–</div></div>
        <div class="stat"><div class="k">${T("每次实际到馆的成本", "Cost per actual visit")}</div><div class="v" id="bd-s3">–</div></div>
        <div class="stat"><div class="k">${T("让今天动手的最低日罚金", "Min daily penalty to act today")}</div><div class="v" id="bd-s4">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "先把 δ 固定，把 β 从 1 慢慢拖到 0.7：<strong>关于未来的一切都没变，变的只是“现在”</strong>——反转出现了、健身房的实际到馆次数掉到计划之下、任务被一天天推后。然后到第 ③ 页找那个让未来的自己听话的最小罚金：那就是一个承诺装置的价格。再把 β 拖回 1，看理性人为什么几乎不需要它。",
        "Keep δ fixed and slide β slowly from 1 down to 0.7: <strong>nothing about the future changes — only “now” does</strong> — yet the reversal appears, actual gym visits fall below the plan, and the task slips day after day. Then go to tab ③ and find the smallest penalty that makes your future self obey: that is the price of a commitment device. Slide β back to 1 to see why an exponential discounter barely needs one."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);
  const ctl = $("bd-ctl"), out = $("bd-out");

  // ---------- 计算 ----------
  // ① 偏好反转
  function calcRev() {
    const { beta, delta, X, d } = S;
    const nowX_bd = beta * Math.pow(delta, d) * X, nowX_exp = Math.pow(delta, d) * X;
    // 推后 shift 天：两个选项都在未来，β 与 δ^shift 同乘两边，比较 100 vs δ^d·X（两种模型相同）
    const laterX = Math.pow(delta, d) * X;
    const bdNow = nowX_bd > 100 ? "later" : "now";
    const bdLater = laterX > 100 ? "later" : "now";
    const exNow = nowX_exp > 100 ? "later" : "now";
    const exLater = laterX > 100 ? "later" : "now";
    return { nowX_bd, nowX_exp, laterX, bdNow, bdLater, exNow, exLater, reversal: bdNow !== bdLater };
  }
  // ② 健身房：每天的努力成本 c 在 [0, cmax] 上均匀分布；好处 b 下一期到。
  // 签约那天看：值得去 ⇔ δ·b > c（β 同乘两边，约掉）；当天早上看：值得去 ⇔ β·δ·b > c。
  function calcGym() {
    const { beta, delta, fee, pass, b, cmax, N } = S;
    const frac = (x) => Math.min(1, Math.max(0, x / cmax));
    const planned = N * frac(delta * b);
    const actual = N * frac(beta * delta * b);
    const actualPass = N * frac(beta * delta * b - pass);
    // 从签约日看的总剩余（不含 β，因两方案同乘）：在去的日子上积分 (A − c)，c 从 0 到阈值 x
    const surplus = (A, x) => { const u = Math.max(0, Math.min(x, cmax)); return (u * A - u * u / 2) / cmax * N; };
    const naifMonthly = surplus(delta * b, delta * b) - fee;
    const naifPass = surplus(delta * b - pass, delta * b - pass);
    const sophMonthly = surplus(delta * b, beta * delta * b) - fee;
    const sophPass = surplus(delta * b - pass, beta * delta * b - pass);
    const naifChoice = naifMonthly >= naifPass ? "monthly" : "pass";
    const sophChoice = sophMonthly >= sophPass ? "monthly" : "pass";
    const costPerVisit = actual > 0.05 ? fee / actual : Infinity;
    return { planned, actual, actualPass, naifMonthly, naifPass, sophMonthly, sophPass, naifChoice, sophChoice, costPerVisit };
  }
  // ③ 承诺装置：任务成本 c_t = c0·(1+g)^t，必须在第 Tdays 天前做完；每拖一天次日付罚金 pen。
  function calcCom() {
    const { beta, delta, c0, g, Tdays, pen } = S;
    const c = (t) => c0 * Math.pow(1 + g, t);
    const Ssum = (k) => { let s = 0; for (let i = 1; i <= k; i++) s += Math.pow(delta, i); return s; }; // Σ_{i=1..k} δ^i
    const waitCost = (t, tp, p) => Math.pow(delta, tp - t) * c(tp) + p * Ssum(tp - t);       // 从 t 看，在 tp 做的贴现成本（不含 β）
    // 理性人（β=1）的计划：最小化 δ^t c_t + p·S(t)
    let planDay = 0, best = Infinity;
    for (let t = 0; t <= Tdays; t++) { const v = waitCost(0, t, pen); if (v < best - 1e-9) { best = v; planDay = t; } }
    // 天真者：每天问“今天做，还是（我以为会守约的）明天做？”
    let naifDay = Tdays;
    const naifTrace = [];
    for (let t = 0; t < Tdays; t++) {
      let w = Infinity; for (let tp = t + 1; tp <= Tdays; tp++) w = Math.min(w, waitCost(t, tp, pen));
      const doNow = c(t) <= beta * w + 1e-9;
      naifTrace.push({ t, now: c(t), wait: beta * w, doNow });
      if (doNow) { naifDay = t; break; }
    }
    const naifForced = naifDay === Tdays && !(naifTrace.length && naifTrace[naifTrace.length - 1].doNow);
    // 清醒者：逆向归纳——知道明天的自己也有 β
    const doAt = new Array(Tdays + 1).fill(Tdays);
    for (let t = Tdays - 1; t >= 0; t--) {
      const nxt = doAt[t + 1];
      doAt[t] = c(t) <= beta * waitCost(t, nxt, pen) + 1e-9 ? t : nxt;
    }
    const sophDay = doAt[0];
    // 让天真者第 0 天就动手的最低日罚金：对每个 t' 求 p ≥ (c0/β − δ^t' c_t')/S(t')，取最大
    let pstar = 0;
    for (let tp = 1; tp <= Tdays; tp++) {
      const need = (c0 / beta - Math.pow(delta, tp) * c(tp)) / Ssum(tp);
      if (need > pstar) pstar = need;
    }
    return { c, planDay, naifDay, naifForced, sophDay, pstar, naifTrace };
  }

  // ---------- 控件（切换页时渲染一次） ----------
  function slider(id, label, key, min, max, step, fmt) {
    return `<label class="demo-label">${label} <b id="${id}-v">${fmt(S[key])}</b></label>
      <input class="demo-slider" type="range" min="${min}" max="${max}" step="${step}" value="${S[key]}" id="${id}" data-key="${key}" />`;
  }
  const FMT = { X: String, d: String, shift: String, fee: String, pass: String, b: String, cmax: String, c0: String, g: (v) => Math.round(v * 100) + "%", Tdays: String, pen: f1 };

  function paintCtl() {
    if (S.tab === "rev") {
      ctl.innerHTML = `<div class="demo-grid"><div class="demo-block">
        ${slider("bd-X", T("之后的金额 X =", "Later amount X ="), "X", 100, 150, 1, FMT.X)}
        ${slider("bd-d", T("延迟 d（天）=", "Delay d (days) ="), "d", 1, 30, 1, FMT.d)}
      </div><div class="demo-block">
        ${slider("bd-shift", T("把两个选项一起推后（天）=", "Shift both options by (days) ="), "shift", 7, 730, 1, FMT.shift)}
        <div class="demo-meta">${T("塞勒 1981 的经典问法：100 今天 vs 110 明天；同一对选择推到 365 与 366 天后。", "Thaler's 1981 pattern: 100 today vs 110 tomorrow; the same pair pushed to days 365 and 366.")}</div>
      </div></div>`;
    } else if (S.tab === "gym") {
      ctl.innerHTML = `<div class="demo-grid"><div class="demo-block">
        ${slider("bd-fee", T("包月费 =", "Monthly fee ="), "fee", 20, 150, 1, FMT.fee)}
        ${slider("bd-pass", T("单次卡价格 =", "Per-visit pass price ="), "pass", 2, 30, 1, FMT.pass)}
      </div><div class="demo-block">
        ${slider("bd-b", T("一次锻炼的延迟好处 b（次日到账）=", "Delayed benefit of one workout b (arrives next day) ="), "b", 5, 60, 1, FMT.b)}
        ${slider("bd-cmax", T("当天努力成本 c 的上限（每天的 c 在 0～c_max 之间均匀随机）=", "Max effort cost c (each day's c is uniform on 0…c_max) ="), "cmax", 10, 120, 1, FMT.cmax)}
      </div></div>
      <div class="demo-block"><div class="demo-seg" id="bd-soph">
        <button data-s="0" class="${S.soph ? "" : "on"}">${T("天真者（以为明天的 β = 1）", "Naïf (believes tomorrow's β = 1)")}</button>
        <button data-s="1" class="${S.soph ? "on" : ""}">${T("清醒者（知道明天的 β 也 < 1）", "Sophisticate (knows tomorrow's β < 1 too)")}</button>
      </div></div>`;
      root.querySelectorAll("#bd-soph button").forEach((btn) => btn.addEventListener("click", () => {
        S.soph = btn.dataset.s === "1";
        root.querySelectorAll("#bd-soph button").forEach((b) => b.classList.toggle("on", b === btn));
        paintOut();
      }));
    } else {
      ctl.innerHTML = `<div class="demo-grid"><div class="demo-block">
        ${slider("bd-c0", T("今天做的成本 c₀ =", "Cost of doing it today c₀ ="), "c0", 1, 40, 1, FMT.c0)}
        ${slider("bd-g", T("成本每天增长 =", "Cost grows per day by ="), "g", 0, 0.6, 0.01, FMT.g)}
      </div><div class="demo-block">
        ${slider("bd-T", T("硬截止日 T（天）=", "Hard deadline T (days) ="), "Tdays", 2, 30, 1, FMT.Tdays)}
        ${slider("bd-pen", T("承诺装置：每拖一天、次日扣的罚金 p =", "Commitment device: penalty p charged next day per day of delay ="), "pen", 0, 20, 0.1, FMT.pen)}
      </div></div>`;
    }
    ctl.querySelectorAll("input[data-key]").forEach((inp) => inp.addEventListener("input", (e) => {
      const k = e.target.dataset.key; S[k] = +e.target.value;
      $(e.target.id + "-v").textContent = FMT[k](S[k]);
      paintOut();
    }));
  }

  // ---------- 输出（每次滑动重绘） ----------
  const choiceTxt = (ch, amt) => ch === "now" ? T("选 100（现在）", "take 100 (now)") : T("选 " + amt + "（之后）", "take " + amt + " (later)");

  function outRev() {
    const r = calcRev();
    const { beta, delta, X, shift, d } = S;
    const res = lineChart({
      fns: [
        { f: (t) => Math.pow(delta, t), cls: "line2" },
        { f: (t) => (t <= 0 ? 1 : beta * Math.pow(delta, t)), cls: "line" },
      ],
      lo: 0, hi: 30, xlabel: T("t（天）", "t (days)"), markerX: d, markerLabel: T("延迟 d", "delay d"), forceZero: true, uid: "bd",
    });
    out.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("贴现函数 D(t)：第 t 天的 1 块钱，今天值多少。β–δ 的曲线在 t=0 处有一个悬崖，之后与指数曲线平行。", "Discount function D(t): what 1 unit on day t is worth today. The β–δ curve has a cliff at t=0, then runs parallel to the exponential.")}</label>
        ${chartBlock(res, [["var(--blue)", T("指数贴现 δ^t", "Exponential δ^t")], ["var(--orange)", T("β–δ：t=0 时 1，之后 β·δ^t", "β–δ: 1 at t=0, then β·δ^t")]])}
      </div>
      <div class="cmp">
        <div class="cmp-cell cold">
          <h5>${T("指数贴现者（β = 1）", "Exponential discounter (β = 1)")}</h5>
          <div>${T("现在：", "Now: ")}100 vs δ^d·X = ${f1(r.nowX_exp)} → <b>${choiceTxt(r.exNow, X)}</b></div>
          <div>${T("推后 " + shift + " 天：", "Shifted " + shift + " days: ")}${T("两边同乘 δ^" + shift + "，约掉 → ", "both sides carry δ^" + shift + ", cancel → ")}100 vs ${f1(r.laterX)} → <b>${choiceTxt(r.exLater, X)}</b></div>
          <div class="demo-meta">${T("两帧里两项的比值都是 δ^d，选择永远一致——这就是时间一致性。", "In both frames the ratio is δ^d, so the choice never changes — time consistency.")}</div>
        </div>
        <div class="cmp-cell ${r.reversal ? "hl" : ""}">
          <h5>${T("β–δ 贴现者（β = " + f2(beta) + "）", "β–δ discounter (β = " + f2(beta) + ")")}</h5>
          <div>${T("现在：", "Now: ")}100 vs β·δ^d·X = ${f1(r.nowX_bd)} → <b>${choiceTxt(r.bdNow, X)}</b></div>
          <div>${T("推后 " + shift + " 天：", "Shifted " + shift + " days: ")}${T("β 两边都有，约掉 → ", "β multiplies both sides, cancels → ")}100 vs ${f1(r.laterX)} → <b>${choiceTxt(r.bdLater, X)}</b></div>
          <div class="demo-meta">${r.reversal
            ? T("<b>反转：</b>今天说“要现在的 100”，一年后的同一对选择却说“要多的那份”。等那天真的到来，又会变回“要现在的”。", "<b>Reversal:</b> today you take the immediate 100; for the same pair a year out you pick the larger amount. When that day actually arrives, you flip back.")
            : T("没有反转：需要 β·δ^d·X < 100 < δ^d·X。试试把 β 调低，或把 X 调到 110 附近。", "No reversal: it needs β·δ^d·X < 100 < δ^d·X. Lower β, or move X toward 110.")}</div>
        </div>
      </div>
      <div class="demo-log">
        <div class="${r.reversal ? "warn" : ""}">${T("反转条件：", "Reversal condition: ")}β·δ^d·X &lt; 100 &lt; δ^d·X ⇔ ${f1(r.nowX_bd)} &lt; 100 &lt; ${f1(r.laterX)}${r.reversal ? T(" ✓ 成立", " ✓ holds") : T(" ✗ 不成立", " ✗ fails")}</div>
        <div>${T("注意 δ 只决定“晚 d 天要补多少”，与推后多久无关；β 只作用于“现在”这一期。指数贴现给不出塞勒的答案，β–δ 可以。", "Note δ alone sets “how much extra for waiting d days,” regardless of how far out; β acts only on the “now” period. Exponential discounting cannot produce Thaler's pattern; β–δ can.")}</div>
      </div>`;
  }

  function outGym() {
    const g = calcGym();
    const { beta, delta, fee, pass, b, N, soph } = S;
    const bar = (lab, v, color) => `<div class="bar2"><div class="lab">${lab}</div><div class="track"><div class="fill" style="width:${(100 * v / N).toFixed(1)}%;background:${color}"></div></div><div class="val">${f1(v)} ${T("次", "visits")}</div></div>`;
    const planTxt = (ch) => ch === "monthly" ? T("包月", "monthly") : T("次卡", "the per-visit pass");
    out.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("一个月 " + N + " 天，哪些天会去？签约那天看：去 ⇔ c < δ·b = " + f1(delta * b) + "；当天早上看：去 ⇔ c < β·δ·b = " + f1(beta * delta * b), "Of " + N + " days, which ones do you go? From sign-up day: go ⇔ c < δ·b = " + f1(delta * b) + "; on the morning itself: go ⇔ c < β·δ·b = " + f1(beta * delta * b))}</label>
        ${bar(T("计划到馆", "Planned"), g.planned, "var(--blue)")}
        ${bar(T("实际到馆", "Actual"), g.actual, "var(--orange)")}
        ${bar(T("次卡下实际", "Actual w/ pass"), g.actualPass, "var(--muted)")}
      </div>
      <div class="demo-log">
        ${soph ? `
          <div>${T("清醒者按<b>真实</b>到馆次数算两种方案的净值：包月 = ", "The sophisticate values both plans at <b>actual</b> attendance: monthly = ")}${f1(g.sophMonthly)}${T("，次卡 = ", ", pass = ")}${f1(g.sophPass)}</div>
          <div class="ok">${T("→ 选 ", "→ chooses ")}<b>${planTxt(g.sophChoice)}</b>${g.sophChoice === "monthly"
            ? T("——注意：她明知自己去不够，却仍可能选包月，因为包月把“去”的边际价格压到零，是一个<b>对付明天的自己的承诺装置</b>。把包月费调高，看她何时改选次卡。", " — note: knowing she will under-attend, she may still pick monthly, because it makes the marginal price of going zero: a <b>commitment device against tomorrow's self</b>. Raise the fee to see when she switches to the pass.")
            : T("——包月费太贵，不值得当承诺装置；按次付更划算。", " — the fee is too high to be worth as a commitment device; paying per visit is the better deal.")}</div>`
        : `
          <div>${T("天真者按<b>计划</b>到馆次数算：包月净值 = ", "The naïf values plans at <b>planned</b> attendance: monthly = ")}${f1(g.naifMonthly)}${T("，次卡 = ", ", pass = ")}${f1(g.naifPass)}${T(" → 选 ", " → chooses ")}<b>${planTxt(g.naifChoice)}</b></div>
          <div class="${g.costPerVisit > pass ? "bad" : "warn"}">${T("实际每次到馆成本 = " + fee + " ÷ " + f1(g.actual) + " = ", "Actual cost per visit = " + fee + " ÷ " + f1(g.actual) + " = ")}<b>${isFinite(g.costPerVisit) ? f1(g.costPerVisit) : "∞"}</b>${g.costPerVisit > pass ? T("，高于单次卡的 " + pass + "——这就是“付钱不去健身房”的缺口。", ", above the " + pass + " pass — the “paying not to go” gap.") : T("，仍低于单次卡的 " + pass + "。把 β 拖低，看它翻过去。", ", still below the " + pass + " pass. Lower β and watch it cross.")}</div>`}
        <div>${T("DellaVigna 与 Malmendier 2006：包月会员月费约 70 美元以上、月均到馆约 4.3 次，折合每次约 17 美元以上，而单次卡约 10 美元（均为约数）。把 β 拖到 0.4～0.5 附近，到馆次数会接近这个数。", "DellaVigna & Malmendier 2006: monthly members paid roughly $70+ a month and attended about 4.3 times, roughly $17+ per visit, versus a roughly $10 per-visit pass (all approximate). Drag β to about 0.4–0.5 to reproduce that attendance.")}</div>
      </div>`;
  }

  function outCom() {
    const r = calcCom();
    const { beta, Tdays, pen } = S;
    const strip = (day, cls) => `<div class="strip">${Array.from({ length: Tdays + 1 }, (_, t) => `<div class="strip-cell ${t < day ? "lose" : t === day ? cls : ""}" title="${T("第 ", "day ")}${t}"></div>`).join("")}</div>`;
    const row = (lab, day, cls) => `<div class="demo-row"><div style="min-width:150px"><b>${lab}</b></div><div style="flex:1">${strip(day, cls)}</div><div style="min-width:170px;text-align:right">${T("第 " + day + " 天做，成本 ", "day " + day + ", cost ")}${f1(r.c(day))}${pen > 0 && day > 0 ? T("，累计罚金 " + f1(pen * day), ", penalties " + f1(pen * day)) : ""}</div></div>`;
    const t0 = r.naifTrace[0];
    out.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("红格 = 拖延的日子，彩格 = 动手的那天（好处在截止日兑现，与哪天做无关）", "Red cells = days procrastinated, colored cell = the day it gets done (the benefit arrives at the deadline whichever day you act)")}</label>
        ${row(T("理性人的计划 (β=1)", "Exponential plan (β=1)"), r.planDay, "win")}
        ${row(T("清醒者实际", "Sophisticate, actual"), r.sophDay, "on")}
        ${row(T("天真者实际", "Naïf, actual"), r.naifDay, "lose")}
      </div>
      <div class="demo-log">
        <div>${T("天真者第 0 天的算术：今天做 = −" + f1(t0.now) + "；“明天做”（她以为明天的自己会守约）= −β × " + f1(t0.wait / beta) + " = −" + f1(t0.wait) + " → ", "The naïf's arithmetic on day 0: do it today = −" + f1(t0.now) + "; “tomorrow” (she believes tomorrow's self will keep the plan) = −β × " + f1(t0.wait / beta) + " = −" + f1(t0.wait) + " → ")}<b>${t0.doNow ? T("今天做", "does it today") : T("推到明天", "pushes it to tomorrow")}</b>${t0.doNow ? "" : T("——明天她会做一模一样的算术。", " — and tomorrow she will do exactly the same arithmetic.")}</div>
        <div class="${r.naifForced ? "bad" : "ok"}">${r.naifForced
          ? T("天真者一直拖到硬截止日第 " + Tdays + " 天才做（O'Donoghue–Rabin 1999：没有截止日就永远不做）。", "The naïf slips all the way to the hard deadline, day " + Tdays + " (O'Donoghue & Rabin 1999: with no deadline, never).")
          : T("天真者在第 " + r.naifDay + " 天动手——成本增长或罚金让“今天”终于赢过“明天”。", "The naïf acts on day " + r.naifDay + " — rising cost or the penalty finally makes “today” beat “tomorrow.”")}</div>
        <div>${T("清醒者靠逆向归纳：她知道明天的自己也会拖，所以“等”的真实代价更大，往往更早动手——这里是第 " + r.sophDay + " 天。", "The sophisticate uses backward induction: she knows tomorrow's self will also stall, so the true cost of waiting is higher and she usually acts earlier — here on day " + r.sophDay + ".")}</div>
        <div class="warn">${T("让天真者<b>今天</b>就做的最低日罚金 p* = ", "Minimum daily penalty that makes the naïf act <b>today</b>: p* = ")}<b>${f1(r.pstar)}</b>${T("（对每个 t′ 取 (c₀/β − δ^t′·c_t′)/Σδ^k 的最大值）。当前 p = " + f1(pen) + (pen >= r.pstar - 1e-9 ? " ≥ p*，承诺装置生效。" : " < p*，还不够。"), " (the max over t′ of (c₀/β − δ^t′·c_t′)/Σδ^k). Current p = " + f1(pen) + (pen >= r.pstar - 1e-9 ? " ≥ p*: the device works." : " < p*: not enough yet."))}</div>
      </div>`;
  }

  function paintStats() {
    const r = calcRev(), g = calcGym(), c = calcCom();
    const set = (id, txt, cls) => { const el = $(id); el.textContent = txt; el.className = "v" + (cls ? " " + cls : ""); };
    set("bd-s1", r.reversal ? T("是", "yes") : T("否", "no"), r.reversal ? "neg" : "pos");
    set("bd-s2", f1(g.actual) + " / " + f1(g.planned), g.actual < g.planned - 0.05 ? "neg" : "pos");
    set("bd-s3", isFinite(g.costPerVisit) ? f1(g.costPerVisit) + T("（次卡 " + S.pass + "）", " (pass " + S.pass + ")") : "∞", g.costPerVisit > S.pass ? "neg" : "pos");
    set("bd-s4", f1(c.pstar), "acc");
  }

  function paintOut() {
    if (S.tab === "rev") outRev(); else if (S.tab === "gym") outGym(); else outCom();
    paintStats();
  }

  $("bd-beta").addEventListener("input", (e) => { S.beta = +e.target.value; $("bd-beta-v").textContent = f2(S.beta); paintOut(); });
  $("bd-delta").addEventListener("input", (e) => { S.delta = +e.target.value; $("bd-delta-v").textContent = S.delta.toFixed(3); paintOut(); });
  root.querySelectorAll("#bd-tabs button").forEach((btn) => btn.addEventListener("click", () => {
    S.tab = btn.dataset.tab;
    root.querySelectorAll("#bd-tabs button").forEach((b) => b.classList.toggle("on", b === btn));
    paintCtl(); paintOut();
  }));
  paintCtl(); paintOut();
}
