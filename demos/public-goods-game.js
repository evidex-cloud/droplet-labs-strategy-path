// 交互演示：公共品博弈沙盘 —— 线性公共品博弈（n 人囚徒困境）的多轮模拟 + 二次方资助计算器。
// 标签 1：n、禀赋、乘数 m、轮数、三种玩家类型的比例（搭便车者 / 无条件合作者 / 条件合作者），
//         算 MPCR、纳什预测、社会最优，逐轮模拟平均贡献（lineChart），报告各类型的收益；
//         开关：代价惩罚（花 1 让目标少 3）、沟通（提高初始贡献）、选择性激励（给贡献者私人红利，翻转博弈）。
// 标签 2：最多 5 个项目的捐款人数与人均金额，比较“按金额配捐”与“二次方配捐”对固定资金池的分配；
//         “女巫攻击”按钮把一个大额捐款人拆成 20 个假钱包，看分配怎么被扭曲。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "pg-";

  // ---------- 状态 ----------
  const S = {
    tab: "game",
    n: 4, E: 20, m: 1.6, rounds: 10,
    shares: { fr: 30, uc: 10, cc: 60 }, // 百分比（费施巴赫–盖希特–费尔 2001：约半数条件合作、约三成搭便车）
    ccFactor: 0.9,        // 条件合作者：上一轮平均 × 因子
    punish: false, talk: false, bonus: false,
    bonusRate: 0.7,       // 选择性激励：每贡献 1 枚私人红利
    qf: { pool: 10000, sybil: false, projects: [
      { name: T("A · 一位大额捐款人", "A · one whale"), donors: 1, amt: 10000 },
      { name: T("B · 40 位小额", "B · 40 small donors"), donors: 40, amt: 100 },
      { name: T("C · 十位中等", "C · 10 mid-size"), donors: 10, amt: 500 },
      { name: T("D · 百人社区", "D · 100-person community"), donors: 100, amt: 10 },
      { name: "", donors: 0, amt: 0 },
    ] },
  };

  const presets = [
    { k: "lab", name: T("实验室典型 30/10/60", "Typical lab 30/10/60"), s: { fr: 30, uc: 10, cc: 60 } },
    { k: "homo", name: T("全理性人 100/0/0", "All rational 100/0/0"), s: { fr: 100, uc: 0, cc: 0 } },
    { k: "cc", name: T("全条件合作 0/0/100", "All conditional 0/0/100"), s: { fr: 0, uc: 0, cc: 100 } },
    { k: "mix", name: T("对半 50/0/50", "Half and half 50/0/50"), s: { fr: 50, uc: 0, cc: 50 } },
  ];

  const fmt = (x, d = 1) => (Number.isInteger(x) ? String(x) : (+x).toFixed(d));
  const money = (x) => (x >= 1000 ? (x / 1000).toFixed(x >= 10000 ? 1 : 2) + "k" : fmt(x, 0));

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🧺 公共品博弈沙盘：谁出钱、谁搭车、规则怎么改", "🧺 The public-goods sandbox: who pays, who rides, and how rules change it")}</div>
      <div class="demo-row">
        <div class="demo-seg" id="${P}tabs"><button data-t="game" class="on">${T("① 公共品博弈", "① Public-goods game")}</button><button data-t="qf">${T("② 二次方资助", "② Quadratic funding")}</button></div>
      </div>
      <div id="${P}game"></div>
      <div id="${P}qf" style="display:none"></div>
      <p class="demo-tip">${T(
        "先看默认的 m = 1.6、n = 4：MPCR = 0.4 < 1：每枚贡献只回来 0.4，看平均贡献一轮轮衰减——这就是实验室里的经典曲线。再打开<strong>代价惩罚</strong>，看曲线掉头往上爬，同时注意惩罚者自己也付了账单（惩罚是“二阶公共品”）。把 m 拉到 n 以上，MPCR > 1，博弈自动翻转。第二个标签里，点“女巫攻击”把一头鲸拆成 20 个钱包：配捐分配立刻反转——<strong>身份是二次方资助的全部命门</strong>。",
        "Start with the defaults m = 1.6, n = 4: MPCR = 0.4 < 1: each token you contribute returns only 0.4, and the average contribution decays round after round — the classic lab curve. Now switch on <strong>costly punishment</strong> and watch the curve turn upward, but notice the punishers foot a bill of their own (punishment is a second-order public good). Push m above n so MPCR > 1 and the game flips on its own. In the second tab, hit “Sybil attack” to split one whale into 20 wallets: the matching allocation flips immediately — <strong>identity is the whole ballgame in quadratic funding</strong>."
      )}</p>
    </div>`;

  // ---------- 标签 1：公共品博弈 ----------
  function renderGame() {
    const g = root.querySelector("#" + P + "game");
    g.innerHTML = `
      <div class="demo-grid">
        <div class="demo-block">
          <label class="demo-label">${T("群体人数 n =", "Group size n =")} <b id="${P}n-v">${S.n}</b></label>
          <input class="demo-slider" type="range" min="2" max="20" step="1" value="${S.n}" id="${P}n" />
          <label class="demo-label">${T("每人禀赋 E =", "Endowment per person E =")} <b id="${P}E-v">${S.E}</b></label>
          <input class="demo-slider" type="range" min="5" max="50" step="1" value="${S.E}" id="${P}E" />
          <label class="demo-label">${T("公共池乘数 m =", "Public-pool multiplier m =")} <b id="${P}m-v">${fmt(S.m)}</b> ${T("（每枚贡献变成 m 枚，n 人平分）", "(each token becomes m tokens, split among n)")}</label>
          <input class="demo-slider" type="range" min="1" max="${S.n}" step="0.1" value="${Math.min(S.m, S.n)}" id="${P}m" />
          <label class="demo-label">${T("轮数 =", "Rounds =")} <b id="${P}r-v">${S.rounds}</b></label>
          <input class="demo-slider" type="range" min="1" max="20" step="1" value="${S.rounds}" id="${P}r" />
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("玩家类型比例（%，三者会归一化）", "Type mix (%, normalized to 100)")}</label>
          <div class="demo-btns" id="${P}presets">${presets.map((p) => `<button class="demo-btn" data-k="${p.k}">${p.name}</button>`).join("")}</div>
          <table class="pm" style="margin:6px 0">
            <tr><th>${T("搭便车者", "Free riders")}</th><th>${T("无条件合作者", "Unconditional")}</th><th>${T("条件合作者", "Conditional")}</th></tr>
            <tr><td><input class="pm-in" data-s="fr" value="${S.shares.fr}" /> %</td><td><input class="pm-in" data-s="uc" value="${S.shares.uc}" /> %</td><td><input class="pm-in" data-s="cc" value="${S.shares.cc}" /> %</td></tr>
          </table>
          <label class="demo-label">${T("条件合作者跟随因子 =", "Conditional cooperators follow factor =")} <b id="${P}cf-v">${fmt(S.ccFactor, 2)}</b> ${T("（本轮贡献 = 上轮群体平均 × 因子）", "(this round = last round's group average × factor)")}</label>
          <input class="demo-slider" type="range" min="0.5" max="1.2" step="0.05" value="${S.ccFactor}" id="${P}cf" />
          <div class="demo-btns">
            <button class="demo-btn ${S.punish ? "active" : ""}" id="${P}punish">${T("代价惩罚（每点花 1 扣 3）", "Costly punishment (per point: pay 1, cut 3)")}</button>
            <button class="demo-btn ${S.talk ? "active" : ""}" id="${P}talk">${T("事前沟通", "Pre-play communication")}</button>
            <button class="demo-btn ${S.bonus ? "active" : ""}" id="${P}bonus">${T("选择性激励（每枚贡献私得 0.7）", "Selective incentive (0.7 private per token)")}</button>
          </div>
        </div>
      </div>
      <div class="stat-row" id="${P}stats"></div>
      <div class="demo-block">
        <label class="demo-label">${T("平均贡献（占禀赋 %）逐轮变化", "Average contribution (% of endowment) by round")}</label>
        <div id="${P}chart"></div>
      </div>
      <div class="demo-grid">
        <div class="demo-block"><label class="demo-label">${T("各类型的人均总收益（谁赢了？）", "Total payoff per person by type (who wins?)")}</label><div id="${P}payoffs"></div></div>
        <div class="demo-block"><label class="demo-label">${T("解读", "Reading")}</label><div class="demo-log" id="${P}log"></div></div>
      </div>`;

    g.querySelector("#" + P + "n").addEventListener("input", (e) => {
      S.n = +e.target.value; g.querySelector("#" + P + "n-v").textContent = S.n;
      const ms = g.querySelector("#" + P + "m"); ms.max = S.n;
      if (S.m > S.n) { S.m = S.n; ms.value = S.m; g.querySelector("#" + P + "m-v").textContent = fmt(S.m); }
      compute();
    });
    g.querySelector("#" + P + "E").addEventListener("input", (e) => { S.E = +e.target.value; g.querySelector("#" + P + "E-v").textContent = S.E; compute(); });
    g.querySelector("#" + P + "m").addEventListener("input", (e) => { S.m = +e.target.value; g.querySelector("#" + P + "m-v").textContent = fmt(S.m); compute(); });
    g.querySelector("#" + P + "r").addEventListener("input", (e) => { S.rounds = +e.target.value; g.querySelector("#" + P + "r-v").textContent = S.rounds; compute(); });
    g.querySelector("#" + P + "cf").addEventListener("input", (e) => { S.ccFactor = +e.target.value; g.querySelector("#" + P + "cf-v").textContent = fmt(S.ccFactor, 2); compute(); });
    g.querySelectorAll("input[data-s]").forEach((inp) => inp.addEventListener("change", () => {
      const v = parseFloat(inp.value); if (!isFinite(v) || v < 0) { inp.value = S.shares[inp.dataset.s]; return; }
      S.shares[inp.dataset.s] = v; g.querySelectorAll("#" + P + "presets button").forEach((b) => b.classList.remove("active")); compute();
    }));
    g.querySelectorAll("#" + P + "presets button").forEach((b) => b.addEventListener("click", () => {
      const p = presets.find((x) => x.k === b.dataset.k); S.shares = { ...p.s };
      g.querySelectorAll("input[data-s]").forEach((inp) => { inp.value = S.shares[inp.dataset.s]; });
      g.querySelectorAll("#" + P + "presets button").forEach((x) => x.classList.toggle("active", x === b)); compute();
    }));
    const tog = (id, key) => g.querySelector("#" + P + id).addEventListener("click", (e) => { S[key] = !S[key]; e.currentTarget.classList.toggle("active", S[key]); compute(); });
    tog("punish", "punish"); tog("talk", "talk"); tog("bonus", "bonus");
    compute();
  }

  // 把百分比比例变成整数人数（最大余数法）
  function counts() {
    const tot = S.shares.fr + S.shares.uc + S.shares.cc || 1;
    const raw = { fr: S.n * S.shares.fr / tot, uc: S.n * S.shares.uc / tot, cc: S.n * S.shares.cc / tot };
    const c = { fr: Math.floor(raw.fr), uc: Math.floor(raw.uc), cc: Math.floor(raw.cc) };
    let left = S.n - c.fr - c.uc - c.cc;
    const rem = (k) => Math.round((raw[k] - c[k]) * 1e6);
    const order = Object.keys(raw).sort((a, b) => (rem(b) - rem(a)) || (raw[b] - raw[a]));
    for (const k of order) { if (left <= 0) break; c[k]++; left--; }
    return c;
  }

  function simulate() {
    const { n, E, m, rounds } = S;
    const mpcr = m / n;
    const bonus = S.bonus ? S.bonusRate : 0;
    const flipped = mpcr + bonus >= 1;            // 每枚贡献的私人回报 ≥ 1 → 贡献成占优
    const c = counts();
    const types = [].concat(Array(c.fr).fill("fr"), Array(c.uc).fill("uc"), Array(c.cc).fill("cc"));
    const init = S.talk ? 0.8 : 0.5;              // 条件合作者初始贡献比例（沟通 → 0.8，示意）
    const contrib = types.map(() => 0);
    const pay = types.map(() => 0);
    const punCost = types.map(() => 0), punGot = types.map(() => 0);
    const everPunished = types.map(() => false);
    const avgSeries = [], typeAvg = { fr: [], uc: [], cc: [] };
    let lastAvg = null;
    for (let r = 0; r < rounds; r++) {
      for (let i = 0; i < n; i++) {
        const t = types[i];
        let x;
        if (flipped) x = E;                                       // 私人回报 ≥ 1，谁都出满
        else if (t === "uc") x = E;
        else if (t === "fr") {
          // 理性搭便车者：挨过罚之后算账——罚款随差距成比例（每差 3 枚被扣 3 × 惩罚者人数），
          // 只要有至少一个惩罚者，罚款就超过搭便车的好处 (1 − MPCR) × 差距，于是选择服从
          const comply = S.punish && everPunished[i] && lastAvg != null && c.cc >= 1;
          x = comply ? Math.min(E, lastAvg + 0.1 * E) : 0;   // 服从者跟上“平均 + 一点”，免得再挨罚
        } else {
          if (lastAvg == null) x = init * E;
          else if (S.punish) x = Math.min(E, Math.max(lastAvg * S.ccFactor, lastAvg) + 0.1 * E); // 有惩罚兜底 → 敢于抬高标准（示意）
          else x = Math.min(E, Math.max(0, lastAvg * S.ccFactor));
          if (S.talk && lastAvg != null) x = Math.min(E, x + 0.05 * E);   // 沟通带来的轻微正向偏差（示意）
        }
        contrib[i] = x;
      }
      const pool = contrib.reduce((a, b) => a + b, 0);
      const share = pool * m / n;
      const avg = pool / n;
      const roundPay = contrib.map((x) => E - x + share + bonus * x);
      // 代价惩罚（费尔–盖希特 2000 的设计）：每位条件合作者对每个明显低于平均（差 1 枚以上）的玩家
      // 分配惩罚点数，每差 3 枚记 1 点（最多 10 点）；每点惩罚者花 1，被罚者扣 3
      if (S.punish) {
        for (let j = 0; j < n; j++) if (types[j] === "cc") {
          for (let i = 0; i < n; i++) if (i !== j && contrib[i] < avg - 1) {
            const pts = Math.min(10, Math.ceil((avg - contrib[i]) / 3));
            roundPay[j] -= pts; roundPay[i] -= 3 * pts; punCost[j] += pts; punGot[i] += 3 * pts; everPunished[i] = true;
          }
        }
      }
      for (let i = 0; i < n; i++) pay[i] += roundPay[i];
      avgSeries.push(100 * avg / E);
      for (const k of ["fr", "uc", "cc"]) {
        const idx = types.map((t, i) => (t === k ? i : -1)).filter((i) => i >= 0);
        typeAvg[k].push(idx.length ? 100 * idx.reduce((a, i) => a + contrib[i], 0) / idx.length / E : null);
      }
      lastAvg = avg;
    }
    const byType = {};
    for (const k of ["fr", "uc", "cc"]) {
      const idx = types.map((t, i) => (t === k ? i : -1)).filter((i) => i >= 0);
      byType[k] = idx.length ? { n: idx.length, pay: idx.reduce((a, i) => a + pay[i], 0) / idx.length, punCost: idx.reduce((a, i) => a + punCost[i], 0) / idx.length, punGot: idx.reduce((a, i) => a + punGot[i], 0) / idx.length } : null;
    }
    return { mpcr, flipped, c, avgSeries, typeAvg, byType, nashPay: E * rounds, optPay: E * m * rounds + (bonus * E * rounds) };
  }

  function compute() {
    const g = root.querySelector("#" + P + "game");
    if (!g.querySelector("#" + P + "stats")) return;
    const { n, E, m, rounds } = S;
    const res = simulate();
    const last = res.avgSeries[res.avgSeries.length - 1];
    const bonus = S.bonus ? S.bonusRate : 0;
    const names = { fr: T("搭便车者", "Free riders"), uc: T("无条件合作者", "Unconditional cooperators"), cc: T("条件合作者", "Conditional cooperators") };

    g.querySelector("#" + P + "stats").innerHTML = `
      <div class="stat"><div class="k">MPCR = m/n</div><div class="v ${res.mpcr + bonus >= 1 ? "pos" : "neg"}">${res.mpcr.toFixed(2)}${bonus ? " + " + bonus.toFixed(1) : ""}</div></div>
      <div class="stat"><div class="k">${T("纳什预测：人均贡献 / 每轮收益", "Nash: contribution / payoff per round")}</div><div class="v">${res.flipped ? E + " / " + fmt(E * m + bonus * E) : "0 / " + E}</div></div>
      <div class="stat"><div class="k">${T("社会最优：人均贡献 / 每轮收益", "Optimum: contribution / payoff per round")}</div><div class="v acc">${E} / ${fmt(E * m + bonus * E)}</div></div>
      <div class="stat"><div class="k">${T("第 " + rounds + " 轮平均贡献", "Round " + rounds + " avg contribution")}</div><div class="v ${last >= 50 ? "pos" : "neg"}">${last.toFixed(0)}%</div></div>`;

    // 折线图：平均贡献 + 各类型
    const interp = (arr) => (x) => {
      if (rounds === 1) return arr[0] == null ? NaN : arr[0];
      const i = Math.min(rounds - 2, Math.max(0, Math.floor(x - 1)));
      const a = arr[i], b = arr[i + 1];
      if (a == null || b == null) return NaN;
      const t = x - 1 - i; return a + (b - a) * t;
    };
    const fns = [{ f: interp(res.avgSeries), cls: "line" }];
    const legend = [["var(--orange)", T("全体平均", "Group average")]];
    if (res.c.cc) { fns.push({ f: interp(res.typeAvg.cc), cls: "line4" }); legend.push(["var(--green)", names.cc]); }
    if (res.c.fr) { fns.push({ f: interp(res.typeAvg.fr), cls: "line3" }); legend.push(["var(--red)", names.fr]); }
    if (res.c.uc) { fns.push({ f: interp(res.typeAvg.uc), cls: "line2" }); legend.push(["var(--blue)", names.uc]); }
    const ch = lineChart({ fns, lo: 1, hi: Math.max(2, rounds), xlabel: T("轮次", "round"), forceZero: true, uid: P + "ch", samples: Math.max(2, rounds - 1) * 4 });
    g.querySelector("#" + P + "chart").innerHTML = chartBlock(ch, legend);

    // 收益表
    const rows = [];
    let best = null;
    for (const k of ["fr", "uc", "cc"]) { const b = res.byType[k]; if (b && (best == null || b.pay > best.pay)) best = { k, pay: b.pay }; }
    for (const k of ["fr", "uc", "cc"]) {
      const b = res.byType[k]; if (!b) continue;
      const w = Math.max(0, Math.min(100, 100 * b.pay / res.optPay));
      const col = k === "fr" ? "var(--red)" : k === "uc" ? "var(--blue)" : "var(--green)";
      rows.push(`<div class="bar2"><div class="lab">${names[k]} ×${b.n}</div><div class="track"><div class="fill" style="width:${w.toFixed(1)}%;background:${col}"></div></div><div class="val">${fmt(b.pay, 0)}${best && best.k === k ? " 🏆" : ""}</div></div>`);
    }
    rows.push(`<div class="demo-meta">${T("参照：全员纳什（都不贡献）", "Reference: all-Nash (nobody contributes)")} = <b>${fmt(res.nashPay, 0)}</b>${T("；全员社会最优（都出满）", "; all at the social optimum (everyone contributes fully)")} = <b>${fmt(res.optPay, 0)}</b>${T("，条形长度以社会最优为 100%。", ". Bars are scaled so the optimum = 100%.")}</div>`);
    g.querySelector("#" + P + "payoffs").innerHTML = rows.join("");

    // 解读
    const L = [];
    if (res.flipped) L.push(`<div class="ok">${T("每枚贡献的私人回报 = MPCR + 红利 = " + (res.mpcr + bonus).toFixed(2) + " ≥ 1：贡献成了占优策略，连搭便车者也出满——博弈被翻转了（这就是奥尔森的“选择性激励”，或 m ≥ n 的“私人品”情形）。", "Private return per token = MPCR + bonus = " + (res.mpcr + bonus).toFixed(2) + " ≥ 1: contributing is now dominant, even free riders give everything — the game has flipped (Olson's “selective incentive”, or the m ≥ n case where the good is effectively private).")}</div>`);
    else {
      L.push(`<div class="bad">${T("MPCR = " + m + "/" + n + " = " + res.mpcr.toFixed(2) + " < 1：我出 1 枚只回来 " + res.mpcr.toFixed(2) + " 枚，不贡献是占优策略；但群体每枚贡献创造 " + m + " 枚——纳什与社会最优分道扬镳。", "MPCR = " + m + "/" + n + " = " + res.mpcr.toFixed(2) + " < 1: a token I put in comes back as " + res.mpcr.toFixed(2) + ", so contributing nothing is dominant; yet every token the group contributes creates " + m + " — Nash and the optimum part ways.")}</div>`);
      const first = res.avgSeries[0];
      if (rounds > 1 && last < first - 5) L.push(`<div class="warn">${T("平均贡献从 " + first.toFixed(0) + "% 衰减到 " + last.toFixed(0) + "%：条件合作者看见搭便车者拉低了平均，就跟着往下调——这就是实验室里的经典衰减曲线（Ledyard 1995；Fischbacher–Gächter–Fehr 2001）。", "Average contribution decays from " + first.toFixed(0) + "% to " + last.toFixed(0) + "%: conditional cooperators see free riders pull the average down and follow it down — the classic lab decay (Ledyard 1995; Fischbacher–Gächter–Fehr 2001).")}</div>`);
      else if (rounds > 1 && last > first + 5) L.push(`<div class="ok">${T("平均贡献从 " + first.toFixed(0) + "% 爬升到 " + last.toFixed(0) + "%：惩罚让搭便车的代价高过收益，被罚的人跟上了平均——费尔–盖希特 2000 的结果。", "Average contribution climbs from " + first.toFixed(0) + "% to " + last.toFixed(0) + "%: punishment makes free riding cost more than it pays, and the punished catch up to the average — the Fehr–Gächter 2000 result.")}</div>`);
    }
    if (S.punish && res.byType.cc && res.byType.cc.punCost > 0) L.push(`<div>${T("惩罚者人均花了 " + fmt(res.byType.cc.punCost, 0) + " 枚去惩罚——这笔钱惠及所有人，惩罚本身就是一个二阶公共品（阶段 9.1 的社会偏好解释了为什么真人愿意付）。", "Each punisher spent " + fmt(res.byType.cc.punCost, 0) + " tokens punishing — a cost that benefits everyone, so punishment is itself a second-order public good (the social preferences of Stage 9.1 explain why real people pay it).")}</div>`);
    if (S.bonus && !res.flipped) L.push(`<div class="warn">${T("选择性激励 0.7 + MPCR " + res.mpcr.toFixed(2) + " = " + (res.mpcr + bonus).toFixed(2) + " < 1：这点私人红利在 n = " + n + " 的大群体里还翻不动博弈——群体越大，需要的选择性激励越大（奥尔森）。", "Selective incentive 0.7 + MPCR " + res.mpcr.toFixed(2) + " = " + (res.mpcr + bonus).toFixed(2) + " < 1: this private bonus is not enough to flip the game in a group of n = " + n + " — the larger the group, the bigger the selective incentive it needs (Olson).")}</div>`);
    if (S.talk) L.push(`<div>${T("沟通把条件合作者的起点从 50% 抬到 80%（示意值，参考 Isaac–Walker 1988）——但没有执行力时它只是改了起点，改不了斜率。", "Communication lifts conditional cooperators' starting point from 50% to 80% (illustrative, after Isaac–Walker 1988) — but without enforcement it changes the intercept, not the slope.")}</div>`);
    if (best && !res.flipped && res.byType.fr && best.k === "fr") L.push(`<div class="bad">${T("赢家是搭便车者：他们享受别人贡献的池子，自己一枚不出。这正是“傻瓜收益”的问题——合作者付了钱却拿得最少。", "The winners are the free riders: they enjoy the pool others fill and put in nothing. This is the sucker's payoff at work — cooperators pay and receive least.")}</div>`);
    if (best && S.punish && best.k !== "fr" && !res.flipped) L.push(`<div class="ok">${T("有了惩罚，搭便车不再是最赢的策略。", "With punishment, free riding is no longer the winning strategy.")}</div>`);
    if (n >= 12 && !res.flipped) L.push(`<div>${T("n = " + n + "：奥尔森的大群体——同样的 m 下 MPCR 更小，每个人“我不重要”的感觉更强；条件合作者也更难撑住平均。", "n = " + n + ": Olson's large group — for the same m the MPCR is smaller and each person feels less pivotal; conditional cooperators also find it harder to hold the average up.")}</div>`);
    g.querySelector("#" + P + "log").innerHTML = L.join("");
  }

  // ---------- 标签 2：二次方资助 ----------
  function renderQF() {
    const q = root.querySelector("#" + P + "qf");
    const pr = S.qf.projects;
    q.innerHTML = `
      <div class="demo-block">
        <label class="demo-label">${T("固定配捐资金池 =", "Fixed matching pool =")} <b id="${P}pool-v">${money(S.qf.pool)}</b></label>
        <input class="demo-slider" type="range" min="1000" max="100000" step="1000" value="${S.qf.pool}" id="${P}pool" />
        <label class="demo-label">${T("项目（可编辑：捐款人数 × 人均金额；人数为 0 即忽略）", "Projects (editable: number of donors × amount each; 0 donors = ignored)")}</label>
        <table class="pm" style="margin:6px 0">
          <tr><th>${T("项目", "Project")}</th><th>${T("捐款人数", "Donors")}</th><th>${T("人均金额", "Amount each")}</th><th>${T("合计", "Total")}</th><th>(Σ√c)²</th></tr>
          ${pr.map((p, i) => `<tr><td><input class="pm-in" style="width:130px" data-i="${i}" data-f="name" value="${p.name}" /></td><td><input class="pm-in" data-i="${i}" data-f="donors" value="${p.donors}" /></td><td><input class="pm-in" style="width:64px" data-i="${i}" data-f="amt" value="${p.amt}" /></td><td id="${P}tot-${i}">–</td><td id="${P}sq-${i}">–</td></tr>`).join("")}
        </table>
        <div class="demo-btns">
          <button class="demo-btn ${S.qf.sybil ? "active" : ""}" id="${P}sybil">${T("女巫攻击：把项目 A 的鲸鱼拆成 20 个钱包", "Sybil attack: split project A's whale into 20 wallets")}</button>
        </div>
      </div>
      <div class="stat-row" id="${P}qf-stats"></div>
      <div class="cmp">
        <div class="cmp-cell cold"><h5>${T("按金额 1:1 配捐（资金池按筹款额比例分）", "Plain matching (pool split in proportion to money raised)")}</h5><div id="${P}plain"></div></div>
        <div class="cmp-cell hl"><h5>${T("二次方配捐（资金池按 (Σ√c)² − Σc 比例分）", "Quadratic matching (pool split in proportion to (Σ√c)² − Σc)")}</h5><div id="${P}quad"></div></div>
      </div>
      <div class="demo-log" id="${P}qf-log"></div>`;
    q.querySelector("#" + P + "pool").addEventListener("input", (e) => { S.qf.pool = +e.target.value; q.querySelector("#" + P + "pool-v").textContent = money(S.qf.pool); computeQF(); });
    q.querySelectorAll("input[data-i]").forEach((inp) => inp.addEventListener("change", () => {
      const p = pr[+inp.dataset.i], f = inp.dataset.f;
      if (f === "name") { p.name = inp.value; return computeQF(); }
      const v = parseFloat(inp.value); if (!isFinite(v) || v < 0) { inp.value = p[f]; return; }
      p[f] = f === "donors" ? Math.round(v) : v; computeQF();
    }));
    q.querySelector("#" + P + "sybil").addEventListener("click", (e) => { S.qf.sybil = !S.qf.sybil; e.currentTarget.classList.toggle("active", S.qf.sybil); computeQF(); });
    computeQF();
  }

  function computeQF() {
    const q = root.querySelector("#" + P + "qf");
    const pool = S.qf.pool;
    const eff = S.qf.projects.map((p, i) => {
      let donors = p.donors, amt = p.amt;
      if (S.qf.sybil && i === 0 && donors > 0) { donors = donors * 20; amt = amt / 20; }
      const total = donors * amt;
      const sq = donors > 0 ? Math.pow(donors * Math.sqrt(amt), 2) : 0;   // (Σ√c)² = (d·√amt)²
      return { ...p, donors, amt, total, sq, rawMatch: Math.max(0, sq - total) };
    });
    const act = eff.filter((p) => p.donors > 0 && p.amt > 0);
    const sumTot = act.reduce((a, p) => a + p.total, 0) || 1;
    const sumRaw = act.reduce((a, p) => a + p.rawMatch, 0) || 1;
    eff.forEach((p, i) => {
      q.querySelector("#" + P + "tot-" + i).textContent = p.donors > 0 ? money(p.total) : "–";
      q.querySelector("#" + P + "sq-" + i).textContent = p.donors > 0 ? money(p.sq) : "–";
    });
    const bars = (key, sum, col) => act.map((p) => {
      const share = pool * (key === "plain" ? p.total / sum : p.rawMatch / sum);
      return `<div class="bar2"><div class="lab" title="${p.name}">${p.name.split(" ")[0]}</div><div class="track"><div class="fill" style="width:${(100 * share / pool).toFixed(1)}%;background:${col}"></div></div><div class="val">${money(share)}</div></div>`;
    }).join("") || `<div class="demo-meta">${T("没有有效项目", "No active projects")}</div>`;
    q.querySelector("#" + P + "plain").innerHTML = bars("plain", sumTot, "var(--blue)");
    q.querySelector("#" + P + "quad").innerHTML = bars("quad", sumRaw, "var(--orange)");

    const topPlain = act.slice().sort((a, b) => b.total - a.total)[0];
    const topQuad = act.slice().sort((a, b) => b.rawMatch - a.rawMatch)[0];
    const totalDonors = act.reduce((a, p) => a + p.donors, 0);
    q.querySelector("#" + P + "qf-stats").innerHTML = `
      <div class="stat"><div class="k">${T("捐款人总数", "Total donors")}</div><div class="v">${totalDonors}</div></div>
      <div class="stat"><div class="k">${T("按金额配捐最多的项目", "Plain matching favors")}</div><div class="v">${topPlain ? topPlain.name.split(" ")[0] : "–"}</div></div>
      <div class="stat"><div class="k">${T("二次方配捐最多的项目", "Quadratic matching favors")}</div><div class="v acc">${topQuad ? topQuad.name.split(" ")[0] : "–"}</div></div>
      <div class="stat"><div class="k">${T("QF 分给它的份额", "Its QF share of the pool")}</div><div class="v acc">${topQuad ? (100 * topQuad.rawMatch / sumRaw).toFixed(0) + "%" : "–"}</div></div>`;

    const L = [];
    const a = eff[0];
    if (a.donors > 0) L.push(`<div>${T("项目 A：" + a.donors + " 人 × " + money(a.amt) + " = " + money(a.total) + "，(Σ√c)² = (" + a.donors + " × √" + fmt(a.amt, 0) + ")² = " + money(a.sq) + "，二次方“应配”额 = " + money(a.rawMatch) + "。", "Project A: " + a.donors + " × " + money(a.amt) + " = " + money(a.total) + "; (Σ√c)² = (" + a.donors + " × √" + fmt(a.amt, 0) + ")² = " + money(a.sq) + "; quadratic “deserved” match = " + money(a.rawMatch) + ".")}</div>`);
    if (!S.qf.sybil && a.donors === 1) L.push(`<div class="ok">${T("一个人捐 " + money(a.amt) + "：(√c)² = c，配捐额为 0——二次方资助对“一人独捐”一分钱都不加。同样的钱分给 100 个人，配捐会放大 100 倍。这就是“多人小额胜过一人大额”。", "A single donor giving " + money(a.amt) + ": (√c)² = c, so the match is 0 — quadratic funding adds nothing to a one-person project. Spread the same money across 100 people and the match multiplies by 100. Many small donors beat one whale.")}</div>`);
    if (S.qf.sybil) L.push(`<div class="bad">${T("女巫攻击生效：同样的钱、同一个人，拆成 " + a.donors + " 个钱包后 (Σ√c)² 变成原来的 20 倍，项目 A 从“配捐为 0”变成吃掉资金池的 " + (100 * a.rawMatch / sumRaw).toFixed(0) + "%。二次方资助默认“一个钱包 = 一个人”；没有身份证明，它就是一台给作弊者印钱的机器（阶段 18.4）。", "Sybil attack in effect: same money, same person, split into " + a.donors + " wallets — (Σ√c)² is now 20× larger, and project A goes from a zero match to " + (100 * a.rawMatch / sumRaw).toFixed(0) + "% of the pool. Quadratic funding assumes one wallet = one person; without proof of identity it is a money printer for cheaters (Stage 18.4).")}</div>`);
    if (topPlain && topQuad && topPlain !== topQuad) L.push(`<div>${T("两种规则选出了不同的赢家：按金额配捐奖励“谁的钱多”，二次方配捐奖励“谁的人多”——后者更接近“公共品应该按受益人数出资”的萨缪尔森逻辑。", "The two rules pick different winners: plain matching rewards whoever has the most money, quadratic matching whoever has the most people — the latter tracks Samuelson's logic that a public good should be funded by the number of people who benefit.")}</div>`);
    L.push(`<div class="demo-meta">${T("注：资金池固定时，实际分配按各项目“应配额”比例缩放（Gitcoin 等实践中的做法）；理想的 QF 需要资金池恰好等于 Σ[(Σ√c)² − Σc]。", "Note: with a fixed pool the actual allocation scales each project's deserved match proportionally (as Gitcoin and others do in practice); ideal QF needs a pool exactly equal to Σ[(Σ√c)² − Σc].")}</div>`);
    q.querySelector("#" + P + "qf-log").innerHTML = L.join("");
  }

  // ---------- 标签切换 ----------
  root.querySelectorAll("#" + P + "tabs button").forEach((b) => b.addEventListener("click", () => {
    S.tab = b.dataset.t;
    root.querySelectorAll("#" + P + "tabs button").forEach((x) => x.classList.toggle("on", x === b));
    root.querySelector("#" + P + "game").style.display = S.tab === "game" ? "" : "none";
    root.querySelector("#" + P + "qf").style.display = S.tab === "qf" ? "" : "none";
  }));

  renderGame();
  renderQF();
}
