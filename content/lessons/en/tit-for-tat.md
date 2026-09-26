---
id: tit-for-tat
prereqs: folk-theorem
demo: axelrod-tournament
---

# Tit for Tat: Axelrod's Tournament & the Evolution of Cooperation

## @hook
In 1980 the political scientist Robert Axelrod invited game theorists to submit computer programs to play the repeated prisoner's dilemma against one another, round-robin. The winner was the shortest entry: **cooperate first, then do whatever the other player did last round** — tit for tat. It never beat a single opponent in a single match, yet it won the tournament; 62 programs came back to dethrone it, and it won again. Axelrod distilled four properties: **nice, retaliatory, forgiving, clear**. This lesson shows why it wins, exactly when it loses (noise, collusion, a different pool of opponents), and how founders turn reciprocity into supplier terms, refund rules, rate limits and negotiating posture.

## @intuition
[[folk-theorem|Stage 3.1]] proved that when a game repeats and players are patient enough, cooperation **can** be an equilibrium. But the folk theorem hands you an almost infinite menu — perpetual defection is an equilibrium too, and so is taking turns being the sucker. It does not tell you: **in a real, messy world, where do people actually end up? Which strategies survive?**

In 1979 Robert Axelrod, a political scientist at the University of Michigan, tried a blunt approach: instead of deriving a formula, hold a contest. He asked colleagues across disciplines to submit programs to play the repeated prisoner's dilemma against one another, roughly 200 rounds per match, with the familiar payoffs 3/0/5/1; every program could see the full history of the match and compute anything it liked.

Fourteen programs arrived. Some carried hidden tricks — cooperate for a while to build trust, then defect quietly; others fitted statistical models to guess the opponent's “type.” The winner was a **four-line program** from Anatol Rapoport, a psychologist at the University of Toronto: cooperate in round one; in every later round, copy what the opponent did last round. If you cooperate, I cooperate. If you defect, I defect once. If you come back, I come back at once. Tit for tat.

Axelrod published every program and ran a second tournament. This time 62 programs came in from six countries, many engineered specifically to beat the champion. **Tit for tat won again.**

What is strange about this? Tit for tat never “wins” a match: it cooperates first, so against a defector it eats one loss up front, and it never defects on its own initiative, so it can at best tie. How does a strategy that never wins a match win a tournament? Because **a tournament is not scored by who beat whom; it is scored by total points.** Tit for tat and every opponent willing to cooperate collect 3 and 3, round after round, for 200 rounds. Defectors meeting defectors collect 1 and 1. Tit for tat wins not by hurting anyone but by **turning everyone around it into a cooperator**.

Axelrod extracted four properties from the winners: **nice** (never defect first), **retaliatory** (answer a defection at once), **forgiving** (once the other side returns, let it go), and **clear** (simple enough to decode in a round or two).

The most valuable part of this lesson is the second half: the conditions under which this champion loses. Add **noise** — a slip, a garbled message, a misread — and two tit-for-tat players fall into endless mutual retaliation; more generous rules, “contrite” rules and win-stay-lose-shift displace it. Allow **collusion** — at the 2004 anniversary tournament, a University of Southampton team entered dozens of programs that recognised each other through an opening handshake and fed points to one another — and tit for tat is pushed off the podium. Change the **pool** — fill it with unconditional cooperators — and the winner can even be always-defect. So the thing to remember is not “tit for tat is optimal” but: **where many people are willing to cooperate, mistakes are rare and interactions continue, a nice–retaliatory–forgiving–clear strategy wins, and makes that world more cooperative in the process.**

**In this lesson we break it into six pieces:**

- **① The tournaments: 15 programs, 200 rounds, and four lines of code that won twice**
- **② Why a strategy that never wins a match wins the tournament: three ledgers**
- **③ Ecology and evolution: who can invade whom — the Axelrod–Hamilton condition**
- **④ Noise changes everything: echo wars, generosity, contrition, Pavlov, and the 2004 collusion**
- **⑤ The critics' strongest case: pool-dependence, not an ESS, not subgame perfect, and humans don't play it**
- **⑥ Tit for tat for founders: reciprocity written as policy, and a four-line checklist**

## @mechanics
### ① The tournaments: 15 programs, 200 rounds, and four lines of code that won twice

Axelrod published two papers in the Journal of Conflict Resolution in 1980 (“Effective Choice in the Prisoner's Dilemma” and “More Effective Choice in the Prisoner's Dilemma”) and expanded them into The Evolution of Cooperation in 1984. First tournament: 14 submitted programs plus RANDOM, 15 in all, played **round-robin** — each against every other and against a copy of itself, 200 rounds per match. The payoffs are the table from [[prisoners-dilemma|Stage 2.1]]:

<table class="pm"><tr><th></th><th>They: Cooperate</th><th>They: Defect</th></tr><tr><th>I: Cooperate</th><td>R = 3</td><td>S = 0</td></tr><tr><th>I: Defect</th><td>T = 5</td><td>P = 1</td></tr></table>

Over 200 rounds, two cooperators collect 600 each, two defectors 200 each, and a player who exploits a sucker the whole way collects at most 1,000. The second tournament changed one detail: instead of a fixed 200 rounds, each match ended after every round with probability about 0.3%, for an expected length near 200 — closing the hole from [[folk-theorem|Stage 3.1]], where **a known last round lets backward induction unravel cooperation all the way back to round one.**

Tit for tat needs one round of memory, yet it is a complete strategy in the sense of [[normal-form|Stage 1.1]]: it specifies an action after every possible history. Combing through both scoreboards, Axelrod found that the high finishers shared four properties:

- **Nice**: never the first to defect. The top eight in both tournaments were all nice; the bottom was almost entirely not.
- **Retaliatory**: answer a defection at once. A nice strategy that never retaliates gets milked by probers.
- **Forgiving**: once the other side returns, let bygones be bygones. Grim trigger (one defection, then defect forever) finished well below tit for tat — it paid for one provocation with the rest of the match.
- **Clear**: simple enough to decode within a round or two. Programs that fitted elaborate models of the opponent left their opponents baffled, and baffled opponents stop cooperating.

### ② Why a strategy that never wins a match wins the tournament: three ledgers

**First ledger: tit for tat against three opponents, 200 rounds each.** Against always-defect (ALL-D): in round 1 I cooperate and he defects, 0 for me and 5 for him; for the remaining 199 rounds we both defect for 1 each. Totals **199 to 204 — I lose the match by 5.** Against always-cooperate (ALL-C): cooperation throughout, 600 to 600. Against another tit for tat: again 600 to 600. Tit for tat never defects on a player who is cooperating, so it can never be ahead in any match; the most it can lose is \(T - S = 5\), the one loss it eats up front. **It is a strategy that never wins.**

**Second ledger: a five-strategy round robin.** Take a small pool: ALL-C, ALL-D, tit for tat, grim trigger (defect forever after one defection), and a “Tester” (defect in round 1; if the opponent retaliates in round 2, apologise from round 3 and play tit for tat thereafter; if the opponent does not retaliate, cooperate in rounds 2 and 3, then defect every other round). Every pair plays one 200-round match, including against a copy of itself:

<table class="pm"><tr><th>Row: my score</th><th>vs ALL-C</th><th>vs ALL-D</th><th>vs TFT</th><th>vs Grim</th><th>vs Tester</th><th>Total</th></tr><tr><th>ALL-C</th><td>600</td><td>0</td><td>600</td><td>600</td><td>300</td><td>2100</td></tr><tr><th>ALL-D</th><td>1000</td><td>200</td><td>204</td><td>204</td><td>208</td><td>1816</td></tr><tr><th>TFT</th><td>600</td><td>199</td><td>600</td><td>600</td><td>599</td><td class="hl">2598</td></tr><tr><th>Grim</th><td>600</td><td>199</td><td>600</td><td>600</td><td>207</td><td>2206</td></tr><tr><th>Tester</th><td>800</td><td>198</td><td>599</td><td>202</td><td>400</td><td>2199</td></tr></table>

Look at the decisive cells. Tit for tat against Tester: exploited in round 1 (0 to 5), retaliates in round 2 (5 to 0), Tester apologises in round 3, and the remaining 198 rounds are 3 to 3 — 599 each. Grim against the same Tester: exploited in round 1, then defects forever; Tester apologises twice in vain, switches to defection, and both collect 1 for 197 rounds — Grim ends with 207. **Provoked once, the forgiving strategy earned 392 more points than the unforgiving one.** That is the price of the property called forgiveness.

Now ALL-D. It won every match it played (204 to 199 against tit for tat, 1,000 to 0 against ALL-C) and finished last with 1,816. It wins matches by dragging opponents down to 1 a round — which means it lives at 1 a round too: 200 against its own copy, where tit for tat collects 600. **Tournament arithmetic is addition, not subtraction** — your score is what you build with each partner, not what you take from each. That is what Axelrod's first piece of advice, “don't be envious,” means: beating your opponent by a few points in a match does nothing for your total.

**Third ledger: when does ALL-D win?** Shrink the pool to three — ALL-C, ALL-D, tit for tat — still with self-play. ALL-D: \(1{,}000 + 200 + 204 = 1{,}404\). Tit for tat: \(600 + 199 + 600 = 1{,}399\). ALL-C: 1,200. **ALL-D wins.** An unconditional cooperator is a machine that hands defectors 1,000 points, while tit for tat takes only 600 from it. This is not a counterexample; it is the lesson's most important footnote: **no strategy is best against every pool; tit for tat wins in a pool with enough players who are willing to cooperate and willing to retaliate.** Part ⑤ returns to this formally.

### ③ Ecology and evolution: who can invade whom — the Axelrod–Hamilton condition

A tournament is played once. Axelrod then asked: let strategies **reproduce** in proportion to their scores — each strategy's share next generation equals its share of this generation's points — and where does the pool go? He called it the ecological tournament; it is an intuitive version of the replicator dynamics of [[evolutionary-games|Stage 3.5]].

Run it on the five-strategy pool from part ②, starting at 20% each. Tit for tat's share rises; ALL-D's falls. The interesting dynamics are one level down: ALL-D's points come from milking ALL-C (1,000 a match); as unconditional cooperators dwindle, its food runs out and its share collapses, leaving a pool of nice, retaliatory strategies collecting 600 from one another, in which ALL-D earns barely 200. In Axelrod's simulation tit for tat was the largest population after roughly 1,000 generations. **Evolution requires nobody to understand game theory** — strategies do not think or anticipate; the ones that score more simply copy themselves more.

The harder question runs the other way: can tit for tat break into a world that is entirely ALL-D? Axelrod and the evolutionary biologist William Hamilton answered it in Science in 1981. Let \(w\) be the probability that another round follows (this is the discount factor \(\delta\) of [[folk-theorem|Stage 3.1]]), and let \(p\) be the fraction of a tit-for-tat player's interactions that are with other tit-for-tat players — its degree of **clustering**:

$$
\begin{aligned}
&\text{A lone TFT in an ALL-D world earns: } S + \frac{wP}{1-w}\\
&\text{A clustered TFT expects:}\\
&\qquad p \cdot \frac{R}{1-w} + (1-p)\cdot\left[S + \frac{wP}{1-w}\right]\\
&\text{A native ALL-D earns: } \frac{P}{1-w}\\
&\text{Invasion condition:}\\
&\qquad p > \frac{(P-S)(1-w)}{R - wP - S(1-w)}
\end{aligned}
$$

With 3/0/5/1 and \(w = 0.9\): \(R/(1 - w) = 30\), \(S + wP/(1 - w) = 9\), \(P/(1 - w) = 10\). The condition is \(30p + 9(1 - p) > 10\), i.e. **\(p > 1/21 \approx 4.8\%\)**. If about 5% of a tit-for-tat player's interactions are with its own kind, a small cluster gains a foothold in an ocean of defectors and then snowballs. At \(w = 0.5\) the threshold rises to 20%; at \(w = 0.99\) it falls to 0.5%. **The longer the shadow of the future, the less clustering you need.**

The other direction: a lone ALL-D entering a tit-for-tat world earns \(5 + w \cdot 1/(1 - w)\) per match while the natives earn \(3/(1 - w)\) from each other — 14 against 30 at \(w = 0.9\); it cannot get in. Axelrod called this **collective stability**: whenever \(w \ge \max[(T - R)/(T - P),\ (T - R)/(R - S)] = \max(0.5, 2/3) = 2/3\), tit for tat repels both ALL-D and the “defect one round, cooperate one round” alternator. The evolution of cooperation thus runs on an asymmetry: **nice strategies can invade defectors in clusters, but defectors cannot invade nice strategies one at a time.** Kinship, locality and the ability to recognise each other are all machines for producing \(p\) — and so is a startup's early community.

### ④ Noise changes everything: echo wars, generosity, contrition, Pavlov, and the 2004 collusion

So far every program has observed its opponent's move perfectly. Reality does not: was the supplier's late shipment deliberate or a port strike? Add a little noise to tit for tat — in each round, with probability \(\varepsilon\), a player who meant to cooperate defects by mistake — and the champion shows its soft spot.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">One slip, two fates: the 10 rounds after A defects by mistake in round 4</text><text x="120" y="44" font-size="11.5" font-weight="700" fill="var(--red)">Tit for tat vs tit for tat: echoing retaliation, taking turns as the sucker (2.5 per round)</text><text y="60" font-size="10" fill="var(--muted)" text-anchor="middle"><tspan x="142">1</tspan><tspan x="190">2</tspan><tspan x="238">3</tspan><tspan x="286" fill="var(--orange-ink)" font-weight="700">4</tspan><tspan x="334">5</tspan><tspan x="382">6</tspan><tspan x="430">7</tspan><tspan x="478">8</tspan><tspan x="526">9</tspan><tspan x="574">10</tspan></text><text font-size="11" fill="var(--ink)" text-anchor="end"><tspan x="110" y="82">A</tspan><tspan x="110" y="108">B</tspan><tspan x="110" y="200">A</tspan><tspan x="110" y="226">B</tspan></text><text font-size="10" fill="var(--muted)" text-anchor="end"><tspan x="110" y="132">payoff</tspan><tspan x="110" y="250">payoff</tspan></text><path fill="var(--green-soft)" stroke="var(--green)" d="M120 66h44v22h-44z M168 66h44v22h-44z M216 66h44v22h-44z M312 66h44v22h-44z M408 66h44v22h-44z M504 66h44v22h-44z M120 92h44v22h-44z M168 92h44v22h-44z M216 92h44v22h-44z M264 92h44v22h-44z M360 92h44v22h-44z M456 92h44v22h-44z M552 92h44v22h-44z M120 184h44v22h-44z M168 184h44v22h-44z M216 184h44v22h-44z M360 184h44v22h-44z M408 184h44v22h-44z M456 184h44v22h-44z M504 184h44v22h-44z M552 184h44v22h-44z M120 210h44v22h-44z M168 210h44v22h-44z M216 210h44v22h-44z M264 210h44v22h-44z M360 210h44v22h-44z M408 210h44v22h-44z M456 210h44v22h-44z M504 210h44v22h-44z M552 210h44v22h-44z"/><path fill="var(--red-soft)" stroke="var(--red)" d="M360 66h44v22h-44z M456 66h44v22h-44z M552 66h44v22h-44z M312 92h44v22h-44z M408 92h44v22h-44z M504 92h44v22h-44z M312 184h44v22h-44z M312 210h44v22h-44z"/><path fill="var(--red-soft)" stroke="var(--orange)" stroke-width="2.5" d="M264 66h44v22h-44z M264 184h44v22h-44z"/><text y="132" font-size="10" fill="var(--muted)" text-anchor="middle"><tspan x="142">3,3</tspan><tspan x="190">3,3</tspan><tspan x="238">3,3</tspan><tspan x="286">5,0</tspan><tspan x="334">0,5</tspan><tspan x="382">5,0</tspan><tspan x="430">0,5</tspan><tspan x="478">5,0</tspan><tspan x="526">0,5</tspan><tspan x="574">5,0</tspan></text><text x="120" y="166" font-size="11.5" font-weight="700" fill="var(--green)">Pavlov vs Pavlov (win-stay, lose-shift): back to cooperation two rounds later</text><text y="250" font-size="10" fill="var(--muted)" text-anchor="middle"><tspan x="142">3,3</tspan><tspan x="190">3,3</tspan><tspan x="238">3,3</tspan><tspan x="286">5,0</tspan><tspan x="334">1,1</tspan><tspan x="382">3,3</tspan><tspan x="430">3,3</tspan><tspan x="478">3,3</tspan><tspan x="526">3,3</tspan><tspan x="574">3,3</tspan></text><path fill="var(--green-soft)" stroke="var(--green)" d="M120 276h14v12h-14z"/><path fill="var(--red-soft)" stroke="var(--red)" d="M190 276h14v12h-14z"/><path fill="var(--red-soft)" stroke="var(--orange)" stroke-width="2" d="M260 276h14v12h-14z"/><text y="286" font-size="10.5" fill="var(--muted)"><tspan x="140">cooperate</tspan><tspan x="210">defect</tspan><tspan x="280">mistake: meant to cooperate, defected by accident</tspan></text></svg><figcaption>Top: after one mistake in round 4, two tit-for-tat players fall into an “echo war” — A punishes B, B punishes A, someone scores 0 every round and the average drops from 3 to 2.5; a second mistake can lock them into 1,1 forever. Bottom: Pavlov looks only at its own last payoff — repeat after a 3 or 5, switch after a 0 or 1 — and the same slip heals itself in two rounds.</figcaption></figure>

**The arithmetic of the echo war.** At \(\varepsilon = 0.05\) there is roughly a 10% chance each round that one of the two players slips. Once two tit-for-tat players are trading retaliations, their average falls from 3 to 2.5; the next slip has a 50% chance of synchronising them into mutual defection (1 each) and a 50% chance of restoring cooperation. Over a long match they average only about 2.2–2.4 per round instead of 3. Tit for tat's retaliation and forgiveness are both too **exact** — one defection for one, so it can never absorb an accident.

Three repairs, each a one-line rule, each handling the same slip:

- **Generous tit for tat (GTFT)** — Nowak and Sigmund, Nature 1992: after the opponent defects, cooperate anyway with probability \(g\). With 3/0/5/1 the optimal generosity is \(g = \min[1 - (T - R)/(R - S),\ (R - P)/(T - P)] = \min(1/3, 1/2) =\) **\(1/3\)**. An echo war is broken within about 3 rounds on average; the cost is that against ALL-D it gives away \(S\) every third round.
- **Contrite tit for tat (CTFT)** — Sugden 1986, Boyd 1989: remember whether your own last defection deserved punishment. If I slipped, I accept one retaliation without hitting back: round 5, B punishes while A cooperates (0 to 5); round 6, both are back at 3,3. **Two-round recovery, and no concession to ALL-D** — it is generous only when the fault is its own. The premise is that I can recognise my own slips, i.e. the noise is in execution, not perception.
- **Pavlov / win-stay, lose-shift (WSLS)** — Nowak and Sigmund, Nature 1993: if last round paid \(R\) or \(T\), repeat your move; if it paid \(P\) or \(S\), switch. In the lower panel of the figure: round 4, A slips and earns 5 (stay: defect again), B earns 0 (shift: defect); round 5, both earn 1 (both shift: cooperate); round 6, back to 3,3. Pavlov also milks unconditional cooperators (once it earns \(T\) it keeps defecting), which is why it beats GTFT in noisy evolutionary simulations. Its weakness: **against ALL-D it “shifts” back into cooperation every other round**, handing over 0, 1, 0, 1 for an average of 0.5.

The three repairs differ — GTFT adds randomness, CTFT adds memory, Pavlov asks “what did I get?” instead of “what did he do?” — but share one idea: **leave retaliation some slack.**

**2004: collusion pushes tit for tat off the podium.** For the twentieth anniversary, Graham Kendall of the University of Nottingham and colleagues re-ran the tournament. A team from the University of Southampton entered about 60 programs that used a fixed opening sequence of cooperations and defections as a handshake; once two of them recognised each other, one became the master (defect always) and the other the slave (cooperate always), feeding every point upward, and against outsiders they defected. Southampton's programs took the top three places — **at the cost of their own slaves finishing last.** This is a failure not of tit for tat but of the format, which rewards the highest individual score and never penalises sacrificing teammates. For platform designers it is a lesson worth the price: **any mechanism that ranks by individual score can be broken by a colluding cluster, as long as participants can recognise one another and be cheaply replicated** — the prototype of the Sybil attack in [[dao-sybil|Stage 18.4]], and a relative of bid rigging in [[auctions-in-practice|Stage 6.6]].

### ⑤ The critics' strongest case: pool-dependence, not an ESS, not subgame perfect, and humans don't play it

“Tit for tat is the optimal strategy” is quoted far too often. Here are the four strongest objections, each stated at full strength, each answered in a sentence or two.

**Objection one: the winner depends on who enters.** The most powerful objection, and Axelrod made it first. In the three-strategy pool of part ②, ALL-D won; in a pool of generous tit-for-tat players, an occasional defector scores higher still. No strategy is optimal against every pool — it cannot be, because “best response” carries the words “to whom” inside it ([[nash-equilibrium|Stage 1.3]]). Reply: a tournament's value is not to crown a unique optimum but to reveal **which class of properties is robust across a wide pool of nice and nasty opponents.** The second tournament's entrants designed specifically against tit for tat, and it still won — evidence of robustness, not a proof of optimality.

**Objection two: tit for tat is not an evolutionarily stable strategy.** Boyd and Lorberbaum proved in Nature in 1987 that **no pure strategy is an ESS** in the repeated prisoner's dilemma ([[evolutionary-games|Stage 3.5]] defines the ESS). The logic: in a tit-for-tat population, “tit for two tats” or unconditional cooperators score exactly what the natives score and drift in; once they hold a share, a probing defector can milk them, and tit for tat cannot block this two-step invasion. Reply: the objection is correct; the typical picture in evolutionary simulations is a cycle — cooperators, then exploitation, then retaliators, then cooperation again — rather than a resting point. For a founder the cycle is a useful warning: **a community where everyone is nice spontaneously breeds members who never retaliate, and they attract exploiters.** Reputation systems ([[reputation-systems|Stage 17.1]]) exist to give retaliation institutional teeth.

**Objection three: tit for tat is not subgame perfect.** Apply the credibility test of [[sequential-games|Stage 1.5]]: once two tit-for-tat players enter an echo war, the rule tells B to retaliate; but if B cooperates instead, B eats one 0 and then both earn 3,3 forever. At \(\delta = 0.9\), retaliating is worth \(2.5/(1 - \delta) = 25\), swallowing the loss is worth \(0 + 3\delta/(1 - \delta) = 27\). **Off the equilibrium path, tit for tat does not prescribe a best response**, so its retaliation is not a fully credible threat. Reply: this is the theoretical basis for the three repairs of part ④, and a reminder that a tournament champion is an empirical fact, not an equilibrium theorem.

**Objection four: humans don't play it.** Laboratory repeated prisoner's dilemmas (Dal Bó 2005; Dal Bó and Fréchette 2011, and their 2018 survey) show cooperation rising with the discount factor but staying well below what two tit-for-tat players achieve together; the strategies estimated from human play are mostly a mix of ALL-D, tit for tat and grim trigger, with retaliation often excessive and forgiveness imprecise. Wedekind and Milinski found in 1996 that many subjects behaved more like Pavlov. Reply: these deviations are precisely the evidence [[reciprocity-trust|Stage 9.2]] and [[does-anyone-play-nash|Stage 13.1]] deal with head-on. Tit for tat is not a description of people but of **rules** — which rules survive in a messy pool — and that is more useful to a designer than to a forecaster.

One last word on “clear.” The accurate reading is not “simple” but **legible**: the opponent can infer your rule within a round or two, and so expects cooperation to pay and defection to cost. A strategy nobody can decode never earns cooperation. That is a design principle, and the rating rules of [[reputation-systems|Stage 17.1]] are built on it: **make the rule something the other side can read and compute.**

### ⑥ Tit for tat for founders: reciprocity written as policy, and a four-line checklist

Treat nice, retaliatory, forgiving and clear as four parameters, and almost every operating policy is a choice of values for them. What follows is a way of thinking and historical cases, not investment or legal advice.

**Suppliers and partners: “we mirror your terms.”** A hardware startup's default terms with a supplier: pay on time (nice); after one quality incident, the next batch is fully inspected and payment is delayed (retaliatory, in proportion to the incident); after two clean batches, inspection is waived again (forgiving — a value of \(g\)); the rule is written into the contract and explained in the first meeting (clear). The ledger: if you start **suspicious** — full inspection and withheld payment from day one — and the supplier is a conditional cooperator, you lose roughly the first two months of trust-building, about \(2 \times 2 = 4\) units of profit. If you start **nice** and the supplier is a cheat, you lose at most one round of \(S - P = -1\) before switching to retaliation. Starting nice has positive expected value whenever the probability that the counterpart is a cooperator exceeds \(1/(1 + 4) = 20\%\). **That is “don't defect first” as an expected-value calculation.**

**Refunds and moderation: explicit reciprocity rules.** A refund policy of “first time, no questions asked; second time, flagged; third time, evidence required” is generous tit for tat; “one violation, permanent ban” is grim trigger. In the numbers of part ②, grim trigger pays for one false positive with the user's entire future contribution (those 392 points); generosity pays for the occasional abuse with one \(S\). Moderation is never error-free (\(\varepsilon \ne 0\)), so generosity has the higher expected value — which is why mature platforms have almost all moved to graduated penalties.

**Rate limits and reputation decay: two encodings of the forgiveness parameter.** Exponential backoff in an API is “retaliate in proportion to the provocation” made concrete: exceed the limit once and wait 1 second; keep exceeding it and wait 2, 4, 8; stop, and the counter resets — that last clause is forgiveness. A rating system in which “a bad review loses half its weight after 90 days” is \(g\) written as a time constant. [[reputation-systems|Stage 17.1]] spells it out: **decay too slowly and one slip destroys a merchant (the echo war); decay too fast and cheats can offend on a schedule.**

**Platforms and developers: the price of one defection.** In 2023 Reddit and Twitter each drastically changed their API terms and many third-party apps shut down overnight — a platform's defection (taking \(T\)) on a years-long tacit deal of “free API in exchange for an ecosystem,” answered by developers with blackouts and migration. Whether it pays depends on the pool: the fewer alternatives developers have, the more easily the \(T\) is pocketed; the more alternatives exist, the more the platform has bought itself a long run at \(P\) ([[platform-competition|Stage 11.4]] redoes this ledger for two-sided markets).

**AI agents playing each other.** Having large language models play the repeated prisoner's dilemma against one another is an active research area ([[ai-agents-players|Stage 19.1]]). Early explorations — for example the 2023 preprint by Akata and co-authors — report that some models, once defected on, stop cooperating for a long time, more like grim trigger than tit for tat; results vary widely across models and prompts and the picture is still changing. The implication for a builder is clear even so: **when your pricing, procurement or customer service is delegated to agents, their forgiveness parameter is part of your product's behaviour** — it has to be set and tested explicitly, not left to the model's default temperament.

Finally, Axelrod's four pieces of advice to participants from The Evolution of Cooperation, usable as an operating checklist:

- **Don't be envious**: the target is your own total, not beating the opponent in any match — a strategy that never won a match won two tournaments.
- **Don't be the first to defect**: where interaction continues, starting nice beats probing in expectation.
- **Reciprocate both cooperation and defection**: retaliate promptly and proportionately, and stop the moment the other side returns.
- **Don't be too clever**: an opponent who cannot read your rule will not cooperate with it.

Remember the three premises on which all four rest: **the interaction repeats, defections are visible, and retaliation is proportionate.** Without them, tit for tat is just an honest player who gets taken.

## @analogy
Picture an old street with a dozen shops that deal with one another for years: lending tools, sharing stock, sending customers along. One shop's rule is “whoever you are, I'll help you the first time; if you helped me last time, I help you this time; if you stiffed me, I don't; if you help me again, all is forgotten.” This shop has never come out “on top” in any single relationship — it loses at most once to anyone who cheats it and never takes an extra point from anyone who helps it. Yet after a few years it has the best relationships and the steadiest trade on the street, because everyone learns the same thing: cooperating with it pays reliably, cheating it does not, and its rule can be figured out in three days.

The shop on the corner runs on “cheat me once and we're done.” It gets along with honest neighbours just as well, but streets have accidents — a late delivery, a message passed along wrong — and every year it falls out permanently with a shop or two; after ten years it has few friends left. A third shop's rule is “help everyone, never keep score,” and the street's two hustlers bleed it dry.

Then a group of out-of-towners opens a dozen shops at once. They recognise each other by a private signal, look after one another and are curt with everyone else — and that year the top three spots on the “most profitable shop” list are theirs. The street association changes the rules: it will look not only at who earns most but at whether your partners survive.

That street is Axelrod's tournament. Every policy your company sets for suppliers, users, platforms and developers is a rule posted on your own shop door — and on a street where you will live for a long time, **help first, retaliate in proportion, forgive at once, and put the rule where everyone can read it** earns more than any cleverness.

## @misconceptions
- **“Tit for tat is the optimal strategy for the repeated prisoner's dilemma.”** — No strategy is optimal against every pool. In the three-strategy pool of ALL-C, ALL-D and tit for tat, ALL-D's total (1,404) beats tit for tat's (1,399), because unconditional cooperators are its food. Axelrod's conclusion is that the properties nice, retaliatory, forgiving and clear are **robust across a wide range of pools** — not that any particular strategy is optimal.
- **“Tit for tat wins because it beats its opponents.”** — The opposite. It never defects first, so it can at best tie in any match and loses by 5 to ALL-D. It wins on total points: 3,3 every round with every willing cooperator, while defectors get only 1,1 from each other. Tournaments are addition, and “don't be envious” is Axelrod's first piece of advice.
- **“A little noise doesn't matter; tit for tat corrects itself.”** — After one slip, two tit-for-tat players enter an echo war (alternating 5,0 and 0,5, average down from 3 to 2.5), and the next slip has a 50% chance of locking them into permanent mutual defection. That is exactly why generous tit for tat (\(g \approx 1/3\)), contrite tit for tat and Pavlov exist — they leave retaliation some slack.
- **“The 2004 Southampton team proved colluding strategies beat tit for tat.”** — They proved that a **format which ranks by individual score** can be broken by clusters that recognise each other: their master programs took the top three places while their slave programs finished last, and the team's average was not high. It says nothing against tit for tat's properties, but a great deal to mechanism designers — it is the prototype of the Sybil attack in [[dao-sybil|Stage 18.4]].
- **“Tit for tat describes how people behave.”** — In laboratory repeated dilemmas, human cooperation stays below what two tit-for-tat players achieve; human retaliation is often excessive and forgiveness imprecise, and some experiments find people closer to Pavlov. Tit for tat is a conclusion about **rules** — which rules survive in a messy pool — and is more useful to someone designing policy than to someone predicting behaviour.

## @quiz
1. Tit for tat plays ALL-D for 200 rounds with payoffs 3/0/5/1. What are the two totals?
   - [ ] TFT 200, ALL-D 200
   - [x] TFT 199, ALL-D 204
   - [ ] TFT 0, ALL-D 1000
   - [ ] TFT 600, ALL-D 600
   > Round 1: TFT cooperates and ALL-D defects, 0 to 5. Rounds 2–200: mutual defection, 1 each for 199 rounds. Totals **199 to 204**. TFT loses the match, but only by \(T - S = 5\) — the largest margin it can ever lose by.

2. In the five-strategy round robin of part ②, grim trigger scores only 207 against Tester while tit for tat scores 599 against the same Tester. Which of Axelrod's properties accounts for the 392-point gap?
   - [ ] Nice — grim trigger defected first
   - [ ] Clear — grim trigger's rule is too complex
   - [x] Forgiving — after Tester apologised, grim trigger refused to let it go and dragged the remaining 197 rounds into 1,1
   - [ ] Retaliatory — grim trigger failed to punish promptly
   > Both are nice, both retaliate at once, both are simple. The difference lies entirely in what happens after the opponent returns: tit for tat resumes cooperation in round 3 and collects 198 rounds of 3,3; grim trigger defects forever and both are stuck at 1,1. **Forgiveness** is the property that caps the cost of one provocation at a round or two.

3. Under the Axelrod–Hamilton invasion condition (3/0/5/1, continuation probability \(w = 0.9\)), what fraction \(p\) of a tit-for-tat player's interactions must be with other tit-for-tat players for a small cluster to gain a foothold in an ALL-D world?
   - [x] About 4.8% (\(1/21\))
   - [ ] 50%
   - [ ] About 20%
   - [ ] Any \(p > 0\) will do
   > The condition is \(30p + 9(1 - p) > 10\), which gives **\(p > 1/21 \approx 4.8\%\)**. 20% is the threshold at \(w = 0.5\). The longer the shadow of the future (higher \(w\)), the less clustering is needed; at \(p = 0\) a lone TFT earns 9, below the native ALL-D's 10.

4. Two Pavlov (win-stay, lose-shift) players are cooperating and A defects by mistake in round 4. What happens in rounds 5 and 6?
   - [ ] Round 5: A cooperates and B defects; round 6: A defects and B cooperates; alternating forever
   - [x] Round 5: both defect (1 each); round 6: both return to cooperation (3 each)
   - [ ] Both defect forever from round 5
   - [ ] Both return to cooperation immediately in round 5
   > In round 4 A earned \(T = 5\) (a win, so stay: defect again) and B earned \(S = 0\) (a loss, so shift: defect). In round 5 both defect and earn \(P = 1\) (both lose, both shift: cooperate). Round 6 is back at 3,3. **Self-repair in two rounds**, where two tit-for-tat players would echo forever.

5. A platform replaces “one violation, permanent ban” with “first offence: warning; second: seven-day rate limit; 90 clean days: record cleared.” In this lesson's language, what did the change add?
   - [ ] The strength of retaliation
   - [ ] Niceness — the platform no longer defects first
   - [ ] The possibility of collusion
   - [x] Forgiveness — slack for the moderation error rate \(\varepsilon\), so one mistake does not destroy a long-term user
   > A permanent ban is grim trigger, and a single false positive costs the user's entire future contribution; graduated penalties plus a reset write the forgiveness parameter \(g\) as a time constant. With \(\varepsilon \ne 0\), forgiveness has the higher expected value — the same reason GTFT, contrite TFT and Pavlov displace tit for tat under noise.

## @further
- [Robert Axelrod, The Evolution of Cooperation (1984) — the two tournaments, the ecological simulation and the four pieces of advice](https://www.basicbooks.com/titles/robert-axelrod/the-evolution-of-cooperation/9780465005642/)
- [Axelrod & Hamilton (1981), “The Evolution of Cooperation”, Science — collective stability and the clustered-invasion condition](https://www.science.org/doi/10.1126/science.7466396)
- [Nowak & Sigmund (1993), “A strategy of win-stay, lose-shift that outperforms tit-for-tat”, Nature — Pavlov displaces tit for tat under noise](https://www.nature.com/articles/364056a0)
- [Stanford Encyclopedia of Philosophy: Prisoner's Dilemma — authoritative survey covering Axelrod's tournaments, noise and evolutionary stability](https://plato.stanford.edu/entries/prisoner-dilemma/)
- [Dal Bó & Fréchette (2018), “On the Determinants of Cooperation in Infinitely Repeated Games: A Survey”, JEL — how real people play the repeated dilemma in the lab](https://www.aeaweb.org/articles?id=10.1257/jel.20160980)
