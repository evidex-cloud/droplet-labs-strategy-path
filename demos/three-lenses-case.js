// 交互演示：一个案例，三副眼镜——推荐奖励 B 在博弈论（预测均衡）、机制设计（改付款规则）、
// 行为经济学（损失框架与默认选项）三副眼镜下各给出什么答案，以及三副合戴时的最优设计。
export default function mount(root, lang) {
  const en = lang === "en";
  const T = (zh, e) => (en ? e : zh);

  // ---- 模型参数（与课文一致；行为参数为示意值） ----
  const N = 1000;      // 老用户数
  const V = 40;        // 被推荐人对平台的真实价值
  const CMAX = 40;     // 造假成本 c ~ U[0, CMAX]
  const VERIFY = 0.9;  // “首单后付”拦下的小号比例
  const FRAME = 1.3;   // 损失框架对真推荐率的乘数（示意）
  const DEFAULT = 1.2; // 默认展开推荐卡片的乘数（示意）

  let B = 20;
  let vest = false;    // false = 注册即付；true = 首单后付
  let frame = false;   // 损失框架
  let dflt = false;    // 默认展开

  const genuineRate = (b, mult) => Math.min(1, (0.05 + b / 100) * mult);
  const fakeRate = (b, v) => Math.min(1, (b * (1 - v)) / CMAX);
  const profit = (b, v, mult) => N * (genuineRate(b, mult) * (V - b) - fakeRate(b, v) * b * (1 - v));
  const bestB = (v, mult) => { let best = -Infinity, bb = 0; for (let b = 0; b <= 50; b++) { const p = profit(b, v, mult); if (p > best) { best = p; bb = b; } } return { b: bb, p: best }; };
  const money = (x) => (x < 0 ? "−" : "+") + Math.abs(Math.round(x)).toLocaleString(en ? "en-US" : "zh-CN");
  const pct = (x) => (x * 100).toFixed(x * 100 >= 10 ? 0 : 1) + "%";
  const bar = (label, frac, color, val) => `<div class="bar2"><span class="lab" style="width:64px">${label}</span><span class="track"><span class="fill" style="width:${Math.max(0, Math.min(100, frac * 100)).toFixed(1)}%;background:${color}"></span></span><span class="val" style="width:58px">${val}</span></div>`;

  root.innerHTML = `
    <div class="demo">
      <div class="demo-head">${T("🔍 一个案例，三副眼镜：推荐奖励 B 该怎么设计", "🔍 One case, three lenses: how should the referral bonus B be designed?")}</div>
      <div class="demo-block">
        <label class="demo-label">${T("推荐奖金 B（元，付给推荐人）=", "Referral bonus B ($, paid to the referrer) =")} <b id="tl3-bval">${B}</b>${T("　·　被推荐人真实价值 V = 40，老用户 1000 人，造假成本均匀分布在 0–40", " · referred user's true value V = 40, 1,000 existing users, faking cost uniform on 0–40")}</label>
        <input class="demo-slider" type="range" min="0" max="50" step="1" value="${B}" id="tl3-b" />
      </div>
      <div class="demo-grid-3" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
        <div class="demo-block">
          <label class="demo-label">${T("机制设计的杠杆：钱什么时候发", "Mechanism-design lever: when is the money paid")}</label>
          <div class="demo-seg" id="tl3-vest"><button data-v="0" class="on">${T("注册即付", "At signup")}</button><button data-v="1">${T("首单后付", "After first purchase")}</button></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("行为杠杆 1：措辞框架", "Behavioral lever 1: framing")}</label>
          <div class="demo-seg" id="tl3-frame"><button data-v="0" class="on">${T("“推荐得 B 元”", "“Earn $B”")}</button><button data-v="1">${T("“别丢了你的 B 元”", "“Don't lose your $B”")}</button></div>
        </div>
        <div class="demo-block">
          <label class="demo-label">${T("行为杠杆 2：推荐入口", "Behavioral lever 2: the referral entry")}</label>
          <div class="demo-seg" id="tl3-dflt"><button data-v="0" class="on">${T("藏在设置里", "Buried in settings")}</button><button data-v="1">${T("下单页默认展开", "Default card at checkout")}</button></div>
        </div>
      </div>
      <div class="cmp-3" id="tl3-panels" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr))"></div>
      <div class="stat-row" id="tl3-stats"></div>
      <div class="demo-block">
        <label class="demo-label">${T("哪副眼镜改变了什么", "Which lens changed what")}</label>
        <div class="demo-log" id="tl3-log"></div>
      </div>
      <p class="demo-tip">${T(
        "看同一个 B 在三个面板里的三种答案：<strong>博弈论</strong>只预测（注册即付时 B 越高小号越多，B = 20 就亏 5000）；<strong>机制设计</strong>改规则（切到“首单后付”，同一个 B 从亏变赚，最优奖金从 5 元跳到约 17 元）；<strong>行为经济学</strong>放大真人反应（开损失框架与默认展开，真推荐 ×1.3、×1.2——示意值）。再试“注册即付 + 损失框架”：措辞再好也亏——校正镜治不了结构漏洞。三副合戴才是最好的设计。",
        "Watch one B get three different answers: <strong>game theory</strong> only predicts (paying at signup, a higher B breeds more fakes; B = 20 loses 5,000); <strong>mechanism design</strong> changes the rule (switch to “after first purchase” and the same B flips from loss to profit, with the optimal bonus jumping from 5 to about 17); <strong>behavioral economics</strong> amplifies real people's response (turn on loss framing and the default card: genuine referrals ×1.3, ×1.2 — illustrative values). Then try “at signup + loss framing”: the copy is great and you still lose — the correcting lens cannot patch a structural hole. All three together give the best design."
      )}</p>
    </div>`;

  function paint() {
    const v = vest ? VERIFY : 0;
    const mult = (frame ? FRAME : 1) * (dflt ? DEFAULT : 1);
    const g0 = genuineRate(B, 1), g = genuineRate(B, mult);
    const f0 = fakeRate(B, 0), f = fakeRate(B, v);
    const nG0 = Math.round(N * g0), nG = Math.round(N * g), nF0 = Math.round(N * f0), nF = Math.round(N * f);
    const piGT = profit(B, 0, 1);           // 只戴博弈论：现行规则（注册即付）、中性措辞
    const piMD = profit(B, VERIFY, 1);      // 博弈论 + 机制设计
    const piBE = profit(B, 0, FRAME * DEFAULT); // 只戴行为经济学：改措辞不改规则
    const piAll = profit(B, VERIFY, FRAME * DEFAULT);
    const piCur = profit(B, v, mult);
    const bGT = bestB(0, 1), bMD = bestB(VERIFY, 1), bAll = bestB(VERIFY, FRAME * DEFAULT);

    // ---- 三个面板 ----
    const gtPanel = `<div class="cmp-cell cold" style="min-width:0"><h5>${T("① 博弈论：给定规则，会发生什么", "① Game theory: given the rule, what happens")}</h5>
      <div class="demo-meta">${T("规则", "Rule")}${T("：", ": ")}<b>${vest ? T("首单后付", "pay after first purchase") : T("注册即付", "pay at signup")}</b>${T("，B = ", ", B = ")}${B}${T("。每位用户各自做最优反应：", ". Each user best-responds:")}</div>
      ${bar(T("真推荐", "Genuine"), g0, "var(--orange)", nG0 + T(" 人", ""))}
      ${bar(T("刷小号", "Fakes"), f, "var(--red)", nF + T(" 个", ""))}
      <div class="demo-meta">${T("刷号条件：造假成本 c < B × (1 − 拦截率) = ", "Farming pays when faking cost c < B × (1 − screening) = ")}<b>${(B * (1 - v)).toFixed(1)}</b>${T("，即 ", " → ")}<b>${pct(f)}</b>${T(" 的用户会刷。", " of users farm.")}</div>
      <div class="demo-meta">${T("均衡利润（中性措辞）", "Equilibrium profit (neutral copy)")}${T("：", ": ")}<b>${money(profit(B, v, 1))}</b>${T("；平台在此规则下的最优反应是 B* = ", "; the platform's best response under this rule is B* = ")}<b>${(vest ? bMD : bGT).b}</b>${T("（利润 ", " (profit ")}${money((vest ? bMD : bGT).p)}${T("）。", ").")}</div>
    </div>`;

    const mdPanel = `<div class="cmp-cell ${vest ? "hl" : ""}" style="min-width:0"><h5>${T("② 机制设计：什么规则让刷号不再是最优反应", "② Mechanism design: which rule makes farming a bad move")}</h5>
      <div class="demo-meta">${T("目标：真推荐，不要小号。杠杆：把付款绑在被推荐人的真实行为上（首单后付，拦下 90% 的小号）。", "Goal: genuine referrals, no fakes. Lever: tie payment to the referred user's real behavior (pay after first purchase; screens out 90% of fakes).")}</div>
      ${bar(T("注册即付", "At signup"), Math.max(0, piGT) / 8000, "var(--red)", money(piGT))}
      ${bar(T("首单后付", "After purchase"), Math.max(0, piMD) / 8000, "var(--blue)", money(piMD))}
      <div class="demo-meta">${T("同一个 B = ", "Same B = ")}${B}${T("，小号成本从 ", ": fake-account cost falls from ")}<b>${money(-N * f0 * B)}</b>${T(" 降到 ", " to ")}<b>${money(-N * fakeRate(B, VERIFY) * B * (1 - VERIFY))}</b>${T("。最优奖金从 B* = ", ". The optimal bonus moves from B* = ")}${bGT.b}${T(" 移到 B* = ", " to B* = ")}<b>${bMD.b}</b>${T("——规则变了，该给多少钱也变了。", " — change the rule and the right amount changes too.")}</div>
      ${vest ? "" : `<div class="demo-meta"><span class="pill bad">${T("当前仍是注册即付", "Currently still paying at signup")}</span> ${T("切换上面的开关看杠杆的量级。", "Flip the switch above to see the size of the lever.")}</div>`}
    </div>`;

    const bePanel = `<div class="cmp-cell ${frame || dflt ? "hl" : ""}" style="min-width:0"><h5>${T("③ 行为经济学：真人会怎样偏离", "③ Behavioral economics: how real people deviate")}</h5>
      <div class="demo-meta">${T("不改数字，只改呈现。损失框架 ×1.3（卡尼曼–特沃斯基 1979 的损失厌恶，示意值）、默认展开 ×1.2（塞勒–桑斯坦 2008 的默认选项，示意值）。", "Change the presentation, not the number. Loss framing ×1.3 (Kahneman–Tversky 1979 loss aversion; illustrative), default card ×1.2 (Thaler–Sunstein 2008 defaults; illustrative).")}</div>
      ${bar(T("中性措辞", "Neutral copy"), g0, "var(--muted)", nG0 + T(" 人", ""))}
      ${bar(T("当前呈现", "Current copy"), g, "var(--green)", nG + T(" 人", ""))}
      <div class="demo-meta">${T("真推荐率 ", "Genuine rate ")}${pct(g0)}${" × " + mult.toFixed(2) + " = "}<b>${pct(g)}</b>${T("；刷号的人不看措辞，小号数不变（", "; fraudsters don't read copy, fakes unchanged (")}${nF}${T("）。", ").")}</div>
      <div class="demo-meta">${T("在当前规则下的利润", "Profit under the current rule")}${T("：", ": ")}<b>${money(piCur)}</b>${vest ? "" : T("——注册即付时再好的措辞也补不上小号的洞。", " — with payment at signup, no copy can fill the fake-account hole.")}</div>
    </div>`;
    root.querySelector("#tl3-panels").innerHTML = gtPanel + mdPanel + bePanel;

    // ---- 统计行 ----
    const cls = (x) => (x > 0 ? "pos" : x < 0 ? "neg" : "");
    root.querySelector("#tl3-stats").innerHTML = `
      <div class="stat"><div class="k">${T("只戴博弈论（注册即付·中性）", "Game theory only (signup · neutral)")}</div><div class="v ${cls(piGT)}">${money(piGT)}</div></div>
      <div class="stat"><div class="k">${T("只戴行为经济学（注册即付·框架+默认）", "Behavioral only (signup · framing + default)")}</div><div class="v ${cls(piBE)}">${money(piBE)}</div></div>
      <div class="stat"><div class="k">${T("博弈论 + 机制设计（首单后付·中性）", "GT + mechanism design (after purchase · neutral)")}</div><div class="v ${cls(piMD)}">${money(piMD)}</div></div>
      <div class="stat"><div class="k">${T("三副合戴（首单后付·框架+默认）", "All three (after purchase · framing + default)")}</div><div class="v acc">${money(piAll)}</div></div>
      <div class="stat"><div class="k">${T("你当前的配置", "Your current configuration")}</div><div class="v ${cls(piCur)}">${money(piCur)}</div></div>`;

    // ---- 日志 ----
    const lines = [];
    lines.push(`<div>${T("<b>博弈论</b>给结构：注册即付时，B = ", "<b>Game theory</b> supplies the structure: paying at signup at B = ")}${B}${T(" 的均衡是 ", ", the equilibrium is ")}${nG0}${T(" 真推荐、", " genuine, ")}${nF0}${T(" 个小号，利润 ", " fakes, profit ")}${money(piGT)}${T("。在这条规则下平台最多只敢给 B* = ", ". Under this rule the platform can afford at most B* = ")}${bGT.b}${T("。", ".")}</div>`);
    lines.push(`<div class="${vest ? "ok" : "warn"}">${T("<b>机制设计</b>给杠杆：改成首单后付，同一个 B 的利润从 ", "<b>Mechanism design</b> supplies the lever: pay after first purchase and the same B goes from ")}${money(piGT)}${T(" 变成 ", " to ")}${money(piMD)}${T("（变化 ", " (change ")}${money(piMD - piGT)}${T("），最优奖金移到 B* = ", "); the optimal bonus moves to B* = ")}${bMD.b}${vest ? T("。你已经戴上了这副眼镜。", ". You are wearing this lens.") : T("。你还没戴上它。", ". You have not put it on yet.")}</div>`);
    lines.push(`<div class="${frame || dflt ? "ok" : ""}">${T("<b>行为经济学</b>给校正：框架与默认把真推荐从 ", "<b>Behavioral economics</b> supplies the correction: framing and defaults lift genuine referrals from ")}${nG0}${T(" 提到 ", " to ")}${Math.round(N * genuineRate(B, FRAME * DEFAULT))}${T("（+", " (+")}${Math.round(N * genuineRate(B, FRAME * DEFAULT)) - nG0}${T(" 人）。放在正确的机制上，利润到 ", "). On the right mechanism profit reaches ")}${money(piAll)}${T("；放在漏洞机制上，只从 ", "; on the leaky mechanism it only moves from ")}${money(piGT)}${T(" 抬到 ", " to ")}${money(piBE)}${piBE < 0 ? T("——仍然亏损。", " — still a loss.") : T("。", ".")}</div>`);
    if (!vest && (frame || dflt)) lines.push(`<div class="bad">${T("当前：注册即付 + 行为校正。措辞起了作用（真推荐 ", "Now: signup payment + behavioral correction. The copy works (genuine ")}${nG}${T("），但小号照刷（", "), but the fakes keep coming (")}${nF}${T("）。校正镜治不了结构漏洞——先改机制。", "). The correcting lens cannot patch a structural hole — fix the mechanism first.")}</div>`);
    if (vest && frame && dflt) lines.push(`<div class="ok">${T("三副合戴。B = ", "All three lenses on. At B = ")}${B}${T(" 时利润 ", " profit is ")}${money(piAll)}${T("；全局最优是 B* = ", "; the global optimum is B* = ")}${bAll.b}${T("，利润 ", ", profit ")}${money(bAll.p)}${T("。注意最优奖金几乎没变：结构定位置，校正定力度。", ". Note the optimal bonus barely moved: structure sets the position, correction sets the force.")}</div>`);
    if (B >= 40) lines.push(`<div class="warn">${T("B ≥ V = 40：每位真推荐都赔钱，什么眼镜都救不了——奖金不能超过被推荐人的价值。", "B ≥ V = 40: every genuine referral loses money and no lens can save it — the bonus cannot exceed the referred user's value.")}</div>`);
    root.querySelector("#tl3-log").innerHTML = lines.join("");
    root.querySelector("#tl3-bval").textContent = String(B);
  }

  root.querySelector("#tl3-b").addEventListener("input", (e) => { B = +e.target.value; paint(); });
  const seg = (id, setter) => {
    const box = root.querySelector(id);
    box.querySelectorAll("button").forEach((btn) => btn.addEventListener("click", () => {
      setter(btn.dataset.v === "1");
      box.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b === btn));
      paint();
    }));
  };
  seg("#tl3-vest", (x) => { vest = x; });
  seg("#tl3-frame", (x) => { frame = x; });
  seg("#tl3-dflt", (x) => { dflt = x; });
  paint();
}
