// 交互演示：廉价谈话沙盘（克劳福德–索贝尔 1982）——拖偏差 b 看最有信息的分段均衡怎么变粗：
// 段数 N(b) = ⌈−1/2 + √(1/4 + 1/(2b))⌉，分界点由递推 a_{i+1} − a_i = a_i − a_{i−1} + 4b 解出；
// 拖 θ 看发送者实际说哪一段、接收者怎么行动、双方相对“完全揭示”各亏多少，并逐条检查“撒谎会不会更好”；
// 折线图画接收者期望损失随 b 变化（对比胡言乱语与授权）。切到“可验证披露”看格罗斯曼–米尔格罗姆的解体：
// 沉默被解读为沉默者的均值 → 最高的沉默者跳出来证明 → 一轮轮逼到所有人都披露（有披露成本 c 时停在 2c）。
import { lineChart, chartBlock } from "./_chart.js";

export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);
  const P = "ct-";

  // ---------- 状态 ----------
  let mode = "talk";      // talk | verify
  let b = 0.1;            // 发送者偏差
  let theta = 0.62;       // 真实状态
  let cost = 0;           // 披露成本（可验证模式）
  let round = 0;          // 解体轮次
  let silentTop = 1;      // 当前仍保持沉默的最高类型 t_k（沉默集合 = [0, t_k]）

  const f2 = (x) => (Math.round(x * 1000) / 1000).toFixed(3).replace(/0+$/, "").replace(/\.$/, "");
  const f4 = (x) => x.toFixed(4);

  // ---------- 克劳福德–索贝尔 ----------
  function maxN(bias) {
    if (bias <= 0) return Infinity;
    let n = Math.ceil(-0.5 + Math.sqrt(0.25 + 1 / (2 * bias)) - 1e-12);
    while (n > 1 && 1 / n + 2 * bias * (1 - n) <= 1e-12) n--; // 首段长度必须为正
    return Math.max(1, n);
  }
  // 分界点：递推 a_{i+1} = 2a_i − a_{i−1} + 4b，取首段长度 L₁ 使 a_N = 1；等价闭式 a_i = i/N + 2b·i·(i−N)
  function breakpoints(bias, n) {
    const L1 = 1 / n + 2 * bias * (1 - n);
    const a = [0];
    let step = L1;
    for (let i = 1; i <= n; i++) { a.push(a[i - 1] + step); step += 4 * bias; }
    a[n] = 1; // 数值收口
    return a;
  }
  const expectedLossR = (bias, n) => 1 / (12 * n * n) + (bias * bias * (n * n - 1)) / 3;

  // ---------- 骨架 ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🗣️ 廉价谈话沙盘：你和听者的利益差多少，你就只能说多粗", "🗣️ The cheap-talk sandbox: the further your interests diverge from your listener's, the vaguer you must be")}</div>

      <div class="demo-block">
        <div class="demo-row">
          <div class="demo-seg" id="${P}mode">
            <button class="on" data-m="talk">${T("廉价谈话（克劳福德–索贝尔）", "Cheap talk (Crawford–Sobel)")}</button>
            <button data-m="verify">${T("可验证披露（解体）", "Verifiable disclosure (unraveling)")}</button>
          </div>
        </div>
      </div>

      <div id="${P}talk">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("发送者的偏差 b（他希望接收者比真相多做多少）=", "Sender's bias b (how much more than the truth the sender wants the receiver to do) =")} <b id="${P}b">${b.toFixed(3)}</b></label>
            <input class="demo-slider" type="range" min="0.005" max="0.35" step="0.005" value="${b}" id="${P}b-in" />
            <div class="demo-out" id="${P}formula"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("真实状态 θ（只有发送者知道）=", "True state θ (known only to the sender) =")} <b id="${P}th">${theta.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.01" value="${theta}" id="${P}th-in" />
            <div class="demo-out" id="${P}msg"></div>
          </div>
        </div>

        <div class="demo-block">
          <label class="demo-label">${T("最有信息的分段均衡：发送者只能可信地说“θ 在哪一段”，每段里写的是接收者的行动 a（该段的期望值）", "The most informative partition equilibrium: the sender can credibly say only which cell θ is in; each cell shows the receiver's action a (the cell's mean)")}</label>
          <div class="strip" id="${P}strip" style="flex-wrap:nowrap;gap:0;margin:10px 0 2px"></div>
          <div id="${P}ticks" style="position:relative;height:16px;font-size:10.5px;color:var(--muted)"></div>
          <div class="stat-row">
            <div class="stat"><div class="k">${T("段数 N(b)", "Cells N(b)")}</div><div class="v acc" id="${P}N">–</div></div>
            <div class="stat"><div class="k">${T("分界点", "Breakpoints")}</div><div class="v" id="${P}bp" style="font-size:13px">–</div></div>
            <div class="stat"><div class="k">${T("接收者期望损失（胡言乱语 0.0833）", "Receiver's expected loss (babbling: 0.0833)")}</div><div class="v" id="${P}eloss">–</div></div>
            <div class="stat"><div class="k">${T("授权给发送者的损失 b²", "Loss if receiver delegates: b²")}</div><div class="v" id="${P}deleg">–</div></div>
            <div class="stat"><div class="k">${T("有信息吗？", "Informative?")}</div><div class="v" id="${P}inf">–</div></div>
          </div>
        </div>

        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("在 θ 处：谁亏多少（相对“完全揭示”）", "At θ: who loses how much (relative to full revelation)")}</label>
            <div class="demo-log" id="${P}loss"></div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("发送者的诱惑检查：换一段说，会更好吗？", "Temptation check: would the sender gain by reporting a different cell?")}</label>
            <div class="demo-log" id="${P}lie"></div>
          </div>
        </div>

        <div class="demo-block">
          <label class="demo-label">${T("接收者的期望损失随 b 变化：沟通（最有信息的均衡） vs 胡言乱语 vs 授权", "Receiver's expected loss as b varies: communication (most informative equilibrium) vs babbling vs delegation")}</label>
          <div id="${P}chart"></div>
        </div>
      </div>

      <div id="${P}verify" style="display:none">
        <div class="demo-grid">
          <div class="demo-block">
            <label class="demo-label">${T("披露成本 c（出示证据要花多少）=", "Disclosure cost c (what proving θ costs the sender) =")} <b id="${P}c">${cost.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0" max="0.5" step="0.01" value="${cost}" id="${P}c-in" />
            <div class="demo-out">${T("现在发送者可以<b>证明</b> θ（审计报告、银行流水、链上数据），也可以沉默。他希望接收者相信 θ 越高越好；接收者对沉默者取其均值。", "Now the sender can <b>prove</b> θ (an audit, bank statements, on-chain data) or stay silent. The sender wants the receiver to believe θ is as high as possible; the receiver reads silence as the average of those who stay silent.")}</div>
          </div>
          <div class="demo-block">
            <label class="demo-label">${T("真实状态 θ =", "True state θ =")} <b id="${P}th2">${theta.toFixed(2)}</b></label>
            <input class="demo-slider" type="range" min="0" max="1" step="0.01" value="${theta}" id="${P}th2-in" />
            <div class="demo-btns">
              <button class="demo-btn" id="${P}step">${T("下一轮推理 →", "Next round of reasoning →")}</button>
              <button class="demo-btn" id="${P}run">${T("一直推到底", "Run to the limit")}</button>
              <button class="demo-btn" id="${P}reset">${T("重置", "Reset")}</button>
            </div>
          </div>
        </div>

        <div class="demo-block">
          <label class="demo-label">${T("谁在披露、谁在沉默（绿 = 出示证据，灰 = 沉默）", "Who discloses, who stays silent (green = proves θ, grey = silent)")}</label>
          <div class="strip" id="${P}vstrip" style="flex-wrap:nowrap;gap:0;margin:10px 0 2px"></div>
          <div id="${P}vticks" style="position:relative;height:16px;font-size:10.5px;color:var(--muted)"></div>
          <div class="stat-row">
            <div class="stat"><div class="k">${T("推理轮次", "Round")}</div><div class="v acc" id="${P}round">0</div></div>
            <div class="stat"><div class="k">${T("仍沉默的类型", "Types still silent")}</div><div class="v" id="${P}silent">–</div></div>
            <div class="stat"><div class="k">${T("接收者对沉默的解读", "What silence is read as")}</div><div class="v" id="${P}infer">–</div></div>
            <div class="stat"><div class="k">${T("披露比例", "Share disclosing")}</div><div class="v" id="${P}share">–</div></div>
            <div class="stat"><div class="k">${T("极限：沉默停在 2c", "Limit: silence stops at 2c")}</div><div class="v" id="${P}lim">–</div></div>
          </div>
        </div>

        <div class="demo-block">
          <label class="demo-label">${T("推理过程", "The reasoning, round by round")}</label>
          <div class="demo-log" id="${P}vlog"></div>
        </div>
      </div>

      <p class="demo-tip">${T(
        "把 b 从 0 拖到 0.25，看分段一格一格变粗，直到只剩一格——<strong>那一点就是你的听者应该停止听你说话的地方</strong>。停在 b = 0.1：分界点 0.3，行动 0.15 与 0.65；把 θ 拖到 0.30，看发送者恰好无差异。再看折线图：只要还能传信息，授权（b²）几乎总是比听汇报更好。然后切到“可验证披露”，一轮一轮按“下一轮推理”，看沉默怎么被逼成认罪——再把披露成本 c 拉高，看解体停在 2c。",
        "Drag b from 0 to 0.25 and watch the partition coarsen cell by cell until only one is left — <strong>that is exactly the point where your listener should stop listening</strong>. Park at b = 0.1: breakpoint 0.3, actions 0.15 and 0.65; drag θ to 0.30 and see the sender exactly indifferent. Then read the chart: as long as talk carries any information, delegation (b²) beats listening to reports. Finally flip to verifiable disclosure and press “Next round” repeatedly to watch silence turn into confession — then raise the disclosure cost c and see the unraveling stop at 2c."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + P + id);

  // ---------- 廉价谈话面板 ----------
  function paintTalk() {
    const n = maxN(b);
    const a = breakpoints(b, n);
    const acts = a.slice(1).map((x, i) => (a[i] + x) / 2);
    let k = acts.length - 1;
    for (let i = 0; i < n; i++) if (theta <= a[i + 1] + 1e-12) { k = i; break; }
    const act = acts[k];

    $("b").textContent = b.toFixed(3);
    $("th").textContent = theta.toFixed(2);
    const inner = -0.5 + Math.sqrt(0.25 + 1 / (2 * b));
    $("formula").innerHTML = `N(b) = ⌈ −1/2 + √(1/4 + 1/(2b)) ⌉ = ⌈ ${inner.toFixed(2)} ⌉ = <b>${n}</b>${b >= 0.25 ? T("　→ b ≥ 1/4：只剩胡言乱语", "　→ b ≥ 1/4: only babbling survives") : ""}<br/>${T("递推", "Recursion")}${T("：", ": ")}a<sub>i+1</sub> − a<sub>i</sub> = a<sub>i</sub> − a<sub>i−1</sub> + 4b${T("，首段长度", "; first cell length")} ${f2(a[1])}${n > 1 ? T("，每段比前一段长 ", ", each cell longer than the last by ") + f2(4 * b) : ""}`;

    // 分段条
    $("strip").innerHTML = a.slice(1).map((x, i) => {
      const w = (x - a[i]) * 100;
      const on = i === k;
      return `<div class="strip-cell ${on ? "on" : ""}" title="[${f2(a[i])}, ${f2(x)}] → a = ${f2(acts[i])}" style="flex:0 0 ${w}%;width:${w}%;height:38px;border-radius:${i === 0 ? "6px 0 0 6px" : i === n - 1 ? "0 6px 6px 0" : "0"};display:flex;align-items:center;justify-content:center;font-size:${w < 6 ? 8 : 11}px;font-weight:700;color:${on ? "var(--surface)" : "var(--orange-ink)"};${on ? "" : "background:var(--orange-soft);border-color:var(--orange-line)"}">${w >= 4 ? (w < 9 ? f2(acts[i]) : "a = " + f2(acts[i])) : ""}</div>`;
    }).join("");
    $("ticks").innerHTML = a.map((x, i) => `<span style="position:absolute;left:${(x * 100).toFixed(2)}%;transform:translateX(${i === 0 ? "0" : i === n ? "-100%" : "-50%"})">${f2(x)}</span>`).join("")
      + `<span style="position:absolute;left:${(theta * 100).toFixed(2)}%;transform:translateX(-50%);top:-46px;color:var(--ink);font-weight:700">▼ θ</span>`;

    // 统计
    const eR = expectedLossR(b, n);
    $("N").textContent = String(n);
    $("bp").textContent = n > 1 ? a.slice(1, n).map(f2).join(", ") : T("无（一段）", "none (one cell)");
    $("eloss").textContent = f4(eR);
    const dl = $("deleg"); dl.textContent = f4(b * b) + (b * b < eR ? T("（授权更好）", " (delegate)") : T("（听汇报更好）", " (listen)"));
    dl.className = "v " + (b * b < eR ? "pos" : "neg");
    const inf = $("inf"); inf.textContent = n > 1 ? T("是", "yes") : T("否——听者应完全不听", "no — the listener should ignore it");
    inf.className = "v " + (n > 1 ? "pos" : "neg");

    // 损失
    const lossR = (act - theta) ** 2, lossS = (act - theta - b) ** 2;
    $("loss").innerHTML = [
      `<div>${T("发送者说：", "Sender says: ")}<b>${n > 1 ? T("“θ 在第 ", "“θ is in cell ") + (k + 1) + T(" 段 [", " [") + f2(a[k]) + ", " + f2(a[k + 1]) + "]”" : T("随便什么（胡言乱语）", "anything (babbling)")}</b>${T("；接收者行动 a = ", "; receiver acts a = ") + f2(act)}${T("，发送者其实想要 ", "; the sender really wanted ") + f2(theta + b)}</div>`,
      `<div class="${lossR > 0.01 ? "bad" : "ok"}">${T("接收者损失 (a − θ)² = ", "Receiver's loss (a − θ)² = ")}<b>${f4(lossR)}</b>${T("　完全揭示时：0", "　under full revelation: 0")}</div>`,
      `<div class="${lossS > b * b + 0.01 ? "bad" : "ok"}">${T("发送者损失 (a − θ − b)² = ", "Sender's loss (a − θ − b)² = ")}<b>${f4(lossS)}</b>${T("　完全揭示时：b² = ", "　under full revelation: b² = ") + f4(b * b)}</div>`,
      `<div class="warn">${T("平均而言：接收者 ", "On average: receiver ") + f4(eR) + T("，发送者 ", ", sender ") + f4(eR + b * b) + T("——两人都为“夸大的欲望”付了账。", " — both pay for the urge to exaggerate.")}</div>`,
    ].join("");

    // 诱惑检查
    if (n === 1) {
      $("lie").innerHTML = `<div class="warn">${T("只有一段，说什么接收者都按 0.5 行动——话没有任何杠杆。", "One cell only: whatever is said, the receiver plays 0.5 — words have no leverage.")}</div>`;
    } else {
      const rows = acts.map((ai, i) => ({ i, l: (ai - theta - b) ** 2 }));
      const best = rows.reduce((m, r) => (r.l < m.l - 1e-12 ? r : m), rows[0]);
      const tie = rows.filter((r) => Math.abs(r.l - best.l) < 1e-9).length > 1;
      $("lie").innerHTML = rows.map((r) => `<div class="${r.i === k ? (tie ? "warn" : "ok") : (Math.abs(r.l - best.l) < 1e-9 ? "warn" : "")}">${T("说第 ", "Report cell ") + (r.i + 1) + T(" 段 → a = ", " → a = ") + f2(acts[r.i]) + T("，发送者损失 ", ", sender's loss ") + f4(r.l)}${r.i === k ? T("（真话）", " (the truth)") : ""}${Math.abs(r.l - best.l) < 1e-9 && !tie ? " ✓" : ""}</div>`).join("")
        + `<div class="${tie ? "warn" : "ok"}">${tie ? T("θ 正好在分界点上：两段一样好——这就是分界点的定义。", "θ sits exactly on a breakpoint: two cells are equally good — that is what defines a breakpoint.") : T("真话就是最优——每个人都老实，只是老实得很粗。", "Truth is optimal — everyone is honest, just coarsely.")}</div>`;
    }

    // 折线图
    const res = lineChart({
      fns: [
        { f: (x) => expectedLossR(x, maxN(x)), cls: "line" },
        { f: () => 1 / 12, cls: "line3" },
        { f: (x) => x * x, cls: "line4" },
      ],
      lo: 0.005, hi: 0.35, samples: 240, xlabel: "b", markerX: b, markerLabel: "b = " + b.toFixed(3), forceZero: true, uid: P + "ch",
    });
    $("chart").innerHTML = chartBlock(res, [["var(--orange)", T("沟通：最有信息的均衡", "Communication: most informative equilibrium")], ["var(--red)", T("胡言乱语 1/12", "Babbling 1/12")], ["var(--green)", T("授权 b²", "Delegation b²")]]);
  }

  // ---------- 可验证披露面板 ----------
  const vlog = [];
  function resetUnravel() { round = 0; silentTop = 1; vlog.length = 0; }
  function stepUnravel() {
    const infer = silentTop / 2;                 // 接收者把沉默读成沉默者的均值
    const next = Math.min(silentTop, infer + cost); // θ − c > 均值 的人跳出来证明
    if (silentTop - next < 1e-9) {
      vlog.push({ cls: "warn", t: T("第 " + (round + 1) + " 轮：没有人再想跳出来——沉默停在 [0, " + f2(silentTop) + "]，被解读为 " + f2(infer) + "。" + (cost > 0 ? "披露成本 c = " + f2(cost) + " 让低类型宁愿不花这笔钱。" : ""), "Round " + (round + 1) + ": nobody else wants to step out — silence settles at [0, " + f2(silentTop) + "], read as " + f2(infer) + "." + (cost > 0 ? " The disclosure cost c = " + f2(cost) + " makes low types prefer not to pay." : "")) });
      return false;
    }
    round++;
    vlog.push({ cls: "ok", t: T("第 " + round + " 轮：沉默者是 [0, " + f2(silentTop) + "]，接收者把沉默读成均值 " + f2(infer) + "；θ − c > " + f2(infer) + " 的人（θ > " + f2(next) + "）宁愿出示证据。", "Round " + round + ": the silent are [0, " + f2(silentTop) + "], so the receiver reads silence as the mean " + f2(infer) + "; anyone with θ − c > " + f2(infer) + " (θ > " + f2(next) + ") prefers to prove it.") });
    silentTop = next;
    return true;
  }

  function paintVerify() {
    $("th2").textContent = theta.toFixed(2);
    $("c").textContent = cost.toFixed(2);
    const infer = silentTop / 2;
    const disclosing = theta > silentTop + 1e-12;
    const limit = Math.min(1, 2 * cost);

    const wS = silentTop * 100, wD = 100 - wS;
    $("vstrip").innerHTML =
      `<div class="strip-cell" style="flex:0 0 ${wS}%;width:${wS}%;height:38px;border-radius:6px 0 0 6px;display:flex;align-items:center;justify-content:center;font-size:11px;color:var(--muted)">${wS > 14 ? T("沉默 → 被读成 ", "silent → read as ") + f2(infer) : (wS > 5 ? f2(infer) : "")}</div>`
      + `<div class="strip-cell win" style="flex:0 0 ${wD}%;width:${wD}%;height:38px;border-radius:0 6px 6px 0;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:var(--surface)">${wD > 14 ? T("出示证据 → 接收者知道真实 θ", "prove θ → receiver learns the truth") : ""}</div>`;
    $("vticks").innerHTML = `<span style="position:absolute;left:0">0</span><span style="position:absolute;left:100%;transform:translateX(-100%)">1</span>`
      + (silentTop > 0.02 && silentTop < 0.98 ? `<span style="position:absolute;left:${(silentTop * 100).toFixed(2)}%;transform:translateX(-50%)">${f2(silentTop)}</span>` : "")
      + `<span style="position:absolute;left:${(theta * 100).toFixed(2)}%;transform:translateX(-50%);top:-46px;color:var(--ink);font-weight:700">▼ θ</span>`;

    $("round").textContent = String(round);
    $("silent").textContent = silentTop < 1e-6 ? T("没有人", "nobody") : "[0, " + f2(silentTop) + "]";
    $("infer").textContent = silentTop < 1e-6 ? "–" : f2(infer);
    const sh = $("share"); sh.textContent = ((1 - silentTop) * 100).toFixed(1) + "%"; sh.className = "v " + (silentTop < 0.05 ? "pos" : "");
    $("lim").textContent = f2(limit) + (cost === 0 ? T("（全员披露）", " (everyone discloses)") : "");

    const you = disclosing
      ? { cls: "ok", t: T("你的 θ = " + theta.toFixed(2) + "：出示证据，接收者按 " + theta.toFixed(2) + " 行动（净得 " + f2(theta - cost) + "）；沉默只会被当成 " + f2(infer) + "。", "Your θ = " + theta.toFixed(2) + ": you prove it and the receiver acts on " + theta.toFixed(2) + " (net " + f2(theta - cost) + "); silence would be read as " + f2(infer) + ".") }
      : { cls: theta - cost < infer - 1e-9 ? "bad" : "warn", t: T("你的 θ = " + theta.toFixed(2) + "：沉默，被读成 " + f2(infer) + "" + (theta - cost < infer - 1e-9 ? "——比你的真值（扣掉成本）还高，沉默对你有利…直到下一轮推理。" : "——出示证据要花 " + f2(cost) + "，不划算。"), "Your θ = " + theta.toFixed(2) + ": you stay silent and are read as " + f2(infer) + (theta - cost < infer - 1e-9 ? " — above your true value net of cost, so silence suits you… until the next round of reasoning." : " — proving costs " + f2(cost) + ", not worth it.")) };
    const head = round === 0
      ? `<div>${T("第 0 轮：假设所有人都沉默。接收者只能按先验均值 0.5 行动。按“下一轮推理”开始解体。", "Round 0: suppose everyone is silent. The receiver can only act on the prior mean 0.5. Press “Next round” to start the unraveling.")}</div>`
      : "";
    const shown = vlog.length > 8 ? [...vlog.slice(0, 4), { cls: "", t: T("……（省略 " + (vlog.length - 6) + " 轮，每轮沉默区间再减半）", "… (" + (vlog.length - 6) + " rounds omitted; the silent interval halves each round)") }, ...vlog.slice(-2)] : vlog;
    $("vlog").innerHTML = head + shown.map((l) => `<div class="${l.cls}">${l.t}</div>`).join("") + `<div class="${you.cls}">${you.t}</div>`
      + (silentTop < 1e-6 ? `<div class="ok"><b>${T("全部解体：能证明好消息的人都证明了，沉默等于认了最差。“无可奉告”本身成了一条坏消息。", "Fully unraveled: everyone who can prove good news does, and silence confesses the worst. “No comment” has become bad news in itself.")}</b></div>` : "");
  }

  // ---------- 事件 ----------
  root.querySelectorAll(`#${P}mode button`).forEach((btn) => btn.addEventListener("click", () => {
    mode = btn.dataset.m;
    root.querySelectorAll(`#${P}mode button`).forEach((x) => x.classList.toggle("on", x === btn));
    $("talk").style.display = mode === "talk" ? "" : "none";
    $("verify").style.display = mode === "verify" ? "" : "none";
    if (mode === "talk") paintTalk(); else paintVerify();
  }));
  $("b-in").addEventListener("input", (e) => { b = +e.target.value; paintTalk(); });
  $("th-in").addEventListener("input", (e) => { theta = +e.target.value; $("th2-in").value = theta; paintTalk(); });
  $("th2-in").addEventListener("input", (e) => { theta = +e.target.value; $("th-in").value = theta; paintVerify(); });
  $("c-in").addEventListener("input", (e) => { cost = +e.target.value; resetUnravel(); paintVerify(); });
  $("step").addEventListener("click", () => { stepUnravel(); paintVerify(); });
  $("run").addEventListener("click", () => { let g = 0; while (stepUnravel() && g++ < 60) { /* 迭代到不动点 */ } paintVerify(); });
  $("reset").addEventListener("click", () => { resetUnravel(); paintVerify(); });

  paintTalk();
  paintVerify();
}
