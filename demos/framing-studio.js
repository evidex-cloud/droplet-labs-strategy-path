// 交互演示：框架工作室——① 同一个 120 美元/年的产品，用不同的框呈现，按可编辑的示意乘数算“预测转化指数”；
// ② 心理账户：意外之财进“工资”还是“奖金”账户、沉没成本场景；③ 享乐编辑：前景理论价值函数下合并 vs 分开。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const $ = (id) => root.querySelector("#" + id);
  const fmt = (x, d = 1) => (Number.isFinite(x) ? x.toFixed(d) : "–");
  const money = (x) => "$" + (Number.isInteger(x) ? String(x) : x.toFixed(2));

  // ---------- 前景理论价值函数（全局，供 ② ③ 使用） ----------
  let alpha = 0.88, beta = 0.88, lambda = 2.25;
  const v = (x) => (x >= 0 ? Math.pow(x, alpha) : -lambda * Math.pow(-x, beta));

  // ---------- ① 框架 ----------
  const BASE = 120; // 美元/年
  // 每个开关：两个选项，各自一个示意乘数（用户可改）
  const toggles = {
    display: { label: T("价格显示", "Price display"), opts: [T("年付 $120", "Annual $120"), T("每月 $10（按年计费）", "$10/month, billed annually")], mult: [1.0, 1.1], cur: 0,
      mech: [T("参照点：一次看到 120，全是损失。", "Reference point: one lump of 120, all loss."), T("拆分（Gourville 1998）：把价格拉到“一杯咖啡”的参照点旁；机制 = 参照点 + 支付之痛变小。", "Partitioning (Gourville 1998): pulls the price next to the coffee-cup reference point; mechanism = reference point + lower pain of paying.")] },
    compare: { label: T("与月付方案的比较框", "Comparison with the monthly plan"), opts: [T("折扣：年付省 20%", "Discount: save 20% with annual"), T("附加费：月付加收 25%", "Surcharge: monthly costs 25% more")], mult: [1.05, 0.92], cur: 0,
      mech: [T("年付被框成收益（省 $30）；月付 $12.5 成了参照价——交易效用为正。", "Annual framed as a gain (save $30); $12.50 monthly becomes the reference price — positive transaction utility."), T("同样的数字，月付被框成损失；损失厌恶（λ≈2.25）让“加收”把一部分想月付试试的人赶走。", "Same numbers, but monthly is framed as a loss; loss aversion (λ≈2.25) drives away some who would have tried monthly.")] },
    fees: { label: T("手续费呈现", "Fees"), opts: [T("打包：$120 全含", "Bundled: $120 all-in"), T("单列：$108 + $12 服务费", "Itemized: $108 + $12 service fee")], mult: [1.0, 0.9], cur: 0,
      mech: [T("合并损失：一次痛。", "Integrated loss: one hit."), T("分开损失：两次痛（享乐编辑第二条）；若先只报 108、结账再加 12，就成了滴灌定价——FTC 2022 列为暗黑模式。", "Segregated losses: two hits (hedonic-editing rule 2); if only 108 is shown first and 12 appears at checkout, that is drip pricing — a dark pattern in the FTC 2022 report.")] },
    cancel: { label: T("取消订阅文案", "Cancellation copy"), opts: [T("“我们为你保留数据 30 天”", "“We keep your data for 30 days”"), T("“取消将删除你的全部数据”", "“Cancel and you lose all your data”")], mult: [1.03, 0.97], cur: 0,
      mech: [T("把取消框成可逆的暂停：降低签约时的“被套牢”感。", "Frames cancellation as a reversible pause: lowers the lock-in feeling at sign-up."), T("损失框提高短期留存，但属于“确认羞辱”；对新用户而言是信任成本。", "Loss frame raises short-run retention but is confirmshaming; for new users it is a trust cost.")] },
    decoy: { label: T("诱饵档位", "Decoy tier"), opts: [T("关：只有一档", "Off: single tier"), T("开：$60 基础 / $120 标准 / $240 专业", "On: $60 Basic / $120 Standard / $240 Pro")], mult: [1.0, 1.08], cur: 0,
      mech: [T("没有比较框，用户拿它与“不买”比。", "No comparison frame; users compare with ‘don't buy’."), T("折中效应（Simonson 1989）：两端的档位把 $120 变成“合理的中间”——改的是参照点，不是产品。", "Compromise effect (Simonson 1989): the extremes make $120 the ‘reasonable middle’ — it changes the reference point, not the product.")] },
  };

  // ---------- ② 心理账户 ----------
  const income = 6000;
  const budget = [
    { k: T("住房", "Housing"), v: 2000, mpcB: 0.05 },
    { k: T("伙食", "Food"), v: 1200, mpcB: 0.15 },
    { k: T("交通", "Transport"), v: 600, mpcB: 0.05 },
    { k: T("娱乐/犒劳", "Fun / treats"), v: 500, mpcB: 0.6 },
    { k: T("储蓄", "Savings"), v: 1700, mpcB: 0 },
  ];
  let windfall = 600, acct = "bonus";
  let ticket = 100, enjoy = 120, tripCost = 60, ticketFree = false;

  // ---------- ③ 享乐编辑 ----------
  let ha = 50, hb = -20;

  let tab = "frame";

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🖼️ 框架工作室：同一组数字，不同的说法，不同的反应", "🖼️ Framing studio: same numbers, different words, different responses")}</div>
      <div class="demo-block">
        <div class="demo-seg" id="fs-tabs">
          <button data-t="frame" class="on">${T("① 给同一个报价换框", "① Frame the same offer")}</button>
          <button data-t="acct">${T("② 心理账户", "② Mental accounts")}</button>
          <button data-t="hedo">${T("③ 享乐编辑", "③ Hedonic editing")}</button>
        </div>
      </div>
      <div id="fs-panel"></div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("预测转化指数（基准 100）", "Predicted conversion index (base 100)")}</div><div class="v acc" id="fs-s1">–</div></div>
        <div class="stat"><div class="k">${T("意外之财被花掉的比例", "Share of windfall spent")}</div><div class="v" id="fs-s2">–</div></div>
        <div class="stat"><div class="k">${T("合并 vs 分开的价值", "Integrated vs segregated value")}</div><div class="v" id="fs-s3">–</div></div>
      </div>
      <p class="demo-tip">${T(
        "先在 ① 里把“折扣”切成“附加费”——数字一个没变，预测指数却动了；再把手续费单列、把诱饵打开，看日志里每个开关调用的是哪个机制（参照点、损失厌恶、支付之痛、交易效用）。然后<strong>展开乘数</strong>，问自己：学完阶段 9.5 之后，这些数字里你还敢信哪一个？② 里把同一笔钱从“奖金”挪到“工资”账户，看花掉的比例怎么变；③ 里把 −50/+20 的“一线银光”算一遍，再把 β 拖到 0.5，看塞勒的第四条规则什么时候才成立。",
        "Start in ①: flip “discount” to “surcharge” — not a single number changes, yet the predicted index moves. Itemize the fee, switch on the decoy, and read in the log which mechanism each toggle invokes (reference point, loss aversion, pain of paying, transaction utility). Then <strong>open the multipliers</strong> and ask yourself: after Stage 9.5, which of these numbers would you still trust? In ②, move the same windfall from the “bonus” to the “salary” account and watch the spent share change; in ③, run the −50/+20 “silver lining,” then drag β down to 0.5 and see when Thaler's fourth rule finally holds."
      )}</p>
    </div>`;

  const panel = $("fs-panel");

  // ============ ① ============
  function renderFrame() {
    const rows = Object.entries(toggles).map(([k, t]) => `
      <div class="demo-block">
        <label class="demo-label">${t.label}</label>
        <div class="demo-seg" data-tg="${k}">
          <button data-i="0" class="${t.cur === 0 ? "on" : ""}">${t.opts[0]}</button>
          <button data-i="1" class="${t.cur === 1 ? "on" : ""}">${t.opts[1]}</button>
        </div>
      </div>`).join("");
    const mults = Object.entries(toggles).map(([k, t]) => `
      <div class="demo-row"><span class="demo-meta" style="min-width:150px">${t.label}</span>
        <input class="pm-in" type="number" step="0.01" min="0.5" max="1.5" value="${t.mult[0]}" data-mk="${k}" data-mi="0" aria-label="m0" /> <span class="demo-meta">${t.opts[0]}</span>
        <input class="pm-in" type="number" step="0.01" min="0.5" max="1.5" value="${t.mult[1]}" data-mk="${k}" data-mi="1" aria-label="m1" /> <span class="demo-meta">${t.opts[1]}</span>
      </div>`).join("");
    panel.innerHTML = `
      <div class="demo-grid">
        <div>${rows}</div>
        <div>
          <div class="demo-block">
            <label class="demo-label">${T("定价卡（用户看到的文字）", "Pricing card (what the user sees)")}</label>
            <div class="demo-out" id="fs-card"></div>
            <div class="demo-out-sm" id="fs-index"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("每个开关调用的机制", "Mechanism invoked by each toggle")}</label>
            <div class="demo-log" id="fs-flog"></div>
          </div>
        </div>
      </div>
      <div class="demo-block">
        <div class="demo-btns"><button class="demo-btn" id="fs-showm">${T("展开/收起乘数（示意，取自文献范围；可改）", "Show/hide multipliers (illustrative, from literature ranges; editable)")}</button></div>
        <div id="fs-mults" style="display:none">${mults}
          <div class="demo-meta">${T("指数 = 100 × 各开关所选选项乘数的乘积。乘数不是实测数据——它们标出机制的方向与量级；真实效应大小必须用阶段 16.4 的 A/B 测试来量。", "Index = 100 × product of the selected option's multiplier for each toggle. Multipliers are not measured data — they mark direction and rough magnitude; real effect sizes must be measured with the A/B tests of Stage 16.4.")}</div>
        </div>
      </div>`;
    panel.querySelectorAll("[data-tg] button").forEach((b) => b.addEventListener("click", () => {
      const k = b.parentElement.dataset.tg; toggles[k].cur = +b.dataset.i;
      b.parentElement.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
      paintFrame();
    }));
    panel.querySelectorAll("[data-mk]").forEach((inp) => inp.addEventListener("change", () => {
      const val = parseFloat(inp.value);
      if (Number.isFinite(val) && val > 0) toggles[inp.dataset.mk].mult[+inp.dataset.mi] = val; else inp.value = toggles[inp.dataset.mk].mult[+inp.dataset.mi];
      paintFrame();
    }));
    $("fs-showm").addEventListener("click", () => { const m = $("fs-mults"); m.style.display = m.style.display === "none" ? "block" : "none"; });
    paintFrame();
  }

  function frameIndex() {
    let idx = 100;
    for (const t of Object.values(toggles)) idx *= t.mult[t.cur];
    return idx;
  }

  function paintFrame() {
    const tg = toggles;
    const monthly = BASE / 12, monthlyPlan = BASE / 12 * 1.25;
    const lines = [];
    if (tg.decoy.cur === 1) lines.push(T("基础版 $60/年 · <b>标准版</b> · 专业版 $240/年", "Basic $60/yr · <b>Standard</b> · Pro $240/yr"));
    if (tg.fees.cur === 0) lines.push(tg.display.cur === 0 ? T("<b>$120 / 年</b>（全含）", "<b>$120 / year</b> (all-in)") : T("<b>$10 / 月</b>，按年计费（全含 $120/年）", "<b>$10 / month</b>, billed annually ($120/yr all-in)"));
    else lines.push(tg.display.cur === 0 ? T("<b>$108 / 年</b> + $12 服务费", "<b>$108 / year</b> + $12 service fee") : T("<b>$9 / 月</b>，按年计费 + $12/年 服务费", "<b>$9 / month</b>, billed annually + $12/yr service fee"));
    lines.push(tg.compare.cur === 0
      ? T("月付方案 $" + monthlyPlan.toFixed(2) + "/月 —— <b>年付省 20%</b>（省 $" + (monthlyPlan * 12 - BASE).toFixed(0) + "）", "Monthly plan $" + monthlyPlan.toFixed(2) + "/mo — <b>save 20% with annual</b> ($" + (monthlyPlan * 12 - BASE).toFixed(0) + " off)")
      : T("年付 $" + monthly.toFixed(2) + "/月 —— <b>月付加收 25%</b>（$" + monthlyPlan.toFixed(2) + "/月）", "Annual $" + monthly.toFixed(2) + "/mo — <b>monthly costs 25% more</b> ($" + monthlyPlan.toFixed(2) + "/mo)"));
    lines.push(tg.cancel.cur === 0 ? T("随时取消 · 我们为你保留数据 30 天", "Cancel anytime · we keep your data for 30 days") : T("随时取消 · 取消将删除你的全部数据", "Cancel anytime · cancelling deletes all your data"));
    $("fs-card").innerHTML = lines.join("<br>");
    const idx = frameIndex();
    $("fs-index").innerHTML = T("预测转化指数：<b>", "Predicted conversion index: <b>") + idx.toFixed(1) + "</b>" + T("（基准 = 所有开关取左侧选项时 ≈ ", " (baseline = all left-hand options ≈ ") + (100 * Object.values(tg).reduce((p, t) => p * t.mult[0], 1)).toFixed(1) + T("；每年实付始终是 $120）", "; the customer always pays $120 a year)");
    $("fs-flog").innerHTML = Object.values(tg).map((t) => {
      const m = t.mult[t.cur];
      const cls = m > 1 ? "ok" : m < 1 ? "bad" : "";
      return `<div class="${cls}"><b>×${m.toFixed(2)}</b> ${t.opts[t.cur]}${T("：", ": ")}${t.mech[t.cur]}</div>`;
    }).join("");
    $("fs-s1").textContent = idx.toFixed(1);
  }

  // ============ ② ============
  function mpcBonus(w) { return 0.3 + 0.7 * Math.exp(-w / (0.25 * income)); }

  function renderAcct() {
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("一笔意外之财到账：", "A windfall arrives:")} <b id="fs-wf">${money(windfall)}</b>${T("（月收入 $6,000）", " (monthly income $6,000)")}</label>
          <input class="demo-slider" type="range" min="0" max="3000" step="50" value="${windfall}" id="fs-wf-in" />
          <label class="demo-label">${T("它被记进哪个账户？", "Which account does it enter?")}</label>
          <div class="demo-seg" id="fs-acct">
            <button data-a="salary" class="${acct === "salary" ? "on" : ""}">${T("工资（永久加薪，按月）", "Salary (permanent raise, monthly)")}</button>
            <button data-a="bonus" class="${acct === "bonus" ? "on" : ""}">${T("奖金 / 意外之财（一次性）", "Bonus / windfall (one-off)")}</button>
          </div>
          <div id="fs-bars"></div>
          <div class="demo-log" id="fs-alog"></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("沉没成本场景：暴风雪之夜的球赛", "Sunk-cost scenario: the game on a blizzard night")}</label>
          <div class="demo-seg" id="fs-tk">
            <button data-f="0" class="${!ticketFree ? "on" : ""}">${T("票是花钱买的", "Ticket was bought")}</button>
            <button data-f="1" class="${ticketFree ? "on" : ""}">${T("票是白送的", "Ticket was a gift")}</button>
          </div>
          <label class="demo-label">${T("票价（不可退）", "Ticket price (non-refundable)")} <b id="fs-tkv">${money(ticket)}</b></label>
          <input class="demo-slider" type="range" min="0" max="300" step="10" value="${ticket}" id="fs-tk-in" />
          <label class="demo-label">${T("看这场球的乐趣（美元等值）", "Enjoyment of the game ($ equivalent)")} <b id="fs-ejv">${money(enjoy)}</b></label>
          <input class="demo-slider" type="range" min="0" max="300" step="10" value="${enjoy}" id="fs-ej-in" />
          <label class="demo-label">${T("暴风雪里开车的代价（风险 + 不适，美元等值）", "Cost of driving in the blizzard (risk + discomfort, $ equivalent)")} <b id="fs-tcv">${money(tripCost)}</b></label>
          <input class="demo-slider" type="range" min="0" max="300" step="10" value="${tripCost}" id="fs-tc-in" />
          <div class="cmp" id="fs-sunk"></div>
        </div>
      </div>`;
    $("fs-wf-in").addEventListener("input", (e) => { windfall = +e.target.value; $("fs-wf").textContent = money(windfall); paintAcct(); });
    panel.querySelectorAll("#fs-acct button").forEach((b) => b.addEventListener("click", () => { acct = b.dataset.a; panel.querySelectorAll("#fs-acct button").forEach((x) => x.classList.toggle("on", x === b)); paintAcct(); }));
    panel.querySelectorAll("#fs-tk button").forEach((b) => b.addEventListener("click", () => { ticketFree = b.dataset.f === "1"; panel.querySelectorAll("#fs-tk button").forEach((x) => x.classList.toggle("on", x === b)); paintSunk(); }));
    $("fs-tk-in").addEventListener("input", (e) => { ticket = +e.target.value; $("fs-tkv").textContent = money(ticket); paintSunk(); });
    $("fs-ej-in").addEventListener("input", (e) => { enjoy = +e.target.value; $("fs-ejv").textContent = money(enjoy); paintSunk(); });
    $("fs-tc-in").addEventListener("input", (e) => { tripCost = +e.target.value; $("fs-tcv").textContent = money(tripCost); paintSunk(); });
    paintAcct(); paintSunk();
  }

  function paintAcct() {
    // 心理账户预测：工资账户 → 按预算比例、MPC 0.9；奖金账户 → 主要进“犒劳”，MPC 随金额下降
    const spend = budget.map(() => 0);
    let mpc;
    if (acct === "salary") {
      mpc = 0.9;
      const spendable = budget.slice(0, 4).reduce((s, b) => s + b.v, 0);
      budget.forEach((b, i) => { if (i < 4) spend[i] = windfall * mpc * (b.v / spendable); });
    } else {
      mpc = mpcBonus(windfall);
      budget.forEach((b, i) => { spend[i] = windfall * mpc * b.mpcB / 0.85; });
    }
    const spent = spend.reduce((s, x) => s + x, 0);
    const share = windfall > 0 ? spent / windfall : 0;
    // 理性基准（生命周期）：永久加薪几乎全花；一次性意外之财按年金摊到余生（约 30 年、r≈3% → 每月约 0.5%）
    const rational = acct === "salary" ? 0.95 : 0.005;
    $("fs-bars").innerHTML = budget.map((b, i) => `<div class="bar2"><div class="lab">${b.k}</div><div class="track"><div class="fill" style="width:${(100 * spend[i] / (windfall || 1)).toFixed(1)}%;background:${i === 4 ? "var(--blue)" : "var(--orange)"}"></div></div><div class="val">${money(Math.round(spend[i]))}</div></div>`).join("") +
      `<div class="bar2"><div class="lab"><b>${T("未花（存下）", "Unspent (saved)")}</b></div><div class="track"><div class="fill" style="width:${(100 * (1 - share)).toFixed(1)}%;background:var(--green)"></div></div><div class="val">${money(Math.round(windfall - spent))}</div></div>`;
    const lines = [];
    lines.push(`<div>${T("心理账户预测：本月花掉 ", "Mental-accounting prediction: spent this month ")}<b>${(100 * share).toFixed(0)}%</b>${acct === "salary" ? T("——记进“当期收入”，按日常预算比例流走，几乎不进“犒劳”。", " — booked to current income, it flows out in everyday proportions and barely reaches ‘treats.’") : (windfall <= 0.15 * income ? T("——小额意外之财几乎全花，且大半进“犒劳”账户（塞勒 1990）。", " — a small windfall is spent almost entirely, mostly on treats (Thaler 1990).") : T("——金额越大，越被当作“资产”而存起来；花掉的部分仍偏向犒劳。", " — the larger the sum, the more it is treated as an asset and saved; what is spent still skews to treats."))}</div>`);
    lines.push(`<div class="warn">${T("理性基准（生命周期理论）：", "Rational benchmark (life-cycle theory): ")}${acct === "salary" ? T("永久加薪应几乎全部花掉（≈95%），因为它每个月都会来。", "a permanent raise should be almost fully spent (≈95%), because it recurs every month.") : T("一次性收入应摊到余生慢慢花，本月只花约 0.5%——与心理账户的预测方向正好相反。", "a one-off sum should be spread over the rest of life — about 0.5% this month — the opposite direction from mental accounting.")}</div>`);
    lines.push(`<div class="${Math.abs(share - rational) > 0.3 ? "bad" : "ok"}">${T("两者差距：", "Gap between them: ")}<b>${(100 * Math.abs(share - rational)).toFixed(0)} ${T("个百分点", "points")}</b>${T("。同一笔钱，标签不同，去向不同——这就是不可替代性的失效。", ". Same money, different label, different destination — that is the failure of fungibility.")}</div>`);
    $("fs-alog").innerHTML = lines.join("");
    $("fs-s2").textContent = (100 * share).toFixed(0) + "%";
  }

  function paintSunk() {
    const price = ticketFree ? 0 : ticket;
    // 理性人：票钱已沉没，去 iff 乐趣 > 开车代价
    const ratGo = enjoy > tripCost;
    // 心理账户者：不去 = 以 −票价 关掉账户；去 = 账户以 (乐趣 − 开车代价) 关掉
    const vGo = v(enjoy - tripCost), vStay = v(-price);
    const maGo = vGo > vStay;
    const cell = (title, go, detail, cls) => `<div class="cmp-cell ${cls}"><h5>${title}</h5><div><span class="pill ${go ? "ok" : "bad"}">${go ? T("开车去", "Drive") : T("待在家", "Stay home")}</span></div><div class="demo-meta">${detail}</div></div>`;
    $("fs-sunk").innerHTML =
      cell(T("理性人", "Rational agent"), ratGo, T("票钱已沉没，只比乐趣 " + money(enjoy) + " 与开车代价 " + money(tripCost) + "。", "Ticket money is sunk; compare only enjoyment " + money(enjoy) + " with driving cost " + money(tripCost) + "."), "cold") +
      cell(T("心理账户者", "Mental accountant"), maGo, T("去：v(" + (enjoy - tripCost) + ") = " + fmt(vGo) + "；不去：以 −" + price + " 关掉账户，v = " + fmt(vStay) + "。", "Go: v(" + (enjoy - tripCost) + ") = " + fmt(vGo) + "; stay: close the account at −" + price + ", v = " + fmt(vStay) + "."), maGo !== ratGo ? "hl" : "") +
      `<div class="cmp-cell" style="grid-column:1 / -1"><div class="demo-meta">${maGo !== ratGo ? T("<b>两人选择不同</b>——这就是 Arkes 与 Blumer 1985 的沉没成本谬误：未关闭的“票”账户把人推上了暴风雪里的公路。把票切成“白送的”，账户里没有亏损可关，谬误消失。", "<b>The two disagree</b> — this is the Arkes & Blumer (1985) sunk-cost fallacy: the unclosed ‘ticket’ account pushes the fan onto a snowy highway. Switch the ticket to ‘a gift’ and there is no loss to close, so the fallacy vanishes.") : T("两人选择一致。试试把票价拉高、把乐趣拉到低于开车代价——看多大的票价会让心理账户者“不忍浪费”。", "Both agree. Try raising the ticket price and pushing enjoyment below the driving cost — how expensive must the ticket be before the mental accountant ‘can't waste it’?")}</div></div>`;
  }

  // ============ ③ ============
  function renderHedo() {
    panel.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("两个结果（可正可负）", "Two outcomes (positive or negative)")}</label>
          <div class="demo-row">a = <input class="pm-in" type="number" step="1" value="${ha}" id="fs-ha" aria-label="a" /> &nbsp; b = <input class="pm-in" type="number" step="1" value="${hb}" id="fs-hb" aria-label="b" /></div>
          <label class="demo-label">${T("价值函数参数（特沃斯基–卡尼曼 1992 估计：α = β = 0.88，λ = 2.25）", "Value-function parameters (Tversky–Kahneman 1992 estimates: α = β = 0.88, λ = 2.25)")}</label>
          <div class="demo-row">α = <b id="fs-al">${alpha.toFixed(2)}</b></div><input class="demo-slider" type="range" min="0.3" max="1" step="0.01" value="${alpha}" id="fs-al-in" />
          <div class="demo-row">β = <b id="fs-be">${beta.toFixed(2)}</b></div><input class="demo-slider" type="range" min="0.3" max="1" step="0.01" value="${beta}" id="fs-be-in" />
          <div class="demo-row">λ = <b id="fs-la">${lambda.toFixed(2)}</b></div><input class="demo-slider" type="range" min="1" max="4" step="0.05" value="${lambda}" id="fs-la-in" />
          <div class="demo-meta">${T("v(x) = x^α（x ≥ 0）；v(x) = −λ·(−x)^β（x < 0）。“合并”= v(a + b)；“分开”= v(a) + v(b)。", "v(x) = x^α for x ≥ 0; v(x) = −λ·(−x)^β for x < 0. ‘Integrated’ = v(a + b); ‘segregated’ = v(a) + v(b).")}</div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("四种正负组合（用 |a|、|b| 的大小）", "All four sign combinations (using |a|, |b|)")}</label>
          <div class="cmp" id="fs-hcmp"></div>
          <div class="demo-log" id="fs-hlog"></div>
        </div>
      </div>`;
    $("fs-ha").addEventListener("change", (e) => { const x = parseFloat(e.target.value); if (Number.isFinite(x)) ha = x; else e.target.value = ha; paintHedo(); });
    $("fs-hb").addEventListener("change", (e) => { const x = parseFloat(e.target.value); if (Number.isFinite(x)) hb = x; else e.target.value = hb; paintHedo(); });
    $("fs-al-in").addEventListener("input", (e) => { alpha = +e.target.value; $("fs-al").textContent = alpha.toFixed(2); paintHedo(); });
    $("fs-be-in").addEventListener("input", (e) => { beta = +e.target.value; $("fs-be").textContent = beta.toFixed(2); paintHedo(); });
    $("fs-la-in").addEventListener("input", (e) => { lambda = +e.target.value; $("fs-la").textContent = lambda.toFixed(2); paintHedo(); });
    paintHedo();
  }

  function paintHedo() {
    const A = Math.abs(ha), B = Math.abs(hb);
    const big = Math.max(A, B), small = Math.min(A, B);
    const combos = [
      { name: T("两个收益", "Two gains"), a: big, b: small, rule: T("塞勒规则：分开收益", "Thaler's rule: segregate gains"), ruleSeg: true },
      { name: T("两个损失", "Two losses"), a: -big, b: -small, rule: T("塞勒规则：合并损失", "Thaler's rule: integrate losses"), ruleSeg: false },
      { name: T("大收益 + 小损失", "Large gain + small loss"), a: big, b: -small, rule: T("塞勒规则：合并（抵消小损失）", "Thaler's rule: integrate (cancel the small loss)"), ruleSeg: false },
      { name: T("大损失 + 小收益", "Large loss + small gain"), a: -big, b: small, rule: T("塞勒规则：分开（“一线银光”）", "Thaler's rule: segregate (‘silver lining’)"), ruleSeg: true },
    ];
    const sgn = (x) => (x >= 0 ? 1 : -1);
    const bigSign = Math.abs(ha) >= Math.abs(hb) ? sgn(ha) : sgn(hb), smallSign = Math.abs(ha) >= Math.abs(hb) ? sgn(hb) : sgn(ha);
    let userInt = null, userSeg = null;
    $("fs-hcmp").innerHTML = combos.map((c) => {
      const seg = v(c.a) + v(c.b), integ = v(c.a + c.b);
      const segWins = seg > integ;
      const agree = segWins === c.ruleSeg;
      // 用户输入的组合
      const mine = sgn(c.a) === bigSign && sgn(c.b) === smallSign;
      if (mine) { userInt = integ; userSeg = seg; }
      return `<div class="cmp-cell ${mine ? "hl" : ""}"><h5>${c.name} (${c.a > 0 ? "+" : ""}${c.a}, ${c.b > 0 ? "+" : ""}${c.b})${mine ? T(" · 你的输入", " · your input") : ""}</h5>
        <div>${T("分开", "Segregated")} v(${c.a}) + v(${c.b}) = <b>${fmt(seg)}</b></div>
        <div>${T("合并", "Integrated")} v(${c.a + c.b}) = <b>${fmt(integ)}</b></div>
        <div style="margin-top:6px"><span class="pill ${agree ? "ok" : "bad"}">${segWins ? T("分开更好受", "Segregated feels better") : T("合并更好受", "Integrated feels better")}</span> <span class="demo-meta">${c.rule}${agree ? T(" ✓", " ✓") : T(" ✗ 参数下不成立", " ✗ fails at these parameters")}</span></div>
      </div>`;
    }).join("");
    const lines = [];
    lines.push(`<div>${T("前两条规则只依赖凹凸性：α、β < 1 时永远成立。", "The first two rules depend only on curvature: they always hold when α, β < 1.")}</div>`);
    const c4 = combos[3]; const seg4 = v(c4.a) + v(c4.b), int4 = v(c4.a + c4.b);
    lines.push(`<div class="${seg4 > int4 ? "ok" : "warn"}">${seg4 > int4 ? T("“一线银光”在当前参数下成立：小收益单独享受，胜过它抵消掉的那点损失。", "The ‘silver lining’ holds at these parameters: enjoying the small gain on its own beats the sliver of loss it would offset.") : T("“一线银光”在当前参数下不成立：损失曲线不够平、λ 太大，小收益还不如拿去抵损失。把 β 拖到 0.5 左右再看。", "The ‘silver lining’ fails at these parameters: the loss curve is not flat enough and λ is too large, so the small gain is better used to offset the loss. Drag β to about 0.5 and look again.")}</div>`);
    lines.push(`<div class="demo-meta">${T("金额单位任意：v(kx) = k^α·v(x)，所以只有比例 |a|:|b| 和参数决定结论。", "Units are arbitrary: v(kx) = k^α·v(x), so only the ratio |a|:|b| and the parameters decide the verdict.")}</div>`);
    $("fs-hlog").innerHTML = lines.join("");
    if (userInt !== null) {
      $("fs-s3").textContent = fmt(userInt) + " vs " + fmt(userSeg);
      $("fs-s3").className = "v " + (userInt >= userSeg ? "pos" : "acc");
    }
  }

  // ============ tabs ============
  function render() {
    if (tab === "frame") renderFrame(); else if (tab === "acct") renderAcct(); else renderHedo();
  }
  root.querySelectorAll("#fs-tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.t;
    root.querySelectorAll("#fs-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    render();
  }));

  // 初始化：先算好三个统计值，再渲染第一页
  render();
  // 预先填充 ② ③ 的统计值（不渲染面板）
  (function seedStats() {
    const mpc = mpcBonus(windfall);
    const spent = budget.reduce((s, b) => s + windfall * mpc * b.mpcB / 0.85, 0);
    $("fs-s2").textContent = (100 * spent / windfall).toFixed(0) + "%";
    const seg = v(ha) + v(hb), integ = v(ha + hb);
    $("fs-s3").textContent = fmt(integ) + " vs " + fmt(seg);
    $("fs-s3").className = "v " + (integ >= seg ? "pos" : "acc");
  })();
}
