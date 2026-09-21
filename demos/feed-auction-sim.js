// 交互演示：信息流拍卖沙盘——300 个异质创作者（质量 q、标题党技巧 b）在一个评分函数
// score = √e·[w_e·E + w_s·S] 下选择努力 e 与标题党份额 c（带噪声的最优反应 → 演化动态）；
// 平台选权重、位置数、广告负载（GSP 卖位）与创作者支付方式（分成 vs 固定池）；用户满意度驱动留存存量；
// 输出内容结构、留存、收入、基尼与“你”的 ROI，并可在第 15 期切换算法看体制更替。所有数字都是真算的。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 参数 ----------
  const P = {
    n: 300,        // 创作者数
    K: 30,         // 位置数
    ws: 0.5,       // 满意度权重（w_e = 1 − ws）
    ad: 0.2,       // 广告负载（卖出的位置份额）
    qSpread: 0.5,  // 质量分布离散度
    bSpread: 0.5,  // 标题党技巧离散度
    fund: false,   // false = 分成 55%，true = 固定池
    pool: 40,      // 固定池总额
    flip: false,   // 第 15 期切换算法
    youQ: 0.95, youB: 0.3,
  };
  const PER = 30, FLIP_AT = 15;
  const EFF = [0, 0.25, 0.5, 0.75, 1], CB = [0, 0.25, 0.5, 0.75, 1];
  const RPM = 0.01, SHARE = 0.55, A0 = 1000, DECAY = 0.92, KAPPA = 1, ADAPT = 0.35, NOISE = 0.08;

  // 确定性随机数（同一参数 → 同一结果）
  function rng(seed) { let a = seed >>> 0; return () => { a += 0x6D2B79F5; let t = Math.imul(a ^ (a >>> 15), 1 | a); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const pct = (x) => (x * 100).toFixed(0) + "%";
  const f2 = (x) => x.toFixed(2);
  const $ = (id) => root.querySelector("#" + id);

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("📱 信息流拍卖沙盘：改一行排序规则，看 300 个创作者怎么跟着变", "📱 The feed-auction sandbox: change one line of the ranking rule, watch 300 creators respond")}</div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("平台：满意度权重 w_s（w_e = 1 − w_s）=", "Platform: satisfaction weight w_s (w_e = 1 − w_s) =")} <b id="fa-ws-v">${f2(P.ws)}</b></label>
          <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${P.ws}" id="fa-ws" />
          <label class="demo-label">${T("位置数 K =", "Slots K =")} <b id="fa-k-v">${P.K}</b></label>
          <input class="demo-slider" type="range" min="10" max="100" step="5" value="${P.K}" id="fa-k" />
          <label class="demo-label">${T("广告负载（卖给广告主的位置份额，GSP）=", "Ad load (share of slots sold via GSP) =")} <b id="fa-ad-v">${pct(P.ad)}</b></label>
          <input class="demo-slider" type="range" min="0" max="0.6" step="0.05" value="${P.ad}" id="fa-ad" />
          <div class="demo-row">
            <span>${T("创作者支付", "Creator payout")}</span>
            <div class="demo-seg" id="fa-pay"><button data-v="0" class="on">${T("广告分成 55%", "55% revenue share")}</button><button data-v="1">${T("固定创作者基金", "Fixed creator fund")}</button></div>
          </div>
          <label class="demo-label">${T("固定池总额（每期）=", "Fixed pool per period =")} <b id="fa-pool-v">${P.pool}</b></label>
          <input class="demo-slider" type="range" min="5" max="100" step="5" value="${P.pool}" id="fa-pool" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("创作者数 n =", "Creators n =")} <b id="fa-n-v">${P.n}</b></label>
          <input class="demo-slider" type="range" min="50" max="1000" step="50" value="${P.n}" id="fa-n" />
          <label class="demo-label">${T("质量 q 的离散度 =", "Spread of quality q =")} <b id="fa-qs-v">${f2(P.qSpread)}</b></label>
          <input class="demo-slider" type="range" min="0.1" max="1" step="0.05" value="${P.qSpread}" id="fa-qs" />
          <label class="demo-label">${T("标题党技巧 b 的离散度 =", "Spread of clickbait skill b =")} <b id="fa-bs-v">${f2(P.bSpread)}</b></label>
          <input class="demo-slider" type="range" min="0.1" max="1" step="0.05" value="${P.bSpread}" id="fa-bs" />
          <label class="demo-label">${T("“你”这个创作者：质量 q =", "“You” the creator: quality q =")} <b id="fa-yq-v">${f2(P.youQ)}</b>${T("，标题党技巧 b =", ", clickbait skill b =")} <b id="fa-yb-v">${f2(P.youB)}</b></label>
          <input class="demo-slider" type="range" min="0.05" max="1" step="0.05" value="${P.youQ}" id="fa-yq" />
          <input class="demo-slider" type="range" min="0.05" max="1" step="0.05" value="${P.youB}" id="fa-yb" />
          <div class="demo-btns"><button class="demo-btn" id="fa-flip">${T("⚡ 第 15 期切换算法（w_s ↔ 1 − w_s）", "⚡ Flip the algorithm at period 15 (w_s ↔ 1 − w_s)")}</button></div>
        </div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("头部位置平均质量（末期）", "Top-slot avg quality (final)")}</div><div class="v" id="fa-s-q">–</div></div>
        <div class="stat"><div class="k">${T("留存 R（末期）", "Retention R (final)")}</div><div class="v" id="fa-s-r">–</div></div>
        <div class="stat"><div class="k">${T("创作者收入基尼", "Creator payout Gini")}</div><div class="v" id="fa-s-g">–</div></div>
        <div class="stat"><div class="k">${T("你的 ROI", "Your ROI")}</div><div class="v" id="fa-s-roi">–</div></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("30 期动态：头部标题党份额（红）、头部质量（绿）、留存（青）", "30 periods: top-slot clickbait share (red), top-slot quality (green), retention (teal)")}</label>
        <div id="fa-chart"></div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("创作者收入分布（末期）", "Creator payout distribution (final period)")}</label>
          <div id="fa-bars"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("读数", "Readout")}</label>
          <div class="demo-log" id="fa-log"></div>
        </div>
      </div>
      <p class="demo-tip">${T(
        "先把 <strong>w_s 拉到 0</strong>：看红线（头部标题党份额）冲上去、青线（留存）一路衰减——参与度排序得到的是标题党。再把 w_s 拉到 0.7：质量回到头部，但读数里<strong>第 1 期的平台收入先跌</strong>，留存要过几期才把它补回来——收割与克制的时间差。然后把支付切到“固定创作者基金”，再把创作者数从 300 拉到 1000：平台更大了，你的 ROI 却<strong>下降</strong>；切回“广告分成”，同样的增长让你的 ROI 上升——1/n 做完了剩下的事。最后点“第 15 期切换算法”，看一次体制更替对适应了旧规则的创作者做了什么。",
        "Start by dragging <strong>w_s to 0</strong>: the red line (top-slot clickbait share) shoots up while the teal line (retention) decays — engagement ranking buys you clickbait. Now drag w_s to 0.7: quality returns to the top, but in the readout <strong>period-1 platform revenue dips</strong> and retention takes several periods to repay it — the timing gap between harvesting and restraint. Then switch payout to “fixed creator fund” and raise creators from 300 to 1000: the platform grows, yet your ROI <strong>falls</strong>; switch back to “revenue share” and the same growth raises it — 1/n does the rest. Finally hit “flip the algorithm at period 15” to see what one regime change does to creators adapted to the old rules."
      )}</p>
    </div>`;

  // ---------- 模型 ----------
  function engagement(q, b, c, e) { return Math.sqrt(e) * (q * (1 - 0.5 * c) + 1.5 * b * c); }
  function satisfaction(q, c, e) { return Math.sqrt(e) * q * (1 - c); }
  function score(q, b, c, e, ws) { return Math.sqrt(e) * ((1 - ws) * (q * (1 - 0.5 * c) + 1.5 * b * c) + ws * q * (1 - c)); }

  function gini(arr) {
    const a = arr.slice().sort((x, y) => x - y), n = a.length;
    let s = 0, cum = 0;
    for (let i = 0; i < n; i++) { cum += a[i]; s += cum; }
    if (cum <= 0) return 0;
    return clamp((n + 1 - 2 * s / cum) / n, 0, 1);
  }

  function simulate() {
    const rand = rng(20240917 + P.n * 7 + Math.round(P.qSpread * 100) * 13 + Math.round(P.bSpread * 100) * 17);
    const n = P.n;
    // 异质创作者：q、b 围绕 0.5 展开
    const Q = new Float64Array(n), B = new Float64Array(n), E = new Float64Array(n), C = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      Q[i] = clamp(0.5 + P.qSpread * (rand() + rand() - 1), 0.02, 1);
      B[i] = clamp(0.5 + P.bSpread * (rand() + rand() - 1), 0.02, 1);
      E[i] = EFF[1 + Math.floor(rand() * 4)];
      C[i] = CB[Math.floor(rand() * 5)];
    }
    // 广告主：12 家，每次展示的价值
    const advBase = []; for (let j = 0; j < 12; j++) advBase.push(0.004 + 0.026 * rand());
    advBase.sort((a, b) => b - a);

    let R = 0.7;
    const hist = { cb: [], qtop: [], ret: [], rev: [], gini: [], active: [] };
    let final = null;

    for (let t = 1; t <= PER; t++) {
      const ws = (P.flip && t > FLIP_AT) ? 1 - P.ws : P.ws;
      const K = P.K, M = Math.round(P.ad * K), KO = K - M;
      const attention = A0 * R * Math.sqrt(n / 300); // 更多创作者 → 更多内容与用户（注意力随供给温和增长）
      // 广告位置：均匀穿插
      const isAd = new Array(K).fill(false);
      for (let m = 0; m < M; m++) isAd[Math.min(K - 1, Math.floor((m + 0.5) * K / M))] = true;
      const orgPos = []; for (let p = 0; p < K; p++) if (!isAd[p]) orgPos.push(p);
      // 评分并排序
      const idx = Array.from({ length: n }, (_, i) => i);
      const S = new Float64Array(n);
      for (let i = 0; i < n; i++) S[i] = score(Q[i], B[i], C[i], E[i], ws);
      idx.sort((a, b) => S[b] - S[a]);
      const sortedScores = idx.map((i) => S[i]);
      // 有机位分配
      const views = new Float64Array(n), imp = new Float64Array(n);
      let totalViews = 0, satW = 0, impW = 0, cbW = 0, qW = 0, topN = Math.min(10, KO), topImp = 0;
      for (let r = 0; r < KO && r < n; r++) {
        const i = idx[r], p = orgPos[r];
        const I = attention * Math.pow(DECAY, p);
        imp[i] = I; views[i] = I * engagement(Q[i], B[i], C[i], E[i]); totalViews += views[i];
        satW += I * satisfaction(Q[i], C[i], E[i]); impW += I;
        if (r < topN) { cbW += I * C[i]; qW += I * Q[i]; topImp += I; }
      }
      // 广告收入（GSP：第 m 个广告位按第 m+1 高的出价付）
      let adRev = 0;
      const adv = advBase.map((v) => v * (attention / A0));
      const adPos = []; for (let p = 0; p < K; p++) if (isAd[p]) adPos.push(p);
      for (let m = 0; m < adPos.length; m++) {
        const I = attention * Math.pow(DECAY, adPos[m]);
        adRev += (m + 1 < adv.length ? adv[m + 1] : 0) * I;
      }
      // 有机收入与创作者支付
      const orgRev = RPM * totalViews;
      const pay = new Float64Array(n);
      let creatorTotal = 0;
      for (let i = 0; i < n; i++) {
        pay[i] = P.fund ? (totalViews > 0 ? P.pool * views[i] / totalViews : 0) : SHARE * RPM * views[i];
        creatorTotal += pay[i];
      }
      const platformRev = adRev + orgRev - creatorTotal;
      // 用户满意度 → 留存
      const avgSat = impW > 0 ? satW / impW : 0;
      const target = clamp(0.25 + 0.85 * avgSat - 0.6 * P.ad, 0.05, 1);
      R = R + 0.2 * (target - R);
      // 记录
      let active = 0; for (let i = 0; i < n; i++) if (E[i] > 0) active++;
      hist.cb.push(topImp > 0 ? cbW / topImp : 0); hist.qtop.push(topImp > 0 ? qW / topImp : 0); hist.ret.push(R);
      hist.rev.push(platformRev); hist.gini.push(gini(Array.from(pay))); hist.active.push(active / n);
      final = { pay: Array.from(pay), avgSat, adRev, orgRev, creatorTotal, platformRev, ws, KO, M, attention, avgQ: hist.qtop[t - 1], cb: hist.cb[t - 1] };
      // 适应：带噪声的最优反应（对上一期的分数门槛）
      const expected = (q, b, c, e) => {
        if (e === 0) return 0;
        const s = score(q, b, c, e, ws);
        // 预测排名：比 s 高的分数个数
        let lo = 0, hi = sortedScores.length;
        while (lo < hi) { const mid = (lo + hi) >> 1; if (sortedScores[mid] > s) lo = mid + 1; else hi = mid; }
        const rank = lo;
        if (rank >= KO) return -KAPPA * e * e;
        const I = attention * Math.pow(DECAY, orgPos[rank]);
        const v = I * engagement(q, b, c, e);
        const inc = P.fund ? (totalViews > 0 ? P.pool * v / (totalViews + v) : 0) : SHARE * RPM * v;
        return inc - KAPPA * e * e;
      };
      for (let i = 0; i < n; i++) {
        if (rand() > ADAPT) continue;
        if (rand() < NOISE) { E[i] = EFF[Math.floor(rand() * 5)]; C[i] = CB[Math.floor(rand() * 5)]; continue; }
        let best = -Infinity, be = 0, bc = 0;
        for (const e of EFF) for (const c of CB) { const u = expected(Q[i], B[i], c, e); if (u > best + 1e-12) { best = u; be = e; bc = c; } }
        E[i] = be; C[i] = bc;
      }
      // “你”的最优反应（用末期门槛）
      if (t === PER) {
        let best = -Infinity, be = 0, bc = 0, bestInc = 0;
        for (const e of EFF) for (const c of CB) {
          const u = expected(P.youQ, P.youB, c, e);
          if (u > best + 1e-12) { best = u; be = e; bc = c; bestInc = u + KAPPA * e * e; }
        }
        let reach = 0;
        if (be > 0) {
          const s = score(P.youQ, P.youB, bc, be, ws);
          let lo = 0, hi = sortedScores.length;
          while (lo < hi) { const mid = (lo + hi) >> 1; if (sortedScores[mid] > s) lo = mid + 1; else hi = mid; }
          reach = lo < KO ? attention * Math.pow(DECAY, orgPos[lo]) : 0;
          final.youRank = lo;
        }
        final.you = { e: be, c: bc, income: bestInc, cost: KAPPA * be * be, reach, roi: be > 0 ? (bestInc - KAPPA * be * be) / (KAPPA * be * be) : 0 };
      }
    }
    return { hist, final };
  }

  // ---------- 渲染 ----------
  function paint() {
    const { hist, final } = simulate();
    const at = (arr) => (t) => arr[clamp(Math.round(t) - 1, 0, PER - 1)];
    const ch = lineChart({
      fns: [{ f: at(hist.cb), cls: "line3" }, { f: at(hist.qtop), cls: "line4" }, { f: at(hist.ret), cls: "line" }],
      lo: 1, hi: PER, samples: PER - 1, xlabel: T("期数 t", "period t"), forceZero: true, uid: "fa",
      markerX: P.flip ? FLIP_AT : null, markerLabel: P.flip ? T("切换算法", "algorithm flip") : "",
    });
    $("fa-chart").innerHTML = chartBlock(ch, [["var(--red)", T("头部标题党份额", "top-slot clickbait share")], ["var(--green)", T("头部平均质量", "top-slot avg quality")], ["var(--orange)", T("留存 R", "retention R")]]);

    // 统计
    const last = PER - 1;
    const setV = (id, txt, cls) => { const el = $(id); el.textContent = txt; el.className = "v" + (cls ? " " + cls : ""); };
    setV("fa-s-q", f2(final.avgQ), final.avgQ >= 0.6 ? "pos" : final.avgQ < 0.4 ? "neg" : "");
    setV("fa-s-r", f2(hist.ret[last]), hist.ret[last] >= 0.6 ? "pos" : hist.ret[last] < 0.35 ? "neg" : "");
    setV("fa-s-g", f2(hist.gini[last]), "acc");
    const roi = final.you.roi;
    setV("fa-s-roi", final.you.e === 0 ? T("不参赛", "stay out") : (roi >= 0 ? "+" : "") + pct(roi), final.you.e === 0 ? "neg" : roi >= 0 ? "pos" : "neg");

    // 收入分布
    const pay = final.pay.slice().sort((a, b) => b - a), n = pay.length;
    const tot = pay.reduce((a, b) => a + b, 0) || 1;
    const sumTo = (k) => pay.slice(0, Math.max(1, Math.round(k * n))).reduce((a, b) => a + b, 0) / tot;
    const top1 = sumTo(0.01), top10 = sumTo(0.1), top50 = sumTo(0.5);
    const rows = [
      [T("前 1%", "top 1%"), top1, "var(--red)"],
      [T("前 10%", "top 10%"), top10, "var(--orange)"],
      [T("前 50%", "top 50%"), top50, "var(--blue)"],
      [T("后 50%", "bottom 50%"), 1 - top50, "var(--green)"],
    ];
    const zeroShare = pay.filter((x) => x <= 0).length / n;
    $("fa-bars").innerHTML = rows.map(([lab, v, col]) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${(clamp(v, 0, 1) * 100).toFixed(1)}%;background:${col}"></div></div><span class="val">${pct(v)}</span></div>`).join("")
      + `<div class="demo-meta">${T("收入为零的创作者：", "Creators earning zero: ")}<b>${pct(zeroShare)}</b>${T("；仍在投入努力的：", "; still investing effort: ")}<b>${pct(hist.active[last])}</b>${T("——全付拍卖里，输家也付了。", " — in an all-pay auction the losers paid too.")}</div>`;

    // 读数
    const rev1 = hist.rev[0], rev5 = hist.rev.slice(0, 5).reduce((a, b) => a + b, 0), rev30 = hist.rev.reduce((a, b) => a + b, 0);
    const lines = [];
    lines.push(`<div>${T("末期权重", "Final weights")} w_e = <b>${f2(1 - final.ws)}</b>, w_s = <b>${f2(final.ws)}</b>${T("；有机位", "; organic slots")} <b>${final.KO}</b>${T("，广告位", ", ad slots")} <b>${final.M}</b>${T("，注意力总量", ", attention")} <b>${final.attention.toFixed(0)}</b>${T("（= 1000 × 留存 × √(n/300)）", " (= 1000 × retention × √(n/300))")}</div>`);
    lines.push(`<div class="${final.cb > 0.5 ? "bad" : final.cb < 0.2 ? "ok" : "warn"}">${T("头部 10 位的标题党份额", "Clickbait share of the top 10 slots")} <b>${pct(final.cb)}</b>${T("，用户平均满意度", ", avg user satisfaction")} <b>${f2(final.avgSat)}</b>${T("。标题党划算的临界点：b > q × ", ". Clickbait pays when b > q × ")}<b>${(final.ws >= 1 ? "∞" : ((0.5 * (1 - final.ws) + final.ws) / (1.5 * (1 - final.ws))).toFixed(2))}</b></div>`);
    lines.push(`<div>${T("平台收入：第 1 期", "Platform revenue: period 1")} <b>${rev1.toFixed(1)}</b>${T("，前 5 期", ", first 5 periods")} <b>${rev5.toFixed(1)}</b>${T("，30 期合计", ", 30-period total")} <b>${rev30.toFixed(1)}</b>${T("（末期：广告", " (final period: ads")} ${final.adRev.toFixed(2)}${T("，有机", ", organic")} ${final.orgRev.toFixed(2)}${T("，付给创作者", ", paid to creators")} ${final.creatorTotal.toFixed(2)}${T("）", ")")}</div>`);
    lines.push(`<div>${T("创作者总收入", "Total creator payout")} <b>${final.creatorTotal.toFixed(2)}</b>${P.fund ? T("（固定池 ÷ n：每个新加入者都稀释老创作者）", " (fixed pool ÷ n: every entrant dilutes the incumbents)") : T("（分成：随注意力总量走，不被 n 稀释）", " (revenue share: tracks attention, not diluted by n)")}</div>`);
    const y = final.you;
    if (y.e === 0) lines.push(`<div class="bad">${T("“你”（q = ", "“You” (q = ")}${f2(P.youQ)}, b = ${f2(P.youB)}${T("）的最优反应是不参赛：任何努力都进不了有机位，成本全部沉没。换一个 q 高而对手 b 低的角落，或者多栖。", ") should stay out: no level of effort clears the organic cutoff, so every unit of cost would be sunk. Find a corner where your q is high and rivals' b is low, or multi-home.")}</div>`);
    else lines.push(`<div class="${y.roi > 0.5 ? "ok" : y.roi >= 0 ? "warn" : "bad"}">${T("“你”的最优反应：努力", "“Your” best response: effort")} <b>${y.e}</b>${T("，标题党份额", ", clickbait share")} <b>${y.c}</b>${T("，预计排名第", ", predicted rank #")} <b>${(final.youRank || 0) + 1}</b>${T("，触达", ", reach")} <b>${y.reach.toFixed(0)}</b>${T("，收入", ", income")} <b>${y.income.toFixed(2)}</b>${T("，成本", ", cost")} <b>${y.cost.toFixed(2)}</b>${T("，ROI", ", ROI")} <b>${(y.roi >= 0 ? "+" : "") + pct(y.roi)}</b>${y.c >= 0.5 ? T("——在这套权重下，连你也该做标题党。", " — under these weights, even you should go clickbait.") : ""}</div>`);
    if (P.flip) lines.push(`<div class="warn">${T("第 15 期切换后：头部标题党份额从", "After the period-15 flip: top-slot clickbait went from")} <b>${pct(hist.cb[FLIP_AT - 1])}</b> → <b>${pct(hist.cb[last])}</b>${T("，留存从", ", retention from")} <b>${f2(hist.ret[FLIP_AT - 1])}</b> → <b>${f2(hist.ret[last])}</b>${T("。适应了旧规则的创作者在新规则下的收入被重新分配——这是阶段 3.1 的重复博弈里一次规则更替。", ". Income earned under the old rules was reallocated under the new ones — a rule change inside Stage 3.1's repeated game.")}</div>`);
    $("fa-log").innerHTML = lines.join("");
  }

  // ---------- 事件 ----------
  const bind = (id, key, fmt, valId) => $(id).addEventListener("input", (e) => { P[key] = +e.target.value; $(valId).textContent = fmt(P[key]); paint(); });
  bind("fa-ws", "ws", f2, "fa-ws-v");
  bind("fa-k", "K", String, "fa-k-v");
  bind("fa-ad", "ad", pct, "fa-ad-v");
  bind("fa-pool", "pool", String, "fa-pool-v");
  bind("fa-n", "n", String, "fa-n-v");
  bind("fa-qs", "qSpread", f2, "fa-qs-v");
  bind("fa-bs", "bSpread", f2, "fa-bs-v");
  bind("fa-yq", "youQ", f2, "fa-yq-v");
  bind("fa-yb", "youB", f2, "fa-yb-v");
  $("fa-pay").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    P.fund = b.dataset.v === "1";
    $("fa-pay").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    paint();
  }));
  $("fa-flip").addEventListener("click", () => { P.flip = !P.flip; $("fa-flip").classList.toggle("active", P.flip); paint(); });
  paint();
}
