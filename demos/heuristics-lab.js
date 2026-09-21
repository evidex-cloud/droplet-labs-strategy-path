// 交互演示：启发式实验室——四个自测（基础比率 / 锚定 / 琳达 / 认知反射）各自算出规范答案并与你的输入对比，
// 外加一个“满意即可 vs 37% 法则 vs 全部看完”的 1000 次搜索模拟。所有数字都是现算的。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "hl-";

  // ---------- 状态 ----------
  let prev = 1, sens = 90, fpr = 10, guess = null;
  const NILE = 6650; // 尼罗河长度，约 6,650 km
  const anchors = [1500, 3000, 10000, 12000];
  const anchor = anchors[Math.floor(Math.random() * anchors.length)];
  let nileEst = null;
  let lindaPick = null;
  let crtScore = null;
  let thr = 80, cost = 1;
  let simRes = null;

  const fmtP = (x) => (x * 100).toFixed(1) + "%";
  const fmtI = (x) => Math.round(x).toLocaleString(en ? "en-US" : "zh-CN");

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧪 启发式实验室：先答题，再看规范答案离你有多远", "🧪 Heuristics Lab: answer first, then see how far the normative answer is from yours")}</div>

      <div class="demo-block">
        <label class="demo-label">${T("① 基础比率测试：一个人测出阳性，他真的有病的概率是多少？", "① Base-rate test: someone tests positive — what is the chance they are actually sick?")}</label>
        <div class="demo-grid-3">
          <div>
            <label class="demo-label">${T("患病率", "Prevalence")} <b id="${P}prev-v">${prev}%</b></label>
            <input class="demo-slider" type="range" min="0.1" max="50" step="0.1" value="${prev}" id="${P}prev" />
          </div>
          <div>
            <label class="demo-label">${T("灵敏度（有病者测出阳性）", "Sensitivity (sick → positive)")} <b id="${P}sens-v">${sens}%</b></label>
            <input class="demo-slider" type="range" min="50" max="100" step="1" value="${sens}" id="${P}sens" />
          </div>
          <div>
            <label class="demo-label">${T("误报率（没病者测出阳性）", "False-positive rate (healthy → positive)")} <b id="${P}fpr-v">${fpr}%</b></label>
            <input class="demo-slider" type="range" min="0" max="50" step="1" value="${fpr}" id="${P}fpr" />
          </div>
        </div>
        <div class="demo-row">
          <label class="demo-label">${T("你的猜测（%）", "Your guess (%)")}</label>
          <input class="pm-in" type="number" min="0" max="100" step="1" id="${P}guess" placeholder="?" />
          <button class="demo-btn" id="${P}guess-btn">${T("对答案", "Check")}</button>
        </div>
        <div class="demo-log" id="${P}bayes-log"></div>
        <div id="${P}bayes-chart"></div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("② 锚定测试", "② Anchoring test")}</label>
        <div class="scn">
          <div class="scn-q">${T("尼罗河比 " + fmtI(anchor) + " 公里更长还是更短？", "Is the Nile longer or shorter than " + fmtI(anchor) + " km?")}</div>
          <div class="demo-seg" id="${P}nile-seg"><button data-v="longer">${T("更长", "Longer")}</button><button data-v="shorter">${T("更短", "Shorter")}</button></div>
          <div class="demo-row" style="margin-top:10px">
            <label class="demo-label">${T("那你估计它有多长（公里）？", "Now, how long is it (km)?")}</label>
            <input class="pm-in" type="number" min="1" step="10" id="${P}nile" placeholder="?" />
            <button class="demo-btn" id="${P}nile-btn">${T("提交", "Submit")}</button>
          </div>
          <div class="scn-meta" id="${P}nile-out"></div>
          <div id="${P}nile-bars"></div>
        </div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("③ 琳达问题（合取谬误）", "③ The Linda problem (conjunction fallacy)")}</label>
        <div class="scn">
          <div class="scn-q">${T("琳达 31 岁，单身，直率，很聪明，主修哲学。学生时代她深切关注歧视与社会正义问题，参加过反核示威。下面哪个更可能？", "Linda is 31, single, outspoken and very bright. She majored in philosophy. As a student she was deeply concerned with discrimination and social justice, and took part in anti-nuclear demonstrations. Which is more probable?")}</div>
          <div class="demo-btns">
            <button class="demo-btn" data-linda="A">${T("A. 琳达是银行柜员", "A. Linda is a bank teller")}</button>
            <button class="demo-btn" data-linda="B">${T("B. 琳达是银行柜员，且积极参与女权运动", "B. Linda is a bank teller and active in the feminist movement")}</button>
          </div>
          <div id="${P}linda-out"></div>
        </div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("④ 认知反射测验（Frederick 2005）", "④ Cognitive Reflection Test (Frederick 2005)")}</label>
        <div class="scn" id="${P}crt">
          <div class="scn-q">${T("1. 球棒和球一共 1.10 美元，球棒比球贵 1 美元。球多少美分？", "1. A bat and a ball cost $1.10. The bat costs $1.00 more than the ball. How many cents does the ball cost?")}</div>
          <input class="pm-in" type="number" id="${P}crt1" placeholder="?" />
          <div class="scn-q" style="margin-top:10px">${T("2. 5 台机器 5 分钟做 5 个零件，100 台机器做 100 个零件要几分钟？", "2. If 5 machines take 5 minutes to make 5 widgets, how many minutes do 100 machines take to make 100 widgets?")}</div>
          <input class="pm-in" type="number" id="${P}crt2" placeholder="?" />
          <div class="scn-q" style="margin-top:10px">${T("3. 湖里的睡莲每天翻倍，48 天盖满全湖。盖一半要几天？", "3. Lily pads on a lake double every day and cover it in 48 days. How many days to cover half?")}</div>
          <input class="pm-in" type="number" id="${P}crt3" placeholder="?" />
          <div class="demo-btns" style="margin-top:10px"><button class="demo-btn" id="${P}crt-btn">${T("评分", "Score me")}</button></div>
          <div class="demo-log" id="${P}crt-out"></div>
        </div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("⑤ 满意即可 vs 最优化：20 间公寓，质量 0–100 均匀随机，模拟 1,000 次", "⑤ Satisficing vs optimizing: 20 apartments, quality uniform 0–100, 1,000 simulated searches")}</label>
        <div class="demo-grid">
          <div>
            <label class="demo-label">${T("满意者的愿望水平（第一间 ≥ 此分就签）", "Satisficer's aspiration (sign the first apartment ≥ this)")} <b id="${P}thr-v">${thr}</b></label>
            <input class="demo-slider" type="range" min="50" max="99" step="1" value="${thr}" id="${P}thr" />
          </div>
          <div>
            <label class="demo-label">${T("每看一间的成本（质量分）", "Cost per viewing (quality points)")} <b id="${P}cost-v">${cost}</b></label>
            <input class="demo-slider" type="range" min="0" max="4" step="0.25" value="${cost}" id="${P}cost" />
          </div>
        </div>
        <div class="demo-btns"><button class="demo-btn active" id="${P}sim-btn">${T("跑 1,000 次", "Run 1,000 searches")}</button></div>
        <div id="${P}sim-out"></div>
      </div>

      <div class="stat-row">
        <div class="stat"><div class="k">${T("你的贝叶斯误差", "Your Bayes error")}</div><div class="v" id="${P}s-bayes">–</div></div>
        <div class="stat"><div class="k">${T("锚定：你的估计 / 真值", "Anchoring: your estimate / truth")}</div><div class="v" id="${P}s-anchor">–</div></div>
        <div class="stat"><div class="k">${T("CRT 得分", "CRT score")}</div><div class="v" id="${P}s-crt">–</div></div>
        <div class="stat"><div class="k">${T("满意者净收益 − 最优者净收益", "Satisficer net − optimizer net")}</div><div class="v" id="${P}s-sat">–</div></div>
      </div>

      <p class="demo-tip">${T(
        "看第 ① 题：先用百分比猜一次，再读日志里“1,000 个人里……”那一行——<strong>一旦写成自然频率，题目就变成了数数</strong>，大多数人立刻算对。所谓“偏差”一半是呈现方式造成的，这正是吉仁泽的论点。然后拖患病率滑块看曲线：基础比率越低，阳性的含金量越低。第 ⑤ 题里把成本拉到 0，最优者赢；拉到 1 以上，满意者反超——思考有成本时，“不最优化”才是最优的。",
        "Look at test ①: guess once in percentages, then read the log line that starts “Out of 1,000 people…” — <strong>once the numbers are written as natural frequencies the problem turns into counting</strong>, and most people get it right at once. Half of the “bias” is a presentation problem, which is exactly Gigerenzer's point. Then drag the prevalence slider and watch the curve: the lower the base rate, the less a positive result is worth. In test ⑤, set the cost to 0 and the optimizer wins; push it above 1 and the satisficer overtakes — when thinking costs something, not optimizing is optimal."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + P + id);

  // ---------- ① 贝叶斯 ----------
  function posterior(p, se, fp) {
    const tp = p * se, fpos = (1 - p) * fp;
    return tp + fpos > 0 ? tp / (tp + fpos) : 0;
  }
  function paintBayes() {
    $("prev-v").textContent = prev + "%"; $("sens-v").textContent = sens + "%"; $("fpr-v").textContent = fpr + "%";
    const p = prev / 100, se = sens / 100, fp = fpr / 100;
    const post = posterior(p, se, fp);
    const N = 1000, sick = N * p, healthy = N - sick;
    const tp = sick * se, fpos = healthy * fp;
    const f1 = (x) => (Number.isInteger(x) ? String(x) : x.toFixed(1));
    const lines = [];
    lines.push(`<div>${T("自然频率：", "Natural frequencies: ")}<b>${T("1,000 个人里", "Out of 1,000 people")}</b>${T("：", ": ")}${f1(sick)} ${T("人有病，其中", "are sick, of whom")} ${f1(tp)} ${T("人测出阳性；", "test positive;")} ${f1(healthy)} ${T("人没病，其中", "are healthy, of whom")} ${f1(fpos)} ${T("人也测出阳性。", "also test positive.")}</div>`);
    lines.push(`<div class="ok">${T("阳性者共", "Positives:")} ${f1(tp)} + ${f1(fpos)} = ${f1(tp + fpos)}${T("，其中真有病", ", of whom truly sick")} ${f1(tp)} → <b>${f1(tp)} / ${f1(tp + fpos)} ≈ ${fmtP(post)}</b></div>`);
    if (guess != null) {
      const err = guess / 100 - post;
      const cls = Math.abs(err) < 0.05 ? "ok" : Math.abs(err) < 0.2 ? "warn" : "bad";
      lines.push(`<div class="${cls}">${T("你猜", "You guessed")} ${guess}%${T("，规范答案", ", the normative answer is")} ${fmtP(post)}${T("，差", ", a gap of")} ${err > 0 ? "+" : ""}${(err * 100).toFixed(1)} ${T("个百分点。", "points.")} ${Math.abs(err) >= 0.2 ? T("典型的基础比率忽略：“阳性”看起来像“有病”，于是灵敏度顶替了后验概率。", "Textbook base-rate neglect: a positive result looks like illness, so sensitivity gets substituted for the posterior.") : Math.abs(err) >= 0.05 ? T("方向对了，但调整不足。", "Right direction, insufficient adjustment.") : T("很准——你数了 1,000 个人？", "Spot on — did you count the 1,000 people?")}</div>`);
      const sv = $("s-bayes"); sv.textContent = (err > 0 ? "+" : "") + (err * 100).toFixed(1) + " pp"; sv.className = "v " + (Math.abs(err) < 0.05 ? "pos" : Math.abs(err) < 0.2 ? "acc" : "neg");
    }
    $("bayes-log").innerHTML = lines.join("");
    const res = lineChart({ fns: [{ f: (x) => posterior(x / 100, se, fp) * 100, cls: "line" }, { f: () => sens, cls: "line2" }], lo: 0, hi: 50, xlabel: T("患病率 (%)", "prevalence (%)"), markerX: prev, markerLabel: T("当前", "now"), forceZero: true, uid: P + "ch" });
    $("bayes-chart").innerHTML = chartBlock(res, [["var(--orange)", T("阳性后真正有病的概率 (%)", "P(sick | positive) (%)")], ["var(--blue)", T("直觉答案：灵敏度 (%)", "Intuitive answer: sensitivity (%)")]]);
  }
  $("prev").addEventListener("input", (e) => { prev = +e.target.value; paintBayes(); });
  $("sens").addEventListener("input", (e) => { sens = +e.target.value; paintBayes(); });
  $("fpr").addEventListener("input", (e) => { fpr = +e.target.value; paintBayes(); });
  $("guess-btn").addEventListener("click", () => { const v = parseFloat($("guess").value); if (isFinite(v)) { guess = Math.max(0, Math.min(100, v)); paintBayes(); } });

  // ---------- ② 锚定 ----------
  $("nile-seg").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    $("nile-seg").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
  }));
  function paintNile() {
    if (nileEst == null) return;
    const high = anchor > NILE;
    // 示意数值：文献里高锚组的平均估计通常高于低锚组；这里只是示意，不是某项具体实验的数据
    const lowMean = 4500, highMean = 9000;
    const ratio = nileEst / NILE;
    $("nile-out").innerHTML = T(
      `真实长度约 ${fmtI(NILE)} 公里。你看到的锚是 <b>${fmtI(anchor)}</b>（${high ? "高锚" : "低锚"}），你估计 <b>${fmtI(nileEst)}</b>，是真值的 ${ratio.toFixed(2)} 倍。` + (high && nileEst > NILE ? "高锚把你往上拽了——这正是锚定与调整不足。" : !high && nileEst < NILE ? "低锚把你往下拽了——这正是锚定与调整不足。" : "你顶住了锚（或者本来就知道答案）。") + " 特沃斯基–卡尼曼 1974 年的转盘实验里，看到 10 的一组对“非洲国家在联合国的比例”中位数答 25%，看到 65 的一组答 45%。",
      `The true length is roughly ${fmtI(NILE)} km. Your anchor was <b>${fmtI(anchor)}</b> (${high ? "high" : "low"}); you estimated <b>${fmtI(nileEst)}</b>, ${ratio.toFixed(2)}× the truth. ` + (high && nileEst > NILE ? "The high anchor pulled you up — anchoring and insufficient adjustment." : !high && nileEst < NILE ? "The low anchor pulled you down — anchoring and insufficient adjustment." : "You resisted the anchor (or already knew the answer).") + " In Tversky and Kahneman's 1974 wheel experiment, the group shown 10 gave a median of 25% for the share of African nations in the UN; the group shown 65 said 45%."
    );
    const mx = Math.max(highMean, nileEst, NILE) * 1.1;
    const bar = (lab, v, color) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${(v / mx * 100).toFixed(1)}%;background:${color}"></div></div><span class="val">${fmtI(v)}</span></div>`;
    $("nile-bars").innerHTML =
      bar(T("低锚组均值（示意）", "Low-anchor mean (illustr.)"), lowMean, "var(--blue)") +
      bar(T("高锚组均值（示意）", "High-anchor mean (illustr.)"), highMean, "var(--red)") +
      bar(T("真实长度", "True length"), NILE, "var(--green)") +
      bar(T("你", "You"), nileEst, "var(--orange)") +
      `<div class="demo-meta">${T("“示意”两行不是某项实验的实测数据，只用来表示文献中高锚组高于低锚组的典型方向；你的位置是真实输入。", "The two “illustrative” bars are not data from a specific experiment; they only show the typical direction reported in the literature (high-anchor group above low-anchor group). Your bar is your real input.")}</div>`;
    const sv = $("s-anchor"); sv.textContent = ratio.toFixed(2) + "×"; sv.className = "v " + (Math.abs(ratio - 1) < 0.15 ? "pos" : Math.abs(ratio - 1) < 0.4 ? "acc" : "neg");
  }
  $("nile-btn").addEventListener("click", () => { const v = parseFloat($("nile").value); if (isFinite(v) && v > 0) { nileEst = v; paintNile(); } });

  // ---------- ③ 琳达 ----------
  const venn = `<svg viewBox="0 0 320 130" xmlns="http://www.w3.org/2000/svg" style="max-width:340px;display:block;margin:10px 0" font-family="Inter, system-ui, sans-serif"><rect x="4" y="4" width="312" height="122" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="14" y="22" font-size="11" fill="var(--muted)">${T("所有可能的琳达", "All possible Lindas")}</text><ellipse cx="150" cy="72" rx="105" ry="42" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.5"/><text x="70" y="60" font-size="11.5" font-weight="700" fill="var(--ink)">${T("A：银行柜员", "A: bank teller")}</text><ellipse cx="195" cy="80" rx="46" ry="24" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="195" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--orange-ink)">${T("B：柜员且", "B: teller &")}</text><text x="195" y="91" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--orange-ink)">${T("女权主义者", "feminist")}</text></svg>`;
  root.querySelectorAll("[data-linda]").forEach((b) => b.addEventListener("click", () => {
    lindaPick = b.dataset.linda;
    root.querySelectorAll("[data-linda]").forEach((x) => x.classList.toggle("active", x === b));
    const ok = lindaPick === "A";
    $("linda-out").innerHTML = `<div class="demo-log"><div class="${ok ? "ok" : "bad"}">${ok
      ? T("正确。B 是 A 的子集：每一个“柜员且女权主义者”的琳达都是“柜员”琳达，所以 P(A 且 B) ≤ P(A)，无论描述多像。", "Correct. B is a subset of A: every “teller and feminist” Linda is also a “teller” Linda, so P(A and B) ≤ P(A) no matter how well the description fits.")
      : T("这是合取谬误——原始研究中约 85% 的人和你一样选 B。但 B 是 A 的子集：每一个“柜员且女权主义者”的琳达都是“柜员”琳达，所以 P(A 且 B) ≤ P(A)。描述“像”女权主义者，代表性压过了概率法则。", "That is the conjunction fallacy — about 85% of subjects in the original study chose B too. But B is a subset of A: every “teller and feminist” Linda is also a “teller” Linda, so P(A and B) ≤ P(A). The description resembles a feminist, and representativeness overrode the probability rule.")}</div></div>${venn}<div class="demo-meta">${T("数字例子：假设 1,000 个符合描述的女性里有 50 个是银行柜员；哪怕其中 45 个都是女权主义者，B 也只有 45 人，A 有 50 人。", "With numbers: suppose 50 of 1,000 women fitting the description are bank tellers; even if 45 of those are feminists, B has 45 people and A has 50.")}</div>`;
  }));

  // ---------- ④ CRT ----------
  $("crt-btn").addEventListener("click", () => {
    const qs = [
      { id: "crt1", ans: 5, intu: 10, unit: T("美分", "cents") },
      { id: "crt2", ans: 5, intu: 100, unit: T("分钟", "minutes") },
      { id: "crt3", ans: 47, intu: 24, unit: T("天", "days") },
    ];
    let score = 0, intuitive = 0;
    const lines = qs.map((q, i) => {
      const v = parseFloat($(q.id).value);
      const right = isFinite(v) && Math.abs(v - q.ans) < 1e-9;
      const intu = isFinite(v) && Math.abs(v - q.intu) < 1e-9;
      if (right) score++; if (intu) intuitive++;
      return `<div class="${right ? "ok" : intu ? "bad" : "warn"}">${T("第", "Q")} ${i + 1}${T("题：", ": ")}${T("直觉答案", "intuitive answer")} ${q.intu} ${q.unit}${T("，正确答案", ", correct answer")} <b>${q.ans} ${q.unit}</b>${T("，你答", ", you said")} ${isFinite(v) ? v : "–"}${right ? T(" ✓", " ✓") : intu ? T(" —— 系统 1 的答案直接过关了", " — System 1's answer went through unchecked") : ""}</div>`;
    });
    crtScore = score;
    lines.push(`<div><b>${T("得分", "Score")} ${score}/3</b>${T("，其中", ", of which")} ${intuitive} ${T("题是直觉答案。Frederick 2005 年的样本平均约 1.2 分；MIT 学生约 2.2 分。这三道题不考算术，考的是你会不会拦下那个自己跳出来的答案。", "were the intuitive answers. Frederick's 2005 sample averaged about 1.2; MIT students about 2.2. The questions test not arithmetic but whether you intercept the answer that volunteers itself.")}</div>`);
    $("crt-out").innerHTML = lines.join("");
    const sv = $("s-crt"); sv.textContent = score + "/3"; sv.className = "v " + (score === 3 ? "pos" : score >= 1 ? "acc" : "neg");
  });

  // ---------- ⑤ 满意即可 vs 37% 法则 vs 全部看完 ----------
  function simulate() {
    const R = 1000, N = 20, skip = Math.round(N / Math.E); // 20/e ≈ 7.36 → 7
    const acc = { sat: { q: 0, n: 0, best: 0 }, sec: { q: 0, n: 0, best: 0 }, opt: { q: 0, n: 0, best: 0 } };
    for (let r = 0; r < R; r++) {
      const a = Array.from({ length: N }, () => Math.random() * 100);
      const bestQ = Math.max(...a);
      // 满意者
      let i = 0; while (i < N - 1 && a[i] < thr) i++;
      acc.sat.q += a[i]; acc.sat.n += i + 1; if (a[i] === bestQ) acc.sat.best++;
      // 37% 法则
      let m = -1; for (let k = 0; k < skip; k++) m = Math.max(m, a[k]);
      let j = skip; while (j < N - 1 && a[j] <= m) j++;
      acc.sec.q += a[j]; acc.sec.n += j + 1; if (a[j] === bestQ) acc.sec.best++;
      // 最优者
      acc.opt.q += bestQ; acc.opt.n += N; acc.opt.best++;
    }
    const f = (o) => ({ q: o.q / R, n: o.n / R, best: o.best / R, net: o.q / R - cost * (o.n / R) });
    return { sat: f(acc.sat), sec: f(acc.sec), opt: f(acc.opt), skip };
  }
  function paintSim() {
    $("thr-v").textContent = thr; $("cost-v").textContent = cost;
    if (!simRes) return;
    const s = simRes;
    const nets = [s.sat.net, s.sec.net, s.opt.net];
    const win = nets.indexOf(Math.max(...nets));
    const cell = (i, title, o, extra) => `<div class="cmp-cell ${win === i ? "hl" : ""}"><h5>${title}</h5>
      <div class="bar2"><span class="lab">${T("平均质量", "avg quality")}</span><div class="track"><div class="fill" style="width:${o.q.toFixed(1)}%;background:var(--orange)"></div></div><span class="val">${o.q.toFixed(1)}</span></div>
      <div class="bar2"><span class="lab">${T("平均看几间", "avg viewed")}</span><div class="track"><div class="fill" style="width:${(o.n / 20 * 100).toFixed(1)}%;background:var(--blue)"></div></div><span class="val">${o.n.toFixed(1)}</span></div>
      <div class="bar2"><span class="lab">${T("选中最优", "picked best")}</span><div class="track"><div class="fill" style="width:${(o.best * 100).toFixed(1)}%;background:var(--green)"></div></div><span class="val">${fmtP(o.best)}</span></div>
      <div><b>${T("净收益", "Net")} = ${o.q.toFixed(1)} − ${cost} × ${o.n.toFixed(1)} = ${o.net.toFixed(1)}</b></div><div class="demo-meta">${extra}</div></div>`;
    const pExp = 1 - thr / 100;
    $("sim-out").innerHTML = `<div class="cmp-3">
      ${cell(0, T("满意者（愿望水平 " + thr + "）", "Satisficer (aspiration " + thr + ")"), s.sat, T("理论：平均看 1/" + pExp.toFixed(2) + " ≈ " + (1 / pExp).toFixed(1) + " 间，期望质量 ≈ " + ((100 + thr) / 2).toFixed(1) + "；20 间都不达标的概率 " + fmtP(Math.pow(thr / 100, 20)) + "。", "Theory: views 1/" + pExp.toFixed(2) + " ≈ " + (1 / pExp).toFixed(1) + " on average, expected quality ≈ " + ((100 + thr) / 2).toFixed(1) + "; P(none clears the bar) = " + fmtP(Math.pow(thr / 100, 20)) + "."))}
      ${cell(1, T("37% 法则（跳过前 " + s.skip + " 间）", "37% rule (skip first " + s.skip + ")"), s.sec, T("秘书问题的最优停止规则：目标是“选到全场最好”，理论成功率约 37%——它优化的是另一个目标函数。", "The secretary problem's optimal stopping rule: it maximizes P(picking the very best), about 37% in theory — a different objective function."))}
      ${cell(2, T("最优者（看完 20 间）", "Optimizer (views all 20)"), s.opt, T("理论：期望最大值 100 × 20/21 ≈ 95.2，但一定付 20 次成本。", "Theory: expected maximum 100 × 20/21 ≈ 95.2, but always pays 20 viewings."))}
    </div>`;
    const d = s.sat.net - s.opt.net;
    const sv = $("s-sat"); sv.textContent = (d > 0 ? "+" : "") + d.toFixed(1); sv.className = "v " + (d > 0 ? "pos" : "neg");
  }
  $("thr").addEventListener("input", (e) => { thr = +e.target.value; simRes = simulate(); paintSim(); });
  $("cost").addEventListener("input", (e) => { cost = +e.target.value; if (simRes) { const re = (o) => ({ ...o, net: o.q - cost * o.n }); simRes = { ...simRes, sat: re(simRes.sat), sec: re(simRes.sec), opt: re(simRes.opt) }; } paintSim(); });
  $("sim-btn").addEventListener("click", () => { simRes = simulate(); paintSim(); });

  paintBayes();
  simRes = simulate();
  paintSim();
}
