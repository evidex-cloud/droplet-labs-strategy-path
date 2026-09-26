---
id: solving-by-hand
prereqs: five-step-modeling, mixed-strategies, sequential-games, bayesian-games
demo: solver-workbook
---

# Solving Games by Hand: Best Responses, Game Trees & Mixed-Strategy Calculations

## @hook
[[five-step-modeling|Stage 16.1]] taught you to write a situation as a game. This lesson teaches you to **solve it** — with pencil and paper, no software. Circle best responses; delete dominated strategies (including ones dominated only by a *mixture*); compute mixed strategies from indifference; solve a 3×3 by support enumeration; turn a game tree into its normal form and then filter for subgame perfection; solve a Bayesian cutoff from the marginal type's indifference; solve Cournot and Stackelberg from first-order conditions. Every technique comes with a fully worked example, every digit shown, and a note on the **common slip**. The goal: hand you any small game and have you produce all its equilibria in ten minutes — and say how fragile they are.

## @intuition
After learning to model, many people get stuck in an awkward place: the table is drawn, the tree is drawn, and they stare at it — **not knowing which hand to move next**. This lesson is the manual for that hand. Solving a game is like repairing a watch: a fixed set of small tools, tried in a fixed order.

**The first tool is always the cheapest: circle best responses.** For each column, mark the row player's largest number; for each row, mark the column player's. A cell with both marks is a pure-strategy Nash equilibrium ([[nash-equilibrium|Stage 1.3]]). A large share of small games are finished at this step.

**The second tool is deletion.** A strategy that is worse than another no matter what the opponent does gets deleted ([[dominance|Stage 1.2]]); iterate, and the table shrinks. One detail most textbooks mention in a single line: a strategy may be dominated by no *single* strategy and still be dominated by a *mixture* of two others. It can be deleted all the same.

**The third tool is indifference.** If, after deleting, you are left with a cycle of arrows — “you chase, I run” — there is no pure equilibrium and you must compute a mixed strategy ([[mixed-strategies|Stage 1.4]]). For 2×2 there is a formula. For larger tables you use “support enumeration”: guess which strategies get positive probability, solve a small linear system, then verify that nothing outside the support does better.

**The fourth tool is the tree.** Sequential situations are drawn as trees and solved from the leaves back to the root ([[sequential-games|Stage 1.5]]). A finer skill: convert the tree into a normal form, count each player's *complete plans*, find **all** Nash equilibria, then filter for the subgame-perfect ones. Incredible threats are eliminated precisely at this step.

**The fifth tool is Bayes.** When the opponent's type is uncertain, write a type-by-strategy table, weight payoffs by the prior, and find the “cutoff” strategy — enter if your cost is below some \(c^{*}\) — by making the marginal type exactly indifferent ([[bayesian-games|Stage 4.1]]). Signaling games get a “check both equilibria” routine; auctions yield to a five-line trick that produces the first-price bidding function.

**The sixth tool is the derivative.** When strategies are continuous — quantities, prices, effort — the first-order condition gives a best-response function, and the intersection of two of them is the equilibrium. Substitute the follower's reaction into the leader's objective and you have Stackelberg ([[oligopoly-models|Stage 11.1]]). What people forget here: corner solutions and second-order conditions.

Founders use this toolkit differently from students: **you need speed**. For most business situations, circling, deleting and reducing to a 2×2 is enough; you reach for mixed strategies and Bayesian reasoning only when the structure forces you. And in the AI era you will have a language model do the arithmetic. Those models slip in exactly two places — the indifference equations of mixed strategies and the off-path beliefs of signaling games ([[human-ai-behavior|Stage 19.4]]) — so you must be able to do it by hand in order to check them.

**In this lesson we break it into six pieces:**

- **① The normal-form toolkit: circling best responses, iterated deletion (with mixed dominance) and the two-question test**
- **② Mixed strategies by hand: the 2×2 formula, 3×3 support enumeration, payoff lines for 2×n, and zero-sum shortcuts**
- **③ Trees by hand: backward induction, the normal form of a tree, all Nash equilibria and the subgame-perfect filter**
- **④ Bayesian games by hand: cutoff strategies, the double check for signaling, and the five-line auction bid**
- **⑤ Continuous strategies by hand: first-order conditions, reaction-function intersections, Stackelberg and corners**
- **⑥ A mock exam: three problems solved end to end, and a checklist for presenting a solution**

## @mechanics
### ① The normal-form toolkit: circling best responses, iterated deletion (with mixed dominance) and the two-question test

**Tool 1: circle best responses.** The rule fits in one sentence: **the row player compares down each column; the column player compares across each row.** Take this 3×3 (first number is row player A's, second is column player B's):

<table class="pm"><tr><th></th><th>B: Left</th><th>B: Mid</th><th>B: Right</th></tr><tr><th>A: Top</th><td class="br">3, 1</td><td class="br2">1, 3</td><td>0, 1</td></tr><tr><th>A: Middle</th><td>2, 1</td><td class="hl br br2">2, 2</td><td class="br">3, 0</td></tr><tr><th>A: Bottom</th><td>1, 0</td><td>0, 1</td><td class="br2">2, 3</td></tr></table>

(Blue dot = A's best response, red dot = B's.)

A's best responses: Left column 3, 2, 1 — circle Top; Mid 1, 2, 0 — circle Middle; Right 0, 3, 2 — circle Middle. B's best responses: Top row 1, 3, 1 — circle Mid; Middle 1, 2, 0 — circle Mid; Bottom 0, 1, 3 — circle Right. **Both circles land on (Middle, Mid)** — the unique pure-strategy Nash equilibrium, payoffs (2, 2).

Now a table with two equilibria: Top row (5,5), (0,0), (1,4); Middle (0,0), (3,3), (0,0); Bottom (4,3), (0,0), (2,2). A: Left column 5, 0, 4 → Top; Mid 0, 3, 0 → Middle; Right 1, 0, 2 → Bottom. B: Top row 5, 0, 4 → Left; Middle 0, 3, 0 → Mid; Bottom 3, 0, 2 → **Left** (3 beats 2). Overlaps: (Top, Left) and (Middle, Mid). (Bottom, Right) is **not** one: A wants Bottom in the Right column, but B in the Bottom row wants Left. One circle is not enough; you need two. The third case — no cell with two circles — means no pure equilibrium; the rock–paper–scissors variant in part ② is like that.

**Tool 2: iterated deletion.** Back to the first table. A's Bottom row (1, 0, 2) is smaller cell by cell than Middle (2, 2, 3) — Bottom is **strictly dominated**, delete it. With Bottom gone, B's Right column (1, 0) is smaller cell by cell than Mid (3, 2): delete. B's Left column (1, 1) is also smaller than (3, 2): delete. Finally A compares 1 and 2 in the Mid column and picks Middle. The table shrinks to (Middle, Mid), the cell the circles found. **Deleting strictly dominated strategies never loses a Nash equilibrium**, and the order of deletion does not matter.

**Tool 2, hidden version: dominance by a mixture.** Consider this 3×2 (A's payoff first, B's second): row 1 is (4, 1), (0, 2); row 2 is (1, 3), (1, 3); row 3 is (0, 2), (4, 1). Row 2 is not dominated by row 1 (in the right column \(1 > 0\)), nor by row 3 (in the left column \(1 > 0\)). But take **\(\tfrac{1}{2}\) row 1 + \(\tfrac{1}{2}\) row 3**: left column \(\tfrac{1}{2}\times 4 + \tfrac{1}{2}\times 0 = 2 > 1\); right column \(\tfrac{1}{2}\times 0 + \tfrac{1}{2}\times 4 = 2 > 1\). The mixture beats row 2 strictly in every column, so row 2 can be deleted just the same. What remains is a 2×2 with a matching-pennies structure; its mixed equilibrium is \(\tfrac{1}{2}\) each, and A's equilibrium payoff is exactly 2 — above row 2's 1, so everything is consistent. **Common slip**: checking only pure dominance and declaring “nothing to delete.” By hand: for a suspicious row, try a few convex combinations of the other two rows (\(\tfrac{1}{4}, \tfrac{1}{2}, \tfrac{3}{4}\)) and compare cell by cell.

**Tool 3: the two-question test.** Any candidate outcome can be judged by two questions: **Can A gain by deviating alone? Can B?** At (Middle, Mid): A's alternatives give 1 (Top) and 0 (Bottom), both below 2; B's alternatives give 1 (Left) and 0 (Right), both below 2. Two “no”s — it is an equilibrium. The test looks trivial, but it is the final referee: a mis-circled cell or a wrong deletion gets caught here.

**Tool 4: the weak-dominance warning.** Strict dominance can be deleted safely; **weak** dominance (some cells tied) can lose equilibria. A 2×2: Top row (1, 1), (0, 0); Bottom (0, 0), (0, 0). Bottom is weakly dominated by Top, Right by Left; delete both and only (Top, Left) is left. But (Bottom, Right) is also a Nash equilibrium — both get 0, and a unilateral deviation still gives 0, so nobody *gains*. Deleting a weakly dominated strategy is a refinement decision; say so explicitly. Three common slips: **comparing in the wrong direction** (the row player compares vertically, not horizontally); **forgetting the second player's numbers** (circling A's and declaring an equilibrium); **deleting weakly dominated strategies and losing equilibria**.

### ② Mixed strategies by hand: the 2×2 formula, 3×3 support enumeration, payoff lines for 2×n, and zero-sum shortcuts

**2×2: the indifference condition.** Write A's payoffs as \(a_{11}\), \(a_{12}\) (top row), \(a_{21}\), \(a_{22}\) (bottom row), and B's as \(b\) in the same positions. Let B play Left with probability \(q\) and A play Top with probability \(p\). **A's probability \(p\) is determined by B's payoffs; B's \(q\) by A's payoffs** — this is the most common error in the whole lesson, so engrave it.

$$
\begin{aligned}
q &= \dfrac{a_{22} - a_{12}}{a_{11} - a_{12} - a_{21} + a_{22}}\\[4pt]
p &= \dfrac{b_{22} - b_{21}}{b_{11} - b_{21} - b_{12} + b_{22}}
\end{aligned}
$$

A founder's example. A startup chooses whether to enter the enterprise market (Top) or the consumer market (Bottom); the incumbent chooses which one to defend. Payoffs: Top row (1, 3), (4, 0); Bottom row (3, 1), (0, 2). Circle first: A picks Bottom in the Left column (\(3 > 1\)) and Top in the Right column (\(4 > 0\)); B picks Left in the Top row (\(3 > 0\)) and Right in the Bottom row (\(2 > 1\)). No overlap — no pure equilibrium. Apply the formulas: \(q = \dfrac{0 - 4}{1 - 4 - 3 + 0} = \dfrac{-4}{-6} = \mathbf{2/3}\); \(p = \dfrac{2 - 1}{3 - 1 - 0 + 2} = \mathbf{1/4}\). Verify: when the incumbent defends enterprise with probability 2/3, entering enterprise gives A \(1\times\tfrac{2}{3} + 4\times\tfrac{1}{3} = 2\) and entering consumer gives \(3\times\tfrac{2}{3} + 0 = 2\) — indifferent ✓. When the startup goes enterprise with probability 1/4, defending enterprise gives B \(3\times\tfrac{1}{4} + 1\times\tfrac{3}{4} = 1.5\) and defending consumer gives \(0 + 2\times\tfrac{3}{4} = 1.5\) ✓. Both probabilities lie in \((0, 1)\) — **you must check this**; if you get 1.3 or −0.2, there is no fully mixed equilibrium (usually because there is a pure one you failed to circle). Note the conclusion: the enterprise prize is the largest (4), yet the startup goes there only a quarter of the time, because the incumbent defends it two-thirds of the time.

**3×3: support enumeration.** Above 2×2 there is no formula. Use the three-step method: **guess the support** (the set of strategies used with positive probability) → **solve the indifference equations** → **verify that no strategy outside the support does better**. Done systematically: check the 9 pure profiles, then the 9 possible 2×2 sub-supports, then the full 3×3 support.

Example: a rock–paper–scissors variant in which **rock beating scissors scores 2**, every other win scores 1, ties 0, zero-sum. A's payoff matrix (B's is the negative): Rock row (0, −1, 2); Paper row (1, 0, −1); Scissors row (−2, 1, 0). No pure equilibrium, and no 2×2 sub-support works (any two-gesture sub-table has a dominant gesture). Try the full support: let A play Rock, Paper, Scissors with probabilities \(x_R\), \(x_P\), \(x_S\) and make B indifferent across all three. B's payoff from Rock \(= -(0\cdot x_R + 1\cdot x_P - 2\cdot x_S) = -x_P + 2x_S\); from Paper \(= x_R - x_S\); from Scissors \(= -2x_R + x_P\). Set them equal:

$$
\begin{aligned}
&-x_P + 2x_S = x_R - x_S &&\Rightarrow\; x_R = 3x_S - x_P\\
&x_R - x_S = -2x_R + x_P &&\Rightarrow\; 3x_R = x_P + x_S\\
&\text{Substitute: } 3(3x_S - x_P) = x_P + x_S &&\Rightarrow\; 8x_S = 4x_P\\
& &&\Rightarrow\; x_P = 2x_S,\; x_R = x_S\\
&\text{Normalize: } (x_R, x_P, x_S) = \left(\tfrac{1}{4}, \tfrac{1}{2}, \tfrac{1}{4}\right)
\end{aligned}
$$

By symmetry B also plays \((1/4, 1/2, 1/4)\). Verify: against that B, A's Rock earns \(-\tfrac{1}{2} + 2\times\tfrac{1}{4} = 0\), Paper earns \(\tfrac{1}{4} - \tfrac{1}{4} = 0\), Scissors earns \(-\tfrac{1}{2} + \tfrac{1}{2} = 0\) — all equal, value 0 ✓. The conclusion is counter-intuitive: **rock is the gesture whose reward was doubled, yet paper is the gesture played most** — because paper is what beats the dangerous rock. Change rock's bonus to 3 and the same algebra gives \((1/5, 3/5, 1/5)\). When the support is smaller than the full set, step three is not optional: check that the excluded strategy earns no more than the equilibrium value.

**2×n: the payoff-line method.** When the row player has only two strategies, draw his expected payoff as a straight line in \(p\) (the probability of Top), one line per column strategy. A zero-sum example (A's payoffs): Top row (2, 5, 1), Bottom row (4, 1, 3). The three lines: Left \(4 - 2p\), Mid \(1 + 4p\), Right \(3 - 2p\). B wants A to earn little, so at each \(p\) B picks the **lowest** line — the **lower envelope**. A then picks the highest point of the lower envelope — the **maximin point**. Mid and Right cross where \(1 + 4p = 3 - 2p\), i.e. \(p = 1/3\), value \(7/3\). Mid and Left cross at \(p = 1/2\), but there the Right line is only \(2 < 3\), so that crossing is not on the envelope. A's optimal mix is therefore \((1/3, 2/3)\), the value of the game is \(7/3\), and B mixes only over Mid and Right (Left is never a best response): make A indifferent, \(5q + 1(1-q) = q + 3(1-q)\), so \(q_{\text{Mid}} = 1/3\), \(q_{\text{Right}} = 2/3\), and both of A's rows earn \(7/3\). Check B's Left: A would earn \(4 - 2/3 = 10/3 > 7/3\), so B is right not to use it ✓.

**Zero-sum shortcuts.** Compute the **security levels** first: A's is the max over rows of the row minimum (Top 1, Bottom 1 → 1); B's is the min over columns of the column maximum (Left 4, Mid 5, Right 3 → 3). If they coincide you have a saddle point; if not (\(1 < 3\)), mix, and the value falls between them (\(7/3\) does). Three common slips: **mixing over a dominated strategy** (delete first, then mix); **assuming 50/50** (only symmetric games give that); **solving your own indifference** (it is the opponent's you need).

### ③ Trees by hand: backward induction, the normal form of a tree, all Nash equilibria and the subgame-perfect filter

Here is a founder's two-level tree. The founder first chooses **Launch** (L) or **Wait** (W). After Launch the incumbent chooses **Price war** (P) or **Ignore** (I); after Wait the incumbent chooses **Enter the niche** (E) or **Not** (N). Payoffs (founder, incumbent): \((L,P) = (-2, 1)\), \((L,I) = (3, 3)\), \((W,E) = (0, 4)\), \((W,N) = (1, 2)\).

<figure><svg viewBox="0 0 640 290" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif" font-size="11"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Backward induction: solve the lower level first, then lift the answer up</text><g stroke-width="2"><line x1="320" y1="52" x2="180" y2="130" stroke="var(--green)" stroke-width="3"/><line x1="320" y1="52" x2="460" y2="130" stroke="var(--line)"/><line x1="180" y1="130" x2="110" y2="225" stroke="var(--red)" stroke-dasharray="5 4"/><line x1="180" y1="130" x2="250" y2="225" stroke="var(--green)" stroke-width="3"/><line x1="460" y1="130" x2="390" y2="225" stroke="var(--green)" stroke-width="3"/><line x1="460" y1="130" x2="530" y2="225" stroke="var(--line)"/></g><circle cx="320" cy="52" r="13" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="320" y="56" text-anchor="middle" font-weight="700" fill="var(--orange-ink)">F</text><circle cx="180" cy="130" r="13" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="180" y="134" text-anchor="middle" font-weight="700" fill="var(--blue)">Inc</text><circle cx="460" cy="130" r="13" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="460" y="134" text-anchor="middle" font-weight="700" fill="var(--blue)">Inc</text><text x="228" y="84" text-anchor="middle" font-weight="700" fill="var(--green)">Launch L</text><text x="412" y="84" text-anchor="middle" fill="var(--muted)">Wait W</text><text x="106" y="172" text-anchor="middle" fill="var(--red)">Price war P</text><text x="244" y="172" text-anchor="middle" font-weight="700" fill="var(--green)">Ignore I</text><text x="402" y="172" text-anchor="middle" font-weight="700" fill="var(--green)">Enter E</text><text x="522" y="172" text-anchor="middle" fill="var(--muted)">Not N</text><text x="110" y="246" text-anchor="middle" fill="var(--ink)">(−2, 1)</text><text x="250" y="246" text-anchor="middle" font-weight="700" fill="var(--green)">(3, 3)</text><text x="390" y="246" text-anchor="middle" fill="var(--ink)">(0, 4)</text><text x="530" y="246" text-anchor="middle" fill="var(--ink)">(1, 2)</text><text x="180" y="204" text-anchor="middle" font-size="10" fill="var(--muted)">3 > 1 → I</text><text x="460" y="204" text-anchor="middle" font-size="10" fill="var(--muted)">4 > 2 → E</text><text x="320" y="276" text-anchor="middle" fill="var(--orange-ink)">Founder: L → 3, W → 0, so Launch. Subgame-perfect equilibrium = (L, IE)</text></svg><figcaption>Backward induction on a two-level tree. Green marks the action chosen at each node; the red dashed “price war” is a threat the incumbent would never actually carry out — in the normal form it props up the Nash equilibrium (W, PE), but it fails the subgame-perfection filter.</figcaption></figure>

**Backward induction** ([[sequential-games|Stage 1.5]]): solve the incumbent's two nodes first. After Launch, I gives 3 > P gives 1, so I. After Wait, E gives 4 > N gives 2, so E. Now the founder: Launch → (3, 3), Wait → (0, 4); 3 > 0, so Launch. The subgame-perfect equilibrium is **(L, IE)**.

**The normal form of a tree.** A strategy is a **complete plan**. The incumbent has two decision nodes with two actions each, hence \(2 \times 2 =\) **4 strategies**: PE, PN, IE, IN (first letter for “after Launch,” second for “after Wait”). The founder has 2. The normal form is 2×4:

<table class="pm"><tr><th></th><th>PE</th><th>PN</th><th>IE</th><th>IN</th></tr><tr><th>L</th><td>−2, 1</td><td>−2, 1</td><td class="hl">3, 3</td><td class="hl">3, 3</td></tr><tr><th>W</th><td class="hl">0, 4</td><td>1, 2</td><td>0, 4</td><td>1, 2</td></tr></table>

Circle best responses. The founder picks W against PE and PN (\(0 > -2\), \(1 > -2\)) and L against IE and IN. The incumbent picks IE or IN against L (3) and PE or IE against W (4). Overlaps: **(W, PE), (L, IE), (L, IN) — three Nash equilibria**. Now filter. (W, PE) is held up by “if you launch I start a price war,” but at that node a price war earns \(1 < 3\) — not credible. (L, IN) chooses N at the **off-path** Wait node (\(2 < 4\)), not optimal there either. Only (L, IE) is optimal in every subgame — **the unique subgame-perfect equilibrium**. This is Selten's 1965 refinement: Nash only requires that nobody wants to move on the path; subgame perfection also requires the off-path plans to be rational.

**Subgames under imperfect information.** If the incumbent cannot see whether the founder chose L or W (the two nodes are joined into one information set), there is **no proper subgame** — a subgame must start at a singleton information set. You cannot backward-induct; you solve it as a simultaneous-move 2×2 in normal form, and subgame-perfect equilibrium = Nash equilibrium. A common slip is to draw a simultaneous move as sequential and “backward-induct away” an equilibrium that really exists.

**The repeated-game threshold** ([[folk-theorem|Stage 3.1]]). For any 2×2 with cooperation payoff \(R\), temptation \(T\) and punishment \(P\), grim trigger sustains cooperation when cooperating forever, \(R/(1-\delta)\), is at least as good as defecting once, \(T + \delta P/(1-\delta)\), which simplifies to

$$
\delta \ge \delta^{*} = \dfrac{T - R}{T - P}
$$

Two SaaS companies holding a high price earn \(R = 6\) each; undercutting for one period earns \(T = 9\); the price war afterwards earns \(P = 2\) each: \(\delta^{*} = (9 - 6)/(9 - 2) = 3/7 \approx 0.43\). Three common slips: treating a simultaneous move as sequential; “pruning” at an information set; **leaving off-path actions out of a strategy description** (“the incumbent plays I” is not a strategy; “I after Launch, E after Wait” is).

### ④ Bayesian games by hand: cutoff strategies, the double check for signaling, and the five-line auction bid

**Cutoff strategies** ([[bayesian-games|Stage 4.1]]). Two firms each consider entering a new market. Each firm's entry cost \(c\) is private information, uniform on \([0, 1]\). Gross profit is \(M = 1\) for a monopolist and \(D = 0.4\) each if both enter; staying out yields 0. Guess the form of the equilibrium: **enter if cost is below \(c^{*}\)**. With a uniform distribution, the rival enters with probability exactly \(c^{*}\). The marginal type \(c^{*}\) must be indifferent:

$$
\begin{aligned}
&(1 - c^{*})\cdot M + c^{*}\cdot D - c^{*} = 0\\
&(1 - c^{*})\cdot 1 + 0.4c^{*} = c^{*} \;\Rightarrow\; 1 = 1.6c^{*} \;\Rightarrow\; c^{*} = 0.625
\end{aligned}
$$

Verify: with the rival entering with probability 0.625, expected gross profit from entering \(= 0.375\times 1 + 0.625\times 0.4 = 0.625\), exactly the marginal cost ✓. A type with cost 0.5 nets 0.125; a type with cost 0.7 loses 0.075. If the rival's behavior is exogenous — it enters with probability 0.5 — then \(c^{*} = 0.5\times 1 + 0.5\times 0.4 = 0.7\). That is what the demo's fourth tab computes.

**Signaling: check both equilibria** ([[signaling-lemons|Stage 4.2]]). A founder is high quality H or low quality L, each with probability \(\tfrac{1}{2}\). She can commission a third-party audit (the signal) at cost 1 if H and 7 if L. An investor pays a valuation equal to expected quality, \(v_H = 10\), \(v_L = 4\). **Separating equilibrium**: H signals, L does not; the investor pays 10 on seeing the signal and 4 otherwise. Question one: does L want to mimic? Mimicking yields \(10 - 7 = 3 < 4\) — no ✓. Question two: does H want to skip the signal? Skipping yields \(4 < 10 - 1 = 9\) — no ✓. Separation holds. **Pooling equilibrium**: nobody signals, the investor pays \(E[v] = 7\). To hold it up you need an **off-path belief** — “whoever signals is L” — so that signaling yields 4; H's deviation yields \(4 - 1 = 3 < 7\), so H does not deviate and pooling holds too. Now apply the **Intuitive Criterion**: even in the best case L earns \(10 - 7 = 3 < 7\) from signaling, so L could never profit from it; a rational investor should attribute a signal to H; once she does, H earns \(9 > 7\) by signaling and deviates — pooling is eliminated. Common slips: not stating what the off-path belief is; computing the investor's bid with the prior instead of the **posterior after seeing the signal**.

**Auctions: the first-price bid in five lines** (the direct-mechanism trick of [[revelation-principle|Stage 5.2]]). \(n\) bidders with values independently uniform on \([0, 1]\); the symmetric equilibrium bid function \(b(v)\) is increasing. A bidder with value \(v\) who pretends to have value \(z\) wins when all \(n-1\) others are below \(z\), probability \(z^{n-1}\), and pays \(b(z)\):

$$
\begin{aligned}
&U(z; v) = z^{n-1}\cdot\big(v - b(z)\big)\\
&\text{Differentiate in } z \text{ and set to zero at } z = v:\\
&\qquad (n-1)v^{n-2}(v - b) - v^{n-1}b' = 0\\
&\text{Rearrange: } \frac{d}{dv}\big[v^{n-1}\cdot b(v)\big] = (n-1)\cdot v^{n-1}\\
&\text{Integrate with } b(0) = 0:\; v^{n-1}\cdot b(v) = \frac{(n-1)\cdot v^{n}}{n}\\
&b(v) = \frac{(n-1)\cdot v}{n}
\end{aligned}
$$

Two bidders and a value of 100 → bid 50; four bidders → bid 75. An equally short second route: **conditional on winning**, the expected highest rival value is \((n-1)v/n\), and bidding exactly that leaves no regret. The common slip is to forget “conditional on winning” — the winner's curse of [[winners-curse|Stage 6.2]] is the same mistake in a common-value setting.

### ⑤ Continuous strategies by hand: first-order conditions, reaction-function intersections, Stackelberg and corners

**Cournot** ([[oligopoly-models|Stage 11.1]]). Demand \(P = 100 - q_1 - q_2\), unit cost 10 for both. Firm 1's profit is \(\pi_1 = (90 - q_1 - q_2)q_1\); the first-order condition is \(90 - 2q_1 - q_2 = 0\), so the best response is **\(q_1 = (90 - q_2)/2\)**; the second derivative is \(-2 < 0\), so it is a maximum ✓. By symmetry \(q_2 = (90 - q_1)/2\). Intersection: \(q = (90 - q)/2 \to q = 30\), price 40, profit \(30 \times 30 = 900\) each. **Don't take the shortcut when the game is asymmetric**: if firm 2's cost is 20, then \(q_2 = (80 - q_1)/2\), and solving the pair gives \(q_1 = 100/3 \approx 33.3\), \(q_2 = 70/3 \approx 23.3\) — imposing “symmetric, so equal” would give the wrong (30, 30). General formula: \(q_1 = (a - 2c_1 + c_2)/3\).

**Stackelberg**: firm 1 moves first and substitutes \(q_2 = (90 - q_1)/2\) into its own profit: \(\pi_1 = \big(90 - q_1 - (90 - q_1)/2\big)q_1 = (90 - q_1)q_1/2\); the first-order condition \(90 - 2q_1 = 0\) gives **\(q_1 = 45\)**, \(q_2 = 22.5\), price 32.5, \(\pi_1 = 22.5 \times 45 = 1012.5 > 900\), \(\pi_2 = 22.5 \times 22.5 = 506.25 < 900\). The leader earns more because quantities are **strategic substitutes**: the more I produce, the less you do.

**Differentiated Bertrand**: demand \(q_1 = 10 - p_1 + 0.5p_2\), zero cost. \(\pi_1 = (10 - p_1 + 0.5p_2)p_1\); the first-order condition \(10 - 2p_1 + 0.5p_2 = 0\) gives the reaction function **\(p_1 = 5 + 0.25p_2\)** — upward sloping: prices are **strategic complements**. Symmetric solution \(p = 5 + 0.25p \to p = 20/3 \approx 6.67\), quantity 6.67 each, profit 44.4 each. Part ⑥ solves its two-stage version.

**Public goods and corner solutions** ([[public-goods|Stage 12.1]]). Two people each have 10 and contribute \(g_i\) to a shared facility; each unit contributed returns 0.6 to *each* person: \(u_i = (10 - g_i) + 0.6(g_1 + g_2)\). The derivative in \(g_i\) is \(-1 + 0.6 = -0.4 < 0\), **negative everywhere** — the optimum is the corner \(g_i = 0\), and setting the derivative to zero produces nonsense. Yet the social marginal return is \(2 \times 0.6 = 1.2 > 1\), so efficiency demands full contribution. Common slips: **solving only for interior points**; ignoring the second-order condition (if the second derivative is positive, the first-order condition gives you a minimum).

**The Tullock contest** (rent-seeking, [[rent-seeking|Stage 12.4]]; the tournaments of [[tournaments|Stage 10.2]] are its cousin). Two firms spend \(x_i\) to win a contract worth \(V = 100\), with win probability \(x_1/(x_1 + x_2)\). \(\pi_1 = 100x_1/(x_1 + x_2) - x_1\); the first-order condition is \(100x_2/(x_1 + x_2)^{2} = 1\); at the symmetric solution \(x_1 = x_2 = x\): \(100x/(4x^{2}) = 1 \to\) **\(x = 25\)**. Together they burn 50 — half the contract's value.

### ⑥ A mock exam: three problems solved end to end, and a checklist for presenting a solution

**Problem 1: all equilibria of a 3×3.** Top row (3,1), (0,3), (1,0); Middle (0,3), (3,1), (2,0); Bottom (1,0), (1,0), (0,2). Steps. (a) Circle: A — Left → Top, Mid → Middle, Right → Middle; B — Top → Mid, Middle → Left, Bottom → Right; no overlap, no pure equilibrium. (b) Delete: Bottom is not dominated by Top or Middle alone (Mid column \(1 > 0\), Left column \(1 > 0\)), but \(\tfrac{1}{2}\)Top + \(\tfrac{1}{2}\)Middle = (1.5, 1.5, 1.5) beats (1, 1, 0) cell by cell — **mixed dominance**, delete Bottom. With Bottom gone, B's Right column (0, 0) is dominated by Mid (3, 1): delete Right. (c) The remaining 2×2: Top (3,1), (0,3); Middle (0,3), (3,1). \(q = (3 - 0)/(3 - 0 - 0 + 3) = 1/2\); \(p = (1 - 3)/(1 - 3 - 3 + 1) = 1/2\). (d) Verify outside the support: A's Bottom against B's \((\tfrac{1}{2}, \tfrac{1}{2}, 0)\) earns \(1 < 1.5\); B's Right against A's \((\tfrac{1}{2}, \tfrac{1}{2}, 0)\) earns \(0 < 2\). **Unique equilibrium: A plays \((\tfrac{1}{2}, \tfrac{1}{2}, 0)\), B plays \((\tfrac{1}{2}, \tfrac{1}{2}, 0)\)**, payoffs (1.5, 2).

**Problem 2: entry with incomplete information.** The incumbent is “tough” with probability \(\mu\) (a price war earns it 2 > accommodating earns 1) and otherwise “weak” (a price war earns 0 < accommodating earns 1). The entrant earns −2 against a tough type, 3 against a weak type, 0 by staying out. First solve each type's best response: tough fights, weak accommodates. The entrant's expected payoff from entering is \(3(1 - \mu) - 2\mu = 3 - 5\mu\), so **enter if and only if \(\mu < 0.6\)**. At \(\mu = 0.5\) that is \(0.5 > 0\): enter. When presenting, state that this is a Bayesian Nash equilibrium and list the strategy of each type: (tough: fight; weak: accommodate; entrant: enter when \(\mu < 0.6\)).

**Problem 3: a two-stage price game.** Take the differentiated Bertrand game of part ⑤ and let firm 1 set its price first. Substitute the follower's reaction \(p_2 = 5 + 0.25p_1\) into the leader's profit: \(\pi_1 = \big(10 - p_1 + 0.5(5 + 0.25p_1)\big)p_1 = (12.5 - 0.875p_1)p_1\); the first-order condition \(12.5 - 1.75p_1 = 0\) gives **\(p_1 = 50/7 \approx 7.14\)**, \(p_2 = 5 + 1.79 = 6.79\). Then \(q_1 = 10 - 7.14 + 3.39 = 6.25\) and \(\pi_1 = 44.6\); \(q_2 = 6.79\) and \(\pi_2 = 46.1\). Compared with simultaneous pricing (44.4 each), the leader gains a little and **the follower gains more** — when prices are complements the second mover free-rides on the leader's higher price, the opposite of Cournot's first-mover advantage. Whether moving first helps depends on the slope of the reaction functions.

**The presentation checklist**: (1) state the solution concept (Nash / subgame-perfect / Bayesian Nash); (2) show the best responses or first-order conditions; (3) verify no profitable deviation with the two-question test — for mixed equilibria, verify outside the support; (4) note **multiplicity** (are there other equilibria? which is more credible?); (5) note **fragility** (which number, if changed, changes the answer?).

**The founder's 80/20.** Circling and deleting settle most business situations; reach for mixed strategies, Bayes and calculus only when the structure forces you — no pure equilibrium, a rival whose type is genuinely unknown, a continuous choice variable. Put down the pencil and use the demo or a solver when the table is bigger than 3×3, the tree deeper than two levels, or you want to sweep a parameter. **An AI-era warning**: a language model will fluently write “by the indifference condition, \(p = 0.4\)” with the wrong number; it slips most on mixed-strategy equations, off-path beliefs, and “conditional on winning” ([[human-ai-behavior|Stage 19.4]]). Treat it as a fast but careless research assistant: let it set up the equations, and check every step yourself. [[common-mistakes|Stage 16.5]] collects these slips into a mistake list.

## @analogy
Picture an old carpenter teaching an apprentice to fix a chair. He doesn't say “fix it.” He says: first wobble it and find the loose leg (circle best responses — find where each player wants to move); throw away the parts that are plainly broken (delete dominated strategies); if the remaining legs are bracing against each other and none will give first, work out the exact angle at which they bear the load indifferently (mixed strategies); if the chair was built in layers, fix the bottom layer first (backward induction); if you don't know whether the wood is hard or soft, size the joint for the marginal piece of wood (the marginal type's indifference); if it's a screw you can turn continuously, tighten it until it feels just right (the first-order condition) — but remember that some screws are meant to be turned all the way in (corner solutions).

The apprentice's mistakes are always the same few: wobbling only his own side of the chair (forgetting the second player's payoffs); throwing away parts that are only slightly loose (deleting weakly dominated strategies); assuming two legs of equal length bear equal weight (assuming 50/50); fixing the surface layer and ignoring the one beneath (off-path actions). The carpenter's last instruction: **once it's fixed, wobble it again** — two questions: who still wants to move, and would moving help them? Only when nobody wants to move is the chair fixed.

## @misconceptions
- **“Finding the equilibrium means finding the cell with the biggest payoffs.”** — An equilibrium is a cell nobody wants to leave unilaterally, not the cell with the largest sum. In the 3×3 of part ①, (Middle, Mid) = (2, 2) is the unique equilibrium, while (Top, Left) = (3, 1) and (Middle, Right) = (3, 0) are better for A — but in both of those cells B wants to switch to Mid. Always apply the two-question test rather than eyeballing large numbers.
- **“If no single strategy dominates it, it can't be deleted.”** — It may be dominated by a mixture of two other strategies. In the 3×2 example, row 2 with payoffs (1, 1) loses to neither row 1 nor row 3, yet loses cell by cell to \(\tfrac{1}{2}\) row 1 + \(\tfrac{1}{2}\) row 3 = (2, 2). A strategy dominated by a mixture never appears in any Nash equilibrium, so it can be deleted safely.
- **“My mixing probabilities reflect how much I like each of my strategies.”** — Your probabilities are determined by the **opponent's payoffs**, because their job is to make the opponent indifferent. The startup enters the enterprise market only 1/4 of the time not because it dislikes that market but because 1/4 is exactly what makes the incumbent indifferent between defending either side. Solving your own indifference is the single most common error in this lesson.
- **“Backward induction finds all the equilibria.”** — It finds only the subgame-perfect ones. Convert the tree to its normal form and there are usually additional Nash equilibria propped up by incredible threats or by irrational off-path plans (the Launch/Wait tree has three Nash equilibria, one of them subgame-perfect). A complete answer reports both and explains what was filtered out and why.
- **“For continuous strategies, just set the derivative to zero.”** — Three exceptions: the second-order condition (a positive second derivative means the first-order condition gives the worst point); corner solutions (in the public-goods example the derivative is negative everywhere and the optimum is 0); asymmetry (when costs differ, “symmetric, so equal” is wrong). The first-order condition is where you start, not where you finish.

## @quiz
1. In a 3×3 game, the row player's row 2 pays (1, 1, 1) across the three columns, row 1 pays (4, 0, 0) and row 3 pays (0, 4, 4). Which statement is correct?
   - [ ] Row 2 is not dominated by any strategy and cannot be deleted
   - [ ] Row 2 is strictly dominated by row 3
   - [x] Row 2 is strictly dominated by \(\tfrac{1}{2}\) row 1 + \(\tfrac{1}{2}\) row 3 and can be deleted
   - [ ] Row 2 is weakly dominated, so deleting it may lose an equilibrium
   > \(\tfrac{1}{2}\) row 1 + \(\tfrac{1}{2}\) row 3 = (2, 2, 2), which strictly beats (1, 1, 1) in every column. **A strategy strictly dominated by a mixture can be deleted** without losing any Nash equilibrium. Row 3 alone does not dominate (in the left column \(0 < 1\)).

2. In the 2×2 game with Top row (1, 3), (4, 0) and Bottom row (3, 1), (0, 2), what is the row player's probability \(p\) of playing Top in the mixed equilibrium?
   - [x] 1/4
   - [ ] 2/3
   - [ ] 1/2
   - [ ] 3/4
   > \(p\) is fixed by the **column player's payoffs**: make the column player indifferent, \(3p + 1(1-p) = 0\cdot p + 2(1-p)\), i.e. \(1 + 2p = 2 - 2p\), so \(p =\) **1/4**. The value 2/3 is the column player's probability \(q\) of playing Left (fixed by the row player's payoffs) — don't mix them up.

3. The Launch/Wait tree, written in 2×4 normal form, has three Nash equilibria: (W, PE), (L, IE), (L, IN). Why is (L, IN) not subgame-perfect?
   - [ ] Because it is not a best response on the equilibrium path
   - [x] Because at the off-path Wait node the incumbent chooses N (\(2 < 4\)), which is not optimal in that subgame
   - [ ] Because the founder should choose W
   - [ ] Because its payoff (3, 3) is not Pareto efficient
   > (L, IN) is fine on the path (L is a best response to IN and IN to L). It is filtered out because at the **off-path** Wait node, N earns 2 < E earns 4 — not an equilibrium of that subgame. Subgame perfection requires optimality in every subgame.

4. Two firms have entry costs uniform on [0, 1]; a monopolist earns 1, and each earns 0.4 if both enter. What is the symmetric cutoff \(c^{*}\)?
   - [ ] 0.5
   - [ ] 0.7
   - [x] 0.625
   - [ ] 1
   > The marginal type is indifferent: \((1 - c^{*})\cdot 1 + c^{*}\cdot 0.4 = c^{*}\), so \(1 = 1.6c^{*}\) and **\(c^{*} = 0.625\)**. The value 0.7 is the answer when the rival enters with a fixed probability of 0.5; 0.5 is the “assume 50/50” slip.

5. In differentiated Bertrand competition (upward-sloping reaction functions), if one firm sets its price first, who earns more?
   - [ ] The leader, because moving first is always an advantage
   - [ ] Both the same, because the reaction functions are symmetric
   - [ ] It cannot be determined
   - [x] The follower, because prices are strategic complements and the second mover free-rides on the leader's higher price
   > Worked out: \(\pi_1 \approx 44.6\), \(\pi_2 \approx 46.1\). When prices are **complements**, the leader raises its price, the follower matches only partly and sells more — the second mover does better. First-mover advantage belongs to strategic substitutes (Cournot quantities). Whether moving first helps depends on the slope of the reaction functions.

## @further
- [Martin J. Osborne, An Introduction to Game Theory (Oxford, 2004) — the best textbook for by-hand practice; the author's page has exercises](https://www.economics.utoronto.ca/osborne/igt/)
- [Osborne & Rubinstein, A Course in Game Theory (MIT Press, 1994) — free electronic edition provided by the authors](https://arielrubinstein.org/gt/arielDocs/)
- [Stanford Encyclopedia of Philosophy: Game Theory (survey covering mixed strategies, refinements and backward induction)](https://plato.stanford.edu/entries/game-theory/)
- [Nash (1951), “Non-Cooperative Games”, Annals of Mathematics — the original existence paper](https://www.jstor.org/stable/1969529)
- [Gambit: open-source game-theory software (support enumeration, Lemke–Howson and more) for checking hand calculations](https://gambitproject.readthedocs.io/)
