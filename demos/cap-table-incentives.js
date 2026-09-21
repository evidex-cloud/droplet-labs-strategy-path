// 交互演示：股权表与激励沙盘——退出瀑布（四种清算优先权、转换决策、死区）、归属与离职者（悬崖 / 加速）、
// 期权授予的期望价值（稀释 + 情景概率可编辑）、期权池洗牌（投前 vs 投后建池）。所有数字实时计算；仅供教学，不构成投资或法律建议。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- state ----------
  const S = {
    tab: "wf",
    // Tab 1 exit waterfall
    founderShares: 8000000, poolShares: 1000000, invested: 10, post: 40, pref: "np1", exit: 60,
    // Tab 2 vesting
    grant: 5000000, month: 8, cliff: true, event: "leave", clause: "none",
    // Tab 3 option grant
    gpct: 0.1, gpost: 40, rounds: 3, dil: 20, strike: 30,
    scen: [[0, 50], [1, 25], [3, 15], [10, 8], [30, 2]],
    // Tab 4 pool shuffle
    pre: 30, raise: 10, pool: 10, poolWhere: "pre",
  };

  // ---------- helpers ----------
  const fmtM = (x) => {
    if (!isFinite(x)) return "–";
    if (en) return (x < 0 ? "-" : "") + "$" + Math.abs(x).toFixed(Math.abs(x) >= 100 ? 0 : 1) + "M";
    const a = Math.abs(x), sg = x < 0 ? "-" : "";
    if (a >= 100) return sg + (a / 100).toFixed(2).replace(/\.?0+$/, "") + " 亿美元";
    return sg + (a * 100).toFixed(0) + " 万美元";
  };
  const fmtK = (x) => (en ? "$" + Math.round(x / 1000) + "k" : (x / 10000).toFixed(1).replace(/\.0$/, "") + " 万美元");
  const pct = (x, d = 1) => (x * 100).toFixed(d) + "%";
  const sh = (n) => Math.round(n).toLocaleString(en ? "en-US" : "zh-CN");
  const $ = (id) => root.querySelector("#ct-" + id);
  const num = (id, fb) => { const v = parseFloat($(id).value); return isFinite(v) ? v : fb; };

  const PREFS = [
    ["np1", T("1× 非参与", "1× non-participating")],
    ["p1", T("1× 参与", "1× participating")],
    ["np2", T("2× 非参与", "2× non-participating")],
    ["cap", T("参与，3× 封顶", "Participating, 3× cap")],
  ];

  // 投资人在退出价 E（百万）下的所得；返回 {inv, mode}
  function investorPayout(E, inv, invPct, pref) {
    const conv = invPct * E;
    if (pref === "np1") { const p = Math.min(inv, E); return conv > p ? { inv: conv, mode: "convert" } : { inv: p, mode: "pref" }; }
    if (pref === "np2") { const p = Math.min(2 * inv, E); return conv > p ? { inv: conv, mode: "convert" } : { inv: p, mode: "pref" }; }
    if (pref === "p1") { return { inv: Math.min(inv, E) + invPct * Math.max(0, E - inv), mode: "participate" }; }
    // capped participating (3×)
    const part = Math.min(Math.min(inv, E) + invPct * Math.max(0, E - inv), 3 * inv);
    return conv > part ? { inv: conv, mode: "convert" } : { inv: part, mode: "participate" };
  }
  function breakEven(inv, invPct, pref) {
    if (pref === "np1") return inv / invPct;
    if (pref === "np2") return 2 * inv / invPct;
    if (pref === "cap") return 3 * inv / invPct;
    return null;
  }

  // ---------- markup ----------
  const TABS = [
    ["wf", T("① 退出瀑布", "① Exit waterfall")],
    ["vest", T("② 归属与离职者", "② Vesting & the leaver")],
    ["opt", T("③ 期权授予价值", "③ Option grant value")],
    ["pool", T("④ 期权池洗牌", "④ Pool shuffle")],
  ];
  const seg = (id, items, cur, attr) => `<div class="demo-seg" id="ct-${id}">${items.map(([k, n]) => `<button data-${attr}="${k}" class="${k === cur ? "on" : ""}">${n}</button>`).join("")}</div>`;
  const numIn = (id, v, step, w) => `<input class="pm-in" id="ct-${id}" type="number" value="${v}" step="${step}" style="width:${w || 90}px" />`;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧮 股权表与激励沙盘：把条款清单放进瀑布里算", "🧮 Cap table & incentives sandbox: run the term sheet through the waterfall")}</div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("当前退出价下创始人所得", "Founder payout at current exit")}</div><div class="v acc" id="ct-s-founder">–</div></div>
        <div class="stat"><div class="k">${T("投资人转换的盈亏平衡退出价", "Break-even exit for conversion")}</div><div class="v" id="ct-s-be">–</div></div>
        <div class="stat"><div class="k">${T("离职者已归属比例", "Leaver's vested %")}</div><div class="v" id="ct-s-vest">–</div></div>
        <div class="stat"><div class="k">${T("期权授予期望价值", "Grant expected value")}</div><div class="v" id="ct-s-ev">–</div></div>
      </div>
      <div class="demo-block">${seg("tabs", TABS, S.tab, "tab")}</div>

      <div id="ct-pane-wf">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("股权表输入", "Cap table inputs")}</label>
            <div class="demo-row"><span>${T("创始人股数", "Founders' shares")}</span>${numIn("fs", S.founderShares, 100000, 110)}</div>
            <div class="demo-row"><span>${T("期权池股数（假设已全部授出并行权）", "Option pool shares (assume fully granted & exercised)")}</span>${numIn("ps", S.poolShares, 100000, 110)}</div>
            <div class="demo-row"><span>${T("投资额（百万美元）", "Invested ($M)")}</span>${numIn("inv", S.invested, 1, 70)}</div>
            <div class="demo-row"><span>${T("投后估值（百万美元）", "Post-money valuation ($M)")}</span>${numIn("post", S.post, 1, 70)}</div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("优先权形态", "Preference type")}</label>
            ${seg("pref", PREFS, S.pref, "pref")}
            <label class="demo-label" style="margin-top:14px">${T("退出价（百万美元）=", "Exit value ($M) =")} <b id="ct-exit-v">${S.exit}</b></label>
            <input class="demo-slider" type="range" min="5" max="500" step="1" value="${S.exit}" id="ct-exit" />
            <div id="ct-wf-bars"></div>
          </div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("创始人与投资人所得 vs 退出价（所选优先权形态；红色平坦段 = 死区）", "Founder and investor proceeds vs exit value (chosen preference; the flat stretch at zero is the dead zone)")}</label>
          <div id="ct-wf-chart"></div>
        </div>
        <div class="demo-block"><label class="demo-label">${T("算式", "The arithmetic")}</label><div class="demo-log" id="ct-wf-log"></div></div>
      </div>

      <div id="ct-pane-vest" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("两位创始人各持股数（四年归属）", "Shares per founder (4-year schedule)")}</label>
            <div class="demo-row"><span>${T("每人股数", "Shares each")}</span>${numIn("grant", S.grant, 100000, 110)}</div>
            <label class="demo-label" style="margin-top:12px">${T("创始人 B 在第", "Founder B leaves in month")} <b id="ct-month-v">${S.month}</b> ${T("个月离开", "")}</label>
            <input class="demo-slider" type="range" min="0" max="48" step="1" value="${S.month}" id="ct-month" />
            <div class="demo-row" style="margin-top:12px"><span>${T("悬崖", "Cliff")}</span>${seg("cliff", [["yes", T("12 个月悬崖", "12-month cliff")], ["no", T("无悬崖（纯按月）", "No cliff (pure monthly)")]], S.cliff ? "yes" : "no", "cliff")}</div>
            <div class="demo-row"><span>${T("离开时发生了什么", "What happens at departure")}</span>${seg("event", [["leave", T("自愿离职", "Voluntary leave")], ["acq", T("公司被收购，B 留任", "Acquired, B stays")], ["acqterm", T("被收购 + 无故解雇", "Acquired + terminated")]], S.event, "event")}</div>
            <div class="demo-row"><span>${T("加速条款", "Acceleration clause")}</span>${seg("clause", [["none", T("无", "None")], ["single", T("单触发", "Single trigger")], ["double", T("双触发", "Double trigger")]], S.clause, "clause")}</div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("离职后的股权表（未归属股份注销）", "Cap table after departure (unvested shares cancelled)")}</label>
            <div id="ct-vest-out"></div>
          </div>
        </div>
        <div class="demo-block"><label class="demo-label">${T("有悬崖 vs 无悬崖", "With cliff vs without")}</label><div id="ct-vest-cmp"></div></div>
      </div>

      <div id="ct-pane-opt" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("授予参数", "Grant inputs")}</label>
            <div class="demo-row"><span>${T("授予比例（%，全稀释）", "Grant (% fully diluted)")}</span>${numIn("gpct", S.gpct, 0.01, 70)}</div>
            <div class="demo-row"><span>${T("当前投后估值（百万美元）", "Current post-money ($M)")}</span>${numIn("gpost", S.gpost, 1, 70)}</div>
            <div class="demo-row"><span>${T("行权价 = 优先股价格的 %（409A 折扣）", "Strike as % of preferred price (409A discount)")}</span>${numIn("strike", S.strike, 5, 70)}</div>
            <label class="demo-label" style="margin-top:12px">${T("未来融资轮数 =", "Future rounds =")} <b id="ct-rounds-v">${S.rounds}</b></label>
            <input class="demo-slider" type="range" min="0" max="5" step="1" value="${S.rounds}" id="ct-rounds" />
            <label class="demo-label" style="margin-top:12px">${T("每轮稀释 =", "Dilution per round =")} <b id="ct-dil-v">${S.dil}%</b></label>
            <input class="demo-slider" type="range" min="5" max="35" step="1" value="${S.dil}" id="ct-dil" />
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("退出情景（概率可编辑；纯属示意，不是任何真实分布）", "Exit scenarios (edit the probabilities; illustrative only, not a real distribution)")}</label>
            <div id="ct-opt-table"></div>
          </div>
        </div>
        <div class="demo-block"><div class="demo-log" id="ct-opt-log"></div></div>
      </div>

      <div id="ct-pane-pool" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("融资条款", "Round terms")}</label>
            <div class="demo-row"><span>${T("投前估值（百万美元）", "Pre-money ($M)")}</span>${numIn("pre", S.pre, 1, 70)}</div>
            <div class="demo-row"><span>${T("融资额（百万美元）", "Raise ($M)")}</span>${numIn("raise", S.raise, 1, 70)}</div>
            <div class="demo-row"><span>${T("目标期权池（投后 %）", "Target option pool (% post)")}</span>${numIn("pool", S.pool, 1, 70)}</div>
            <div class="demo-row"><span>${T("池子在哪里建", "Where the pool is created")}</span>${seg("where", [["pre", T("投前（投资人要求）", "Pre-money (investor's ask)")], ["post", T("投后（稀释所有人）", "Post-money (dilutes everyone)")]], S.poolWhere, "where")}</div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("投后股权表", "Post-money cap table")}</label>
            <div id="ct-pool-bars"></div>
          </div>
        </div>
        <div class="demo-block"><div id="ct-pool-cmp"></div></div>
      </div>

      <p class="demo-tip">${T(
        "先在退出瀑布里把优先权从<strong>“1× 非参与”切到“1× 参与”</strong>，再拖动退出价：找到投资人拿走一个“不错的退出”的大头的那段区间，并看 2× 时红线在 2000 万以下完全平坦——那就是死区。然后切到“归属与离职者”，把离职月份从 11 拖到 12：离职者的份额从 0 跳到 25%。最后到“期权池洗牌”看同样的 10% 池子在投前和投后建，创始人差多少。",
        "In the exit waterfall, switch the preference from <strong>“1× non-participating” to “1× participating”</strong> and drag the exit value: find the range where investors take most of a “good” exit, and notice how with 2× the founder line is perfectly flat below $20M — that is the dead zone. Then open “Vesting & the leaver” and move the departure month from 11 to 12: the leaver's stake jumps from 0 to 25%. Finally, in “Pool shuffle”, see how much the same 10% pool costs founders when it is created pre- versus post-money."
      )}</p>
      <div class="demo-meta">${T("仅供教学的示意计算（忽略税、优先股股息、多轮优先权堆栈等）；不构成投资或法律建议。", "Illustrative teaching calculations only (ignores tax, preferred dividends, multi-round preference stacks, etc.); not legal or financial advice.")}</div>
    </div>`;

  // ---------- Tab 1: waterfall ----------
  function paintWaterfall() {
    const F = S.founderShares, P = S.poolShares, inv = S.invested, post = S.post, E = S.exit;
    const invPct = Math.min(0.99, Math.max(0.001, inv / post));
    const common = F + P;
    const invShares = common * invPct / (1 - invPct);
    const total = common + invShares;
    const r = investorPayout(E, inv, invPct, S.pref);
    const rest = Math.max(0, E - r.inv);
    const founders = rest * F / common, pool = rest * P / common;
    const be = breakEven(inv, invPct, S.pref);

    const bar = (lab, v, color) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${Math.max(0, Math.min(100, v / E * 100)).toFixed(1)}%;background:${color}"></div></div><span class="val">${fmtM(v)}</span></div>`;
    $("wf-bars").innerHTML =
      bar(T("投资人", "Investors"), r.inv, "var(--blue)") +
      bar(T("创始人", "Founders"), founders, "var(--orange)") +
      bar(T("期权池", "Option pool"), pool, "var(--green)");

    const hi = Math.max(200, E);
    const fF = (x) => { const q = investorPayout(x, inv, invPct, S.pref); return Math.max(0, x - q.inv) * F / common; };
    const fI = (x) => investorPayout(x, inv, invPct, S.pref).inv;
    const res = lineChart({ fns: [{ f: fF, cls: "line" }, { f: fI, cls: "line2" }], lo: 0, hi, xlabel: T("退出价（百万美元）", "exit value ($M)"), markerX: E, markerLabel: T("当前退出价", "current exit"), forceZero: true, uid: "ct" });
    $("wf-chart").innerHTML = chartBlock(res, [["var(--orange)", T("创始人所得", "Founder proceeds")], ["var(--blue)", T("投资人所得", "Investor proceeds")]]);

    const modeTxt = { convert: T("转换成普通股（按比例分更划算）", "converts to common (pro-rata share is larger)"), pref: T("拿清算优先权（比按比例分更多）", "takes the liquidation preference (larger than pro-rata)"), participate: T("先拿回本金，再按比例参与分配", "takes the preference back and then participates pro rata") };
    const lines = [];
    lines.push(`<div>${T("投资人持股", "Investor ownership")} = ${fmtM(inv)} ÷ ${fmtM(post)} = <b>${pct(invPct)}</b>${T("；普通股（创始人 + 池）", "; common (founders + pool)")} = ${pct(1 - invPct)}${T("；隐含投资人股数", "; implied investor shares")} ≈ ${sh(invShares)}${T("，总股数", ", total")} ≈ ${sh(total)}${T("。", ".")}</div>`);
    lines.push(`<div>${T("按比例分", "Pro-rata share")} = ${pct(invPct)} × ${fmtM(E)} = ${fmtM(invPct * E)}${T("；优先权", "; preference")} = ${fmtM(S.pref === "np2" ? 2 * inv : inv)}${S.pref === "cap" ? T("（参与上限 " + fmtM(3 * inv) + "）", " (participation cap " + fmtM(3 * inv) + ")") : ""}${T("。投资人", ". The investor")} <b>${modeTxt[r.mode]}</b>${T("，拿走", ", taking")} <b>${fmtM(r.inv)}</b>${T("。", ".")}</div>`);
    lines.push(`<div>${T("剩给普通股", "Left for common")} = ${fmtM(E)} − ${fmtM(r.inv)} = ${fmtM(rest)}${T("；创始人份额", "; founders' share")} ${pct(F / common)} → <b>${fmtM(founders)}</b>${T("，池 ", ", pool ")}${pct(P / common)} → ${fmtM(pool)}${T("。", ".")}</div>`);
    if (be != null) lines.push(`<div class="${E >= be ? "ok" : "warn"}">${T("转换的盈亏平衡退出价", "Break-even exit for conversion")} = ${S.pref === "np1" ? fmtM(inv) : S.pref === "np2" ? "2 × " + fmtM(inv) : "3 × " + fmtM(inv)} ÷ ${pct(invPct)} = <b>${fmtM(be)}</b>${S.pref === "np1" ? T("（= 投后估值，单轮时永远如此）", " (= post-money — always true for a single round)") : ""}${T("。", ".")}</div>`);
    else lines.push(`<div class="warn">${T("参与型没有转换决策：每一块退出价都先被抽走 " + pct(invPct) + "，再加上本金。", "Participating preferred has no conversion decision: " + pct(invPct) + " is skimmed off every dollar, on top of the principal.")}</div>`);
    const stack = S.pref === "np2" ? 2 * inv : inv;
    if (E <= stack) lines.push(`<div class="bad">${T("死区：退出价不高于优先权堆栈，普通股拿 0——创始人对再高一点的退出价无差异。", "Dead zone: exit does not exceed the preference stack, common gets 0 — founders are indifferent to a slightly higher price.")}</div>`);
    else if (r.mode === "pref") lines.push(`<div class="warn">${T("优先权区间：退出价每多 1 块钱，全部归普通股（投资人卡在优先权上）——但普通股总额仍远低于按比例分的份额。", "Preference range: every extra dollar of exit goes to common (the investor is stuck at the preference) — yet common's total is still far below its pro-rata share.")}</div>`);
    if (S.pref === "p1" || S.pref === "cap") {
      const np = investorPayout(E, inv, invPct, "np1").inv;
      lines.push(`<div>${T("与 1× 非参与相比，投资人在这个退出价多拿", "Versus 1× non-participating, the investor takes an extra")} <b>${fmtM(r.inv - np)}</b>${T("，创始人相应少拿", "; founders lose")} ${fmtM((r.inv - np) * F / common)}${T("。", ".")}</div>`);
    }
    $("wf-log").innerHTML = lines.join("");
    $("s-founder").textContent = fmtM(founders);
    $("s-be").textContent = be == null ? T("无（参与型）", "n/a (participating)") : fmtM(be);
  }

  // ---------- Tab 2: vesting ----------
  function vestedFrac(m, cliff, accel) {
    if (accel) return 1;
    if (cliff) return m < 12 ? 0 : Math.min(1, Math.floor(m) / 48);
    return Math.min(1, m / 48);
  }
  function paintVesting() {
    const G = S.grant, m = S.month;
    const acquired = S.event !== "leave", terminated = S.event === "acqterm";
    const accel = (S.clause === "single" && acquired) || (S.clause === "double" && acquired && terminated);
    const fr = vestedFrac(m, S.cliff, accel);
    const vested = G * fr, returned = G - vested;
    const totalAfter = G + vested;
    const leaverPct = vested / totalAfter, stayerPct = G / totalAfter;

    const stage = (lab, fill, ghost, val) => `<div class="stage-bar"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${(fill * 100).toFixed(1)}%"></div>${ghost != null ? `<div class="fill ghost" style="width:${(ghost * 100).toFixed(1)}%"></div>` : ""}</div><span class="val">${val}</span></div>`;
    $("vest-out").innerHTML = `
      <div class="stages">
        ${stage(T("B 已归属", "B vested"), fr, m / 48, pct(fr, 1))}
        ${stage(T("B 退回", "B returned"), 1 - fr, null, pct(1 - fr, 1))}
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("B 已归属股数", "B's vested shares")}</div><div class="v ${fr > 0 ? "pos" : "neg"}">${sh(vested)}</div></div>
        <div class="stat"><div class="k">${T("退回并注销", "Returned & cancelled")}</div><div class="v">${sh(returned)}</div></div>
        <div class="stat"><div class="k">${T("A 持股（离职后）", "A's stake (after)")}</div><div class="v acc">${pct(stayerPct)}</div></div>
        <div class="stat"><div class="k">${T("B 持股（离职后）", "B's stake (after)")}</div><div class="v">${pct(leaverPct)}</div></div>
      </div>
      <div class="demo-log" style="margin-top:10px">
        <div>${T("归属规则", "Rule")}${T("：", ": ")}${S.cliff ? T("第 12 个月前为 0，满 12 个月归属 25%，之后每月 1/48", "0 before month 12, 25% at month 12, then 1/48 per month") : T("从第 1 个月起每月 1/48", "1/48 per month from month 1")}${accel ? T("；<b>加速条款触发，未归属部分全部归属</b>", "; <b>acceleration triggered — everything unvested vests</b>") : S.clause !== "none" ? T("；加速条款未触发（" + (S.clause === "single" ? "需要公司被收购" : "需要被收购且被无故解雇") + "）", "; acceleration not triggered (" + (S.clause === "single" ? "needs an acquisition" : "needs acquisition and termination without cause") + ")") : ""}${T("。", ".")}</div>
        <div>${T("已归属", "Vested")} = ${sh(G)} × ${accel ? "100%" : (S.cliff && m < 12) ? "0" : Math.floor(m) + "/48"} = <b>${sh(vested)}</b>${T("；A 的持股 = ", "; A's stake = ")}${sh(G)} ÷ (${sh(G)} + ${sh(vested)}) = <b>${pct(stayerPct)}</b>${T("。", ".")}</div>
        ${S.cliff && m >= 11 && m <= 12 ? `<div class="warn">${T("悬崖边缘：第 11 个月离开拿 0，第 12 个月拿 25%——“卡着悬崖走”是条款设计出来的均衡。", "Cliff edge: leave in month 11 and get 0, month 12 and get 25% — the cliff-timed departure is the equilibrium the clause creates.")}</div>` : ""}
        ${S.clause === "single" && acquired ? `<div class="warn">${T("单触发：B 拿了全部股份也可以立刻走人——收购方会为此压价。", "Single trigger: B can walk the day the deal closes with everything vested — acquirers pay less for that.")}</div>` : ""}
      </div>`;

    const cell = (title, cliff, hl) => {
      const f = vestedFrac(m, cliff, accel), v = G * f, sp = G / (G + v);
      return `<div class="cmp-cell ${hl ? "hl" : "cold"}"><h5>${title}</h5><div>${T("B 已归属", "B vested")}${T("：", ": ")}<b>${sh(v)}</b> (${pct(f)})</div><div>${T("A 离职后持股", "A's stake after")}${T("：", ": ")}<b>${pct(sp)}</b></div><div>${T("B 离职后持股", "B's stake after")}${T("：", ": ")}${pct(1 - sp)}</div></div>`;
    };
    $("vest-cmp").innerHTML = `<div class="cmp">${cell(T("12 个月悬崖", "12-month cliff"), true, S.cliff)}${cell(T("无悬崖", "No cliff"), false, !S.cliff)}</div>`;
    $("s-vest").textContent = pct(fr, 1);
  }

  // ---------- Tab 3: option grant ----------
  function paintOption() {
    const g = S.gpct / 100, V0 = S.gpost, n = S.rounds, d = S.dil / 100, s = S.strike / 100;
    const stake = g * Math.pow(1 - d, n);
    const cost = g * V0 * s * 1e6; // exercise cost in $
    const probs = S.scen.map((x) => x[1]);
    const psum = probs.reduce((a, b) => a + b, 0);
    let ev = 0;
    const rows = S.scen.map(([mult, p], i) => {
      const value = stake * mult * V0 * 1e6;
      const pay = Math.max(0, value - cost);
      const pn = psum > 0 ? p / psum : 0;
      ev += pn * pay;
      return `<tr><th>${mult === 0 ? T("归零", "Zero") : mult + "×"} (${fmtM(mult * V0)})</th><td><input class="pm-in" type="number" min="0" max="100" step="1" value="${p}" data-si="${i}" aria-label="prob" />%</td><td>${fmtK(value)}</td><td class="${pay > 0 && mult >= 10 ? "hl" : ""}">${fmtK(pay)}</td></tr>`;
    });
    $("opt-table").innerHTML = `<table class="pm"><tr><th>${T("退出倍数", "Exit multiple")}</th><th>${T("概率", "Prob.")}</th><th>${T("毛值", "Gross")}</th><th>${T("减行权成本", "Net of strike")}</th></tr>${rows.join("")}</table>`;
    root.querySelectorAll("#ct-opt-table input").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value); if (isFinite(v) && v >= 0) S.scen[+inp.dataset.si][1] = v; paintOption();
    }));
    const lines = [];
    lines.push(`<div>${T("退出时持股", "Stake at exit")} = ${S.gpct}% × (1 − ${S.dil}%)^${n} = <b>${(stake * 100).toFixed(4)}%</b>${T("；行权总成本", "; total exercise cost")} = ${S.gpct}% × ${fmtM(V0)} × ${S.strike}% = ${fmtK(cost)}${T("。", ".")}</div>`);
    lines.push(`<div>${T("期望价值", "Expected value")} = Σ p × max(0, ${T("毛值", "gross")} − ${T("成本", "cost")}) = <b>${fmtK(ev)}</b>${T("；按四年归属摊到每年 ≈ ", "; per year of a 4-year vest ≈ ")}<b>${fmtK(ev / 4)}</b>${T("。", ".")}</div>`);
    if (Math.abs(psum - 100) > 0.5) lines.push(`<div class="warn">${T("概率合计 " + psum + "%，已按比例归一化。", "Probabilities sum to " + psum + "%; normalized proportionally.")}</div>`);
    lines.push(`<div class="warn">${T("未扣清算优先与税；风险厌恶的人对这张彩票的确定性等价通常远低于期望值。", "Liquidation preferences and tax not deducted; a risk-averse person's certainty equivalent for this lottery is usually far below its expected value.")}</div>`);
    $("opt-log").innerHTML = lines.join("");
    $("s-ev").textContent = fmtK(ev);
  }

  // ---------- Tab 4: pool shuffle ----------
  function paintPool() {
    const pre = S.pre, R = S.raise, pool = S.pool / 100;
    const post = pre + R, invPct = R / post;
    // 投前建池：池 = pool（投后），投资人 = invPct，创始人 = 其余
    const A = { inv: invPct, pool, f: 1 - invPct - pool };
    // 投后建池：先 投资人 invPct / 创始人 1−invPct，再整体稀释 pool
    const B = { inv: invPct * (1 - pool), pool, f: (1 - invPct) * (1 - pool) };
    const cur = S.poolWhere === "pre" ? A : B;
    const bar = (lab, v, color) => `<div class="bar2"><span class="lab">${lab}</span><div class="track"><div class="fill" style="width:${(v * 100).toFixed(1)}%;background:${color}"></div></div><span class="val">${pct(v)}</span></div>`;
    $("pool-bars").innerHTML = bar(T("创始人", "Founders"), cur.f, "var(--orange)") + bar(T("投资人", "Investors"), cur.inv, "var(--blue)") + bar(T("期权池", "Option pool"), cur.pool, "var(--green)");
    const effPre = A.f * post;
    $("pool-cmp").innerHTML = `
      <div class="cmp">
        <div class="cmp-cell ${S.poolWhere === "pre" ? "hl" : "cold"}"><h5>${T("池子在投前建", "Pool created pre-money")}</h5><div>${T("创始人", "Founders")} <b>${pct(A.f)}</b> · ${T("投资人", "Investors")} ${pct(A.inv)} · ${T("池", "Pool")} ${pct(A.pool)}</div><div class="demo-meta">${T("创始人的有效投前估值", "Founders' effective pre-money")} = ${pct(A.f)} × ${fmtM(post)} = <b>${fmtM(effPre)}</b>${T("（不是 ", " (not ")}${fmtM(pre)}${T("）", ")")}</div></div>
        <div class="cmp-cell ${S.poolWhere === "post" ? "hl" : "cold"}"><h5>${T("池子在投后建", "Pool created post-money")}</h5><div>${T("创始人", "Founders")} <b>${pct(B.f)}</b> · ${T("投资人", "Investors")} ${pct(B.inv)} · ${T("池", "Pool")} ${pct(B.pool)}</div><div class="demo-meta">${T("投资人也被稀释", "Investors are diluted too")}${T("：", ": ")}${pct(invPct)} → ${pct(B.inv)}</div></div>
      </div>
      <div class="demo-log" style="margin-top:10px">
        <div class="bad">${T("创始人差", "Founders' gap")}${T("：", ": ")}<b>${((B.f - A.f) * 100).toFixed(1)} ${T("个百分点", "points")}</b> = ${fmtM((B.f - A.f) * post)}${T("——正好是投资人躲过的稀释 ", " — exactly the dilution the investor avoided: ")}${pct(invPct)} × ${pct(pool)} = ${pct(invPct * pool)}${T("。", ".")}</div>
        <div>${T("谈判要点：把池子大小和投前估值一起谈；投资人要 ", "Negotiating point: bargain pool size and pre-money together; if the investor wants a ")}${S.pool}%${T(" 的池子，等价于投前估值降低 ", " pool, that is equivalent to cutting the pre-money by ")}${fmtM(pre - effPre)}${T("。", ".")}</div>
      </div>`;
  }

  // ---------- wiring ----------
  function showTab(k) {
    S.tab = k;
    root.querySelectorAll("#ct-tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === k));
    for (const [id] of TABS) $("pane-" + id).style.display = id === k ? "" : "none";
  }
  root.querySelectorAll("#ct-tabs button").forEach((b) => b.addEventListener("click", () => showTab(b.dataset.tab)));
  const segWire = (id, attr, fn) => root.querySelectorAll("#ct-" + id + " button").forEach((b) => b.addEventListener("click", () => {
    root.querySelectorAll("#ct-" + id + " button").forEach((x) => x.classList.toggle("on", x === b)); fn(b.dataset[attr]);
  }));
  segWire("pref", "pref", (v) => { S.pref = v; paintWaterfall(); });
  segWire("cliff", "cliff", (v) => { S.cliff = v === "yes"; paintVesting(); });
  segWire("event", "event", (v) => { S.event = v; paintVesting(); });
  segWire("clause", "clause", (v) => { S.clause = v; paintVesting(); });
  segWire("where", "where", (v) => { S.poolWhere = v; paintPool(); });

  const onNum = (id, key, fn, min) => $(id).addEventListener("change", () => { const v = num(id, S[key]); S[key] = min != null ? Math.max(min, v) : v; $(id).value = S[key]; fn(); });
  onNum("fs", "founderShares", paintWaterfall, 1);
  onNum("ps", "poolShares", paintWaterfall, 0);
  onNum("inv", "invested", () => { if (S.post <= S.invested) { S.post = S.invested * 1.5; $("post").value = S.post; } paintWaterfall(); }, 0.1);
  onNum("post", "post", () => { if (S.post <= S.invested) { S.post = S.invested * 1.5; $("post").value = S.post; } paintWaterfall(); }, 0.1);
  onNum("grant", "grant", paintVesting, 1);
  onNum("gpct", "gpct", paintOption, 0.001);
  onNum("gpost", "gpost", paintOption, 0.1);
  onNum("strike", "strike", paintOption, 0);
  onNum("pre", "pre", paintPool, 0.1);
  onNum("raise", "raise", paintPool, 0.1);
  onNum("pool", "pool", () => { S.pool = Math.min(50, S.pool); $("pool").value = S.pool; paintPool(); }, 0);

  $("exit").addEventListener("input", (e) => { S.exit = +e.target.value; $("exit-v").textContent = S.exit; paintWaterfall(); });
  $("month").addEventListener("input", (e) => { S.month = +e.target.value; $("month-v").textContent = S.month; paintVesting(); });
  $("rounds").addEventListener("input", (e) => { S.rounds = +e.target.value; $("rounds-v").textContent = S.rounds; paintOption(); });
  $("dil").addEventListener("input", (e) => { S.dil = +e.target.value; $("dil-v").textContent = S.dil + "%"; paintOption(); });

  paintWaterfall();
  paintVesting();
  paintOption();
  paintPool();
}
