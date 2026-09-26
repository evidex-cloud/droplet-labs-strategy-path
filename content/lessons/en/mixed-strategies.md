---
id: mixed-strategies
prereqs: nash-equilibrium
demo: mixed-strategy-calculator
---

# Mixed Strategies: Why Penalty Kicks Must Be Random

## @hook
In a penalty shoot-out, a kicker who always aims for his strong side will be read by the goalkeeper sooner or later. **Any predictable choice gets exploited** — which is why some games have no pure-strategy equilibrium at all, and the only stable way to play is to randomize with specific probabilities. This lesson is about mixed strategies: the probabilities are not guesses but the solution of a condition — “make the opponent indifferent” — and they depend on the **opponent's** payoffs, not yours. We solve a penalty kick in full, check whether professionals really play this way, and then apply the same arithmetic to tax audits, spot checks, price promotions and security patrols.

## @intuition
Imagine you are taking the penalty. Your right foot is stronger, so kicking to the keeper's left (your right) is your surer shot. Should you kick there every time? The first time, fine. The second, maybe. By the tenth, the keeper is already diving that way before you strike the ball — and your surest shot has become your most saveable one.

The keeper faces the same problem. If he always dives left, you always kick right. **In this situation, any fixed rule is a pattern the other side can read and exploit.** [[nash-equilibrium|Stage 1.3]] defined a Nash equilibrium as a state nobody wants to deviate from — but search this table however you like and you will not find such a cell. If you kick left he wants to dive left; if he dives left you want to kick right; if you kick right he wants to dive right; if he dives right you want to kick left. The four cells chase each other around a circle and nothing ever comes to rest.

Penalties are not special. Matching pennies, rock-paper-scissors, a tax authority deciding whom to audit, a security guard deciding which gate to patrol tonight, two supermarkets deciding who runs the sale this week, an army choosing its line of attack — whenever the structure of the situation is “**I want to match you, you want to mismatch me**” (or the reverse), there is no pure-strategy equilibrium.

So where did the equilibrium go? Nash's 1950 theorem says every finite game has one — provided you let players **randomize**. That is a **mixed strategy**: not one fixed action every time, but a probability on each action — say “38% left, 62% right” — followed by genuinely drawing at random. What the keeper now sees is not a pattern he can predict but a distribution he cannot exploit.

Here is the point that is most counter-intuitive and most important: **where does that 38% come from?** Almost every beginner guesses “I'm more accurate to the right, so I should kick right more often.” The answer is: not quite. Your probabilities are not set by your own strengths. They are set by a single condition — **make the keeper indifferent between diving left and diving right.** As long as the keeper finds both dives equally good, he has no bias to exploit; and his dive probabilities, in turn, must make *you* indifferent between your two kicks. Two players each tuning the other to indifference — that is a mixed-strategy equilibrium. It has a genuinely strange consequence: **improve your left-footed shot and in equilibrium you may kick left *less* often** — because what changed is the keeper's arithmetic, not yours.

Then we have to ask an honest question: does anyone actually play this way? Economists went and counted. Wimbledon serves, more than a thousand penalties from European leagues — professionals behave remarkably close to the theory, while ordinary people in the lab visibly do not, because humans are poor random-number generators. That line of evidence runs all the way to [[does-anyone-play-nash|Stage 13.1]], “Does anyone actually play Nash?”, and to [[ai-agents-players|Stage 19.1]], where the players become algorithms and randomizing suddenly becomes easy.

For founders and operators, mixed strategies are an under-used tool: how to make cheating not worth it with the fewest possible spot checks, how to keep a rival from anticipating your promotions, how to schedule airport patrols an adversary cannot exploit. All of them are the same piece of arithmetic.

**In this lesson we break it into six pieces:**

- **① Games with no pure equilibrium: pennies, penalties, audits and patrols**
- **② The indifference principle: solving the penalty kick for \(p\) and \(q\), and a counter-intuitive consequence**
- **③ Evidence: do professionals really play minimax?**
- **④ What a mixed strategy “is”: four interpretations and cardinal payoffs**
- **⑤ For founders and operators: spot checks, promotions, launch timing and security**
- **⑥ Common errors: indecision, fifty-fifty, and whose indifference it is**

## @mechanics
### ① Games with no pure equilibrium: pennies, penalties, audits and patrols

Start with the cleanest example, **matching pennies**. A and B each show heads or tails. If the coins match, A wins a dollar from B; if they differ, B wins a dollar from A. In the payoff matrix of [[normal-form|Stage 1.1]]:

<table class="pm"><tr><th></th><th>B: Heads</th><th>B: Tails</th></tr><tr><th>A: Heads</th><td><span class="p1">1</span>, <span class="p2">−1</span></td><td><span class="p1">−1</span>, <span class="p2">1</span></td></tr><tr><th>A: Tails</th><td><span class="p1">−1</span>, <span class="p2">1</span></td><td><span class="p1">1</span>, <span class="p2">−1</span></td></tr></table>

This is a **zero-sum game**: in every cell the two payoffs add to zero, so whatever A gains B loses. Hunt for a pure-strategy equilibrium with the method of [[nash-equilibrium|Stage 1.3]] — fix the other player's choice and ask whether you want to switch:

- At (Heads, Heads), B gets −1 and wants to switch to Tails.
- At (Heads, Tails), A gets −1 and wants to switch to Tails.
- At (Tails, Tails), B gets −1 and wants to switch to Heads.
- At (Tails, Heads), A gets −1 and wants to switch to Heads.

Someone wants to move in every cell. **The best responses chase each other in a circle**, and no cell is a Nash equilibrium. The reason is structural: A wants to *match* B, and B wants to *mismatch* A. This “one wants to match, one wants to mismatch” structure is, if anything, more common in the real world than the prisoner's dilemma:

- **Penalty kicks**: the kicker wants the side the keeper doesn't dive to; the keeper wants the side the kicker shoots at.
- **Tax audits**: the taxpayer wants to cheat when not audited; the auditor wants to audit the cheaters.
- **Patrols and security**: the thief wants the unguarded gate; the guard wants the gate the thief picks.
- **Promotions**: each of two supermarkets wants to run its sale in the week the other doesn't.
- **Lines of attack**: the attacker wants the weakly defended route; the defender wants to hold the route the attacker takes.

In all of these, **any deterministic rule is a pattern that can be read**. Once it is read, you lose. That is why the “best choice” here has to be a probability distribution rather than an action.

### ② The indifference principle: solving the penalty kick for \(p\) and \(q\), and a counter-intuitive consequence

We will solve an **asymmetric** penalty-kick matrix — asymmetric on purpose, because it breaks the fifty-fifty intuition. Each cell below is a **scoring probability** (the kicker wants it high, the keeper wants it low; this is a constant-sum game, solved exactly like a zero-sum one). Numbers of this shape come from Palacios-Huerta's 2003 study of penalties in European professional leagues; the specific values here are rounded and illustrative:

<table class="pm"><tr><th></th><th>Keeper: dive left</th><th>Keeper: dive right</th></tr><tr><th>Kicker: kick left</th><td>0.58</td><td>0.95</td></tr><tr><th>Kicker: kick right</th><td>0.93</td><td>0.70</td></tr></table>

Reading it: kick left while the keeper dives left, and only 58% go in (saved or missed); kick left while the keeper guesses wrong, 95% go in; kick right into a correct dive and 93% still go in (the stronger foot); kick right into an open net and only 70% — the stronger foot is also the one more often blazed over the bar.

**Step one: choose the kicker's probability \(p\) so that the keeper is indifferent.** Let the kicker kick left with probability \(p\) and right with \(1 - p\). The scoring rate if the keeper dives left, and if he dives right, are:

$$
\begin{aligned}
\text{Dive left: } & 0.58p + 0.93(1 - p) = 0.93 - 0.35p\\
\text{Dive right: } & 0.95p + 0.70(1 - p) = 0.70 + 0.25p
\end{aligned}
$$

If these differ, the keeper simply dives to whichever side yields the lower scoring rate — he has a bias to exploit. Equilibrium requires them equal:

$$
\begin{aligned}
0.93 - 0.35p &= 0.70 + 0.25p\\
0.23 &= 0.60p\\
p^{*} &\approx 0.383
\end{aligned}
$$

So the kicker should go **left about 38% of the time and right 62%.** Notice that \(p\) came out of the **keeper's** two scoring rates: the kicker's probability is the dial that levels the keeper.

**Step two: choose the keeper's probability \(q\) so that the kicker is indifferent.** Let the keeper dive left with probability \(q\). The kicker's scoring rates from kicking left and right:

$$
\begin{aligned}
\text{Kick left: } & 0.58q + 0.95(1 - q) = 0.95 - 0.37q\\
\text{Kick right: } & 0.93q + 0.70(1 - q) = 0.70 + 0.23q\\
& 0.95 - 0.37q = 0.70 + 0.23q \;\Longrightarrow\; q^{*} \approx 0.417
\end{aligned}
$$

The keeper should dive **left about 42% of the time and right 58%.** Substituting \(q^{*}\) back, the equilibrium scoring rate is \(0.95 - 0.37 \times 0.417 \approx \mathbf{0.796}\) — roughly four in five, close to the actual conversion rate in professional football.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The kicker's scoring rate from each pure kick, as the keeper's dive-left probability q varies</text><line x1="80" y1="250" x2="600" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="80" y1="250" x2="80" y2="50" stroke="var(--line)" stroke-width="1.5"/><line x1="80" y1="150" x2="600" y2="150" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 4"/><text x="80" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">0</text><text x="340" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">0.5</text><text x="600" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">1</text><text x="74" y="254" text-anchor="end" font-size="10.5" fill="var(--muted)">0.50</text><text x="74" y="154" text-anchor="end" font-size="10.5" fill="var(--muted)">0.75</text><text x="74" y="54" text-anchor="end" font-size="10.5" fill="var(--muted)">1.00</text><text x="600" y="284" text-anchor="end" font-size="11" fill="var(--muted)">Keeper's probability of diving left, q →</text><text x="40" y="150" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 40 150)">Scoring probability</text><line x1="80" y1="70" x2="600" y2="218" stroke="var(--orange)" stroke-width="2.5"/><line x1="80" y1="170" x2="600" y2="78" stroke="var(--blue)" stroke-width="2.5"/><text x="96" y="62" text-anchor="start" font-size="11" font-weight="600" fill="var(--orange-ink)">Kick left: 0.95 − 0.37q</text><text x="96" y="190" text-anchor="start" font-size="11" font-weight="600" fill="var(--blue)">Kick right: 0.70 + 0.23q</text><line x1="297" y1="50" x2="297" y2="250" stroke="var(--orange)" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="80" y1="132" x2="297" y2="132" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><text x="74" y="136" text-anchor="end" font-size="10.5" fill="var(--orange-ink)">0.80</text><circle cx="297" cy="132" r="6" fill="var(--orange-soft)" stroke="var(--ink)" stroke-width="2"/><text x="297" y="266" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">q* ≈ 0.42</text><text x="185" y="238" text-anchor="middle" font-size="10.5" fill="var(--muted)">q on this side: kick left</text><text x="470" y="238" text-anchor="middle" font-size="10.5" fill="var(--muted)">q on this side: kick right</text><text x="450" y="60" text-anchor="middle" font-size="10.5" fill="var(--ink)">Crossing = keeper makes the kicker indifferent</text></svg><figcaption>The horizontal axis is the keeper's probability \(q\) of diving left; the two lines are the kicker's expected scoring rate from “kick left” and “kick right.” If the keeper sets \(q\) left of the crossing, the kicker should always go left; right of it, always right. Only at \(q^{*} \approx 0.42\) is the kicker indifferent, with no bias to exploit; the scoring rate there is about 0.80. The kicker's \(p^{*}\) comes from the keeper's two lines (not drawn) by the same method.</figcaption></figure>

**The general formula.** Write the row player's payoffs as \(a_{11}\), \(a_{12}\) (first row) and \(a_{21}\), \(a_{22}\) (second row). In a zero-sum game, the row player's probability on row 1 and the column player's probability on column 1 are:

$$
\begin{aligned}
p^{*} &= \dfrac{a_{22} - a_{21}}{a_{11} - a_{12} - a_{21} + a_{22}}\\[4pt]
q^{*} &= \dfrac{a_{22} - a_{12}}{a_{11} - a_{12} - a_{21} + a_{22}}
\end{aligned}
$$

For the penalty matrix: \(p^{*} = (0.70 - 0.93)/(0.58 - 0.95 - 0.93 + 0.70) = (-0.23)/(-0.60) \approx 0.383\), and \(q^{*} = (0.70 - 0.95)/(-0.60) \approx 0.417\). [[solving-by-hand|Stage 16.2]] extends this hand calculation to general-sum games and larger matrices.

**A counter-intuitive consequence: sharpen your left foot, kick left less.** Suppose the kicker drills his left-side shot until the “kick left, keeper dives right” cell rises from 0.95 to 1.00 — an open net is now a certain goal. Intuition says: the left is better now, use it more. Do the arithmetic:

$$
\begin{aligned}
&\text{Keeper indifferent:}\\
&\qquad 0.58p + 0.93(1 - p) = 1.00p + 0.70(1 - p)\\
&\qquad 0.93 - 0.35p = 0.70 + 0.30p \;\Longrightarrow\; p^{*} \approx 0.354
\end{aligned}
$$

\(p^{*}\) **falls** from 0.383 to 0.354 — the kicker goes left *less* often. Meanwhile the keeper's \(q^{*}\) rises from 0.417 to about 0.462: he dives left more. There is no contradiction. The left-footed shot has become deadlier, so the keeper must cover it more; and for the keeper to stay indifferent between his two dives, the kicker has to ease off the left a little. The kicker still gains, of course: the equilibrium scoring rate rises from 0.796 to about 0.806. **Your improvement changes the opponent's behaviour, and through the opponent's indifference condition it changes your own probabilities.**

Intriguingly, the direction depends on **which cell** you improve. Drill the “kick left, keeper dives left” cell instead (\(0.58 \to 0.70\)) and \(p^{*}\) rises to about 0.479. Both kinds of practice raise the scoring rate; one makes you kick left less, the other more. This is why setting your probabilities by feel is almost guaranteed to be wrong: **in a mixed equilibrium your probabilities are a function of the opponent's payoffs, and only the calculation tells you which way they move.**

### ③ Evidence: do professionals really play minimax?

The theory above was first proved by von Neumann in 1928 — the **minimax theorem**: every finite zero-sum game has a value that each side can guarantee with a mixed strategy — written into *Theory of Games and Economic Behavior* in 1944, and extended by Nash in 1950 to all finite games. Its predictions are specific and easy to falsify:

1. In equilibrium, every pure strategy a player actually uses must yield the **same** expected payoff (otherwise he would use only the best one).
2. Each choice must be **statistically independent** of earlier choices — no “I went left last time, so right now,” or the opponent could exploit it.

Economists went and counted.

**Walker and Wooders, “Minimax Play at Wimbledon” (2001, American Economic Review)** examined serve directions (to the receiver's forehand or backhand) in ten top-level professional tennis matches. The first prediction held up well: a server's point-winning rate on the two directions was statistically indistinguishable — the signature of the indifference condition. The second failed: players **switched sides too often**, producing significant negative serial correlation. It is a precise failure: humans know they should mix, but they do not know that genuine randomness produces runs of the same side.

**Palacios-Huerta, “Professionals Play Minimax” (2003, Review of Economic Studies)** analysed roughly 1,400 penalty kicks from European professional leagues. Kickers' and keepers' observed left/right frequencies were very close to the equilibrium predictions (numbers of just the 38% / 42% kind used in this lesson); scoring rates were statistically equal across sides; and — unlike the tennis players — most kickers' and keepers' sequences **passed** tests of serial independence. Penalty takers seem to be better random-number generators than servers; one plausible reason is that penalties are weeks apart while serves are seconds apart, and memory has less room to interfere.

**Chiappori, Levitt and Groseclose (2002, American Economic Review)** ran a more careful test on about 460 penalties from the French and Italian leagues. Players differ in ability, and pooling heterogeneous players can manufacture spurious patterns, so they designed tests robust to heterogeneity. The conclusion held: the data are consistent with mixed-strategy equilibrium.

Now **steelman the critics.** In the laboratory the story has long been different. O'Neill (1987) ran the first experiment designed specifically to test minimax and it initially looked like a success — but Brown and Rosenthal's 1990 re-analysis found clear serial dependence in subjects' choices. Rapoport and Budescu (1992) showed directly that people asked to “be random” systematically **over-alternate** and avoid runs, and are therefore predictable. Worse, laboratory subjects' frequencies often miss the equilibrium predictions too, and sometimes respond to payoff changes in the wrong direction — the phenomena that quantal response equilibrium and level-k reasoning in [[level-k|Stage 9.3]] were built to explain. Palacios-Huerta and Volij (2008) brought professional footballers into the lab and found they played close to minimax even in abstract zero-sum games; but Levitt, List and Reiley (2010) ran similar experiments with professional poker and soccer players and **failed to replicate** the result — expertise does not seem to transfer automatically from the pitch to an abstract task.

The honest summary: **the theory predicts well in high-stakes, highly repeated arenas with experienced players, and poorly in low-stakes, unfamiliar laboratory tasks.** And the failures have a regular shape — humans are bad at serial independence. That is the problem [[does-anyone-play-nash|Stage 13.1]] confronts head-on, and it is one doorway into [[ai-agents-players|Stage 19.1]]: algorithms do not have this defect.

### ④ What a mixed strategy “is”: four interpretations and cardinal payoffs

What does “38% left” actually mean? Is the player rolling dice in his head? Game theorists argued about this for decades. Four main interpretations give the same numbers but describe different things.

**Interpretation one: literal randomization.** The player really uses a randomizing device — a glance at the second hand of a watch, a coin, a cryptographic random-number generator — and follows it. In security, auditing and cryptography this is exactly what happens, and it has to (see ⑤).

**Interpretation two: population frequencies.** No individual randomizes at all; the population simply contains 38% “left-footers” and 62% “right-footers,” and the keeper faces the population. This is the reading of evolutionary game theory in [[evolutionary-games|Stage 3.5]]: a mixed equilibrium is the stable share of types in a population, not the psychology of any one player. Maynard Smith's 1982 hawk–dove game is solved exactly this way.

**Interpretation three: Harsanyi's purification (1973).** Harsanyi offered the deepest interpretation. Every player's payoffs carry small **private perturbations** known only to him — today's turf, an old ankle injury, this moment's confidence. Given that private information each player is actually playing a **pure strategy** (good day, kick left), but from outside the opponent can only see a probability distribution. Harsanyi proved that as the perturbations shrink to zero, the frequencies of these pure-strategy Bayesian equilibria converge exactly to the mixed-strategy equilibrium. A mixed strategy is not “uncertain behaviour”; it is *the opponent's uncertainty about you*. This is a direct application of the Bayesian games of [[bayesian-games|Stage 4.1]].

**Interpretation four: beliefs.** In the view of Aumann and Brandenburger (1995), a mixed strategy is the **opponent's belief** about you, and equilibrium is mutual consistency of beliefs — I believe you kick left 38% of the time, you believe I dive left 42% of the time, and each belief is reasonable from the other's side. On this reading nobody needs to randomize; they merely need to be unreadable.

All four interpretations share one requirement that matters for this course: **payoffs must be cardinal.** [[normal-form|Stage 1.1]] introduced von Neumann–Morgenstern utility. To compute the expected value of “1 with probability 0.58, 0 with probability 0.42” and compare it with another lottery, payoffs must be averageable — an ordering is not enough. Concretely: in the audit game of ⑤, if a fine of 40 *feels* like −60 to a risk-averse taxpayer rather than −40, the equilibrium audit probability moves from \(1/3\) to \(1/4\) — same ranking of outcomes, different equilibrium. This is also where prospect theory in [[prospect-theory|Stage 8.2]] challenges mixed strategies: if people perceive probabilities themselves in a distorted way (probability weighting), the arithmetic of the indifference condition has to be rewritten.

### ⑤ For founders and operators: spot checks, promotions, launch timing and security

The most valuable business use of mixed strategies runs the algorithm of ② in reverse: **you are not guessing how an opponent will randomize; you are designing a randomization that leaves the opponent nothing to gain.**

**Use one: spot checks and audits.** A marketplace wants to stop fake reviews, a company wants to check expense reports, a tax authority wants to check returns. Auditing everything is too expensive; auditing nothing gets you eaten alive. Solve it as a general-sum game. The taxpayer can cheat or file honestly; the auditor can audit or not. Cheating saves 20 in tax; if caught, the taxpayer repays it plus a fine of 40; an audit costs 10; an auditor who catches a cheat collects 20 back tax plus 40 fine minus 10 cost:

<table class="pm"><tr><th></th><th>Auditor: audit</th><th>Auditor: don't</th></tr><tr><th>Taxpayer: cheat</th><td><span class="p1">−40</span>, <span class="p2">50</span></td><td><span class="p1">20</span>, <span class="p2">−20</span></td></tr><tr><th>Taxpayer: honest</th><td><span class="p1">0</span>, <span class="p2">−10</span></td><td><span class="p1">0</span>, <span class="p2">0</span></td></tr></table>

First confirm there is no pure equilibrium: at (cheat, audit) the taxpayer wants to switch to honest; at (honest, audit) the auditor wants to save the cost and stop auditing; at (honest, don't) the taxpayer wants to cheat; at (cheat, don't) the auditor wants to audit — the circle again. Apply the indifference principle:

$$
\begin{aligned}
&\text{Auditor indifferent (in the cheating probability } p\text{):}\\
&\qquad 50p - 10(1 - p) = -20p \;\Longrightarrow\; p^{*} = 0.125\\
&\text{Taxpayer indifferent (in the audit probability } q\text{):}\\
&\qquad -40q + 20(1 - q) = 0 \;\Longrightarrow\; q^{*} = 1/3
\end{aligned}
$$

In equilibrium the auditor **randomly audits one return in three**, and the taxpayer cheats with probability 12.5%. Now look at two levers, both of which point the opposite way from intuition:

- **Want to audit less? Change the taxpayer's numbers.** Raise the fine from 40 to 100 and the taxpayer's indifference condition becomes \(-100q + 20(1 - q) = 0\), so \(q^{*} = 1/6\) — one return in six suffices. This is the core of Becker's 1968 economics of crime: **fines and audit probability are substitutes**, and heavy fines economize on expensive audits.
- **Want less cheating? Change the auditor's numbers.** The cheating probability \(p^{*}\) is set by the **auditor's** payoffs: \(p^{*} = \text{cost} \div (\text{back tax} + \text{fine} + \text{back tax})\). Cut the audit cost from 10 to 5 — say with an algorithmic pre-screen — and \(p^{*}\) falls to 6.25%; and notice that the equilibrium audit rate \(q^{*}\) does not move at all, still \(1/3\). **Cheaper audits reduce cheating, not auditing.**

The lesson for an operator is direct. If you want employees or merchants to find cheating not worth it, the dial to turn is the penalty *they* face; if you want fewer audits without more cheating, the dial is *your own* cost structure. Confusing the two levers is the most common design error in spot-check systems. [[moral-hazard|Stage 4.5]] places all this inside the principal–agent framework of monitoring.

**Use two: randomized promotions and pricing.** If two supermarkets (or two apps) both run their sale every Wednesday, customers and rivals alike can anticipate it. Varian's 1980 “A Model of Sales” shows that when some customers compare prices and some do not, the sellers' equilibrium pricing is a **mixed strategy** — random switching between a high price and a sale price, which is exactly the patternless discounting you see in stores. [[oligopoly-models|Stage 11.1]] on Bertrand competition takes this up, and [[dynamic-pricing|Stage 17.2]] on algorithmic pricing shows what it becomes when both sides are algorithms.

**Use three: the rhythm of launches and negotiations.** A startup that always ships the week before its rival's keynote will find the rival's keynote moving earlier. Being unpredictable in timing has strategic value on its own — but only in structures where the rival wants to mismatch you. In the coordination games of [[coordination-focal|Stage 2.2]], predictability is a virtue.

**Use four: security games.** Since 2007 Los Angeles International Airport has scheduled checkpoints and canine patrols with ARMOR, a system built by Milind Tambe's group at the University of Southern California. It models the schedule as a **Stackelberg security game**: the defender commits first to a randomized patrol distribution, and the attacker observes that distribution before choosing a target. The defender's optimal commitment is a mixed strategy, because any fixed schedule is routed around by an observer. The same framework was later used for Federal Air Marshal flight assignments and Coast Guard patrols. “Commit, then randomize” joins the sequential games of [[sequential-games|Stage 1.5]] to this lesson: **what you commit to can be a probability distribution.**

**The AI angle.** Every use above shares one bottleneck: people cannot randomize. Algorithms have no such bottleneck — they can draw genuine random numbers, execute 0.383 precisely rather than “a bit over a third,” and leave no sequential pattern across a million repetitions. Libratus in 2017 and Pluribus in 2019 beat top professionals at no-limit Texas hold'em precisely by playing near-equilibrium mixed strategies in an imperfect-information game. When the AI agents of [[ai-agents-players|Stage 19.1]] become the players in pricing, bidding and negotiation, the critique in ③ — humans fail serial independence — simply disappears, and equilibrium predictions get *better*, which is both an opportunity and a new adversarial front. Random block-proposer selection in blockchain consensus ([[consensus-as-game|Stage 18.1]]) is the same idea — “make the attacker unable to predict” — written into code.

### ⑥ Common errors: indecision, fifty-fifty, and whose indifference it is

**Error one: “Mixing means being indecisive.”** The opposite. A mixed strategy is a decision precise to three decimal places: “I kick left with probability 0.383.” The indecisive player gets read (nerves make him go right); the player executing a mixed strategy makes himself *deliberately* unreadable. The military calls it unpredictability, security calls it randomization; it is a discipline, not a hesitation.

**Error two: “A mixed equilibrium is always 50/50.”** Only in symmetric matching pennies. The penalty matrix gives 38/62 and 42/58; the audit game gives 12.5% and \(1/3\). Look again at the formula in ②: the probabilities are determined entirely by the four payoff numbers, and changing any one cell moves them. You can verify this by hand in the demo.

**Error three: mistaking your own indifference for the opponent's.** The most insidious error. Your \(p\) satisfies the **keeper's** indifference equation; your own indifference is the *result* of the keeper's \(q\). So the reasoning “my left foot is more accurate, so kick left more” is wrong in its very direction — it looks at your payoffs, when \(p\) is set by the opponent's. The “sharpen your left foot, kick left less” result in ② is the antidote.

**Error four: “Random means alternating.”** This is precisely the defect Walker and Wooders found: humans think randomness means “never the same side three times in a row.” In a genuinely independent sequence with \(p = 0.383\), three consecutive left kicks occur with probability \(0.383^{3} \approx 5.6\%\) — several times in a hundred kicks. Deliberately avoiding runs is itself an exploitable pattern.

**Error five: “Mixed strategies require players to actually roll dice, so nobody does it in reality.”** The four interpretations in ④ show that equilibrium frequencies can come from a population, from private information or from beliefs, with nobody's dice involved. But keep the reverse honesty too: when **one person** must do the randomizing — a guard, an auditor, an athlete — he will probably do it badly. Handing the randomization to a program is then a piece of mechanism design that costs almost nothing.

## @analogy
You play “which hand?” with your five-year-old: you hide a sweet in your left or right hand and she guesses; a right guess wins it for her, a wrong guess keeps it for you. For three rounds you hide it on the left, and in round four she points left without hesitating. You switch to alternating; two rounds later she has that too. Finally it dawns on you: **as long as I have a rule, she wins.** So you sneak a glance at the second hand of your watch — odd, left; even, right. She never again guesses right more than half the time.

Now change the game. Your left hand is much bigger than your right, so even when she guesses left correctly, half the time she can't see the sweet and can't grab it. Intuition says: hide it on the left more. But you work it out — her expected haul from guessing left has dropped, so she'll guess right more often; and to keep her *indifferent* between the two hands you actually have to hide it on the left a little **less**, so that guessing right doesn't pay for her either. Your big hand changed *her* arithmetic, and her arithmetic changed your probability.

One last thing. You thought “just hiding it wherever” was random enough, but the next day your daughter tells you: “Daddy, you never use the same hand three times in a row.” She is right. People do not randomize; they merely avoid repeating. That is why you needed the second hand of the watch. Tax authorities, airport security and a marketplace's fraud team use the same second hand — it is just a program now.

## @misconceptions
- **“Mixed strategies are a theorist's toy; nobody really randomizes penalty kicks.”** — Palacios-Huerta's 2003 study of roughly 1,400 professional penalties found kickers' and keepers' left/right frequencies close to the equilibrium prediction, equal scoring rates across sides, and sequences that passed independence tests. The theory predicts well in high-stakes, experienced arenas; where it predicts badly (novices in the lab) the failure has a regular shape — humans are poor at serial independence.
- **“My right foot is more accurate, so in equilibrium I should kick right more; whichever foot I train, I should use more.”** — Your probability is not set by your strengths but by the condition “make the keeper indifferent.” Raise the “kick left, keeper dives right” cell from 0.95 to 1.00 and the equilibrium kick-left probability falls from 0.383 to 0.354, because the keeper dives left more and you must keep him indifferent. Which cell you improve determines the direction, and only the calculation tells you.
- **“A mixed-strategy equilibrium means half on each option.”** — Only in perfectly symmetric games. The penalty matrix gives 38/62 and 42/58; the audit game gives 12.5% cheating and \(1/3\) auditing. The probabilities are determined by the four payoff numbers and move whenever any cell changes — so “fifty-fifty” is usually wrong, and wrong in a way the opponent can exploit.
- **“To reduce cheating, raise the audit rate.”** — In the mixed equilibrium, the cheating probability is set by the **auditor's own** payoffs (cheaper audits and larger recoveries mean less cheating), while the audit rate is set by the **cheater's** payoffs (heavier fines mean fewer audits are needed). To cut cheating, change your own cost structure; to audit less, change the other side's penalties. Swapping the two levers is the commonest design error in spot-check systems.
- **“Random means never repeating — for instance, never the same side three times running.”** — The reverse: deliberately avoiding runs is an exploitable pattern, and it is exactly the over-switching Walker and Wooders found in Wimbledon serves. Kicking left with probability 0.383, three lefts in a row occur about 5.6% of the time — several times per hundred kicks. Genuine randomness permits runs; indeed it guarantees them.

## @quiz
1. A zero-sum game: A and B simultaneously show heads or tails. If both show heads, A wins 3; if both show tails, A wins 1; if they differ, B wins 1. What probability does A put on heads in equilibrium?
   - [ ] \(1/2\), because randomizing means half and half
   - [ ] \(2/3\), because heads wins more and should be used more
   - [x] \(1/3\), from B's indifference condition
   - [ ] \(3/4\)
   > Let A play heads with probability \(p\). B's payoff from heads is \(-3p + 1 \cdot (1 - p) = 1 - 4p\); from tails it is \(p - (1 - p) = 2p - 1\). Setting them equal: \(1 - 4p = 2p - 1\), so **\(p = 1/3\)**. Heads wins more, yet A plays it *less* — because a big win on heads means B works harder to avoid it, and A must keep B indifferent between his two options.

2. Penalty matrix (scoring rates): left/left 0.58, left/right 0.95, right/left 0.93, right/right 0.70. The kicker drills the “kick left, keeper dives right” cell up to 1.00. How does the equilibrium change?
   - [ ] The kicker goes left more, because the left is more accurate
   - [x] The kicker goes left less, the keeper dives left more, and the scoring rate rises
   - [ ] Neither probability changes, because the keeper's ability is unchanged
   - [ ] The keeper dives left less, because a left dive is now harder to save
   > The keeper's indifference condition becomes \(0.58p + 0.93(1 - p) = 1.00p + 0.70(1 - p)\), giving \(p^{*} \approx 0.354\) (was 0.383): the kicker goes left **less**. The kicker's indifference condition gives \(q^{*} \approx 0.462\) (was 0.417): the keeper dives left **more**. The equilibrium scoring rate rises from about 0.796 to about 0.806. Your improvement changes the opponent's arithmetic, and through it, your own probabilities.

3. Audit game: cheating saves 20, the fine if caught is 40, an audit costs 10; the equilibrium audit rate is \(1/3\) and the cheating rate 12.5%. The fine is raised to 100, everything else unchanged. What happens?
   - [x] The audit rate falls to \(1/6\) and the cheating rate also falls
   - [ ] The audit rate rises, because heavier fines make auditing more worthwhile
   - [ ] The audit rate is unchanged; only the cheating rate falls
   - [ ] The cheating rate rises, because taxpayers become more aggressive
   > The audit rate is set by the taxpayer's indifference: \(-100q + 20(1 - q) = 0\), so **\(q^{*} = 1/6\)**. The cheating rate is set by the auditor's indifference: catching a cheat now yields \(20 + 100 - 10 = 110\), so \(110p - 10(1 - p) = -20p\) gives \(p^{*} = 1/14 \approx 7\%\). Fines and audits are substitutes (Becker 1968): the heavy fine economizes on costly audits, and because the fine also enters the auditor's payoff, cheating falls too.

4. Which statement best summarizes Palacios-Huerta's 2003 findings on professional penalty kicks?
   - [ ] Professionals always kick to their strong side, contradicting the theory
   - [ ] Players' left/right frequencies are fifty-fifty, showing they flip coins
   - [ ] Players behave closer to the theory in the laboratory than on the pitch
   - [x] Scoring rates are equal across sides, frequencies are near the equilibrium prediction, and sequences pass independence tests
   > Those three are exactly the falsifiable predictions of a mixed-strategy equilibrium: **equal expected payoff on every pure strategy used, frequencies near \(p^{*}/q^{*}\), and serially independent choices.** Roughly 1,400 professional penalties passed all three. Wimbledon serves (Walker and Wooders 2001) passed the first two but showed over-switching; laboratory novices often fail all three.

5. What does Harsanyi's 1973 “purification” theorem say?
   - [ ] With enough repetition, players learn to randomize genuinely
   - [ ] In zero-sum games, mixed-strategy equilibrium coincides with minimax
   - [x] When each player's payoffs carry small private perturbations, each plays a pure strategy, yet from outside it looks like mixing, and the frequencies converge to the mixed equilibrium
   - [ ] The shares of types in a population evolve to the mixed-equilibrium frequencies
   > The heart of purification is **private information**: turf, injuries, today's form are small perturbations that give each player a definite optimal pure strategy at each moment, but the opponent cannot see the perturbation and sees only a distribution. Harsanyi proved that these Bayesian equilibria converge to the mixed equilibrium as the perturbations vanish. Option D is the evolutionary interpretation ([[evolutionary-games|Stage 3.5]]), option B is von Neumann's theorem, and option A contradicts the evidence.

## @further
- [Palacios-Huerta (2003), “Professionals Play Minimax,” Review of Economic Studies — the original study of professional penalty kicks and minimax](https://doi.org/10.1111/1467-937X.00249)
- [Walker & Wooders (2001), “Minimax Play at Wimbledon,” American Economic Review — testing equilibrium in tennis serves](https://www.aeaweb.org/articles?id=10.1257/aer.91.5.1521)
- [Chiappori, Levitt & Groseclose (2002), “Testing Mixed-Strategy Equilibria When Players Are Heterogeneous,” AER — a heterogeneity-robust test on penalty kicks](https://www.aeaweb.org/articles?id=10.1257/00028280260344678)
- [Harsanyi (1973), “Games with Randomly Disturbed Payoffs,” International Journal of Game Theory — the purification interpretation of mixed strategies](https://doi.org/10.1007/BF01737554)
- [Stanford Encyclopedia of Philosophy: Game Theory (a survey including mixed strategies and the interpretations of equilibrium)](https://plato.stanford.edu/entries/game-theory/)
