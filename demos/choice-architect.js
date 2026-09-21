// 交互演示：选择架构模拟器——在一个异质的模拟人群上，切换默认类型（选择加入 / 选择退出 / 主动选择）、
// 默认缴费率、表单字段数（简化）、提醒、社会规范信息、披露与「助推小组 vs 学术论文」效应量，
// 看参与率、平均缴费率，以及被默认「卡在理想之外」的人有多少。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 人群：确定性伪随机，便于复现 ----------
  const N = 400;
  function rng(seed) {
    let x = seed >>> 0;
    return () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; };
  }
  const gauss = (r) => { const u = Math.max(r(), 1e-9), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

  // 场景参数（可编辑）：理想值分布（均值/标准差/“想要 0”的比例）、惯性阈值分布（中位数）
  const SCN = {
    pension: {
      name: T("退休金自动加入", "Retirement enrolment"),
      unit: T("缴费率 %", "contribution %"),
      max: 15,
      mean: 7, sd: 3.5, zero: 0.2, inertia: 3,
      defaultRate: 3,
      labels: {
        part: T("参与率", "Participation"), avg: T("平均缴费率", "Average rate"),
        below: T("卡在理想之下", "Stuck below ideal"), above: T("卡在理想之上", "Stuck above ideal"),
      },
    },
    subscription: {
      name: T("订阅附加服务", "Subscription add-on"),
      unit: T("附加档位（0–15 美元/月）", "add-on tier (0–15 $/mo)"),
      max: 15,
      mean: 3, sd: 3, zero: 0.4, inertia: 3,
      defaultRate: 8,
      labels: {
        part: T("订阅率", "Take-up"), avg: T("平均月付", "Average $/mo"),
        below: T("低于想要的", "Below what they want"), above: T("高于想要的（多付）", "Above what they want (overpaying)"),
      },
    },
  };

  const S = {
    scn: "pension",
    arch: "optout",        // optin | optout | active
    d: 3,                  // 默认值
    fields: 6,             // 表单字段数 1–12（简化）
    reminder: false,
    norm: false,
    disclose: false,
    realworld: false,      // 助推小组量级
    mean: 7, sd: 3.5, zero: 0.2, inertia: 3,
  };

  function buildPop() {
    const r = rng(20240917 + S.scn.length * 7);
    const sc = SCN[S.scn];
    const pop = [];
    for (let i = 0; i < N; i++) {
      let ideal = r() < S.zero ? 0 : Math.max(0, Math.min(sc.max, S.mean + S.sd * gauss(r)));
      ideal = Math.round(ideal * 2) / 2;
      // 惯性阈值：对数正态，中位数 = S.inertia（单位：百分点）
      const c = S.inertia * Math.exp(0.6 * gauss(r));
      // 「真实世界」衰减抽签：u < 衰减比例的人对助推无感（沿用基线行为）
      const u = r();
      pop.push({ ideal, c, u });
    }
    return pop;
  }
  let pop = buildPop();

  // ---------- 核心模型 ----------
  // 每人：状态 s（选择加入=0，选择退出=d，主动选择=必须选 → 落在理想）。
  // 行动当且仅当 |s − ideal| > c × hassle(fields) × (提醒 ? 0.7 : 1)；社会规范让“想要 0 的人”对加入的收益加 1 点；
  // 披露：10% 被卡住的人“醒来”（示意）；真实世界量级：把相对基线的效应缩到 1.4/8.7 ≈ 0.16。
  const SHRINK = 1.4 / 8.7;
  function simulate(opts) {
    const o = Object.assign({}, S, opts || {});
    const hassle = 0.5 + o.fields / 6;              // 1 个字段 ≈ 0.67，6 个 = 1.5，12 个 = 2.5
    const remind = o.reminder ? 0.7 : 1;
    const res = [];
    for (const p of pop) {
      const thr = p.c * hassle * remind;
      const normBonus = o.norm ? 1 : 0;              // 「十个人里有九个」：把行动的收益抬高 1 点（示意，小）
      let rate;
      if (o.arch === "active") {
        rate = p.ideal;                               // 被迫选一次，选到理想
      } else {
        const s = o.arch === "optin" ? 0 : o.d;
        const gap = Math.abs(s - p.ideal);
        let act = gap + (p.ideal > s ? normBonus : 0) > thr;
        if (!act && o.disclose && o.arch === "optout" && p.u > 0.9) act = true; // 披露：少数人醒来（示意）
        rate = act ? p.ideal : s;
      }
      res.push(rate);
    }
    return res;
  }

  function baselineRates() {
    return simulate({ arch: "optin", reminder: false, norm: false, disclose: false, fields: S.fields });
  }

  function summarize(rates, base) {
    // 真实世界量级：一部分人（1 − SHRINK）沿用基线行为
    const eff = S.realworld && base ? rates.map((r, i) => (pop[i].u < SHRINK ? r : base[i])) : rates;
    let part = 0, sum = 0, below = 0, above = 0, shortfall = 0;
    eff.forEach((r, i) => {
      if (r > 0) part++;
      sum += r;
      const gap = r - pop[i].ideal;
      if (gap < -0.5) { below++; shortfall += -gap; }
      else if (gap > 0.5) above++;
    });
    return { part: part / N, avg: sum / N, below: below / N, above: above / N, shortfall: shortfall / N, rates: eff };
  }

  // ---------- UI ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧭 选择架构师：拖动默认值，看谁被帮到、谁被卡住", "🧭 The choice architect: drag the default, see who is helped and who gets stuck")}</div>
      <div class="demo-block">
        <div class="demo-row">
          <label class="demo-label">${T("场景", "Scenario")}</label>
          <div class="demo-seg" id="ca-scn">
            <button data-v="pension" class="on">${SCN.pension.name}</button>
            <button data-v="subscription">${SCN.subscription.name}</button>
          </div>
        </div>
        <div class="demo-row" style="margin-top:8px">
          <label class="demo-label">${T("默认类型", "Default type")}</label>
          <div class="demo-seg" id="ca-arch">
            <button data-v="optin">${T("选择加入", "Opt-in")}</button>
            <button data-v="optout" class="on">${T("选择退出", "Opt-out")}</button>
            <button data-v="active">${T("主动选择", "Active choice")}</button>
          </div>
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("默认值 d（选择退出时生效）=", "Default d (applies under opt-out) =")} <b id="ca-d-v">${S.d}</b> <span id="ca-unit"></span></label>
          <input class="demo-slider" type="range" min="0" max="15" step="0.5" value="${S.d}" id="ca-d" />
          <label class="demo-label" style="margin-top:10px">${T("表单字段数（简化）=", "Form fields (simplification) =")} <b id="ca-f-v">${S.fields}</b></label>
          <input class="demo-slider" type="range" min="1" max="12" step="1" value="${S.fields}" id="ca-f" />
          <div class="demo-btns" style="margin-top:10px">
            <button class="demo-btn" id="ca-rem">${T("提醒短信", "Reminder")}</button>
            <button class="demo-btn" id="ca-norm">${T("社会规范信息", "Social-norm message")}</button>
            <button class="demo-btn" id="ca-disc">${T("披露默认（透明）", "Disclose the default")}</button>
            <button class="demo-btn" id="ca-real">${T("助推小组量级（真实世界）", "Nudge-unit magnitude (real world)")}</button>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("人群（可编辑；示意分布）", "Population (editable; illustrative)")}</label>
          <div class="demo-row">
            <label class="demo-label">${T("理想值均值", "Mean ideal")} <input class="pm-in" id="ca-mean" value="${S.mean}" /></label>
            <label class="demo-label">${T("标准差", "SD")} <input class="pm-in" id="ca-sd" value="${S.sd}" /></label>
          </div>
          <div class="demo-row">
            <label class="demo-label">${T("想要 0 的比例", "Share wanting 0")} <input class="pm-in" id="ca-zero" value="${S.zero}" /></label>
            <label class="demo-label">${T("惯性阈值中位数（点）", "Median inertia (points)")} <input class="pm-in" id="ca-in" value="${S.inertia}" /></label>
          </div>
          <div class="demo-meta">${T("模型：人只在 |状态 − 理想| 超过自己的惯性阈值 × 表单麻烦度时才行动；主动选择让每个人都落在理想值，但人人付麻烦成本。", "Model: a person acts only when |status − ideal| exceeds their inertia threshold × form hassle; active choice lands everyone on their ideal, but everyone pays the hassle.")}</div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("结果（对比：主动选择 = 人人按理想）", "Outcomes (benchmark: active choice = everyone at their ideal)")}</label>
        <div class="stat-row">
          <div class="stat"><div class="k" id="ca-k-part"></div><div class="v acc" id="ca-part">–</div></div>
          <div class="stat"><div class="k" id="ca-k-avg"></div><div class="v" id="ca-avg">–</div></div>
          <div class="stat"><div class="k">${T("被伤害的比例（卡在理想之外）", "Share harmed (stuck away from ideal)")}</div><div class="v neg" id="ca-harm">–</div></div>
          <div class="stat"><div class="k">${T("参与率效应 vs 基线（选择加入）", "Participation effect vs baseline (opt-in)")}</div><div class="v" id="ca-eff">–</div></div>
        </div>
        <div id="ca-bars" style="margin-top:10px"></div>
        <div class="demo-log" id="ca-log"></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("默认值扫描（选择退出，其他杠杆同上）：平均值的峰与被压低者的尾巴", "Sweep of the default (opt-out, other levers as set): the peak in the average and the tail of the pulled-down")}</label>
        <div id="ca-chart"></div>
      </div>
      <p class="demo-tip">${T(
        "先切到<strong>选择加入</strong>记住参与率，再切回<strong>选择退出</strong>：参与率猛涨——这就是麦德里安–谢伊效应。然后把默认值 d 往上拖：“卡在理想之下”的人变少、“卡在理想之上”的人变多，参与率略降，平均值先升后降。最好的默认值是一个<strong>设计决定</strong>，不是免费午餐。再点“披露默认”：效应基本还在；点“助推小组量级”：效应缩到六分之一——这是 DellaVigna–Linos 的世界。",
        "Switch to <strong>opt-in</strong> and note participation, then back to <strong>opt-out</strong>: participation leaps — the Madrian–Shea effect. Now drag the default d upward: fewer people “stuck below ideal,” more “stuck above,” participation dips a little, and the average rises then falls. The best default is a <strong>design decision</strong>, not a free lunch. Then toggle “Disclose the default”: the effect mostly survives. Toggle “Nudge-unit magnitude”: it shrinks to a sixth — the DellaVigna–Linos world."
      )}</p>
    </div>`;

  const $ = (sel) => root.querySelector(sel);
  const pct = (x) => (x * 100).toFixed(0) + "%";
  const bar = (lab, v, color, txt) => `<div class="bar2"><div class="lab">${lab}</div><div class="track"><div class="fill" style="width:${Math.max(0, Math.min(100, v * 100))}%;background:${color}"></div></div><div class="val">${txt}</div></div>`;

  function paint() {
    const sc = SCN[S.scn];
    $("#ca-unit").textContent = sc.unit;
    $("#ca-k-part").textContent = sc.labels.part;
    $("#ca-k-avg").textContent = sc.labels.avg;
    $("#ca-d-v").textContent = S.d;
    $("#ca-f-v").textContent = S.fields;

    const base = baselineRates();
    const baseS = summarize(base, null);
    const cur = summarize(simulate(), base);
    const active = summarize(simulate({ arch: "active" }), null);

    $("#ca-part").textContent = pct(cur.part);
    $("#ca-avg").textContent = cur.avg.toFixed(1) + (S.scn === "pension" ? "%" : " $");
    $("#ca-harm").textContent = pct(cur.below + cur.above);
    const eff = (cur.part - baseS.part) * 100;
    const effEl = $("#ca-eff");
    effEl.textContent = (eff >= 0 ? "+" : "") + eff.toFixed(1) + " pp";
    effEl.className = "v " + (eff > 0.5 ? "pos" : eff < -0.5 ? "neg" : "");

    const maxAvg = sc.max;
    $("#ca-bars").innerHTML =
      bar(sc.labels.part, cur.part, "var(--orange)", pct(cur.part)) +
      bar(sc.labels.avg, cur.avg / maxAvg, "var(--blue)", cur.avg.toFixed(1)) +
      bar(sc.labels.below, cur.below, "var(--red)", pct(cur.below)) +
      bar(sc.labels.above, cur.above, "var(--green)", pct(cur.above)) +
      bar(T("主动选择均值", "Active-choice avg"), active.avg / maxAvg, "var(--muted)", active.avg.toFixed(1));

    const lines = [];
    if (S.arch === "optout") {
      lines.push(`<div>${T("选择退出：默认 " + S.d + "，参与率 ", "Opt-out at " + S.d + ": participation ")}<b>${pct(cur.part)}</b>${T("（基线选择加入 ", " (opt-in baseline ")}${pct(baseS.part)}${T("）。", ").")} ${T("平均值", "Average")} <b>${cur.avg.toFixed(1)}</b> ${T("vs 主动选择", "vs active choice")} ${active.avg.toFixed(1)}${T("。", ".")}</div>`);
      if (cur.below > 0.05) lines.push(`<div class="bad">${T("有", "")} <b>${pct(cur.below)}</b> ${T("的人想要更多，却被默认压低了——平均每人差", "of people want more but are pulled down by the default — an average shortfall of")} ${(cur.shortfall / Math.max(cur.below, 1e-9)).toFixed(1)} ${T("点。这就是 Choi 等人 2004 年的发现。", "points among them. This is the Choi et al. (2004) finding.")}</div>`);
      if (cur.above > 0.05) lines.push(`<div class="warn"><b>${pct(cur.above)}</b> ${T("的人被推到高于自己想要的水平——退休金里是“存太多”（正在还债的人），订阅里是“多付钱”。", "of people are pushed above what they wanted — over-saving (people paying down debt) in the pension case, overpaying in the subscription case.")}</div>`);
      if (cur.avg > active.avg + 0.05) lines.push(`<div>${T("注意：平均值高于主动选择——多出来的储蓄来自把低理想的人推高。这是家长主义的胜利，还是对偏好的践踏？", "Note: the average beats active choice — the extra comes from pushing low-ideal people up. A paternalist win, or a trampling of preferences?")}</div>`);
    } else if (S.arch === "optin") {
      lines.push(`<div>${T("选择加入：状态是 0，想要的少于自己惯性阈值的人永远不填表。参与率 ", "Opt-in: the status quo is 0; anyone whose ideal is below their inertia threshold never fills in the form. Participation ")}<b>${pct(cur.part)}</b>${T("，被卡住的都是“想要一点但懒得动”的人。", "; the stuck are all “want a bit, can't be bothered.”")}</div>`);
    } else {
      lines.push(`<div class="ok">${T("主动选择：人人被迫选一次，全部落在理想值——没有人被卡住，但 ", "Active choice: everyone is forced to choose once and lands on their ideal — nobody is stuck, but all ")}${N}${T(" 个人都付了一次麻烦成本（本模型未计入）。", " people paid the hassle once (not counted here).")}</div>`);
    }
    if (S.realworld) lines.push(`<div class="warn">${T("助推小组量级：只有约 16% 的人对助推有反应（1.4 / 8.7），其余沿用基线行为——效应缩水，但方向不变。", "Nudge-unit magnitude: only about 16% of people respond to the nudge (1.4 / 8.7); the rest behave as at baseline — smaller effect, same direction.")}</div>`);
    if (S.disclose && S.arch === "optout") lines.push(`<div>${T("披露：告诉人们“这是一个被设计的默认”，只有约 10% 被卡住的人会起身——Loewenstein 等 2015、Bruns 等 2018 的示意。", "Disclosure: telling people “this default was designed” wakes only about 10% of the stuck — an illustration of Loewenstein et al. 2015 and Bruns et al. 2018.")}</div>`);
    if (S.norm) lines.push(`<div>${T("社会规范信息：把“加入”的吸引力抬高 1 点——效应几个百分点，与英国税务信的量级相当。", "Social-norm message: raises the pull of joining by 1 point — a few percentage points, the UK tax-letter magnitude.")}</div>`);
    $("#ca-log").innerHTML = lines.join("");

    // 扫描默认值
    const sweep = (d) => summarize(simulate({ arch: "optout", d }), base);
    const res = lineChart({
      fns: [
        { f: (d) => sweep(d).avg, cls: "line" },
        { f: (d) => sweep(d).below * sc.max, cls: "line3" },
        { f: (d) => sweep(d).part * sc.max, cls: "line2" },
      ],
      lo: 0, hi: sc.max, samples: 30, xlabel: T("默认值 d", "default d"), markerX: S.arch === "optout" ? S.d : null, markerLabel: T("当前 d", "current d"), forceZero: true, uid: "ca",
    });
    $("#ca-chart").innerHTML = chartBlock(res, [
      ["var(--orange)", T("平均值（左轴单位）", "average (axis units)")],
      ["var(--red)", T("卡在理想之下的比例 × " + sc.max, "share stuck below ideal × " + sc.max)],
      ["var(--blue)", T("参与率 × " + sc.max, "participation × " + sc.max)],
    ]);
  }

  // ---------- 事件 ----------
  $("#ca-scn").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    S.scn = b.dataset.v;
    const sc = SCN[S.scn];
    S.mean = sc.mean; S.sd = sc.sd; S.zero = sc.zero; S.inertia = sc.inertia; S.d = sc.defaultRate;
    $("#ca-mean").value = S.mean; $("#ca-sd").value = S.sd; $("#ca-zero").value = S.zero; $("#ca-in").value = S.inertia; $("#ca-d").value = S.d;
    $("#ca-scn").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    pop = buildPop();
    paint();
  }));
  $("#ca-arch").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    S.arch = b.dataset.v;
    $("#ca-arch").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    paint();
  }));
  $("#ca-d").addEventListener("input", (e) => { S.d = +e.target.value; paint(); });
  $("#ca-f").addEventListener("input", (e) => { S.fields = +e.target.value; paint(); });
  const toggle = (id, key) => $(id).addEventListener("click", () => { S[key] = !S[key]; $(id).classList.toggle("active", S[key]); paint(); });
  toggle("#ca-rem", "reminder"); toggle("#ca-norm", "norm"); toggle("#ca-disc", "disclose"); toggle("#ca-real", "realworld");
  const numIn = (id, key, lo, hi) => $(id).addEventListener("change", (e) => {
    const v = parseFloat(e.target.value);
    if (!isFinite(v)) { e.target.value = S[key]; return; }
    S[key] = Math.max(lo, Math.min(hi, v)); e.target.value = S[key];
    pop = buildPop(); paint();
  });
  numIn("#ca-mean", "mean", 0, 15); numIn("#ca-sd", "sd", 0, 10); numIn("#ca-zero", "zero", 0, 1); numIn("#ca-in", "inertia", 0.1, 15);

  paint();
}
