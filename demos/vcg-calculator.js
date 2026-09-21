// 交互演示：VCG 计费器。
// Tab 1「公共项目」：成本滑块 + 三人可编辑价值 → 效率决策、克拉克枢纽付款（逐步算术）、收入 vs 成本、
//   甲的“撒谎实验”滑块 + 效用曲线（真话处标记，曲线先平后跌、从不上升）。
// Tab 2「两件物品、三个买家」：可编辑的 {A}/{B}/{AB} 估值表 → 枚举全部分配、效率分配、VCG 付款、
//   核心检验、IC 数值检验；三个预设按钮分别演示零收入、输家串通、多一个买家反而少收钱。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const names1 = [T("甲", "A"), T("乙", "B"), T("丙", "C")];
  const names2 = [T("买家 1", "Bidder 1"), T("买家 2", "Bidder 2"), T("买家 3", "Bidder 3")];
  const fmt = (x) => (Number.isInteger(x) ? String(x) : (Math.round(x * 100) / 100).toString());
  const sgn = (x) => (x < 0 ? "−" + fmt(-x) : fmt(x)); // 负数用减号显示
  const par = (x) => (x < 0 ? "(" + sgn(x) + ")" : fmt(x));

  // ---------- 状态 ----------
  let tab = "pub";
  let cost = 900;
  let vals = [500, 300, 200]; // 真实价值（也是乙丙的报告；甲的报告由滑块单独控制）
  let reportA = 500;
  // 两件物品：bundleVals[i] = [v({A}), v({B}), v({AB})]
  let bv = [[0, 0, 10], [6, 0, 6], [0, 6, 6]];
  let preset = "base";

  // ---------- 骨架 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧮 VCG 计费器：先选总价值最大的结果，再让每个人付他给别人造成的代价", "🧮 The VCG calculator: pick the value-maximizing outcome, then charge each person the cost they impose on others")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="vcg-tabs"><button data-tab="pub" class="on">${T("公共项目", "Public project")}</button><button data-tab="items">${T("两件物品、三个买家", "Two items, three bidders")}</button></div>
      </div>

      <div id="vcg-pub">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("项目成本（由公司账户垫付，记入“其他人”的账）=", "Project cost (fronted by the company account, booked to “the others”) =")} <b id="vcg-cost">${cost}</b></label>
            <input class="demo-slider" type="range" min="0" max="2000" step="50" value="${cost}" id="vcg-cost-in" />
            <label class="demo-label">${T("三人的真实价值（直接改；可以填负数，表示讨厌这台机器）", "Each person's true value (edit freely; negative means they dislike the machine)")}</label>
            <div id="vcg-pub-table"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("克拉克枢纽规则：逐个算", "Clarke pivot rule, person by person")}</label>
            <div class="demo-log" id="vcg-pub-log"></div>
          </div>
        </div>
        <div class="stat-row">
          <div class="stat"><div class="k">${T("总福利（真实价值）", "Welfare (true values)")}</div><div class="v" id="vcg-s-w">–</div></div>
          <div class="stat"><div class="k">${T("收上来的钱", "Revenue collected")}</div><div class="v acc" id="vcg-s-r">–</div></div>
          <div class="stat"><div class="k">${T("预算平衡", "Budget balance")}</div><div class="v" id="vcg-s-b">–</div></div>
          <div class="stat"><div class="k">${T("激励相容检验", "IC check")}</div><div class="v" id="vcg-s-ic">–</div></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("撒谎实验：甲的真实价值不变，让他报", "Lying experiment: A's true value stays put; A reports")} <b id="vcg-rep">${reportA}</b>${T("（乙丙照实报）", " (B and C report truthfully)")}</label>
          <input class="demo-slider" type="range" min="-500" max="1500" step="10" value="${reportA}" id="vcg-rep-in" />
          <div class="demo-out" id="vcg-lie-out"></div>
          <div id="vcg-lie-chart"></div>
        </div>
      </div>

      <div id="vcg-items" style="display:none">
        <div class="demo-block">
          <label class="demo-label">${T("预设", "Presets")}</label>
          <div class="demo-btns" id="vcg-presets">
            <button class="demo-btn active" data-p="base">${T("基准：互补 vs 两个小买家", "Baseline: complements vs two small bidders")}</button>
            <button class="demo-btn" data-p="zero">${T("零收入", "Zero revenue")}</button>
            <button class="demo-btn" data-p="collude">${T("输家串通", "Collusion by losers")}</button>
            <button class="demo-btn" data-p="more">${T("多一个买家，收入反而少", "Adding a bidder lowers revenue")}</button>
          </div>
        </div>
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("每个买家对每个组合的估值（直接改）", "Each bidder's value for each bundle (edit freely)")}</label>
            <div id="vcg-items-table"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("枚举 16 种分配 → 效率分配 → VCG 付款", "Enumerate 16 allocations → efficient one → VCG payments")}</label>
            <div class="demo-log" id="vcg-items-log"></div>
          </div>
        </div>
        <div class="stat-row">
          <div class="stat"><div class="k">${T("总福利", "Welfare")}</div><div class="v" id="vcg-i-w">–</div></div>
          <div class="stat"><div class="k">${T("卖方收入", "Seller revenue")}</div><div class="v acc" id="vcg-i-r">–</div></div>
          <div class="stat"><div class="k">${T("核心检验（有无输家出价高于收入）", "Core check (does a loser outbid the revenue?)")}</div><div class="v" id="vcg-i-core">–</div></div>
          <div class="stat"><div class="k">${T("激励相容检验（单人偏离）", "IC check (single-bidder deviations)")}</div><div class="v" id="vcg-i-ic">–</div></div>
        </div>
      </div>

      <p class="demo-tip">${T(
        "先在「公共项目」里拖动甲的报告：把它拉到真实价值之上、再拉到之下，看效用曲线——<strong>先平，后跌，从不上升</strong>；说真话永远落在最高的那段平台上。再把成本改成 700 看谁不再是枢纽、收入怎么塌掉。然后切到「两件物品」，点「输家串通」：两个真值只有 3 的输家一起报 10，就能白拿两层楼——这就是 VCG 的“可爱但孤独”。",
        "Start in “Public project” and drag A's report above and then below the true value while watching the utility curve — <strong>flat, then falling, never rising</strong>; the truth always sits on the highest plateau. Then set the cost to 700 to see who stops being pivotal and how revenue collapses. Switch to “Two items” and press “Collusion by losers”: two losers worth only 3 each jointly report 10 and take both floors for nothing — that is why VCG is lovely but lonely."
      )}</p>
    </div>`;

  const $ = (sel) => root.querySelector(sel);

  // ---------- Tab 1：公共项目 ----------
  // 给定报告 r[]（长度 3）与成本 C，返回决策、每人的 W_{-i} 两项与付款
  function solvePub(r, C) {
    const sum = r.reduce((a, b) => a + b, 0);
    const build = sum - C >= 0;
    const rows = r.map((ri, i) => {
      const sO = sum - ri; // 其他人的价值和
      const wWithout = Math.max(0, sO - C); // 没有 i 时其他人的最优
      const buildWithout = sO - C >= 0;
      const wWith = build ? sO - C : 0; // 有 i 时（按实际结果）其他人的福利
      const pay = wWithout - wWith;
      return { sO, wWithout, buildWithout, wWith, pay, pivotal: buildWithout !== build };
    });
    return { sum, build, rows, revenue: rows.reduce((a, x) => a + x.pay, 0) };
  }

  function paintPubTable(s) {
    const rowsHtml = vals.map((v, i) => {
      const r = s.rows[i];
      const u = (s.build ? v : 0) - r.pay;
      return `<tr><th>${names1[i]}</th><td><input class="pm-in" data-i="${i}" value="${fmt(v)}" aria-label="value" /></td><td class="${r.pivotal ? "hl" : ""}">${fmt(r.pay)}</td><td><span class="${u >= 0 ? "p1" : "p2"}">${sgn(u)}</span></td></tr>`;
    }).join("");
    $("#vcg-pub-table").innerHTML = `<table class="pm"><tr><th></th><th>${T("真实价值", "True value")}</th><th>${T("VCG 付款", "VCG payment")}</th><th>${T("净收益", "Net gain")}</th></tr>${rowsHtml}</table>`;
    root.querySelectorAll("#vcg-pub-table input").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value);
      if (!isFinite(v)) { inp.value = fmt(vals[+inp.dataset.i]); return; }
      vals[+inp.dataset.i] = v;
      if (+inp.dataset.i === 0) { reportA = v; $("#vcg-rep-in").value = v; $("#vcg-rep").textContent = fmt(v); }
      paintPub();
    }));
  }

  function paintPubLog(s) {
    const L = [];
    const sumStr = vals.map(fmt).join(" + ");
    L.push(`<div>${T("报告之和", "Sum of reports")} ${sumStr} = <b>${fmt(s.sum)}</b>${T("，成本", ", cost")} ${fmt(cost)}${T("。总福利：买 = ", ". Welfare: buy = ")}${sgn(s.sum - cost)}${T("，不买 = 0 → ", ", don't buy = 0 → ")}<b>${s.build ? T("买", "buy") : T("不买", "don't buy")}</b>${T("。", ".")}</div>`);
    vals.forEach((v, i) => {
      const r = s.rows[i];
      const others = vals.filter((_, j) => j !== i).map(fmt).join(" + ");
      const withoutTxt = `${T("没有", "Without ")}${names1[i]}${T("：其他人 ", ": others ")}${others} − ${fmt(cost)} = ${sgn(r.sO - cost)} ${r.buildWithout ? "≥ 0 → " + T("他们自己也会买（福利 ", "they would buy anyway (welfare ") + fmt(r.wWithout) + ")" : "&lt; 0 → " + T("他们不会买（福利 0）", "they would not buy (welfare 0)")}`;
      const withTxt = `${T("有", "with ")}${names1[i]}${T("：结果是", ": outcome is ")}${s.build ? T("买", "buy") : T("不买", "don't buy")}${T("，其他人福利 ", ", others' welfare ")}${sgn(r.wWith)}`;
      const payTxt = r.pivotal
        ? `<b>${names1[i]}${T("是枢纽", " is pivotal")}</b>${T("，付 ", ", pays ")}${fmt(r.wWithout)} − ${par(r.wWith)} = <b>${fmt(r.pay)}</b>`
        : `${names1[i]}${T("没改变结果", " changed nothing")}${T("，付 ", ", pays ")}<b>0</b>`;
      L.push(`<div class="${r.pivotal ? "warn" : ""}">${withoutTxt}${T("；", "; ")}${withTxt}${T("。", ". ")}${payTxt}${T("。", ".")}</div>`);
    });
    const bal = s.revenue - (s.build ? cost : 0);
    if (s.build) L.push(`<div class="${bal < 0 ? "bad" : bal > 0 ? "warn" : "ok"}">${T("合计收到 ", "Collected ")}${s.rows.map((r) => fmt(r.pay)).join(" + ")} = <b>${fmt(s.revenue)}</b>${T("，成本 ", " against cost ")}${fmt(cost)} → ${bal < 0 ? T("赤字 ", "deficit ") + fmt(-bal) + T("，得有人从外面垫", " — someone outside must cover it") : bal > 0 ? T("盈余 ", "surplus ") + fmt(bal) + T("，不能退给参与者（退了就不再激励相容），只能烧掉或交给局外人", " — cannot be refunded to participants (that breaks IC); burn it or give it to an outsider") : T("恰好平衡——这是巧合，不是规律", " — exactly balanced; a coincidence, not a rule")}${T("。", ".")}</div>`);
    else L.push(`<div class="${s.revenue > 0 ? "warn" : "ok"}">${T("不买。收到 ", "Not bought. Collected ")}<b>${fmt(s.revenue)}</b>${s.revenue > 0 ? T("——有人因为价值为负而“否决”了项目，他要付其他人失去的剩余。", " — someone with a negative value vetoed the project and pays the surplus the others lost.") : T("。没有人是枢纽，没有人付钱。", ". Nobody is pivotal, nobody pays.")}</div>`);
    $("#vcg-pub-log").innerHTML = L.join("");
  }

  // 甲报 r 时甲的真实效用（乙丙照实报）
  function utilA(r) {
    const s = solvePub([r, vals[1], vals[2]], cost);
    return (s.build ? vals[0] : 0) - s.rows[0].pay;
  }

  function paintLie() {
    const s = solvePub([reportA, vals[1], vals[2]], cost);
    const u = utilA(reportA), uTrue = utilA(vals[0]);
    const cls = u < uTrue - 1e-9 ? "bad" : "ok";
    $("#vcg-lie-out").innerHTML = `<span class="${cls === "bad" ? "p2" : ""}">${T("甲报 ", "A reports ")}<b>${fmt(reportA)}</b>${T("（真值 ", " (true value ")}${fmt(vals[0])}${T("）→ ", ") → ")}${s.build ? T("买", "buy") : T("不买", "don't buy")}${T("，甲付 ", ", A pays ")}<b>${fmt(s.rows[0].pay)}</b>${T("，甲的真实效用 = ", ", A's true utility = ")}<b>${sgn(u)}</b>${T("；说真话时 = ", "; truthful utility = ")}<b>${sgn(uTrue)}</b>${T("。", ". ")}${u < uTrue - 1e-9 ? T("撒谎让他更差。", "The lie made A worse off.") : T("撒谎没让他更好——付款只由乙丙决定。", "The lie did not help — the payment is set by B and C alone.")}</span>`;
    const lo = Math.min(-500, vals[0] - 500), hi = Math.max(1500, vals[0] + 500);
    const res = lineChart({ fns: [{ f: (r) => utilA(r), cls: "line" }], lo, hi, samples: 400, xlabel: T("甲的报告 r", "A's report r"), markerX: vals[0], markerLabel: T("真值 ", "truth ") + fmt(vals[0]), forceZero: true, uid: "vcgLie" });
    $("#vcg-lie-chart").innerHTML = chartBlock(res, [["var(--orange)", T("甲的真实效用 vs 报告", "A's true utility vs report")]]);
  }

  function paintPub() {
    const s = solvePub(vals, cost);
    paintPubTable(s);
    paintPubLog(s);
    const W = s.build ? s.sum - cost : 0;
    $("#vcg-s-w").textContent = sgn(W);
    $("#vcg-s-r").textContent = fmt(s.revenue);
    const bal = s.revenue - (s.build ? cost : 0);
    const b = $("#vcg-s-b"); b.className = "v " + (bal < 0 ? "neg" : bal > 0 ? "acc" : "pos");
    b.textContent = (bal < 0 ? T("赤字 ", "deficit ") : bal > 0 ? T("盈余 ", "surplus ") : "") + fmt(Math.abs(bal));
    // IC 数值检验：扫描甲的所有报告，效用是否从不超过说真话
    const uTrue = utilA(vals[0]);
    let best = -Infinity;
    for (let r = -3000; r <= 3000; r += 5) best = Math.max(best, utilA(r));
    const ic = $("#vcg-s-ic"); ic.className = "v " + (best <= uTrue + 1e-9 ? "pos" : "neg");
    ic.textContent = best <= uTrue + 1e-9 ? T("✓ 说真话占优", "✓ truth dominant") : T("✗ 有更好的谎", "✗ a lie pays");
    paintLie();
  }

  // ---------- Tab 2：两件物品 ----------
  // 分配：a = [holderOfA, holderOfB]，holder ∈ {0,1,2,3}，3 = 未售出
  const allocs = [];
  for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) allocs.push([x, y]);
  const bundleOf = (a, i) => (a[0] === i ? 1 : 0) + (a[1] === i ? 2 : 0); // 0 无, 1 {A}, 2 {B}, 3 {AB}
  const bundleName = (b) => ["∅", "{A}", "{B}", "{A, B}"][b];
  const valOf = (V, i, b) => (b === 0 ? 0 : V[i][b - 1]);
  const welfare = (V, a, skip) => [0, 1, 2].reduce((s, i) => (i === skip ? s : s + valOf(V, i, bundleOf(a, i))), 0);

  function solveItems(V) {
    let best = null, bestW = -Infinity;
    for (const a of allocs) { const w = welfare(V, a, -1); if (w > bestW + 1e-9) { bestW = w; best = a; } }
    const rows = [0, 1, 2].map((i) => {
      let wWithout = -Infinity, aWithout = null;
      for (const a of allocs) { const w = welfare(V, a, i); if (w > wWithout + 1e-9) { wWithout = w; aWithout = a; } }
      const wWith = welfare(V, best, i);
      const b = bundleOf(best, i);
      return { bundle: b, value: valOf(V, i, b), wWithout, aWithout, wWith, pay: wWithout - wWith };
    });
    return { alloc: best, W: bestW, rows, revenue: rows.reduce((s, r) => s + r.pay, 0) };
  }

  function allocText(a) {
    return [0, 1, 2].map((i) => { const b = bundleOf(a, i); return b ? names2[i] + " ← " + bundleName(b) : null; }).filter(Boolean).join(T("，", ", ")) || T("全部未售出", "nothing sold");
  }

  function paintItemsTable(s) {
    const heads = ["{A}", "{B}", "{A, B}"];
    const rows = bv.map((row, i) => {
      const r = s.rows[i];
      const cells = row.map((v, k) => `<td class="${r.bundle === k + 1 ? "hl" : ""}"><input class="pm-in" data-i="${i}" data-k="${k}" value="${fmt(v)}" aria-label="value" /></td>`).join("");
      return `<tr><th>${names2[i]}</th>${cells}<td>${r.bundle ? bundleName(r.bundle) : "–"}</td><td>${fmt(r.pay)}</td></tr>`;
    }).join("");
    $("#vcg-items-table").innerHTML = `<table class="pm"><tr><th></th>${heads.map((h) => "<th>" + h + "</th>").join("")}<th>${T("得到", "Gets")}</th><th>${T("付款", "Pays")}</th></tr>${rows}</table>`;
    root.querySelectorAll("#vcg-items-table input").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value);
      if (!isFinite(v)) { inp.value = fmt(bv[+inp.dataset.i][+inp.dataset.k]); return; }
      bv[+inp.dataset.i][+inp.dataset.k] = v;
      preset = null;
      root.querySelectorAll("#vcg-presets .demo-btn").forEach((b) => b.classList.remove("active"));
      paintItems();
    }));
  }

  // 核心检验：某个买家对某组合的估值 > 该组合当前持有者的付款之和 → 卖方与他可以私下成交更多
  function coreBlock(V, s) {
    for (let i = 0; i < 3; i++) for (let b = 1; b <= 3; b++) {
      if (s.rows[i].bundle === b) continue;
      const items = b === 1 ? [0] : b === 2 ? [1] : [0, 1];
      let paidByHolders = 0;
      const holders = new Set(items.map((k) => s.alloc[k]).filter((h) => h !== 3 && h !== i));
      holders.forEach((h) => { paidByHolders += s.rows[h].pay; });
      if (s.rows[i].bundle && items.every((k) => s.alloc[k] === i)) continue;
      const v = valOf(V, i, b) - (s.rows[i].bundle ? s.rows[i].pay : 0);
      if (v > paidByHolders + 1e-9 && valOf(V, i, b) > 0) return { i, b, v: valOf(V, i, b), paid: paidByHolders };
    }
    return null;
  }

  // IC 数值检验：每个买家试 216 种谎报，真实效用是否从不超过说真话
  function icCheck(V) {
    const scales = [0, 0.5, 0.8, 1.2, 1.5, 2];
    const truth = solveItems(V);
    for (let i = 0; i < 3; i++) {
      const uTrue = truth.rows[i].value - truth.rows[i].pay;
      for (const s1 of scales) for (const s2 of scales) for (const s3 of scales) {
        const V2 = V.map((r) => [...r]);
        V2[i] = [V[i][0] * s1 + (s1 === 2 ? 5 : 0), V[i][1] * s2 + (s2 === 2 ? 5 : 0), V[i][2] * s3 + (s3 === 2 ? 5 : 0)];
        const s = solveItems(V2);
        const u = valOf(V, i, s.rows[i].bundle) - s.rows[i].pay;
        if (u > uTrue + 1e-9) return { i, u, uTrue };
      }
    }
    return null;
  }

  function paintItemsLog(s) {
    const L = [];
    L.push(`<div>${T("16 种分配里总价值最大的是：", "Of 16 allocations the highest total value is: ")}<b>${allocText(s.alloc)}</b>${T("，总福利 ", ", welfare ")}<b>${fmt(s.W)}</b>${T("。", ".")}</div>`);
    s.rows.forEach((r, i) => {
      const got = r.bundle ? T(names2[i] + " 得到 " + bundleName(r.bundle), names2[i] + " gets " + bundleName(r.bundle)) : T(names2[i] + " 什么也没得到", names2[i] + " gets nothing");
      L.push(`<div class="${r.pay > 0 ? "warn" : ""}">${got}${T("。没有", ". Without ")}${names2[i]}${T("：其他人最优 = ", ": others' best = ")}${fmt(r.wWithout)}${T("（", " (")}${allocText(r.aWithout)}${T("）；有", "); with ")}${names2[i]}${T("：其他人 = ", ": others = ")}${fmt(r.wWith)}${T(" → 付 ", " → pays ")}${fmt(r.wWithout)} − ${fmt(r.wWith)} = <b>${fmt(r.pay)}</b>${T("。", ".")}</div>`);
    });
    L.push(`<div>${T("卖方收入 ", "Seller revenue ")}<b>${fmt(s.revenue)}</b>${T("，占总福利的 ", ", i.e. ")}${s.W > 0 ? Math.round(100 * s.revenue / s.W) : 0}%${T("。", " of welfare.")}</div>`);
    const blk = coreBlock(bv, s);
    if (blk) L.push(`<div class="bad">${T("不在核心里：", "Not in the core: ")}${T(names2[blk.i] + " 愿为 " + bundleName(blk.b) + " 出 " + fmt(blk.v), names2[blk.i] + " would pay " + fmt(blk.v) + " for " + bundleName(blk.b))}${T("，比现在持有这些物品的人一共付的 ", ", more than the ")}${fmt(blk.paid)}${T(" 还多——卖方和他私下成交，双方都更好。", " paid by the current holders — the seller and that bidder could deal privately and both gain.")}</div>`);
    else L.push(`<div class="ok">${T("在核心里：没有任何输家出价高于现有付款。", "In the core: no loser outbids the current payments.")}</div>`);
    // 预设解释（真实计算）
    if (preset === "zero") {
      L.push(`<div class="bad">${T("零收入：买家 2 与买家 3 互相“替”对方顶掉了买家 1——没有其中任何一个，另一个加上买家 1 的 10 仍然能凑出 10，所以谁都不是枢纽，谁都付 0。三个人各愿意出 10，卖方一分没收到。", "Zero revenue: bidders 2 and 3 each cover for the other in pushing bidder 1 out — without either one, the other plus bidder 1's 10 still reach 10, so neither is pivotal and both pay 0. Three people each willing to pay 10, and the seller collects nothing.")}</div>`);
    } else if (preset === "collude") {
      const Vt = [[0, 0, 10], [3, 0, 3], [0, 3, 3]];
      const t = solveItems(Vt);
      L.push(`<div class="bad">${T("串通：买家 2、3 的真实估值只有 3、3。照实报时：", "Collusion: bidders 2 and 3 are truly worth only 3 and 3. Reported truthfully: ")}${allocText(t.alloc)}${T("，买家 1 付 ", ", bidder 1 pays ")}${fmt(t.rows[0].pay)}${T("，2、3 出局。两人约好都报 10 → 上面的结果：各得一层，各付 ", "; 2 and 3 lose. They agree to both report 10 → the result above: a floor each, each paying ")}${fmt(s.rows[1].pay)}${T("，真实净赚 3 − ", ", true net gain 3 − ")}${fmt(s.rows[1].pay)} = <b>${fmt(3 - s.rows[1].pay)}</b>${T("。DSIC 只防单人撒谎，不防一群人。一个真值 6 的买家注册两个马甲也能做到同样的事（假名出价）。", ". DSIC guards against one liar, not a group. A single bidder worth 6 with two shell identities can do the same (false-name bidding).")}</div>`);
    } else if (preset === "more") {
      const V2 = bv.map((r, i) => (i === 2 ? [0, 0, 0] : [...r]));
      const two = solveItems(V2);
      L.push(`<div class="bad">${T("只有买家 1、2 时：", "With bidders 1 and 2 only: ")}${allocText(two.alloc)}${T("，收入 ", ", revenue ")}<b>${fmt(two.revenue)}</b>${T("。加入愿为 {B} 出 ", ". Add bidder 3, willing to pay ")}${fmt(bv[2][1])}${T(" 的买家 3 后：", " for {B}: ")}${allocText(s.alloc)}${T("，收入 ", ", revenue ")}<b>${fmt(s.revenue)}</b>${T("。多一个买家，钱反而少了——一价或英式拍卖里不会发生。", ". One more bidder, less money — impossible in a first-price or English auction.")}</div>`);
    }
    $("#vcg-items-log").innerHTML = L.join("");
    return blk;
  }

  function paintItems() {
    const s = solveItems(bv);
    paintItemsTable(s);
    const blk = paintItemsLog(s);
    $("#vcg-i-w").textContent = fmt(s.W);
    $("#vcg-i-r").textContent = fmt(s.revenue);
    const c = $("#vcg-i-core"); c.className = "v " + (blk ? "neg" : "pos"); c.textContent = blk ? T("✗ 被阻塞", "✗ blocked") : T("✓ 在核心里", "✓ in the core");
    const ic = icCheck(bv);
    const icEl = $("#vcg-i-ic"); icEl.className = "v " + (ic ? "neg" : "pos");
    icEl.textContent = ic ? T("✗ 有更好的谎", "✗ a lie pays") : T("✓ 说真话占优", "✓ truth dominant");
  }

  const presets = {
    base: [[0, 0, 10], [6, 0, 6], [0, 6, 6]],
    zero: [[0, 0, 10], [10, 0, 10], [0, 10, 10]],
    collude: [[0, 0, 10], [10, 0, 10], [0, 10, 10]],
    more: [[0, 0, 10], [8, 0, 8], [0, 8, 8]],
  };

  // ---------- 事件 ----------
  root.querySelectorAll("#vcg-tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.tab;
    root.querySelectorAll("#vcg-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    $("#vcg-pub").style.display = tab === "pub" ? "" : "none";
    $("#vcg-items").style.display = tab === "items" ? "" : "none";
  }));
  $("#vcg-cost-in").addEventListener("input", (e) => { cost = +e.target.value; $("#vcg-cost").textContent = cost; paintPub(); });
  $("#vcg-rep-in").addEventListener("input", (e) => { reportA = +e.target.value; $("#vcg-rep").textContent = fmt(reportA); paintLie(); });
  root.querySelectorAll("#vcg-presets .demo-btn").forEach((b) => b.addEventListener("click", () => {
    preset = b.dataset.p;
    bv = presets[preset].map((r) => [...r]);
    root.querySelectorAll("#vcg-presets .demo-btn").forEach((x) => x.classList.toggle("active", x === b));
    paintItems();
  }));

  paintPub();
  paintItems();
}
