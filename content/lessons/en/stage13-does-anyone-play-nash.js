export default {
  id: "does-anyone-play-nash",
  stage: 13,
  order: 1,
  title: "Does Anyone Actually Play Nash? Experimental Evidence & Epistemic Foundations",
  difficulty: "systems",
  prereqs: ["nash-equilibrium", "level-k", "evolutionary-games"],

  oneLiner:
    "After twelve stages of equilibrium analysis it is time for the question that keeps game theorists up at night: **does anyone actually behave the way Nash equilibrium says?** On first encounter in the lab, Nash loses almost every time: people guess 36 in the beauty contest when the theory says 0, nobody accepts a one-dollar ultimatum offer, and in the traveler's dilemma everyone claims 195 when the unique equilibrium is 80. And yet professional penalty-takers randomize like a mixed-strategy textbook, double-auction markets converge to competitive equilibrium in three periods, and a poker AI playing an approximate Nash equilibrium beat the world's best. This lesson lays out the prosecution, the defense, and the epistemic foundations — what Nash actually assumes — and hands you a **scorecard for when Nash works**: neither a law of nature nor a fiction, but the fixed point behavior approaches when incentives are strong, feedback is fast, and the game is simple.",

  intuition: `
In 1995 Rosemarie Nagel published an experiment of terrifying simplicity. Everyone in a room picks a number from 0 to 100; whoever is closest to two-thirds of the average wins (Stage 9.3). The Nash equilibrium is that everyone picks 0 — if others pick x, you should pick 2x/3, and only 0 survives that reasoning. The actual first-round average: **roughly 36**. Not one group came near zero.

A whole family of experiments was embarrassing the theory at the same time. The ultimatum game (Stage 2.5): theory says offer 1 and the responder accepts; real people offer 40% on average and reject offers below 20% about half the time. The traveler's dilemma: each of two people claims a number from 80 to 200; the lower claimant gets their claim plus 5, the higher gets the lower claim minus 5. The unique Nash equilibrium is 80 — and almost everyone claims 195 or more. Public goods (Stage 12.1): theory says nobody contributes; in round one people put in about half.

Many concluded that **Nash is a theory about aliens**.

Not so fast. In 1962 Vernon Smith had students trade under the simplest double-auction rules; within three or four periods prices sat on the competitive equilibrium, and nobody in the room knew what an equilibrium was. In 2003 Ignacio Palacios-Huerta analyzed more than 1,400 professional penalty kicks: success rates were statistically identical left or right and the sequences showed no pattern — exactly the two predictions of the mixed-strategy equilibrium of Stage 1.4. In 2017 the poker AI Libratus beat four top professionals with an approximate Nash equilibrium.

So the real question is not “does anyone play Nash?” but **“under what conditions does behavior travel to Nash?”**

To answer it you first need something more basic: what does Nash equilibrium actually **assume**? Most people think “everyone is rational” gets you there. It does not. In 1995 Robert Aumann and Adam Brandenburger proved that in a two-player game you need both players rational, both knowing the payoffs, both knowing the other is rational, **and both knowing what the other believes**; with three or more players you also need a common prior and common knowledge of those beliefs. That is a tall ladder, and Nash sits on the top rung. Rationality alone only buys the much weaker set of **rationalizable strategies** (Stage 1.2). Strangers in a first-round lab game are mostly standing on the bottom rungs.

There is a twist, too. Two players using the simplest learning rule — “options I regret not having chosen get chosen more next time” — are guaranteed to converge to a **correlated equilibrium** (Aumann 1974), not necessarily to Nash. And **computing** a Nash equilibrium is PPAD-complete — “if your laptop can't find it, neither can your customers” — while a correlated equilibrium is a linear program. When Nash fails, it may be less that people are dumb than that **Nash asks for too much**.

For a founder the payoff is concrete: use Nash as the **baseline**, ask three questions — how deep will my counterpart reason? have they done this before? do fairness or norms bind? — and adjust with level-k or quantal response; design mechanisms that work for rational and bounded players alike (Stage 13.2); and remember that you are a bounded player too (Stage 8.4). In the AI era (Stage 19.1) “who is playing Nash?” has a new class of answers: algorithms.

**In this lesson we break it into six pieces:**

- **① The charge sheet: Nash's lab defeats and the epistemic bill**
- **② The defense: professionals, markets, learning and the “as if” argument**
- **③ When Nash works: a scorecard of conditions**
- **④ Keep the equilibrium, fix the assumptions: QRE, self-confirming, correlated and complexity**
- **⑤ What the founder should do: baseline, three questions, doubly robust mechanisms and AI players**
- **⑥ The verdict: not a law, not a fiction, but the map's coordinate system**
`,

  mechanics: `
### ① The charge sheet: Nash's lab defeats and the epistemic bill

Line up the famous defeats with numbers attached; how much “Nash is wrong” weighs depends on how wrong it was.

**Beauty contest (Nagel 1995; Stage 9.3).** p = 2/3, Nash = 0, first-round average roughly 36 — about one best response to a random opponent (50 × 2/3 ≈ 33) plus a bit. Most people think one or two steps and stop.

**Ultimatum (Güth et al. 1982; Stages 2.5 and 9.1).** Split 10 dollars; subgame-perfect equilibrium says offer 0 or 1 and accept. Real people: average offer roughly 40%, mode 50%, offers under 20% rejected about half the time, in dozens of countries.

**Traveler's dilemma (Basu 1994; Capra et al. 1999; Goeree & Holt 2001).** Each of two players claims an integer from 80 to 200; the lower claimant gets their claim plus a reward R, the higher gets the lower claim minus R. However small R is, iterated dominance marches down to 80, so Nash = 80 regardless of R. (The centipede game of Stage 1.5 fails the same way: fewer than 10% stop at the first node.) Real people: **with R = 180, roughly 80% claim 80; with R = 5, roughly 80% claim 195–200.** Nash says R is irrelevant; people say it is everything.

**Public goods (Stage 12.1).** Four players each hold 20; every unit in the pot becomes 1.6 split equally (0.4 each), so contributing 1 costs a net 0.6 and contributing 0 is dominant. First-round contributions average roughly 40–60%, falling to about 10% by round ten — heading toward Nash — then bouncing back whenever the experiment “restarts.”

**Coordination failure (Van Huyck, Battalio & Beil 1990; Stage 2.4).** The minimum-effort game: each player picks an effort from 1 to 7; payoff = 0.2 × the group minimum − 0.1 × own effort + 0.6. Every common effort level is a Nash equilibrium and 7 is the best of the seven; groups of 14–16 slid to 1 within ten rounds. Nash is not wrong — 1 is an equilibrium — but it **does not say which one**, and people chose the worst.

**Goeree and Holt's “Ten Little Treasures and Ten Intuitive Contradictions” (2001).** Each game comes in two versions: one where behavior tracks Nash (the treasure), and one where a few payoffs change, Nash does not, and behavior flips (the contradiction). The classic is **asymmetric matching pennies**:

<table class="pm"><tr><th></th><th>Column: Left</th><th>Column: Right</th></tr><tr><th>Row: Top</th><td><span class="p1">320</span>, <span class="p2">40</span></td><td><span class="p1">40</span>, <span class="p2">80</span></td></tr><tr><th>Row: Bottom</th><td><span class="p1">40</span>, <span class="p2">80</span></td><td><span class="p1">80</span>, <span class="p2">40</span></td></tr></table>

In the symmetric version the top-left cell is 80, not 320; Nash says both mix 50/50, and Row chose Top 48% of the time — a treasure. Change 80 to 320 and the indifference condition of Stage 1.4 says **Row's mixing probability depends only on Column's payoffs**, which have not changed, so Row should still play 50/50; Column should shift to Right 7/8 of the time to keep Row indifferent. Real people: Row played Top **96%** of the time, Column played Right 84%. Row responded strongly to its own payoff — exactly what Nash says it must not do.

Now the epistemic bill. **“Everyone is rational” does not imply Nash equilibrium.** In the battle of the sexes, A believes B is going to the football and rationally goes; B believes A is going to the theater and rationally goes there. Both are rational; (Football, Theater) is not an equilibrium, because their conjectures about each other are wrong. Nash requires in addition that **the conjectures be correct**. Aumann and Brandenburger's 1995 “Epistemic Conditions for Nash Equilibrium” states this as two theorems:

- **Theorem A (two players):** if payoffs, rationality and the **conjectures** (each player's probabilistic belief about the other's strategy) are mutually known — I know yours, you know mine — the pair of conjectures is a Nash equilibrium.
- **Theorem B (n players):** if there is a common prior, payoffs and rationality are mutually known, and the conjectures are **commonly known**, the conjectures form a Nash equilibrium.

“Mutual knowledge” is much weaker than “common knowledge” (no infinite tower of “I know that you know…”), so the two-player case is cheaper than most people assume. The expensive part is the conjectures: I must **know what you think I will do** — and between strangers in a lab, that essentially never holds.

Assume only that rationality is common knowledge, without correct conjectures, and you get the **rationalizable strategies** (Bernheim and Pearce, independently, 1984): whatever survives iterated elimination of strictly dominated strategies (Stage 1.2). In the beauty contest that set is {0} — so “people don't pick 0” is not even Nash's fault but **common knowledge's**. In the traveler's dilemma it is {80}; in the battle of the sexes it is everything. Rationalizability is the honest, weak prediction: “this is all rationality alone can exclude.”

<figure><svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowNashEvEn" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The epistemic ladder: each added assumption buys a stronger solution concept</text><rect x="40" y="262" width="560" height="34" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><text x="52" y="276" font-size="10.5" fill="var(--muted)">Assume</text><text x="52" y="290" font-size="11" font-weight="600" fill="var(--ink)">Each player is rational (best-responds to some belief)</text><text x="588" y="284" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--blue)">→ undominated strategies</text><rect x="40" y="208" width="560" height="34" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><text x="52" y="222" font-size="10.5" fill="var(--muted)">+ Assume</text><text x="52" y="236" font-size="11" font-weight="600" fill="var(--ink)">Rationality is common knowledge (I know you know I know…)</text><text x="588" y="230" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--blue)">→ rationalizable (Bernheim / Pearce 1984)</text><rect x="40" y="154" width="560" height="34" rx="6" fill="var(--green-soft)" stroke="var(--green)"/><text x="52" y="168" font-size="10.5" fill="var(--muted)">+ Assume</text><text x="52" y="182" font-size="11" font-weight="600" fill="var(--ink)">Common prior (beliefs share one starting point + private information)</text><text x="588" y="176" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--green)">→ correlated equilibrium (Aumann 1987)</text><rect x="40" y="100" width="560" height="34" rx="6" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="52" y="114" font-size="10.5" fill="var(--muted)">+ Assume (2 players)</text><text x="52" y="128" font-size="11" font-weight="600" fill="var(--ink)">Conjectures are mutually known: I know what you think I'll do, and vice versa</text><text x="588" y="122" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--orange-ink)">→ Nash equilibrium (Aumann–Brandenburger Thm A)</text><rect x="40" y="46" width="560" height="34" rx="6" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="52" y="60" font-size="10.5" fill="var(--muted)">+ Assume (n ≥ 3)</text><text x="52" y="74" font-size="11" font-weight="600" fill="var(--ink)">Conjectures are common knowledge + common prior</text><text x="588" y="68" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--orange-ink)">→ n-player Nash equilibrium (Thm B)</text><path d="M22 290 L22 60" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowNashEvEn)"/><text x="14" y="180" text-anchor="middle" font-size="10" fill="var(--orange-ink)" transform="rotate(-90 14 180)">heavier assumptions</text><text x="320" y="318" text-anchor="middle" font-size="10.5" fill="var(--muted)">Lab strangers stand on the bottom rungs; professionals, markets and learning push behavior up.</text></svg><figcaption>The Aumann–Brandenburger ladder: rationality alone does not deliver Nash. Correlated equilibrium (green) sits one rung below Nash (teal) — it needs a common prior, not knowledge of conjectures.</figcaption></figure>

### ② The defense: professionals, markets, learning and the “as if” argument

**Line one: experienced professionals in high-stakes zero-sum games mix at Nash rates.** Stage 1.4 showed that a mixed-strategy equilibrium makes two testable predictions: every pure strategy in the mix earns the same expected payoff, and the sequence of choices is unpredictable. Palacios-Huerta (2003) analyzed roughly 1,400 European penalty kicks, 1995–2000: scoring rates to the kicker's natural and unnatural side were statistically indistinguishable, and the sequences passed independence tests. Walker and Wooders (2001) found the same for serve directions at Wimbledon (equal win rates, though players switched slightly too often — humans are bad at true randomness), and Chiappori, Levitt and Groseclose (2002) confirmed the penalty result on a larger sample. None of them ever solved an indifference condition; **years of high-stakes feedback ground them into Nash**.

**Line two: learning and evolution converge to Nash in many games.** Smith's 1962 double auction is one of the most robust findings in economics: a dozen people, private values, open outcry, and within two or three periods prices sit on the competitive equilibrium — **replicated for sixty years by Plott and others in hundreds of variants**. Stage 3.5 covered the evolutionary side: nobody needs to be rational, and the rest points of replicator dynamics are Nash equilibria; fictitious play converges in zero-sum and 2×2 games. Beauty-contest averages fall round after round; public-goods contributions decay to 10% — **the direction is toward Nash**.

**Line three: even when it is not a point prediction, equilibrium is a consistency check and a design benchmark.** All of mechanism design (Stage 5.1) rests on one sentence: **a mechanism whose equilibrium outcome is bad is a bad mechanism** — once people find that outcome, it becomes an attractor. Nash's job here is to **find the hole in the rules**, not to predict tomorrow.

**Line four: “as if” and selection.** Friedman (1953): an expert billiards player does not solve differential equations but plays “as if” he did; a theory is tested by its predictions, not the realism of its assumptions. Alchian (1950) supplied the selection mechanism: markets eliminate firms that fail to maximize profit, so the survivors look like maximizers (Stage 13.4 covers the Chicago–Thaler dispute).

**Now steelman the critics.** First, convergence often fails or is painfully slow: Erev and Roth (1998) fitted learning curves across a dozen experiments, found simple reinforcement learning predicts better than Nash, and found games where learning moves **away** from Nash. Second, Keynes: “in the long run we are all dead” — if a market needs 200 rounds to converge and your startup has 18 months of runway, convergence is worthless. Third, selection only bites where being wrong gets you eliminated; consumers, voters and one-shot negotiators do not disappear. Fourth, “as if” cannot explain **Goeree and Holt's contradictions**: the same subjects on the same afternoon track Nash in the treasure and abandon it in the contradiction — “as if rational” cannot be right about both.

### ③ When Nash works: a scorecard of conditions

Camerer's 2003 synthesis in Behavioral Game Theory, with the Goeree–Holt paired designs, yields a consistent **list of conditions**. Nash's predictive power rises when the game is:

1. **Dominance-solvable in few steps.** One or two rounds of elimination people can do; infinitely many (beauty contest, traveler's dilemma) they cannot.
2. **Played with experience and feedback.** Repetition, visible outcomes, room to adjust.
3. **High-stakes.** Higher stakes shrink the relative noise in a quantal response equilibrium.
4. **Free of fairness cues.** Once a split looks unfair, the inequity aversion of Stage 9.1 rewrites the payoffs.
5. **Uniquely solved.** With multiple equilibria Nash gives no answer; coordination failure is neither its fault nor its achievement.
6. **Zero-sum or strictly competitive.** No room to cooperate, no room for reciprocity.
7. **Not fragile to small payoff changes.** The common structure of the Goeree–Holt contradictions: Nash is **completely insensitive** to certain payoff numbers (R, the 320) while people are highly sensitive to them. The quantal response equilibrium of Stage 9.3 restores that sensitivity and gets the direction right in all ten.

The scorecard is a rough summary of the literature, not a statistic; the minimum-effort game is left out because with seven equilibria Nash offers no point prediction:

<table class="pm"><tr><th>Game</th><th>Dominance-solvable</th><th>Experience / feedback</th><th>Fairness cues</th><th>Unique eq.</th><th>Zero-sum</th><th>Fragility</th><th>Fit, round 1</th><th>Fit, later rounds</th></tr><tr><th>Pro penalties / serves</th><td>mixed</td><td>enormous</td><td>none</td><td>yes</td><td>yes</td><td>low</td><td class="hl">high</td><td class="hl">high</td></tr><tr><th>Asymmetric matching pennies</th><td>mixed</td><td>little</td><td>none</td><td>yes</td><td>yes</td><td class="hl">high</td><td>low</td><td>medium</td></tr><tr><th>Traveler's dilemma, R = 180</th><td>1–2 steps</td><td>little</td><td>none</td><td>yes</td><td>no</td><td>low</td><td class="hl">high</td><td class="hl">high</td></tr><tr><th>Traveler's dilemma, R = 5</th><td>∞ steps</td><td>little</td><td>weak</td><td>yes</td><td>no</td><td class="hl">high</td><td>very low</td><td>low</td></tr><tr><th>Beauty contest, p = 2/3</th><td>∞ steps</td><td>little</td><td>none</td><td>yes</td><td>no</td><td>medium</td><td>low</td><td>medium → high</td></tr><tr><th>Ultimatum</th><td>1 step</td><td>little</td><td class="hl">strong</td><td>yes</td><td>no</td><td>low</td><td>low</td><td>low</td></tr><tr><th>Public goods</th><td>dominant</td><td>medium</td><td class="hl">strong</td><td>yes</td><td>no</td><td>low</td><td>low</td><td>medium</td></tr></table>

Read the fragility and fairness columns against the last two: **every row with a high first-round fit has low fragility and no fairness cues**, and every row whose fit improves has feedback. That is what “Nash is conditional” means.

Now use the scorecard on a founder's problem. Your SaaS company is negotiating an annual contract with an enterprise procurement department: hundreds of past contracts (experience), six figures (stakes), a competing quote in hand (near-unique equilibrium), no friendship in the room (weak fairness cues). The scorecard says: **predict with Nash and Rubinstein bargaining (Stage 2.5) — they will push you to the edge of your outside option.** The same company designs a consumer referral bonus: first-time users (no experience), 20 dollars (low stakes), “invite your friends” (strong social norms). The scorecard says: **do not use Nash; predict with level-1 reasoning plus social preferences.** Users will not compute an optimal number of invitations; they will ask whether inviting looks decent.

### ④ Keep the equilibrium, fix the assumptions: QRE, self-confirming, correlated and complexity

The most constructive critics did not throw away equilibrium; they **repaired the rungs of the ladder one at a time**.

**Quantal response equilibrium (McKelvey & Palfrey 1995; Stage 9.3)** repairs “perfect best response”: each player chooses strategies with probability proportional to exp(λ × expected payoff), and larger λ means closer to full rationality. It is still a fixed point — noisy responses to noisy responses — and it explains all ten Goeree–Holt contradictions at once. In the traveler's dilemma with R = 5, claiming 200 instead of 80 costs almost nothing, so noise pushes everyone up near 190; with R = 80 a high claim is expensive and behavior snaps back to 80. In **asymmetric matching pennies**, λ between 0.02 and 0.05 gives Row playing Top roughly 80% and Column playing Right roughly 65–80% — the same direction as the data (96%, 84%).

**Level-k and cognitive hierarchy (Stage 9.3)** repair “infinitely deep common knowledge”: level 0 randomizes, level k best-responds to a mixture of lower levels, and a Poisson parameter τ gives the population's average depth; τ ≈ 1.5 yields a beauty-contest average near 30. They do best on **first-round** behavior; over many rounds, learning models beat them.

**Self-confirming equilibrium (Fudenberg & Levine 1993)** repairs “conjectures are correct everywhere”: beliefs need only be correct **on the path actually played**. If you have never raised prices, your belief about how rivals would respond is never tested — it can stay wrong forever while your behavior stays stable. For a founder this is a warning: **many “stable strategies” are just untested beliefs.**

**Correlated equilibrium (Aumann 1974, 1987)** repairs “independent randomization.” A public signal — a traffic light, a mediator, a custom — tells each player what to do, on one condition: **nobody who receives the recommendation wants to deviate.** Take chicken with payoffs (Swerve, Swerve) = 2/2, (Swerve, Straight) = 1/3, (Straight, Swerve) = 3/1, (Straight, Straight) = 0/0. The mixed Nash has each going straight 50% of the time, for an expected payoff of 1.5. A traffic light pointing to (Swerve, Straight) and (Straight, Swerve) with probability 1/2 each yields 2, and obeying it is a best response for both. **The set of correlated equilibria is a convex polytope computable by linear programming in milliseconds**; Nash equilibria are a subset. Aumann's 1987 theorem: common prior plus common knowledge of rationality implies correlated equilibrium — it sits **one rung below Nash** on the ladder, with no knowledge of others' conjectures required.

Then the most beautiful result in this lesson. Hart and Mas-Colell's 2000 **regret matching**: after each round, each player computes “how much more would I have earned playing X every time?” — the regret for X — and next round plays each action with probability proportional to its positive regret. It needs no knowledge of the opponent's payoffs and no rationality assumption. Theorem: **the joint empirical distribution of play of regret-matching learners converges almost surely to the set of correlated equilibria** — not to Nash. Foster and Vohra (1997) reached the same conclusion via calibrated learning. In Shapley's 1964 3×3 cycling game, where fictitious play circles forever, regret matching does not settle on the unique Nash equilibrium (1/3 each) either; it settles on a correlated equilibrium concentrated on the six “cycle” cells. Run it yourself on the demo's third tab.

Finally, computational complexity. Daskalakis, Goldberg and Papadimitriou (2009) proved that **computing a Nash equilibrium is PPAD-complete** (Chen and Deng settled the two-player case in 2006): barring a major surprise in complexity theory, no algorithm finds Nash equilibria of general games in polynomial time. Papadimitriou likes to quote Kamal Jain: **“If your laptop cannot find it, neither can the market.”** Correlated equilibrium, by contrast, is a linear program. Cheaper epistemically, easier computationally, more natural dynamically — which is why many theorists now regard **correlated equilibrium as “the thing behavior actually goes to,”** with Nash as the special case with no public signal.

### ⑤ What the founder should do: baseline, three questions, doubly robust mechanisms and AI players

**Step one: always compute Nash first.** It is the origin of the coordinate system; without it you cannot say how far, or which way, your counterpart deviates.

**Step two: ask three questions to set the direction of the adjustment.**

- **Depth:** how many steps will they reason? Anonymous consumers, one to two (τ ≈ 1.5); seasoned procurement officers, quant funds, professional investors, effectively infinite. Low depth → cognitive hierarchy, shading toward “best response to a random opponent.”
- **Experience:** have they played this game before, with feedback? No → QRE with a small λ; yes → large λ, close to Nash.
- **Social preferences:** does the split look fair? Is there a norm? Yes → rewrite the payoffs first (Fehr–Schmidt, Stage 9.1), then solve.

A fundraising example (**a thinking framework, not investment advice**). You are raising 5 million with two funds competing. Partners negotiate dozens of term sheets a year — deep, experienced, weak fairness cues: **use Nash and Rubinstein (Stage 2.5)**; they will push every clause to the boundary of your outside option. A 500,000 round from three angels who are old friends is the opposite: shallow, inexperienced, strong fairness cues. They will not squeeze your outside option, but they will not tolerate terms that look greedy. The tool is level-1 reasoning plus inequity aversion.

**Step three: design mechanisms that are robust to both kinds of player.** Shengwu Li (2017) defined **obviously strategy-proof** mechanisms: truth-telling is obviously dominant if its **worst** outcome is at least as good as the **best** outcome of any lie — honesty is visibly optimal without contingent reasoning. The English ascending auction is obviously strategy-proof: hand up while the price is below your value, down when it is above. The Vickrey sealed-bid second-price auction has the same dominant strategy in theory (Stage 6.1) but is **not** obviously strategy-proof: you must reason that “my bid only affects whether I win, never what I pay,” and many people never get there. In experiments, overbidding is common in sealed-bid second-price auctions and almost absent in ascending ones. **Same equilibrium, different cognitive load, different real behavior** — Stage 13.2 builds behavioral mechanism design on this. For a founder: design your pricing page, auction rules and points system to the “obvious” standard, not the “dominant in theory” standard.

**Step four: remember that you are a bounded player too (Stage 8.4).** Your conjectures about competitors are as untested as theirs. **Deviate on purpose** now and then, to test the beliefs that have never been tested.

**Step five: the new players of the AI era.** Libratus (2017) and Pluribus (2019), from Noam Brown and Tuomas Sandholm, used counterfactual regret minimization — a descendant of regret matching — to approximate Nash equilibrium in no-limit hold'em and beat top professionals: the most spectacular demonstration yet of learning converging to equilibrium. But the algorithmic pricing of Stages 17.2 and 19.1 (Calvano et al. 2020) converges to **collusion**, not the one-shot Nash — the algorithms play a repeated game, and collusion is a repeated-game equilibrium (Stage 3.1). **When your opponent is an algorithm, the scorecard's “experience” and “depth” columns are maxed out and “fairness” is zeroed** — Nash and the folk theorem become your best predictors. This is also where theory must change for AI players: the top rungs of the ladder get cheap, while the bottom rung — what the payoffs even are, the alignment problem of Stage 19.2 — becomes uncertain.

### ⑥ The verdict: not a law, not a fiction, but the map's coordinate system

**Nash is not a law of nature.** First-round strangers, infinitely deep reasoning, strong fairness cues, multiple equilibria — there Nash usually fails as a point prediction, and the failure has a predictable direction: toward one or two steps of reasoning, toward noisy best response, toward fairness.

**Nash is not a fiction either.** High stakes, feedback, zero-sum, few steps, a robust equilibrium — in that corner behavior approaches Nash until the two are statistically indistinguishable, driven not by rationality but by **selection, learning and feedback**.

**So Nash is a coordinate system, not a destination.** Compute the origin; use the scorecard to judge how far you are from the Nash corner; mark the actual position with QRE, cognitive hierarchy and social preferences; design rules that hold at both. And because correlated equilibrium is lower on the ladder, easier to compute and the natural endpoint of learning, **when you are unsure where people will end up, check the set of correlated equilibria first**. How large that set really is remains open, as Stage ∞.1 will show.
`,

  demo: "nash-evidence-explorer",

  analogy: `
Think of Nash equilibrium as the **latitude and longitude grid** on a city map.

The grid does not tell you where anybody is, but without it you cannot say “he is three kilometers northwest.” First-round lab subjects are tourists fresh off the plane: not at the origin, but displaced from it in a **predictable** direction — toward “think one step and stop,” toward “that split isn't fair.” Professional penalty-takers and market makers are locals: they have walked the route thousands of times and stand at the origin without ever having looked at the map.

Aumann and Brandenburger's ladder says that to **guarantee** someone stands at the origin, you must know that they know that you know a long list of things. Correlated equilibrium is more relaxed: if everyone obeys the same traffic light, nobody collides — no one has to guess anyone else's route. And the regret-matching theorem says that even if nobody looks at the map, as long as everyone remembers “that road was jammed last time,” after a few hundred trips the traffic settles into the patterns a traffic light could have produced.

So when you forecast a launch, a negotiation or a market: mark the origin (Nash), then ask whether the people across from you are tourists or locals (experience), how many steps ahead they look (depth), and whether this road has a “no cutting in line” rule (social preferences) — and move the pin in that direction. The grid is never wrong. What is wrong is mistaking the grid for the destination.
`,

  misconceptions: [
    "**“Experiments have proven Nash equilibrium wrong.”** — Experiments have shown that Nash is not a good point prediction **under certain conditions**: first encounters, infinitely deep reasoning, strong fairness cues. The same literature shows that in high-stakes, feedback-rich, zero-sum, quickly solvable games (professional penalties, double auctions, symmetric matching pennies) behavior approaches Nash until the two are statistically indistinguishable. Every one of Goeree and Holt's ten pairs has a “treasure” version that tracks Nash. The right conclusion is “Nash is conditional,” not “Nash is wrong.”",
    "**“If everyone is rational, you get a Nash equilibrium.”** — No. Two individually rational players who misjudge each other's strategies can produce a non-equilibrium outcome (one goes to the football, the other to the theater). Aumann and Brandenburger (1995) showed that Nash additionally needs conjectures to be mutually known (two players) or commonly known together with a common prior (n players). Rationality — even common knowledge of rationality — only delivers rationalizable strategies, which are often much weaker.",
    "**“Learning always brings behavior to Nash in the end.”** — Only sometimes, and never unconditionally. Fictitious play cycles forever in Shapley's 3×3 game; no-regret learning such as regret matching is guaranteed to converge to the set of **correlated** equilibria, not to Nash; Erev and Roth (1998) found games in which learning moves away from Nash; public-goods contributions decay over ten rounds and then bounce back on a restart. Convergence typically needs feedback, stakes and a unique equilibrium, and even then can be very slow.",
    "**“QRE and level-k are replacements for Nash.”** — They are **repairs** to Nash's assumptions, not replacements. QRE is still a fixed point (a noisy best response to noisy best responses) and becomes Nash as λ → ∞; cognitive hierarchy returns to Nash as τ → ∞. Their value is that they restore sensitivity to payoff changes Nash is blind to (R in the traveler's dilemma, the 320 in matching pennies) and predict the **direction** of deviations. You still compute Nash first.",
    "**“Since Nash is PPAD-complete, equilibrium analysis is useless in practice.”** — The complexity result is about the worst case of general games. Many real games have structure — zero-sum, two-player 2×2, dominance-solvable, potential games — that makes equilibria easy to compute, and correlated equilibrium is a polynomial-time linear program in every finite game. The lesson is not to abandon equilibrium but to check the correlated-equilibrium set first when the game is complex, and to stay humble about any **specific** Nash point prediction.",
  ],

  quiz: [
    {
      q: "In the traveler's dilemma (claims 80–200, reward/penalty R) the Nash equilibrium is 80 for both players regardless of R. What did Goeree and Holt (2001) observe?",
      options: [
        "With both R = 5 and R = 180, about 80% of subjects claimed 80, confirming Nash",
        "With R = 180 about 80% claimed 80; with R = 5 about 80% claimed 195–200",
        "Claims were uniformly spread over 80–200 whatever R was",
        "With R = 5 subjects claimed 80; with R = 180 they claimed 200",
      ],
      answer: 1,
      explain: "This is the treasure-and-contradiction structure: **the Nash prediction is completely insensitive to R, and people are extremely sensitive to it.** With R = 180 a high claim is costly and behavior tracks Nash; with R = 5 claiming 200 costs almost nothing and noisy best response (QRE) pushes everyone above 190. Nash is not wrong — it is conditional.",
    },
    {
      q: "According to Aumann and Brandenburger's (1995) Theorem A, in a two-player game, what must hold in addition to mutual knowledge of payoffs and of rationality for the players' conjectures to form a Nash equilibrium?",
      options: [
        "Rationality must be common knowledge",
        "There must be a common prior",
        "The conjectures (each player's belief about the other's strategy) must be mutually known",
        "The game must be zero-sum",
      ],
      answer: 2,
      explain: "The two-player case is surprisingly cheap: no common knowledge, no common prior — but each player **must know what the other believes about them** (mutual knowledge of conjectures). That is exactly the condition strangers in a lab lack. A common prior and common knowledge of conjectures are only needed for n ≥ 3 (Theorem B).",
    },
    {
      q: "Two players in a 3×3 game each use Hart and Mas-Colell's regret matching for 500 rounds. What does the theory guarantee about their joint empirical distribution of play?",
      options: [
        "It converges to the set of correlated equilibria",
        "It converges to the unique Nash equilibrium",
        "It converges to a Pareto-efficient outcome",
        "It converges to the boundary of the mixed Nash equilibria",
      ],
      answer: 0,
      explain: "Hart and Mas-Colell (2000), and Foster and Vohra (1997) by another route: **the empirical distribution of no-regret learning converges almost surely to the set of correlated equilibria.** That may be a Nash equilibrium when Nash happens to be the only correlated equilibrium, but in general it is not — in Shapley's 3×3 game it settles on a correlated equilibrium concentrated on the cycle cells.",
    },
    {
      q: "Li (2017) notes that the Vickrey sealed-bid second-price auction and the English ascending auction both make truthful bidding a dominant strategy in theory, yet people bid truthfully reliably in only one of them. Why?",
      options: [
        "The English auction has higher stakes",
        "The English auction is obviously strategy-proof: the worst outcome of truth-telling is no worse than the best outcome of any lie, with no contingent reasoning; the sealed-bid auction requires reasoning that your bid does not affect your payment",
        "The sealed-bid auction has multiple equilibria",
        "The English auction carries fairness cues",
      ],
      answer: 1,
      explain: "**Same equilibrium, different cognitive load.** In an ascending auction “hand up below my value, hand down above it” is transparent; in a sealed-bid second-price auction you must work out that your bid only determines whether you win, not what you pay — a step many people never take, so they often bid above value. This is the core idea of behavioral mechanism design (Stage 13.2).",
    },
    {
      q: "A founder needs to predict a counterpart's behavior. In which situation is a straight Nash point prediction (rather than level-k or a social-preference model) most appropriate?",
      options: [
        "An ordinary user seeing a referral program for the first time, deciding how many friends to invite",
        "Three angel investors who are old friends discussing a 500,000 valuation",
        "Two continuously running pricing algorithms that observe each other's prices daily, setting tomorrow's price",
        "A procurement department that has negotiated hundreds of contracts and holds a competing quote, pushing down an annual contract price",
      ],
      answer: 3,
      explain: "Scorecard: **lots of experience, high stakes, weak fairness cues, near-unique equilibrium** — procurement checks every box, so Nash / Rubinstein is the best predictor. The ordinary user is low-depth plus social norms; the angel friends bring strong fairness cues; the pricing algorithms max out experience and depth but play a repeated game and converge to collusion (a repeated-game equilibrium), not the one-shot Nash (Stage 19.1).",
    },
  ],

  further: [
    { label: "Aumann & Brandenburger (1995), “Epistemic Conditions for Nash Equilibrium”, Econometrica — what Nash actually assumes", url: "https://www.jstor.org/stable/2171725" },
    { label: "Goeree & Holt (2001), “Ten Little Treasures of Game Theory and Ten Intuitive Contradictions”, American Economic Review — change a few numbers and Nash flips", url: "https://www.aeaweb.org/articles?id=10.1257/aer.91.5.1402" },
    { label: "Hart & Mas-Colell (2000), “A Simple Adaptive Procedure Leading to Correlated Equilibrium”, Econometrica — regret matching converges to correlated equilibrium", url: "https://www.jstor.org/stable/2999445" },
    { label: "Daskalakis, Goldberg & Papadimitriou (2009), “The Complexity of Computing a Nash Equilibrium”, SIAM Journal on Computing — Nash is PPAD-complete", url: "https://doi.org/10.1137/070699652" },
    { label: "Colin Camerer, Behavioral Game Theory (2003), Princeton University Press — the encyclopedic synthesis of the experimental evidence", url: "https://press.princeton.edu/books/hardcover/9780691090399/behavioral-game-theory" },
  ],
};
