<div align="center">

<img src="assets/logo-horizontal-dark-t.png" width="260" alt="Droplet Labs" />

# Droplet Labs · 博弈之路 / Strategy Path

**A local-first, bilingual, interactive master course on game theory, mechanism design (with auction theory) and behavioral economics — from zero to thinking like a strategy designer, and on into the new economy of platforms, crypto-economics and AI agents.**

中文 · English · runs in any browser · no build step

</div>

> 🔗 **Live · 在线体验** — <https://evidex-cloud.github.io/droplet-labs-strategy-path/>

---

## English

**Strategy Path** takes someone with zero background and walks them, one shallow-to-deep path, to the point of *thinking like a strategy designer*: writing any situation as a game, solving it by hand, designing the rules so that self-interested players produce the outcome you want, and reading real human behavior instead of the textbook's rational agent — then aiming the whole first-principles toolkit at the world entrepreneurs actually operate in: platforms and marketplaces, crypto-economic mechanisms, and AI agents that negotiate, price and collude.

### What's inside
- **6 tiers · 21 stages · 106 lessons**, each paired with an **in-browser interactive demo** (106 in total).
- **Foundations from zero**: what strategic interdependence is · the three lenses and how they divide the work · the 1944–2020 lineage · first-principles reasoning for founders · the language of games (normal form, dominance, Nash equilibrium, mixed strategies, backward induction).
- **The core theory**: the classic games (prisoner's dilemma, coordination and focal points, chicken and commitment, stag hunt, bargaining) · repeated games, reputation, collusion and evolutionary games · information (Bayesian games, signaling and lemons, screening, cheap talk, moral hazard) · **mechanism design** (revelation principle, VCG, Arrow and Gibbard–Satterthwaite, Myerson–Satterthwaite) · **auction theory** (revenue equivalence, the winner's curse, Myerson's optimal auction, spectrum and combinatorial auctions, GSP ad auctions, auctions in practice) · matching and market design (Gale–Shapley, residency and school choice, kidney exchange, Roth's principles, platforms as designers) · **behavioral economics** (heuristics and biases, prospect theory, framing and mental accounting, overconfidence, present bias, fairness, reciprocity, level-k, nudges and their critics, the replication crisis).
- **Systems**: contracts, incentives and organizations (Holmström, tournaments, incomplete contracts, the theory of the firm, startup equity design) · industrial organization and competitive strategy · collective action, voting and institutions · the three lenses in dialogue (does anyone play Nash? behavioral mechanism design; the Hayekian critique; Chicago vs Thaler; the entrepreneur as game designer).
- **Mastery**: reading the canon (von Neumann–Morgenstern and Nash, Schelling, Myerson and Milgrom, Kahneman and Thaler, Roth and the textbook map) · applied cases (the Cuban missile crisis, FCC spectrum auctions, 2008, Google's ad auction, matching reforms, cartels) · the strategist's toolkit (five-step modeling, solving by hand, the mechanism-design checklist, experiments, common mistakes, cheat sheet).
- **The New Economy through strategic eyes**: reputation systems, dynamic and algorithmic pricing, attention auctions, gig incentives, behavioral pricing · crypto-economics (consensus as a game, token governance and quadratic funding, AMMs and MEV, DAOs and Sybil attacks, peg games and bank runs) · the AI era (LLM agents as players and algorithmic collusion, mechanism design for AI, compute and LLM ad auctions, human–AI behavior, AI as debiaser or hypernudge, founder strategy after information asymmetry collapses).
- **Stage ∞**: open problems, your opportunities, and a capstone — analyze a situation and design a mechanism by hand.
- A fixed lesson template — **Intuition → Mechanics → Demo → Analogy → Misconceptions → Quiz → Further reading** — to keep cognitive load low, with an "intuition only" reading mode, an on-page table of contents and glossary hover cards.
- **Real formulas**: equilibria, best responses, optimal bids and every worked derivation are typeset with KaTeX (vendored, works offline).
- The UI shares the Droplet Labs design language with the sister paths (Satoshi, Options, Finance, Austrian, RWA).
- Hand-drawn **inline SVG** diagrams and payoff matrices for the hard ideas; the demos **compute for real** (Nash-equilibrium solvers, mixed-strategy calculators, game-tree solvers, repeated-game tournaments, auction simulators, deferred-acceptance matching, prospect-theory value functions, VCG payments, AMM and MEV sandboxes, multi-agent collusion simulations).
- **Bilingual** 中文 / English (toggle in the UI). Progress lives only in your browser (`localStorage`). Filter lessons by persona (Founder / Product & Developer / Investor / Scholar).
- **Fair but committed**: the three lenses correct one another; every critique steelmans its target first, and each discipline's own weak spots are stated plainly.

### Run it
There's no build and no dependencies — it's a static site. You only need a local server, because lessons are fetched as Markdown and demos load via dynamic `import`, neither of which works over `file://`.

```bash
# Windows — just double-click, or:
launch.bat

# Any OS:
python -m http.server 8787
```

Then open **http://localhost:8787/**.

### Project layout
| Path | What it is |
| --- | --- |
| `index.html`, `app.js`, `styles.css` | The shell + Markdown renderer (vanilla JS) |
| `math.js`, `vendor/katex/` | Formula typesetting (KaTeX, vendored), shared by the app and the checker |
| `content/manifest.js` | The course map (tiers, stages, lessons, personas) |
| `content/glossary.js` | Bilingual glossary that auto-links in every lesson |
| `content/lessons/zh/<id>.md` | Chinese lessons — one Markdown file per lesson |
| `content/lessons/en/<id>.md` | English lessons — same ids |
| `demos/*.js` | One interactive demo per lesson (bilingual); `_chart.js` is the shared chart engine |
| `AUTHORING.md` | How to write a lesson/demo in this format |
| `tools/check.mjs` | Validator: structure, links, quiz, and every formula type-checked with KaTeX (`node tools/check.mjs [lesson-id]`) |
| `assets/` | Logo and static assets |

### Tech
Plain HTML/CSS/JavaScript — no framework, no bundler, no npm. Lessons are Markdown fetched on demand and rendered in the browser; formulas use a vendored KaTeX. Works fully offline after the first load (the web fonts are the only external request).

---

## 中文

**博弈之路** 把博弈论、机制设计（含拍卖理论）与行为经济学——从冯·诺依曼、纳什、谢林，到维克里、迈尔森、米尔格罗姆，再到卡尼曼、塞勒与罗斯——拆成一条**从浅到深**的主线，让没有基础的人也能一步步走到「像策略设计师一样思考」：把任何局势写成博弈、徒手解出来、设计规则让自利的玩家恰好把你想要的结果“玩”出来、看穿真人而非教科书里理性人的行为——然后把这套第一性原理的工具箱用到创业者真正身处的世界：平台与市场、加密经济机制、以及会谈判、定价、合谋的 AI 智能体。

### 里面有什么
- **6 个层 · 21 个阶段 · 106 节课**，每节都配一个**浏览器内交互演示**（共 106 个）。
- **从零打地基**：什么是策略互动 · 三副眼镜怎么分工 · 1944–2020 谱系 · 创业者的第一性原理 · 博弈的语言（标准式、占优、纳什均衡、混合策略、逆向归纳）。
- **核心理论**：经典博弈（囚徒困境、协调与聚焦点、胆小鬼与承诺、猎鹿、讨价还价）· 重复博弈、声誉、合谋与演化博弈 · 信息（贝叶斯博弈、信号与柠檬市场、甄别、廉价谈话、道德风险）· **机制设计**（显示原理、VCG、阿罗与吉伯德–萨特斯维特、迈尔森–萨特斯维特）· **拍卖理论**（收入等价、赢者诅咒、迈尔森最优拍卖、频谱与组合拍卖、GSP 广告拍卖、实践中的拍卖）· 匹配与市场设计（盖尔–沙普利、住院医师与择校、肾脏交换、罗斯三原则、平台即设计者）· **行为经济学**（启发式与偏差、前景理论、框架与心理账户、过度自信、现时偏差、公平、互惠、k 级推理、助推及其批评、复制危机）。
- **系统层**：契约、激励与组织（霍姆斯特姆、锦标赛、不完全契约、企业理论、创业公司股权设计）· 产业组织与竞争策略 · 集体行动、投票与制度 · 三副眼镜的对话（真有人玩纳什吗、行为机制设计、哈耶克的批评、芝加哥 vs 塞勒、企业家即博弈设计者）。
- **精通层**：读原著（冯·诺依曼–摩根斯坦与纳什、谢林、迈尔森与米尔格罗姆、卡尼曼与塞勒、罗斯与教科书地图）· 案例（古巴导弹危机、FCC 频谱拍卖、2008、Google 广告拍卖、匹配改革、卡特尔）· 策略设计师的工具箱（五步建模法、徒手解博弈、机制设计检查单、实验、常见错误、速查表）。
- **新经济时代 · 策略应用**：声誉系统、动态与算法定价、注意力拍卖、零工激励、行为定价 · 加密经济学（共识即博弈、代币治理与二次方资助、AMM 与 MEV、DAO 与女巫攻击、挂钩博弈与银行挤兑）· AI 时代（LLM 智能体即玩家与算法合谋、为 AI 设计机制、算力与 LLM 广告拍卖、人机行为、AI 去偏还是超助推、信息不对称塌缩后的创业策略）。
- **阶段 ∞**：未解问题、你的机会，以及毕业设计——亲手分析一个局势、设计一个机制。
- 固定课模板——**直觉 → 原理 → 演示 → 类比 → 常见误解 → 自测 → 延伸**——把认知负担降到最低；支持“只看直觉版”、页内目录与术语悬浮卡。
- **真正的公式**：均衡、最优反应、最优出价与每一步推导都用 KaTeX 排版（随仓库附带，离线可用）。
- 界面与姊妹课程（聪之路、期权之路、新金融之路、奥派之路、RWA 之路）共用 Droplet Labs 设计语言。
- 难点配**手绘内联 SVG** 图与收益矩阵；演示**真算**（纳什均衡求解器、混合策略计算器、博弈树求解、重复博弈锦标赛、拍卖模拟器、延迟接受匹配、前景理论价值函数、VCG 计费、AMM 与 MEV 沙盘、多智能体合谋模拟）。
- **双语** 中文 / English（界面内切换）。进度只存在你自己的浏览器（`localStorage`）。可按学习目标（创业者 / 产品·开发者 / 投资者 / 学者·好奇者）过滤课程。
- **公平但有立场**：三副眼镜互相校正；批评任何一方先陈述其最强版本，每门学科自己的软肋直言不讳。

### 怎么运行
无需构建、零依赖——纯静态网页。只需一个本地服务器（课文以 Markdown 按需加载、演示按需 `import`，在 `file://` 下都不可用）。

```bash
# Windows：直接双击，或：
launch.bat

# 任意系统：
python -m http.server 8787
```

然后打开 **http://localhost:8787/**。

### 技术
纯 HTML/CSS/JavaScript——无框架、无打包、无 npm。课文是 Markdown，按需加载并在浏览器里渲染；公式用随仓库附带的 KaTeX。首次加载后可完全离线使用（只有网页字体来自外部）。

---

## License

**Proprietary — © 2026 Droplet Labs. All rights reserved.** See [LICENSE](LICENSE).

This repository is shared publicly for reference. It is **not** open-source: no reuse, modification, redistribution, or derivative works without prior written permission from Droplet Labs.

<div align="center"><sub>Developed by <b>Droplet Labs</b> · Internal Only</sub></div>
