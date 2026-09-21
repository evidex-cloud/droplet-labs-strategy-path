// 交互演示：古诺卡特尔稳定性沙盘——n 家企业、线性需求 P = a − Q、单位成本 c。
// 算出每家的配额利润、单次背叛利润、古诺惩罚利润与临界耐心 δ*(n, L)；画 δ* 随 n 的曲线；
// 用格林–波特式触发策略模拟 60 期（需求噪声 → 误触价格战）；宽恕制度开关把成员间的博弈改成囚徒困境。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  const S = { n: 2, a: 100, c: 10, delta: 0.7, sigma: 0, L: 1, k: 1.5, Tp: 5, len: false, fineMult: 3, p: 0.1 };
  let sim = null; // 最近一次模拟结果

  const f1 = (x) => (Math.abs(x) >= 100 ? x.toFixed(0) : x.toFixed(1));
  const f2 = (x) => x.toFixed(2);

  // ---- 核心计算 ----
  function core(n, a, c, L) {
    const m = a - c;
    const Pm = (a + c) / 2, piM = (m * m) / 4;
    const qc = m / (2 * n), pic = piM / n;
    const qdev = (m * (n + 1)) / (4 * n), pidev = qdev * qdev;
    const qn = m / (n + 1), pin = qn * qn, Pn = a - n * qn;
    const d1 = (pidev - pic) / (pidev - pin);
    const dstar = Math.pow(d1, 1 / L);
    return { Pm, piM, qc, pic, qdev, pidev, qn, pin, Pn, d1, dstar };
  }

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🛢️ 卡特尔稳定性沙盘：成员越多、发现越慢，合谋要多少耐心才撑得住？", "🛢️ Cartel stability sandbox: how much patience does collusion need as members grow and detection slows?")}</div>

      <div class="demo-grid-3">
        <div class="demo-block">
          <label class="demo-label">${T("成员数 n =", "Members n =")} <b id="cs-n-v">2</b></label>
          <input class="demo-slider" type="range" min="2" max="12" step="1" value="2" id="cs-n" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("需求截距 a（P = a − Q）=", "Demand intercept a (P = a − Q) =")} <b id="cs-a-v">100</b></label>
          <input class="demo-slider" type="range" min="60" max="200" step="5" value="100" id="cs-a" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("单位成本 c =", "Unit cost c =")} <b id="cs-c-v">10</b></label>
          <input class="demo-slider" type="range" min="0" max="50" step="5" value="10" id="cs-c" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("贴现因子 δ（成员的耐心）=", "Discount factor δ (members' patience) =")} <b id="cs-d-v">0.70</b></label>
          <input class="demo-slider" type="range" min="0.40" max="0.99" step="0.01" value="0.7" id="cs-d" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("需求噪声 σ（价格的随机波动）=", "Demand noise σ (random price shocks) =")} <b id="cs-s-v">0</b></label>
          <input class="demo-slider" type="range" min="0" max="15" step="0.5" value="0" id="cs-s" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("发现作弊的延迟 L（期）=", "Detection lag L (periods) =")} <b id="cs-l-v">1</b></label>
          <input class="demo-slider" type="range" min="1" max="5" step="1" value="1" id="cs-l" />
        </div>
      </div>

      <div class="stat-row">
        <div class="stat"><div class="k">${T("配额/家 · 守约利润 π_c", "Quota/firm · cartel profit π_c")}</div><div class="v" id="cs-pic">–</div></div>
        <div class="stat"><div class="k">${T("单次背叛利润 π_dev", "One-shot deviation π_dev")}</div><div class="v" id="cs-pidev">–</div></div>
        <div class="stat"><div class="k">${T("古诺惩罚利润 π_n", "Cournot punishment π_n")}</div><div class="v" id="cs-pin">–</div></div>
        <div class="stat"><div class="k">${T("临界耐心 δ*(n, L)", "Critical patience δ*(n, L)")}</div><div class="v acc" id="cs-dstar">–</div></div>
        <div class="stat"><div class="k">${T("当前 δ 下的结论", "Verdict at current δ")}</div><div class="v" id="cs-verdict">–</div></div>
      </div>
      <div class="demo-out" id="cs-formula"></div>

      <div class="demo-block">
        <label class="demo-label">${T("δ* 随成员数 n 的变化（虚线 = 当前 n；红线 = 当前 δ）", "δ* as a function of n (dashed = current n; red = current δ)")}</label>
        <div id="cs-chart1"></div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("格林–波特模拟：触发价格 = 卡特尔价 − k·σ，跌破就打 T 期价格战", "Green–Porter simulation: trigger price = cartel price − k·σ; below it, a T-period price war")}</label>
        <div class="demo-grid">
          <div>
            <label class="demo-label">${T("触发线 k（低几个 σ）=", "Trigger k (σ below cartel price) =")} <b id="cs-k-v">1.5</b></label>
            <input class="demo-slider" type="range" min="0.5" max="3" step="0.25" value="1.5" id="cs-k" />
          </div>
          <div>
            <label class="demo-label">${T("惩罚期长度 T =", "Punishment length T =")} <b id="cs-t-v">5</b></label>
            <input class="demo-slider" type="range" min="1" max="12" step="1" value="5" id="cs-t" />
          </div>
        </div>
        <div class="demo-btns"><button class="demo-btn active" id="cs-run">${T("▶ 模拟 60 期（没有人作弊）", "▶ Simulate 60 periods (nobody cheats)")}</button></div>
        <div id="cs-chart2"></div>
        <div class="stat-row" id="cs-simstats" style="display:none">
          <div class="stat"><div class="k">${T("价格战占比", "Share of periods in price wars")}</div><div class="v neg" id="cs-war">–</div></div>
          <div class="stat"><div class="k">${T("误触次数", "False alarms")}</div><div class="v" id="cs-alarms">–</div></div>
          <div class="stat"><div class="k">${T("平均利润/家 vs 理想卡特尔", "Avg profit/firm vs ideal cartel")}</div><div class="v acc" id="cs-avg">–</div></div>
        </div>
        <div class="demo-meta" id="cs-simnote"></div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("宽恕制度（坦白从宽）：第一个坦白的成员免罚", "Leniency: the first member to confess pays no fine")}</label>
        <div class="demo-row" style="display:flex;flex-wrap:wrap;gap:14px;align-items:center">
          <div class="demo-seg" id="cs-len"><button class="on" data-v="0">${T("无宽恕", "No leniency")}</button><button data-v="1">${T("有宽恕", "Leniency on")}</button></div>
          <span class="demo-meta">${T("罚款 F = 守约利润的", "Fine F =")} <b id="cs-f-v">3</b>${T(" 倍", "× one period's cartel profit")}</span>
          <input class="demo-slider" type="range" min="1" max="12" step="1" value="3" id="cs-f" style="max-width:160px" />
          <span class="demo-meta">${T("每期被查获概率 p =", "Detection probability per period p =")} <b id="cs-p-v">0.10</b></span>
          <input class="demo-slider" type="range" min="0" max="0.5" step="0.01" value="0.1" id="cs-p" style="max-width:160px" />
        </div>
        <div class="demo-grid">
          <div id="cs-lenmat"></div>
          <div class="demo-log" id="cs-lenlog"></div>
        </div>
      </div>

      <p class="demo-tip">${T(
        "先把 n 从 2 拖到 8：看 δ* 从 0.53 爬到 0.72，再把 L 调到 3，δ* 会跳到约 0.9——超过任何现实的耐心。然后把 σ 加到 5、点“模拟 60 期”：没有人作弊，价格战照样出现；调 k 和 T 看“惩罚太频繁”与“监控太松”的权衡。最后打开宽恕：看 (坦白, 坦白) 怎么变成均衡。",
        "Drag n from 2 to 8 and watch δ* climb from 0.53 to 0.72; then set L to 3 and δ* jumps to about 0.9 — beyond any realistic patience. Next set σ to 5 and click “Simulate 60 periods”: nobody cheats, yet price wars appear; move k and T to see the trade-off between punishing too often and monitoring too loosely. Finally switch leniency on and watch (confess, confess) become the equilibrium."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);

  // ---- 面板 1：利润与 δ* ----
  function paintCore() {
    const r = core(S.n, S.a, S.c, S.L);
    $("cs-pic").textContent = f1(r.qc) + " · " + f1(r.pic);
    $("cs-pidev").textContent = f1(r.pidev) + T("（产 ", " (q = ") + f1(r.qdev) + T("）", ")");
    $("cs-pin").textContent = f1(r.pin);
    $("cs-dstar").textContent = f2(r.dstar);
    const v = $("cs-verdict");
    v.className = "v";
    if (S.delta >= r.dstar) { v.textContent = T("稳定：δ ≥ δ*", "Stable: δ ≥ δ*"); v.classList.add("pos"); }
    else { v.textContent = T("脆弱：δ < δ*，作弊划算", "Fragile: δ < δ*, cheating pays"); v.classList.add("neg"); }
    const lagTxt = S.L > 1
      ? T("；作弊者连享 L = " + S.L + " 期，条件变成 δ^L ≥ δ*₁，所以 δ*(n, L) = " + f2(r.d1) + "^(1/" + S.L + ") = <b>" + f2(r.dstar) + "</b>",
          "; the cheater enjoys L = " + S.L + " periods, so the condition is δ^L ≥ δ*₁ and δ*(n, L) = " + f2(r.d1) + "^(1/" + S.L + ") = <b>" + f2(r.dstar) + "</b>")
      : "";
    $("cs-formula").innerHTML =
      T("卡特尔总量 Q = (a − c)/2 = ", "Cartel output Q = (a − c)/2 = ") + f1((S.a - S.c) / 2) + T("，价格 ", ", price ") + f1(r.Pm) + T("，每家配额 ", "; quota per firm ") + f1(r.qc) + "<br>" +
      "δ*₁ = (π_dev − π_c)/(π_dev − π_n) = (" + f1(r.pidev) + " − " + f1(r.pic) + ")/(" + f1(r.pidev) + " − " + f1(r.pin) + ") = <b>" + f2(r.d1) + "</b>" +
      T("（闭式 (n+1)²/(n²+6n+1)，与 a、c 无关）", " (closed form (n+1)²/(n²+6n+1), independent of a and c)") + lagTxt;
    // 图 1
    const res = lineChart({
      fns: [
        { f: (x) => core(x, S.a, S.c, S.L).dstar, cls: "line" },
        { f: () => S.delta, cls: "line3" },
      ],
      lo: 2, hi: 12, samples: 100, xlabel: T("成员数 n", "members n"), markerX: S.n, markerLabel: "n = " + S.n, uid: "cs1",
    });
    $("cs-chart1").innerHTML = chartBlock(res, [["var(--orange)", "δ*(n, L = " + S.L + ")"], ["var(--red)", T("当前 δ = ", "current δ = ") + f2(S.delta)]]);
  }

  // ---- 面板 2：格林–波特模拟 ----
  function gauss() { let u = 0, v = 0; while (u === 0) u = Math.random(); while (v === 0) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function runSim() {
    const r = core(S.n, S.a, S.c, S.L);
    const N = 60, trigger = r.Pm - S.k * S.sigma;
    const prices = [], war = [];
    let remaining = 0, alarms = 0, profit = 0;
    for (let t = 0; t < N; t++) {
      const eps = S.sigma * gauss();
      if (remaining > 0) {
        const P = r.Pn + eps; prices.push(P); war.push(true); profit += (P - S.c) * r.qn; remaining--;
      } else {
        const P = r.Pm + eps; prices.push(P); war.push(false); profit += (P - S.c) * r.qc;
        if (P < trigger) { alarms++; remaining = S.Tp; }
      }
    }
    sim = { prices, war, alarms, avg: profit / N, trigger, ideal: r.pic, Pm: r.Pm, Pn: r.Pn };
    paintSim();
  }
  function paintSim() {
    if (!sim) return;
    const res = lineChart({
      fns: [
        { f: (x) => sim.prices[Math.max(0, Math.min(59, Math.round(x)))], cls: "line" },
        { f: () => sim.trigger, cls: "line3" },
        { f: () => sim.Pm, cls: "line4" },
        { f: () => sim.Pn, cls: "line2" },
      ],
      lo: 0, hi: 59, samples: 59, xlabel: T("期", "period"), uid: "cs2",
    });
    $("cs-chart2").innerHTML = chartBlock(res, [
      ["var(--orange)", T("观察到的价格", "observed price")],
      ["var(--red)", T("触发线", "trigger")],
      ["var(--green)", T("卡特尔价", "cartel price")],
      ["var(--blue)", T("古诺价", "Cournot price")],
    ]);
    const share = sim.war.filter(Boolean).length / sim.war.length;
    $("cs-simstats").style.display = "";
    $("cs-war").textContent = (share * 100).toFixed(0) + "%";
    $("cs-alarms").textContent = String(sim.alarms);
    $("cs-avg").textContent = f1(sim.avg) + " / " + f1(sim.ideal) + " (" + (100 * sim.avg / sim.ideal).toFixed(0) + "%)";
    const pFalse = S.sigma > 0 ? normCdf(-S.k) : 0;
    $("cs-simnote").innerHTML = S.sigma === 0
      ? T("σ = 0：价格永远等于卡特尔价，触发线永远碰不到——没有噪声就没有误触。把 σ 调大再试。", "σ = 0: the price always equals the cartel price and the trigger is never hit — no noise, no false alarms. Raise σ and try again.")
      : T("没有人作弊，但每个合作期价格跌破触发线的概率约 " + (pFalse * 100).toFixed(1) + "%（k = " + S.k + " 个 σ）。理论上价格战占比约 " + (100 * S.Tp / (1 / pFalse + S.Tp)).toFixed(0) + "%——这是让威胁可信必须付的代价。k 越大误触越少，但作弊者越容易藏进噪声。",
          "Nobody cheats, yet each cooperative period the price falls below the trigger with probability about " + (pFalse * 100).toFixed(1) + "% (k = " + S.k + " σ). In theory about " + (100 * S.Tp / (1 / pFalse + S.Tp)).toFixed(0) + "% of periods end up in price wars — the cost of keeping the threat credible. A larger k means fewer false alarms, but a cheater can hide in the noise more easily.");
  }
  function normCdf(z) { const t = 1 / (1 + 0.2316419 * Math.abs(z)); const d = 0.3989423 * Math.exp(-z * z / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z >= 0 ? 1 - p : p; }

  // ---- 面板 3：宽恕制度 ----
  function paintLen() {
    const r = core(S.n, S.a, S.c, S.L);
    const Vc = r.pic / (1 - S.delta), Vn = r.pin / (1 - S.delta);
    const F = S.fineMult * r.pic;
    // 行 = 你（守口 / 坦白），列 = 其他成员（守口 / 坦白）；收益为你的现值
    const stayStay = Vc - S.p * F;
    const stayConf = Vn - F;
    const confStay = S.len ? Vn : Vn - F;
    const confConf = S.len ? Vn - F / 2 : Vn - F;
    const m = [[stayStay, stayConf], [confStay, confConf]];
    // 最优反应（对称博弈，列玩家的收益是转置）
    const br = [[false, false], [false, false]];
    for (let col = 0; col < 2; col++) { const best = Math.max(m[0][col], m[1][col]); for (let row = 0; row < 2; row++) if (m[row][col] >= best - 1e-9) br[row][col] = true; }
    const ne = [];
    for (let row = 0; row < 2; row++) for (let col = 0; col < 2; col++) if (br[row][col] && br[col][row]) ne.push([row, col]);
    const names = [T("守口如瓶", "Stay silent"), T("坦白", "Confess")];
    const cell = (row, col) => {
      const isNe = ne.some(([x, y]) => x === row && y === col);
      return "<td class=\"" + (isNe ? "hl" : "") + (br[row][col] ? " br" : "") + "\"><span class=\"p1\">" + f1(m[row][col]) + "</span>, <span class=\"p2\">" + f1(m[col][row]) + "</span></td>";
    };
    $("cs-lenmat").innerHTML = "<table class=\"pm\"><tr><th></th><th>" + T("对方：", "Other: ") + names[0] + "</th><th>" + T("对方：", "Other: ") + names[1] + "</th></tr>" +
      "<tr><th>" + T("你：", "You: ") + names[0] + "</th>" + cell(0, 0) + cell(0, 1) + "</tr>" +
      "<tr><th>" + T("你：", "You: ") + names[1] + "</th>" + cell(1, 0) + cell(1, 1) + "</tr></table>";
    const lines = [];
    lines.push("<div>" + T("卡特尔现值 V_c = π_c/(1−δ) = ", "Cartel value V_c = π_c/(1−δ) = ") + f1(Vc) + T("；古诺现值 V_n = ", "; Cournot value V_n = ") + f1(Vn) + T("；罚款 F = ", "; fine F = ") + f1(F) + T("；期望罚款 p·F = ", "; expected fine p·F = ") + f1(S.p * F) + "</div>");
    const confessDominant = br[1][0] && br[1][1] && !(br[0][0] && br[0][1]);
    if (!S.len) {
      lines.push("<div class=\"ok\">" + T("无宽恕：坦白只会把自己也送进罚单，守口如瓶是最优反应，(守口, 守口) 是均衡——卡特尔在法律面前反而团结。", "No leniency: confessing only puts you on the fine list too; staying silent is the best response and (silent, silent) is an equilibrium — the cartel closes ranks.") + "</div>");
    } else if (confessDominant) {
      lines.push("<div class=\"bad\">" + T("有宽恕且 p·F > V_c − V_n：坦白成了占优策略——这就是一个囚徒困境，(坦白, 坦白) 是唯一均衡，卡特尔自己瓦解。", "Leniency on and p·F > V_c − V_n: confessing is a dominant strategy — a prisoner's dilemma; (confess, confess) is the unique equilibrium and the cartel unravels itself.") + "</div>");
    } else {
      lines.push("<div class=\"warn\">" + T("有宽恕：若对方坦白，你也必须抢着坦白（−F/2 好过 −F）；但对方守口时守口仍更好——两个均衡并存。把 p 或 F 调高，让 p·F 超过 V_c − V_n = " + f1(Vc - Vn) + "，坦白就变成占优策略。", "Leniency on: if the other confesses you must race to confess too (−F/2 beats −F); but if the other stays silent, silence is still better — two equilibria coexist. Raise p or F until p·F exceeds V_c − V_n = " + f1(Vc - Vn) + ", and confessing becomes dominant.") + "</div>");
    }
    $("cs-lenlog").innerHTML = lines.join("");
  }

  function paintAll() { paintCore(); paintLen(); if (sim) runSim(); }

  // ---- 事件 ----
  const bind = (id, key, fmt, after) => {
    $(id).addEventListener("input", (e) => {
      S[key] = +e.target.value;
      if (key === "c" && S.c >= S.a) { S.c = S.a - 10; e.target.value = S.c; }
      if (key === "a" && S.a <= S.c) { S.a = S.c + 10; e.target.value = S.a; }
      $(id + "-v").textContent = fmt(S[key]);
      after();
    });
  };
  bind("cs-n", "n", String, paintAll);
  bind("cs-a", "a", String, paintAll);
  bind("cs-c", "c", String, paintAll);
  bind("cs-d", "delta", f2, paintAll);
  bind("cs-s", "sigma", String, () => { if (sim) runSim(); });
  bind("cs-l", "L", String, paintAll);
  bind("cs-k", "k", String, () => { if (sim) runSim(); });
  bind("cs-t", "Tp", String, () => { if (sim) runSim(); });
  bind("cs-f", "fineMult", String, paintLen);
  bind("cs-p", "p", f2, paintLen);
  $("cs-run").addEventListener("click", runSim);
  root.querySelectorAll("#cs-len button").forEach((b) => b.addEventListener("click", () => {
    S.len = b.dataset.v === "1";
    root.querySelectorAll("#cs-len button").forEach((x) => x.classList.toggle("on", x === b));
    paintLen();
  }));

  paintCore();
  paintLen();
}
