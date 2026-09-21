// 交互演示：位置拍卖实验室——k 个广告位（可编辑点击率）、3–5 个出价者（可编辑每次点击价值与质量分）。
// 切换 GSP / VCG / 一价：填入真实出价、做“最优反应检查”（GSP 不是激励相容的、VCG 是）、算 EOS 最低收入局部无嫉妒均衡
// （其支付恰等于 VCG），比较三种收入；一价模式模拟两个出价者轮流压价/加价的锯齿循环。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  const NAMES = en ? ["A", "B", "C", "D", "E"] : ["甲", "乙", "丙", "丁", "戊"];
  let k = 2;                          // 广告位数
  let ctr = [200, 180, 100, 60];      // 每个位置的点击数（α）
  let n = 3;                          // 出价者数
  let vals = [10, 4, 2, 1.5, 1];      // 每次点击价值 v_i
  let qual = [1, 1, 1, 1, 1];         // 质量分 q_i
  let bids = [10, 4, 2, 1.5, 1];      // 当前出价 b_i
  let mode = "gsp";                   // gsp | vcg | fp
  let eps = 0.2;                      // 一价模式的加价步长
  let reserve = 1;                    // 一价模式的底价

  const fmt = (x) => (Math.abs(x - Math.round(x)) < 1e-9 ? String(Math.round(x)) : x.toFixed(2).replace(/\.?0+$/, ""));

  // ---------- 核心计算：分离模型，位置 j 上出价者 i 的点击 = α_j · q_i，按分数 s_i = q_i · b_i 排序 ----------
  function rank(b, q, m) {
    const idx = [...Array(m).keys()];
    idx.sort((a, c) => (q[c] * b[c]) - (q[a] * b[a]) || a - c);
    return idx; // idx[j] = 位置 j 的出价者（j < k），其余落选
  }
  // 给定出价向量 b，返回每个出价者的位置(-1 落选)、总支付、每次点击支付
  function outcome(mech, b, q, v, m) {
    const order = rank(b, q, m);
    const slot = Array(m).fill(-1), pay = Array(m).fill(0), cpc = Array(m).fill(0);
    for (let j = 0; j < Math.min(k, m); j++) slot[order[j]] = j;
    if (mech === "gsp") {
      for (let j = 0; j < Math.min(k, m); j++) {
        const i = order[j], nxt = order[j + 1];
        const nextScore = nxt == null ? 0 : q[nxt] * b[nxt];
        cpc[i] = nextScore / q[i];
        pay[i] = cpc[i] * ctr[j] * q[i];
      }
    } else if (mech === "fp") {
      for (let j = 0; j < Math.min(k, m); j++) { const i = order[j]; cpc[i] = b[i]; pay[i] = b[i] * ctr[j] * q[i]; }
    } else { // vcg：把出价当作申报价值，支付 = 我在场使别人损失的申报价值
      const welfareOthersWithout = (i) => {
        const others = [...Array(m).keys()].filter((x) => x !== i);
        others.sort((a, c) => (q[c] * b[c]) - (q[a] * b[a]) || a - c);
        let w = 0; for (let j = 0; j < Math.min(k, others.length); j++) w += ctr[j] * q[others[j]] * b[others[j]];
        return w;
      };
      for (let j = 0; j < Math.min(k, m); j++) {
        const i = order[j];
        let withI = 0; for (let l = 0; l < Math.min(k, m); l++) if (order[l] !== i) withI += ctr[l] * q[order[l]] * b[order[l]];
        pay[i] = Math.max(0, welfareOthersWithout(i) - withI);
        cpc[i] = pay[i] / (ctr[j] * q[i]);
      }
    }
    const util = [...Array(m).keys()].map((i) => (slot[i] < 0 ? 0 : ctr[slot[i]] * q[i] * v[i] - pay[i]));
    const revenue = pay.reduce((a, c) => a + c, 0);
    return { order, slot, pay, cpc, util, revenue };
  }
  const cur = () => outcome(mode === "fp" ? "fp" : mode, bids.slice(0, n), qual.slice(0, n), vals.slice(0, n), n);

  // EOS 最低收入局部无嫉妒均衡（分数空间递推）：s_{k+1} = w_{k+1}，s_j = w_j − (α_j/α_{j−1})(w_j − s_{j+1})，b_j = s_j / q_j
  function eosBids() {
    const q = qual.slice(0, n), v = vals.slice(0, n);
    const order = rank(v, q, n);
    const w = order.map((i) => q[i] * v[i]);
    const s = Array(n).fill(0);
    const kk = Math.min(k, n);
    for (let j = 0; j < n; j++) s[j] = w[j]; // 落选者真实出价
    for (let j = kk - 1; j >= 1; j--) {
      const next = j + 1 < n ? s[j + 1] : 0;
      s[j] = w[j] - (ctr[j] / ctr[j - 1]) * (w[j] - next);
    }
    s[0] = w[0]; // 第一名的出价不影响自己支付，取真实值
    const b = Array(n).fill(0);
    order.forEach((i, j) => { b[i] = s[j] / q[i]; });
    return b;
  }

  // 最优反应检查：固定别人出价，在网格上搜索 i 的最优出价
  function bestResponse(mech, i) {
    const b = bids.slice(0, n), q = qual.slice(0, n), v = vals.slice(0, n);
    const base = outcome(mech, b, q, v, n).util[i];
    const hi = Math.max(...v) * 1.5 + 1;
    let best = { u: base, bid: b[i] };
    const step = hi / 600;
    for (let x = 0; x <= hi + 1e-9; x += step) {
      const bb = b.slice(); bb[i] = x;
      const u = outcome(mech, bb, q, v, n).util[i];
      if (u > best.u + 1e-9) best = { u, bid: x };
    }
    // 也试试“恰好低于/高于别人分数”的边界
    for (let o = 0; o < n; o++) if (o !== i) for (const d of [-0.01, 0.01]) {
      const x = Math.max(0, (q[o] * b[o]) / q[i] + d);
      const bb = b.slice(); bb[i] = x;
      const u = outcome(mech, bb, q, v, n).util[i];
      if (u > best.u + 1e-9) best = { u, bid: x };
    }
    return { base, ...best, gain: best.u - base };
  }

  // 一价循环：两个最高价值出价者争位置 1（另一个拿位置 2 只需付底价），轮流做最优反应
  function cycle(rounds) {
    const order = rank(vals.slice(0, n), qual.slice(0, n), n);
    const A = order[0], B = order[1];
    const vA = vals[A], vB = vals[B];
    const a1 = ctr[0], a2 = k >= 2 ? ctr[1] : 0;
    let bA = reserve, bB = reserve;
    const sA = [bA], sB = [bB];
    const move = (me, other, vMe) => {
      // 选项 1：以 other+ε 拿位置 1；选项 2：退到底价拿位置 2
      const top = other + eps;
      const uTop = a1 * (vMe - top), uLow = a2 * (vMe - reserve);
      return uTop > uLow && top <= vMe ? top : reserve;
    };
    for (let r = 0; r < rounds; r++) {
      // 谁在下面谁先动（若相等，B 先动）
      if (bA > bB) { bB = move(B, bA, vB); bA = move(A, bB, vA); }
      else { bA = move(A, bB, vA); bB = move(B, bA, vB); }
      sA.push(bA); sB.push(bB);
    }
    return { A, B, sA, sB };
  }

  // ---------- 界面 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧪 位置拍卖实验室：GSP、VCG 与一价的出价者到底会怎么做", "🧪 The position-auction lab: what bidders actually do under GSP, VCG and first price")}</div>
      <div class="demo-row">
        <div>
          <label class="demo-label">${T("机制", "Mechanism")}</label>
          <div class="demo-seg" id="gv-mode"><button data-v="gsp" class="on">GSP</button><button data-v="vcg">VCG</button><button data-v="fp">${T("一价（GFP）", "First price (GFP)")}</button></div>
        </div>
        <div>
          <label class="demo-label">${T("广告位数", "Slots")}</label>
          <div class="demo-seg" id="gv-k"><button data-v="1">1</button><button data-v="2" class="on">2</button><button data-v="3">3</button><button data-v="4">4</button></div>
        </div>
        <div>
          <label class="demo-label">${T("出价者数", "Bidders")}</label>
          <div class="demo-seg" id="gv-n"><button data-v="3" class="on">3</button><button data-v="4">4</button><button data-v="5">5</button></div>
        </div>
      </div>
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("广告位点击率 α_j（每千次展示的点击数，可改）", "Slot click-through α_j (clicks per 1,000 impressions, editable)")}</label>
          <div id="gv-slots"></div>
          <label class="demo-label">${T("出价者：每次点击价值 v、质量分 q、出价 b（都可改）；位置与支付按当前机制算", "Bidders: value per click v, quality q, bid b (all editable); slot and payment follow the chosen mechanism")}</label>
          <div id="gv-bidders"></div>
          <div class="demo-btns">
            <button class="demo-btn" id="gv-truth">${T("真实出价 b = v", "Truthful bids b = v")}</button>
            <button class="demo-btn" id="gv-br">${T("最优反应检查", "Best-response check")}</button>
            <button class="demo-btn" id="gv-eos">${T("EOS 均衡出价", "EOS equilibrium bids")}</button>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("结果", "Result")}</label>
          <div class="demo-log" id="gv-log"></div>
          <label class="demo-label" style="margin-top:12px">${T("收入比较（用当前 v、q、α 算）", "Revenue comparison (from current v, q, α)")}</label>
          <div id="gv-rev"></div>
        </div>
      </div>
      <div class="demo-block" id="gv-fpblock" style="display:none">
        <label class="demo-label">${T("一价循环：两个最高价值的出价者轮流做最优反应，加价步长 ε =", "First-price cycling: the two highest-value bidders alternate best responses, bid step ε =")} <b id="gv-eps">${eps.toFixed(2)}</b>${T("，底价 =", ", reserve =")} <b id="gv-res">${fmt(reserve)}</b></label>
        <div class="demo-grid">
          <div><input class="demo-slider" type="range" min="0.05" max="1" step="0.05" value="${eps}" id="gv-eps-in" /><div class="demo-meta">${T("加价步长 ε", "bid step ε")}</div></div>
          <div><input class="demo-slider" type="range" min="0" max="3" step="0.25" value="${reserve}" id="gv-res-in" /><div class="demo-meta">${T("底价（位置 2 的最低出价）", "reserve (minimum bid for slot 2)")}</div></div>
        </div>
        <div id="gv-chart"></div>
        <div class="demo-meta" id="gv-fpmeta"></div>
      </div>
      <p class="demo-tip">${T(
        "先停在 GSP，点“真实出价”再点“最优反应检查”：<strong>甲（价值 10）宁愿把出价降到 2 与 4 之间，掉到第 2 位</strong>——付 2 而不是 4，180 次点击赚 1440 而不是 200 次点击赚 1200。GSP 不是激励相容的。再点“EOS 均衡出价”：乙的出价变成 2.2，甲的支付变成 440——<strong>与切到 VCG 后的支付一模一样</strong>，这就是 Google 从不需要换机制的原因。切到 VCG 再做最优反应检查：谁都找不到有利可图的偏离。最后切到一价，把位 2 的 α 改成 100，看两个出价者互相加价、再一起崩回底价的锯齿。",
        "Stay on GSP, click “Truthful bids,” then “Best-response check”: <strong>bidder A (value 10) would rather cut its bid to somewhere between 2 and 4 and drop to slot 2</strong> — paying 2 instead of 4, earning 1,440 on 180 clicks instead of 1,200 on 200. GSP is not incentive compatible. Now click “EOS equilibrium bids”: B's bid becomes 2.2 and A's payment 440 — <strong>exactly what A pays after switching to VCG</strong>, which is why Google never needed to change the rule. Switch to VCG and run the check again: nobody finds a profitable deviation. Finally switch to first price, set slot 2's α to 100, and watch two bidders outbid each other step by step and then collapse together to the reserve — the sawtooth."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);

  function paintSlots() {
    const kk = Math.min(k, 4);
    let h = `<table class="pm"><tr><th></th>${[...Array(kk).keys()].map((j) => `<th>${T("位 " + (j + 1), "Slot " + (j + 1))}</th>`).join("")}</tr>`;
    h += `<tr><th>α</th>${[...Array(kk).keys()].map((j) => `<td><input class="pm-in" data-slot="${j}" value="${fmt(ctr[j])}" aria-label="ctr" /></td>`).join("")}</tr></table>`;
    $("gv-slots").innerHTML = h;
    root.querySelectorAll("#gv-slots input").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value); const j = +inp.dataset.slot;
      if (!isFinite(v) || v < 0) { inp.value = fmt(ctr[j]); return; }
      ctr[j] = v; paint();
    }));
  }

  function paintBidders(o) {
    const isFp = mode === "fp";
    let h = `<table class="pm"><tr><th></th><th>v</th><th>q</th><th>b</th><th>${T("位置", "Slot")}</th><th>${T("每次点击付", "Pay / click")}</th><th>${T("总支付", "Total paid")}</th><th>${T("利润", "Utility")}</th></tr>`;
    for (let i = 0; i < n; i++) {
      const s = o.slot[i];
      h += `<tr><th><span class="p1">${NAMES[i]}</span></th>`
        + `<td><input class="pm-in" data-i="${i}" data-f="v" value="${fmt(vals[i])}" aria-label="value" /></td>`
        + `<td><input class="pm-in" data-i="${i}" data-f="q" value="${fmt(qual[i])}" aria-label="quality" /></td>`
        + `<td><input class="pm-in" data-i="${i}" data-f="b" value="${fmt(bids[i])}" aria-label="bid" /></td>`
        + `<td class="${s === 0 ? "hl" : ""}">${s < 0 ? T("落选", "out") : (s + 1)}</td>`
        + `<td>${s < 0 ? "–" : fmt(o.cpc[i])}</td><td>${s < 0 ? "–" : fmt(o.pay[i])}</td>`
        + `<td><span class="${o.util[i] < 0 ? "p2" : "p1"}">${fmt(o.util[i])}</span></td></tr>`;
    }
    h += `</table>`;
    $("gv-bidders").innerHTML = h;
    root.querySelectorAll("#gv-bidders input").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value); const i = +inp.dataset.i, f = inp.dataset.f;
      const arr = f === "v" ? vals : f === "q" ? qual : bids;
      if (!isFinite(v) || v < 0 || (f === "q" && v <= 0)) { inp.value = fmt(arr[i]); return; }
      arr[i] = v; paint();
    }));
    void isFp;
  }

  function paintRevenue() {
    const q = qual.slice(0, n), v = vals.slice(0, n);
    const rTruth = outcome("gsp", v, q, v, n).revenue;
    const rEos = outcome("gsp", eosBids(), q, v, n).revenue;
    const rVcg = outcome("vcg", v, q, v, n).revenue;
    const rows = [[T("GSP · 真实出价", "GSP · truthful"), rTruth, "var(--muted)"], [T("GSP · EOS 均衡", "GSP · EOS equilibrium"), rEos, "var(--orange)"], [T("VCG · 真实出价", "VCG · truthful"), rVcg, "var(--blue)"]];
    const mx = Math.max(1, ...rows.map((r) => r[1]));
    $("gv-rev").innerHTML = rows.map(([lab, val, col]) => `<div class="bar2"><div class="lab">${lab}</div><div class="track"><div class="fill" style="width:${(100 * val / mx).toFixed(1)}%;background:${col}"></div></div><div class="val">${fmt(val)}</div></div>`).join("")
      + `<div class="demo-meta">${Math.abs(rEos - rVcg) < 1e-6 ? T("EOS 均衡下的 GSP 收入 = VCG 收入（EOS 2007 定理）；“真实出价”的 GSP 收入更高，但那不是均衡。", "GSP revenue at the EOS equilibrium = VCG revenue (the EOS 2007 theorem); “truthful” GSP looks richer, but it is not an equilibrium.") : T("注意：当质量分或价值出现并列时，EOS 递推的收入可能与 VCG 略有差异。", "Note: with ties in scores the EOS recursion can differ slightly from VCG.")}</div>`;
  }

  function describe(o) {
    const lines = [];
    const mechName = mode === "gsp" ? T("GSP：按 q·b 排序，位置 j 的每次点击付下一名的分数 ÷ 自己的 q", "GSP: rank by q·b; slot j pays the next score ÷ own q per click")
      : mode === "vcg" ? T("VCG：按 q·b 排序，支付 = 我在场让别人少得的申报价值", "VCG: rank by q·b; pay the reported value others lose because I am here")
      : T("一价（GFP）：按 q·b 排序，每次点击付自己的出价", "First price (GFP): rank by q·b; pay your own bid per click");
    lines.push(`<div>${mechName}</div>`);
    const alloc = o.order.slice(0, Math.min(k, n)).map((i, j) => `${T("位 " + (j + 1), "Slot " + (j + 1))}${T("：", ": ")}${NAMES[i]}（${fmt(o.cpc[i])}/${T("次", "click")}）`).join(T("；", "; "));
    lines.push(`<div>${alloc}</div>`);
    lines.push(`<div><b>${T("总收入", "Revenue")}${T("：", ": ")}${fmt(o.revenue)}</b>${T("，总福利（点击 × 价值）", ", total welfare (clicks × value)")} ${fmt(o.order.slice(0, Math.min(k, n)).reduce((a, i, j) => a + ctr[j] * qual[i] * vals[i], 0))}</div>`);
    return lines;
  }

  function paint(extra) {
    const o = cur();
    paintSlots();
    paintBidders(o);
    paintRevenue();
    $("gv-log").innerHTML = describe(o).concat(extra || []).join("");
    $("gv-fpblock").style.display = mode === "fp" ? "" : "none";
    if (mode === "fp") paintCycle();
  }

  function paintCycle() {
    if (n < 2) return;
    const rounds = 20;
    const c = cycle(rounds);
    const at = (arr) => (x) => { const i = Math.max(0, Math.min(arr.length - 1, x)); const lo = Math.floor(i), hi = Math.min(arr.length - 1, lo + 1); const t = i - lo; return arr[lo] * (1 - t) + arr[hi] * t; };
    const res = lineChart({ fns: [{ f: at(c.sA), cls: "line" }, { f: at(c.sB), cls: "line2" }], lo: 0, hi: rounds, xlabel: T("轮次", "round"), forceZero: true, uid: "gv" });
    $("gv-chart").innerHTML = chartBlock(res, [["var(--orange)", `${NAMES[c.A]} (v=${fmt(vals[c.A])})`], ["var(--blue)", `${NAMES[c.B]} (v=${fmt(vals[c.B])})`]]);
    const a1 = ctr[0], a2 = k >= 2 ? ctr[1] : 0;
    const thr = vals[c.B] - (a2 / a1) * (vals[c.B] - reserve);
    const peaks = c.sB.filter((x, i) => i > 0 && x === reserve && c.sB[i - 1] > reserve).length;
    const why = peaks === 0
      ? T(`——但 α₂/α₁ = ${fmt(a2 / a1)} 太接近 1，位置 2 几乎和位置 1 一样好，${NAMES[c.B]} 根本不想争，价格停在底价附近。把位 2 的 α 改成 100（或调高底价）再看：锯齿就出现了。`, ` — but with α₂/α₁ = ${fmt(a2 / a1)} slot 2 is almost as good as slot 1, so ${NAMES[c.B]} never fights and the price sits near the reserve. Set slot 2's α to 100 (or raise the reserve) and the sawtooth appears.`)
      : T(`。20 轮里崩盘 ${peaks} 次——这就是 Edelman–Ostrovsky 在 Overture 数据里看到的锯齿。`, `. ${peaks} collapse(s) in 20 rounds — the sawtooth Edelman and Ostrovsky found in Overture's data.`);
    $("gv-fpmeta").innerHTML = T(
      `${NAMES[c.B]} 愿意为位置 1 加价到大约 ${fmt(thr)}（= v − (α₂/α₁)(v − 底价)），超过这个价它就退回底价拿位置 2；${NAMES[c.A]} 随即把出价降到底价 + ε——然后循环重来${why}`,
      `${NAMES[c.B]} keeps raising for slot 1 up to roughly ${fmt(thr)} (= v − (α₂/α₁)(v − reserve)); above that it drops back to the reserve and takes slot 2, and ${NAMES[c.A]} immediately cuts to reserve + ε — then the cycle restarts${why}`
    );
  }

  // ---------- 事件 ----------
  root.querySelectorAll("#gv-mode button").forEach((b) => b.addEventListener("click", () => {
    mode = b.dataset.v; root.querySelectorAll("#gv-mode button").forEach((x) => x.classList.toggle("on", x === b)); paint();
  }));
  root.querySelectorAll("#gv-k button").forEach((b) => b.addEventListener("click", () => {
    k = +b.dataset.v; root.querySelectorAll("#gv-k button").forEach((x) => x.classList.toggle("on", x === b)); paint();
  }));
  root.querySelectorAll("#gv-n button").forEach((b) => b.addEventListener("click", () => {
    n = +b.dataset.v; root.querySelectorAll("#gv-n button").forEach((x) => x.classList.toggle("on", x === b)); paint();
  }));
  $("gv-truth").addEventListener("click", () => {
    for (let i = 0; i < n; i++) bids[i] = vals[i];
    paint([`<div class="ok">${T("已把每个人的出价设为真实价值。现在做“最优反应检查”。", "Every bid set to its true value. Now run the best-response check.")}</div>`]);
  });
  $("gv-br").addEventListener("click", () => {
    const mech = mode === "fp" ? "fp" : mode;
    const o = cur();
    const out = [];
    let any = false;
    for (let i = 0; i < n; i++) {
      const r = bestResponse(mech, i);
      if (r.gain > 1e-6) {
        any = true;
        const bb = bids.slice(0, n); bb[i] = r.bid;
        const o2 = outcome(mech, bb, qual.slice(0, n), vals.slice(0, n), n);
        const s1 = o.slot[i] < 0 ? T("落选", "out") : T("位 " + (o.slot[i] + 1), "slot " + (o.slot[i] + 1));
        const s2 = o2.slot[i] < 0 ? T("落选", "out") : T("位 " + (o2.slot[i] + 1), "slot " + (o2.slot[i] + 1));
        out.push(`<div class="bad">${NAMES[i]}${T("：", ": ")}${T("把出价从", "moving the bid from")} ${fmt(bids[i])} ${T("改到", "to")} <b>${fmt(r.bid)}</b>（${s1} → ${s2}）${T("，利润从", ", utility goes from")} ${fmt(r.base)} ${T("涨到", "to")} <b>${fmt(r.u)}</b>${T("——有利可图的偏离，当前出价不是均衡。", " — a profitable deviation; the current bids are not an equilibrium.")}</div>`);
      } else {
        out.push(`<div class="ok">${NAMES[i]}${T("：", ": ")}${T("找不到有利可图的偏离（当前利润", "no profitable deviation (current utility")} ${fmt(r.base)}${T("）。", ").")}</div>`);
      }
    }
    if (!any) out.push(`<div class="ok"><b>${mech === "vcg" ? T("VCG 下真实出价是占优策略——无论别人怎么出，说真话都不亏。", "Under VCG, truthful bidding is dominant — whatever others bid, honesty never loses.") : T("当前出价互为最优反应：这是一个纳什均衡。", "Current bids are mutual best responses: a Nash equilibrium.")}</b></div>`);
    else if (mech === "gsp") out.push(`<div class="warn">${T("GSP 不是激励相容的：说真话可能让你为一个“差不多的位置”多付很多。点“EOS 均衡出价”看均衡长什么样。", "GSP is not incentive compatible: truthful bids can make you overpay for a slot that is barely better. Click “EOS equilibrium bids” to see what an equilibrium looks like.")}</div>`);
    paint(out);
  });
  $("gv-eos").addEventListener("click", () => {
    const b = eosBids();
    for (let i = 0; i < n; i++) bids[i] = b[i];
    const q = qual.slice(0, n), v = vals.slice(0, n);
    const oG = outcome("gsp", b, q, v, n), oV = outcome("vcg", v, q, v, n);
    const cmp = oG.order.slice(0, Math.min(k, n)).map((i) => `${NAMES[i]}${T("：GSP 付", ": pays")} ${fmt(oG.pay[i])}${T("，VCG 付", " under GSP, ")} ${fmt(oV.pay[i])}${T("", " under VCG")}`).join(T("；", "; "));
    const same = oG.order.slice(0, Math.min(k, n)).every((i) => Math.abs(oG.pay[i] - oV.pay[i]) < 1e-6);
    const msg = [`<div class="ok">${T("已填入 EOS（Edelman–Ostrovsky–Schwarz 2007）最低收入的局部无嫉妒均衡出价：落选者出真实价值，往上每一位的出价恰好让上一位付出它的 VCG 价格。", "Filled in the lowest-revenue locally envy-free equilibrium of Edelman–Ostrovsky–Schwarz (2007): losers bid their values, and each bidder above bids exactly what makes the bidder one slot up pay its VCG price.")}</div>`,
      `<div>${cmp}</div>`,
      `<div class="${same ? "ok" : "warn"}"><b>${same ? T("每个人的 GSP 支付 = VCG 支付。切到 VCG 并点“真实出价”可以亲自核对。", "Everyone's GSP payment = VCG payment. Switch to VCG and click “Truthful bids” to verify.") : T("并列分数导致两者略有差异。", "Ties in scores make the two differ slightly.")}</b></div>`];
    if (mode !== "gsp") { mode = "gsp"; root.querySelectorAll("#gv-mode button").forEach((x) => x.classList.toggle("on", x.dataset.v === "gsp")); }
    paint(msg);
  });
  $("gv-eps-in").addEventListener("input", (e) => { eps = +e.target.value; $("gv-eps").textContent = eps.toFixed(2); paintCycle(); });
  $("gv-res-in").addEventListener("input", (e) => { reserve = +e.target.value; $("gv-res").textContent = fmt(reserve); paintCycle(); });

  paint();
}
