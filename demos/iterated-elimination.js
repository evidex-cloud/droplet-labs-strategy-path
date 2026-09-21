// 交互演示：迭代剔除沙盘 —— 选一个预设矩阵（3×3 教科书例、4×4 剩 2×2、两人版“猜 2/3 平均数”11×11、弱占优顺序例），
// 点“找被占优”高亮被占优的行/列并在日志里写出占优者与逐格不等式；点“删除”删掉它们并计一轮；“自动跑完”逐轮记录到底。
// 严格/弱模式可切换；弱模式下可以自己挑先删哪一个，看最终结果怎么随顺序改变。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---------- 预设 ----------
  const beautyNums = Array.from({ length: 11 }, (_, i) => i * 10);
  function beautyPreset() {
    // 两人版：目标 = 2/3 × 两数平均 = (x + y) / 3；最接近者得 1，平手各 0.5
    const A = [], B = [];
    for (const x of beautyNums) {
      const ra = [], rb = [];
      for (const y of beautyNums) {
        const t = (x + y) / 3, dx = Math.abs(x - t), dy = Math.abs(y - t);
        ra.push(dx < dy ? 1 : dx > dy ? 0 : 0.5);
        rb.push(dy < dx ? 1 : dy > dx ? 0 : 0.5);
      }
      A.push(ra); B.push(rb);
    }
    return { rows: beautyNums.map(String), cols: beautyNums.map(String), A, B };
  }
  const presets = {
    text3: {
      name: T("3×3 教科书例（删到一格）", "3×3 textbook (down to one cell)"),
      rows: [T("上", "Up"), T("中", "Middle"), T("下", "Down")], cols: [T("左", "Left"), T("中", "Center"), T("右", "Right")],
      A: [[3, 5, 1], [2, 4, 6], [1, 3, 2]], B: [[2, 4, 3], [7, 6, 2], [3, 1, 5]], mode: "strict",
    },
    big4: {
      name: T("4×4（只能删到 2×2）", "4×4 (stops at a 2×2)"),
      rows: ["T", "M1", "M2", "B"], cols: ["L", "C1", "C2", "R"],
      A: [[4, 0, 5, 1], [3, 3, 2, 2], [2, -1, 4, 6], [1, 1, 0, 0]], B: [[4, 3, 2, 1], [0, 3, -1, 2], [3, 1, 2, 0], [0, 2, 5, 1]], mode: "strict",
    },
    beauty: Object.assign({ name: T("猜 2/3 平均数（两人版，11×11）", "Guess 2/3 of the average (two players, 11×11)"), mode: "strict" }, beautyPreset()),
    weak: {
      name: T("弱占优：顺序会改变结果", "Weak dominance: order changes the result"),
      rows: [T("上", "Up"), T("中", "Middle"), T("下", "Down")], cols: [T("左", "Left"), T("右", "Right")],
      A: [[2, 2], [2, 1], [1, 2]], B: [[1, 1], [2, 0], [0, 2]], mode: "weak",
    },
  };

  // ---------- 状态 ----------
  let cur = "text3", mode = "strict";
  let G = null;            // { rows, cols, A, B }  A[r][c] 行玩家收益, B[r][c] 列玩家收益
  let aliveR = [], aliveC = [];
  let round = 0, found = [], logLines = [];
  const NAME_A = T("甲", "A"), NAME_B = T("乙", "B");

  function load(key) {
    cur = key;
    const p = presets[key];
    G = { rows: [...p.rows], cols: [...p.cols], A: p.A.map((r) => [...r]), B: p.B.map((r) => [...r]) };
    aliveR = G.rows.map(() => true); aliveC = G.cols.map(() => true);
    round = 0; found = []; logLines = [];
    mode = p.mode;
  }
  load(cur);

  const fmt = (x) => (Number.isInteger(x) ? String(x) : x.toFixed(1)).replace("-", "−");

  // ---------- 纯函数：在给定存活集合上找被占优策略 ----------
  // 返回 [{ who:'A'|'B', i, by, ineqs:[…], strict:bool }]
  function findDominated(aR, aC, md) {
    const out = [];
    const check = (who) => {
      const own = who === "A" ? aR : aC, other = who === "A" ? aC : aR;
      const val = (i, k) => (who === "A" ? G.A[i][k] : G.B[k][i]);
      for (let i = 0; i < own.length; i++) {
        if (!own[i]) continue;
        for (let j = 0; j < own.length; j++) {
          if (i === j || !own[j]) continue;
          let allGe = true, allGt = true, someGt = false;
          const ineqs = [];
          for (let k = 0; k < other.length; k++) {
            if (!other[k]) continue;
            const vj = val(j, k), vi = val(i, k);
            if (vj < vi) { allGe = false; break; }
            if (vj === vi) allGt = false; else someGt = true;
            ineqs.push(fmt(vj) + (vj > vi ? " > " : " = ") + fmt(vi));
          }
          if (!allGe) continue;
          if (md === "strict" ? allGt : someGt) { out.push({ who, i, by: j, ineqs, strict: allGt }); break; }
        }
      }
    };
    check("A"); check("B");
    return out;
  }
  function applyDeletes(aR, aC, list) {
    for (const d of list) { if (d.who === "A") aR[d.i] = false; else aC[d.i] = false; }
  }
  function runToEnd(aR, aC, md) {
    let r = 0;
    for (let guard = 0; guard < 200; guard++) {
      const f = findDominated(aR, aC, md);
      if (!f.length) break;
      r++; applyDeletes(aR, aC, f);
    }
    return r;
  }
  const survivors = (aR, aC) => {
    const cells = [];
    aR.forEach((ar, r) => { if (!ar) return; aC.forEach((ac, c) => { if (ac) cells.push([r, c]); }); });
    return cells;
  };
  const cellStr = (r, c) => "(" + G.rows[r] + ", " + G.cols[c] + ") = (" + fmt(G.A[r][c]) + ", " + fmt(G.B[r][c]) + ")";
  const stratStr = (d) => (d.who === "A" ? NAME_A : NAME_B) + T("的“", "'s ") + (d.who === "A" ? G.rows[d.i] : G.cols[d.i]) + T("”", "");
  const byStr = (d) => T("“", "") + (d.who === "A" ? G.rows[d.by] : G.cols[d.by]) + T("”", "");
  function pureNash(aR, aC) {
    const ne = [];
    for (const [r, c] of survivors(aR, aC)) {
      let bestA = true, bestB = true;
      aR.forEach((ar, r2) => { if (ar && G.A[r2][c] > G.A[r][c]) bestA = false; });
      aC.forEach((ac, c2) => { if (ac && G.B[r][c2] > G.B[r][c]) bestB = false; });
      if (bestA && bestB) ne.push([r, c]);
    }
    return ne;
  }
  function ineqText(d) {
    const max = 4;
    const s = d.ineqs.slice(0, max).join(T("，", ", "));
    return d.ineqs.length > max ? s + T("，…（共 " + d.ineqs.length + " 项）", ", … (" + d.ineqs.length + " comparisons)") : s;
  }
  function domLine(d, rnd) {
    const kind = mode === "strict" ? T("严格占优", "strictly dominated") : (d.strict ? T("（严格）占优", "(strictly) dominated") : T("弱占优", "weakly dominated"));
    const rowcol = d.who === "A" ? T("行", "row") : T("列", "column");
    return T(
      "第 " + rnd + " 轮：" + stratStr(d) + rowcol + "被" + byStr(d) + kind + "，因为 " + ineqText(d) + "。",
      "Round " + rnd + ": " + rowcol + " " + stratStr(d) + " is " + kind + " by " + byStr(d) + " because " + ineqText(d) + "."
    );
  }

  // ---------- DOM ----------
  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("✂️ 迭代剔除沙盘：一轮一轮删掉不可能的选项", "✂️ Iterated-elimination sandbox: delete the impossible, one round at a time")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("预设矩阵", "Preset matrices")}</label>
        <div class="demo-btns" id="ie-presets">
          ${Object.entries(presets).map(([k, p]) => `<button class="demo-btn ${k === cur ? "active" : ""}" data-preset="${k}">${p.name}</button>`).join("")}
        </div>
      </div>
      <div class="demo-row">
        <div>
          <span class="demo-label">${T("占优标准", "Dominance criterion")}${T("：", ": ")}</span>
          <span class="demo-seg" id="ie-mode">
            <button data-mode="strict" class="${mode === "strict" ? "on" : ""}">${T("严格占优", "Strict")}</button>
            <button data-mode="weak" class="${mode === "weak" ? "on" : ""}">${T("弱占优", "Weak")}</button>
          </span>
        </div>
        <div class="demo-btns" style="margin:0">
          <button class="demo-btn" id="ie-find">${T("找被占优", "Find dominated")}</button>
          <button class="demo-btn" id="ie-del">${T("删除（全部）", "Delete (all found)")}</button>
          <button class="demo-btn" id="ie-auto">${T("自动跑完", "Auto-run")}</button>
          <button class="demo-btn" id="ie-cmp">${T("对比不同删除顺序", "Compare deletion orders")}</button>
          <button class="demo-btn" id="ie-reset">${T("重置", "Reset")}</button>
        </div>
      </div>
      <div class="demo-block">
        <label class="demo-label" id="ie-mlabel"></label>
        <div id="ie-matrix" style="overflow:auto"></div>
        <div class="demo-btns" id="ie-pick"></div>
      </div>
      <div class="stat-row">
        <div class="stat"><div class="k">${T("已删轮数", "Rounds deleted")}</div><div class="v acc" id="ie-rounds">0</div></div>
        <div class="stat"><div class="k">${T("存活格子", "Surviving cells")}</div><div class="v" id="ie-cells">–</div></div>
        <div class="stat"><div class="k">${T("只剩唯一格？", "Unique cell left?")}</div><div class="v" id="ie-unique">–</div></div>
        <div class="stat"><div class="k">${T("存活格里的纯策略纳什均衡", "Pure Nash equilibria among survivors")}</div><div class="v" id="ie-ne">–</div></div>
      </div>
      <div class="demo-block">
        <label class="demo-label">${T("日志", "Log")}</label>
        <div class="demo-log" id="ie-log"></div>
      </div>
      <p class="demo-tip">${T(
        "数一数轮数：<strong>每多一轮，就多一层“我知道你知道”</strong>。3×3 例子四轮删到一格；4×4 两轮后卡在一个 2×2（猎鹿博弈）——占优推理不再说话，要靠均衡。切到“猜 2/3 平均数”：严格模式下一轮只删掉最大的一个数，十轮才到 0——问问自己，真人能撑几层？再切到弱占优例子，先删“中”、先删“下”、或一起删，看存活格怎么变。",
        "Count the rounds: <strong>each one is another layer of “I know that you know.”</strong> The 3×3 takes four rounds to reach one cell; the 4×4 stops after two at a 2×2 (a stag hunt) where dominance goes silent and equilibrium must take over. Switch to “guess 2/3”: in strict mode each round deletes only the largest surviving number, ten rounds to reach 0 — ask yourself how many layers real people manage. Then try the weak example: delete Middle first, Down first, or both together, and watch the survivors change."
      )}</p>
    </div>`;

  const $ = (id) => root.querySelector("#" + id);

  // ---------- 渲染 ----------
  function paintMatrix() {
    const big = G.rows.length > 5;
    const foundR = new Set(found.filter((d) => d.who === "A").map((d) => d.i));
    const foundC = new Set(found.filter((d) => d.who === "B").map((d) => d.i));
    const surv = survivors(aliveR, aliveC);
    const unique = surv.length === 1;
    const dead = "opacity:.3;text-decoration:line-through";
    const th = (txt, isDead, isFound) => `<th style="${isDead ? dead : ""}${isFound ? ";box-shadow:inset 0 0 0 2px var(--red)" : ""}">${txt}</th>`;
    let html = `<table class="pm"${big ? ' style="font-size:12px"' : ""}><tr><th></th>${G.cols.map((c, j) => th(`<span class="p2">${NAME_B}</span>${T("：", ": ")}${c}`, !aliveC[j], foundC.has(j))).join("")}</tr>`;
    for (let r = 0; r < G.rows.length; r++) {
      html += `<tr>${th(`<span class="p1">${NAME_A}</span>${T("：", ": ")}${G.rows[r]}`, !aliveR[r], foundR.has(r))}`;
      for (let c = 0; c < G.cols.length; c++) {
        const isDead = !aliveR[r] || !aliveC[c];
        const isFound = !isDead && (foundR.has(r) || foundC.has(c));
        const cls = unique && aliveR[r] && aliveC[c] ? "hl" : "";
        const style = (isDead ? dead : "") + (isFound ? ";background:var(--red-soft)" : "") + (big ? ";padding:5px 7px;min-width:0" : "");
        html += `<td class="${cls}" style="${style}"><span class="p1">${fmt(G.A[r][c])}</span>, <span class="p2">${fmt(G.B[r][c])}</span></td>`;
      }
      html += "</tr>";
    }
    html += "</table>";
    $("ie-matrix").innerHTML = html;
    $("ie-mlabel").textContent = T(
      "收益矩阵（前一个数是行玩家甲的，后一个是列玩家乙的；灰色划线 = 已删除，红框 = 本轮被占优）",
      "Payoff matrix (first number is row player A's, second is column player B's; struck-out grey = deleted, red frame = dominated this round)"
    ) + (cur === "beauty" ? T("——猜 2/3 平均数两人版：目标 = (x + y)/3，最接近者得 1，平手各 0.5。", " — two-player guess 2/3: target = (x + y)/3, closest gets 1, ties 0.5 each.") : "");
    // 单个删除按钮（弱模式下用来选顺序；严格模式下也可以一次删一个，验证顺序无关）
    $("ie-pick").innerHTML = found.length
      ? `<span class="demo-meta" style="margin:0;align-self:center">${T("只删这一个：", "Delete just this one: ")}</span>` +
        found.map((d, idx) => `<button class="demo-btn" data-pick="${idx}">${T("删 ", "Delete ")}${stratStr(d)}</button>`).join("")
      : "";
    root.querySelectorAll("[data-pick]").forEach((b) => b.addEventListener("click", () => doDelete([found[+b.dataset.pick]])));
  }

  function paintStats() {
    const surv = survivors(aliveR, aliveC);
    const ne = pureNash(aliveR, aliveC);
    $("ie-rounds").textContent = String(round);
    $("ie-cells").textContent = surv.length + " / " + (G.rows.length * G.cols.length);
    const u = $("ie-unique");
    u.className = "v " + (surv.length === 1 ? "pos" : "neg");
    u.textContent = surv.length === 1 ? T("是", "Yes") : T("否", "No");
    $("ie-ne").textContent = String(ne.length);
  }

  function paintLog() {
    $("ie-log").innerHTML = logLines.length ? logLines.join("") : `<div>${T("点“找被占优”开始。", "Press “Find dominated” to begin.")}</div>`;
    const box = $("ie-log"); box.scrollTop = box.scrollHeight;
  }

  function paint() { paintMatrix(); paintStats(); paintLog(); }

  // ---------- 动作 ----------
  function doFind() {
    found = findDominated(aliveR, aliveC, mode);
    if (!found.length) {
      logLines.push(`<div class="warn">${T("没有任何被" + (mode === "strict" ? "严格" : "弱") + "占优的策略了——删无可删。", "No " + (mode === "strict" ? "strictly" : "weakly") + " dominated strategy remains — nothing more to delete.")}${mode === "strict" && findDominated(aliveR, aliveC, "weak").length ? T(" 切到弱占优模式还能删，但要小心顺序。", " Switching to weak mode would delete more — but mind the order.") : ""}</div>`);
      finalSummary();
    } else {
      logLines.push(`<div>${T("发现 " + found.length + " 个被占优策略（红框）：", "Found " + found.length + " dominated strateg" + (found.length > 1 ? "ies" : "y") + " (red frames): ")}${found.map((d) => "<b>" + stratStr(d) + "</b> ← " + byStr(d) + T("（", " (") + ineqText(d) + T("）", ")")).join(T("；", "; "))}</div>`);
    }
    paint();
  }
  function doDelete(list) {
    if (!list || !list.length) { doFind(); if (!found.length) return; list = found; }
    round++;
    for (const d of list) logLines.push(`<div class="bad">${domLine(d, round)}</div>`);
    applyDeletes(aliveR, aliveC, list);
    found = [];
    // 删完立刻看看还剩什么可删；若没有，写总结
    if (!findDominated(aliveR, aliveC, mode).length) finalSummary();
    paint();
  }
  function finalSummary() {
    const surv = survivors(aliveR, aliveC);
    const ne = pureNash(aliveR, aliveC);
    if (surv.length === 1) {
      logLines.push(`<div class="ok"><b>${T("只剩唯一格子 ", "Unique survivor: ")}${cellStr(surv[0][0], surv[0][1])}</b>${T("——它就是唯一的纳什均衡；共 " + round + " 轮，需要 " + round + " 层“知道”。", " — this is the unique Nash equilibrium; " + round + " round" + (round === 1 ? "" : "s") + ", i.e. " + round + " layer" + (round === 1 ? "" : "s") + " of knowing.")}</div>`);
    } else {
      logLines.push(`<div class="ok">${T("剩下 " + surv.length + " 个格子，占优推理到此为止；其中纯策略纳什均衡 " + ne.length + " 个", surv.length + " cells survive and dominance reasoning stops here; " + ne.length + " pure Nash equilibri" + (ne.length === 1 ? "um" : "a") + " among them")}${ne.length ? T("：", ": ") + ne.map(([r, c]) => "<b>" + cellStr(r, c) + "</b>").join(T("；", "; ")) : ""}${T("。要在幸存者里再筛，需要阶段 1.3 的均衡。", ". Filtering the survivors further needs the equilibrium of Stage 1.3.")}</div>`);
    }
  }
  function doAuto() {
    found = [];
    for (let guard = 0; guard < 200; guard++) {
      const f = findDominated(aliveR, aliveC, mode);
      if (!f.length) break;
      round++;
      for (const d of f) logLines.push(`<div class="bad">${domLine(d, round)}</div>`);
      applyDeletes(aliveR, aliveC, f);
    }
    finalSummary();
    paint();
  }
  function doCompare() {
    // 从当前状态出发：每个“先删某一个”的路径 + “一次删完”的路径，各自跑到底，比较存活格
    const f = findDominated(aliveR, aliveC, mode);
    if (!f.length) { logLines.push(`<div class="warn">${T("当前没有可删的策略，无从比较。", "Nothing to delete right now, so nothing to compare.")}</div>`); paint(); return; }
    const paths = f.map((d) => ({ label: T("先删 ", "Delete ") + stratStr(d) + T("", " first"), first: [d] }));
    if (f.length > 1) paths.push({ label: T("一次删完 " + f.length + " 个", "Delete all " + f.length + " at once"), first: f });
    const results = paths.map((p) => {
      const aR = [...aliveR], aC = [...aliveC];
      applyDeletes(aR, aC, p.first);
      const extra = runToEnd(aR, aC, mode);
      return { label: p.label, rounds: round + 1 + extra, cells: survivors(aR, aC).map(([r, c]) => cellStr(r, c)).join(T("；", "; ")) };
    });
    const same = results.every((x) => x.cells === results[0].cells);
    logLines.push(`<div class="warn"><b>${T("顺序对比（" + (mode === "strict" ? "严格" : "弱") + "占优）：", "Order comparison (" + (mode === "strict" ? "strict" : "weak") + " dominance):")}</b></div>`);
    for (const x of results) logLines.push(`<div>· ${x.label}${T("，共 " + x.rounds + " 轮 → 存活：", ", " + x.rounds + " rounds → survivors: ")}${x.cells}</div>`);
    logLines.push(same
      ? `<div class="ok">${T("所有顺序给出同一个结果——严格占优剔除与顺序无关。", "Every order gives the same result — strict-dominance deletion is order-independent.")}</div>`
      : `<div class="bad">${T("不同顺序给出不同结果——弱占优剔除依赖顺序，而且可能删掉纳什均衡。", "Different orders give different results — weak-dominance deletion is order-dependent, and can delete Nash equilibria.")}</div>`);
    paint();
  }

  // ---------- 事件 ----------
  root.querySelectorAll("[data-preset]").forEach((btn) => btn.addEventListener("click", () => {
    load(btn.dataset.preset);
    root.querySelectorAll("[data-preset]").forEach((b) => b.classList.toggle("active", b === btn));
    root.querySelectorAll("#ie-mode button").forEach((b) => b.classList.toggle("on", b.dataset.mode === mode));
    paint();
  }));
  root.querySelectorAll("#ie-mode button").forEach((btn) => btn.addEventListener("click", () => {
    mode = btn.dataset.mode;
    root.querySelectorAll("#ie-mode button").forEach((b) => b.classList.toggle("on", b === btn));
    found = [];
    logLines.push(`<div>${T("切换到" + (mode === "strict" ? "严格" : "弱") + "占优标准。", "Switched to " + (mode === "strict" ? "strict" : "weak") + " dominance.")}</div>`);
    paint();
  }));
  $("ie-find").addEventListener("click", doFind);
  $("ie-del").addEventListener("click", () => doDelete(found));
  $("ie-auto").addEventListener("click", doAuto);
  $("ie-cmp").addEventListener("click", doCompare);
  $("ie-reset").addEventListener("click", () => { load(cur); root.querySelectorAll("#ie-mode button").forEach((b) => b.classList.toggle("on", b.dataset.mode === mode)); paint(); });

  paint();
}
