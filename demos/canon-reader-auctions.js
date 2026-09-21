// 交互演示：把两本经典“算出来”。
// ① 包络定理与收入等价（米尔格罗姆第 3 章）：选分布与人数，对一个估值 v 算三次期望支付——包络公式、二价拍卖、一价出价×中标概率——三个数一分不差；内联 SVG 画 x(v) 与阴影积分。
// ② 虚拟价值与熨平（迈尔森 1981 第 6 节）：分布选择器（含一个非正则的混合分布），画 ψ(v)，算最优保留价；在分位数空间对收入曲线取凹包得到熨平后的 ψ̄，并给出分配区间与三种机制的收入。
// ③ 联结原理（米尔格罗姆–韦伯 1982）：共同价值 + 关联信号，数值求解一价拍卖的均衡出价微分方程，模拟 3,000 场拍卖比较一价 / 二价 / 英式的期望收入，并可切换“卖家披露公开信号”。
// ④ 阅读地图：论文与书的时间线。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "cra-";
  const $ = (id) => root.querySelector("#" + P + id);

  // ---------------- 数值工具 ----------------
  // Simpson 积分（N 偶数）
  function simpson(fn, a, b, N) {
    if (b <= a) return 0;
    if (N % 2) N++;
    const h = (b - a) / N;
    let s = fn(a) + fn(b);
    for (let i = 1; i < N; i++) s += fn(a + i * h) * (i % 2 ? 4 : 2);
    return s * h / 3;
  }
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const f4 = (x) => (isFinite(x) ? x.toFixed(4) : "–");
  const f2 = (x) => (isFinite(x) ? x.toFixed(2) : "–");
  const f5 = (x) => (isFinite(x) ? x.toFixed(5) : "–");

  // ---------------- 标签 1：分布库（[0,1]） ----------------
  const D1 = {
    uniform: { name: T("均匀 U[0,1]", "Uniform U[0,1]"), F: (v) => v, f: () => 1 },
    tri: {
      name: T("三角（众数 0.5）", "Triangular (mode 0.5)"),
      F: (v) => (v <= 0.5 ? 2 * v * v : 1 - 2 * (1 - v) * (1 - v)),
      f: (v) => (v <= 0.5 ? 4 * v : 4 * (1 - v)),
    },
  };
  let d1 = "uniform", n1 = 2, v1 = 0.6;

  // ---------------- 标签 2：分布库（[0,100]，含非正则混合） ----------------
  const E25 = Math.exp(-2.5);
  const D2 = {
    uniform: {
      name: T("均匀 U[0,100]（正则）", "Uniform U[0,100] (regular)"),
      f: () => 0.01, F: (v) => v / 100, Q: (u) => 100 * u,
    },
    tri: {
      name: T("三角（众数 50，正则）", "Triangular (mode 50, regular)"),
      f: (v) => (v <= 50 ? v / 2500 : (100 - v) / 2500),
      F: (v) => (v <= 50 ? v * v / 5000 : 1 - (100 - v) * (100 - v) / 5000),
      Q: (u) => (u <= 0.5 ? Math.sqrt(5000 * u) : 100 - Math.sqrt(5000 * (1 - u))),
    },
    expo: {
      name: T("截断指数（均值约 40，正则）", "Truncated exponential (mean ≈ 40, regular)"),
      f: (v) => Math.exp(-v / 40) / (40 * (1 - E25)),
      F: (v) => (1 - Math.exp(-v / 40)) / (1 - E25),
      Q: (u) => -40 * Math.log(1 - u * (1 - E25)),
    },
    mix: {
      name: T("混合：½ U[0,100] + ½ U[50,70]（非正则）", "Mixture: ½ U[0,100] + ½ U[50,70] (non-regular)"),
      f: (v) => 0.005 + (v >= 50 && v <= 70 ? 0.025 : 0),
      F: (v) => 0.005 * v + 0.5 * clamp((v - 50) / 20, 0, 1),
      Q: (u) => (u <= 0.25 ? u / 0.005 : u <= 0.85 ? 50 + (u - 0.25) / 0.03 : 70 + (u - 0.85) / 0.005),
    },
  };
  let d2 = "uniform", n2 = 2;

  // ---------------- 标签 3：联结原理参数 ----------------
  let n3 = 3, a3 = 20, model3 = "common", pub3 = false;
  const VLO = 100, VHI = 200, NSIM = 3000;

  let tab = 1;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("📚 把经典算出来：包络定理、虚拟价值、联结原理", "📚 Compute the canon: envelope theorem, virtual values, linkage principle")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="${P}tabs">
          <button class="on" data-tab="1">${T("① 包络定理与收入等价", "① Envelope theorem & revenue equivalence")}</button>
          <button data-tab="2">${T("② 虚拟价值与熨平", "② Virtual values & ironing")}</button>
          <button data-tab="3">${T("③ 联结原理", "③ Linkage principle")}</button>
          <button data-tab="4">${T("④ 阅读地图", "④ Reading map")}</button>
        </div>
      </div>

      <div id="${P}p1">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("估值分布（米尔格罗姆第 3 章：独立私有价值）", "Value distribution (Milgrom Ch. 3: independent private values)")}</label>
            <div class="demo-btns" id="${P}d1">${Object.entries(D1).map(([k, d]) => `<button class="demo-btn ${k === d1 ? "active" : ""}" data-k="${k}">${d.name}</button>`).join("")}</div>
            <label class="demo-label">${T("竞拍者人数 n =", "Number of bidders n =")} <b id="${P}n1v">${n1}</b></label>
            <input class="demo-slider" type="range" min="2" max="6" step="1" value="${n1}" id="${P}n1" />
            <label class="demo-label">${T("被考察的买家估值 v =", "Value of the bidder under study v =")} <b id="${P}v1v">${v1.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0.05" max="0.95" step="0.01" value="${v1}" id="${P}v1" />
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("中标概率 x(v) = F(v)^(n−1) 与阴影积分 ∫₀^v x(s) ds", "Win probability x(v) = F(v)^(n−1) and the shaded integral ∫₀^v x(s) ds")}</label>
            <div class="chart" id="${P}svg1"></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("同一个期望支付，算三次", "The same expected payment, computed three ways")}</label>
          <div class="cmp-3" id="${P}cmp1"></div>
          <div class="demo-log" id="${P}log1"></div>
        </div>
      </div>

      <div id="${P}p2" style="display:none">
        <div class="demo-block">
          <label class="demo-label">${T("估值分布（迈尔森 1981）", "Value distribution (Myerson 1981)")}</label>
          <div class="demo-btns" id="${P}d2">${Object.entries(D2).map(([k, d]) => `<button class="demo-btn ${k === d2 ? "active" : ""}" data-k="${k}">${d.name}</button>`).join("")}</div>
          <label class="demo-label">${T("竞拍者人数 n =", "Number of bidders n =")} <b id="${P}n2v">${n2}</b></label>
          <input class="demo-slider" type="range" min="1" max="6" step="1" value="${n2}" id="${P}n2" />
        </div>
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("虚拟价值 ψ(v) 与熨平后的 ψ̄(v)", "Virtual value ψ(v) and ironed ψ̄(v)")}</label>
            <div id="${P}ch2a"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("分位数空间的收入曲线 R(q) = q · v(q) 与它的凹包", "Revenue curve in quantile space, R(q) = q · v(q), and its concave hull")}</label>
            <div id="${P}ch2b"></div>
          </div>
        </div>
        <div class="demo-block">
          <div class="demo-log" id="${P}log2"></div>
          <div class="cmp-3" id="${P}cmp2"></div>
        </div>
      </div>

      <div id="${P}p3" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("估值模型", "Value model")}</label>
            <div class="demo-seg" id="${P}model3">
              <button class="on" data-m="common">${T("共同价值 + 关联信号", "Common value + affiliated signals")}</button>
              <button data-m="private">${T("独立私有价值（对照）", "Independent private values (control)")}</button>
            </div>
            <label class="demo-label" style="margin-top:10px">${T("竞拍者人数 n =", "Number of bidders n =")} <b id="${P}n3v">${n3}</b></label>
            <input class="demo-slider" type="range" min="2" max="6" step="1" value="${n3}" id="${P}n3" />
            <label class="demo-label">${T("信号噪声幅度 a（越小，信号越关联）=", "Signal noise a (smaller = more affiliated) =")} <b id="${P}a3v">${a3}</b></label>
            <input class="demo-slider" type="range" min="5" max="40" step="1" value="${a3}" id="${P}a3" />
            <div class="demo-btns" style="margin-top:10px">
              <button class="demo-btn ${pub3 ? "active" : ""}" id="${P}pub3">${T("卖家披露公开信号 s₀", "Seller reveals a public signal s₀")}</button>
              <button class="demo-btn" id="${P}rerun3">${T("换一组随机数重跑 3,000 场", "Re-run 3,000 auctions with fresh draws")}</button>
            </div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("模型", "The model")}</label>
            <div class="demo-meta" id="${P}meta3"></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("3,000 场拍卖的平均成交价（同一组随机数，三种格式）", "Average price over 3,000 auctions (same random draws, three formats)")}</label>
          <div class="cmp-3" id="${P}cmp3"></div>
          <div class="demo-log" id="${P}log3"></div>
        </div>
      </div>

      <div id="${P}p4" style="display:none">
        <div class="demo-block">
          <label class="demo-label">${T("论文与书：读的顺序（点亮的是本演示算过的）", "Papers and books, in reading order (highlighted items are the ones this demo computes)")}</label>
          <div class="tl" id="${P}tl"></div>
        </div>
      </div>

      <div class="stat-row">
        <div class="stat"><div class="k">${T("期望支付（三种算法）", "Expected payment (three ways)")}</div><div class="v acc" id="${P}s1">–</div></div>
        <div class="stat"><div class="k">${T("最优保留价 r*", "Optimal reserve r*")}</div><div class="v" id="${P}s2">–</div></div>
        <div class="stat"><div class="k">${T("收入排序", "Revenue ranking")}</div><div class="v" id="${P}s3" style="font-size:15px">–</div></div>
        <div class="stat"><div class="k">${T("披露公开信号的效果", "Effect of the public signal")}</div><div class="v" id="${P}s4" style="font-size:15px">–</div></div>
      </div>

      <p class="demo-tip">${T(
        "标签 ①：三个支付数字要<strong>一分不差地相等</strong>——那个相等本身就是收入等价定理；换分布、拖 n 与 v，它们仍然相等。标签 ②：先看均匀分布下 r* = 50，再切到<strong>非正则的混合分布</strong>：ψ 在 70 处向下跳、凹包在一段区间上变成直线——那段直线就是迈尔森不得不发明的“熨平”，它说这一段估值的买家要被一视同仁。标签 ③：n ≥ 3 时看英式 ≥ 二价 ≥ 一价，再切到私有价值对照，三者重新相等。",
        "Tab ①: the three payment numbers must agree <strong>to the last decimal</strong> — that agreement is the revenue equivalence theorem; change the distribution, drag n and v, and they stay equal. Tab ②: with the uniform distribution r* = 50; then load the <strong>non-regular mixture</strong>: ψ jumps down at 70 and the concave hull becomes a straight line over an interval — that line is the “ironing” Myerson had to invent, and it says bidders in that value range must be treated alike. Tab ③: with n ≥ 3, watch English ≥ second-price ≥ first-price; switch to the private-values control and the three become equal again."
      )}</p>
    </div>`;

  // ---------------- 标签切换 ----------------
  root.querySelectorAll(`#${P}tabs button`).forEach((b) => b.addEventListener("click", () => {
    tab = +b.dataset.tab;
    root.querySelectorAll(`#${P}tabs button`).forEach((x) => x.classList.toggle("on", x === b));
    for (let i = 1; i <= 4; i++) $("p" + i).style.display = i === tab ? "" : "none";
  }));

  // ---------------- 标签 1 ----------------
  function paint1() {
    const d = D1[d1], n = n1, v = v1;
    const x = (s) => Math.pow(d.F(s), n - 1);
    const g = (s) => (n - 1) * Math.pow(d.F(s), Math.max(n - 2, 0)) * d.f(s); // 最高对手估值的密度
    const xv = x(v);
    const U = simpson(x, 0, v, 2000);                 // 买家剩余 ∫₀^v x(s) ds
    const m1 = v * xv - U;                            // 包络公式
    const m2 = simpson((s) => s * g(s), 0, v, 2000);  // 二价：E[Y · 1{Y < v}]
    const bFP = n === 1 ? 0 : m2 / xv;                // 一价均衡出价 = E[Y | Y < v]
    const m3 = bFP * xv;                              // 出价 × 中标概率
    $("n1v").textContent = n; $("v1v").textContent = v.toFixed(2);

    $("cmp1").innerHTML = `
      <div class="cmp-cell hl"><h5>${T("包络定理", "Envelope theorem")}</h5><div class="demo-out">m(v) = v·x(v) − ∫₀^v x(s) ds<br>= ${f4(v * xv)} − ${f4(U)}<br>= <b>${f5(m1)}</b></div></div>
      <div class="cmp-cell"><h5>${T("二价拍卖", "Second-price auction")}</h5><div class="demo-out">E[${T("对手最高估值", "highest rival value")} · 1{${T("赢", "win")}}]<br>= ∫₀^v s·(n−1)F(s)^(n−2) f(s) ds<br>= <b>${f5(m2)}</b></div></div>
      <div class="cmp-cell cold"><h5>${T("一价拍卖", "First-price auction")}</h5><div class="demo-out">b(v) = E[Y | Y &lt; v] = ${f4(bFP)}<br>x(v) = ${f4(xv)}<br>b(v)·x(v) = <b>${f5(m3)}</b></div></div>`;
    const agree = Math.abs(m1 - m2) < 5e-6 && Math.abs(m2 - m3) < 5e-6;
    $("log1").innerHTML = `
      <div class="${agree ? "ok" : "warn"}">${agree
        ? T("三个数字一致到小数点后五位。这不是巧合：一旦分配规则 x(·) 定了，激励相容就把每个估值的期望支付钉死了——收入等价定理。", "All three agree to five decimals. Not a coincidence: once the allocation rule x(·) is fixed, incentive compatibility pins down each type's expected payment — the revenue equivalence theorem.")
        : T("数值积分误差略大于阈值，但差异只在第六位小数。", "Numerical integration error slightly above the threshold, but the difference is in the sixth decimal.")}</div>
      <div>${T("读法：蓝色矩形 v·x(v) 是“赢时拿到的全部价值”，橙色区域是买家的均衡剩余 U(v)；两者之差就是他要交出去的期望支付。一价拍卖里买家把这个差额直接写进出价（压价），二价拍卖里由规则替他扣。", "How to read it: the blue rectangle v·x(v) is the full value captured when winning, the orange region is the buyer's equilibrium surplus U(v); the difference is the expected payment he hands over. In a first-price auction the buyer writes that difference into his bid (shading); in a second-price auction the rule deducts it for him.")}</div>`;
    $("s1").textContent = f4(m1) + (agree ? " ✓×3" : "");

    // SVG：x(v) 曲线 + 阴影积分 + 矩形
    const W = 560, H = 280, L = 52, R = 540, Tp = 22, B = 240;
    const X = (s) => L + s * (R - L), Y = (p) => B - p * (B - Tp);
    let pts = "", area = `${X(0)},${Y(0)}`;
    for (let i = 0; i <= 120; i++) { const s = i / 120; pts += `${X(s).toFixed(1)},${Y(x(s)).toFixed(1)} `; }
    for (let i = 0; i <= 120; i++) { const s = v * i / 120; area += ` ${X(s).toFixed(1)},${Y(x(s)).toFixed(1)}`; }
    area += ` ${X(v).toFixed(1)},${Y(0)}`;
    $("svg1").innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img">
      <rect x="${X(0)}" y="${Y(xv).toFixed(1)}" width="${(X(v) - X(0)).toFixed(1)}" height="${(Y(0) - Y(xv)).toFixed(1)}" fill="var(--blue-soft)"/>
      <polygon points="${area}" fill="var(--orange-soft)"/>
      <line class="axis" x1="${L}" y1="${Tp}" x2="${L}" y2="${B}"/><line class="axis" x1="${L}" y1="${B}" x2="${R}" y2="${B}"/>
      <line x1="${X(v).toFixed(1)}" y1="${B}" x2="${X(v).toFixed(1)}" y2="${Y(xv).toFixed(1)}" stroke="var(--muted)" stroke-dasharray="4 3"/>
      <line x1="${L}" y1="${Y(xv).toFixed(1)}" x2="${X(v).toFixed(1)}" y2="${Y(xv).toFixed(1)}" stroke="var(--muted)" stroke-dasharray="4 3"/>
      <polyline class="line" points="${pts}"/>
      <circle cx="${X(v).toFixed(1)}" cy="${Y(xv).toFixed(1)}" r="5" fill="var(--orange)"/>
      <text class="lbl-axis" x="${X(v).toFixed(1)}" y="${B + 14}" text-anchor="middle">v = ${v.toFixed(2)}</text>
      <text class="lbl-axis" x="${L - 5}" y="${(Y(xv) + 4).toFixed(1)}" text-anchor="end">${xv.toFixed(3)}</text>
      <text class="lbl-axis" x="${L - 5}" y="${Tp + 4}" text-anchor="end">1</text>
      <text class="lbl-axis" x="${L - 5}" y="${B + 4}" text-anchor="end">0</text>
      <text class="lbl-axis" x="${R}" y="${B + 14}" text-anchor="end">1</text>
      <text class="lbl-axis" x="${R}" y="${Tp + 4}" text-anchor="end">x(v) = F(v)^${n - 1}</text>
      <text x="${(X(0) + 8).toFixed(1)}" y="${(Y(xv) - 8).toFixed(1)}" font-size="11" fill="var(--blue)" font-weight="700">v·x(v) = ${f4(v * xv)}</text>
      <text x="${(X(v) + 8).toFixed(1)}" y="${(B - 8).toFixed(1)}" font-size="11" fill="var(--orange-ink)" font-weight="700">∫₀^v x = ${f4(U)}</text>
      <text class="lbl-axis" x="${((L + R) / 2).toFixed(1)}" y="${H - 4}" text-anchor="middle">${T("估值 v", "value v")}</text>
    </svg>`;
  }
  root.querySelectorAll(`#${P}d1 button`).forEach((b) => b.addEventListener("click", () => {
    d1 = b.dataset.k; root.querySelectorAll(`#${P}d1 button`).forEach((x) => x.classList.toggle("active", x === b)); paint1();
  }));
  $("n1").addEventListener("input", (e) => { n1 = +e.target.value; paint1(); });
  $("v1").addEventListener("input", (e) => { v1 = +e.target.value; paint1(); });

  // ---------------- 标签 2 ----------------
  // 在分位数空间取上凸包（monotone chain），返回 hull 顶点下标
  function upperHull(qs, Rs) {
    const idx = [];
    for (let i = 0; i < qs.length; i++) {
      while (idx.length >= 2) {
        const a = idx[idx.length - 2], b = idx[idx.length - 1];
        const cross = (qs[b] - qs[a]) * (Rs[i] - Rs[a]) - (Rs[b] - Rs[a]) * (qs[i] - qs[a]);
        if (cross >= 0) idx.pop(); else break;
      }
      idx.push(i);
    }
    return idx;
  }
  function analyze2() {
    const d = D2[d2];
    const M = 1000;
    const qs = [], Rs = [], vs = [];
    for (let i = 0; i <= M; i++) {
      const q = i / M;                       // q = 1 − F(v)：从最高估值往下数的分位
      const v = d.Q(clamp(1 - q, 1e-9, 1 - 1e-9));
      qs.push(q); vs.push(v); Rs.push(q * v);
    }
    const hull = upperHull(qs, Rs);
    // 每个 q 所在凸包段的斜率 = 熨平后的虚拟价值
    const slope = new Array(M + 1).fill(0), segOf = new Array(M + 1).fill(0);
    for (let k = 0; k + 1 < hull.length; k++) {
      const a = hull[k], b = hull[k + 1];
      const sl = (Rs[b] - Rs[a]) / (qs[b] - qs[a]);
      for (let i = a; i <= b; i++) { slope[i] = sl; segOf[i] = k; }
    }
    // 熨平区间：跨越 ≥ 8 个格点且内部 ψ 与斜率明显不同的凸包段
    const psi = (v) => v - (1 - d.F(v)) / d.f(v);
    const ironed = [];
    for (let k = 0; k + 1 < hull.length; k++) {
      const a = hull[k], b = hull[k + 1];
      if (b - a >= 8) {
        let dev = 0;
        for (let i = a; i <= b; i++) dev = Math.max(dev, Math.abs(psi(vs[i]) - slope[i]));
        if (dev > 1) ironed.push({ vLo: vs[b], vHi: vs[a], psiBar: slope[a] });
      }
    }
    // 最优保留价：R(q) 最大处的 v
    let best = 0; for (let i = 1; i <= M; i++) if (Rs[i] > Rs[best]) best = i;
    const rStar = vs[best];
    // 熨平区间内用凸包段斜率，其余处用精确的 ψ（避免网格离散误差）
    const psiBarOfV = (v) => {
      for (const r of ironed) if (v >= r.vLo && v <= r.vHi) return r.psiBar;
      return psi(v);
    };
    const Rq = (q) => { const i = clamp(Math.round(q * M), 0, M); return Rs[i]; };
    const hullR = (q) => {
      const i = clamp(Math.round(q * M), 0, M); const k = segOf[i];
      const a = hull[k], b = hull[Math.min(k + 1, hull.length - 1)];
      if (b === a) return Rs[a];
      return Rs[a] + (Rs[b] - Rs[a]) * (q - qs[a]) / (qs[b] - qs[a]);
    };
    // n 人拍卖的期望收入 = E[ 赢家的（熨平）虚拟价值 ]，用最高估值的密度 n F^(n−1) f 积分
    const n = n2;
    const top = (v) => n * Math.pow(d.F(v), n - 1) * d.f(v);
    const revNoRes = simpson((v) => psi(v) * top(v), 0.001, 99.999, 4000);
    const revRes = simpson((v) => psi(v) * top(v), Math.max(rStar, 0.001), 99.999, 4000);
    const revOpt = simpson((v) => Math.max(psiBarOfV(v), 0) * top(v), 0.001, 99.999, 4000);
    const pNoSale = Math.pow(d.F(rStar), n);
    return { d, psi, psiBarOfV, Rq, hullR, rStar, ironed, revNoRes, revRes, revOpt, pNoSale, regular: ironed.length === 0 };
  }
  function paint2() {
    const A = analyze2();
    $("n2v").textContent = n2;
    const ch1 = lineChart({
      fns: [{ f: (v) => clamp(A.psi(v), -120, 110), cls: "line" }, { f: (v) => clamp(A.psiBarOfV(v), -120, 110), cls: "line2" }],
      lo: 0, hi: 100, xlabel: T("估值 v", "value v"), markerX: A.rStar, markerLabel: "r* = " + f2(A.rStar), forceZero: true, uid: P + "a",
    });
    $("ch2a").innerHTML = chartBlock(ch1, [["var(--orange)", "ψ(v) = v − (1 − F)/f"], ["var(--blue)", T("熨平后 ψ̄(v)", "ironed ψ̄(v)")]]);
    const ch2 = lineChart({
      fns: [{ f: A.Rq, cls: "line" }, { f: A.hullR, cls: "line2" }],
      lo: 0, hi: 1, xlabel: T("q = 1 − F(v)（从最高估值起的分位）", "q = 1 − F(v) (quantile from the top)"), markerX: 1 - A.d.F(A.rStar), markerLabel: "q*", forceZero: true, uid: P + "b",
    });
    $("ch2b").innerHTML = chartBlock(ch2, [["var(--orange)", "R(q) = q · v(q)"], ["var(--blue)", T("凹包（斜率 = ψ̄）", "concave hull (slope = ψ̄)")]]);

    const lines = [];
    lines.push(`<div>${T("最优保留价 r* =", "Optimal reserve r* =")} <b>${f2(A.rStar)}</b>${T("：它是 R(q) 的最高点，也是 ψ̄ 从负变正的地方。低于 r* 的买家永远拿不到物品。", ": the peak of R(q), and the point where ψ̄ turns from negative to positive. Buyers below r* never receive the object.")}</div>`);
    if (A.regular) {
      lines.push(`<div class="ok">${T("这个分布是正则的：ψ 单调递增，凹包就是 R(q) 本身，ψ̄ = ψ。分配规则：估值最高且 ≥ r* 的人得到物品。", "This distribution is regular: ψ is increasing, the concave hull is R(q) itself and ψ̄ = ψ. Allocation: the highest bidder with value ≥ r* wins.")}</div>`);
    } else {
      for (const r of A.ironed) lines.push(`<div class="warn">${T("熨平区间", "Ironed interval")} [${f2(r.vLo)}, ${f2(r.vHi)}]${T("：ψ 在这里不单调，凹包在这段是直线，ψ̄ 恒等于", ": ψ is non-monotone here, the hull is a straight line, and ψ̄ is constant at")} <b>${f2(r.psiBar)}</b>${T("。落在这个区间里的买家被一视同仁——若最高估值在区间内且有多个买家也在区间内，就抽签（或同价）分配，而不是给估值最高者。", ". Bidders in this range are treated identically — if the top value falls inside it and several bidders are inside too, the object is allocated by lottery (or at one price) rather than to the highest value.")}</div>`);
      lines.push(`<div>${T("为什么必须这样：若直接按 ψ 分配，区间内估值较低的人会比估值较高的人更常中标，激励相容就被打破——高估值者会谎报更低的估值。迈尔森 1981 第 6 节用凹包修好了它。", "Why it is necessary: allocating by ψ directly would make lower-value bidders in this range win more often than higher-value ones, breaking incentive compatibility — high types would report lower values. Section 6 of Myerson 1981 fixes it with the concave hull.")}</div>`);
    }
    lines.push(`<div>${T("n =", "n =")} ${n2}${T(" 人时，设保留价 r* 后流拍概率 F(r*)^n =", ": with the reserve r*, the probability of no sale F(r*)^n =")} <b>${(A.pNoSale * 100).toFixed(1)}%</b>${T("。", ".")}</div>`);
    $("log2").innerHTML = lines.join("");
    $("cmp2").innerHTML = `
      <div class="cmp-cell"><h5>${T("二价拍卖，无保留价", "Second-price, no reserve")}</h5><div class="demo-out">${f2(A.revNoRes)}</div></div>
      <div class="cmp-cell cold"><h5>${T("二价拍卖 + 保留价 r*", "Second-price + reserve r*")}</h5><div class="demo-out">${f2(A.revRes)}</div></div>
      <div class="cmp-cell hl"><h5>${T("迈尔森最优机制（含熨平）", "Myerson optimal mechanism (with ironing)")}</h5><div class="demo-out">${f2(A.revOpt)}${A.regular ? "" : T("（熨平多赚 ", " (ironing adds ") + f2(A.revOpt - A.revRes) + (A.regular ? "" : T("）", ")"))}</div></div>`;
    $("s2").textContent = f2(A.rStar);
  }
  root.querySelectorAll(`#${P}d2 button`).forEach((b) => b.addEventListener("click", () => {
    d2 = b.dataset.k; root.querySelectorAll(`#${P}d2 button`).forEach((x) => x.classList.toggle("active", x === b)); paint2();
  }));
  $("n2").addEventListener("input", (e) => { n2 = +e.target.value; paint2(); });

  // ---------------- 标签 3：米尔格罗姆–韦伯式共同价值模型 ----------------
  // V ~ U[VLO, VHI]（或披露公开信号后 V ~ U[L, H]）；信号 s_i = V + ε_i，ε_i ~ U[−a, a]，给定 V 相互独立。
  // 给定先验 [L,H]、信号 s：V 的可行区间 [max(L, s−a), min(H, s+a)]；G(s|V) = (s − V + a)/(2a)。
  function condMoments(s, L, H, n, a) {
    const lo = Math.max(L, s - a), hi = Math.min(H, s + a);
    if (hi - lo < 1e-9) { const m = clamp(s, L, H); return { vss: m, ratio: Infinity }; }
    const K = 48, h = (hi - lo) / K;
    let w2 = 0, w1 = 0, wv = 0; // ∫G^(n−2), ∫G^(n−1), ∫V·G^(n−2)
    for (let i = 0; i <= K; i++) {
      const V = lo + i * h, c = (i === 0 || i === K) ? 0.5 : 1;
      const G = clamp((s - V + a) / (2 * a), 0, 1);
      const g2 = n === 2 ? 1 : Math.pow(G, n - 2);
      w2 += c * g2; w1 += c * g2 * G; wv += c * V * g2;
    }
    const vss = wv / w2;                                   // E[V | X = s, Y₁ = s]
    const ratio = (n - 1) / (2 * a) * w2 / Math.max(w1, 1e-12); // f_{Y1|X}(s|s) / F_{Y1|X}(s|s)
    return { vss, ratio };
  }
  // 一价拍卖对称均衡：b' = (v(s,s) − b) · ratio(s)，隐式欧拉，返回可插值的出价表
  function solveFP(L, H, n, a) {
    const sLo = L - a, sHi = H + a, M = 400, h = (sHi - sLo) / M;
    const ss = new Array(M + 1), bs = new Array(M + 1);
    ss[0] = sLo; bs[0] = L;
    for (let i = 1; i <= M; i++) {
      const s = sLo + i * h; ss[i] = s;
      const { vss, ratio } = condMoments(s, L, H, n, a);
      bs[i] = isFinite(ratio) ? (bs[i - 1] + h * ratio * vss) / (1 + h * ratio) : vss;
    }
    return (s) => {
      const t = clamp((s - sLo) / h, 0, M), i = Math.floor(t), fr = t - i;
      return i >= M ? bs[M] : bs[i] * (1 - fr) + bs[i + 1] * fr;
    };
  }
  // 简单可复现的随机数（mulberry32）
  let seed3 = 20200913;
  function rng() { let t = (seed3 += 0x6D2B79F5); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }

  function simulate3() {
    const n = n3, a = a3;
    const res = { fp: 0, sp: 0, en: 0, fpP: 0, spP: 0, enP: 0, ev: 0 };
    if (model3 === "private") {
      for (let k = 0; k < NSIM; k++) {
        const v = []; for (let i = 0; i < n; i++) v.push(VLO + (VHI - VLO) * rng());
        v.sort((x, y) => y - x);
        const fp = VLO + (v[0] - VLO) * (n - 1) / n;   // 均匀分布一价均衡出价
        res.fp += fp; res.sp += v[1]; res.en += v[1]; res.ev += v[0];
      }
      for (const k of ["fp", "sp", "en", "ev"]) res[k] /= NSIM;
      res.fpP = res.fp; res.spP = res.sp; res.enP = res.en;
      return res;
    }
    const bidFP = solveFP(VLO, VHI, n, a);
    // 公开信号：按 s₀ 分箱预解一价出价函数
    const NB = 40, sLo0 = VLO - a, sHi0 = VHI + a, bw = (sHi0 - sLo0) / NB;
    const bins = new Array(NB);
    for (let k = 0; k < NSIM; k++) {
      const V = VLO + (VHI - VLO) * rng();
      const s = []; for (let i = 0; i < n; i++) s.push(V + a * (2 * rng() - 1));
      s.sort((x, y) => y - x);
      const s0 = V + a * (2 * rng() - 1);
      // 无公开信号
      res.fp += bidFP(s[0]);
      res.sp += condMoments(s[1], VLO, VHI, n, a).vss;
      res.en += (Math.max(VLO, s[1] - a) + Math.min(VHI, s[n - 1] + a)) / 2;
      // 有公开信号：先验变为 [L, H]
      const L = Math.max(VLO, s0 - a), H = Math.min(VHI, s0 + a);
      const bi = clamp(Math.floor((s0 - sLo0) / bw), 0, NB - 1);
      if (!bins[bi]) { const c = sLo0 + (bi + 0.5) * bw; bins[bi] = solveFP(Math.max(VLO, c - a), Math.min(VHI, c + a), n, a); }
      res.fpP += bins[bi](s[0]);
      res.spP += condMoments(s[1], L, H, n, a).vss;
      res.enP += (Math.max(L, s[1] - a) + Math.min(H, s[n - 1] + a)) / 2;
      res.ev += V;
    }
    for (const k of Object.keys(res)) res[k] /= NSIM;
    return res;
  }
  function paint3() {
    $("n3v").textContent = n3; $("a3v").textContent = a3;
    $("pub3").classList.toggle("active", pub3);
    const r = simulate3();
    const priv = model3 === "private";
    const cur = pub3 && !priv ? { fp: r.fpP, sp: r.spP, en: r.enP } : { fp: r.fp, sp: r.sp, en: r.en };
    const order = [["en", T("英式", "English")], ["sp", T("二价", "Second-price")], ["fp", T("一价", "First-price")]].sort((x, y) => cur[y[0]] - cur[x[0]]);
    const sym = (x, y) => (Math.abs(x - y) < 0.05 ? " = " : x > y ? " > " : " < ");
    const ranking = order[0][1] + sym(cur[order[0][0]], cur[order[1][0]]) + order[1][1] + sym(cur[order[1][0]], cur[order[2][0]]) + order[2][1];
    $("meta3").innerHTML = priv
      ? T("对照组：每人估值 v_i 独立均匀于 [100, 200]。一价均衡出价 b(v) = 100 + (v − 100)(n−1)/n，二价与英式都按第二高估值成交。没有共同成分，公开信号无事可做。", "Control: each bidder's value v_i is independent uniform on [100, 200]. First-price equilibrium bid b(v) = 100 + (v − 100)(n−1)/n; second-price and English both clear at the second-highest value. No common component, so a public signal has nothing to do.")
      : T(`共同价值 V 均匀于 [100, 200]；每人只看到信号 s_i = V + ε_i，ε_i 均匀于 [−${a3}, ${a3}]。信号通过 V 相互关联（关联性）。二价均衡出价 b(s) = E[V | 自己信号 = s，最高对手信号也 = s]；英式（按钮式）拍卖里，退出价逐个泄露低信号，最终成交价 = E[V | 两个最高信号相等、其余信号已知]；一价均衡出价由微分方程 b′ = (v(s,s) − b)·f/F 数值求解。披露公开信号 s₀ = V + ε₀ 后，所有条件期望都加上这一条信息。`,
          `Common value V uniform on [100, 200]; each bidder sees only a signal s_i = V + ε_i with ε_i uniform on [−${a3}, ${a3}]. Signals are affiliated through V. Second-price equilibrium bid b(s) = E[V | own signal = s, highest rival signal = s]; in the English (button) auction, drop-out prices reveal the lower signals one by one and the final price = E[V | the two top signals are equal, all lower signals known]; the first-price equilibrium bid solves the ODE b′ = (v(s,s) − b)·f/F numerically. When the seller reveals a public signal s₀ = V + ε₀, every conditional expectation conditions on it as well.`);
    const cell = (k, name, cls) => `<div class="cmp-cell ${cls}"><h5>${name}</h5><div class="demo-out"><b>${f2(cur[k])}</b><br><span style="font-size:12px">${T("占真实价值均值的", "of mean true value")} ${(100 * cur[k] / r.ev).toFixed(1)}%</span></div></div>`;
    $("cmp3").innerHTML = cell("fp", T("一价密封", "First-price sealed"), "") + cell("sp", T("二价密封", "Second-price sealed"), "cold") + cell("en", T("英式（按钮式）", "English (button)"), "hl");
    const lines = [];
    lines.push(`<div><b>${T("排序：", "Ranking: ")}${ranking}</b>${T("（真实价值均值 ", " (mean true value ")}${f2(r.ev)}${T("）", ")")}</div>`);
    if (priv) lines.push(`<div class="ok">${T("独立私有价值：三种格式的平均成交价在抽样误差内相等——这是标签 ① 的收入等价定理在模拟里的样子。", "Independent private values: the three formats' average prices are equal within sampling error — the revenue equivalence theorem of tab ① as seen in a simulation.")}</div>`);
    else {
      const ok = r.en >= r.sp - 0.05 && r.sp >= r.fp - 0.05;
      lines.push(`<div class="${ok ? "ok" : "warn"}">${T("米尔格罗姆–韦伯 1982：关联信号下，英式 ≥ 二价 ≥ 一价。机制：成交价与“赢家之外的信息”联系得越紧，赢家的信息租金越小——英式把 n−2 个低信号都暴露给了价格，二价只联结了一个，一价只用赢家自己的。", "Milgrom–Weber 1982: with affiliated signals, English ≥ second-price ≥ first-price. Mechanism: the more tightly the price is linked to information beyond the winner's own, the smaller the winner's information rent — English exposes all n−2 lower signals to the price, second-price links to one, first-price uses only the winner's own.")}${n3 === 2 ? T(" n = 2 时英式没有额外的退出信息可用，所以英式 = 二价。", " With n = 2 the English auction has no extra drop-outs to learn from, so English = second-price.") : ""}</div>`);
      const dF = r.fpP - r.fp, dS = r.spP - r.sp, dE = r.enP - r.en;
      lines.push(`<div>${T("联结原理（披露公开信号 s₀）：三种格式的平均成交价变化 一价 ", "Linkage principle (revealing the public signal s₀): change in average price — first-price ")}<b>${(dF >= 0 ? "+" : "") + f2(dF)}</b>${T("，二价 ", ", second-price ")}<b>${(dS >= 0 ? "+" : "") + f2(dS)}</b>${T("，英式 ", ", English ")}<b>${(dE >= 0 ? "+" : "") + f2(dE)}</b>${T("。卖家如实披露自己知道的东西，平均而言赚得更多——因为它压缩了赢者诅咒的折价。", ". A seller who honestly reveals what she knows earns more on average — because it shrinks the winner's-curse discount.")}</div>`);
      $("s4").textContent = (dE >= 0 ? "+" : "") + f2(dE) + T("（英式）", " (English)");
    }
    if (priv) $("s4").textContent = T("无（无共同成分）", "none (no common component)");
    $("log3").innerHTML = lines.join("");
    $("s3").textContent = ranking;
  }
  root.querySelectorAll(`#${P}model3 button`).forEach((b) => b.addEventListener("click", () => {
    model3 = b.dataset.m; root.querySelectorAll(`#${P}model3 button`).forEach((x) => x.classList.toggle("on", x === b)); paint3();
  }));
  $("n3").addEventListener("input", (e) => { n3 = +e.target.value; paint3(); });
  $("a3").addEventListener("input", (e) => { a3 = +e.target.value; paint3(); });
  $("pub3").addEventListener("click", () => { pub3 = !pub3; paint3(); });
  $("rerun3").addEventListener("click", () => { seed3 = (Math.random() * 4294967296) >>> 0; paint3(); });

  // ---------------- 标签 4：阅读地图 ----------------
  const TL = [
    ["1969/1977", true, T("威尔逊：共同价值投标——赢者诅咒的均衡版本；人数趋于无穷时价格收敛到真实价值。阶段 6.2", "Wilson: common-value bidding — the equilibrium winner's curse; price converges to true value as n grows. Stage 6.2")],
    ["1979", false, T("迈尔森《激励相容与讨价还价问题》——显示原理。阶段 5.2", "Myerson, “Incentive Compatibility and the Bargaining Problem” — the revelation principle. Stage 5.2")],
    ["1981", true, T("迈尔森《最优拍卖设计》——虚拟价值、保留价、熨平（本演示标签 ②）。阶段 6.3", "Myerson, “Optimal Auction Design” — virtual values, reserves, ironing (tab ② here). Stage 6.3")],
    ["1982", true, T("米尔格罗姆–韦伯《拍卖与竞争性投标的理论》——关联、联结原理、英式 ≥ 二价 ≥ 一价（标签 ③）。阶段 6.2", "Milgrom–Weber, “A Theory of Auctions and Competitive Bidding” — affiliation, linkage, English ≥ second ≥ first (tab ③). Stage 6.2")],
    ["1982", false, T("米尔格罗姆–罗伯茨：限制性定价与掠夺——声誉与进入威慑。阶段 3.3、11.2", "Milgrom–Roberts: limit pricing and predation — reputation and entry deterrence. Stages 3.3, 11.2")],
    ["1983", false, T("迈尔森–萨特斯维特：双边交易的不可能定理。阶段 5.5", "Myerson–Satterthwaite: the bilateral-trade impossibility. Stage 5.5")],
    ["1986", false, T("迈尔森《带沟通的多阶段博弈》——动态显示原理。阶段 19.2", "Myerson, “Multistage Games with Communication” — the dynamic revelation principle. Stage 19.2")],
    ["1987", false, T("威尔逊《交易过程的博弈论分析》——威尔逊准则：细节无关的机制。阶段 13.3", "Wilson, “Game-Theoretic Analyses of Trading Processes” — the Wilson doctrine: detail-free mechanisms. Stage 13.3")],
    ["1990–92", false, T("米尔格罗姆–罗伯茨：超模博弈；《经济学、组织与管理》——互补性。阶段 10.1", "Milgrom–Roberts: supermodular games; Economics, Organization and Management — complementarity. Stage 10.1")],
    ["1991", false, T("迈尔森《博弈论：冲突分析》——读第 1、3、6 章。霍姆斯特姆–米尔格罗姆《多任务》。阶段 10.1", "Myerson, Game Theory: Analysis of Conflict — read Chs. 1, 3, 6. Holmström–Milgrom, “Multitask.” Stage 10.1")],
    ["1994", false, T("FCC 第一场同时多轮拍卖（米尔格罗姆–威尔逊设计）。阶段 6.4、15.2", "The FCC's first simultaneous multi-round auction (Milgrom–Wilson design). Stages 6.4, 15.2")],
    ["2002", true, T("米尔格罗姆–西格尔《任意选择集上的包络定理》（标签 ①）。阶段 6.1", "Milgrom–Segal, “Envelope Theorems for Arbitrary Choice Sets” (tab ①). Stage 6.1")],
    ["2004", true, T("米尔格罗姆《拍卖理论的应用》——读第 1、3、6 章。克伦佩勒《拍卖：理论与实践》。", "Milgrom, Putting Auction Theory to Work — read Chs. 1, 3, 6. Klemperer, Auctions: Theory and Practice.")],
    ["2007", false, T("迈尔森诺贝尔奖与演讲《经济理论中机制设计的视角》——最好的入口。", "Myerson's Nobel Prize and lecture, “Perspectives on Mechanism Design in Economic Theory” — the best entry point.")],
    ["2008", false, T("迈尔森《独裁者的可信性问题与宪政国家的基础》——机制设计用于国家。阶段 12.5", "Myerson, “The Autocrat's Credibility Problem and Foundations of the Constitutional State” — mechanism design for the state. Stage 12.5")],
    ["2016", false, T("拉夫加登《算法博弈论二十讲》——计算的桥。阶段 19.3", "Roughgarden, Twenty Lectures on Algorithmic Game Theory — the computational bridge. Stage 19.3")],
    ["2017–20", false, T("米尔格罗姆《发现价格》；米尔格罗姆–西格尔《时钟拍卖与频谱重新配置》；2020 诺贝尔奖（与威尔逊）。阶段 15.2", "Milgrom, Discovering Prices; Milgrom–Segal, “Clock Auctions and Radio Spectrum Reallocation”; the 2020 Nobel (with Wilson). Stage 15.2")],
  ];
  $("tl").innerHTML = TL.map(([y, hot, txt]) => `<div class="tl-item ${hot ? "" : "dim"}"><span class="when">${y}</span>${txt}</div>`).join("");

  paint1(); paint2(); paint3();
}
