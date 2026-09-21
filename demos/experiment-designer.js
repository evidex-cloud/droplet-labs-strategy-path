// 交互演示：实验设计师——四个标签页。① 功效计算器：基线、MDE、α、功效、单/双侧 → 每组样本量、跑几天、反算当前 n 能看出多大效应；
// ② 偷看模拟器：1,000 个 A/A 测试每天看一次，比较“见 .05 就停”“固定视界”“mSPRT 序贯”的假阳性率；
// ③ 干扰：双边市场里按用户 / 按市场 / 切换回测三种随机单位，比较估计效应与真效应；④ 多重比较：20 个指标无真效应时的“显著”数与 Bonferroni / BH 校正。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 正态分布工具 ----------
  const zOf = { 0.1: 1.28, 0.05: 1.645, 0.025: 1.96, 0.01: 2.326, 0.005: 2.576, 0.2: 0.84 };
  function normCdf(x) { // Abramowitz–Stegun 近似
    const t = 1 / (1 + 0.2316419 * Math.abs(x));
    const d = 0.3989423 * Math.exp(-x * x / 2);
    const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return x > 0 ? 1 - p : p;
  }
  const pTwo = (z) => 2 * (1 - normCdf(Math.abs(z)));
  // 可复现随机数（mulberry32）
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function gauss(r) { let u = 0, v = 0; while (u === 0) u = r(); while (v === 0) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  const fmtN = (x) => Math.round(x).toLocaleString(en ? "en-US" : "zh-CN");
  const pct = (x, d = 1) => (100 * x).toFixed(d) + "%";
  const f1 = (x) => { const v = (100 * x).toFixed(1); return v === "-0.0" ? "0.0" : v; };

  // ---------- 状态 ----------
  const S = {
    tab: "power",
    p0: 5, mde: 0.5, alpha: 0.05, power: 0.8, sided: 2, daily: 2000, curN: 400,
    peekM: 1000, peekP: 5, peekTau: 1.0,
    tau: 20, tight: 0.8, carry: 30,
    metrics: 20, trueK: 0,
  };

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧪 实验设计师：先算样本量，再看规则为什么存在", "🧪 The experiment designer: size the test first, then see why the rules exist")}</div>
      <div class="demo-btns" id="exab-tabs">
        <button class="demo-btn active" data-tab="power">${T("① 功效计算器", "① Power calculator")}</button>
        <button class="demo-btn" data-tab="peek">${T("② 偷看模拟器", "② Peeking simulator")}</button>
        <button class="demo-btn" data-tab="interf">${T("③ 干扰", "③ Interference")}</button>
        <button class="demo-btn" data-tab="multi">${T("④ 多重比较", "④ Multiple comparisons")}</button>
      </div>
      <div id="exab-panel"></div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("每组样本量 n", "n per arm")}</div><div class="v acc" id="exab-s-n">–</div></div>
        <div class="stat"><div class="k">${T("偷看假阳性率", "Naive-peeking FPR")}</div><div class="v neg" id="exab-s-fpr">–</div></div>
        <div class="stat"><div class="k">${T("用户级随机的偏差", "User-level bias")}</div><div class="v" id="exab-s-bias">–</div></div>
        <div class="stat"><div class="k">${T("期望假发现数", "Expected false discoveries")}</div><div class="v" id="exab-s-fd">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "先把基线设为 5%、MDE 设为 0.5 个百分点，读一下 n——这就是你那 800 人的测试什么也没告诉你的原因；再切到②，看偷看模拟器在<strong>没有任何效应</strong>的 A/A 测试里“找到”约三分之一的效应；③ 里把供给拧紧，看按用户随机怎么把 0 的真效应报成 +20%。规则之所以存在，是因为这些错误都是看不见的。",
        "Set the baseline to 5% and the MDE to 0.5 points and read n — that is why your 800-user test told you nothing. Then switch to ② and watch the peeking simulator “find” an effect in roughly a third of A/A tests <strong>with no effect at all</strong>; in ③ tighten supply and watch user-level randomization report a true effect of 0 as +20%. The rules exist because the mistakes are invisible."
      )}</p>
    </div>`;

  const panel = root.querySelector("#exab-panel");
  const $ = (sel) => root.querySelector(sel);

  // ---------- ① 功效 ----------
  function powerConst() {
    const za = S.sided === 2 ? zOf[S.alpha / 2] : zOf[S.alpha];
    const zb = S.power === 0.9 ? zOf[0.1] : zOf[0.2];
    return { za, zb, c: 2 * (za + zb) ** 2 };
  }
  function nPerArm(p0, mde) { const { c } = powerConst(); const s2 = p0 * (1 - p0); return c * s2 / (mde * mde); }
  function mdeFromN(p0, n) { const { c } = powerConst(); return Math.sqrt(c * p0 * (1 - p0) / n); }

  function renderPower() {
    const p0 = S.p0 / 100, mde = S.mde / 100;
    const { za, zb, c } = powerConst();
    const n = nPerArm(p0, mde);
    const days = 2 * n / S.daily;
    const inv = mdeFromN(p0, S.curN);
    const seg = (id, opts, cur) => `<div class="demo-seg" id="${id}">${opts.map(([v, l]) => `<button data-v="${v}" class="${String(v) === String(cur) ? "on" : ""}">${l}</button>`).join("")}</div>`;
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("基线转化率 p₀ =", "Baseline conversion p₀ =")} <b id="exab-p0v">${S.p0}%</b></label>
          <input class="demo-slider" type="range" min="0.5" max="50" step="0.5" value="${S.p0}" id="exab-p0" />
          <label class="demo-label">${T("最小可检测效应 MDE（绝对百分点）=", "Minimum detectable effect (absolute pp) =")} <b id="exab-mdev">${S.mde}</b> pp</label>
          <input class="demo-slider" type="range" min="0.1" max="5" step="0.1" value="${S.mde}" id="exab-mde" />
          <label class="demo-label">${T("每天新用户（两组合计）=", "Daily new users (both arms) =")} <b id="exab-dailyv">${fmtN(S.daily)}</b></label>
          <input class="demo-slider" type="range" min="100" max="20000" step="100" value="${S.daily}" id="exab-daily" />
        </div>
        <div class="demo-block">
          <div class="demo-row"><span class="demo-label" style="margin:0">α</span>${seg("exab-alpha", [[0.1, "0.10"], [0.05, "0.05"], [0.01, "0.01"]], S.alpha)}</div>
          <div class="demo-row"><span class="demo-label" style="margin:0">${T("功效 1 − β", "Power 1 − β")}</span>${seg("exab-power", [[0.8, "80%"], [0.9, "90%"]], S.power)}</div>
          <div class="demo-row"><span class="demo-label" style="margin:0">${T("检验", "Test")}</span>${seg("exab-sided", [[2, T("双侧", "Two-sided")], [1, T("单侧", "One-sided")]], S.sided)}</div>
          <div class="demo-out">n ≈ 2 (z<sub>α</sub> + z<sub>β</sub>)² σ² / δ²<br>= 2 × (${za.toFixed(2)} + ${zb.toFixed(2)})² × ${(p0 * (1 - p0)).toFixed(4)} / ${(mde * mde).toExponential(2)}<br>= ${c.toFixed(2)} × ${(p0 * (1 - p0)).toFixed(4)} / ${(mde * mde).toExponential(2)} ≈ <b>${fmtN(n)}</b> ${T("人／组", "per arm")}</div>
        </div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("每组样本量", "Per arm")}</div><div class="v acc">${fmtN(n)}</div></div>
        <div class="stat"><div class="k">${T("两组合计", "Total")}</div><div class="v">${fmtN(2 * n)}</div></div>
        <div class="stat"><div class="k">${T("要跑几天", "Days to run")}</div><div class="v ${days > 60 ? "neg" : days > 14 ? "" : "pos"}">${days < 1 ? "<1" : Math.ceil(days).toLocaleString()}</div></div>
        <div class="stat"><div class="k">${T("相对提升", "Relative lift")}</div><div class="v">${pct(mde / p0, 0)}</div></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("反算：你手上的测试每组只有", "Inverse: your current test has only")} <b id="exab-curnv">${fmtN(S.curN)}</b> ${T("人，它能可靠看出多大的效应？", "per arm — what effect could it reliably detect?")}</label>
        <input class="demo-slider" type="range" min="50" max="50000" step="50" value="${S.curN}" id="exab-curn" />
        <div class="demo-log"><div class="${inv / p0 > 0.3 ? "bad" : inv / p0 > 0.1 ? "warn" : "ok"}">${T("MDE = √(", "MDE = √(")}${c.toFixed(2)} × ${(p0 * (1 - p0)).toFixed(4)} / ${fmtN(S.curN)}) ≈ <b>${(100 * inv).toFixed(2)} pp</b>${T("，即 ", ", i.e. ")}${S.p0}% → ${(S.p0 + 100 * inv).toFixed(1)}%${T("（相对提升 ", " (a relative lift of ")}${pct(inv / p0, 0)}${T("）。", ").")} ${inv / p0 > 0.3 ? T("这种效应在产品优化里几乎不存在——这个测试对任何现实大小的效应都是盲的。", "Effects that size essentially do not exist in product optimization — this test is blind to anything realistic.") : inv / p0 > 0.1 ? T("只能看出大摆动，微优化看不见。", "Only big swings are visible; micro-optimizations are not.") : T("功效足够看出中小效应。", "Enough power to see small-to-medium effects.")}</div></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("每组样本量 n 随 MDE 变化（对数刻度前的原始值；注意 MDE 减半，n 变四倍）", "n per arm versus MDE (halve the MDE and n quadruples)")}</label>
        <div id="exab-pchart"></div>
      </div>`;
    const lo = Math.max(0.1, S.mde / 4), hi = Math.max(S.mde * 3, 1.5);
    const res = lineChart({ fns: [{ f: (x) => nPerArm(p0, x / 100), cls: "line" }], lo, hi, xlabel: T("MDE（百分点）", "MDE (pp)"), markerX: S.mde, markerLabel: T("你的 MDE", "your MDE"), forceZero: true, uid: "exabp" });
    $("#exab-pchart").innerHTML = chartBlock(res, [["var(--orange)", T("每组 n", "n per arm")]]);
    const bind = (id, key, fmt, vid) => { $(id).addEventListener("input", (e) => { S[key] = +e.target.value; renderPower(); }); };
    bind("#exab-p0", "p0"); bind("#exab-mde", "mde"); bind("#exab-daily", "daily"); bind("#exab-curn", "curN");
    const segBind = (id, key, cast) => root.querySelectorAll(`#${id} button`).forEach((b) => b.addEventListener("click", () => { S[key] = cast(b.dataset.v); renderPower(); }));
    segBind("exab-alpha", "alpha", Number); segBind("exab-power", "power", Number); segBind("exab-sided", "sided", Number);
    updateStats();
  }

  // ---------- ② 偷看 ----------
  function simPeek() {
    const r = rng(20240927);
    const m = S.peekM, p = S.peekP / 100, D = 30, sims = 1000, alpha = 0.05;
    const tau = S.peekTau / 100; // mSPRT 混合先验的尺度（绝对百分点）
    let naive = 0, fixed = 0, seq = 0, examplePath = null;
    for (let s = 0; s < sims; s++) {
      let ca = 0, cb = 0, na = 0, nb = 0, hitNaive = false, hitSeq = false;
      const path = [];
      for (let d = 1; d <= D; d++) {
        const sd = Math.sqrt(m * p * (1 - p));
        ca += Math.min(m, Math.max(0, Math.round(m * p + sd * gauss(r))));
        cb += Math.min(m, Math.max(0, Math.round(m * p + sd * gauss(r))));
        na += m; nb += m;
        const pa = ca / na, pb = cb / nb, pp = (ca + cb) / (na + nb);
        const se = Math.sqrt(pp * (1 - pp) * (1 / na + 1 / nb));
        const z = se > 0 ? (pa - pb) / se : 0;
        const pv = pTwo(z);
        path.push(pv);
        if (pv < alpha) hitNaive = true;
        // mSPRT（正态混合序贯概率比检验）：V = 方差，Λ ≥ 1/α 时拒绝
        const V = 2 * p * (1 - p) / na, diff = pa - pb;
        const lam = Math.sqrt(V / (V + tau * tau)) * Math.exp(tau * tau * diff * diff / (2 * V * (V + tau * tau)));
        if (lam >= 1 / alpha) hitSeq = true;
        if (d === D && pv < alpha) fixed++;
      }
      if (hitNaive) { naive++; if (!examplePath) examplePath = path; }
      if (hitSeq) seq++;
    }
    return { naive: naive / sims, fixed: fixed / sims, seq: seq / sims, examplePath };
  }
  let peekCache = null;
  function renderPeek() {
    peekCache = simPeek();
    const R = peekCache;
    const bar = (lab, v, color) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${Math.min(100, 100 * v / 0.5)}%;background:${color}"></div></div><span class="val">${pct(v, 1)}</span></div>`;
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("每天每组新用户 =", "Daily users per arm =")} <b>${fmtN(S.peekM)}</b></label>
          <input class="demo-slider" type="range" min="100" max="5000" step="100" value="${S.peekM}" id="exab-peekm" />
          <label class="demo-label">${T("真实转化率（两组相同 = A/A 测试）=", "True conversion (same in both arms = A/A test) =")} <b>${S.peekP}%</b></label>
          <input class="demo-slider" type="range" min="1" max="30" step="0.5" value="${S.peekP}" id="exab-peekp" />
          <label class="demo-label">${T("mSPRT 的先验尺度 τ（你预期的效应量，百分点）=", "mSPRT prior scale τ (the effect size you expect, pp) =")} <b>${S.peekTau.toFixed(1)}</b> pp</label>
          <input class="demo-slider" type="range" min="0.2" max="5" step="0.1" value="${S.peekTau}" id="exab-peektau" />
          <div class="demo-meta">${T("1,000 次 A/A 测试，跑 30 天，每天看一次 p 值。三种停止规则的“宣布有效”比例——真相是零效应，所以每一个都是假阳性。", "1,000 A/A tests over 30 days, p-value checked daily. Share of runs that declare an effect under three stopping rules — the truth is zero, so every one is a false positive.")}</div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("假阳性率（名义 α = 5%）", "False-positive rate (nominal α = 5%)")}</label>
          ${bar(T("见 .05 就停", "Stop at p<.05"), R.naive, "var(--red)")}
          ${bar(T("固定视界（第 30 天）", "Fixed horizon (day 30)"), R.fixed, "var(--blue)")}
          ${bar(T("mSPRT 序贯", "mSPRT sequential"), R.seq, "var(--green)")}
          <div class="demo-log">
            <div class="bad">${T("每天偷看、见显著就停：", "Peek daily and stop when significant: ")}<b>${pct(R.naive, 1)}</b>${T(" 的无效果实验“找到了效果”——不是 5%。", " of no-effect experiments “found an effect” — not 5%.")}</div>
            <div class="ok">${T("固定视界只看一次：", "Fixed horizon, one look: ")}<b>${pct(R.fixed, 1)}</b>${T("，接近名义 5%。", ", close to the nominal 5%.")}</div>
            <div class="ok">${T("mSPRT 始终有效的 p 值：随时看、随时停，仍守住 ", "mSPRT always-valid p-values: look and stop any time, still under ")}<b>${pct(R.seq, 1)}</b>${T("——代价是门槛更高、要更多样本。", " — at the cost of a higher bar and more sample.")}</div>
          </div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("一条 A/A 测试的 p 值路径：它只是随机游走，却碰巧跌破了 .05", "One A/A test's p-value path: a pure random walk that happens to dip below .05")}</label>
        <div id="exab-pkchart"></div>
      </div>`;
    if (R.examplePath) {
      const path = R.examplePath;
      const res = lineChart({ fns: [{ f: (x) => path[Math.max(0, Math.min(29, Math.round(x) - 1))], cls: "line" }, { f: () => 0.05, cls: "line3" }], lo: 1, hi: 30, samples: 29, xlabel: T("天", "day"), forceZero: true, uid: "exabpk" });
      $("#exab-pkchart").innerHTML = chartBlock(res, [["var(--orange)", T("p 值（两组无差别）", "p-value (arms identical)")], ["var(--red)", "α = .05"]]);
    } else $("#exab-pkchart").innerHTML = `<div class="demo-meta">${T("这一组参数下没有一次 A/A 测试偷看到显著——试着增大每天用户数。", "No A/A run peeked its way to significance with these settings — try more daily users.")}</div>`;
    $("#exab-peekm").addEventListener("input", (e) => { S.peekM = +e.target.value; renderPeek(); });
    $("#exab-peekp").addEventListener("input", (e) => { S.peekP = +e.target.value; renderPeek(); });
    $("#exab-peektau").addEventListener("input", (e) => { S.peekTau = +e.target.value; renderPeek(); });
    updateStats();
  }

  // ---------- ③ 干扰 ----------
  function simInterf() {
    const N = 10000, d = 0.1, tau = S.tau / 100, K = S.tight * N * d, carry = S.carry / 100;
    const fill = (req, cap) => Math.min(1, cap / Math.max(1e-9, req));
    // 真效应：全员处理 vs 全员对照（供给固定）
    const conv0 = d * fill(N * d, K), conv1 = d * (1 + tau) * fill(N * d * (1 + tau), K);
    const trueRel = conv1 / conv0 - 1;
    // 用户级随机：两组买家共享同一批卖家
    const req = N / 2 * d * (1 + tau) + N / 2 * d, f = fill(req, K);
    const userRel = (d * (1 + tau) * f) / (d * f) - 1; // = tau，与供给无关
    // 整群随机：40 个市场，各自需求乘数随机，20/20 分配；蒙特卡洛 200 次
    const r = rng(7);
    let sum = 0, sum2 = 0, reps = 200;
    for (let k = 0; k < reps; k++) {
      const mk = Array.from({ length: 40 }, () => ({ mult: 0.7 + 0.6 * r() }));
      const idx = mk.map((_, i) => i).sort(() => r() - 0.5);
      let ct = 0, cc = 0;
      idx.forEach((i, j) => {
        const n = N / 40 * mk[i].mult, cap = K / 40;
        const treated = j < 20;
        const dd = treated ? d * (1 + tau) : d;
        const c = dd * fill(n * dd, cap);
        if (treated) ct += c / 20; else cc += c / 20;
      });
      const est = ct / cc - 1; sum += est; sum2 += est * est;
    }
    const clMean = sum / reps, clSd = Math.sqrt(Math.max(0, sum2 / reps - clMean * clMean));
    // 切换回测：30 期交替；未满足的需求按 carry 比例溢到下一期
    let spill = 0, st = 0, sc = 0, nt = 0, nc = 0;
    for (let t = 0; t < 30; t++) {
      const treated = t % 2 === 0;
      const dd = treated ? d * (1 + tau) : d;
      const reqT = N * dd + spill, fT = fill(reqT, K);
      const conv = dd * fT; // 本期原生需求的成交率
      spill = carry * Math.max(0, reqT - K);
      if (treated) { st += conv; nt++; } else { sc += conv; nc++; }
    }
    const swRel = (st / nt) / (sc / nc) - 1;
    return { trueRel, userRel, clMean, clSd, swRel, conv0, conv1, f };
  }
  function renderInterf() {
    const R = simInterf();
    const cell = (title, est, note, cls) => `<div class="cmp-cell ${cls}"><h5>${title}</h5><div style="font-size:20px;font-weight:700">${f1(est)}%</div><div class="demo-meta">${T("偏差 ", "bias ")}${(est - R.trueRel) >= -0.00005 ? "+" : ""}${f1(est - R.trueRel)} pp · ${note}</div></div>`;
    const bar = (lab, v, color) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${Math.min(100, 100 * Math.max(0, v) / 0.5)}%;background:${color}"></div></div><span class="val">${f1(v)}%</span></div>`;
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("处理让买家需求上升 =", "Treatment raises buyer demand by")} <b>${S.tau}%</b></label>
          <input class="demo-slider" type="range" min="0" max="50" step="1" value="${S.tau}" id="exab-tau" />
          <label class="demo-label">${T("供给松紧：卖家运力 ÷ 基线需求 =", "Supply tightness: seller capacity ÷ baseline demand =")} <b>${S.tight.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0.5" max="2" step="0.05" value="${S.tight}" id="exab-tight" />
          <label class="demo-label">${T("切换回测的跨期溢出（未满足需求延到下一期的比例）=", "Switchback carry-over (share of unmet demand spilling into the next period) =")} <b>${S.carry}%</b></label>
          <input class="demo-slider" type="range" min="0" max="80" step="5" value="${S.carry}" id="exab-carry" />
          <div class="demo-meta">${T("10,000 个买家、基线 10% 会下单，卖家运力固定。真效应 = 全员处理时的成交率 ÷ 全员对照时的成交率 − 1。", "10,000 buyers, 10% place an order at baseline, seller capacity fixed. True effect = conversion with everyone treated ÷ conversion with nobody treated − 1.")}</div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("估计的相对效应 vs 真效应", "Estimated relative effect vs the truth")}</label>
          ${bar(T("真效应", "True effect"), R.trueRel, "var(--ink)")}
          ${bar(T("按用户随机", "By user"), R.userRel, "var(--red)")}
          ${bar(T("按市场整群", "By market"), R.clMean, "var(--green)")}
          ${bar(T("切换回测", "Switchback"), R.swRel, "var(--blue)")}
        </div>
      </div>
      <div class="cmp-3">
        ${cell(T("按用户随机（共享卖家）", "By user (shared sellers)"), R.userRel, T("处理组买家从对照组手里抢卖家，估计永远等于需求增幅，与供给无关", "treated buyers take sellers from control; the estimate always equals the demand lift, whatever the supply"), "hl")}
        ${cell(T("按市场整群（40 个市场）", "By market (40 clusters)"), R.clMean, T("无偏，但 200 次重复的标准差 ±", "unbiased, but the SD over 200 replications is ±") + (100 * R.clSd).toFixed(1) + " pp" + T("——有效样本只有 40", " — the effective sample is 40"), "cold")}
        ${cell(T("切换回测（30 期交替）", "Switchback (30 alternating periods)"), R.swRel, T("供给紧时未满足需求溢到对照期，压低对照，估计略偏大", "when supply binds, unmet demand spills into control periods and inflates the estimate"), "")}
      </div>
      <div class="demo-log">
        <div class="${Math.abs(R.userRel - R.trueRel) > 0.05 ? "bad" : "ok"}">${T("供给系数 ", "Tightness ")}${S.tight.toFixed(2)}${T("：全员处理时的填充率决定了真效应。", ": the fill rate with everyone treated decides the true effect.")} ${R.f < 1 ? T("供给绑定——处理组的“提升”大半是从对照组抢来的；全量上线后，没有更多的卖家，就没有更多的成交。", "Supply binds — most of the treated group's “lift” is taken from control; at full rollout there are no more sellers, so there are no more sales.") : T("供给宽松——三种设计都接近真效应，按用户随机在这里是安全的。", "Supply is slack — all three designs are close to the truth; user-level randomization is safe here.")}</div>
      </div>`;
    ["tau", "tight", "carry"].forEach((k) => $(`#exab-${k}`).addEventListener("input", (e) => { S[k] = +e.target.value; renderInterf(); }));
    updateStats();
  }

  // ---------- ④ 多重比较 ----------
  function simMulti() {
    const r = rng(99), M = S.metrics, alpha = 0.05, sims = 1000, K = S.trueK;
    let anyNaive = 0, anyBonf = 0, anyBH = 0, fdNaive = 0, tpBH = 0, tpBonf = 0, tpNaive = 0;
    let sample = null;
    for (let s = 0; s < sims; s++) {
      const ps = [];
      for (let i = 0; i < M; i++) { const z = gauss(r) + (i < K ? 3 : 0); ps.push({ p: pTwo(z), t: i < K }); }
      const naive = ps.map((o) => o.p < alpha);
      const bonf = ps.map((o) => o.p < alpha / M);
      // Benjamini–Hochberg
      const order = ps.map((o, i) => [o.p, i]).sort((a, b) => a[0] - b[0]);
      let kmax = -1; order.forEach(([p], rank) => { if (p <= (rank + 1) * alpha / M) kmax = rank; });
      const bh = new Array(M).fill(false); for (let j = 0; j <= kmax; j++) bh[order[j][1]] = true;
      const fN = naive.filter((v, i) => v && !ps[i].t).length;
      fdNaive += fN;
      if (fN > 0) anyNaive++;
      if (bonf.some((v, i) => v && !ps[i].t)) anyBonf++;
      if (bh.some((v, i) => v && !ps[i].t)) anyBH++;
      if (K > 0) { tpNaive += naive.filter((v, i) => v && ps[i].t).length / K; tpBonf += bonf.filter((v, i) => v && ps[i].t).length / K; tpBH += bh.filter((v, i) => v && ps[i].t).length / K; }
      if (!sample) sample = { ps, naive, bonf, bh };
    }
    return { anyNaive: anyNaive / sims, anyBonf: anyBonf / sims, anyBH: anyBH / sims, fdNaive: fdNaive / sims, tpNaive: tpNaive / sims, tpBonf: tpBonf / sims, tpBH: tpBH / sims, sample, theory: 1 - Math.pow(1 - alpha, M - K) };
  }
  function renderMulti() {
    const R = simMulti();
    const M = S.metrics;
    const strip = (flags, tflags) => `<div class="strip">${flags.map((v, i) => `<span class="strip-cell ${v ? (tflags[i] ? "win" : "lose") : ""}" title="${T("指标", "metric")} ${i + 1}"></span>`).join("")}</div>`;
    const tf = R.sample.ps.map((o) => o.t);
    const bar = (lab, v, color) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${Math.min(100, 100 * v)}%;background:${color}"></div></div><span class="val">${pct(v, 0)}</span></div>`;
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("仪表盘上的指标数 =", "Metrics on the dashboard =")} <b>${M}</b></label>
          <input class="demo-slider" type="range" min="1" max="50" step="1" value="${M}" id="exab-metrics" />
          <div class="demo-row"><span class="demo-label" style="margin:0">${T("其中真有效应的指标", "Metrics with a real effect")}</span><div class="demo-seg" id="exab-truek">${[0, 1, 3].map((k) => `<button data-v="${k}" class="${S.trueK === k ? "on" : ""}">${k}</button>`).join("")}</div></div>
          <div class="demo-meta">${T("1,000 次实验，每个无效应指标独立地以 5% 概率“显著”。至少一个假显著的概率理论值 1 − 0.95^", "1,000 experiments; each null metric is “significant” with probability 5%. Theoretical chance of at least one false significant: 1 − 0.95^")}${M - S.trueK} ≈ <b>${pct(R.theory, 0)}</b>${T("；期望假发现数 = ", "; expected false discoveries = ")}${((M - S.trueK) * 0.05).toFixed(2)}</div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("至少一个假阳性的概率", "Probability of at least one false positive")}</label>
          ${bar(T("不校正", "Uncorrected"), R.anyNaive, "var(--red)")}
          ${bar("Bonferroni", R.anyBonf, "var(--blue)")}
          ${bar("Benjamini–Hochberg", R.anyBH, "var(--green)")}
          ${S.trueK > 0 ? `<div class="demo-meta">${T("真效应的检出率（功效）：不校正 ", "Detection rate of the real effects (power): uncorrected ")}${pct(R.tpNaive, 0)} · Bonferroni ${pct(R.tpBonf, 0)} · BH ${pct(R.tpBH, 0)}${T("——BH 比 Bonferroni 少丢真效应。", " — BH sacrifices less power than Bonferroni.")}</div>` : ""}
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("一次实验的仪表盘（红 = 假“显著”，绿 = 真效应被检出）", "One experiment's dashboard (red = false “significant”, green = real effect detected)")}</label>
        <div class="demo-meta">${T("不校正 p < .05", "Uncorrected p < .05")}</div>${strip(R.sample.naive, tf)}
        <div class="demo-meta">Bonferroni p < .05/${M}</div>${strip(R.sample.bonf, tf)}
        <div class="demo-meta">Benjamini–Hochberg (FDR 5%)</div>${strip(R.sample.bh, tf)}
      </div>
      <div class="demo-log"><div class="warn">${T("AI 一小时生成 50 版文案、全部拿去测，就是把滑块拉到 50：不校正时约 92% 的概率至少一版“显著”。要么校正，要么事先只定一个主指标（OEC），要么改用多臂老虎机。", "An LLM writing 50 variants in an hour and testing them all is the slider at 50: roughly a 92% chance that at least one is “significant” without correction. Correct, pre-specify one primary metric (the OEC), or switch to a bandit.")}</div></div>`;
    $("#exab-metrics").addEventListener("input", (e) => { S.metrics = +e.target.value; renderMulti(); });
    root.querySelectorAll("#exab-truek button").forEach((b) => b.addEventListener("click", () => { S.trueK = +b.dataset.v; renderMulti(); }));
    updateStats();
  }

  // ---------- 汇总统计行 ----------
  function updateStats() {
    $("#exab-s-n").textContent = fmtN(nPerArm(S.p0 / 100, S.mde / 100));
    if (!peekCache) peekCache = simPeek();
    $("#exab-s-fpr").textContent = pct(peekCache.naive, 0);
    const I = simInterf();
    const bias = I.userRel - I.trueRel;
    const b = $("#exab-s-bias"); b.textContent = (bias >= -0.00005 ? "+" : "") + f1(bias) + " pp"; b.className = "v " + (Math.abs(bias) > 0.02 ? "neg" : "pos");
    $("#exab-s-fd").textContent = ((S.metrics - S.trueK) * 0.05).toFixed(2);
  }

  const renderers = { power: renderPower, peek: renderPeek, interf: renderInterf, multi: renderMulti };
  root.querySelectorAll("#exab-tabs button").forEach((btn) => btn.addEventListener("click", () => {
    S.tab = btn.dataset.tab;
    root.querySelectorAll("#exab-tabs button").forEach((b) => b.classList.toggle("active", b === btn));
    renderers[S.tab]();
  }));
  renderPower();
}
