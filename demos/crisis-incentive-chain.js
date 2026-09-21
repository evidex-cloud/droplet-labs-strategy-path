// 交互演示：激励链（The incentive chain）——把 2008 拆成五个首尾相连的博弈：
// 放贷方（给定留存比例 r 与按量计酬，选择审查努力）→ 资产池（坏贷款占比）→ 评级机构（发行方付费、n 家竞争、
// 视野 δ 决定声誉价值，选择诚实还是虚高）→ 投资者（依赖评级/监管资本规则）→ 融资（回购折扣与挤兑概率，
// 戴蒙德–迪布维格式阈值）。每个环节都真算；改任何一个滑块，看系统损失怎么沿着链条传下去。
import { lineChart, chartBlock } from "./_chart.js";

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const sigmoid = (x) => 1 / (1 + Math.exp(-x));

// 模型常数（示意性校准，量级参考 2006–2009 次贷池的经验范围，不是估计值）
const B0 = 0.30;      // 完全不审查时坏贷款占比
const B1 = 0.05;      // 全力审查时坏贷款占比
const K = 0.012;      // 审查成本系数：c(e) = K(e²/2 + e³/3)
const LGD_TRUE = 0.60; // 房价真的跌了以后每笔坏贷款的损失率
const Q_DETECT = 0.4;  // 虚高评级在泡沫破裂后被识破、声誉受损的概率
const ASSET_SHARE = 0.25; // 结构化产品在银行资产中的占比

export function compute(p) {
  // p: { r, issuerPays, n, delta, g, L, regReliance, bailout, clawbacks, sameModel }
  // ① 放贷方：预期房价涨幅 g 越高，放贷方“感知”的损失率越低（涨价能覆盖违约）
  const lgdPerceived = clamp(0.5 - 2.5 * p.g, 0.12, 0.6);
  const rEff = clamp(p.r + (p.clawbacks ? 0.05 : 0), 0, 1);
  const A = rEff * (B0 - B1) * lgdPerceived;             // 多审查一单位的边际私人收益
  // FOC：A = K(e + e²) → e = (−1 + sqrt(1 + 4A/K)) / 2
  const e = clamp((-1 + Math.sqrt(1 + (4 * A) / K)) / 2, 0, 1);
  const bTrue = B0 - (B0 - B1) * e;                       // 真实坏贷款占比
  // ③ 评级机构：虚高的收费收益 vs 声誉成本
  const gain = p.issuerPays ? 1 + 0.5 * (p.n - 1) : 0.3;  // 发行方付费 + 更多竞争 → 评级选购 → 虚高更值钱
  const repValue = (p.delta / (1 - p.delta)) / p.n;       // 未来市场份额的折现值
  const repCost = Q_DETECT * repValue;
  const inflateChoice = clamp(1 - repCost / gain, 0, 1);  // 有意虚高的强度
  const modelErr = clamp(3 * p.g, -0.3, 0.45);            // 模型把房价外推写进了假设（诚实的错）
  const bRated = clamp(bTrue * (1 - modelErr) * (1 - 0.7 * inflateChoice), 0.005, 0.6);
  const inflation = clamp(1 - bRated / bTrue, -0.5, 1);   // 评级虚高 = 评级低估违约的比例
  // ④ 投资者：监管依赖 → 照单全收；否则自己看一半
  const bPerceived = p.regReliance ? bRated : 0.5 * bRated + 0.5 * bTrue;
  const lossPerceived = bPerceived * lgdPerceived;        // 买入时以为的损失
  const lossTrue = bTrue * LGD_TRUE;                       // 房价下跌后的真实损失
  const volume = 100 * clamp(1 - 2 * lossPerceived, 0.3, 1); // 看起来越安全，买得越多
  const surprise = Math.max(0, lossTrue - lossPerceived);
  const investorLoss = volume * surprise;
  // ⑤ 融资：不透明度 → 回购折扣；杠杆 × 意外损失 → 挤兑阈值
  const opacity = clamp(Math.max(0, inflation) + Math.max(0, modelErr) + (p.sameModel ? 0.1 : 0), 0, 1.2);
  const haircut = 0.02 + 0.3 * opacity;
  const lEff = p.L * (p.bailout ? 1.3 : 1) * (p.clawbacks ? 0.85 : 1);
  const x = lEff * ASSET_SHARE * (surprise + 0.5 * haircut);
  const tail = p.sameModel ? 1.4 : 1;
  const runProb = clamp(sigmoid(4 * (x * (p.sameModel ? 1.15 : 1) - 1.3)), 0.01, 0.99);
  const fireSale = runProb * volume * (0.10 + 0.005 * lEff) * tail;
  const taxpayer = p.bailout ? runProb * volume * 0.12 : 0;
  const total = investorLoss + fireSale + taxpayer;
  return { e, bTrue, bRated, inflation, inflateChoice, modelErr, lgdPerceived, volume, lossPerceived, lossTrue, surprise, investorLoss, haircut, lEff, runProb, fireSale, taxpayer, total, gain, repCost };
}

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  const p = { r: 0.05, issuerPays: true, n: 3, delta: 0.9, g: 0.08, L: 30, regReliance: true, bailout: false, clawbacks: false, sameModel: false };

  const pct = (x, d = 0) => (100 * x).toFixed(d) + "%";
  const stageNames = [
    T("① 放贷方", "① Originator"),
    T("② 资产池", "② Loan pool"),
    T("③ 评级机构", "③ Rating agency"),
    T("④ 投资者", "④ Investors"),
    T("⑤ 融资/回购", "⑤ Funding / repo"),
  ];

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🔗 激励链：五个小博弈怎么串成一场危机", "🔗 The incentive chain: how five small games add up to a crisis")}</div>

      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("放贷方的风险留存比例 r（卖出贷款后自己还留多少）=", "Originator risk retention r (share kept after selling the loans) =")} <b id="cic-r-v">${pct(p.r)}</b></label>
          <input class="demo-slider" type="range" min="0" max="0.30" step="0.01" value="${p.r}" id="cic-r" />
          <label class="demo-label">${T("评级机构数量 n =", "Number of rating agencies n =")} <b id="cic-n-v">${p.n}</b></label>
          <input class="demo-slider" type="range" min="1" max="6" step="1" value="${p.n}" id="cic-n" />
          <label class="demo-label">${T("评级机构的视野 δ（越接近 1 越看重明天的声誉）=", "Rating agency horizon δ (closer to 1 = cares more about tomorrow's reputation) =")} <b id="cic-d-v">${p.delta.toFixed(2)}</b></label>
          <input class="demo-slider" type="range" min="0.50" max="0.98" step="0.01" value="${p.delta}" id="cic-d" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("房价预期 g（大家以为每年还会涨多少）=", "House-price expectation g (what everyone assumes prices rise per year) =")} <b id="cic-g-v">${pct(p.g)}</b></label>
          <input class="demo-slider" type="range" min="-0.05" max="0.15" step="0.01" value="${p.g}" id="cic-g" />
          <label class="demo-label">${T("银行杠杆 L（资产 / 自有资本）=", "Bank leverage L (assets / equity) =")} <b id="cic-L-v">${p.L}</b></label>
          <input class="demo-slider" type="range" min="5" max="40" step="1" value="${p.L}" id="cic-L" />
          <label class="demo-label">${T("谁付评级费", "Who pays the rater")}</label>
          <div class="demo-seg" id="cic-pay">
            <button class="on" data-v="1">${T("发行方付费", "Issuer pays")}</button>
            <button data-v="0">${T("投资者付费", "Investor pays")}</button>
          </div>
        </div>
      </div>

      <div class="demo-block">
        <label class="demo-label">${T("制度开关", "Institutional toggles")}</label>
        <div class="demo-btns">
          <button class="demo-btn active" id="cic-reg">${T("投资者依赖评级（监管资本规则）", "Investors rely on ratings (regulatory capital rules)")}</button>
          <button class="demo-btn" id="cic-bail">${T("预期会有救助", "Bailout expected")}</button>
          <button class="demo-btn" id="cic-claw">${T("薪酬追回 / 递延", "Clawbacks / deferred pay")}</button>
          <button class="demo-btn" id="cic-same">${T("所有人用同一个模型", "Same model everywhere")}</button>
        </div>
      </div>

      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("链条：每一环的健康度", "The chain: health of each link")}</label>
          <div class="stages" id="cic-chain"></div>
          <div class="demo-meta" id="cic-chain-note"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("资产池里的 100 笔贷款", "The 100 loans in the pool")}</label>
          <div class="strip" id="cic-strip"></div>
          <div class="demo-meta">${T("红 = 会违约、评级也承认；青 = 会违约、但评级说是安全的；绿 = 正常还款。", "Red = will default and the rating admits it; teal = will default but is rated safe; green = pays.")}</div>
          <div id="cic-bars"></div>
        </div>
      </div>

      <div class="stat-row">
        <div class="stat"><div class="k">${T("真实违约率", "True default rate")}</div><div class="v" id="cic-s-def">–</div></div>
        <div class="stat"><div class="k">${T("评级虚高（低估违约的比例）", "Rating inflation (defaults understated by)")}</div><div class="v" id="cic-s-inf">–</div></div>
        <div class="stat"><div class="k">${T("挤兑概率", "Run probability")}</div><div class="v" id="cic-s-run">–</div></div>
        <div class="stat"><div class="k">${T("系统总损失（每 100 单位面值）", "Total system loss (per 100 face value)")}</div><div class="v acc" id="cic-s-tot">–</div></div>
      </div>

      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("系统损失 vs 留存比例 r（其它参数不变）", "System loss vs retention r (everything else fixed)")}</label>
          <div id="cic-chart-r"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("系统损失 vs 杠杆 L（其它参数不变）", "System loss vs leverage L (everything else fixed)")}</label>
          <div id="cic-chart-L"></div>
        </div>
      </div>

      <div class="demo-log" id="cic-log"></div>

      <p class="demo-tip">${T(
        "先把留存比例拖到 0，看审查努力塌到 0、资产池里的红格子涨到 30 个；再拖到 5%（多德–弗兰克法案的数字），看它只恢复了一点点——曲线在 5% 附近很平。然后把“谁付评级费”留在发行方、把 n 加到 6、δ 降到 0.7，看青色格子（评级说安全、其实会违约）怎么变多。最后点亮“预期会有救助”，看杠杆替你把剩下的事做完：挤兑概率跳上去，纳税人那一栏出现。危机是六个小激励失灵的乘积，不是一个坏人的作品。",
        "Drag retention to 0 and watch screening effort collapse and the red cells climb to 30; then move it to 5% (the Dodd-Frank number) and notice how little recovers — the loss curve is nearly flat around 5%. Leave “issuer pays” on, push n to 6 and δ down to 0.7, and watch the teal cells (rated safe, will default) multiply. Finally switch on “bailout expected” and let leverage do the rest: run probability jumps and a taxpayer bar appears. The crisis is the product of six small incentive failures, not the work of one villain."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector(id);

  function pill(ok, warn) {
    const cls = ok ? "ok" : "bad";
    const txt = ok ? T("健康", "OK") : warn ? T("失灵", "Failing") : T("危险", "Danger");
    return `<span class="pill ${cls}">${txt}</span>`;
  }

  function paintChain(s) {
    const rows = [
      { name: stageNames[0], val: s.e, ok: s.e >= 0.5, label: T("审查努力", "screening effort") },
      { name: stageNames[1], val: s.bTrue / B0, ok: s.bTrue <= 0.12, label: T("坏贷款占比 ", "bad-loan share ") + pct(s.bTrue) },
      { name: stageNames[2], val: Math.max(0, s.inflation), ok: s.inflation <= 0.15, label: T("评级虚高", "rating inflation") },
      { name: stageNames[3], val: clamp(s.investorLoss / 30, 0, 1), ok: s.investorLoss <= 5, label: T("投资者损失 ", "investor loss ") + s.investorLoss.toFixed(1) },
      { name: stageNames[4], val: s.runProb, ok: s.runProb <= 0.3, label: T("挤兑概率", "run probability") },
    ];
    $("#cic-chain").innerHTML = rows.map((r) => `
      <div class="stage-bar">
        <div class="lab">${r.name}</div>
        <div class="track"><div class="fill" style="width:${(100 * clamp(r.val, 0, 1)).toFixed(1)}%;background:${r.ok ? "var(--green)" : "var(--red)"}"></div></div>
        <div class="val">${pill(r.ok, true)}</div>
      </div>`).join("");
    $("#cic-chain-note").innerHTML = rows.map((r) => `${r.name}${T("：", ": ")}${r.label}`).join(T("　·　", " · "));
  }

  function paintStrip(s) {
    const nRated = Math.round(100 * Math.min(s.bRated, s.bTrue));
    const nTrue = Math.round(100 * s.bTrue);
    let html = "";
    for (let i = 0; i < 100; i++) {
      const cls = i < nRated ? "lose" : i < nTrue ? "on" : "win";
      html += `<span class="strip-cell ${cls}"></span>`;
    }
    $("#cic-strip").innerHTML = html;
    const mx = Math.max(30, s.total);
    const bar = (lab, v, color) => `<div class="bar2"><div class="lab">${lab}</div><div class="track"><div class="fill" style="width:${(100 * clamp(v / mx, 0, 1)).toFixed(1)}%;background:${color}"></div></div><div class="val">${v.toFixed(1)}</div></div>`;
    $("#cic-bars").innerHTML =
      bar(T("投资者损失", "Investor loss"), s.investorLoss, "var(--blue)") +
      bar(T("挤兑/抛售", "Run / fire sale"), s.fireSale, "var(--red)") +
      bar(T("纳税人", "Taxpayer"), s.taxpayer, "var(--orange)");
  }

  function paintStats(s) {
    const set = (id, v, cls) => { const el = $(id); el.textContent = v; el.className = "v" + (cls ? " " + cls : ""); };
    set("#cic-s-def", pct(s.bTrue, 1), s.bTrue > 0.15 ? "neg" : "pos");
    set("#cic-s-inf", pct(Math.max(0, s.inflation), 0), s.inflation > 0.15 ? "neg" : "pos");
    set("#cic-s-run", pct(s.runProb, 0), s.runProb > 0.3 ? "neg" : "pos");
    set("#cic-s-tot", s.total.toFixed(1), "acc");
  }

  function paintCharts() {
    const fR = (r) => compute({ ...p, r }).total;
    const fL = (L) => compute({ ...p, L }).total;
    const fRhonest = (r) => compute({ ...p, r, issuerPays: false, regReliance: false }).total;
    const resR = lineChart({ fns: [{ f: fR, cls: "line" }, { f: fRhonest, cls: "line2" }], lo: 0, hi: 0.30, xlabel: T("留存比例 r", "retention r"), markerX: p.r, markerLabel: T("当前", "now"), forceZero: true, uid: "cicr", H: 220 });
    $("#cic-chart-r").innerHTML = chartBlock(resR, [["var(--orange)", T("当前制度下的总损失", "total loss, current rules")], ["var(--blue)", T("若投资者付费且不依赖评级", "if investor-pays and no ratings reliance")]]);
    const fLnb = (L) => compute({ ...p, L, bailout: !p.bailout }).total;
    const resL = lineChart({ fns: [{ f: fL, cls: "line" }, { f: fLnb, cls: "line3" }], lo: 5, hi: 40, xlabel: T("杠杆 L", "leverage L"), markerX: p.L, markerLabel: T("当前", "now"), forceZero: true, uid: "cicl", H: 220 });
    $("#cic-chart-L").innerHTML = chartBlock(resL, [["var(--orange)", T("当前设置", "current setting")], ["var(--red)", p.bailout ? T("若不预期救助", "if no bailout expected") : T("若预期救助", "if bailout expected")]]);
  }

  function paintLog(s) {
    const lines = [];
    lines.push(`<div>${T("① 放贷方留 ", "① The originator keeps ")}<b>${pct(p.r + (p.clawbacks ? 0.05 : 0))}</b>${T(" 的风险，感知损失率 ", " of the risk and perceives a loss-given-default of ")}<b>${pct(s.lgdPerceived)}</b>${T("（房价预期越高，坏账看起来越无害）→ 审查努力 ", " (the higher the price expectation, the more harmless a bad loan looks) → screening effort ")}<b>${s.e.toFixed(2)}</b>${T("，坏贷款占比 ", ", bad-loan share ")}<b>${pct(s.bTrue, 1)}</b>${T("。", ".")}</div>`);
    lines.push(`<div class="${s.inflateChoice > 0.05 ? "bad" : "ok"}">${T("③ 评级机构：虚高的收费收益 ", "③ Rating agency: fee gain from inflating ")}<b>${s.gain.toFixed(2)}</b>${T(" vs 声誉成本 ", " vs reputation cost ")}<b>${s.repCost.toFixed(2)}</b>${T("（= 被识破概率 × δ/(1−δ) ÷ n）→ 有意虚高强度 ", " (= detection probability × δ/(1−δ) ÷ n) → deliberate inflation ")}<b>${s.inflateChoice.toFixed(2)}</b>${T("；模型误差（把 g 外推进假设）", "; model error (extrapolating g into the assumptions) ")}<b>${(100 * s.modelErr).toFixed(0)}%</b>${T("。评级显示的违约率 ", ". Rated default rate ")}<b>${pct(s.bRated, 1)}</b>${T("，真实 ", ", true ")}<b>${pct(s.bTrue, 1)}</b>${T("。", ".")}</div>`);
    lines.push(`<div>${T("④ 投资者以为的损失 ", "④ Investors' perceived loss ")}<b>${pct(s.lossPerceived, 1)}</b>${T("，真实损失 ", ", true loss ")}<b>${pct(s.lossTrue, 1)}</b>${T("，于是买了 ", ", so they bought ")}<b>${s.volume.toFixed(0)}</b>${T(" 单位，意外损失 ", " units and were surprised by ")}<b>${s.investorLoss.toFixed(1)}</b>${T("。", ".")}</div>`);
    lines.push(`<div class="${s.runProb > 0.3 ? "bad" : "ok"}">${T("⑤ 不透明 → 回购折扣 ", "⑤ Opacity → repo haircut ")}<b>${pct(s.haircut)}</b>${T("；有效杠杆 ", "; effective leverage ")}<b>${s.lEff.toFixed(0)}</b>${T("；意外损失 × 杠杆 越过资本阈值的程度决定挤兑概率 ", "; how far surprise × leverage crosses the equity threshold sets the run probability ")}<b>${pct(s.runProb)}</b>${T("。抛售损失 ", ". Fire-sale loss ")}<b>${s.fireSale.toFixed(1)}</b>${p.bailout ? T("，纳税人承担 ", ", taxpayers absorb ") + "<b>" + s.taxpayer.toFixed(1) + "</b>" : ""}${T("。", ".")}</div>`);
    $("#cic-log").innerHTML = lines.join("");
  }

  function paint() {
    const s = compute(p);
    paintChain(s); paintStrip(s); paintStats(s); paintCharts(); paintLog(s);
  }

  $("#cic-r").addEventListener("input", (e) => { p.r = +e.target.value; $("#cic-r-v").textContent = pct(p.r); paint(); });
  $("#cic-n").addEventListener("input", (e) => { p.n = +e.target.value; $("#cic-n-v").textContent = p.n; paint(); });
  $("#cic-d").addEventListener("input", (e) => { p.delta = +e.target.value; $("#cic-d-v").textContent = p.delta.toFixed(2); paint(); });
  $("#cic-g").addEventListener("input", (e) => { p.g = +e.target.value; $("#cic-g-v").textContent = pct(p.g); paint(); });
  $("#cic-L").addEventListener("input", (e) => { p.L = +e.target.value; $("#cic-L-v").textContent = p.L; paint(); });
  root.querySelectorAll("#cic-pay button").forEach((b) => b.addEventListener("click", () => {
    p.issuerPays = b.dataset.v === "1";
    root.querySelectorAll("#cic-pay button").forEach((x) => x.classList.toggle("on", x === b));
    paint();
  }));
  const toggle = (id, key) => $(id).addEventListener("click", () => { p[key] = !p[key]; $(id).classList.toggle("active", p[key]); paint(); });
  toggle("#cic-reg", "regReliance");
  toggle("#cic-bail", "bailout");
  toggle("#cic-claw", "clawbacks");
  toggle("#cic-same", "sameModel");
  paint();
}
