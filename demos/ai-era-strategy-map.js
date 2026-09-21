// 交互演示：AI 时代的创业压力测试——选一个原型，分配你的价值构成（信息不对称 / 信任声誉 / 分销 / 数据回路 / 监管 / 判断），
// 设定环境（提供者包络能力、客户侧代理采用率、对手复制速度、监管壁垒），计算：不对称塌缩冲击、包络后的加入价值、
// 重复博弈信任资产、可竞争性对利润率的压力；输出冲击前后护城河剖面、统计行、5 年三情景加入价值曲线、叙事日志、
// 六种原型的比较排名，以及“什么会改变我的结论”（有限差分敏感度）。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // 六项价值构成
  const COMP = [
    { k: "info", name: T("信息不对称", "Info asymmetry"), color: "var(--blue)", r0: 0.9 },
    { k: "trust", name: T("信任 / 声誉", "Trust / reputation"), color: "var(--orange)", r0: 0.25 },
    { k: "dist", name: T("分销 / 网络", "Distribution"), color: "var(--muted)", r0: 0.5 },
    { k: "data", name: T("数据回路", "Data loop"), color: "var(--green)", r0: 0.4 },
    { k: "reg", name: T("监管许可", "Regulation"), color: "var(--red)", r0: 0.1 },
    { k: "judg", name: T("判断", "Judgment"), color: "var(--orange-ink)", r0: 0.3 },
  ];
  // 原型预设：六项分配（合计 100）
  const ARCH = {
    wrapper: { name: T("薄封装", "Wrapper"), w: [70, 5, 10, 10, 0, 5] },
    vertical: { name: T("垂直工作流", "Vertical workflow"), w: [20, 30, 10, 20, 10, 10] },
    marketplace: { name: T("市场", "Marketplace"), w: [10, 30, 40, 10, 0, 10] },
    infra: { name: T("基础设施", "Infrastructure"), w: [15, 15, 25, 15, 10, 20] },
    consumer: { name: T("消费应用", "Consumer app"), w: [35, 10, 35, 15, 0, 5] },
    services: { name: T("服务型公司", "Services firm"), w: [25, 35, 5, 5, 10, 20] },
  };

  let arch = "vertical";
  let w = [...ARCH.vertical.w];
  let env = { E: 0.5, a: 0.5, D: 60, R: 0.3 };
  let mode = "single";

  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const f1 = (x) => x.toFixed(1);
  const pct = (x) => Math.round(x * 100) + "%";

  // —— 核心模型 ——
  // 输入：分配 w（任意正数，内部归一到 100）、环境 e、时间 t（年，用于曲线）
  function model(wv, e, t) {
    t = t || 0;
    const sum = wv.reduce((s, x) => s + x, 0) || 1;
    const v = wv.map((x) => (x / sum) * 100);
    const c = 1 - clamp(e.D, 1, 365) / 365; // 复制速度因子：1 = 瞬时复制
    const a = e.a, E = e.E, R = e.R;
    // (1) 不对称塌缩冲击 + 稀缺性重定价
    const after = [
      v[0] * (1 - 0.8 * a),                                  // 信息租被代理拿走
      v[1] * (1 + 0.6 * c + 0.3 * a) * Math.pow(1 + 0.06 + 0.12 * c, t), // 信任：复制越快越值钱，随重复博弈累积
      v[2] * (1 - 0.4 * a),                                  // 多归属代理削弱单归属瓶颈
      v[3] * (1 + 0.08 * t) * (1 - 0.3 * c),                 // 数据回路：慢慢累积，但快速复制侵蚀
      v[4] * (0.5 + R),                                      // 监管壁垒放大监管构成
      v[5] * (1 + 0.2 * a),                                  // 判断的相对稀缺性上升
    ];
    // (2) 包络：提供者复制比例 r_k = r0 × 2E（截断到 [0,1]），监管与判断额外受壁垒保护
    const r = COMP.map((cpt, i) => {
      let rk = cpt.r0 * 2 * E;
      if (i === 4) rk *= (1 - R);
      return clamp(rk, 0, 1);
    });
    const AVparts = after.map((x, i) => x * (1 - r[i]));
    const AV = AVparts.reduce((s, x) => s + x, 0);
    const AV0 = v.reduce((s, x, i) => s + x * (1 - r[i]), 0);
    const total0 = 100, total1 = after.reduce((s, x) => s + x, 0);
    // (3) 信任资产存量（5 年后）
    const trustStock5 = v[1] * (1 + 0.6 * c + 0.3 * a) * Math.pow(1 + 0.06 + 0.12 * c, 5);
    // (4) 利润率指数：伯特兰压力（代理 × 信息份额）与开放权重竞争边缘（复制速度，信任/监管份额可抵御）
    const sInfo = v[0] / 100, sShield = (v[1] + v[4]) / 100;
    const fringe = 0.5 + 0.5 * c;
    const margin = 0.40 * (1 - 0.7 * a * sInfo) * (1 - 0.5 * fringe * (1 - sShield) * (1 - 0.5 * R));
    return { v, after, r, AVparts, AV, AV0, total0, total1, trustStock5, margin, c };
  }
  const AVat = (wv, e, t) => model(wv, e, t).AV;

  // —— 页面骨架 ——
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧭 AI 时代压力测试：你的价值从哪来，AI 会拿走哪一块", "🧭 The AI-era stress test: where your value comes from, and which piece AI takes")}</div>
      <div class="demo-block">
        <div class="demo-row" style="justify-content:space-between;flex-wrap:wrap;gap:10px">
          <div>
            <label class="demo-label">${T("原型（点选后自动填入一组价值分配，可再手动调）", "Archetype (fills in a value allocation you can then edit)")}</label>
            <div class="demo-btns" id="aes-arch">${Object.entries(ARCH).map(([k, p]) => `<button class="demo-btn ${k === arch ? "active" : ""}" data-arch="${k}">${p.name}</button>`).join("")}</div>
          </div>
          <div class="demo-seg" id="aes-mode"><button class="on" data-mode="single">${T("单个原型", "One venture")}</button><button data-mode="compare">${T("比较六种原型", "Compare archetypes")}</button></div>
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("你的价值从哪来（六项归一到 100%）", "Where your value comes from (six shares normalized to 100%)")}</label>
          <div id="aes-alloc"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("环境", "Environment")}</label>
          <div class="demo-label">${T("基础模型提供者的包络能力", "Provider's ability to envelop you")} <b id="aes-E-v"></b></div>
          <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${env.E}" id="aes-E" />
          <div class="demo-label">${T("客户侧代理采用率", "Customer-side agent adoption")} <b id="aes-a-v"></b></div>
          <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${env.a}" id="aes-a" />
          <div class="demo-label">${T("对手复制你的速度（天）", "Rival copying speed (days)")} <b id="aes-D-v"></b></div>
          <input class="demo-slider" type="range" min="1" max="365" step="1" value="${env.D}" id="aes-D" />
          <div class="demo-label">${T("监管壁垒", "Regulatory barrier")} <b id="aes-R-v"></b></div>
          <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${env.R}" id="aes-R" />
        </div>
      </div>
      <div id="aes-single">
        <div class="demo-block">
          <label class="demo-label">${T("护城河剖面：冲击前（虚线框）vs 冲击后（实心），实心里的深色部分 = 包络后仍属于你的加入价值", "Moat profile: before the shock (dashed) vs after (solid); the darker part of each solid bar = added value that survives envelopment")}</label>
          <div id="aes-bars"></div>
          <div class="stat-row" id="aes-stats"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("未来 5 年的加入价值：三种情景", "Added value over 5 years: three scenarios")}</label>
          <div id="aes-chart"></div>
        </div>
        <div class="demo-grid">
          <div class="demo-block"><label class="demo-label">${T("推理日志（每条结论标注驱动它的阶段）", "Reasoning log (each conclusion names the stage that drives it)")}</label><div class="demo-log" id="aes-log"></div></div>
          <div class="demo-block"><label class="demo-label">${T("什么会改变我的结论（有限差分敏感度）", "What would change my mind (finite-difference sensitivity)")}</label><div class="demo-log" id="aes-sens"></div></div>
        </div>
      </div>
      <div id="aes-compare" style="display:none">
        <div class="demo-block">
          <label class="demo-label">${T("同一环境下六种原型的排名", "Six archetypes ranked in the same environment")}</label>
          <div id="aes-table"></div>
          <div class="demo-log" id="aes-cmp-log"></div>
        </div>
      </div>
      <p class="demo-tip">${T(
        "先把价值几乎全放到<strong>信息不对称</strong>上，再把“客户侧代理采用率”推高——看护城河剖面被掏空、加入价值曲线往下掉。然后把同样的价值搬到<strong>信任 / 声誉</strong>上，并把复制速度调到几天：加入价值反而<strong>上升</strong>。当说话免费时，能证明的能力就是生意本身。再切到“比较六种原型”，看封装塌、信任与监管重的玩法站住。",
        "First put nearly all your value on <strong>information asymmetry</strong> and push customer-side agent adoption up — watch the moat profile hollow out and the added-value curve fall. Then move the same value into <strong>trust / reputation</strong> and set copying speed to a few days: added value <strong>rises</strong>. When talk is free, the ability to prove things is the business. Then switch to “Compare archetypes” to see wrappers collapse while trust- and regulation-heavy plays hold."
      )}</p>
    </div>`;

  // —— 分配滑块 ——
  function paintAlloc() {
    const box = root.querySelector("#aes-alloc");
    const sum = w.reduce((s, x) => s + x, 0) || 1;
    box.innerHTML = COMP.map((c, i) => `
      <div class="demo-label"><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${c.color};margin-right:6px"></span>${c.name} <b>${Math.round((w[i] / sum) * 100)}%</b></div>
      <input class="demo-slider" type="range" min="0" max="100" step="1" value="${Math.round(w[i])}" data-i="${i}" />`).join("");
    box.querySelectorAll("input").forEach((inp) => inp.addEventListener("input", () => {
      const i = +inp.dataset.i, nv = +inp.value;
      // 归一化：改动一项，其余按比例吸收差额，使合计保持 100
      const others = w.reduce((s, x, j) => s + (j === i ? 0 : x), 0);
      const target = 100 - nv;
      if (others > 0) for (let j = 0; j < w.length; j++) if (j !== i) w[j] = w[j] * target / others;
      else for (let j = 0; j < w.length; j++) if (j !== i) w[j] = target / (w.length - 1);
      w[i] = nv;
      arch = null;
      root.querySelectorAll("[data-arch]").forEach((b) => b.classList.remove("active"));
      // 仅更新数字标签，不重建滑块（避免拖动时失焦）
      const s2 = w.reduce((s, x) => s + x, 0) || 1;
      box.querySelectorAll(".demo-label b").forEach((b, j) => { b.textContent = Math.round((w[j] / s2) * 100) + "%"; });
      box.querySelectorAll("input").forEach((el, j) => { if (j !== i) el.value = Math.round(w[j]); });
      paintOut();
    }));
  }

  // —— 单原型输出 ——
  function paintBars(m) {
    const scale = Math.max(100, ...m.after, ...m.v) * 1.05;
    root.querySelector("#aes-bars").innerHTML = COMP.map((c, i) => {
      const wb = (m.v[i] / scale) * 100, wa = (m.after[i] / scale) * 100, wav = (m.AVparts[i] / scale) * 100;
      return `<div class="bar2"><div class="lab">${c.name}</div><div class="track" style="position:relative">
        <div class="fill" style="position:absolute;left:0;top:0;width:${wa.toFixed(1)}%;background:${c.color};opacity:.35"></div>
        <div class="fill" style="position:absolute;left:0;top:0;width:${wav.toFixed(1)}%;background:${c.color}"></div>
        <div class="fill" style="position:absolute;left:0;top:0;width:${wb.toFixed(1)}%;background:none;border:1.5px dashed var(--ink);box-sizing:border-box;opacity:.5"></div>
      </div><div class="val">${f1(m.v[i])} → ${f1(m.after[i])}</div></div>`;
    }).join("");
  }

  function paintStats(m) {
    const dAV = m.AV - m.AV0;
    root.querySelector("#aes-stats").innerHTML = `
      <div class="stat"><div class="k">${T("冲击后总价值", "Value after the shock")}</div><div class="v ${m.total1 >= 100 ? "pos" : "neg"}">${f1(m.total1)} <span style="font-size:12px;color:var(--muted)">/ 100</span></div></div>
      <div class="stat"><div class="k">${T("包络后的加入价值", "Added value under envelopment")}</div><div class="v acc">${f1(m.AV)}</div></div>
      <div class="stat"><div class="k">${T("冲击对加入价值的影响", "Shock's effect on added value")}</div><div class="v ${dAV >= 0 ? "pos" : "neg"}">${dAV >= 0 ? "+" : ""}${f1(dAV)}</div></div>
      <div class="stat"><div class="k">${T("利润率指数（伯特兰 + 竞争边缘）", "Margin index (Bertrand + fringe)")}</div><div class="v ${m.margin >= 0.25 ? "pos" : "neg"}">${pct(m.margin)}</div></div>
      <div class="stat"><div class="k">${T("5 年后的信任资产", "Trust asset after 5 years")}</div><div class="v acc">${f1(m.trustStock5)}</div></div>`;
  }

  function scenarios() {
    return [
      { label: T("代理慢 · 包络低", "Agents slow · envelopment low"), e: { ...env, a: env.a * 0.5, E: env.E * 0.5 }, cls: "line4", color: "var(--green)" },
      { label: T("代理快 · 包络低", "Agents fast · envelopment low"), e: { ...env, a: clamp(env.a + 0.3, 0, 1), E: env.E * 0.5 }, cls: "line2", color: "var(--blue)" },
      { label: T("代理快 · 包络高", "Agents fast · envelopment high"), e: { ...env, a: clamp(env.a + 0.3, 0, 1), E: clamp(env.E + 0.3, 0, 1) }, cls: "line3", color: "var(--red)" },
    ];
  }
  // 情景曲线：采用率与包络能力随时间爬坡（代理快 = 2 年到位，慢 = 5 年；包络 3 年到位）
  function scenarioAV(sc, t) {
    const fast = sc.e.a > env.a;
    const ramp = clamp(t / (fast ? 2 : 5), 0, 1), rampE = clamp(t / 3, 0, 1);
    return AVat(w, { ...sc.e, a: sc.e.a * ramp + env.a * 0.2 * (1 - ramp), E: sc.e.E * rampE + env.E * 0.3 * (1 - rampE) }, t);
  }

  function paintChart() {
    const scs = scenarios();
    const res = lineChart({ fns: scs.map((sc) => ({ f: (t) => scenarioAV(sc, t), cls: sc.cls })), lo: 0, hi: 5, xlabel: T("年", "years"), forceZero: true, uid: "aes" });
    root.querySelector("#aes-chart").innerHTML = chartBlock(res, scs.map((sc) => [sc.color, sc.label]));
    return scs;
  }

  function paintLog(m, scs) {
    const L = [];
    const sum = m.v;
    const infoLoss = sum[0] - m.after[0];
    L.push(`<div class="${infoLoss > 10 ? "bad" : ""}">${T("不对称塌缩：", "Asymmetry collapse: ")}${T("信息不对称构成从", "the information component falls from")} ${f1(sum[0])} ${T("降到", "to")} ${f1(m.after[0])}${T("（代理采用率 " + pct(env.a) + " 拿走“知道”的租——阶段 11.1 伯特兰、阶段 4.2 柠檬可检测）。", " (agent adoption " + pct(env.a) + " takes the rent on knowing — Stage 11.1 Bertrand, Stage 4.2 lemons become detectable).")}</div>`);
    L.push(`<div class="${m.after[1] > sum[1] ? "ok" : ""}">${T("信任资产：", "Trust asset: ")}${T("复制速度 " + env.D + " 天让验证与声誉构成从", "with copying at " + env.D + " days, verification and reputation move from")} ${f1(sum[1])} ${T("变为", "to")} ${f1(m.after[1])}${T("——谈话越便宜，证明越值钱（阶段 4.4、阶段 3.3）。", " — the cheaper talk gets, the more proof is worth (Stage 4.4, Stage 3.3).")}</div>`);
    const topR = m.r.map((r, i) => ({ r, i })).sort((a, b) => b.r - a.r)[0];
    L.push(`<div class="${m.AV < 40 ? "bad" : "ok"}">${T("包络：", "Envelopment: ")}${T("提供者复制比例最高的构成是", "the component the provider replicates most is")} <b>${COMP[topR.i].name}</b>（r = ${topR.r.toFixed(2)}）${T("；包络后加入价值 = ", "; added value under envelopment = ")}<b>${f1(m.AV)}</b>${T("（阶段 11.5 加入价值、阶段 11.4 包络）。", " (Stage 11.5 added value, Stage 11.4 envelopment).")}</div>`);
    L.push(`<div class="${m.margin < 0.2 ? "bad" : ""}">${T("可竞争性：", "Contestability: ")}${T("利润率指数 " + pct(m.margin) + "——开放权重的竞争边缘（复制因子 " + m.c.toFixed(2) + "）压低利润，信任与监管份额（" + pct((sum[1] + sum[4]) / 100) + "）是抵御（阶段 11.2）。", "margin index " + pct(m.margin) + " — the open-weight fringe (copy factor " + m.c.toFixed(2) + ") compresses margins; trust plus regulation share (" + pct((sum[1] + sum[4]) / 100) + ") is the shield (Stage 11.2).")}</div>`);
    const av5 = scs.map((sc) => scenarioAV(sc, 5));
    L.push(`<div class="${av5[2] < av5[0] * 0.6 ? "warn" : ""}">${T("五年后：", "Five years out: ")}${scs.map((sc, i) => sc.label + " " + f1(av5[i])).join(T("；", "; "))}${T("。差距越大，你的策略越依赖环境而非自己的资产（阶段 8.4 外部视角）。", ". The wider the spread, the more your strategy depends on the environment rather than on your own assets (Stage 8.4 outside view).")}</div>`);
    if (sum[0] > 40) L.push(`<div class="bad">${T("诊断：价值的 " + Math.round(sum[0]) + "% 靠信息不对称——这是最先塌缩的那一块。把它搬到信任、数据回路或判断上再看。", "Diagnosis: " + Math.round(sum[0]) + "% of your value rides on information asymmetry — the first piece to collapse. Move it into trust, data loop or judgment and look again.")}</div>`);
    else if (sum[1] + sum[4] > 45) L.push(`<div class="ok">${T("诊断：价值主要来自信任与监管——代理越普及、复制越快，这类资产越值钱；但要诚实：监管护城河也是寻租场（阶段 12.4）。", "Diagnosis: value rests mainly on trust and regulation — the more agents and the faster copying, the more these assets are worth; but be honest: a regulatory moat is also a rent-seeking arena (Stage 12.4).")}</div>`);
    root.querySelector("#aes-log").innerHTML = L.join("");
  }

  function paintSens(m) {
    // 有限差分：每个滑块推一个“标准步长”，看加入价值变化
    const items = [];
    const steps = [["E", 0.1], ["a", 0.1], ["R", 0.1]];
    for (const [k, h] of steps) {
      const up = { ...env, [k]: clamp(env[k] + h, 0, 1) }, dn = { ...env, [k]: clamp(env[k] - h, 0, 1) };
      const d = (AVat(w, up) - AVat(w, dn)) / ((up[k] - dn[k]) / h || 1);
      items.push({ name: { E: T("包络能力", "Envelopment"), a: T("代理采用率", "Agent adoption"), R: T("监管壁垒", "Regulatory barrier") }[k], d, unit: T("每 +0.1", "per +0.1") });
    }
    { const up = { ...env, D: clamp(env.D + 30, 1, 365) }, dn = { ...env, D: clamp(env.D - 30, 1, 365) };
      const d = (AVat(w, up) - AVat(w, dn)) / ((up.D - dn.D) / 30 || 1);
      items.push({ name: T("复制速度", "Copying speed"), d, unit: T("每 +30 天", "per +30 days") }); }
    // 分配：从其它构成按比例挪 10 个点到该构成
    COMP.forEach((c, i) => {
      const shift = (sign) => { const nw = w.map((x) => x); const sum = nw.reduce((s, x) => s + x, 0) || 1; const others = sum - nw[i]; const delta = 10 * sign; nw[i] = clamp(nw[i] / sum * 100 + delta, 0, 100); const rest = 100 - nw[i]; for (let j = 0; j < nw.length; j++) if (j !== i) nw[j] = others > 0 ? (w[j] / others) * rest : rest / 5; return nw; };
      const d = (AVat(shift(1), env) - AVat(shift(-1), env)) / 2;
      items.push({ name: c.name + T("份额", " share"), d, unit: T("每 +10 个点", "per +10 pts") });
    });
    items.sort((x, y) => Math.abs(y.d) - Math.abs(x.d));
    const top = items.slice(0, 2);
    root.querySelector("#aes-sens").innerHTML = top.map((it, idx) => `<div class="${it.d >= 0 ? "ok" : "bad"}">${idx + 1}. <b>${it.name}</b>${T("：", ": ")}${T("加入价值", "added value")} ${it.d >= 0 ? "+" : ""}${f1(it.d)} ${it.unit}</div>`).join("")
      + `<div>${T("结论最容易被这两个假设翻转——先去核实它们，再谈别的（阶段 16.5）。其余滑块的敏感度都更小。", "These two assumptions are the ones most able to flip the conclusion — verify them before anything else (Stage 16.5). Every other slider matters less.")}</div>`;
  }

  // —— 比较模式 ——
  function paintCompare() {
    const rows = Object.entries(ARCH).map(([k, p]) => {
      const m = model(p.w, env, 0);
      // 用同一环境重算五年后（代理快·包络高情景）
      const sumW = p.w.reduce((s, x) => s + x, 0);
      const m5 = model(p.w, { ...env, a: clamp(env.a + 0.3, 0, 1), E: clamp(env.E + 0.3, 0, 1) }, 5);
      return { k, name: p.name, m, av5: m5.AV, infoShare: p.w[0] / sumW };
    }).sort((x, y) => y.m.AV - x.m.AV);
    const verdict = (r) => r.m.AV >= 45 ? `<span class="pill ok">${T("站得住", "Holds")}</span>` : r.m.AV >= 25 ? `<span class="pill">${T("脆弱", "Fragile")}</span>` : `<span class="pill bad">${T("塌缩", "Collapses")}</span>`;
    root.querySelector("#aes-table").innerHTML = `<table class="pm"><tr><th>#</th><th>${T("原型", "Archetype")}</th><th>${T("冲击后价值", "Value after shock")}</th><th>${T("包络后加入价值", "AV under envelopment")}</th><th>${T("利润率指数", "Margin index")}</th><th>${T("5 年（代理快·包络高）", "5y (agents fast · envelopment high)")}</th><th>${T("判定", "Verdict")}</th></tr>${rows.map((r, i) => `<tr><th>${i + 1}</th><th>${r.name}</th><td>${f1(r.m.total1)}</td><td class="${i === 0 ? "hl" : ""}">${f1(r.m.AV)}</td><td>${pct(r.m.margin)}</td><td>${f1(r.av5)}</td><td>${verdict(r)}</td></tr>`).join("")}</table>`;
    const worst = rows[rows.length - 1], best = rows[0];
    root.querySelector("#aes-cmp-log").innerHTML = `
      <div class="ok">${T("排名第一：", "Ranked first: ")}<b>${best.name}</b>${T("——它的价值里信息不对称只占 " + pct(best.infoShare) + "，其余在代理时代不塌、甚至升值（阶段 11.5、阶段 3.3）。", " — only " + pct(best.infoShare) + " of its value rides on information asymmetry; the rest holds or appreciates in the agent era (Stage 11.5, Stage 3.3).")}</div>
      <div class="bad">${T("排名最后：", "Ranked last: ")}<b>${worst.name}</b>${T("——信息不对称占 " + pct(worst.infoShare) + "，代理采用率 " + pct(env.a) + " 直接掏空它，剩下的又被包络（阶段 11.4）与开放权重边缘（阶段 11.2）分掉。", " — " + pct(worst.infoShare) + " of its value is information asymmetry, which agent adoption of " + pct(env.a) + " hollows out; what remains is split by envelopment (Stage 11.4) and the open-weight fringe (Stage 11.2).")}</div>
      <div>${T("把监管壁垒或复制速度拉到极端，看排名怎么换位：排名是环境的函数，不是原型的固有属性。", "Push regulatory barrier or copying speed to the extremes and watch the ranking reorder: rank is a function of the environment, not an intrinsic property of the archetype.")}</div>`;
  }

  function paintEnvLabels() {
    root.querySelector("#aes-E-v").textContent = env.E.toFixed(2);
    root.querySelector("#aes-a-v").textContent = pct(env.a);
    root.querySelector("#aes-D-v").textContent = env.D + T(" 天", " days");
    root.querySelector("#aes-R-v").textContent = env.R.toFixed(2);
  }

  function paintOut() {
    paintEnvLabels();
    if (mode === "single") {
      const m = model(w, env, 0);
      paintBars(m); paintStats(m);
      const scs = paintChart();
      paintLog(m, scs); paintSens(m);
    } else {
      paintCompare();
    }
  }

  // —— 事件 ——
  root.querySelectorAll("[data-arch]").forEach((btn) => btn.addEventListener("click", () => {
    arch = btn.dataset.arch; w = [...ARCH[arch].w];
    root.querySelectorAll("[data-arch]").forEach((b) => b.classList.toggle("active", b === btn));
    paintAlloc(); paintOut();
  }));
  root.querySelectorAll("#aes-mode button").forEach((btn) => btn.addEventListener("click", () => {
    mode = btn.dataset.mode;
    root.querySelectorAll("#aes-mode button").forEach((b) => b.classList.toggle("on", b === btn));
    root.querySelector("#aes-single").style.display = mode === "single" ? "" : "none";
    root.querySelector("#aes-compare").style.display = mode === "compare" ? "" : "none";
    paintOut();
  }));
  for (const k of ["E", "a", "R"]) root.querySelector("#aes-" + k).addEventListener("input", (e) => { env[k] = +e.target.value; paintOut(); });
  root.querySelector("#aes-D").addEventListener("input", (e) => { env.D = +e.target.value; paintOut(); });

  paintAlloc();
  paintOut();
}
