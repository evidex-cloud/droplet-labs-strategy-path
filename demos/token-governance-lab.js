// 交互演示：代币治理实验室——三个标签页。
// ① 鲸鱼之下的投票规则：一币一票 / 二次方投票（可女巫拆分）/ 信念投票 / 委托，加参与成本与闪电贷攻击（时间锁开关）。
// ② 二次方资助：6 个项目、可编辑捐款人，普通配捐 vs 二次方配捐，女巫拆分、串通、成对上限。
// ③ 代币激励模拟：104 周的发币 / 解锁 / 费用开关模型，输出价格指数、雇佣兵 vs 黏性流动性、解锁抛压时间线。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const fmt = (x, d = 0) => (Math.abs(x) >= 1e6 ? (x / 1e6).toFixed(1) + "M" : Math.abs(x) >= 1e4 ? (x / 1e3).toFixed(0) + "k" : x.toFixed(d));
  const pct = (x) => (x * 100).toFixed(0) + "%";

  // 简单的可重置伪随机数（让“重新随机”可复现）
  let seed = 7;
  const rng = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };

  // ───────────── 状态 ─────────────
  const S1 = { N: 60, conc: 0.5, whaleU: 1, cost: 0.3, sybilK: 1, lock: 26, topK: 5, attack: false, timelock: false, rentPct: 0.6, prefSeed: 7 };
  const S2 = { pool: 10000, pairwise: false, projects: [
    { n: 1, a: 100, k: 1 }, { n: 100, a: 1, k: 1 }, { n: 20, a: 5, k: 1 }, { n: 8, a: 50, k: 1 }, { n: 40, a: 2, k: 1 }, { n: 3, a: 200, k: 1 },
  ], fake: 0 };
  const S3 = { emit: 100, emitEnd: 40, cliffWeek: 52, cliffPct: 25, feeShare: 0 };
  let tab = 1;

  const pName = (i) => T(["项目 A", "项目 B", "项目 C", "项目 D", "项目 E", "项目 F"][i], ["Project A", "Project B", "Project C", "Project D", "Project E", "Project F"][i]);

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🗳️ 代币治理实验室：鲸鱼、女巫、闪电贷与雇佣兵资本", "🗳️ Token governance lab: whales, Sybils, flash loans and mercenary capital")}</div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("鲸鱼决定性（4 种规则）", "Whale decisive (of 4 rules)")}</div><div class="v acc" id="tg-st1">–</div></div>
        <div class="stat"><div class="k">${T("女巫下 QF 扭曲", "QF distortion under Sybil")}</div><div class="v" id="tg-st2">–</div></div>
        <div class="stat"><div class="k">${T("解锁抛压", "Unlock sell pressure")}</div><div class="v" id="tg-st3">–</div></div>
        <div class="stat"><div class="k">${T("第 104 周黏性流动性占比", "Sticky liquidity share, wk 104")}</div><div class="v" id="tg-st4">–</div></div>
      </div>
      <div class="demo-block">
        <div class="demo-seg" id="tg-tabs">
          <button data-tab="1" class="on">${T("① 鲸鱼之下的投票规则", "① Voting rules under whales")}</button>
          <button data-tab="2">${T("② 二次方资助", "② Quadratic funding")}</button>
          <button data-tab="3">${T("③ 代币激励模拟", "③ Token incentive simulator")}</button>
        </div>
      </div>
      <div id="tg-p1"></div>
      <div id="tg-p2" style="display:none"></div>
      <div id="tg-p3" style="display:none"></div>
      <p class="demo-tip">${T(
        "先在标签页 ① 把一头鲸鱼在二次方投票下<strong>拆成 20 个钱包</strong>，看它从少数派变回赢家——“身份”就是整个设计问题；再按“闪电贷攻击”，开关时间锁看攻击失效。然后到标签页 ③ 把发币结束周拖到第 26 周，看雇佣兵流动性<strong>下一周就走</strong>，而黏性流动性只跟真实用户走。",
        "In tab ①, split one whale into <strong>20 wallets</strong> under quadratic voting and watch it go from minority back to winner — identity is the whole design problem; then press “flash-loan attack” and toggle the time-lock to see the attack fail. In tab ③, drag the emissions end to week 26 and watch mercenary liquidity <strong>leave the very next week</strong>, while sticky liquidity only follows real users."
      )}</p>
    </div>`;

  root.querySelectorAll("#tg-tabs button").forEach((b) => b.addEventListener("click", () => {
    tab = +b.dataset.tab;
    root.querySelectorAll("#tg-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    [1, 2, 3].forEach((i) => { root.querySelector("#tg-p" + i).style.display = i === tab ? "" : "none"; });
  }));

  // ═══════════════════ 标签页 ①：投票规则 ═══════════════════
  const p1 = root.querySelector("#tg-p1");
  p1.innerHTML = `
    <div class="demo-grid">
      <div class="demo-block">
        <label class="demo-label">${T("持有人数 N =", "Holders N =")} <b id="tg-N">${S1.N}</b></label>
        <input class="demo-slider" type="range" min="20" max="200" step="10" value="${S1.N}" id="tg-N-in" />
        <label class="demo-label">${T("集中度（鲸鱼份额与长尾陡峭度）=", "Concentration (whale share and tail steepness) =")} <b id="tg-conc">${S1.conc.toFixed(2)}</b></label>
        <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${S1.conc}" id="tg-conc-in" />
        <label class="demo-label">${T("鲸鱼对提案的态度（−1 反对 … +1 支持）=", "Whale's stance on the proposal (−1 against … +1 for) =")} <b id="tg-wu">${S1.whaleU.toFixed(1)}</b></label>
        <input class="demo-slider" type="range" min="-1" max="1" step="0.1" value="${S1.whaleU}" id="tg-wu-in" />
        <label class="demo-label">${T("参与成本（理性无知：小持有人弃权）=", "Participation cost (rational ignorance: small holders drop out) =")} <b id="tg-cost">${S1.cost.toFixed(2)}</b></label>
        <input class="demo-slider" type="range" min="0" max="1" step="0.05" value="${S1.cost}" id="tg-cost-in" />
        <div class="demo-btns"><button class="demo-btn" id="tg-reshuffle">${T("重新随机小持有人的偏好", "Reshuffle small holders' preferences")}</button></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("二次方投票：鲸鱼拆成 k 个钱包，k =", "Quadratic voting: whale splits into k wallets, k =")} <b id="tg-k">${S1.sybilK}</b></label>
        <input class="demo-slider" type="range" min="1" max="50" step="1" value="${S1.sybilK}" id="tg-k-in" />
        <label class="demo-label">${T("信念投票：最长锁仓（周）=", "Conviction voting: max lock (weeks) =")} <b id="tg-lock">${S1.lock}</b></label>
        <input class="demo-slider" type="range" min="0" max="104" step="2" value="${S1.lock}" id="tg-lock-in" />
        <label class="demo-label">${T("委托：前 k 大持有人当代表，k =", "Delegation: top-k holders as delegates, k =")} <b id="tg-topk">${S1.topK}</b></label>
        <input class="demo-slider" type="range" min="2" max="15" step="1" value="${S1.topK}" id="tg-topk-in" />
        <label class="demo-label">${T("闪电贷：攻击者可租到的供给比例 =", "Flash loan: share of supply the attacker can rent =")} <b id="tg-rent">${pct(S1.rentPct)}</b></label>
        <input class="demo-slider" type="range" min="0.1" max="0.9" step="0.05" value="${S1.rentPct}" id="tg-rent-in" />
        <div class="demo-btns">
          <button class="demo-btn" id="tg-attack">${T("⚡ 闪电贷攻击：租票一个区块", "⚡ Flash-loan attack: rent votes for one block")}</button>
          <button class="demo-btn" id="tg-timelock">${T("🔒 时间锁 / 快照：关", "🔒 Time-lock / snapshot: off")}</button>
        </div>
      </div>
    </div>
    <div class="demo-block">
      <label class="demo-label">${T("四种规则下的结果（提案：把费用开关打开）", "Outcomes under four rules (proposal: turn on the fee switch)")}</label>
      <div id="tg-vtable"></div>
      <div id="tg-vbars"></div>
      <div class="demo-log" id="tg-vlog"></div>
    </div>`;

  function holders() {
    // 代币分布：鲸鱼份额 w，其余按指数衰减的长尾；偏好来自可复现的随机数
    seed = S1.prefSeed;
    const N = S1.N, w = 0.1 + 0.6 * S1.conc;
    const rest = [];
    for (let i = 0; i < N - 1; i++) rest.push(Math.exp(-3 * S1.conc * i / (N - 1)));
    const rs = rest.reduce((a, b) => a + b, 0);
    const hs = [{ tok: 1e6 * w, u: S1.whaleU, whale: true }];
    for (let i = 0; i < N - 1; i++) {
      const sign = rng() < 0.62 ? -1 : 1;
      hs.push({ tok: 1e6 * (1 - w) * rest[i] / rs, u: sign * (0.2 + 0.8 * rng()), whale: false });
    }
    return hs;
  }

  // 参与门槛：|偏好强度| × √(持仓 / 小持有人中位数) ≥ 参与成本（持仓越小、越无所谓，越容易弃权——理性无知）
  const medianSmall = (hs) => { const a = hs.filter((h) => !h.whale).map((h) => h.tok).sort((x, y) => x - y); return a[Math.floor(a.length / 2)] || 1; };

  // 每种规则：返回 { yes, no, turnout, whaleShare, decisive }
  function tally(hs, rule, opts = {}) {
    const med = medianSmall(hs);
    const votes = (h, flipWhale) => {
      const u = h.whale && flipWhale ? -h.u : h.u;
      const participates = h.whale || rule === "deleg" || Math.abs(u) * Math.sqrt(h.tok / med) >= S1.cost * 2;
      if (!participates || u === 0) return 0;
      let v = 0;
      if (rule === "1t1v") v = h.tok;
      else if (rule === "qv") v = h.whale ? Math.sqrt(S1.sybilK) * Math.sqrt(h.tok) : Math.sqrt(h.tok);
      else if (rule === "conv") v = h.tok * (1 + Math.abs(u) * S1.lock / 26);
      return Math.sign(u) * v;
    };
    const run = (flip) => {
      let yes = 0, no = 0, cast = 0, whaleV = 0;
      if (rule === "deleg") {
        // 前 k 大持有人是代表；其余把票委托给立场相同的代表（按代币量最大者），没有同立场代表则弃权
        const sorted = [...hs].sort((a, b) => b.tok - a.tok);
        const dels = sorted.slice(0, S1.topK).map((d) => ({ ...d, u: d.whale && flip ? -d.u : d.u, pool: d.tok }));
        for (const h of sorted.slice(S1.topK)) {
          const same = dels.find((d) => Math.sign(d.u) === Math.sign(h.u));
          if (same) same.pool += h.tok;
        }
        for (const d of dels) { const v = Math.sign(d.u) * d.pool; if (v > 0) yes += v; else no -= v; cast += Math.abs(v); if (d.whale) whaleV = Math.abs(v); }
        const turnout = cast / 1e6;
        return { yes, no, turnout, whaleShare: cast ? whaleV / cast : 0 };
      }
      let tokCast = 0;
      for (const h of hs) { const v = votes(h, flip); if (v > 0) yes += v; else no -= v; if (v !== 0) tokCast += h.tok; cast += Math.abs(v); if (h.whale) whaleV = Math.abs(v); }
      return { yes, no, turnout: tokCast / 1e6, whaleShare: cast ? whaleV / cast : 0 };
    };
    const a = run(false), b = run(true);
    return { ...a, decisive: (a.yes > a.no) !== (b.yes > b.no) };
  }

  function paintVoting() {
    const hs = holders();
    const rules = [
      ["1t1v", T("一币一票", "One token, one vote")],
      ["qv", T("二次方投票", "Quadratic voting") + (S1.sybilK > 1 ? T("（鲸鱼拆 " + S1.sybilK + " 个钱包）", " (whale split into " + S1.sybilK + " wallets)") : "")],
      ["conv", T("信念投票（锁仓加权）", "Conviction voting (lock-weighted)")],
      ["deleg", T("委托给前 " + S1.topK + " 大持有人", "Delegation to top " + S1.topK)],
    ];
    const res = rules.map(([r, name]) => ({ r, name, ...tally(hs, r) }));
    const rows = res.map((x) => `<tr><th>${x.name}</th><td>${fmt(x.yes)}</td><td>${fmt(x.no)}</td><td class="${x.yes > x.no ? "hl" : ""}">${x.yes > x.no ? T("通过", "Passes") : T("否决", "Fails")}</td><td>${pct(x.turnout)}</td><td>${pct(x.whaleShare)}</td><td>${x.decisive ? `<span class="pill bad">${T("决定性", "decisive")}</span>` : `<span class="pill ok">${T("非决定性", "not decisive")}</span>`}</td></tr>`).join("");
    p1.querySelector("#tg-vtable").innerHTML = `<table class="pm"><tr><th>${T("规则", "Rule")}</th><th>${T("赞成", "Yes")}</th><th>${T("反对", "No")}</th><th>${T("结果", "Outcome")}</th><th>${T("投票率（按代币）", "Turnout (tokens)")}</th><th>${T("鲸鱼票权份额", "Whale's vote share")}</th><th>${T("鲸鱼是否决定结果", "Whale decisive?")}</th></tr>${rows}</table>`;
    p1.querySelector("#tg-vbars").innerHTML = res.map((x) => `<div class="bar2"><div class="lab">${x.name.split(T("（", " ("))[0]}</div><div class="track"><div class="fill" style="width:${(x.whaleShare * 100).toFixed(1)}%;background:${x.decisive ? "var(--red)" : "var(--orange)"}"></div></div><div class="val">${pct(x.whaleShare)}</div></div>`).join("");

    const whale = hs[0];
    const small = hs.slice(1);
    const against = small.filter((h) => h.u < 0).length;
    const lines = [];
    lines.push(`<div>${T("鲸鱼持有", "The whale holds")} <b>${pct(whale.tok / 1e6)}</b>${T("；其余 ", "; the other ")}${small.length}${T(" 位小持有人中 ", " small holders include ")}${against}${T(" 位反对提案。一币一票下，鲸鱼输的条件是小持有人投票率超过 ", " who oppose it. Under one-token-one-vote the whale loses only if small-holder turnout exceeds ")}<b>${pct(Math.min(1, whale.tok / (1e6 - whale.tok)))}</b>${T("。", ".")}</div>`);
    const qv = res[1];
    if (S1.sybilK === 1) lines.push(`<div class="ok">${T("二次方投票：鲸鱼的票从 √代币 计算，票权份额降到 ", "Quadratic voting: the whale's votes are √tokens, its share drops to ")}${pct(qv.whaleShare)}${T("。把 k 拖到 20 试试。", ". Now drag k to 20.")}</div>`);
    else lines.push(`<div class="bad">${T("女巫：拆成 ", "Sybil: split into ")}${S1.sybilK}${T(" 个钱包后，鲸鱼的二次方票权乘以 √", " wallets, the whale's quadratic voting power is multiplied by √")}${S1.sybilK} ≈ ${Math.sqrt(S1.sybilK).toFixed(1)}${T("——没有身份层，凹的投票规则奖励分身。", " — without an identity layer, concave rules reward clones.")}</div>`);
    lines.push(`<div class="warn">${T("参与成本 ", "Participation cost ")}${S1.cost.toFixed(2)}${T("：投票率 ", ": turnout ")}${pct(res[0].turnout)}${T("；委托把小持有人的固定成本转给代表，投票率升到 ", "; delegation shifts the fixed cost to delegates, turnout rises to ")}${pct(res[3].turnout)}${T("，但前 ", ", but the top ")}${S1.topK}${T(" 名代表掌握全部票。", " delegates cast every vote.")}</div>`);

    // 闪电贷攻击：一币一票下，攻击者租 rentPct 的供给投“把金库转给我”，其余所有参与者投反对
    if (S1.attack) {
      const rented = 1e6 * S1.rentPct;
      const med = medianSmall(hs);
      let defenders = 0;
      for (const h of hs) if (h.whale || Math.abs(h.u) * Math.sqrt(h.tok / med) >= S1.cost * 2) defenders += h.tok;
      const counted = S1.timelock ? 0 : rented;
      const ok = counted > defenders;
      lines.push(`<div class="${ok ? "bad" : "ok"}"><b>${T("⚡ 闪电贷攻击（提案：把金库转给攻击者）", "⚡ Flash-loan attack (proposal: send the treasury to the attacker)")}</b>${T("：攻击者在一个区块内租到 ", ": the attacker rents ")}${fmt(rented)}${T(" 票；参与的诚实持有人合计 ", " votes for one block; participating honest holders total ")}${fmt(defenders)}${T(" 票反对。", " against. ")}${S1.timelock
        ? T("时间锁 / 快照开启：投票权按提案创建时的快照计算，且执行延迟 48 小时——租来的票在下一个区块就还回去了，计入 0 票。<b>攻击失败。</b>", "Time-lock / snapshot on: voting power is measured at the proposal snapshot and execution is delayed 48 hours — rented tokens are returned next block and count for 0. <b>Attack fails.</b>")
        : ok ? T("没有时间锁：同一笔交易里投票并执行，<b>金库被抽走</b>——这就是 2022 年 Beanstalk 的路径。", "No time-lock: vote and execute in the same transaction — <b>the treasury is drained</b>. That was Beanstalk's path in 2022.")
          : T("没有时间锁，但租到的票不够多——把“可租比例”拖高试试；2022 年攻击者租到了约三分之二。", "No time-lock, but the rented votes are not enough — drag the rentable share up; the 2022 attacker rented about two-thirds.")}</div>`);
    }
    p1.querySelector("#tg-vlog").innerHTML = lines.join("");
    const dec = res.filter((x) => x.decisive).length;
    const st1 = root.querySelector("#tg-st1"); st1.textContent = dec + " / 4"; st1.className = "v " + (dec >= 3 ? "neg" : dec >= 1 ? "acc" : "pos");
  }

  const bind1 = (id, key, fmtEl, f = (v) => +v) => p1.querySelector(id).addEventListener("input", (e) => { S1[key] = f(e.target.value); if (fmtEl) fmtEl(); paintVoting(); });
  bind1("#tg-N-in", "N", () => { p1.querySelector("#tg-N").textContent = S1.N; });
  bind1("#tg-conc-in", "conc", () => { p1.querySelector("#tg-conc").textContent = S1.conc.toFixed(2); });
  bind1("#tg-wu-in", "whaleU", () => { p1.querySelector("#tg-wu").textContent = S1.whaleU.toFixed(1); });
  bind1("#tg-cost-in", "cost", () => { p1.querySelector("#tg-cost").textContent = S1.cost.toFixed(2); });
  bind1("#tg-k-in", "sybilK", () => { p1.querySelector("#tg-k").textContent = S1.sybilK; });
  bind1("#tg-lock-in", "lock", () => { p1.querySelector("#tg-lock").textContent = S1.lock; });
  bind1("#tg-topk-in", "topK", () => { p1.querySelector("#tg-topk").textContent = S1.topK; });
  bind1("#tg-rent-in", "rentPct", () => { p1.querySelector("#tg-rent").textContent = pct(S1.rentPct); });
  p1.querySelector("#tg-reshuffle").addEventListener("click", () => { S1.prefSeed = Math.floor(Math.random() * 1e6) + 1; paintVoting(); });
  p1.querySelector("#tg-attack").addEventListener("click", (e) => { S1.attack = !S1.attack; e.target.classList.toggle("active", S1.attack); paintVoting(); });
  p1.querySelector("#tg-timelock").addEventListener("click", (e) => { S1.timelock = !S1.timelock; e.target.classList.toggle("active", S1.timelock); e.target.textContent = S1.timelock ? T("🔒 时间锁 / 快照：开", "🔒 Time-lock / snapshot: on") : T("🔒 时间锁 / 快照：关", "🔒 Time-lock / snapshot: off"); paintVoting(); });

  // ═══════════════════ 标签页 ②：二次方资助 ═══════════════════
  const p2 = root.querySelector("#tg-p2");
  p2.innerHTML = `
    <div class="demo-block">
      <label class="demo-label">${T("配捐池 =", "Matching pool =")} <input class="pm-in" id="tg-pool" value="${S2.pool}" style="width:80px" /> ${T("　每个项目：捐款人数 × 每人金额；“女巫 k”= 其中一位捐款人把自己的钱拆进 k 个钱包（1 = 不拆）", "　Per project: donors × amount each; “Sybil k” = one donor splits their money across k wallets (1 = none)")}</label>
      <div id="tg-qtable"></div>
      <div class="demo-btns">
        <button class="demo-btn" id="tg-sybil">${T("👥 女巫拆分：项目 A 的捐款人拆成 20 个钱包", "👥 Sybil split: Project A's donor splits into 20 wallets")}</button>
        <button class="demo-btn" id="tg-collude">${T("🤝 串通：项目 F 自己“捐” 50 × 1（钱回流）", "🤝 Collusion: Project F “donates” 50 × 1 to itself (money flows back)")}</button>
        <button class="demo-btn" id="tg-pair">${T("成对上限：关", "Pairwise bound: off")}</button>
        <button class="demo-btn" id="tg-qreset">${T("重置", "Reset")}</button>
      </div>
    </div>
    <div class="demo-grid">
      <div class="demo-block"><label class="demo-label">${T("普通配捐（按自筹金额比例）", "Plain matching (pro rata to self-funding)")}</label><div id="tg-qplain"></div></div>
      <div class="demo-block"><label class="demo-label">${T("二次方配捐 F = (Σ√c)²，配捐按池子等比缩放", "Quadratic matching F = (Σ√c)², scaled to the pool")}</label><div id="tg-qqf"></div></div>
    </div>
    <div class="demo-block"><div id="tg-qres"></div><div class="demo-log" id="tg-qlog"></div></div>`;

  function qfCompute(projects, pairwise, fake) {
    return projects.map((p, i) => {
      const n = Math.max(0, Math.round(p.n)), a = Math.max(0, p.a), k = Math.max(1, Math.round(p.k));
      let self = n * a, sumSqrt;
      if (k > 1 && n >= 1) sumSqrt = (n - 1) * Math.sqrt(a) + (pairwise ? Math.sqrt(a) : Math.sqrt(k * a));
      else sumSqrt = n * Math.sqrt(a);
      let fakeCost = 0;
      if (i === 5 && fake > 0) { // 串通：fake 个 1 元的假捐款人；成对上限下它们高度相关，折叠成一位
        self += fake; fakeCost = fake;
        sumSqrt += pairwise ? Math.sqrt(fake) : fake * 1;
      }
      const F = sumSqrt * sumSqrt;
      return { self, sumSqrt, F, raw: Math.max(0, F - self), fakeCost };
    });
  }

  function paintQF() {
    const rows = S2.projects.map((p, i) => `<tr><th>${pName(i)}</th><td><input class="pm-in" data-i="${i}" data-f="n" value="${p.n}" /></td><td><input class="pm-in" data-i="${i}" data-f="a" value="${p.a}" /></td><td><input class="pm-in" data-i="${i}" data-f="k" value="${p.k}" /></td></tr>`).join("");
    p2.querySelector("#tg-qtable").innerHTML = `<table class="pm"><tr><th></th><th>${T("捐款人数", "Donors")}</th><th>${T("每人金额", "Each")}</th><th>${T("女巫 k", "Sybil k")}</th></tr>${rows}</table>`;
    p2.querySelectorAll("#tg-qtable input").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value); if (!isFinite(v)) return;
      S2.projects[+inp.dataset.i][inp.dataset.f] = v; paintQF();
    }));
    const r = qfCompute(S2.projects, S2.pairwise, S2.fake);
    const sumSelf = r.reduce((s, x) => s + x.self, 0) || 1, sumRaw = r.reduce((s, x) => s + x.raw, 0) || 1;
    const plain = r.map((x) => S2.pool * x.self / sumSelf), qf = r.map((x) => S2.pool * x.raw / sumRaw);
    const maxP = Math.max(...plain, 1), maxQ = Math.max(...qf, 1);
    const bars = (arr, mx, color) => arr.map((v, i) => `<div class="bar2"><div class="lab">${pName(i)}</div><div class="track"><div class="fill" style="width:${(v / mx * 100).toFixed(1)}%;background:${color}"></div></div><div class="val">${fmt(v)}</div></div>`).join("");
    p2.querySelector("#tg-qplain").innerHTML = bars(plain, maxP, "var(--blue)");
    p2.querySelector("#tg-qqf").innerHTML = bars(qf, maxQ, "var(--orange)");
    p2.querySelector("#tg-qres").innerHTML = `<table class="pm"><tr><th></th><th>${T("自筹", "Self-funded")}</th><th>Σ√c</th><th>F = (Σ√c)²</th><th>${T("普通配捐", "Plain match")}</th><th>${T("二次方配捐", "QF match")}</th><th>${T("QF 总资金", "QF total")}</th></tr>${r.map((x, i) => `<tr><th>${pName(i)}</th><td>${fmt(x.self)}</td><td>${x.sumSqrt.toFixed(1)}</td><td>${fmt(x.F)}</td><td>${fmt(plain[i])}</td><td class="${qf[i] === maxQ ? "hl" : ""}">${fmt(qf[i])}</td><td>${fmt(x.self + qf[i])}</td></tr>`).join("")}</table>`;

    // 无女巫、无串通的基准，用来算扭曲
    const base = qfCompute(S2.projects.map((p) => ({ ...p, k: 1 })), false, 0);
    const baseRaw = base.reduce((s, x) => s + x.raw, 0) || 1;
    const lines = [];
    lines.push(`<div>${T("项目 A（1 人 × 100）与项目 B（100 人 × 1）自筹相同，二次方配捐下 B 的 F = 100² = 10,000，A 的 F = 100——配捐奖励“人数”而不是“金额”。", "Project A (1 × 100) and Project B (100 × 1) raise the same amount themselves; under QF, B's F = 100² = 10,000 and A's F = 100 — the match rewards headcount, not money.")}</div>`);
    S2.projects.forEach((p, i) => {
      if (p.k > 1) {
        const share = qf[i] / S2.pool, bshare = S2.pool * base[i].raw / baseRaw / S2.pool;
        lines.push(`<div class="${S2.pairwise ? "ok" : "bad"}">${pName(i)}${T("：一位捐款人拆成 ", ": one donor split into ")}${p.k}${T(" 个钱包。", " wallets. ")}${S2.pairwise
          ? T("成对上限开启：这 " + p.k + " 个钱包总是同时出现，两两之间的协调补贴被压到零，等同于一位捐款人——配捐份额 " + pct(share) + "。", "Pairwise bound on: these " + p.k + " wallets always co-occur, so the pairwise coordination subsidies between them are squeezed to zero and they count as one donor — match share " + pct(share) + ".")
          : T("Σ√c 从 √a 变成 √(k·a)，这部分资金乘以 " + p.k + "；配捐份额从 " + pct(bshare) + " 涨到 " + pct(share) + "。", "Σ√c goes from √a to √(k·a), multiplying that donor's funding by " + p.k + "; match share rises from " + pct(bshare) + " to " + pct(share) + ".")}</div>`);
      }
    });
    if (S2.fake > 0) {
      const gain = qf[5] - S2.pool * base[5].raw / baseRaw;
      lines.push(`<div class="${S2.pairwise ? "ok" : "bad"}">${T("串通：项目 F 用 " + S2.fake + " 个钱包各“捐” 1（钱回流给自己，真实成本≈0）。", "Collusion: Project F “donates” 1 from each of " + S2.fake + " wallets (money flows back, real cost ≈ 0). ")}${T("配捐变化 ", "Match changes by ")}<b>${(gain >= 0 ? "+" : "") + fmt(gain)}</b>${S2.pairwise ? T("——成对上限把这批高度相关的钱包折叠成一位捐款人。", " — the pairwise bound collapses these highly correlated wallets into one donor.") : T("——这是从配捐池里几乎免费提款。", " — a nearly free withdrawal from the matching pool.")}</div>`);
    }
    if (S2.pairwise) lines.push(`<div>${T("成对上限（Buterin 2019）：配捐 = Σ 两两之间的 2√(c_i c_h)，每一对设上限；总是一起出现的钱包被视为相关，不需要知道谁是谁。", "Pairwise bound (Buterin 2019): match = Σ over pairs of 2√(c_i c_h), each pair capped; wallets that always co-occur are treated as correlated, with no need to know who anyone is.")}</div>`);
    p2.querySelector("#tg-qlog").innerHTML = lines.join("");

    // 统计：女巫下 QF 扭曲 = 有女巫/串通时项目 A 或 F 的份额 ÷ 无女巫基准
    let dist = 1;
    S2.projects.forEach((p, i) => { if (p.k > 1 || (i === 5 && S2.fake > 0)) { if (base[i].F > 0) dist = Math.max(dist, r[i].F / base[i].F); } });
    const st2 = root.querySelector("#tg-st2"); st2.textContent = "×" + dist.toFixed(1); st2.className = "v " + (dist > 3 ? "neg" : dist > 1.2 ? "acc" : "pos");
  }
  p2.querySelector("#tg-pool").addEventListener("change", (e) => { const v = parseFloat(e.target.value); if (isFinite(v) && v > 0) S2.pool = v; paintQF(); });
  p2.querySelector("#tg-sybil").addEventListener("click", () => { S2.projects[0].k = S2.projects[0].k > 1 ? 1 : 20; paintQF(); });
  p2.querySelector("#tg-collude").addEventListener("click", () => { S2.fake = S2.fake ? 0 : 50; paintQF(); });
  p2.querySelector("#tg-pair").addEventListener("click", (e) => { S2.pairwise = !S2.pairwise; e.target.classList.toggle("active", S2.pairwise); e.target.textContent = S2.pairwise ? T("成对上限：开", "Pairwise bound: on") : T("成对上限：关", "Pairwise bound: off"); paintQF(); });
  p2.querySelector("#tg-qreset").addEventListener("click", () => { S2.projects = [{ n: 1, a: 100, k: 1 }, { n: 100, a: 1, k: 1 }, { n: 20, a: 5, k: 1 }, { n: 8, a: 50, k: 1 }, { n: 40, a: 2, k: 1 }, { n: 3, a: 200, k: 1 }]; S2.fake = 0; S2.pairwise = false; p2.querySelector("#tg-pair").classList.remove("active"); p2.querySelector("#tg-pair").textContent = T("成对上限：关", "Pairwise bound: off"); paintQF(); });

  // ═══════════════════ 标签页 ③：代币激励模拟 ═══════════════════
  const p3 = root.querySelector("#tg-p3");
  p3.innerHTML = `
    <div class="demo-grid">
      <div class="demo-block">
        <label class="demo-label">${T("流动性挖矿发币量（千枚 / 周）=", "Liquidity-mining emissions (k tokens / week) =")} <b id="tg-emit">${S3.emit}</b></label>
        <input class="demo-slider" type="range" min="0" max="300" step="10" value="${S3.emit}" id="tg-emit-in" />
        <label class="demo-label">${T("发币结束周 =", "Emissions end at week")} <b id="tg-emitEnd">${S3.emitEnd}</b></label>
        <input class="demo-slider" type="range" min="4" max="104" step="2" value="${S3.emitEnd}" id="tg-emitEnd-in" />
        <label class="demo-label">${T("费用开关：手续费分给持有人的比例 =", "Fee switch: share of fees to holders =")} <b id="tg-fee">${S3.feeShare}%</b></label>
        <input class="demo-slider" type="range" min="0" max="100" step="5" value="${S3.feeShare}" id="tg-fee-in" />
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("团队 / 投资人悬崖解锁周 =", "Team / investor cliff unlock at week")} <b id="tg-cliff">${S3.cliffWeek}</b></label>
        <input class="demo-slider" type="range" min="8" max="100" step="4" value="${S3.cliffWeek}" id="tg-cliff-in" />
        <label class="demo-label">${T("悬崖一次解锁团队份额的 =", "Cliff unlocks this share of the team allocation:")} <b id="tg-cliffPct">${S3.cliffPct}%</b></label>
        <input class="demo-slider" type="range" min="0" max="50" step="5" value="${S3.cliffPct}" id="tg-cliffPct-in" />
        <div class="demo-meta">${T("固定假设：总量 10 亿枚，初始流通 2 亿，团队 2 亿（悬崖后 156 周线性归属）；用户增长依赖补贴与价格动量；雇佣兵资本追逐收益率，黏性流动性只跟用户走。所有数字为示意。", "Fixed assumptions: 1B supply, 200M circulating at start, 200M to the team (linear over 156 weeks after the cliff); user growth depends on subsidy and price momentum; mercenary capital chases yield, sticky liquidity follows users only. All numbers are illustrative.")}</div>
      </div>
    </div>
    <div class="demo-grid">
      <div class="demo-block"><label class="demo-label">${T("代币价格指数（青）与用户指数（蓝），起点 = 1", "Token price index (teal) and user index (blue), start = 1")}</label><div id="tg-c1"></div></div>
      <div class="demo-block"><label class="demo-label">${T("流动性（百万美元）：雇佣兵（红）vs 黏性（绿）", "Liquidity ($M): mercenary (red) vs sticky (green)")}</label><div id="tg-c2"></div></div>
    </div>
    <div class="demo-block"><label class="demo-label">${T("每周净卖压（百万枚）——解锁与发币在市场上的供给", "Weekly net sell pressure (M tokens) — unlocks and emissions hitting the market")}</label><div id="tg-c3"></div><div class="demo-log" id="tg-slog"></div></div>`;

  function simulate() {
    const W = 104, team = 200e6, linearPer = team * (1 - S3.cliffPct / 100) / 156;
    let circ = 200e6, P = 1, U = 10000, Sl = 10e6, M = 0, prevP = 1;
    const out = [];
    for (let t = 0; t <= W; t++) {
      const E = t < S3.emitEnd ? S3.emit * 1000 : 0;
      const unlock = t === S3.cliffWeek ? team * S3.cliffPct / 100 : (t > S3.cliffWeek ? linearPer : 0);
      const R = U * 1; // 手续费（美元/周）
      const H = (S3.feeShare / 100) * R, lpFee = R - H;
      // 流动性
      const stickyTarget = U * 1500;
      const yieldTotal = E * P + lpFee;
      const mTarget = Math.min(60e6, 0.5 * yieldTotal / 0.003); // 雇佣兵资本追逐收益率（外部机会约 0.3%/周）
      // 卖压：雇佣兵卖掉 85% 的发币，解锁者卖一半
      const sellTok = 0.85 * E + (t === S3.cliffWeek ? 0.5 : 0.3) * unlock;
      const buyUsd = 20 * U + H * 60;
      const depth = 0.08 * circ * P;
      const dP = Math.max(-0.25, Math.min(0.25, 0.6 * (buyUsd - sellTok * P) / depth));
      out.push({ t, P, U, Sl, M, sellTok, unlock, E, circ, sticky: Sl / (Sl + M || 1) });
      // 更新
      const mom = Math.max(-0.2, Math.min(0.2, (P - prevP) / prevP));
      prevP = P;
      const g = 0.012 + 0.03 * Math.min(2, E / 100000) + 0.25 * mom - 0.015;
      U = Math.max(500, U * (1 + g));
      Sl = Sl + 0.06 * (stickyTarget - Sl);
      M = M + 0.9 * (mTarget - M);
      P = Math.max(0.02, P * (1 + dP));
      circ += E + unlock;
    }
    return out;
  }

  // 在 lineChart 的 SVG 上追加多条竖直标记线（解锁周、发币结束周）
  function addMarkers(res, marks, lo, hi) {
    const W = 560, H = 280, plotL = 50, plotR = W - 14, plotT = 16, plotB = H - 32;
    let extra = "";
    marks.forEach(([x, label, cls], j) => {
      if (x < lo || x > hi) return;
      const px = plotL + (x - lo) / (hi - lo) * (plotR - plotL);
      const anchor = px > plotR - 60 ? "end" : "middle";
      extra += `<line x1="${px.toFixed(1)}" y1="${plotT}" x2="${px.toFixed(1)}" y2="${plotB}" stroke="${cls}" stroke-width="1.5" stroke-dasharray="3 3"/><text class="lbl-axis" x="${px.toFixed(1)}" y="${j === 0 ? plotT - 3 : plotT + 11}" text-anchor="${anchor}" style="fill:${cls}">${label}</text>`;
    });
    return { ...res, svg: res.svg.replace("</svg>", extra + "</svg>") };
  }

  function paintSim() {
    const d = simulate();
    const at = (arr, key) => (x) => { const i = Math.max(0, Math.min(arr.length - 1, Math.round(x))); return arr[i][key]; };
    const marks = [[S3.cliffWeek, T("悬崖解锁", "cliff unlock"), "var(--red)"], [S3.emitEnd, T("发币结束", "emissions end"), "var(--muted)"]];
    const U0 = d[0].U;
    const c1 = addMarkers(lineChart({ fns: [{ f: at(d, "P"), cls: "line" }, { f: (x) => at(d, "U")(x) / U0, cls: "line2" }], lo: 0, hi: 104, xlabel: T("周", "week"), forceZero: true, samples: 104, uid: "tg1" }), marks, 0, 104);
    p3.querySelector("#tg-c1").innerHTML = chartBlock(c1, [["var(--orange)", T("价格指数", "Price index")], ["var(--blue)", T("用户指数", "User index")]]);
    const c2 = addMarkers(lineChart({ fns: [{ f: (x) => at(d, "M")(x) / 1e6, cls: "line3" }, { f: (x) => at(d, "Sl")(x) / 1e6, cls: "line4" }], lo: 0, hi: 104, xlabel: T("周", "week"), forceZero: true, samples: 104, uid: "tg2" }), marks, 0, 104);
    p3.querySelector("#tg-c2").innerHTML = chartBlock(c2, [["var(--red)", T("雇佣兵流动性", "Mercenary liquidity")], ["var(--green)", T("黏性流动性", "Sticky liquidity")]]);
    const c3 = addMarkers(lineChart({ fns: [{ f: (x) => at(d, "sellTok")(x) / 1e6, cls: "line3" }], lo: 0, hi: 104, xlabel: T("周", "week"), forceZero: true, samples: 104, uid: "tg3" }), marks, 0, 104);
    p3.querySelector("#tg-c3").innerHTML = chartBlock(c3, [["var(--red)", T("净卖压（百万枚 / 周）", "Net sell pressure (M tokens / week)")]]);

    const last = d[d.length - 1], cliff = d[Math.min(104, S3.cliffWeek)], afterEnd = d[Math.min(104, S3.emitEnd + 1)], beforeEnd = d[Math.max(0, S3.emitEnd - 1)];
    const weeklyVol = 0.07 * cliff.circ; // 假设周成交量 ≈ 流通量的 7%
    const daysOfVol = cliff.unlock * 0.5 / (weeklyVol / 7);
    const lines = [];
    lines.push(`<div class="${daysOfVol > 5 ? "bad" : "warn"}">${T("悬崖解锁周 ", "Cliff week ")}${S3.cliffWeek}${T("：一次解锁 ", ": ")}${fmt(cliff.unlock)}${T(" 枚，若一半被卖出，约等于 ", " tokens unlock at once; if half are sold that is about ")}<b>${daysOfVol.toFixed(1)}</b>${T(" 天的成交量——而且日期写在白皮书里，抛压常在解锁前就兑现。", " days of volume — on a date printed in the whitepaper, so the pressure often arrives early.")}</div>`);
    lines.push(`<div class="${afterEnd.M < 0.3 * beforeEnd.M ? "bad" : "ok"}">${T("发币结束周 ", "Emissions end, week ")}${S3.emitEnd}${T("：雇佣兵流动性从 ", ": mercenary liquidity goes from $")}${fmt(beforeEnd.M)}${T(" 美元变成下一周的 ", " to $")}${fmt(afterEnd.M)}${T(" 美元；黏性流动性 ", " the following week; sticky liquidity $")}${fmt(afterEnd.Sl)}${T(" 美元不动——它跟的是用户，不是收益率。", " stays — it follows users, not yield.")}</div>`);
    lines.push(`<div>${T("费用开关 ", "Fee switch ")}${S3.feeShare}%${T("：持有人每周分到 ", ": holders receive $")}${fmt(last.U * S3.feeShare / 100)}${T(" 美元手续费。", " of fees per week. ")}${S3.feeShare === 0 ? T("为零时代币没有现金流锚，价格只靠用户买入与投机——这就是“为什么要持有”的问题。", "At zero the token has no cash-flow anchor and price rests on user buying and speculation alone — the “why hold it?” problem.") : T("现金流权支撑了价格，但也让代币更像证券（Howey 两难）。", "The cash-flow right supports the price but makes the token look more like a security (the Howey dilemma).")}</div>`);
    lines.push(`<div>${T("第 104 周：价格指数 ", "Week 104: price index ")}<b>${last.P.toFixed(2)}</b>${T("，用户 ", ", users ")}<b>${fmt(last.U)}</b>${T("，流通量 ", ", circulating ")}${fmt(last.circ)}${T("，黏性流动性占比 ", ", sticky share ")}<b>${pct(last.sticky)}</b>${T("。", ".")}</div>`);
    p3.querySelector("#tg-slog").innerHTML = lines.join("");
    const st3 = root.querySelector("#tg-st3"); st3.textContent = daysOfVol.toFixed(1) + T(" 天成交量", " days of vol."); st3.className = "v " + (daysOfVol > 5 ? "neg" : daysOfVol > 2 ? "acc" : "pos");
    const st4 = root.querySelector("#tg-st4"); st4.textContent = pct(last.sticky); st4.className = "v " + (last.sticky > 0.6 ? "pos" : last.sticky > 0.3 ? "acc" : "neg");
  }
  const bind3 = (id, key, label, suffix = "") => p3.querySelector(id).addEventListener("input", (e) => { S3[key] = +e.target.value; p3.querySelector(label).textContent = S3[key] + suffix; paintSim(); });
  bind3("#tg-emit-in", "emit", "#tg-emit");
  bind3("#tg-emitEnd-in", "emitEnd", "#tg-emitEnd");
  bind3("#tg-fee-in", "feeShare", "#tg-fee", "%");
  bind3("#tg-cliff-in", "cliffWeek", "#tg-cliff");
  bind3("#tg-cliffPct-in", "cliffPct", "#tg-cliffPct", "%");

  paintVoting();
  paintQF();
  paintSim();
}
