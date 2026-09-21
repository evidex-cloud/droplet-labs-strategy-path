export default {
  id: "normal-form",
  stage: 1,
  order: 1,
  title: "Writing a Situation as a Table: Players, Strategies & Payoffs",
  difficulty: "intro",
  prereqs: ["interdependence"],

  oneLiner:
    "The first step in game theory is not solving — it is writing. You take a messy situation and compress it into a table: **who is playing, what each of them can do, and what each one gets under every combination**. That table is the normal (or strategic) form of a game. It looks like a child's exercise, yet it is the doorway to the entire course: dominance, Nash equilibrium, mixed strategies and mechanism design all operate on this one object. This lesson turns three real founder situations into tables, step by step, shows what belongs in a cell and what does not, and points out exactly when the table will lie to you. Get the table right and you have done roughly 80% of the analysis.",

  intuition: `
Stage 0.1 gave the definition: whenever your best choice depends on what someone else chooses, you are in a game. But being in a game and *seeing* the game are different things. Most people, when a rival cuts prices, an investor pushes down the valuation or a co-founder starts coasting, have a head full of stories and feelings: “they're being ruthless,” “we have to hit back,” “he's obviously bluffing.” The first thing game theory does is take that cloud of stories and **squeeze it into a table**.

The table answers only three questions:

- **Who is playing?** (the players) — not “the market,” “the industry” or “everyone,” but named parties who actually make decisions.
- **What can each of them do?** (the strategies) — list the options, usually just two to begin with; simpler is better.
- **Under each combination, what does each player get?** (the payoffs) — the hardest step, and the one that matters most.

Take the smallest possible case. Two coffee shops on the same street can each set a high price or a low price. Four combinations: both high, both low, I'm high and you're low, I'm low and you're high. Under each one, how much does each shop earn? Fill those eight numbers into a 2×2 grid and you have written a game in **normal form** (also called strategic form, or in plain language, a payoff matrix).

Writing the table looks like homework, but it has a peculiar power: **it forces you to say precisely what you had only been feeling.** “What the rival is thinking” becomes a row of specific numbers. “Our advantage” becomes the gap between my number and his in a particular cell. “How dangerous this is” becomes a cell you can point at. When von Neumann and Morgenstern wrote Theory of Games and Economic Behavior in 1944, the very first thing they did was define a game rigorously — players, strategies, payoffs — and then show that everything else could be built from those three. Eighty years later, the definition has not changed by a word.

More important still, the act of writing the table exposes **assumptions you did not know you were making**. You assumed the rival wants profit; halfway through the table you realize you have no idea what he wants — maybe he is burning investors' money for user counts. You assumed both sides move at once; writing it down, you notice the other side can watch your move before choosing. You started to fill cells with “market share” and discovered that what you actually care about is whether cash lasts until the next round. Each of those discoveries is worth more than any equilibrium you could compute. Stage 0.4, on first principles, said that clear thinking begins by writing down your assumptions. The payoff matrix is game theory's version of that discipline.

This lesson does not solve games — that begins in Stage 1.2 and runs through Stage 1.5. It teaches you how to **write** them. We'll practice on three founder stories: two startups choosing a launch date, two coffee shops setting prices, and a founder and an investor deciding whether to be candid. Then we look past 2×2 — three options, three players, a continuous price. Finally we ask what the table **hides** — timing and information — and when it is the wrong tool.

**In this lesson we break it into six pieces:**

- **① The grammar of a table: players, strategy sets, payoff functions and the “row first, column second” convention**
- **② What goes in a cell: ordinal vs cardinal payoffs and von Neumann–Morgenstern expected utility**
- **③ From story to table: three founder examples, filled in step by step**
- **④ Beyond 2×2: 3×3, three players as two stacked tables, and continuous strategies**
- **⑤ What the table hides: simultaneous vs sequential, information and timing**
- **⑥ Founder application: a rival launches a free tier — write the table before you react**
`,

  mechanics: `
### ① The grammar of a table: players, strategy sets, payoff functions and the “row first, column second” convention

A normal-form game is defined by three things:

- A **set of players** N = {1, 2, …, n}. In a two-player game, call them A and B.
- For each player, a **strategy set** S₁, S₂, … — every complete plan of action available to player i.
- For each player, a **payoff function** u_i(s₁, s₂, …, s_n) — the number player i receives given everyone's choices.

With two players and two strategies each, these three objects fit exactly into a 2×2 table. The convention: **rows belong to A (the row player), columns to B (the column player); in each cell the first number is the row player's payoff and the second is the column player's.** This is not mathematics, just convention — but every textbook, every paper and every demo in this course follows it, so make it muscle memory.

Here is the launch-timing game between two startups (part ③ derives the numbers):

<table class="pm"><tr><th></th><th>B: Early</th><th>B: Late</th></tr><tr><th>A: Early</th><td><span class="p1">1</span>, <span class="p2">1</span></td><td class="hl"><span class="p1">5</span>, <span class="p2">2</span></td></tr><tr><th>A: Late</th><td class="hl"><span class="p1">2</span>, <span class="p2">5</span></td><td><span class="p1">3</span>, <span class="p2">3</span></td></tr></table>

The top-right cell reads: “A launches early, B launches late; A gets 5, B gets 2.” In symbols, u_A(Early, Late) = 5 and u_B(Early, Late) = 2. **Note that the order inside the parentheses is also row-first** — the first argument is always the row player's strategy.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Anatomy of a 2×2 table: rows, columns, and whose number comes first</text><text x="300" y="52" text-anchor="middle" font-size="11" fill="var(--blue)">Column player B →</text><text x="60" y="165" text-anchor="middle" font-size="11" fill="var(--orange-ink)" transform="rotate(-90 60 165)">Row player A ↓</text><rect x="170" y="85" width="130" height="80" fill="var(--surface-2)" stroke="var(--line)"/><rect x="300" y="85" width="130" height="80" fill="var(--orange-soft)" stroke="var(--line)"/><rect x="170" y="165" width="130" height="80" fill="var(--orange-soft)" stroke="var(--line)"/><rect x="300" y="165" width="130" height="80" fill="var(--surface-2)" stroke="var(--line)"/><text x="235" y="75" text-anchor="middle" font-size="11.5" fill="var(--blue)">B: Early</text><text x="365" y="75" text-anchor="middle" font-size="11.5" fill="var(--blue)">B: Late</text><text x="160" y="129" text-anchor="end" font-size="11.5" fill="var(--orange-ink)">A: Early</text><text x="160" y="209" text-anchor="end" font-size="11.5" fill="var(--orange-ink)">A: Late</text><text x="235" y="130" text-anchor="middle" font-size="15" fill="var(--ink)"><tspan fill="var(--orange-ink)" font-weight="700">1</tspan>, <tspan fill="var(--blue)" font-weight="700">1</tspan></text><text x="365" y="130" text-anchor="middle" font-size="15" fill="var(--ink)"><tspan fill="var(--orange-ink)" font-weight="700">5</tspan>, <tspan fill="var(--blue)" font-weight="700">2</tspan></text><text x="235" y="210" text-anchor="middle" font-size="15" fill="var(--ink)"><tspan fill="var(--orange-ink)" font-weight="700">2</tspan>, <tspan fill="var(--blue)" font-weight="700">5</tspan></text><text x="365" y="210" text-anchor="middle" font-size="15" fill="var(--ink)"><tspan fill="var(--orange-ink)" font-weight="700">3</tspan>, <tspan fill="var(--blue)" font-weight="700">3</tspan></text><circle cx="420" cy="95" r="4" fill="var(--blue)"/><circle cx="310" cy="155" r="4" fill="var(--red)"/><circle cx="290" cy="175" r="4" fill="var(--blue)"/><circle cx="180" cy="235" r="4" fill="var(--red)"/><defs><marker id="arrowNFen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--muted)"/></marker></defs><path d="M448 100 L378 118" stroke="var(--muted)" stroke-width="1.3" fill="none" marker-end="url(#arrowNFen)"/><text x="452" y="103" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">First number = row player A</text><path d="M448 140 L384 132" stroke="var(--muted)" stroke-width="1.3" fill="none" marker-end="url(#arrowNFen)"/><text x="452" y="144" text-anchor="start" font-size="10.5" fill="var(--blue)">Second number = column player B</text><text x="452" y="190" text-anchor="start" font-size="10.5" fill="var(--muted)">Read: u_A(Early, Late) = 5</text><text x="452" y="206" text-anchor="start" font-size="10.5" fill="var(--muted)">Row first inside the brackets too</text><circle cx="150" cy="272" r="4" fill="var(--blue)"/><text x="160" y="276" text-anchor="start" font-size="10.5" fill="var(--muted)">A's best response (Stage 1.2)</text><circle cx="330" cy="272" r="4" fill="var(--red)"/><text x="340" y="276" text-anchor="start" font-size="10.5" fill="var(--muted)">B's best response</text><rect x="460" y="266" width="12" height="12" fill="var(--orange-soft)" stroke="var(--line)"/><text x="478" y="276" text-anchor="start" font-size="10.5" fill="var(--muted)">Both = equilibrium (Stage 1.3)</text></svg><figcaption>Anatomy of a normal-form game. A on the rows, B on the columns, “row first, column second” inside every cell. The blue and red dots are best responses, which the next two lessons explain; two dots in one cell make a Nash equilibrium — but without the table, there is nowhere for the dots to land.</figcaption></figure>

One distinction is routinely skipped and later bites: an **action** is not a **strategy**. An action is something you do at a moment: “launch early.” A strategy is a **complete plan**: for every situation you might find yourself in, a decision made in advance. In a simultaneous-move game each player decides exactly once, so actions and strategies coincide and a 2×2 table can use the words interchangeably. But the moment the game has an order — say B can see whether A has launched before deciding — B's strategies are no longer “early” or “late.” They are four plans: “early if A is early, early if A is late”; “early if A is early, late if A is late”; “late if A is early, early if A is late”; “late whatever A does.” The normal form becomes 2×4, not 2×2. Stage 1.5 handles such situations with a game tree, and understanding that a strategy is a complete plan is the key to that lesson.

### ② What goes in a cell: ordinal vs cardinal payoffs and von Neumann–Morgenstern expected utility

The most common beginner's error is to write **outcomes** into cells instead of **payoffs**. In the “both launch early” cell, they write “market splits, both products rushed.” That is a description of the outcome, not a number. The payoff matrix wants: **how much is this outcome worth to A? And to B?** — two numbers, one per player. The same outcome can be valued completely differently by the two players, which is precisely why the numbers are written separately.

What are the units of “worth”? Two cases.

**Ordinal payoffs**: the numbers only encode a ranking. “5 > 3 > 2 > 1” says A likes top-right best, then bottom-right, then bottom-left, and top-left least; replace the 5 with 500 and neither the ranking nor the analysis changes. The dominant strategies of Stage 1.2 and the pure-strategy Nash equilibria of Stage 1.3 **use only the ranking** — all you need to know is which row each player prefers within each column. So when you write a table, getting the *order* right matters far more than getting the numbers “accurate.”

**Cardinal payoffs**: the *gaps* between numbers also carry meaning. “5 is 2 more than 3” and “3 is 1 more than 2” can be compared. When do you need this? **As soon as anyone randomizes** — flipping a coin between early and late, or treating the rival's behavior as probabilistic — you must compute averages, and an average is meaningful only if the numbers are cardinal. Mixed strategies in Stage 1.4 are exactly this: change the 5 in the top-right cell to 50 and both players' rankings are unchanged, but the probabilities in the mixed equilibrium shift.

This is an easily overlooked achievement of von Neumann and Morgenstern in 1944. They proved that if a person's preferences over “lotteries” (probability mixtures of outcomes) satisfy four axioms — completeness, transitivity, continuity and independence — then there exists a utility function u such that the person prefers one lottery to another exactly when its **expected utility** Σ p_k · u(outcome_k) is higher; and that u is unique up to multiplying by a positive number and adding a constant. In plain words: **if your choices under uncertainty are internally consistent, your preferences can be represented by numbers, and those numbers can legitimately be averaged.** That is the license for every probabilistic analysis that follows — mixed strategies, Bayesian games (Stage 4.1), auctions. Stage 14.1 returns to the four axioms when we read the original.

A concrete contrast. Suppose A faces a 50/50 gamble: half the time she lands in the top-right cell, half the time in the top-left. The ordinal version (5 and 1) cannot compute an expectation; the cardinal version can: 0.5 × 5 + 0.5 × 1 = 3, exactly the bottom-right cell. So “take the gamble” and “take bottom-right for sure” are indifferent for A — a conclusion that depends entirely on the **gaps** between 5, 1 and 3, not merely their order. If A is more risk-averse, her utility for top-right might be only 4; the expectation becomes 2.5 and the sure 3 wins. **Attitude to risk lives in the curvature of the utility numbers**, which is exactly the place prospect theory (Stage 8.2) will later rewrite.

Last point: **payoffs are not only money.** The number in a cell is the sum of everything the player cares about — money, time, reputation, guilt, face, the option value of future choices. If the two coffee-shop owners are neighbors, undercutting each other carries a “falling out” cost on top of lost margin. A founder who hides bad data from an investor gets a higher valuation on paper and a knot in the stomach off it. All of that belongs in the number. Stage 9.1 formally models fairness and guilt as components of payoff; for now just remember: **a cell holds the player's total valuation, not the accounting statement.**

### ③ From story to table: three founder examples, filled in step by step

Every example follows the same four steps: **list the players → list the strategies → fill the payoffs → check the ordering.** The fourth step is the crucial one: after writing numbers, return to the story and verify, clause by clause, that every preference the story states is reflected in the table.

**Example 1: two startups choose a launch date.** A and B build similar products. Each can launch “early” this quarter (incomplete but first) or “late” next quarter (polished). The story gives four preferences: (a) if the rival launches late, you'd rather launch early and grab the press and early adopters; (b) if the rival launches early, you'd rather launch late — let him absorb the early users' complaints while you arrive polished; (c) both launching polished beats both launching rushed; (d) being the first mover beats being the follower.

Players: A, B. Strategies: {Early, Late}. Payoffs (symmetric): both early (1, 1); A early, B late (5, 2); A late, B early (2, 5); both late (3, 3). Check the ordering for A: (a) when B is late, early 5 > late 3 ✓; (b) when B is early, late 2 > early 1 ✓; (c) both late 3 > both early 1 ✓; (d) first mover 5 > follower 2 ✓. B is symmetric and passes the same checks. **You have already seen this table in part ①** — the two highlighted cells, (Early, Late) and (Late, Early), are its two Nash equilibria: each firm wants to be the one that goes first, but if the other is determined to launch early, your best move is to step aside. It has the shape of the game of chicken in Stage 2.3, where whoever can credibly commit to “we are launching early, period” wins.

**Example 2: two coffee shops set prices.** Same street; each can charge high (5 dollars) or low (3.50). Story preferences: (a) whatever the rival charges, cutting earns you more — if he's high, your low price steals most of his customers; if he's low, not matching leaves you empty; (b) both high earns more than both low; (c) the worst outcome is being high while he's low.

Players: shop A, shop B. Strategies: {High, Low}. Payoffs (thousands of dollars per month): both high (6, 6); A high, B low (2, 8); A low, B high (8, 2); both low (3, 3). Check for A: (a) when B is high, low 8 > high 6 ✓; when B is low, low 3 > high 2 ✓; (b) 6 > 3 ✓; (c) 2 is A's minimum ✓.

<table class="pm"><tr><th></th><th>B: High</th><th>B: Low</th></tr><tr><th>A: High</th><td><span class="p1">6</span>, <span class="p2">6</span></td><td><span class="p1">2</span>, <span class="p2">8</span></td></tr><tr><th>A: Low</th><td><span class="p1">8</span>, <span class="p2">2</span></td><td class="hl"><span class="p1">3</span>, <span class="p2">3</span></td></tr></table>

You will meet this table again in Stage 2.1 — it is the prisoner's dilemma, and also a two-cell version of Bertrand competition from Stage 11.1. No need to solve it now; just notice that **four verbal preferences, eight numbers, nothing dropped.** That is the entire content of “check the ordering.”

**Example 3: founder and investor, share or withhold.** In the data room, the founder can “share” (including the slide in retention) or “withhold” it; the investor can “share” (state real concerns and the real valuation range) or “withhold” (keep cards close and anchor low). This game is **asymmetric** — the two care about different things, so you cannot lazily copy symmetric numbers.

The founder's preferences: (a) both candid and a fast close beats both hiding cards while diligence drags on and dies; (b) when the investor is candid, hiding the problem lifts the valuation in the short run — the temptation is real; (c) the worst case is being candid while the other side uses your weakness to push the price down. The investor's preferences: (d) mutual candor is best — good deal, good relationship; (e) **taking advantage of a candid founder gets around the founder community**, so when the founder is candid, the investor is better off candid too (this is reputation from Stage 3.3 at work: the investor is a repeat player); (f) when the founder hides cards, don't show yours.

Players: founder (rows), investor (columns). Strategies: {Share, Withhold}. Payoffs: both share (4, 4); founder shares, investor withholds (1, 3); founder withholds, investor shares (5, 1); both withhold (2, 2). Check the founder: (a) 4 > 2 ✓; (b) when the investor shares, withhold 5 > share 4 ✓; (c) 1 is the minimum ✓. Check the investor: (d) 4 is the maximum ✓; (e) when the founder shares, investor share 4 > withhold 3 ✓; (f) when the founder withholds, investor withhold 2 > share 1 ✓.

This table is more interesting than the first two: the founder prefers withholding no matter what (5 > 4, 2 > 1), so the investor withholds as well, and the two land on (2, 2) while (4, 4) sits in plain view. **The trouble is the founder's temptation.** Now apply part ②: if the founder will need to raise again in this small ecosystem, and being caught costs reputation worth −3, the (5, 1) cell becomes (2, 1), and when the investor is candid the founder now prefers candor (4 > 2) — (4, 4) becomes an outcome that holds. **Change one number and the fate of the whole table changes.** That is why payoffs must be the “total valuation,” and it is why mechanism design in Stage 5.1 can change endings by changing numbers.

### ④ Beyond 2×2: 3×3, three players as two stacked tables, and continuous strategies

2×2 is the training wheel, not the boundary. Three extensions, one glance each.

**More strategies: 3×3.** Give the coffee shops three price points instead of two: high (5), medium (4.25), low (3.50). A symmetric 3×3 (still thousands of dollars per month):

<table class="pm"><tr><th></th><th>B: High</th><th>B: Medium</th><th>B: Low</th></tr><tr><th>A: High</th><td><span class="p1">6</span>, <span class="p2">6</span></td><td><span class="p1">2</span>, <span class="p2">7</span></td><td><span class="p1">0</span>, <span class="p2">6</span></td></tr><tr><th>A: Medium</th><td><span class="p1">7</span>, <span class="p2">2</span></td><td><span class="p1">4</span>, <span class="p2">4</span></td><td><span class="p1">1</span>, <span class="p2">5</span></td></tr><tr><th>A: Low</th><td><span class="p1">6</span>, <span class="p2">0</span></td><td><span class="p1">5</span>, <span class="p2">1</span></td><td class="hl"><span class="p1">2</span>, <span class="p2">2</span></td></tr></table>

Compare A's “High” row (6, 2, 0) with the “Medium” row (7, 4, 1): Medium beats High in every column — “High” is an option A should never pick. Stage 1.2 teaches you to cross it out, and what remains after crossing out is exactly the 2×2 of Example 2. **The table grew; the grammar didn't:** row first, column second, two numbers per cell.

**More players: three people = two tables stacked.** Three companies each decide whether to join an open data standard. If k companies join, each joiner gets 2k − 3 (network benefit minus integration cost); a non-joiner gets a safe 1. Payoffs for three players are written as triples (A, B, C), and C's choice decides which table you are looking at:

<figure><svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Three players: the third player's choice = which table you are on</text><text x="170" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="var(--green)">C: Join</text><text x="470" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="var(--red)">C: Stay out</text><text x="180" y="78" text-anchor="middle" font-size="10.5" fill="var(--blue)">B: Join</text><text x="270" y="78" text-anchor="middle" font-size="10.5" fill="var(--blue)">B: Stay out</text><text x="480" y="78" text-anchor="middle" font-size="10.5" fill="var(--blue)">B: Join</text><text x="570" y="78" text-anchor="middle" font-size="10.5" fill="var(--blue)">B: Stay out</text><text x="128" y="118" text-anchor="end" font-size="10.5" fill="var(--orange-ink)">A: Join</text><text x="128" y="173" text-anchor="end" font-size="10.5" fill="var(--orange-ink)">A: Stay out</text><text x="428" y="118" text-anchor="end" font-size="10.5" fill="var(--orange-ink)">A: Join</text><text x="428" y="173" text-anchor="end" font-size="10.5" fill="var(--orange-ink)">A: Stay out</text><rect x="135" y="88" width="90" height="55" fill="var(--orange-soft)" stroke="var(--green)" stroke-width="1.5"/><rect x="225" y="88" width="90" height="55" fill="var(--surface-2)" stroke="var(--green)" stroke-width="1.5"/><rect x="135" y="143" width="90" height="55" fill="var(--surface-2)" stroke="var(--green)" stroke-width="1.5"/><rect x="225" y="143" width="90" height="55" fill="var(--surface-2)" stroke="var(--green)" stroke-width="1.5"/><text x="180" y="120" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">3, 3, 3</text><text x="270" y="120" text-anchor="middle" font-size="12.5" fill="var(--ink)">1, 1, 1</text><text x="180" y="175" text-anchor="middle" font-size="12.5" fill="var(--ink)">1, 1, 1</text><text x="270" y="175" text-anchor="middle" font-size="12.5" fill="var(--ink)">1, 1, −1</text><rect x="435" y="88" width="90" height="55" fill="var(--surface-2)" stroke="var(--red)" stroke-width="1.5"/><rect x="525" y="88" width="90" height="55" fill="var(--surface-2)" stroke="var(--red)" stroke-width="1.5"/><rect x="435" y="143" width="90" height="55" fill="var(--surface-2)" stroke="var(--red)" stroke-width="1.5"/><rect x="525" y="143" width="90" height="55" fill="var(--orange-soft)" stroke="var(--red)" stroke-width="1.5"/><text x="480" y="120" text-anchor="middle" font-size="12.5" fill="var(--ink)">1, 1, 1</text><text x="570" y="120" text-anchor="middle" font-size="12.5" fill="var(--ink)">−1, 1, 1</text><text x="480" y="175" text-anchor="middle" font-size="12.5" fill="var(--ink)">1, −1, 1</text><text x="570" y="175" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">1, 1, 1</text><text x="320" y="222" text-anchor="middle" font-size="10.5" fill="var(--muted)">Three numbers per cell: (A, B, C). A joiner gets 2k − 3 (k = joiners); a non-joiner gets 1.</text><text x="320" y="240" text-anchor="middle" font-size="10.5" fill="var(--muted)">Highlighted: the two equilibria — all join (3, 3, 3) and all stay out (1, 1, 1).</text></svg><figcaption>The normal form for three players: draw one A×B table for each of C's choices and stack them. When C “turns the page,” every payoff for A and B changes. Four players would be four tables stacked two deep — at which point you start wanting a more compact notation, which is the n-player public-goods function of Stage 12.1.</figcaption></figure>

This three-player game has two outcomes that hold: everyone joins (3 each; anyone who leaves alone drops to 1) and nobody joins (1 each; anyone who joins alone drops to −1). It is the three-player version of the coordination games of Stage 2.2, and the skeleton of the platform cold-start problem in Stage 7.5: **everyone wants to join the standard everyone else joins; the only question is how to make everyone believe the others will.**

**Continuous strategies: price as a real number.** Real coffee shops are not limited to 3.50 or 5; they can pick any number between 0 and 100. The strategy set is now a line segment, no table can hold it (infinitely many rows and columns), and the payoff function has to be written as a formula. Suppose A's demand is q_A = 10 − p_A + 0.5 p_B (the higher the rival's price, the more customers you get) and cost is zero, so profit is

$$ π_A(p_A, p_B) = p_A · (10 − p_A + 0.5 p_B)

Given p_B, maximize over p_A (set the derivative to zero): 10 − 2p_A + 0.5 p_B = 0, so **p_A = 5 + 0.25 p_B**. This formula — “for each price the rival sets, the price I should set” — is a best-response function, and it replaces the table's “find the maximum in each column.” The two shops are symmetric, so solve p = 5 + 0.25p to get p ≈ 6.67. The Cournot and Bertrand models of Stage 11.1 are written entirely in this continuous grammar, and Stage 16.2 teaches you to compute them by hand. **The table and the formula are two spellings of the same thing:** draw a table when strategies are discrete, write a function when they are continuous; the reasoning is identical.

### ⑤ What the table hides: simultaneous vs sequential, information and timing

The normal-form table carries a default assumption written between the lines: **everyone moves at once, and nobody sees anyone else's choice** — or, equivalently, moves happen in sequence but the later mover cannot observe the earlier one. Often that assumption is right (sealed bids, prices announced the same day, launch decisions made in the same quarter). Often it is wrong.

Return to Example 1. If B can wait until A announces a launch date and then decide, this is no longer a simultaneous game. B's strategies become four complete plans (part ①), and A's reasoning changes: “If I launch early, B will see it and launch late (because 2 > 1). If I launch late, B will see it and launch early (5 > 3). So early gets me 5 and late gets me 2 — I should launch early.” **The first mover gets the equilibrium she prefers.** This reasoning cannot be done on the 2×2 table, because the table erased the fact that B can see A. Stage 1.5 draws order and information as a game tree, which is the right tool for sequential situations; Stage 2.3 shows that when everyone wants to move first, credibly committing to move first becomes a game of its own.

The table hides a second thing: **what each player knows.** Writing a table, we assume everyone knows the whole table — players, strategies and payoffs are common knowledge. But in Example 3, does the investor really know whether the founder's “withhold” is worth 5 or 2? Does the founder really know the investor is a repeat player who cares about reputation? In reality, half the payoff matrix is usually a guess. The Bayesian games of Stage 4.1 give this “not knowing who you face” situation a formal notation (Harsanyi's “types,” 1967–68), and Stages 4.2 and 4.3 show how signals and menus turn guesses into knowledge.

So why learn the table first? Because **the table is the foundation under every richer form.** A game tree can be compressed back into a (larger) table; a Bayesian game can be written as “one table per type”; continuous strategies are an “infinitely large table.” And the act of writing the table is itself most of the analysis: force yourself to write “the players are…” and you discover that “the market” is not a player but “the regulator” might be; write the strategy set and you notice you forgot “do nothing” and “wait”; write the payoffs and you must confront the awkward fact that you do not know what the rival wants. Stage 0.4 described the discipline of first principles: assumptions must be written down before they can be examined. The payoff matrix is that discipline in game-theoretic form, and half the common mistakes catalogued in Stage 16.5 are ones the table would have caught.

### ⑥ Founder application: a rival launches a free tier — write the table before you react

Monday morning, you discover your main competitor has launched a free tier. The group chat explodes: “we have to go free too,” “we can't follow, that's suicide,” “they'll never last three months.” Before deciding anything, spend twenty minutes writing a table.

**Players:** you and the rival. Not “the market,” not “users” — they make no strategic decision; they are part of the payoff function.

**Strategies:** you: {Match free, Hold paid}. Rival: {Keep free, Withdraw free}. (The real option set is bigger — a cheaper tier, a pricier enterprise tier — but start with the two coarsest options and refine once the coarse table is clear.)

**Payoffs:** rough monthly profit, in tens of thousands. You hold and the rival keeps: you lose some low-end users but keep the high-end accounts, 6; the rival is bleeding cash subsidizing free users, 3. You hold and the rival withdraws: you 8, rival 5. You match and the rival keeps: both bleed, you 2, rival 1. You match and the rival withdraws: you 5, rival 4.

<table class="pm"><tr><th></th><th>Rival: Keep free</th><th>Rival: Withdraw</th></tr><tr><th>You: Hold paid</th><td><span class="p1">6</span>, <span class="p2">3</span></td><td><span class="p1">8</span>, <span class="p2">5</span></td></tr><tr><th>You: Match free</th><td><span class="p1">2</span>, <span class="p2">1</span></td><td><span class="p1">5</span>, <span class="p2">4</span></td></tr></table>

**Check the ordering**, and things get interesting. Your side: whatever the rival does, holding is better (6 > 2, 8 > 5). The rival's side: if you hold, withdrawing (5) beats keeping (3) — **according to this table, the rival's free tier is a mistake and he should pull it soon.** Yet he just launched it, and looks determined. Where is the contradiction? In the rival's payoffs you filled in. You assumed the rival cares about profit the way you do. If he just closed a big round and his board watches user counts rather than margin, the number in his “keep free” column might be 7, not 3. **Writing the table forced you to notice that you do not know the rival's payoff function** — the most important intelligence question of the quarter, and nobody in the group chat mentioned it.

Now the second hidden assumption: the table is simultaneous, but the rival has already moved and you are the second mover — and you can even watch whether he withdraws. That is the sequential structure of Stage 1.5, and the free tier may be exactly the entry deterrence or first-mover commitment of Stage 11.2. A third assumption: the 6 in your “hold” cell is this month's number; if the free tier converts low-end users into locked-in users within a year and then raises prices, that 6 shrinks. The table has no time axis — repeated games (Stage 3.1) and the freemium pricing of Stage 17.5 do.

Twenty minutes later you have not solved for an equilibrium, but you have three questions worth more than one: What is the rival actually optimizing? Is this game simultaneous or sequential? Do today's payoffs represent next year's? Stage 11.5 connects this “write the table before you talk strategy” habit to Porter's five forces and the value net, and Stage 16.1 expands it into a formal five-step modeling method. By Stage 19.1 you will see that the “rival” is sometimes a pricing algorithm — its payoff function is a reward function written in code, easier to guess than a human's and easier to exploit.

This lesson offers a thinking framework and historical cases; it is not investment or business advice.
`,

  demo: "matrix-builder",

  analogy: `
Imagine you are an architect visiting an old house for the first time. The owner talks non-stop about its history: who lived in which room, which wall was added later, which door never quite closes. It is fascinating, but you would never start a renovation on the strength of those stories. You take out paper and pencil and **draw the floor plan**: how many rooms, which walls bear load, where the doors are, which way the windows face.

Drawing it surprises the owner. “Oh — that wall between the two rooms isn't load-bearing.” “There's no window on the north side at all.” “There's a storage closet here we've never used.” Things the stories never mentioned jump off the page; things the stories dwelt on turn out not to exist.

A payoff matrix is the floor plan of a situation. Players are rooms, strategies are doors, payoffs are the light in each room. Turn the stories — the rival's price cut, the investor's low-ball, the co-founder's coasting — into a table, and the same surprises appear: “I've been assuming the rival wants profit.” “I left out the option of doing nothing.” “What I actually care about isn't market share at all.” **An architect does not debate knocking down walls without a floor plan; a strategy designer does not debate retaliation without a payoff matrix.** The floor plan will not tell you how to renovate — that is what the next lessons are for — but without it, every proposed renovation is hand-waving in the air.
`,

  misconceptions: [
    "**“Just write the outcome in the cell — ‘both cut prices, customers split.’”** — A cell holds each player's **valuation** of that outcome: two numbers, one per player. The same outcome may be worth 8 to one player and 2 to the other. Writing a description into the cell is writing nothing: you cannot compare it, and you cannot find a best response. Before filling a cell, ask: “what is this outcome worth to A? And to B?”",
    "**“Payoff means money; I'll put the profit in and be done.”** — Payoff is the sum of everything the player cares about: money, time, reputation, guilt, the option value of the future. An investor who exploits a candid founder gains 2 on paper but may lose 3 in reputation; a founder who hides a problem must subtract the risk of being caught from the higher valuation. Leave one term out and the whole table's equilibrium may be wrong. Stage 9.1 formally builds fairness and guilt into payoffs.",
    "**“Only the order of the numbers matters; the sizes are irrelevant.”** — Half right. Dominant strategies and pure-strategy Nash equilibria do use only the ranking (ordinal). But as soon as someone randomizes, or the rival's behavior is probabilistic, you must compute expectations, and then the **gaps** matter (cardinal). Change a 5 to a 50: the ranking is unchanged, but the mixed-strategy probabilities move. Von Neumann and Morgenstern's 1944 expected-utility theorem exists precisely for this.",
    "**“Action and strategy are the same thing.”** — In simultaneous games they coincide, so a 2×2 table can use the words loosely. But once someone can observe another's move before choosing, a strategy is a complete plan — “what I do in every situation I might face” — and a second mover in a 2×2 situation has 4 strategies, not 2. Miss this and the game trees of Stage 1.5 will be unreadable.",
    "**“The situation is symmetric, so I'll copy the same payoffs for both players.”** — Situations that look symmetric usually are not: one side is a repeat player and the other plays once; one just raised money and the other is burning its last round; one cares about profit and the other about user counts. The investor and founder of Example 3 are exactly this. Copying symmetric numbers erases the most important piece of information — “they want something different from what I want.”",
  ],

  quiz: [
    {
      q: "In a 2×2 payoff matrix, the top-right cell reads “5, 2.” By convention, what does that mean?",
      options: [
        "Row player picks row 2 and column player picks column 1; row player gets 5, column player gets 2",
        "Row player picks row 1 and column player picks column 2; row player gets 2, column player gets 5",
        "Row player picks row 1 and column player picks column 2; row player gets 5, column player gets 2",
        "The players earn 7 in total and split it 5:2",
      ],
      answer: 2,
      explain: "The convention is **row first, column second**: the top-right cell is row 1 (the row player's first strategy) × column 2 (the column player's second strategy); the first number in the cell is the row player's payoff and the second is the column player's. So the row player gets 5 and the column player 2. The numbers are not a total to be divided.",
    },
    {
      q: "Which of the following analyses **requires** cardinal payoffs (where the gaps between numbers are meaningful) rather than a mere ordinal ranking?",
      options: [
        "Computing the probabilities each player uses in a mixed-strategy equilibrium",
        "Checking whether one strategy strictly dominates another",
        "Finding all pure-strategy Nash equilibria",
        "Counting how many strategies each player has",
      ],
      answer: 0,
      explain: "Dominance and pure-strategy equilibrium only compare “which is bigger,” so ordinal payoffs suffice. **Mixed strategies require expected payoffs**, and expectations depend on the gaps — change a 5 to a 50 and the ranking is unchanged but the probabilities move. That is exactly where the von Neumann–Morgenstern expected-utility theorem earns its keep (Stage 1.4).",
    },
    {
      q: "Two startups choose a launch date. The story says: “when the rival launches late you'd rather launch early; when the rival launches early you'd rather launch late; both late beats both early.” Which set of row-player payoffs (in the order: both early, me early/him late, me late/him early, both late) is consistent with the story?",
      options: [
        "3, 5, 2, 1",
        "1, 2, 5, 3",
        "5, 3, 1, 2",
        "1, 5, 2, 3",
      ],
      answer: 3,
      explain: "Check clause by clause: when the rival is late, early (me early/him late) > late (both late) requires the 2nd number > the 4th; when the rival is early, late (me late/him early) > early (both early) requires the 3rd > the 1st; both late > both early requires the 4th > the 1st. Only **1, 5, 2, 3** satisfies all three (5 > 3, 2 > 1, 3 > 1). That is what “check the ordering” means.",
    },
    {
      q: "How is a game with three players, each with two strategies, written in normal form?",
      options: [
        "As a single 3×3 table",
        "As two 2×2 tables stacked, the third player's choice selecting which table applies, with three numbers per cell",
        "As a single 2×2 table with the third player's payoffs written outside it",
        "It cannot be done — normal form is for two players only; three players need a game tree",
      ],
      answer: 1,
      explain: "Each strategy of the third player gets its own “A × B” table, and each cell holds a triple (A, B, C). **When the third player turns the page, every payoff of the first two changes.** A 3×3 table means two players with three strategies each, not three players; the normal form works for any n, the tables just stack deeper.",
    },
    {
      q: "You wrote the payoff matrix for “rival launches a free tier” and found that, according to the table, the rival should withdraw the free tier soon — yet he looks completely determined. What does this contradiction most likely reveal?",
      options: [
        "The rival is irrational and can be ignored",
        "The rival's payoffs you wrote were guesses — he may be optimizing something (user count) other than what you assumed (profit)",
        "Normal-form games do not apply to business competition",
        "You should match the free tier immediately",
      ],
      answer: 1,
      explain: "One of the main values of writing the table is exposing hidden assumptions. You assumed the rival cares about profit as you do; he may have just raised a round with a board that watches user counts — which makes his “keep free” column much larger. **Doubt your own payoff estimates before doubting the rival's rationality.** Stage 4.1 gives this “not knowing who you face” situation a formal notation.",
    },
  ],

  further: [
    { label: "John von Neumann & Oskar Morgenstern, Theory of Games and Economic Behavior (1944) — the original definitions of games, strategies and expected utility (Princeton University Press)", url: "https://press.princeton.edu/books/paperback/9780691130613/theory-of-games-and-economic-behavior" },
    { label: "John Nash (1950), “Equilibrium Points in n-Person Games,” PNAS — the two-page paper defining n-player normal-form games and their equilibria", url: "https://www.pnas.org/doi/10.1073/pnas.36.1.48" },
    { label: "Stanford Encyclopedia of Philosophy: Game Theory (normal vs extensive form, the meaning of utility — the definitive survey)", url: "https://plato.stanford.edu/entries/game-theory/" },
    { label: "Stanford Encyclopedia of Philosophy: Normative Theories of Rational Choice: Expected Utility (the von Neumann–Morgenstern axioms and representation theorem)", url: "https://plato.stanford.edu/entries/rationality-normative-utility/" },
    { label: "Martin Osborne, An Introduction to Game Theory — the definition of a strategic game at the start of Chapter 2 (author's homepage)", url: "https://www.economics.utoronto.ca/osborne/igt/" },
  ],
};
