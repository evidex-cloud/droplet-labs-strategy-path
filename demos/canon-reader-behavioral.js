// 交互演示：在自己身上复现经典——四个标签页。
// ① 回归均值（《思考，快与慢》第 17 章）：200 名模拟飞行员，真实技能 + 噪音；最差的一组第二天“进步”，最好的一组“退步”，没有任何教练。
// ② 直觉 vs 公式（第 21 章，米尔）：等权线性规则 vs 过度看重“生动特征”且前后不一致的“专家”，比较样本外准确率。
// ③ 峰终定律（第 35 章）：编辑两段体验的痛苦序列，比较“总量”与“峰终”评价——冷水实验重现。
// ④ 异象板（《错误的行为》）：12 个经典异象的“标准理论预测 / 真人行为 / 复制状态 / 阶段”。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 工具：可复现的随机数 ----------
  let seed = 20111025;
  function rng() { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  function randn() { let u = 0, v = 0; while (u === 0) u = rng(); while (v === 0) v = rng(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  const f2 = (x) => x.toFixed(2);
  const pct = (x) => Math.round(x * 100) + "%";

  // ---------- 状态 ----------
  let tab = "rtm";
  let noiseRatio = 1.0;   // 噪音标准差 / 技能标准差
  let rtmSeed = 7;
  let meehlNoise = 1.0;   // 结果噪音
  let meehlIncons = 1.0;  // 专家的前后不一致
  let expA = [8, 8, 8, 8];
  let expB = [8, 8, 8, 8, 5, 5];
  let anomFilter = "all";

  const tabs = [
    ["rtm", T("① 回归均值", "① Regression to the mean")],
    ["meehl", T("② 直觉 vs 公式", "② Intuition vs formula")],
    ["peak", T("③ 峰终定律", "③ Peak–end rule")],
    ["anom", T("④ 异象板", "④ Anomalies board")],
  ];

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("📚 在自己身上复现经典：回归均值、米尔公式、峰终定律与异象板", "📚 Replicate the classics on yourself: regression to the mean, Meehl's formula, the peak–end rule and the anomalies board")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="crb-tabs">${tabs.map(([k, l]) => `<button data-tab="${k}" class="${k === tab ? "on" : ""}">${l}</button>`).join("")}</div>
      </div>
      <div id="crb-panel"></div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("回归斜率（第二天对第一天）", "Regression slope (day 2 on day 1)")}</div><div class="v acc" id="crb-s-slope">–</div></div>
        <div class="stat"><div class="k">${T("公式 vs 专家准确率", "Formula vs expert accuracy")}</div><div class="v" id="crb-s-meehl">–</div></div>
        <div class="stat"><div class="k">${T("峰终 vs 总量：记忆的我选谁", "Peak–end vs total: the remembering self picks")}</div><div class="v" id="crb-s-peak">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "先看第 ① 页：把噪音拉高，看第一天<strong>最差的那组飞行员第二天“进步”了多少</strong>——没有任何教练，这就是回归均值，也是“惩罚看起来有效、表扬看起来有害”的全部原因。再到第 ③ 页：给更长的那段体验加一条<strong>稍微不那么痛的尾巴</strong>，看记忆的我如何选择了<em>更多</em>的总痛苦。",
        "Start on tab ①: raise the noise and watch <strong>how much the worst pilots on day 1 “improve” on day 2</strong> — with no coaching at all. That is regression to the mean, and it is the whole reason punishment looks effective and praise looks harmful. Then go to tab ③: give the longer experience a <strong>slightly-less-painful tail</strong> and watch the remembering self choose <em>more</em> total pain."
      )}</p>
    </div>`;

  const panel = root.querySelector("#crb-panel");
  const stats = { slope: root.querySelector("#crb-s-slope"), meehl: root.querySelector("#crb-s-meehl"), peak: root.querySelector("#crb-s-peak") };

  // ================= ① 回归均值 =================
  function simRTM() {
    seed = rtmSeed * 7919 + 13;
    const N = 200, skillSd = 8, mu = 70;
    const pts = [];
    for (let i = 0; i < N; i++) {
      const skill = mu + skillSd * randn();
      const d1 = skill + noiseRatio * skillSd * randn();
      const d2 = skill + noiseRatio * skillSd * randn();
      pts.push({ skill, d1, d2 });
    }
    const m1 = mean(pts.map((p) => p.d1)), m2 = mean(pts.map((p) => p.d2));
    let cov = 0, v1 = 0;
    for (const p of pts) { cov += (p.d1 - m1) * (p.d2 - m2); v1 += (p.d1 - m1) ** 2; }
    const slope = cov / v1, intercept = m2 - slope * m1;
    const sorted = [...pts].sort((a, b) => a.d1 - b.d1);
    const k = Math.round(N * 0.2);
    const bottom = sorted.slice(0, k), top = sorted.slice(N - k);
    const g = (arr) => ({ d1: mean(arr.map((p) => p.d1)), d2: mean(arr.map((p) => p.d2)), skill: mean(arr.map((p) => p.skill)) });
    return { pts, slope, intercept, m1, m2, bottom: g(bottom), top: g(top), bottomSet: new Set(bottom), topSet: new Set(top), theory: 1 / (1 + noiseRatio * noiseRatio) };
  }

  function scatterSVG(r) {
    const W = 560, H = 300, mL = 44, mR = 12, mT = 14, mB = 30;
    const all = r.pts.flatMap((p) => [p.d1, p.d2]);
    const lo = Math.floor(Math.min(...all) / 5) * 5, hi = Math.ceil(Math.max(...all) / 5) * 5;
    const X = (v) => mL + (v - lo) / (hi - lo) * (W - mL - mR);
    const Y = (v) => H - mB - (v - lo) / (hi - lo) * (H - mT - mB);
    let s = `<svg viewBox="0 0 ${W} ${H}" role="img">`;
    s += `<line class="axis" x1="${mL}" y1="${mT}" x2="${mL}" y2="${H - mB}"/><line class="axis" x1="${mL}" y1="${H - mB}" x2="${W - mR}" y2="${H - mB}"/>`;
    for (let v = lo; v <= hi; v += 10) {
      s += `<text class="lbl-axis" x="${X(v).toFixed(1)}" y="${H - mB + 14}" text-anchor="middle">${v}</text>`;
      s += `<text class="lbl-axis" x="${mL - 5}" y="${(Y(v) + 3).toFixed(1)}" text-anchor="end">${v}</text>`;
    }
    // 45° 线（“成绩不变”）
    s += `<line class="zero" x1="${X(lo)}" y1="${Y(lo)}" x2="${X(hi)}" y2="${Y(hi)}"/>`;
    // 回归线
    const yl = r.intercept + r.slope * lo, yh = r.intercept + r.slope * hi;
    s += `<line class="marker" style="stroke-dasharray:none;stroke-width:2.5" x1="${X(lo)}" y1="${Y(yl).toFixed(1)}" x2="${X(hi)}" y2="${Y(yh).toFixed(1)}"/>`;
    for (const p of r.pts) {
      const fill = r.bottomSet.has(p) ? "var(--red)" : r.topSet.has(p) ? "var(--green)" : "var(--muted)";
      const op = r.bottomSet.has(p) || r.topSet.has(p) ? 0.9 : 0.35;
      s += `<circle cx="${X(p.d1).toFixed(1)}" cy="${Y(p.d2).toFixed(1)}" r="3" fill="${fill}" opacity="${op}"/>`;
    }
    // 两组的均值点
    s += `<circle cx="${X(r.bottom.d1).toFixed(1)}" cy="${Y(r.bottom.d2).toFixed(1)}" r="7" fill="var(--red)" stroke="var(--surface)" stroke-width="2"/>`;
    s += `<circle cx="${X(r.top.d1).toFixed(1)}" cy="${Y(r.top.d2).toFixed(1)}" r="7" fill="var(--green)" stroke="var(--surface)" stroke-width="2"/>`;
    s += `<text class="lbl-axis" x="${(W + mL) / 2}" y="${H - 2}" text-anchor="middle">${T("第一天成绩", "Day 1 score")}</text>`;
    s += `<text class="lbl-axis" x="${mL + 6}" y="${mT + 10}">${T("第二天成绩 ↑", "Day 2 score ↑")}</text>`;
    s += `</svg>`;
    return s;
  }

  function paintRTM() {
    const r = simRTM();
    const bImp = r.bottom.d2 - r.bottom.d1, tDec = r.top.d2 - r.top.d1;
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("噪音 ÷ 技能的标准差之比 =", "Noise sd ÷ skill sd =")} <b id="crb-nr">${f2(noiseRatio)}</b> ${T("（0 = 成绩完全反映技能；2 = 大部分是运气）", "(0 = scores are pure skill; 2 = mostly luck)")}</label>
          <input class="demo-slider" type="range" min="0" max="2" step="0.05" value="${noiseRatio}" id="crb-nr-in" />
          <div class="demo-btns" style="margin-top:8px"><button class="demo-btn" id="crb-resample">${T("换一批 200 名飞行员", "Re-sample 200 pilots")}</button></div>
          <div class="chart" style="margin-top:10px">${scatterSVG(r)}</div>
          <div class="chart-legend"><span><i style="background:var(--red)"></i>${T("第一天最差的 20%", "Worst 20% on day 1")}</span><span><i style="background:var(--green)"></i>${T("第一天最好的 20%", "Best 20% on day 1")}</span><span><i style="background:var(--orange)"></i>${T("回归线", "Regression line")}</span><span><i style="background:var(--muted)"></i>${T("虚线：成绩不变的 45° 线", "Dashed: the 45° no-change line")}</span></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("教练看到了什么", "What the instructor sees")}</label>
          <div class="demo-log">
            <div class="${bImp > 0 ? "ok" : ""}">${T("被严厉批评的最差组：第一天平均", "Worst group, harshly criticized: day-1 average")} <b>${f1(r.bottom.d1)}</b> → ${T("第二天", "day 2")} <b>${f1(r.bottom.d2)}</b>${T("，“进步”了", ", “improved” by")} <b>${bImp >= 0 ? "+" : ""}${f1(bImp)}</b></div>
            <div class="${tDec < 0 ? "bad" : ""}">${T("被表扬的最好组：第一天平均", "Best group, praised: day-1 average")} <b>${f1(r.top.d1)}</b> → ${T("第二天", "day 2")} <b>${f1(r.top.d2)}</b>${T("，“退步”了", ", “declined” by")} <b>${tDec >= 0 ? "+" : ""}${f1(tDec)}</b></div>
            <div>${T("但两组的<b>真实技能</b>平均只有", "But the two groups' <b>true skill</b> averages only")} <b>${f1(r.bottom.skill)}</b> ${T("与", "and")} <b>${f1(r.top.skill)}</b>${T("——第一天的差距里，很大一块是运气。教练什么也没做，运气自己回到了平均值。", " — much of the day-1 gap was luck, and luck went back to average on its own. The instructor did nothing.")}</div>
            <div>${T("回归斜率", "Regression slope")} = <b>${f2(r.slope)}</b>${T("（理论值 1/(1+噪音比²) =", " (theory 1/(1+ratio²) =")} ${f2(r.theory)}）${T("。斜率越小于 1，极端成绩“回弹”越厉害；噪音为 0 时斜率为 1，惩罚与表扬的假象消失。", ". The further below 1, the harder extremes snap back; with zero noise the slope is 1 and the illusion vanishes.")}</div>
            <div class="warn">${T("这就是《思考，快与慢》第 17 章的飞行教官：“我表扬完他们就变差，我骂完他们就变好”——他把回归均值误读成了因果。", "This is the flight instructor of chapter 17: “after I praise them they get worse, after I yell they get better” — regression to the mean misread as causation.")}</div>
          </div>
        </div>
      </div>`;
    stats.slope.textContent = f2(r.slope);
    root.querySelector("#crb-nr-in").addEventListener("input", (e) => { noiseRatio = +e.target.value; paintRTM(); });
    root.querySelector("#crb-resample").addEventListener("click", () => { rtmSeed += 1; paintRTM(); });
  }

  // ================= ② 直觉 vs 公式 =================
  function simMeehl() {
    seed = 424242;
    const trials = 300, N = 100;
    let accF = 0, accE = 0, accVivid = 0;
    let sample = [];
    for (let t = 0; t < trials; t++) {
      let cf = 0, ce = 0, cv = 0;
      for (let i = 0; i < N; i++) {
        const x = [randn(), randn(), randn(), randn()];
        const y = (x[0] + x[1] + x[2] + x[3]) / 2 + meehlNoise * randn();
        const ok = y > 0;
        const formula = x[0] + x[1] + x[2] + x[3] > 0;
        const expert = 2.0 * x[0] + 0.4 * (x[1] + x[2] + x[3]) + meehlIncons * randn() > 0;
        const vivid = x[0] > 0;
        if (formula === ok) cf++; if (expert === ok) ce++; if (vivid === ok) cv++;
        if (t === 0 && i < 6) sample.push({ x, y, ok, formula, expert });
      }
      accF += cf / N; accE += ce / N; accVivid += cv / N;
    }
    return { accF: accF / trials, accE: accE / trials, accVivid: accVivid / trials, sample };
  }

  function paintMeehl() {
    const r = simMeehl();
    const bar = (lab, v, color) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${(v * 100).toFixed(1)}%;background:${color}"></div></div><span class="val">${pct(v)}</span></div>`;
    const feat = [T("面试印象", "Interview"), T("工作样本", "Work sample"), T("推荐信", "References"), T("过往业绩", "Track record")];
    const rows = r.sample.map((s, i) => `<tr><th>#${i + 1}</th>${s.x.map((v) => `<td>${v >= 0 ? "+" : ""}${f1(v)}</td>`).join("")}<td class="${s.formula === s.ok ? "" : "hl"}">${s.formula ? T("录用", "hire") : T("不录", "pass")}</td><td class="${s.expert === s.ok ? "" : "hl"}">${s.expert ? T("录用", "hire") : T("不录", "pass")}</td><td><b>${s.ok ? T("成功", "success") : T("失败", "failure")}</b></td></tr>`).join("");
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("结果里的噪音（无法预测的部分）=", "Noise in outcomes (the unpredictable part) =")} <b>${f2(meehlNoise)}</b></label>
          <input class="demo-slider" type="range" min="0.2" max="2.5" step="0.05" value="${meehlNoise}" id="crb-mn-in" />
          <label class="demo-label" style="margin-top:10px">${T("专家的前后不一致（同一份材料今天和明天打分不同）=", "Expert inconsistency (same file, different score tomorrow) =")} <b>${f2(meehlIncons)}</b></label>
          <input class="demo-slider" type="range" min="0" max="2.5" step="0.05" value="${meehlIncons}" id="crb-mi-in" />
          <div style="margin-top:12px">
            ${bar(T("等权公式", "Equal-weights rule"), r.accF, "var(--orange)")}
            ${bar(T("“专家”", "The “expert”"), r.accE, "var(--blue)")}
            ${bar(T("只看面试", "Interview only"), r.accVivid, "var(--red)")}
            ${bar(T("扔硬币", "Coin flip"), 0.5, "var(--line)")}
          </div>
          <div class="demo-meta">${T("100 名申请人 × 300 批，四个特征各值一样的分量（真实世界：0.5 × 四项之和 + 噪音）。公式：四项相加 > 0 就录用。专家：把“面试印象”看得比其他三项重 5 倍，而且每次打分都带一点随机。准确率 = 录用/不录与事后成败一致的比例。", "100 applicants × 300 cohorts; the four features matter equally in reality (0.5 × their sum + noise). The rule: hire if the four add up above 0. The expert weights “interview impression” 5× the others and adds a little randomness to every score. Accuracy = share of hire/pass calls that match the later outcome.")}</div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("前 6 名申请人（高亮 = 判断错了）", "First 6 applicants (highlight = wrong call)")}</label>
          <table class="pm"><tr><th></th>${feat.map((f) => `<th>${f}</th>`).join("")}<th>${T("公式", "Rule")}</th><th>${T("专家", "Expert")}</th><th>${T("事后", "Outcome")}</th></tr>${rows}</table>
          <div class="demo-log">
            <div class="${r.accF >= r.accE ? "ok" : "warn"}">${T("公式", "The rule")} <b>${pct(r.accF)}</b> vs ${T("专家", "the expert")} <b>${pct(r.accE)}</b>${T("：", ": ")}${r.accF >= r.accE ? T("一条笨拙的等权规则打败了“有经验”的直觉——米尔 1954 年的发现，此后 130 多项研究几乎都是这个结果。", "a dumb equal-weights rule beats “experienced” intuition — Meehl's 1954 finding, repeated in over 130 later studies.") : T("这一档参数下专家险胜——把不一致拉高一点看看。", "the expert edges it at these settings — raise inconsistency a little and watch.")}</div>
            <div>${T("专家输在两件事：<b>过度看重生动的特征</b>（面试印象），以及<b>前后不一致</b>——同一份材料，今天和明天打出不同的分。公式没有心情。", "The expert loses on two counts: <b>over-weighting the vivid feature</b> (the interview) and <b>inconsistency</b> — the same file scored differently on different days. The rule has no moods.")}</div>
            <div>${T("把噪音拉到 2.5：所有人都接近扔硬币——这是卡尼曼与克莱因的结论：环境没有规律时，谁的直觉都不值钱。", "Push noise to 2.5 and everyone approaches a coin flip — Kahneman and Klein's point: in an irregular environment nobody's intuition is worth much.")}</div>
          </div>
        </div>
      </div>`;
    stats.meehl.textContent = pct(r.accF) + " vs " + pct(r.accE);
    stats.meehl.className = "v " + (r.accF >= r.accE ? "pos" : "neg");
    root.querySelector("#crb-mn-in").addEventListener("input", (e) => { meehlNoise = +e.target.value; paintMeehl(); });
    root.querySelector("#crb-mi-in").addEventListener("input", (e) => { meehlIncons = +e.target.value; paintMeehl(); });
  }

  // ================= ③ 峰终定律 =================
  const evalExp = (a) => ({ total: a.reduce((s, x) => s + x, 0), peak: Math.max(...a), end: a[a.length - 1], pe: (Math.max(...a) + a[a.length - 1]) / 2, avg: mean(a) });

  function stripHTML(a, cls) {
    return `<div class="strip" style="align-items:flex-end;height:60px">${a.map((v) => `<div class="strip-cell ${cls}" style="width:22px;height:${Math.max(4, v * 5.6)}px" title="${v}"></div>`).join("")}</div>`;
  }
  function inputsHTML(which, a) {
    return `<div style="display:flex;gap:4px;flex-wrap:wrap">${a.map((v, i) => `<input class="pm-in" data-exp="${which}" data-i="${i}" value="${v}" aria-label="step ${i + 1}" style="width:38px" />`).join("")}
      <button class="demo-btn" data-add="${which}" title="${T("加一步", "Add a step")}">＋</button><button class="demo-btn" data-del="${which}" title="${T("删最后一步", "Remove last step")}">－</button></div>`;
  }

  function paintPeak() {
    const A = evalExp(expA), B = evalExp(expB);
    const remPick = A.pe < B.pe ? "A" : A.pe > B.pe ? "B" : "=";
    const expPick = A.total < B.total ? "A" : A.total > B.total ? "B" : "=";
    const disagree = remPick !== expPick && remPick !== "=" && expPick !== "=";
    panel.innerHTML = `
      <div class="demo-block">
        <div class="demo-btns">
          <button class="demo-btn" data-preset="cold">${T("冷水实验（60 秒 14℃ vs 再加 30 秒 15℃）", "Cold hand (60 s at 14°C vs +30 s at 15°C)")}</button>
          <button class="demo-btn" data-preset="colon">${T("结肠镜（结尾平缓 vs 突然结束）", "Colonoscopy (gentle tail vs abrupt end)")}</button>
          <button class="demo-btn" data-preset="same">${T("两段一样", "Identical")}</button>
        </div>
        <div class="demo-meta">${T("每格 = 一段时间里的痛苦强度（0 无痛 … 10 极痛）。直接改数字，＋/－ 增删步数。", "Each cell = pain in one time slice (0 none … 10 extreme). Edit the numbers; ＋/－ adds or removes steps.")}</div>
      </div>
      <div class="cmp">
        <div class="cmp-cell ${remPick === "A" ? "hl" : ""}"><h5>${T("体验 A（短）", "Experience A (short)")}</h5>${stripHTML(expA, "lose")}${inputsHTML("A", expA)}
          <div class="demo-meta">${T("总量", "Total")} <b>${A.total}</b> · ${T("峰值", "Peak")} <b>${A.peak}</b> · ${T("结尾", "End")} <b>${A.end}</b> · ${T("峰终评价", "Peak–end score")} <b>${f1(A.pe)}</b> · ${T("时长", "Length")} ${expA.length}</div></div>
        <div class="cmp-cell ${remPick === "B" ? "hl" : ""}"><h5>${T("体验 B（长）", "Experience B (long)")}</h5>${stripHTML(expB, "lose")}${inputsHTML("B", expB)}
          <div class="demo-meta">${T("总量", "Total")} <b>${B.total}</b> · ${T("峰值", "Peak")} <b>${B.peak}</b> · ${T("结尾", "End")} <b>${B.end}</b> · ${T("峰终评价", "Peak–end score")} <b>${f1(B.pe)}</b> · ${T("时长", "Length")} ${expB.length}</div></div>
      </div>
      <div class="demo-block">
        <div class="demo-log">
          <div>${T("<b>体验的我</b>（按总痛苦 = 面积）更愿意重复：", "<b>The experiencing self</b> (total pain = area) would rather repeat:")} <b>${expPick === "=" ? T("无差别", "indifferent") : expPick}</b>（${A.total} vs ${B.total}）</div>
          <div>${T("<b>记忆的我</b>（按峰值与结尾的平均，忽略时长）更愿意重复：", "<b>The remembering self</b> (average of peak and end, duration ignored) would rather repeat:")} <b>${remPick === "=" ? T("无差别", "indifferent") : remPick}</b>（${f1(A.pe)} vs ${f1(B.pe)}）</div>
          <div class="${disagree ? "bad" : "ok"}">${disagree
            ? T("两个自我<b>分道扬镳</b>：记忆的我选择了总痛苦更多的那段——只因为它的结尾稍好。卡尼曼冷水实验里约 80% 的受试者正是这样选的。", "The two selves <b>part ways</b>: the remembering self picks the episode with more total pain — only because it ends a little better. About 80% of subjects in Kahneman's cold-hand experiment chose this way.")
            : T("两个自我意见一致。试试给 B 加一条稍微不那么痛的尾巴。", "The two selves agree. Try giving B a slightly-less-painful tail.")}</div>
          <div class="warn">${T("产品含义：用户不记得“平均体验”，记得<b>最糟的一刻</b>和<b>最后一刻</b>。退款流程的最后一步、客服对话的收尾、注册的最后一屏——都值得单独设计（阶段 17.5）。", "Product implication: users do not remember the “average”; they remember the <b>worst moment</b> and the <b>last moment</b>. The final step of a refund, the close of a support chat, the last screen of onboarding — each deserves its own design (Stage 17.5).")}</div>
        </div>
      </div>`;
    stats.peak.textContent = remPick === "=" ? T("无差别", "tie") : (T("记忆选 ", "memory picks ") + remPick + (disagree ? T("（总量更痛）", " (more total pain)") : ""));
    stats.peak.className = "v " + (disagree ? "neg" : "pos");
    root.querySelectorAll("#crb-panel input[data-exp]").forEach((inp) => inp.addEventListener("change", () => {
      const arr = inp.dataset.exp === "A" ? expA : expB;
      let v = Math.round(parseFloat(inp.value));
      if (!isFinite(v)) v = arr[+inp.dataset.i];
      arr[+inp.dataset.i] = Math.max(0, Math.min(10, v));
      paintPeak();
    }));
    root.querySelectorAll("#crb-panel [data-add]").forEach((b) => b.addEventListener("click", () => { const arr = b.dataset.add === "A" ? expA : expB; if (arr.length < 10) arr.push(arr[arr.length - 1]); paintPeak(); }));
    root.querySelectorAll("#crb-panel [data-del]").forEach((b) => b.addEventListener("click", () => { const arr = b.dataset.del === "A" ? expA : expB; if (arr.length > 1) arr.pop(); paintPeak(); }));
    root.querySelectorAll("#crb-panel [data-preset]").forEach((b) => b.addEventListener("click", () => {
      const p = b.dataset.preset;
      if (p === "cold") { expA = [8, 8, 8, 8]; expB = [8, 8, 8, 8, 5, 5]; }
      else if (p === "colon") { expA = [4, 7, 9, 6, 8]; expB = [4, 7, 9, 6, 8, 3, 2, 1]; }
      else { expA = [6, 6, 6, 6]; expB = [6, 6, 6, 6]; }
      paintPeak();
    }));
  }

  // ================= ④ 异象板 =================
  const anomalies = [
    { n: T("禀赋效应（咖啡杯）", "Endowment effect (mugs)"), std: T("要价 ≈ 出价，一半的杯子会换手", "WTA ≈ WTP; half the mugs trade"), ppl: T("要价约为出价的 2 倍，只有约 1/4 换手", "WTA ≈ 2 × WTP; only about a quarter trade"), st: "robust", src: T("KKT 1990；Plott–Zeiler 2005：程序敏感", "KKT 1990; Plott–Zeiler 2005: procedure-sensitive"), stage: "8.2" },
    { n: T("损失厌恶", "Loss aversion"), std: T("得与失对称", "Gains and losses symmetric"), ppl: T("损失的痛约 2 倍于等额收益", "Losses hurt about twice as much"), st: "mixed", src: T("大额稳健；小额常消失（Gal–Rucker 2018）", "Robust at larger stakes; often absent at small (Gal–Rucker 2018)"), stage: "8.2" },
    { n: T("框架效应（亚洲疾病）", "Framing (Asian disease)"), std: T("说法不影响选择", "Description invariance"), ppl: T("“救 200 人”72% 选确定；“死 400 人”78% 选赌", "72% take the sure thing when “200 saved,” 78% gamble when “400 die”"), st: "robust", src: T("TK 1981；Many Labs 多次复制", "TK 1981; Many Labs replications"), stage: "8.3" },
    { n: T("心理账户", "Mental accounting"), std: T("钱是可替代的", "Money is fungible"), ppl: T("退税被花掉、年卡让使用“免费”", "Tax refunds get spent; annual passes feel free"), st: "robust", src: T("Thaler 1985/1999；田野数据", "Thaler 1985/1999; field data"), stage: "8.3" },
    { n: T("锚定", "Anchoring"), std: T("无关数字被忽略", "Irrelevant numbers ignored"), ppl: T("转轮 10 vs 65 → 估计 25% vs 45%", "Wheel 10 vs 65 → estimates 25% vs 45%"), st: "mixed", src: T("方向稳健（Many Labs 1）；荒唐锚的量级缩水", "Direction robust (Many Labs 1); absurd-anchor sizes shrank"), stage: "8.1" },
    { n: T("热手谬误", "Hot-hand fallacy"), std: T("（GVT 1985）投篮无热手，人们看见了幻觉", "(GVT 1985) no hot hand; people see an illusion"), ppl: T("2018：原统计量有偏，热手确实存在", "2018: the statistic was biased; a real hot hand exists"), st: "weak", src: T("Miller–Sanjurjo 2018，Econometrica", "Miller–Sanjurjo 2018, Econometrica"), stage: "8.1" },
    { n: T("默认选项（器官捐献、养老金）", "Defaults (organ donation, pensions)"), std: T("默认不影响选择", "Defaults do not matter"), ppl: T("参与率相差数十个百分点", "Participation differs by tens of points"), st: "robust", src: T("行政数据；Madrian–Shea 2001", "Administrative data; Madrian–Shea 2001"), stage: "9.4" },
    { n: T("公平（雪铲涨价）", "Fairness (snow shovels)"), std: T("价格随需求清算", "Prices clear the market"), ppl: T("约 82% 认为涨价不公平", "About 82% call the rise unfair"), st: "robust", src: T("KKT 1986；Uber 暴风雪涨价被骂", "KKT 1986; Uber's storm surge backlash"), stage: "9.1" },
    { n: T("现时偏差 / 明天多存点", "Present bias / Save More Tomorrow"), std: T("指数贴现，承诺无用", "Exponential discounting; commitment useless"), ppl: T("储蓄率约 3.5% → 13.6%", "Savings rate about 3.5% → 13.6%"), st: "robust", src: T("Thaler–Benartzi 2004；田野", "Thaler–Benartzi 2004; field"), stage: "8.5" },
    { n: T("最后通牒博弈", "Ultimatum game"), std: T("接受任何正数", "Accept any positive offer"), ppl: T("低于约 20–30% 的出价常被拒绝", "Offers below about 20–30% often rejected"), st: "robust", src: T("跨文化复制", "Replicated across cultures"), stage: "9.1" },
    { n: T("社会启动", "Social priming"), std: T("—", "—"), ppl: T("想到“老年”走得更慢", "Walk slower after “elderly” words"), st: "weak", src: T("2012 年后多次预注册复制失败；卡尼曼 2017 认错", "Failed pre-registered replications after 2012; Kahneman's 2017 concession"), stage: "9.5" },
    { n: T("自我损耗", "Ego depletion"), std: T("—", "—"), ppl: T("意志力像肌肉会耗尽", "Willpower depletes like a muscle"), st: "weak", src: T("Hagger 等 2016，23 个实验室，效应≈0", "Hagger et al. 2016, 23 labs, effect ≈ 0"), stage: "9.5" },
  ];
  const pill = (st) => st === "robust" ? `<span class="pill ok">${T("稳健", "robust")}</span>` : st === "weak" ? `<span class="pill bad">${T("倒了/存疑", "weak")}</span>` : `<span class="pill" style="background:var(--orange-soft);color:var(--orange-ink)">${T("缩水", "mixed")}</span>`;

  function paintAnom() {
    const list = anomalies.filter((a) => anomFilter === "all" || a.st === anomFilter);
    const counts = { robust: 0, mixed: 0, weak: 0 }; anomalies.forEach((a) => counts[a.st]++);
    panel.innerHTML = `
      <div class="demo-block">
        <div class="demo-btns">
          ${[["all", T("全部", "All") + " (12)"], ["robust", T("稳健", "Robust") + " (" + counts.robust + ")"], ["mixed", T("缩水", "Mixed") + " (" + counts.mixed + ")"], ["weak", T("倒了/存疑", "Weak") + " (" + counts.weak + ")"]].map(([k, l]) => `<button class="demo-btn ${anomFilter === k ? "active" : ""}" data-filter="${k}">${l}</button>`).join("")}
        </div>
        <table class="pm" style="font-size:13px"><tr><th>${T("异象", "Anomaly")}</th><th>${T("标准理论预测", "Standard theory predicts")}</th><th>${T("真人怎么做", "What people do")}</th><th>${T("复制状态", "Replication")}</th><th>${T("来源", "Source")}</th><th>${T("阶段", "Stage")}</th></tr>
          ${list.map((a) => `<tr><th style="text-align:left">${a.n}</th><td style="white-space:normal;max-width:180px">${a.std}</td><td style="white-space:normal;max-width:200px">${a.ppl}</td><td>${pill(a.st)}</td><td style="white-space:normal;max-width:200px;font-size:12px;color:var(--muted)">${a.src}</td><td>${a.stage}</td></tr>`).join("")}
        </table>
        <div class="demo-meta">${T("读法：塞勒的黑板清单就是这张表的前身。“稳健”= 多次大样本或田野数据复制；“缩水”= 方向成立、量级小于书中；“倒了/存疑”= 预注册复制接近零，或原结论被统计上推翻（热手）。带着这张表读两本书，就是阶段 9.5 说的“证据的边界”。", "How to read: Thaler's blackboard list is the ancestor of this table. “Robust” = replicated at scale or in field data; “mixed” = direction holds, magnitude smaller than the books say; “weak” = pre-registered replications near zero, or the original claim statistically overturned (hot hand). Reading both books with this table in hand is the “boundary of the evidence” of Stage 9.5.")}</div>
      </div>`;
    root.querySelectorAll("#crb-panel [data-filter]").forEach((b) => b.addEventListener("click", () => { anomFilter = b.dataset.filter; paintAnom(); }));
  }

  // ---------- 初始化：先算一遍三个统计（使 stat 行有值），再画当前页 ----------
  function computeAllStats() {
    const r = simRTM(); stats.slope.textContent = f2(r.slope);
    const m = simMeehl(); stats.meehl.textContent = pct(m.accF) + " vs " + pct(m.accE); stats.meehl.className = "v " + (m.accF >= m.accE ? "pos" : "neg");
    const A = evalExp(expA), B = evalExp(expB);
    const remPick = A.pe < B.pe ? "A" : A.pe > B.pe ? "B" : "=", expPick = A.total < B.total ? "A" : A.total > B.total ? "B" : "=";
    const disagree = remPick !== expPick && remPick !== "=" && expPick !== "=";
    stats.peak.textContent = remPick === "=" ? T("无差别", "tie") : (T("记忆选 ", "memory picks ") + remPick + (disagree ? T("（总量更痛）", " (more total pain)") : ""));
    stats.peak.className = "v " + (disagree ? "neg" : "pos");
  }

  function paint() {
    if (tab === "rtm") paintRTM();
    else if (tab === "meehl") paintMeehl();
    else if (tab === "peak") paintPeak();
    else paintAnom();
  }

  root.querySelectorAll("#crb-tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.tab;
    root.querySelectorAll("#crb-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    paint();
  }));

  computeAllStats();
  paint();
}
