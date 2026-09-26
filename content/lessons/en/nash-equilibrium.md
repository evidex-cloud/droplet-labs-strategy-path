---
id: nash-equilibrium
prereqs: dominance
demo: best-response-finder
---

# Nash Equilibrium: The State No One Wants to Deviate From

## @hook
Dominant strategies ([[dominance|Stage 1.2]]) are wonderful when they exist, but in most games nobody has one: your best move depends on theirs, and theirs depends on yours. In 1950 a 21-year-old John Nash answered this in two pages: **look for a profile of strategies in which every player is best-responding to everyone else, so that nobody wants to change alone.** That is a Nash equilibrium — the second sentence of this course's spine, “an equilibrium is a self-consistent expectation.” This lesson teaches you to find equilibria by circling best responses in a matrix and by locating the crossing of two best-response curves; explains why one always exists, why there may be several, and why people would (or wouldn't) play one; and applies it to standards wars, “everyone is waiting for someone else to move,” and AI pricing algorithms.

## @intuition
Start with a situation where dominance is no help at all.

Two smart-home companies must pick a communication standard. Company A's technology fits “Standard A” better; Company B's fits “Standard B.” **If they pick the same standard, both can connect to more devices and the market takes off; if they pick different ones, neither sells much.** Roughly: both choose A, A gets 3 and B gets 1; both choose B, A gets 1 and B gets 3; they split, both get 0.

The [[dominance|Stage 1.2]] method fails here. Company A has no dominant strategy: if B picks A, A should pick A (\(3 > 0\)); if B picks B, A should pick B (\(1 > 0\)). **My best choice depends on yours, and yours depends on mine.** Iterated elimination deletes nothing. Is the situation simply unsolvable?

Nash's answer was to change the question. Don't ask “what is my unconditionally best choice?” Ask: **“is there a set of choices which, taken together, nobody regrets when they look back?”** Take “both choose A.” Company A looks back: B chose A; I chose A and got 3; switching to B would give 0 — no change. Company B looks back: A chose A; I chose A and got 1; switching to B would give 0 — no change either. Nobody wants to deviate unilaterally. That profile *holds*; it is a **Nash equilibrium**. Now take “A chooses A, B chooses B.” Company B looks back: A chose A, and if I switch to A my payoff rises from 0 to 1 — I want to move. That profile does not hold.

That is the entire definition: **each player's strategy is a best response to everyone else's.** It does not require anyone to have a dominant strategy; it only requires the choices to lock together and confirm each other. It is *not* “the outcome best for everyone” (the prisoner's dilemma in [[prisoners-dilemma|Stage 2.1]] shows equilibria can be dreadful), and it is *not* “what everyone will surely do” (part ④ of this lesson takes that question head-on). It is a test of **self-consistency**: if everyone expects this outcome, everyone acts accordingly, and the expectation comes true. An outcome that is not an equilibrium always contains someone who, on reflection, wants to bolt — the expectation dismantles itself.

Why was this idea worth a Nobel Prize (1994, shared by Nash, Harsanyi and Selten)? Because before it, von Neumann and Morgenstern's 1944 *Theory of Games and Economic Behavior* had fully solved only two-person zero-sum games — what I win, you lose. But most real situations are not zero-sum: cooperation and conflict are mixed, as in standards wars, price wars, negotiations, fundraising and platform cold starts. Nash's two-page 1950 note in the *Proceedings of the National Academy of Sciences*, “Equilibrium points in n-person games,” and his 1951 *Annals of Mathematics* paper “Non-Cooperative Games,” gave a solution concept that applies to **any** finite game and proved it **always exists** (once randomization is allowed). For more than seventy years since, nearly every model in economics, political science, biology and computer science that predicts the outcome of an interaction has rested on it.

For a founder, Nash equilibrium is a pair of glasses for seeing through situations. “Why is everyone waiting for someone else to move first?” — because “everyone waits” is an equilibrium. “Why do all the term sheets in this industry look alike?” — because a convention is an equilibrium. “Why does my rival match my price cuts but not my price rises?” — because you are both stuck in an equilibrium. Only once you can say “this is (or isn't) an equilibrium, and here is why” do you know which things can be changed (the mechanism design that begins in [[what-is-mechanism-design|Stage 5.1]]) and which are a waste of effort (slogans, promises, moral appeals).

**In this lesson we break it into six pieces:**

- **① Best responses and the definition of Nash equilibrium: finding equilibria by circling dots**
- **② Does an equilibrium always exist? Nash's theorem and the fixed-point intuition**
- **③ There may be more than one: multiplicity and a preview of refinements**
- **④ Why would anyone play an equilibrium? Four justifications and their limits**
- **⑤ Continuous strategies: where best-response functions cross — Cournot duopoly**
- **⑥ For founders: standards wars, “waiting for someone else,” term-sheet conventions and AI pricing**

## @mechanics
### ① Best responses and the definition of Nash equilibrium: finding equilibria by circling dots

Two definitions.

**Best response**: holding everyone else's strategies fixed, the strategy (or strategies) that maximizes my payoff. In symbols: given the others' profile \(s_{-i}\), my best response \(\mathrm{BR}_i(s_{-i})\) is the \(s_i\) that maximizes \(u_i(s_i, s_{-i})\). Note that it is **conditional** — when the others change, my best response may change. A dominant strategy is the special case of a best response that stays the same whatever the others do.

**Nash equilibrium**: a profile of strategies \((s_1^{*}, \dots, s_n^{*})\) in which each player's strategy is a best response to the others'. Equivalently:

$$
\begin{aligned}
&\text{For every player } i \text{ and every alternative strategy } s_i:\\
&\qquad u_i(s_i^{*}, s_{-i}^{*}) \ge u_i(s_i, s_{-i}^{*})\\
&\text{In words: nobody can gain by changing strategy unilaterally}
\end{aligned}
$$

“Unilaterally” is the key word. Equilibrium tests only one player deviating alone, never two deviating together. That is why (Defect, Defect) is an equilibrium of the prisoner's dilemma even though both players would be better off switching to cooperation jointly.

For pure strategies in a matrix there is a mechanical method, **circling best responses**:
- For the row player A: go column by column, and in each column put a dot (blue) in the cell where A's payoff is highest.
- For the column player B: go row by row, and in each row put a dot (red) in the cell where B's payoff is highest.
- **A cell with both dots is a pure-strategy Nash equilibrium.**

Circle the standards war from the intuition section:

<table class="pm"><tr><th></th><th>B: Standard A</th><th>B: Standard B</th></tr><tr><th>A: Standard A</th><td class="hl br br2"><span class="p1">3</span>, <span class="p2">1</span></td><td><span class="p1">0</span>, <span class="p2">0</span></td></tr><tr><th>A: Standard B</th><td><span class="p1">0</span>, <span class="p2">0</span></td><td class="hl br br2"><span class="p1">1</span>, <span class="p2">3</span></td></tr></table>

First column (B picks A): A's payoffs are 3 versus 0, dot in the top cell. Second column (B picks B): 0 versus 1, dot in the bottom cell. First row (A picks A): B's payoffs are 1 versus 0, dot on the left. Second row: 0 versus 3, dot on the right. Top-left and bottom-right each carry two dots — **two pure Nash equilibria**, (A, A) and (B, B). The off-diagonal cells carry no dots at all; from either, both players want to leave.

Now a 3×3 built to show that equilibrium does not depend on dominance. Two retail chains choose an expansion tempo — aggressive, moderate or cautious — with A's payoff listed first:

<table class="pm"><tr><th></th><th>B: Aggressive</th><th>B: Moderate</th><th>B: Cautious</th></tr><tr><th>A: Aggressive</th><td class="br"><span class="p1">4</span>, <span class="p2">1</span></td><td><span class="p1">2</span>, <span class="p2">2</span></td><td class="br2"><span class="p1">1</span>, <span class="p2">4</span></td></tr><tr><th>A: Moderate</th><td><span class="p1">2</span>, <span class="p2">2</span></td><td class="hl br br2"><span class="p1">3</span>, <span class="p2">3</span></td><td><span class="p1">2</span>, <span class="p2">2</span></td></tr><tr><th>A: Cautious</th><td class="br2"><span class="p1">1</span>, <span class="p2">4</span></td><td><span class="p1">2</span>, <span class="p2">2</span></td><td class="br"><span class="p1">4</span>, <span class="p2">1</span></td></tr></table>

A's best responses, column by column: when B is aggressive, A's three payoffs are 4 / 2 / 1, dot on “aggressive”; when B is moderate, 2 / 3 / 2, dot on “moderate”; when B is cautious, 1 / 2 / 4, dot on “cautious.” B's, row by row: when A is aggressive, B's payoffs are 1 / 2 / 4, dot on “cautious”; when A is moderate, 2 / 3 / 2, dot on “moderate”; when A is cautious, 4 / 2 / 1, dot on “aggressive.” Only the center cell has both dots: **(Moderate, Moderate) = (3, 3) is the unique pure Nash equilibrium.**

Notice that this game contains **no dominated strategy whatsoever**: A's “aggressive” is best against an aggressive B, “cautious” is best against a cautious B, “moderate” is best against a moderate B — each strategy has its use. The iterated elimination of [[dominance|Stage 1.2]] cannot take a single step here, yet the Nash equilibrium is unique. That is the relationship between the two ideas:

- **A dominant-strategy equilibrium is always a Nash equilibrium** (if a strategy is best whatever the other does, it is also best against whatever the other does in equilibrium). (Defect, Defect) in the prisoner's dilemma is both.
- Conversely, **most Nash equilibria are not found by dominance.** A Nash equilibrium always survives the iterated deletion of strictly dominated strategies; if deletion leaves a single profile, that profile is the unique Nash equilibrium; but usually deletion leaves a large region, and the equilibrium must be found by mutual consistency.

Circling scales to a matrix of any size — the demo in this lesson does it automatically — and [[solving-by-hand|Stage 16.2]] turns the by-hand procedure into a checklist.

### ② Does an equilibrium always exist? Nash's theorem and the fixed-point intuition

Circling has an awkward possible outcome: no cell with both dots. Rock–paper–scissors is like that: whatever you play, I have something that beats it, so in every cell someone wants to change. **A pure-strategy Nash equilibrium can fail to exist.**

Nash's 1950 theorem plugs exactly this hole: **every finite game (finitely many players, each with finitely many strategies) has at least one Nash equilibrium — provided mixed strategies are allowed.** A mixed strategy randomizes over actions with fixed probabilities ([[mixed-strategies|Stage 1.4]] covers it in depth). The equilibrium of rock–paper–scissors is each player throwing each hand with probability \(1/3\): against a randomizing opponent, every throw earns an expected 0, so there is no reason to deviate — and the same holds in reverse. So “non-existence” only ever means non-existence in pure strategies; once randomization counts, an equilibrium is always there.

The heart of the proof is a **fixed-point theorem**. Here is the intuition. Imagine a lookup table: the input is “everyone's current strategy profile,” and the output is “everyone's best response to it.” A Nash equilibrium is a row of the table where **input equals output** — the profile is exactly the best response to itself; the map sends it back to where it started. Mathematically, a point a map sends back to itself is a fixed point. Brouwer's fixed-point theorem (1911) says that a continuous map from a compact convex set to itself always has at least one fixed point — however you stir a cup of coffee, some particle ends up where it began; lay a map of a town on the ground inside that town, and one point of the map lies exactly over the spot it represents. Nash's 1950 note used Kakutani's 1941 generalization (which allows the “best response” to be a set rather than a single point); his 1951 paper gave a proof that needs only Brouwer. Mixed strategies are essential to the argument: they make the strategy space convex and the best-response map continuous. Pure strategies are isolated points, the map “jumps,” and the fixed-point theorems do not apply.

Why should an engineer care about existence? Because whatever rules you design — an auction, a matching procedure, an equity structure, a token economy — you must answer “what will happen under these rules?” The existence theorem guarantees that **the rules have at least one self-consistent predicted outcome**, which you can compute and evaluate. Without existence, “equilibrium analysis” would be calculating something that might not be there. Every argument from [[what-is-mechanism-design|Stage 5.1]] onward of the form “the mechanism achieves the goal in equilibrium” leans silently on Nash's theorem.

Be honest about the boundaries, though. First, the theorem promises existence, not **tractability**: in 2006 Daskalakis, Goldberg and Papadimitriou proved that finding a Nash equilibrium is PPAD-complete (Chen and Deng then extended the result to two-player games) — in plain terms, no efficient algorithm is known. “If your laptop can't compute the equilibrium, how does the market?” is a genuine challenge to equilibrium prediction ([[open-problems|Stage ∞.1]]). Second, the theorem covers **finite** games; when strategies are continuous variables, extra conditions are needed (continuous payoffs, compact convex strategy sets). The Cournot model in part ⑤ satisfies them; games with discontinuities, such as auctions, need separate treatment ([[four-auctions|Stage 6.1]]).

### ③ There may be more than one: multiplicity and a preview of refinements

The standards war in part ① has two pure equilibria, (A, A) and (B, B). Add the mixed equilibrium — Company A picks A with probability \(3/4\) and Company B picks A with probability \(1/4\), each probability chosen to make the other player indifferent ([[mixed-strategies|Stage 1.4]] does the arithmetic) — and there are three. **The definition of Nash equilibrium says nothing about which one will be played.** It only says: these three hold; everything else does not.

This is not a minor footnote. Coordination games ([[coordination-focal|Stage 2.2]]), the stag hunt ([[stag-hunt-trust|Stage 2.4]]), bargaining ([[bargaining|Stage 2.5]]), repeated games (whose folk theorem in [[folk-theorem|Stage 3.1]] says there are so many equilibria that “almost anything” can be one) — multiplicity is the rule, not the exception. So from the 1960s on, a large share of game theory has been subtraction: **refinements**, extra reasonableness requirements added to Nash's definition to discard equilibria that are “technically equilibria but nobody would actually play.” This course covers them one by one later; for now, just the names:

- **Subgame perfect equilibrium** (Selten 1965, [[sequential-games|Stage 1.5]]): in games with sequence, discard equilibria propped up by **empty threats**. An incumbent says “enter and I'll start a price war” — if a price war would hurt the incumbent too, the threat is not credible, and the “stay out” equilibrium it supports should be discarded.
- **Trembling-hand perfect equilibrium** (Selten 1975): require that a strategy remain a best response even when the other player's hand “trembles” and makes a mistake with tiny probability. It discards weak equilibria that survive only if the opponent never errs.
- **Risk dominance** (Harsanyi and Selten 1988, [[stag-hunt-trust|Stage 2.4]]): among several equilibria, pick the one least sensitive to uncertainty about the other side. In the stag hunt, (Stag, Stag) = (4, 4) pays most, but if you believe the other player hunts hare with probability above 25%, you should hunt hare yourself; (Hare, Hare) = (3, 3) is “safer” — the risk-dominant equilibrium.
- **Focal points** (Schelling 1960, [[coordination-focal|Stage 2.2]]): things outside the theory — culture, salience, precedent — that make one equilibrium “stand out.” “Meet me in New York tomorrow, no time or place specified”: most people say “noon, Grand Central.”

Keep one thing clear: refinements **shrink** the set of predictions, but no refinement yields a unique answer in every game. Multiplicity is game theory's most honest weakness — and the room it leaves for mechanism design. As [[what-is-mechanism-design|Stage 5.1]] will show, part of a designer's job is to alter the rules until the desired equilibrium is the only one, or the most conspicuous one.

### ④ Why would anyone play an equilibrium? Four justifications and their limits

The definition says an equilibrium *holds*; it does not say people will *get there*. Why believe they will? There are four justifications, each with a limit.

**Justification one: a self-enforcing agreement.** If we have agreed in advance to play a particular equilibrium, nobody has an incentive to break the agreement — that is the definition itself. So Nash equilibrium is the shape any agreement must have if it is to survive without an external enforcer: two firms can agree to use Standard A without a contract, because whoever switches alone loses. The limit: this explains why an agreed equilibrium *stays* in place, not how players *find* one without talking; and if the agreement is not an equilibrium (“let's both cooperate” in the prisoner's dilemma), agreeing changes nothing — cheap talk, [[cheap-talk|Stage 4.4]].

**Justification two: learning and convention.** When the same game is played over and over, people experiment, imitate and adjust, and behavior tends to **converge** to an equilibrium — with nobody having to be clever enough to compute it. Evolutionary game theory in [[evolutionary-games|Stage 3.5]] proves that any stable rest point of the replicator dynamics is a Nash equilibrium. “Drive on the right,” “first come, first served,” “tip 15%” are equilibria that grew this way. The limit: convergence is not guaranteed (some dynamics cycle forever), and *which* equilibrium the process reaches depends on the starting point and the history — path dependence.

**Justification three: introspection under common knowledge of rationality.** If I am rational, and I know you are rational, and I know you know I am rational, and so on, then I can work out how you think, you can work out how I think, and our reasoning should eventually interlock. The limit: this road is much harder than it looks. Aumann and Brandenburger's 1995 paper pins down exactly what is needed to derive a Nash equilibrium — in a two-player game, each must know the other's payoffs, rationality and conjecture about oneself; with three or more players, the conjectures must be **common knowledge** and priors must agree. These conditions rarely hold in the wild. And common knowledge of rationality by itself delivers only *rationalizability* (survival of iterated elimination), not equilibrium: in the 3×3 game of part ①, pure introspection says all three strategies are possible and cannot single out “moderate.”

**Justification four: the only prediction consistent with correct expectations.** If you want a prediction in which everyone's expectations are correct — each player foresees the others' behavior accurately and best-responds to it — that prediction **must** be a Nash equilibrium, because any non-equilibrium prediction implies that someone's expectation or calculation is wrong. This is the most common defense of equilibrium in economics: it does not claim people always play this way; it says that **any prediction that is not an equilibrium assumes someone is systematically mistaken** — and you owe an explanation of why they never learn. The limit: it passes the burden to “why would expectations be correct?”, which leads back to justifications two and three.

So face the evidence honestly. In the lab, when a group plays “guess \(2/3\) of the average” for the first time (choose a number from 0 to 100; the player closest to \(2/3\) of the mean wins), the unique Nash equilibrium is everyone choosing 0. In Nagel's 1995 experiments the first-round mean was roughly 35 — far from 0 — though it moved steadily toward 0 over repeated rounds. This gave rise to the **level-k** and cognitive-hierarchy models of [[level-k|Stage 9.3]] (Stahl and Wilson 1994, Nagel 1995, Camerer, Ho and Chong 2004): people reason a limited number of steps and treat “how many steps do the others take?” as a parameter. McKelvey and Palfrey's 1995 quantal response equilibrium keeps the spirit of self-consistent expectations but lets people err probabilistically. [[does-anyone-play-nash|Stage 13.1]] confronts “does anyone play Nash?” directly; the rough verdict is that **in simple, repeated, high-stakes environments where people can learn, Nash predicts well; in one-shot, novel environments demanding deep reasoning, it is often a poor predictor of first-round behavior, yet it remains the direction in which behavior converges.** For a strategy designer that means equilibrium analysis answers “what does the stable state look like?”, while behavioral economics answers “where do people start, and how fast do they move?” The two lenses correct each other; neither replaces the other.

### ⑤ Continuous strategies: where best-response functions cross — Cournot duopoly

In a matrix you circle dots. When strategies are continuous variables — quantities, prices, advertising budgets, bids — you **draw curves**: each player's best response is a **function**, and equilibrium is the **crossing point** of the curves. Cournot's 1838 duopoly is the prototype of this kind of analysis (more than a century before Nash — the Nash equilibrium had been “discovered” once already in Cournot's book, just never generalized).

Two bottled-water firms sell an identical product in one market. Demand is \(P = 100 - Q\), where \(Q = q_1 + q_2\) is total output; each bottle costs 10 to produce. Firm 1's profit is:

$$
\pi_1 = (100 - q_1 - q_2 - 10) \times q_1 = (90 - q_2)\,q_1 - q_1^{2}
$$

Given \(q_2\), maximize \(\pi_1\): set the derivative with respect to \(q_1\) to zero, \(90 - q_2 - 2q_1 = 0\), which gives firm 1's **best-response function**:

$$
\begin{aligned}
&q_1 = \mathrm{BR}_1(q_2) = (90 - q_2)/2\\
&\text{and likewise } q_2 = \mathrm{BR}_2(q_1) = (90 - q_1)/2
\end{aligned}
$$

Read the function aloud: if the rival produces nothing, I am a monopolist and produce 45; for each extra bottle the rival makes, my best output falls by half a bottle; if the rival makes 90, I produce nothing. The Nash equilibrium is the point where both best responses hold at once — solve the two equations together: \(q_1 = (90 - (90 - q_1)/2)/2\), giving **\(q_1^{*} = q_2^{*} = 30\)**. Total output 60, price \(100 - 60 = 40\), profit per firm \((40 - 10) \times 30 = \mathbf{900}\).

<figure><svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Cournot duopoly: equilibrium = where the two best-response lines cross (P = 100 − Q, cost 10)</text><line x1="90" y1="300" x2="590" y2="300" stroke="var(--line)" stroke-width="1.5"/><line x1="90" y1="300" x2="90" y2="40" stroke="var(--line)" stroke-width="1.5"/><line x1="256.7" y1="300" x2="256.7" y2="213.3" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><line x1="90" y1="213.3" x2="256.7" y2="213.3" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><text x="90" y="316" text-anchor="middle" font-size="10.5" fill="var(--muted)">0</text><text x="256.7" y="316" text-anchor="middle" font-size="10.5" fill="var(--muted)">30</text><text x="340" y="316" text-anchor="middle" font-size="10.5" fill="var(--muted)">45</text><text x="590" y="316" text-anchor="middle" font-size="10.5" fill="var(--muted)">90</text><text x="82" y="217" text-anchor="end" font-size="10.5" fill="var(--muted)">30</text><text x="82" y="174" text-anchor="end" font-size="10.5" fill="var(--muted)">45</text><text x="82" y="44" text-anchor="end" font-size="10.5" fill="var(--muted)">90</text><text x="590" y="334" text-anchor="end" font-size="11" fill="var(--muted)">Firm 1's output q₁ →</text><text x="52" y="170" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 52 170)">Firm 2's output q₂ →</text><polyline points="90,300 340,300 340,235 277.5,235 277.5,218.8 261.9,218.8 261.9,214.7" fill="none" stroke="var(--green)" stroke-width="1.5" stroke-dasharray="4 3"/><text x="380" y="214" text-anchor="start" font-size="10.5" fill="var(--green)">Alternating best responses from (0, 0):</text><text x="380" y="228" text-anchor="start" font-size="10.5" fill="var(--green)">45 → 22.5 → 33.75 → 28.1 → …</text><line x1="90" y1="40" x2="340" y2="300" stroke="var(--orange)" stroke-width="2.5"/><line x1="90" y1="170" x2="590" y2="300" stroke="var(--blue)" stroke-width="2.5"/><text x="135" y="78" text-anchor="start" font-size="11" font-weight="600" fill="var(--orange-ink)">Firm 1's best response q₁ = (90 − q₂)/2</text><text x="440" y="250" text-anchor="start" font-size="11" font-weight="600" fill="var(--blue)">Firm 2's best response q₂ = (90 − q₁)/2</text><circle cx="256.7" cy="213.3" r="7" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2.5"/><text x="268" y="200" text-anchor="start" font-size="11.5" font-weight="700" fill="var(--ink)">Nash equilibrium (30, 30): price 40, profit 900 each</text></svg><figcaption>Firm 1's output on the horizontal axis, firm 2's on the vertical. The teal line is firm 1's best response to each q₂; the blue line is firm 2's best response to each q₁. Their only crossing, (30, 30), is the Nash equilibrium. The dashed green path is tâtonnement: starting from (0, 0), the firms respond in turn and creep toward the crossing.</figcaption></figure>

This picture deserves a long look, because it is a template that recurs throughout the course:
- **The crossing is “mutual best response.”** At (30, 30), firm 1 sees its rival producing 30 and finds 30 to be its own best output; so does firm 2. At any point off the crossing, at least one firm is off its own line — and wants to move.
- **Tâtonnement.** Start at (0, 0): firm 1 acts as a monopolist and produces 45; firm 2 sees 45 and responds with \((90 - 45)/2 = 22.5\); firm 1 sees 22.5 and responds with 33.75; firm 2 responds with 28.1; firm 1 with 30.9… the error halves at every step and the process converges to 30. This is a concrete picture of justification two, “learning converges” — but note that it is a piece of luck specific to linear demand: with three or more firms, alternating responses can oscillate forever (Theocharis pointed this out in 1960). **That an equilibrium exists** and **that a process reaches it** are two different claims.
- **Compare collusion with competition.** If the two firms merged into one monopolist, total output would be 45, price 55, total profit 2,025 — 1,012.5 each, more than 900. But (22.5, 22.5) is not an equilibrium: when the rival produces 22.5, your best response is \((90 - 22.5)/2 = 33.75\), not 22.5. This is the continuous version of the prisoner's dilemma from [[prisoners-dilemma|Stage 2.1]], and the reason cartels in [[collusion-cartels|Stage 3.4]] always cheat.

Change the variable names and the same template becomes Bertrand pricing in [[oligopoly-models|Stage 11.1]] (strategies are prices), an advertising race, the bidding functions of [[four-auctions|Stage 6.1]], the capacity deterrence of [[entry-deterrence|Stage 11.2]]. Whenever you meet an interaction with continuous strategies, the first question is always: **what is each player's best-response function, and where do they cross?**

### ⑥ For founders: standards wars, “waiting for someone else,” term-sheet conventions and AI pricing

**Standards wars and platform tipping.** The standards war of the intuition section is the skeleton of real history: VHS versus Betamax in the late 1970s and 1980s, Blu-ray versus HD DVD in 2006–2008, the charging-connector fights of recent years. Both equilibria hold, and the market eventually “tips” into one of them ([[platform-competition|Stage 11.4]] explains the dynamics of tipping with two-sided markets and network effects). Three lessons for founders. First, **in a market with multiple equilibria, managing early expectations is itself a strategy** — pre-announcements, public partner lists, developer subsidies are all ways of making “everyone will pick A” the shared expectation, so that it fulfills itself. Second, once a market has tipped into an equilibrium it sustains itself, and a latecomer with better technology has a hard time flipping it, because whoever switches alone gets hurt first. Third, you should judge which equilibrium is better *for you*, not only which is “better” in the abstract.

**“We are all waiting for someone else to move first” is an equilibrium.** A new category (say, some enterprise AI tool) needs someone to spend money educating the market. Education costs 4; once the market is open, each firm earns 3. If the rival educates first, I free-ride and get 3 at no cost; if I educate first, I get \(3 - 4 = -1\). The matrix: neither moves (0, 0); I move, you don't (−1, 3); you move, I don't (3, −1); both move \((3 - 2, 3 - 2) = (1, 1)\). Circle it: when the rival waits, I wait (\(0 > -1\)); when the rival moves, I still wait (\(3 > 1\)). “Wait” is a dominant strategy, and **(Wait, Wait) is the unique equilibrium.** The whole industry is “watching and waiting” not because everyone is timid but because waiting is self-consistent. To break it you must change the payoffs — make the educational spend itself monetizable (content, community, data), or cut the cost from 4 to 2. [[public-goods|Stage 12.1]] generalizes this in the language of public goods and free riding.

**Term-sheet conventions are equilibria.** Why are venture terms — four-year vesting with a one-year cliff, a 1× non-participating liquidation preference — so similar across firms? Partly because they have passed the incentive-design tests of [[startup-equity|Stage 10.5]]. But the more immediate reason is that **a convention is an equilibrium**: given that every other investor and founder expects these terms, whoever unilaterally proposes different ones is read as “there must be something wrong here” (a signal, [[signaling-lemons|Stage 4.2]]), and negotiation costs rise. Understanding this lets you separate, at the table, the terms that are conventional equilibria (deviating costs you “strangeness,” unless you can give the other side a reason to believe in a new equilibrium) from the terms specific to this deal (where there is genuine room to negotiate).

**Do AI pricing algorithms converge to Nash?** This is one of the central questions of [[ai-agents-players|Stage 19.1]]; here is the part of the answer this lesson can give. “Will algorithms find the equilibrium?” splits into two questions. (a) In two-player zero-sum games, yes: the time-averaged play of a broad class of “no-regret” learning algorithms converges to the minimax solution — the theoretical foundation of poker AIs built on CFR-style algorithms. (b) In general games, no: Hart and Mas-Colell proved in 2003 that no “uncoupled” learning rule — one in which each player adjusts using only their own payoffs, without knowing the others' payoff functions — can converge to Nash equilibrium in every game; what can generally be guaranteed is convergence to the weaker notion of coarse correlated equilibrium. More interesting still is the 2020 simulation by Calvano and co-authors: two independent Q-learning pricing algorithms interacting repeatedly in a Bertrand-style differentiated-product market did **not** settle on the one-shot static Nash price; they settled at prices well above it and punished each other's price cuts — they had learned the collusive equilibrium of the repeated game from [[folk-theorem|Stage 3.1]]. So the answer to “do algorithms play Nash?” is: **yes, but which equilibrium of which game depends on whether they treat the interaction as one-shot or repeated** — exactly the boundary between this lesson and [[folk-theorem|Stage 3.1]], and one of the hardest problems facing antitrust in the AI era ([[dynamic-pricing|Stage 17.2]]).

A final note: the investing and founding decisions discussed in this lesson are frameworks for thinking and historical cases only; nothing here is investment or legal advice.

## @analogy
Picture a crowd in a room full of chairs playing “find your seat”: everyone wants to sit near their friends and far from the people they dislike. The host says “go,” and the room churns — you move closer to a friend, the friend moves toward you, someone who dislikes you moves away, you adjust again… For a while it is chaos. Then, at some moment, **everyone stops at once**: each person looks around and finds that, given where everyone else is sitting now, they are already in the seat they most want, and any move would make things worse. That seating chart — the one where nobody wants to move — is a Nash equilibrium.

Three things to notice. First, nobody cares about the room's “total happiness”; each person looks only at their own seat — and yet the result is stable. Second, the room may have several charts where nobody wants to move (friend group A on the left and group B on the right, or the reverse), and which one you end up in depends on who sat down first and which door was open — multiple equilibria and focal points. Third, the churning might never stop: with three people where X wants to sit by Y, Y wants to sit by Z, and Z wants to avoid X, they will circle forever — rock–paper–scissors with no pure equilibrium. Nash's theorem says that even then, if each person is allowed to “sit according to a probability,” there is a distribution nobody wants to change.

A founder's room is the market: rivals, customers and investors are all shifting. Equilibrium analysis does not tell you how to arrange the room. It tells you **what the seating chart will look like when everyone stops moving** — and mechanism design (from [[what-is-mechanism-design|Stage 5.1]] on) is the craft of rearranging the chairs.

## @misconceptions
- **“A Nash equilibrium is the outcome that is best for everyone.”** — No. Equilibrium tests only whether anyone wants to deviate unilaterally; it says nothing about total welfare. The unique equilibrium of the prisoner's dilemma ([[prisoners-dilemma|Stage 2.1]]), (1, 1), is worse for both than (3, 3); in the Cournot equilibrium each firm earns 900 when collusion would pay 1,012.5 each. Equilibrium means “stable,” not “good.” Confusing the two is the most common beginner's error.
- **“Every game has a Nash equilibrium, so game theory always gives a unique prediction.”** — Nash's theorem guarantees at least one (counting mixed strategies), not exactly one. The standards war has three equilibria; repeated games have infinitely many. Multiplicity is game theory's most honest weakness; refinements (subgame perfection, trembling hand, risk dominance) and focal points narrow the set but do not guarantee uniqueness.
- **“A game with no pure-strategy equilibrium (like rock–paper–scissors) has no equilibrium.”** — Nash's theorem exists precisely for this case: once randomization is allowed, every finite game has an equilibrium. In rock–paper–scissors it is each hand with probability \(1/3\), at which nobody has any reason to deviate. [[mixed-strategies|Stage 1.4]] shows how to compute it.
- **“To find a Nash equilibrium, first look for dominant strategies.”** — A dominant-strategy equilibrium is indeed a Nash equilibrium, but most games have no dominant strategies (the 3×3 in this lesson has no dominated strategy at all), and the equilibrium is unique anyway. The general method is circling best responses (discrete) or intersecting best-response functions (continuous), not hunting for dominance.
- **“An equilibrium exists, so the market will get there.”** — Existence and reachability are different claims. Alternating adjustment in Cournot duopoly happens to converge, but with three or more firms it can oscillate forever; Hart and Mas-Colell (2003) proved that no uncoupled learning rule converges to Nash in every game; and computing an equilibrium is PPAD-complete. In the lab, first-round behavior is often far from equilibrium and approaches it only with repetition ([[level-k|Stage 9.3]], [[does-anyone-play-nash|Stage 13.1]]).

## @quiz
1. In this 2×2 game (A's payoff first): (Up, Left) = (2, 1); (Up, Right) = (0, 0); (Down, Left) = (0, 0); (Down, Right) = (1, 2). What are the pure-strategy Nash equilibria?
   - [ ] Only (Up, Left)
   - [x] (Up, Left) and (Down, Right)
   - [ ] Only (Down, Right)
   - [ ] There is no pure-strategy equilibrium
   > Circle best responses: when B plays Left, A plays Up (\(2 > 0\)); when B plays Right, A plays Down (\(1 > 0\)); when A plays Up, B plays Left (\(1 > 0\)); when A plays Down, B plays Right (\(2 > 0\)). Both dots land in (Up, Left) and (Down, Right) — **two equilibria**, a textbook coordination game ([[coordination-focal|Stage 2.2]]).

2. Which statement about dominant-strategy equilibrium and Nash equilibrium is correct?
   - [ ] Every Nash equilibrium is a dominant-strategy equilibrium
   - [ ] They are two names for the same concept
   - [x] A dominant-strategy equilibrium is always a Nash equilibrium, but most Nash equilibria are not found via dominance
   - [ ] Games with dominant strategies have no Nash equilibrium
   > A strategy that is best whatever the other does is certainly a best response in equilibrium, so **dominant-strategy equilibria are a subset of Nash equilibria**. The converse fails: the 3×3 in this lesson has no dominated strategy at all, yet a unique Nash equilibrium.

3. Cournot duopoly with \(P = 100 - Q\) and unit cost 10 for both firms. If firm 2 produces 40, what is firm 1's best-response output?
   - [ ] 30
   - [x] 25
   - [ ] 45
   - [ ] 40
   > The best-response function is \(q_1 = (90 - q_2)/2 = (90 - 40)/2 = \mathbf{25}\). Note that (25, 40) is not an equilibrium: firm 2's best response to 25 is \((90 - 25)/2 = 32.5\), not 40. The equilibrium is the crossing of the two lines, (30, 30).

4. What does Nash's 1950 existence theorem say?
   - [ ] Every finite game has a unique Nash equilibrium
   - [ ] Every finite game has a pure-strategy Nash equilibrium
   - [ ] Every game, including those with infinitely many strategies, has a Nash equilibrium
   - [x] Every finite game has at least one Nash equilibrium when mixed strategies are allowed
   > The hypothesis is **finite** (finitely many players and strategies); the conclusion is **at least one**, **allowing mixed strategies**. Rock–paper–scissors has no pure equilibrium but a mixed one; the standards war has three; continuous-strategy games need extra conditions. The proof uses the Kakutani/Brouwer fixed-point theorem.

5. Two firms are each waiting for the other to spend on educating a new market: education costs 4, and once the market opens each earns 3. Payoffs: neither moves (0, 0); only I move (−1, 3); only you move (3, −1); both move (1, 1). What is the Nash equilibrium?
   - [x] (Wait, Wait) — waiting is dominant, so an industry that is “all waiting” is self-consistent
   - [ ] (Move, Move) — because (1, 1) beats (0, 0) for both
   - [ ] (Move, Wait) and (Wait, Move) — like a game of chicken
   - [ ] There is no pure-strategy equilibrium
   > If the rival waits, I get 0 by waiting and −1 by moving; if the rival moves, I get 3 by waiting and 1 by moving. **Waiting strictly dominates**, and the unique equilibrium is (Wait, Wait). (1, 1) is better but does not hold — a free-rider structure ([[public-goods|Stage 12.1]]). The only way out is to change the payoffs: lower the education cost or make the spend itself monetizable.

## @further
- [John F. Nash (1950), “Equilibrium points in n-person games,” PNAS 36(1) — the original two-page note](https://www.pnas.org/doi/10.1073/pnas.36.1.48)
- [John F. Nash (1951), “Non-Cooperative Games,” Annals of Mathematics 54(2) — the full version of the thesis, with the Brouwer proof](https://www.jstor.org/stable/1969529)
- [Nobel Prize in Economic Sciences 1994: Nash, Harsanyi, Selten (official page with the citation and biographies)](https://www.nobelprize.org/prizes/economic-sciences/1994/summary/)
- [Stanford Encyclopedia of Philosophy: Game Theory (survey covering Nash equilibrium, refinements and epistemic foundations)](https://plato.stanford.edu/entries/game-theory/)
- [Martin J. Osborne, An Introduction to Game Theory (author's page with sample chapters) — the clearest undergraduate text](https://www.economics.utoronto.ca/osborne/igt/)
