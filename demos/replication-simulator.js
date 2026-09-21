// 交互演示：复制模拟器——三个标签页。
// ① 假发现率计算器：先验、功效、α 与 p-hacking 倍数 → 显著结果里有多少是真的（PPV），四格表 + PPV-先验曲线。
// ② 发表过滤器：模拟 1000 项研究，只发表 p<.05 的，看发表效应量如何被夸大（科学的赢者诅咒）、复制率多低；预注册开关移除过滤器。
// ③ 少即是多：单线索规则 vs 五参数回归，小样本/高噪音下谁的样本外误差更小（偏差–方差权衡）。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "rs-";

  // ---------- 随机数（可复现） ----------
  let seed = 20150828;
  function rnd() { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  function gauss() { let u = 0, v = 0; while (u === 0) u = rnd(); while (v === 0) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  const Z = 1.96;

  // ---------- 状态 ----------
  const st = {
    tab: "ppv",
    prior: 0.10, power: 0.35, alpha: 0.05, hack: 1,
    d: 0.2, n: 50, prereg: false, runSeed: 1,
    noise: 2.0, ntrain: 20,
  };
  const pct = (x, dgt = 0) => (100 * x).toFixed(dgt) + "%";
  const f2 = (x) => x.toFixed(2);

  // ---------- 骨架 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🔬 复制模拟器：为什么一半的“发现”是假的，简单规则为什么常常赢", "🔬 The replication simulator: why half the “findings” are false, and why simple rules often win")}</div>
      <div class="demo-block">
        <div class="demo-btns" id="${P}tabs">
          <button class="demo-btn active" data-tab="ppv">${T("① 假发现率计算器", "① False-discovery calculator")}</button>
          <button class="demo-btn" data-tab="pub">${T("② 发表过滤器", "② Publication filter")}</button>
          <button class="demo-btn" data-tab="lim">${T("③ 少即是多", "③ Less is more")}</button>
        </div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("显著结果为真的比例 PPV", "PPV of a significant result")}</div><div class="v acc" id="${P}s-ppv">–</div></div>
        <div class="stat"><div class="k">${T("发表效应 vs 真效应", "Published vs true effect")}</div><div class="v" id="${P}s-eff">–</div></div>
        <div class="stat"><div class="k">${T("发表结果的复制率", "Replication rate of published results")}</div><div class="v" id="${P}s-rep">–</div></div>
        <div class="stat"><div class="k">${T("样本外误差：规则 vs 模型", "Out-of-sample error: rule vs model")}</div><div class="v" id="${P}s-lim">–</div></div>
      </div>
      <div id="${P}pane-ppv"></div>
      <div id="${P}pane-pub" style="display:none"></div>
      <div id="${P}pane-lim" style="display:none"></div>
      <p class="demo-tip">${T(
        "先看①：先验 10%、功效 35% 时，<strong>一半以上的“显著发现”是假的——没有任何人作弊</strong>；把 p-hacking 倍数拉到 3，情况变得很难看。再到②：只发表 p&lt;.05 的研究，发表出来的平均效应是真效应的两倍多，复制率只有百分之十几；<strong>打开预注册</strong>，看发表效应缩回真值。最后③：样本小、噪音大时单线索规则打败五参数回归，把训练样本拉大，模型才追上来。",
        "Start with ①: at a 10% prior and 35% power, <strong>more than half of “significant findings” are false — with nobody cheating</strong>; drag the p-hacking multiplier to 3 and it gets ugly. Then ②: publish only p&lt;.05 and the average published effect is more than double the truth, with a replication rate in the teens; <strong>switch on preregistration</strong> and watch published effects shrink back to the truth. Finally ③: with a small, noisy training sample the one-cue rule beats the five-parameter regression; only when you enlarge the sample does the model catch up."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + P + id);

  // ---------- ① PPV ----------
  function ppvOf(prior, power, alphaEff) {
    const tp = prior * power, fp = (1 - prior) * alphaEff;
    return tp + fp > 0 ? tp / (tp + fp) : 0;
  }
  function buildPPV() {
    $("pane-ppv").innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("先验：被检验的假设里有多少是真的 =", "Prior: share of tested hypotheses that are true =")} <b id="${P}v-prior"></b></label>
          <input class="demo-slider" type="range" min="0.01" max="0.6" step="0.01" value="${st.prior}" id="${P}in-prior" />
          <label class="demo-label">${T("统计功效（真效应被抓到的概率）=", "Statistical power (chance a true effect is detected) =")} <b id="${P}v-power"></b></label>
          <input class="demo-slider" type="range" min="0.05" max="0.95" step="0.01" value="${st.power}" id="${P}in-power" />
          <label class="demo-label">${T("显著性水平 α =", "Significance level α =")} <b id="${P}v-alpha"></b></label>
          <input class="demo-slider" type="range" min="0.005" max="0.10" step="0.005" value="${st.alpha}" id="${P}in-alpha" />
          <label class="demo-label">${T("p-hacking 倍数（研究者自由度让有效 α 膨胀几倍）=", "p-hacking multiplier (how much researcher degrees of freedom inflate the effective α) =")} <b id="${P}v-hack"></b></label>
          <input class="demo-slider" type="range" min="1" max="5" step="0.5" value="${st.hack}" id="${P}in-hack" />
          <div class="demo-meta">${T("Simmons、Nelson 与 Simonsohn 2011：四种常见自由度合用，可把 5% 推到约 61%（≈12 倍）。这里的倍数是温和版本。", "Simmons, Nelson & Simonsohn 2011: four common degrees of freedom together push 5% to about 61% (≈12×). The multiplier here is the mild version.")}</div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("1000 个假设经过“p < α 才发表”的过滤器", "1,000 hypotheses through the “publish only if p < α” filter")}</label>
          <div id="${P}ppv-table"></div>
          <div id="${P}ppv-bars" style="margin-top:8px"></div>
          <div class="demo-log" id="${P}ppv-log"></div>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("PPV 随先验变化（实线：无 p-hacking；蓝线：当前倍数；红线：功效 80%、无 p-hacking）", "PPV as a function of the prior (solid: no p-hacking; blue: current multiplier; red: 80% power, no p-hacking)")}</label>
        <div id="${P}ppv-chart"></div>
      </div>`;
    ["prior", "power", "alpha", "hack"].forEach((k) => $("in-" + k).addEventListener("input", (e) => { st[k] = +e.target.value; paintPPV(); }));
  }
  function paintPPV() {
    const aEff = Math.min(0.99, st.alpha * st.hack);
    const N = 1000, nTrue = N * st.prior, nFalse = N - nTrue;
    const tp = nTrue * st.power, fn = nTrue - tp, fp = nFalse * aEff, tn = nFalse - fp;
    const ppv = ppvOf(st.prior, st.power, aEff);
    $("v-prior").textContent = pct(st.prior); $("v-power").textContent = pct(st.power); $("v-alpha").textContent = st.alpha.toFixed(3); $("v-hack").textContent = st.hack.toFixed(1) + "× → " + T("有效 α ", "effective α ") + aEff.toFixed(3);
    const r0 = (x) => x.toFixed(x < 10 ? 1 : 0);
    $("ppv-table").innerHTML = `<table class="pm">
      <tr><th></th><th>${T("显著（发表）", "Significant (published)")}</th><th>${T("不显著（抽屉）", "Not significant (drawer)")}</th></tr>
      <tr><th>${T("假设为真", "Hypothesis true")} (${r0(nTrue)})</th><td class="hl">${r0(tp)} <span class="p1">${T("真阳性", "true +")}</span></td><td>${r0(fn)}</td></tr>
      <tr><th>${T("假设为假", "Hypothesis false")} (${r0(nFalse)})</th><td class="br">${r0(fp)} <span class="p2">${T("假阳性", "false +")}</span></td><td>${r0(tn)}</td></tr>
    </table>`;
    const tot = tp + fp;
    const bar = (lab, val, color) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${tot > 0 ? (100 * val / tot).toFixed(1) : 0}%;background:${color}"></div></div><span class="val">${r0(val)}</span></div>`;
    $("ppv-bars").innerHTML = bar(T("发表的真发现", "Published, true"), tp, "var(--green)") + bar(T("发表的假发现", "Published, false"), fp, "var(--red)");
    const cls = ppv >= 0.8 ? "ok" : ppv >= 0.5 ? "warn" : "bad";
    const need80 = (() => { // 要 PPV≥80% 需要的先验（给定功效与有效 α）
      // ppv = π p / (π p + (1−π) a) ≥ 0.8 ⇔ π ≥ 4a/(p+4a)
      return 4 * aEff / (st.power + 4 * aEff);
    })();
    $("ppv-log").innerHTML = `<div class="${cls}">${T("发表的", "Of the")} <b>${r0(tot)}</b> ${T("个显著结果里，只有", "published significant results, only")} <b>${r0(tp)}</b> ${T("个是真的：PPV =", "are true: PPV =")} <b>${pct(ppv, 1)}</b>${T("。", ".")}</div>
      <div>${T("一个 p 刚好过线的结果，把“假设为真”的概率从", "A result that just clears the bar moves the probability of “hypothesis true” from")} ${pct(st.prior)} ${T("抬到", "to")} ${pct(ppv)}${T("——这才是 p 值真正告诉你的。", " — that is all a p-value really tells you.")}</div>
      <div>${T("在当前功效与有效 α 下，要让 PPV ≥ 80%，先验至少要", "At the current power and effective α, PPV ≥ 80% needs a prior of at least")} <b>${pct(Math.min(1, need80))}</b>${T("；反直觉的假设（先验低）天然更可能是假阳性。", "; counterintuitive hypotheses (low prior) are naturally more likely to be false positives.")}</div>`;
    const res = lineChart({
      fns: [
        { f: (x) => 100 * ppvOf(x, st.power, st.alpha), cls: "line" },
        { f: (x) => 100 * ppvOf(x, st.power, aEff), cls: "line2" },
        { f: (x) => 100 * ppvOf(x, 0.8, st.alpha), cls: "line3" },
      ], lo: 0.01, hi: 0.6, xlabel: T("先验（假设为真的比例）", "prior (share of hypotheses that are true)"), markerX: st.prior, markerLabel: T("当前先验", "current prior"), forceZero: true, uid: P + "c1",
    });
    $("ppv-chart").innerHTML = chartBlock(res, [["var(--orange)", T("当前功效，无 p-hacking", "current power, no p-hacking")], ["var(--blue)", T("当前功效 + p-hacking", "current power + p-hacking")], ["var(--red)", T("功效 80%", "power 80%")]]);
    $("s-ppv").textContent = pct(ppv);
    $("s-ppv").className = "v " + (ppv >= 0.5 ? "pos" : "neg");
  }

  // ---------- ② 发表过滤器 ----------
  function buildPub() {
    $("pane-pub").innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("真效应量 d（0 = 效应根本不存在）=", "True effect size d (0 = no effect at all) =")} <b id="${P}v-d"></b></label>
          <input class="demo-slider" type="range" min="0" max="0.5" step="0.05" value="${st.d}" id="${P}in-d" />
          <label class="demo-label">${T("每组样本量 n =", "Sample size per group n =")} <b id="${P}v-n"></b></label>
          <input class="demo-slider" type="range" min="10" max="300" step="10" value="${st.n}" id="${P}in-n" />
          <label class="demo-label">${T("发表规则", "Publication rule")}</label>
          <div class="demo-seg" id="${P}seg-prereg"><button data-v="0" class="on">${T("只发表 p < .05", "Publish only p < .05")}</button><button data-v="1">${T("预注册：全部发表", "Preregistered: publish all")}</button></div>
          <div class="demo-btns" style="margin-top:8px"><button class="demo-btn" id="${P}rerun">${T("重新抽 1000 项研究", "Redraw 1,000 studies")}</button></div>
          <div class="demo-meta">${T("每项研究：两组各 n 人，估计值 d̂ ~ N(d, √(2/n))，|z| > 1.96 记为显著。每项发表研究再用同样的 n 复制一次。", "Each study: two groups of n, estimate d̂ ~ N(d, √(2/n)), |z| > 1.96 counts as significant. Each published study is then replicated once at the same n.")}</div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("发表研究的效应量分布", "Distribution of published effect sizes")}</label>
          <div id="${P}pub-hist"></div>
          <div class="demo-log" id="${P}pub-log"></div>
        </div>
      </div>`;
    $("in-d").addEventListener("input", (e) => { st.d = +e.target.value; paintPub(); });
    $("in-n").addEventListener("input", (e) => { st.n = +e.target.value; paintPub(); });
    $("seg-prereg").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      st.prereg = b.dataset.v === "1";
      $("seg-prereg").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
      paintPub();
    }));
    $("rerun").addEventListener("click", () => { st.runSeed++; paintPub(); });
  }
  function simulatePub() {
    seed = 777 + st.runSeed * 1013;
    const se = Math.sqrt(2 / st.n);
    const all = [], pub = [];
    let nSig = 0, rep = 0, sumPub = 0, sumAll = 0, sumPubAbs = 0;
    for (let i = 0; i < 1000; i++) {
      const dh = st.d + se * gauss();
      const sig = Math.abs(dh / se) > Z;
      all.push(dh); sumAll += dh;
      if (sig) nSig++;
      if (st.prereg || sig) {
        pub.push(dh); sumPub += dh; sumPubAbs += Math.abs(dh);
        const d2 = st.d + se * gauss();
        if (Math.abs(d2 / se) > Z && Math.sign(d2) === Math.sign(dh)) rep++;
      }
    }
    return { se, all, pub, nSig, rep, meanPub: pub.length ? sumPub / pub.length : NaN, meanPubAbs: pub.length ? sumPubAbs / pub.length : NaN, meanAll: sumAll / 1000, power: nSig / 1000 };
  }
  function histogram(pub, trueD, meanPub, se) {
    const W = 560, H = 220, mL = 40, mR = 14, mT = 18, mB = 30;
    const lo = Math.min(-0.6, trueD - 4 * se), hi = Math.max(1.2, trueD + 4 * se);
    const nb = 36, bins = new Array(nb).fill(0);
    for (const v of pub) { const k = Math.floor((v - lo) / (hi - lo) * nb); if (k >= 0 && k < nb) bins[k]++; }
    const mx = Math.max(1, ...bins);
    const xm = (x) => mL + (x - lo) / (hi - lo) * (W - mL - mR);
    const ym = (c) => H - mB - c / mx * (H - mT - mB);
    let bars = "";
    for (let k = 0; k < nb; k++) {
      const x0 = lo + (hi - lo) * k / nb, x1 = lo + (hi - lo) * (k + 1) / nb, mid = (x0 + x1) / 2;
      const sig = Math.abs(mid / se) > Z;
      bars += `<rect x="${xm(x0).toFixed(1)}" y="${ym(bins[k]).toFixed(1)}" width="${(xm(x1) - xm(x0) - 1).toFixed(1)}" height="${(H - mB - ym(bins[k])).toFixed(1)}" fill="${sig ? "var(--orange)" : "var(--blue)"}" opacity="${sig ? 0.85 : 0.55}"/>`;
    }
    let ticks = "";
    for (let t = Math.ceil(lo / 0.2) * 0.2; t <= hi + 1e-9; t += 0.2) ticks += `<text x="${xm(t).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="10" fill="var(--muted)">${t.toFixed(1)}</text>`;
    const vline = (x, color, lab, dy) => `<line x1="${xm(x).toFixed(1)}" y1="${mT}" x2="${xm(x).toFixed(1)}" y2="${H - mB}" stroke="${color}" stroke-width="2" stroke-dasharray="5 3"/><text x="${(xm(x) + 4).toFixed(1)}" y="${mT + dy}" font-size="10.5" font-weight="700" fill="${color}">${lab}</text>`;
    const thr = Z * se;
    return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img">
      <line x1="${mL}" y1="${H - mB}" x2="${W - mR}" y2="${H - mB}" stroke="var(--line)"/>
      ${bars}${ticks}
      ${vline(trueD, "var(--green)", T("真效应 ", "true d ") + f2(trueD), 10)}
      ${isFinite(meanPub) ? vline(meanPub, "var(--red)", T("发表均值 ", "published mean ") + f2(meanPub), 26) : ""}
      <line x1="${xm(thr).toFixed(1)}" y1="${mT}" x2="${xm(thr).toFixed(1)}" y2="${H - mB}" stroke="var(--muted)" stroke-width="1" stroke-dasharray="2 3"/>
      <text x="${(xm(thr) + 4).toFixed(1)}" y="${H - mB - 6}" font-size="10" fill="var(--muted)">${T("显著线 ±", "significance ±")}${f2(thr)}</text>
      <text x="${W - mR}" y="${H - 10}" text-anchor="end" font-size="10" fill="var(--muted)">d̂</text>
    </svg><div class="chart-legend"><span><i style="width:12px;height:12px;border-radius:2px;background:var(--orange)"></i> ${T("显著的估计", "significant estimates")}</span><span><i style="width:12px;height:12px;border-radius:2px;background:var(--blue)"></i> ${T("不显著（预注册时才发表）", "not significant (published only under preregistration)")}</span></div></div>`;
  }
  function paintPub() {
    $("v-d").textContent = f2(st.d); $("v-n").textContent = String(st.n);
    const r = simulatePub();
    $("pub-hist").innerHTML = histogram(r.pub, st.d, r.meanPub, r.se);
    const infl = st.d > 0 && isFinite(r.meanPub) ? r.meanPubAbs / st.d : NaN;
    const repRate = r.pub.length ? r.rep / r.pub.length : NaN;
    const lines = [];
    lines.push(`<div>${T("1000 项研究里", "Of 1,000 studies,")} <b>${r.nSig}</b> ${T("项显著（实际功效", "were significant (realized power")} ${pct(r.power)}${T("）；发表了", "); published:")} <b>${r.pub.length}</b> ${T("项。", ".")}</div>`);
    if (st.d === 0) lines.push(`<div class="bad">${T("真效应为零，但仍有约 5% 的研究显著——每一项发表出来的“发现”都是假的，而且效应量看起来还不小（±", "The true effect is zero, yet about 5% of studies are significant — every published “finding” is false, and its effect size looks respectable (±")}${f2(Z * r.se)}${T(" 以上）。", " or more).")}</div>`);
    else if (!st.prereg) lines.push(`<div class="bad">${T("发表研究的平均 |d̂| =", "Mean |d̂| of published studies =")} <b>${f2(r.meanPubAbs)}</b>${T("，是真效应的", ", which is")} <b>${infl.toFixed(1)}×</b>${T("——只有碰巧偏大的估计过得了显著线，这就是科学的赢者诅咒。", " the true effect — only estimates that happened to come out large cleared the bar: the winner's curse of science.")}</div>`);
    else lines.push(`<div class="ok">${T("预注册：全部发表，发表均值", "Preregistered: everything is published; the published mean")} <b>${f2(r.meanPub)}</b> ${T("≈ 真效应", "≈ true d")} ${f2(st.d)}${T("——过滤器一拿走，夸大就消失。", " — remove the filter and the inflation disappears.")}</div>`);
    if (r.pub.length) lines.push(`<div class="${repRate >= 0.8 ? "ok" : repRate >= 0.5 ? "warn" : "bad"}">${T("用同样的 n 复制每一项发表研究：复制成功率", "Replicating each published study at the same n: replication rate")} <b>${pct(repRate)}</b>${st.prereg ? T("（≈ 功效，因为发表不再挑结果）", " (≈ power, since publication no longer selects on results)") : T("（≈ 真实功效，而原文的“100% 显著”只是过滤器的产物）", " (≈ true power; the originals' “100% significant” was an artifact of the filter)")}${T("。", ".")}</div>`);
    lines.push(`<div>${T("要让功效达到 80%，探测 d =", "To reach 80% power for d =")} ${f2(Math.max(st.d, 0.05))} ${T("每组约需", "needs about")} <b>${Math.ceil(2 * Math.pow(1.96 + 0.84, 2) / Math.pow(Math.max(st.d, 0.05), 2))}</b> ${T("人。", "per group.")}</div>`);
    $("pub-log").innerHTML = lines.join("");
    $("s-eff").textContent = isFinite(r.meanPub) ? f2(st.prereg ? r.meanPub : r.meanPubAbs) + " vs " + f2(st.d) : "–";
    $("s-eff").className = "v " + (isFinite(infl) && infl > 1.3 ? "neg" : "pos");
    $("s-rep").textContent = isFinite(repRate) ? pct(repRate) : "–";
    $("s-rep").className = "v " + (repRate >= 0.5 ? "pos" : "neg");
  }

  // ---------- ③ 少即是多 ----------
  // 数据生成：y = 2 + 1.0·x1 + 0.6·x2 + 0.3·x3 + 0·x4 + ε，ε ~ N(0, σ)。
  // 单线索规则：ŷ = ȳ + b1·(x1 − x̄1)（只估一个斜率）；五参数模型：OLS 截距 + 4 个斜率。
  const BETA = [2, 1.0, 0.6, 0.3, 0];
  function genRow(sigma) { const x = [gauss(), gauss(), gauss(), gauss()]; const y = BETA[0] + BETA[1] * x[0] + BETA[2] * x[1] + BETA[3] * x[2] + sigma * gauss(); return { x, y }; }
  function solve(A, b) { // 高斯消元（带部分主元）
    const n = b.length, M = A.map((r, i) => [...r, b[i]]);
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      [M[c], M[p]] = [M[p], M[c]];
      if (Math.abs(M[c][c]) < 1e-12) return null;
      for (let r = 0; r < n; r++) { if (r === c) continue; const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
    }
    return M.map((r, i) => r[n] / r[i]);
  }
  function fitOLS(train) {
    const k = 5, A = Array.from({ length: k }, () => new Array(k).fill(0)), b = new Array(k).fill(0);
    for (const { x, y } of train) { const z = [1, ...x]; for (let i = 0; i < k; i++) { b[i] += z[i] * y; for (let j = 0; j < k; j++) A[i][j] += z[i] * z[j]; } }
    return solve(A, b);
  }
  function fitRule(train) {
    let mx = 0, my = 0; for (const { x, y } of train) { mx += x[0]; my += y; } mx /= train.length; my /= train.length;
    let sxy = 0, sxx = 0; for (const { x, y } of train) { sxy += (x[0] - mx) * (y - my); sxx += (x[0] - mx) ** 2; }
    return { mx, my, b: sxx > 0 ? sxy / sxx : 0 };
  }
  function oosError(ntrain, sigma, sims, test) {
    let eR = 0, eM = 0, cnt = 0;
    for (let s = 0; s < sims; s++) {
      const train = []; for (let i = 0; i < ntrain; i++) train.push(genRow(sigma));
      const rule = fitRule(train), coef = fitOLS(train);
      if (!coef) continue;
      let sr = 0, sm = 0;
      for (const { x, y } of test) {
        const pr = rule.my + rule.b * (x[0] - rule.mx);
        const pm = coef[0] + coef[1] * x[0] + coef[2] * x[1] + coef[3] * x[2] + coef[4] * x[3];
        sr += (pr - y) ** 2; sm += (pm - y) ** 2;
      }
      eR += Math.sqrt(sr / test.length); eM += Math.sqrt(sm / test.length); cnt++;
    }
    return cnt ? { rule: eR / cnt, model: eM / cnt } : { rule: NaN, model: NaN };
  }
  function buildLim() {
    $("pane-lim").innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("训练样本量 n =", "Training sample size n =")} <b id="${P}v-nt"></b></label>
          <input class="demo-slider" type="range" min="6" max="200" step="2" value="${st.ntrain}" id="${P}in-nt" />
          <label class="demo-label">${T("噪音标准差 σ（世界有多不可预测）=", "Noise standard deviation σ (how unpredictable the world is) =")} <b id="${P}v-noise"></b></label>
          <input class="demo-slider" type="range" min="0" max="4" step="0.25" value="${st.noise}" id="${P}in-noise" />
          <div class="demo-meta">${T("真实世界：y = 2 + 1.0·x1 + 0.6·x2 + 0.3·x3 + 0·x4 + 噪音。单线索规则只用 x1 估一个斜率；五参数回归估截距和四个斜率（x4 其实是无关变量）。在 n 个样本上训练，在 2000 个新样本上评估，重复 60 次取平均。", "The world: y = 2 + 1.0·x1 + 0.6·x2 + 0.3·x3 + 0·x4 + noise. The one-cue rule fits a single slope on x1; the five-parameter regression fits an intercept and four slopes (x4 is actually irrelevant). Train on n points, evaluate on 2,000 fresh points, average over 60 runs.")}</div>
          <div id="${P}lim-bars" style="margin-top:8px"></div>
          <div class="demo-log" id="${P}lim-log"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("样本外误差（RMSE）随训练样本量变化", "Out-of-sample error (RMSE) against training sample size")}</label>
          <div id="${P}lim-chart"></div>
        </div>
      </div>`;
    $("in-nt").addEventListener("input", (e) => { st.ntrain = +e.target.value; paintLim(false); });
    $("in-noise").addEventListener("input", (e) => { st.noise = +e.target.value; paintLim(true); });
  }
  let limCurve = null, limCurveNoise = null;
  function paintLim(recomputeCurve) {
    $("v-nt").textContent = String(st.ntrain); $("v-noise").textContent = st.noise.toFixed(2);
    seed = 4242; const test = []; for (let i = 0; i < 2000; i++) test.push(genRow(st.noise));
    seed = 99 + st.ntrain * 7; const cur = oosError(st.ntrain, st.noise, 60, test);
    const mx = Math.max(cur.rule, cur.model, 1e-9);
    const bar = (lab, v, color) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${(100 * v / mx).toFixed(1)}%;background:${color}"></div></div><span class="val">${v.toFixed(3)}</span></div>`;
    $("lim-bars").innerHTML = bar(T("单线索规则", "One-cue rule"), cur.rule, "var(--orange)") + bar(T("五参数回归", "5-parameter model"), cur.model, "var(--blue)");
    const ruleWins = cur.rule < cur.model;
    const gap = Math.abs(cur.rule - cur.model) / Math.max(cur.rule, cur.model);
    $("lim-log").innerHTML = `<div class="${ruleWins ? "ok" : "warn"}">${ruleWins
      ? T("n = " + st.ntrain + "、σ = " + st.noise.toFixed(2) + "：<b>简单规则赢</b>，误差低 " + pct(gap, 1) + "。五参数模型的偏差更小，但它从小样本里估出的四个斜率抖得太厉害（方差大），把噪音当成了信号。", "n = " + st.ntrain + ", σ = " + st.noise.toFixed(2) + ": <b>the simple rule wins</b>, with " + pct(gap, 1) + " lower error. The five-parameter model has less bias, but the four slopes it estimates from a small sample jitter too much (high variance) — it mistakes noise for signal.")
      : T("n = " + st.ntrain + "、σ = " + st.noise.toFixed(2) + "：<b>模型赢</b>，误差低 " + pct(gap, 1) + "。样本够大或噪音够小时，方差被压下去，规则忽略 x2、x3 的偏差开始付出代价。", "n = " + st.ntrain + ", σ = " + st.noise.toFixed(2) + ": <b>the model wins</b>, with " + pct(gap, 1) + " lower error. With enough data or little noise the variance is tamed, and the rule's bias from ignoring x2 and x3 starts to cost.")}</div>
      <div>${T("噪音下限：任何预测器的 RMSE 都不可能低于 σ =", "Noise floor: no predictor can have RMSE below σ =")} ${st.noise.toFixed(2)}${T("。规则忽略 x2、x3 带来的固有偏差 ≈ √(0.6² + 0.3²) ≈ 0.67。", ". The rule's built-in bias from ignoring x2 and x3 ≈ √(0.6² + 0.3²) ≈ 0.67.")}</div>`;
    if (recomputeCurve || !limCurve || limCurveNoise !== st.noise) {
      const grid = [6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 65, 80, 100, 130, 160, 200];
      seed = 31337;
      limCurve = grid.map((n) => ({ n, ...oosError(n, st.noise, 40, test) }));
      limCurveNoise = st.noise;
    }
    const interp = (key) => (x) => {
      const g = limCurve; if (x <= g[0].n) return g[0][key]; if (x >= g[g.length - 1].n) return g[g.length - 1][key];
      for (let i = 0; i < g.length - 1; i++) if (x >= g[i].n && x <= g[i + 1].n) { const t = (x - g[i].n) / (g[i + 1].n - g[i].n); return g[i][key] + t * (g[i + 1][key] - g[i][key]); }
      return NaN;
    };
    const res = lineChart({ fns: [{ f: interp("rule"), cls: "line" }, { f: interp("model"), cls: "line2" }, { f: () => st.noise, cls: "line3" }], lo: 6, hi: 200, xlabel: T("训练样本量 n", "training sample size n"), markerX: st.ntrain, markerLabel: T("当前 n", "current n"), forceZero: true, uid: P + "c3" });
    $("lim-chart").innerHTML = chartBlock(res, [["var(--orange)", T("单线索规则", "one-cue rule")], ["var(--blue)", T("五参数回归", "5-parameter model")], ["var(--red)", T("噪音下限 σ", "noise floor σ")]]);
    $("s-lim").textContent = cur.rule.toFixed(2) + " vs " + cur.model.toFixed(2);
    $("s-lim").className = "v " + (ruleWins ? "acc" : "");
  }

  // ---------- 标签切换 ----------
  $("tabs").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    st.tab = b.dataset.tab;
    $("tabs").querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    ["ppv", "pub", "lim"].forEach((k) => { $("pane-" + k).style.display = k === st.tab ? "" : "none"; });
  }));

  buildPPV(); buildPub(); buildLim();
  paintPPV(); paintPub(); paintLim(true);
}
