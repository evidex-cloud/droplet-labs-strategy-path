export default {
  id: "tournaments",
  stage: 10,
  order: 2,
  title: "Tournaments & Relative Performance: Why Promotion Works like an Auction",
  difficulty: "systems",
  prereqs: ["optimal-contracts", "four-auctions"],

  oneLiner:
    "Most companies don't pay you for how much you produced. They pay you for where you *ranked* against your peers: the promotion, the bonus slot, the top 10% of the sales board. Contracts that **pay by rank** are called tournaments, and in 1981 Lazear and Rosen proved something surprising: using only the cheapest information there is — who did better — a tournament can extract exactly the effort an optimal piece rate would, and **what drives effort is not the size of the prize but the gap between first and second place**. The same equation predicts the dark side: widen the gap and you also buy more sabotage, more collusion, more desperate gambling. Deeper still, write a contest down as a game and it turns out to be an **all-pay auction** — everyone bids (effort), only one wins — which tells you, for any leaderboard, hackathon, promotion ladder or AI benchmark, how much of the effort is real and how much is simply burned.",

  intuition: `
Suppose you run a 30-person startup with two salespeople, Zhang and Li, and you want them to hustle. Stage 10.1 taught you to write an incentive contract: a commission on every deal. Three problems show up almost immediately.

First, **deals don't depend only on effort**. This quarter every big customer froze its budget and both closed half of what they expected — the commission punished both for something unrelated to how hard they worked. Second, **you can't measure output as precisely as you pretend**. Was that account won by Zhang or by the marketing campaign? Every attempt at “precise” measurement becomes a negotiation. Third, **you can't keep your own promises**. You said “10% on every deal”; Zhang landed a huge one; next year the rate quietly became 6%. Stage 4.5 called this the ratchet effect, and it means everyone holds back from day one.

So you try something else: **“Whoever closes more by December becomes Director of Sales at 400k. The other stays where they are, at 250k.”** Notice three features of that sentence. You only need to know **who did better**, not by how much. When the market freezes, both suffer together and **the ranking is unaffected**. And 400k and 250k are **fixed in advance** — you couldn't renege if you wanted to, because there is one slot and somebody has to get it.

That is a **tournament**: pay by rank instead of by output. In 1981 Edward Lazear and Sherwin Rosen published “Rank-Order Tournaments as Optimum Labor Contracts” in the Journal of Political Economy and showed something unexpected: **set the gap between the winner's and the loser's pay correctly, and a tournament induces exactly the effort an optimal piece rate would.** And what moves effort is not “how much you earn after the promotion” but “how much more you earn if promoted than if not” — the **prize spread** (W1 − W2), not the prize level. It rhymes with the auctions of Stage 6.1: there bids, here effort, are driven by the gap between winning and losing.

Once you see the structure, it is everywhere: law-firm “up or out,” the pay gap between a CEO and her vice presidents, golf purses, contract chicken farmers paid on how their birds compare with their neighbors', Kaggle, the Netflix Prize, hackathons, accelerator admissions — even the AI model leaderboards of Stage 19.1, a rank-order contest every lab is playing whether it wants to or not.

The same mathematics explains why tournaments break. There are two ways to win a race — run faster, or trip the other runner — and **the incentive to sabotage grows with the spread too**. Contestants can quietly agree not to try (collusion). Whoever is behind has a reason to gamble. If one contestant is visibly stronger, both slack off. And the “best salesperson” the tournament selects is not necessarily the best manager: the Peter principle, which a 2019 study of more than 50,000 salespeople found in the data.

One level deeper: written as a game, a contest is an **all-pay auction**. Everyone pays their bid (effort), the bids are sunk, and only one contestant takes the prize. Tullock's rent-seeking model of 1980 produces an uncomfortable number: two contestants fighting for a prize worth V each spend V/4 in equilibrium, so **half the prize's value goes up in smoke**; add more contestants and the share burned approaches 100%. That is why open contests need entry limits, and why the rent-seeking of Stage 12.4 is a social loss.

**In this lesson we break it into six pieces:**

- **① Paying by rank: the Lazear–Rosen model and the optimal spread**
- **② Why tournaments work: ordinal information, filtering common shocks, commitment — and Rosen's convex prizes**
- **③ The dark side: sabotage, collusion, gambling, giving up and the Peter principle**
- **④ Contests as all-pay auctions: Tullock, dissipation and the over-entry problem**
- **⑤ Evidence: golf, chickens, executive pay and the lab**
- **⑥ Designing tournaments as a founder: leaderboards, hackathons, promotion ladders and AI benchmarks**
`,

  mechanics: `
### ① Paying by rank: the Lazear–Rosen model and the optimal spread

Write the story as a game. Two workers i = 1, 2 each choose effort e_i. Output is effort plus noise:

$$ q_i = e_i + ε_i, with ε_i ~ N(0, σ²), independent across workers
$$ The higher output wins W1 (the winner's prize); the other gets W2 (the loser's prize), W1 > W2
$$ Effort costs c(e), increasing and convex; here c(e) = k·e²/2

Worker 1's expected payoff is

$$ U_1 = P(win)·W1 + (1 − P(win))·W2 − c(e_1) = W2 + P(win)·(W1 − W2) − c(e_1)

The second way of writing it already gives the game away: **W2 is yours for showing up; only the spread (W1 − W2) motivates anything.** What is P(win)? Worker 1 wins when e_1 + ε_1 > e_2 + ε_2, i.e. when ε_2 − ε_1 < e_1 − e_2. Call ξ = ε_2 − ε_1; it is distributed N(0, 2σ²) with density g and CDF G, so P(win) = G(e_1 − e_2). Differentiate with respect to e_1 and the first-order condition is

$$ (W1 − W2)·g(e_1 − e_2) = c′(e_1)

The left side is the **marginal benefit** of one more unit of effort: the spread times the probability density that this unit is exactly the one that tips the ranking. The right side is marginal cost. In a symmetric equilibrium e_1 = e_2, so the density is evaluated at zero:

$$ e* solves (W1 − W2)·g(0) = c′(e*), where g(0) = 1 / (2σ√π)

Three things to read off: **a wider spread means more effort**; **more noise (bigger σ) means smaller g(0) and less effort** — the more a contest resembles a lottery, the less anyone bothers; and **only the spread enters, never the level of pay.**

Now put numbers in. Each unit of output is worth p = 100. Effort costs c(e) = 5e² (so k = 10 and marginal cost is 10e). Noise σ = 4, so ξ has standard deviation 4√2 ≈ 5.66 and g(0) = 1/(5.66 × 2.507) ≈ **0.0705**.

How much effort does the owner want? Efficiency says marginal cost equals marginal value: 10e = 100, so **the efficient effort is e° = 10**. To induce e* = 10 the tournament needs (W1 − W2) × 0.0705 = 100, i.e. **W1 − W2 ≈ 1,418**. Check: a spread of 700 gives e* ≈ 4.9; a spread of 2,800 gives e* ≈ 19.7 — too much, since the twentieth unit costs 200 and is worth 100.

The **level** of the prizes is set by the participation constraint. If a worker can get 300 of net utility elsewhere, expected pay must satisfy (W1 + W2)/2 − c(10) = (W1 + W2)/2 − 500 ≥ 300, so (W1 + W2)/2 = 800. Combine with the spread of 1,418: **W1 ≈ 1,509 and W2 ≈ 91**. The owner's profit per worker is 100 × 10 − 800 = 200 — **exactly what she would earn with the optimal piece rate** of 100 per unit. That is the Lazear–Rosen theorem: **with risk-neutral workers, a tournament with the right spread is equivalent to the optimal piece rate.** Paying the loser 91 looks brutal, but it just says the pay level is set by outside options and the gap by the effort you want — two dials, two jobs.

<figure><svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The tournament FOC: marginal benefit = spread × noise density, marginal cost = c′(e)</text><text x="170" y="44" text-anchor="middle" font-size="11" fill="var(--muted)">Left: density g of the noise gap ξ = ε₂ − ε₁ (σ = 4)</text><line x1="40" y1="240" x2="300" y2="240" stroke="var(--line)" stroke-width="1.5"/><line x1="170" y1="240" x2="170" y2="60" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 3"/><polyline points="50,235.5 58,233.0 66,229.3 74,224.2 82,217.3 90,208.5 98,197.6 106,184.7 114,170.1 122,154.4 130,138.4 138,123.0 146,109.5 154,98.9 162,92.1 170,89.8 178,92.1 186,98.9 194,109.5 202,123.0 210,138.4 218,154.4 226,170.1 234,184.7 242,197.6 250,208.5 258,217.3 266,224.2 274,229.3 282,233.0 290,235.5" fill="none" stroke="var(--orange)" stroke-width="2.5"/><circle cx="170" cy="89.8" r="5" fill="var(--orange)"/><text x="178" y="80" text-anchor="start" font-size="11" font-weight="700" fill="var(--orange-ink)">g(0) ≈ 0.0705</text><text x="178" y="93" text-anchor="start" font-size="10" fill="var(--muted)">evenly matched: every unit may tip it</text><circle cx="218" cy="154.4" r="5" fill="var(--blue)"/><text x="226" y="150" text-anchor="start" font-size="11" font-weight="700" fill="var(--blue)">g(6) ≈ 0.040</text><text x="226" y="163" text-anchor="start" font-size="10" fill="var(--muted)">ability gap 6: harder to overtake</text><text x="170" y="256" text-anchor="middle" font-size="10.5" fill="var(--muted)">0</text><text x="218" y="256" text-anchor="middle" font-size="10.5" fill="var(--blue)">6</text><text x="290" y="256" text-anchor="end" font-size="10.5" fill="var(--muted)">ξ →</text><text x="485" y="44" text-anchor="middle" font-size="11" fill="var(--muted)">Right: MB line meets MC line at the equilibrium effort</text><line x1="360" y1="240" x2="612" y2="240" stroke="var(--line)" stroke-width="1.5"/><line x1="360" y1="240" x2="360" y2="60" stroke="var(--line)" stroke-width="1.5"/><line x1="360" y1="240" x2="600" y2="70" stroke="var(--ink)" stroke-width="2"/><text x="596" y="64" text-anchor="end" font-size="10.5" fill="var(--ink)">marginal cost c′(e) = 10e</text><line x1="360" y1="155" x2="600" y2="155" stroke="var(--orange)" stroke-width="2" stroke-dasharray="6 3"/><text x="364" y="149" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">spread 1,418 × g(0) = 100</text><line x1="360" y1="191.5" x2="600" y2="191.5" stroke="var(--blue)" stroke-width="2" stroke-dasharray="6 3"/><text x="364" y="205" text-anchor="start" font-size="10.5" fill="var(--blue)">spread 1,418 × g(6) ≈ 57</text><circle cx="480" cy="155" r="6" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/><text x="490" y="140" text-anchor="start" font-size="11" font-weight="700" fill="var(--green)">e* = 10 (efficient)</text><circle cx="428" cy="191.5" r="6" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="418" y="228" text-anchor="start" font-size="11" font-weight="700" fill="var(--red)">e* ≈ 5.7 (both slack off)</text><text x="360" y="256" text-anchor="start" font-size="10.5" fill="var(--muted)">0</text><text x="480" y="256" text-anchor="middle" font-size="10.5" fill="var(--muted)">10</text><text x="600" y="256" text-anchor="end" font-size="10.5" fill="var(--muted)">20  effort e →</text></svg><figcaption>Left: the density of the difference between the two workers' noise. Equilibrium effort depends on its height at the current gap between contestants. Right: spread × density drawn as a marginal-benefit line; where it meets the marginal-cost line is the equilibrium effort. Move the ability gap from 0 to 6 and the benefit line drops from 100 to 57, effort from 10 to 5.7 — and it is not the underdog alone who gives up; both do.</figcaption></figure>

### ② Why tournaments work: ordinal information, filtering common shocks, commitment — and Rosen's convex prizes

If a tournament is equivalent to a piece rate, why bother? Because there are three things in the real world that a piece rate cannot get.

**First, tournaments need only ordinal information.** The informativeness principle of Stage 10.1 says any signal that reduces noise should go into the contract — provided you can **measure** it. “Zhang's contribution was worth 387,000” requires an accounting system, attribution rules and arguments. “Zhang did better than Li” is something a manager can judge from the corridor. When output resists definition in numbers — research, management, a lawyer's judgment — rank is the only cheap measurement available.

**Second, tournaments filter out common shocks.** Rewrite output as q_i = e_i + η + ε_i, where η is a shock that hits both workers (the market, the exchange rate, a pandemic). A piece rate makes workers bear the risk of η, and risk-averse workers demand a premium for it — the central trade-off of Stage 4.5. In a tournament η **cancels** when you subtract one output from the other: q_1 − q_2 = (e_1 − e_2) + (ε_1 − ε_2). This is Holmström's 1982 logic of relative performance evaluation, and it is why fund managers are judged against a benchmark rather than on absolute return.

**Third, a tournament is a credible commitment.** A piece-rate employer has an incentive to renege after the fact (the ratchet). A tournament fixes W1 and W2 in advance, and **somebody has to receive W1** — the employer cannot decide that “everyone did well this year” and skip the winner's prize. The commitment is guaranteed by structure, not by trust. Its cost: even if both shirk, one still gets promoted — the door through which collusion walks in.

**Rosen 1986: why the top prize in an elimination tournament has to be disproportionately large.** Real promotion is a bracket: 8 supervisors compete for 4 manager slots, 4 managers for 2 director slots, 2 directors for 1 VP. In “Prizes and Incentives in Elimination Tournaments” Rosen asked what prize ladder keeps people trying equally hard in every round. The key is the **option value of continuing**: winning early gets you that level's pay plus the chance to keep climbing; winning the final gets you the top prize and nothing more — **no next round subsidizes your motivation**. Take an 8-player bracket with prizes W1 (champion), W2 (losing finalist), W3 (losing semi-finalists) and W4 (first-round losers); ignore later effort costs and assume each match is a coin flip. The “gap between winning and losing” in each round is:

$$ Final: W1 − W2
$$ Semi-final: (W1 + W2)/2 − W3
$$ First round: [(W1 + W2)/2 + W3]/2 − W4

With a **linear** ladder (100, 75, 50, 25): the final's gap is 25, the semi-final's 37.5, the first round's 43.75 — **the higher you climb, the less there is to play for**, and the final is the flattest. To make all three gaps equal to 40, solve backwards and you get (100, 60, 40, 20): a 40-point gap between first and second, but only 20 between each of the lower rungs. **The top gap must be double the others** — that is the “convex prize structure.” It explains why the CEO–vice-president gap dwarfs the vice-president–director gap, and why a tennis Grand Slam pays the champion roughly twice the runner-up. Not greed: compensation for the missing option value in the last round.

### ③ The dark side: sabotage, collusion, gambling, giving up and the Peter principle

The strongest case for tournaments is on the table. Now look at where they fail — every failure is the same first-order condition seen from another angle.

**Sabotage (Lazear 1989).** There are two ways to win: raise your own q, or lower your rival's. Suppose a worker can spend m·s²/2 to reduce the opponent's output by s. The first-order condition for sabotage is identical in form to the one for effort: (W1 − W2)·g(0) = m·s*. **Double the spread and you double the sabotage.** In “Pay Equality and Industrial Politics” Lazear drew the counter-intuitive conclusion: when co-workers have many opportunities to undermine each other, **compressing** the pay gap is optimal — not for fairness, for efficiency. Harbring and Irlenbusch's 2011 laboratory experiment traced exactly that curve: as the spread rises, subjects' effort and their sabotage rise **together**. In our numbers, with a sabotage cost parameter m = 20, a spread of 1,418 induces s* ≈ 5 units of sabotage per worker — 10 units of output destroyed between them, **wiping out every unit of extra effort the spread bought.**

**Collusion.** Since someone must receive W1 regardless, the two can agree to supply only e = 2: a winner is still declared and each saves 500 − 20 = 480 in effort cost. In small, stable teams that play again next year this is close to inevitable (the cartel logic of Stage 3.4). Remedies — a larger pool, random grouping, outside candidates — all make the collusion harder to coordinate.

**Gambling (Hvide 2002; Brown, Harlow and Starks 1996).** Rank cares only about who is on top, not by how much, so a trailing contestant has an incentive to **raise variance** rather than the mean: second and fifth pay the same. Brown, Harlow and Starks showed that mutual-fund managers who trail at mid-year significantly increase portfolio volatility in the second half — gambling against the league table with investors' money. Any “only the top few get paid” leaderboard does this: the rep behind at quarter-end chases the riskiest deals.

**Giving up, and handicaps (Schotter and Weigelt 1992).** Return to the right-hand panel of the figure. An ability gap of 6 drops g(6) to 0.040 and both workers' effort from 10 to 5.7; a gap of 12 drops it to 1.1. **The favorite has no need to try and the underdog no reason to.** The remedy is to make the race even again: a head start for the underdog (a handicap), or separate divisions. Schotter and Weigelt's 1992 experiment found that such affirmative-action-style handicaps not only raised the disadvantaged players' effort but, for some parameters, raised **total output** — because they pull g back from the tail toward the center. That is an efficiency argument for affirmative action that has nothing to do with fairness — though it also changes the favorite's incentives.

**The Peter principle (Benson, Li and Shue 2019).** A promotion tournament bundles two jobs together: **reward** (promotion pays for past performance) and **assignment** (promotion puts someone in a new role). The best salesperson is not necessarily the best sales manager; the two jobs use different skills. Using data on more than 50,000 salespeople at 214 firms, Benson, Li and Shue found that better sales performance substantially raised the probability of promotion — and that the teams run by the promoted stars performed **worse**. Firms do this knowingly: untie promotion from performance and the sales tournament has no prize. A genuine dilemma, not a management mistake.

**Influence costs (Milgrom and Roberts 1988).** When rank is decided by subjective judgment, contestants redirect effort from doing the work to making the judges *believe* they did it — visibility, relationships, polished reports. This is the tournament version of the multitask problem of Stage 10.1.

### ④ Contests as all-pay auctions: Tullock, dissipation and the over-entry problem

Switch lenses. In Stage 6.1 an auction meant “highest bid wins, only the winner pays.” In a tournament **everybody pays their effort, the payment is sunk, and only the winner gets the prize** — an **all-pay auction**, the model of rent-seeking (Stage 12.4), patent races, elections, lobbying and every competition where the investment cannot be recovered.

**Tullock's 1980 rent-seeking contest.** n contestants compete for a prize worth V, each investing x_i. The probability of winning is

$$ p_i = x_i^r / (x_1^r + x_2^r + … + x_n^r)

The exponent r is how sharply money converts into probability: r = 1 is a raffle; r → ∞ is the pure all-pay auction (the largest investment wins for sure). In the symmetric equilibrium each contestant spends

$$ x* = r·(n − 1)·V / n², total spending = r·(n − 1)·V / n, dissipation share = r·(n − 1)/n

Two contestants, r = 1: **each spends V/4, together V/2** — for a prize worth 1 million, contestants burn 500,000 between them. Ten contestants: 90,000 each, 900,000 in total, 90% dissipated. The prize's value is eaten by the competition for it. Larger r also raises dissipation, and once r > n/(n − 1) no pure-strategy equilibrium exists — contestants must randomize (the mixed strategies of Stage 1.4). Baye, Kovenock and de Vries proved in 1996 that in the complete-information all-pay auction the equilibrium is in mixed strategies and **expected total spending equals exactly V**: full dissipation.

**Why should a founder care?** Because every open contest manufactures dissipation. The Netflix Prize (2006–2009) offered 1 million dollars for a 10% improvement in the accuracy of Netflix's recommendation algorithm; tens of thousands of teams registered, and BellKor's Pragmatic Chaos won by submitting minutes ahead of a team with a tied score. The hours the world's data scientists poured into that million, at any reasonable wage, far exceeded a million: for Netflix a spectacular deal (it paid only the prize), for society Tullock's dissipation. The coda: the winning algorithm was so complex that Netflix never fully deployed it.

**Taylor 1995: the optimal number of contestants.** Curtis Taylor showed that in research contests, free entry produces **too many** contestants: each entrant lowers everyone else's chance of winning and bears none of that cost. The organizer should **charge an entry fee or cap the field**. Terwiesch and Xu (2008) supplied the other half: when the problem is “find a good idea” rather than “push a known approach further,” more contestants bring more **diversity**, and the quality of the best submission rises with the field size, which can outweigh the fall in individual effort. So creative contests (logo design, product concepts) can be open, while engineering contests (push one metric to its limit) should be by invitation.

### ⑤ Evidence: golf, chickens, executive pay and the lab

The theory says the spread drives effort, prizes should be convex, and noise reduces effort. Where is the evidence?

**Golf (Ehrenberg and Bognanno 1990).** Professional golf is a near-perfect field site: purses are announced in advance, strokes are measured exactly, noise is real. Using 1984 PGA Tour data they found that **larger purses and larger gaps between finishing positions produced lower scores**, especially in the final round — and that final-round play responded to the marginal prize money around a player's current position, which is precisely (W1 − W2)·g.

**Broiler chickens (Knoeber and Thurman 1994).** The cleanest field test. American poultry processors supply chicks and feed to contract growers and pay them according to their **feed-conversion performance relative to other growers** — a genuine tournament contract that has existed for decades. Using one processor's data they tested three predictions: raising the pay level without changing the spread should not affect performance (**confirmed**); changing the spread should (confirmed); and mixing growers of different ability lowers efficiency, so processors sort growers into ability-matched groups (confirmed). Chickens do not lobby or sabotage the neighbor's barn, which is what makes the test so clean.

**Executive pay (Main, O'Reilly and Wade 1993; Kale, Reis and Venkateswaran 2009).** Rosen predicts that the CEO–vice-president gap should be far larger than the gaps between lower rungs. Main and co-authors found exactly that in data on over 200 firms: **the gap between the CEO and the second-highest-paid executive far exceeds the gaps among vice presidents**, and it grows with the number of vice presidents competing for the job (more contestants need a bigger prize to keep each one motivated). Kale and co-authors found in 2009 that a larger CEO–executive gap is associated with better firm performance, most strongly when succession is imminent — though causation is debated.

**The laboratory (Bull, Schotter and Weigelt 1987).** Subjects chose a costly “effort” number under tournament and piece-rate schemes. **Average effort matched the theory**, but the variance under tournaments was far larger — some subjects went flat out, others gave up. The symmetric equilibrium is a point in the model and a cloud in practice.

### ⑥ Designing tournaments as a founder: leaderboards, hackathons, promotion ladders and AI benchmarks

Twist the first five parts into a checklist (none of it is investment or legal advice).

**Sales leaderboards and SPIFFs.** Ten salespeople, one quarterly prize. Ask three things first. How noisy is the ranking? Where big deals are lumpy and random, g(0) is small and a given spread buys little effort — rank on less noisy process metrics instead. How large is the spread (not the prize)? How much room for sabotage — do reps poach leads or hide accounts? If so, compress the spread as Lazear suggests, or rank teams. **The “top 10% get paid” cliff** is the most dangerous design: the spread between tenth and eleventh percentile is enormous and the spread between every other pair of positions is zero, so the leaders push, the middle gives up and the edge gambles. Better: several prize tiers, increasing convexly à la Rosen, so that everyone's marginal position is worth something.

**Hackathons and internal innovation contests.** All-pay auctions: every team pulls the 48-hour shift and one gets the prize. Run the Tullock arithmetic: a 100,000 prize and 20 self-selected teams means a dissipation share of 19/20 = 95% — the field invests roughly 95,000 worth of effort. If you want “a prototype we can ship” (engineering), cap the field at five or six teams. If you want “a direction we haven't thought of” (creative), open it up and spread several smaller prizes, because diversity is worth more than one optimum. Two or three tiers instead of winner-take-all reduce trailing teams' temptation to gamble the final hours on a flashy demo.

**The promotion ladder in a 30-person startup.** Rosen's formula says that if three levels pay 200k, 260k and 320k (linear), the top round has the weakest incentive — your directors will not fight for the VP slot; to equalize incentives, the top gap must double. But convexity also amplifies sabotage and influence costs. Milgrom and Roberts's 1988 advice: **insulate the promotion decision from the candidates**, score on observable output rather than impressions, and make the decision “blunt” so that lobbying has low marginal return. Law-firm “up or out” is a different commitment: those not promoted are released, not parked in the middle and squeezed.

**Accelerators and grant selection.** A top accelerator admits roughly 1–2% of applicants, and thousands of teams polish applications for the slot — a Tullock contest with very high dissipation. The organizer's remedy is to screen in stages (two pages first, then a demo), truncating most contestants' investment early — the structure of an elimination tournament.

**User competitions and creator leaderboards.** Stage 17.4 takes up gig-platform rankings in detail; one point belongs here. A leaderboard is a powerful incentive for the **top** and nearly none for the **middle**, where the gap to the leaders puts g deep in the tail. “Revenue share for the top 100 creators” makes the 5,000th creator rationally idle. Divisional leaderboards (rookies, weekly, same-size tiers) put everyone back near g(0) — that is how you activate the long tail, and it is the economics of ranked tiers in games.

**The AI era: model leaderboards are a tournament nobody can decline.** Every public benchmark — math, code, chat win-rate — is a rank-only contest whose contestants are labs and whose prizes are funding, talent and customers. Every dark side reappears: **Goodhart's problem** (optimizing for the board rather than for capability — multitask crowding-out); **test-set contamination** (the tournament's version of cheating); **gambling** (a trailing lab ships an under-validated model); and **noise** (adjacent ranks are often within error bars, so g(0) is small and the “lead” that enormous investment buys is frequently a coin flip). When Stage 19.1 turns to agent-versus-agent contests, add one line: AI agents compute g and their best effort far faster than humans, so collusive and gambling equilibria get found sooner.

**Honest limits.** Tournaments need **comparable contestants** and an **observable rank** — when salespeople work completely different markets, “who did better” is not even defined. They **crowd out cooperation**: the reciprocity and trust of Stage 9.2 struggle to grow where a colleague is an opponent, which is why many firms abandoned stack ranking. Lazear–Rosen assumes **risk neutrality**; with risk-averse workers the tournament's variance is itself a cost. And the evidence is mostly about **quantity** — strokes, feed conversion, sales — while the evidence on **quality** (maintainable code, long-run customer satisfaction) is far weaker and sometimes negative. Before you build a tournament, ask: can I observe rank? Are the contestants evenly matched? Can they undermine each other? Do I want quantity or quality? If two of the four answers are wrong, use a different contract.
`,

  demo: "tournament-designer",

  analogy: `
Picture a school sports day with a 100-meter final between just two runners, Zhang and Li. The principal announces: “First place gets 1,500, second place gets 100.”

Each runner does a private calculation: one more hour of practice shaves a tenth of a second — how much does that raise my chance of winning? If the two are evenly matched, every tenth might decide it: g(0) is high and both train hard. The principal notices that **what makes them train is not the 1,500 but the 1,400 gap between 1,500 and 100.** Change the prizes to 2,000 and 1,900 and both stop training; it barely matters who wins.

Then the trouble starts. Zhang is a full second faster and both know it — Zhang wins without training, Li loses with it, so neither trains (the ability gap pushed g into the tail). The principal moves Zhang's start back five meters (a handicap) and the race comes alive. Widen the spread to 3,000 and Li hides Zhang's running shoes the night before (sabotage), while Zhang proposes “let's both jog it and split the prize” (collusion). Halfway through the race, Li, realizing he is behind, cuts across the slick inside lane (gambling).

Now the principal's own ledger. Two runners spent hundreds of hours training and only one collected the prize — **sunk investment, one winner**: an all-pay auction. If all fifty students entered, total training time would approach the full value of the purse, and the principal should have run heats to thin the field.

The whole lesson is that race: **the spread drives effort, noise and ability gaps weaken it, sabotage, collusion and gambling are its shadows, and dissipation is its price.** Before you design any leaderboard, run the 100 meters in your head.
`,

  misconceptions: [
    "**“The bigger the prize, the harder people work.”** — What enters the first-order condition is the **spread** (W1 − W2), not the level. A contest paying 2,000 to the winner and 1,900 to the loser motivates almost nothing; one paying 1,500 and 100 motivates everyone. Knoeber and Thurman confirmed this with broiler contracts in 1994: raising the pay level without changing the spread left performance unchanged. The level determines whether people show up (participation); the spread determines how hard they try.",
    "**“A tournament gives the most money to the best person, so it is inherently fair.”** — A tournament pays rank, and rank contains noise: the winner is effort plus luck, and the noisier the contest the more it resembles a lottery. When ability differs visibly, both contestants slack off, and the favorite wins because nobody challenged them, not because they tried. Making a tournament both motivating and fair often requires handicapping the underdog or running divisions — Schotter and Weigelt (1992) showed this can even raise total output.",
    "**“Widening the spread only makes people work harder; there is no downside.”** — The same first-order condition governs sabotage: (W1 − W2)·g(0) = m·s*. Double the spread and undermining doubles too, and trailing contestants' incentive to raise variance rises with it (the fund managers of Brown, Harlow and Starks 1996). Lazear's 1989 conclusion: the more opportunity co-workers have to interfere with each other, the **smaller** the optimal pay gap.",
    "**“More entrants is always better in an open contest — their effort is free.”** — Nearly free for the organizer, not for society. In Tullock's model n contestants competing for V spend (n − 1)V/n in total: two contestants dissipate half, ten dissipate 90%. Taylor (1995) showed free entry brings too many contestants and that organizers should cap the field or charge entry. The exception is creative contests (Terwiesch and Xu 2008), where diversity can outweigh dissipation — but only if you need “a new idea” rather than “a known metric pushed to the limit.”",
    "**“Promoting the best salesperson to manager is the tournament working as intended.”** — A promotion tournament bundles reward and job assignment, and the two roles require different skills. Benson, Li and Shue (2019), with data on more than 50,000 salespeople, found that the best performers, once promoted, led teams that did worse (the Peter principle). Firms are not foolish to do it — promoting on anything else would destroy the tournament's prize. The real fix is to unbundle: build a parallel, equally paid track for top individual contributors.",
  ],

  quiz: [
    {
      q: "Two workers, output = effort + noise, winner's prize W1, loser's prize W2, effort cost c(e). Which condition determines effort in the symmetric equilibrium?",
      options: [
        "(W1 + W2)/2 = c′(e*)",
        "(W1 − W2)·g(0) = c′(e*), where g is the density of the difference between the two workers' noise",
        "W1·P(win) = c(e*)",
        "W1 − c(e*) = W2",
      ],
      answer: 1,
      explain: "A worker's expected payoff is W2 + P(win)·(W1 − W2) − c(e), so only the **spread** motivates. With P(win) = G(e_1 − e_2), the first-order condition is (W1 − W2)·g(e_1 − e_2) = c′(e_1); in the symmetric equilibrium e_1 = e_2 and the density is evaluated at zero. The average prize (W1 + W2)/2 only affects the participation constraint.",
    },
    {
      q: "With this lesson's numbers (output worth 100 per unit, marginal cost 10e, g(0) ≈ 0.0705 at σ = 4), the owner cuts the spread from 1,418 to 700. Equilibrium effort becomes roughly:",
      options: [
        "About 10 units — the spread does not affect effort",
        "About 7 units",
        "About 4.9 units",
        "Zero — without a sufficient spread nobody works",
      ],
      answer: 2,
      explain: "e* = (W1 − W2)·g(0)/k = 700 × 0.0705 / 10 ≈ **4.9**. Effort is proportional to the spread: halve the spread, roughly halve the effort. The spread of 1,418 was chosen so that effort equals the efficient level of 10, since 100/0.0705 ≈ 1,418.",
    },
    {
      q: "An 8-player elimination tournament pays (100, 75, 50, 25) from champion to first-round losers. Ignoring later effort costs and taking each match as a coin flip, which round has the smallest gap between winning and losing?",
      options: [
        "The final (gap 25)",
        "The semi-final (gap 37.5)",
        "The first round (gap 43.75)",
        "All three rounds are equal",
      ],
      answer: 0,
      explain: "Final: 100 − 75 = **25**. Semi-final: (100 + 75)/2 − 50 = 37.5. First round: (87.5 + 50)/2 − 25 = 43.75. The higher you climb, the less option value of continuing remains, and the weaker the incentive. That is Rosen's 1986 result: to equalize incentives across rounds the top prize gap must be disproportionately large, e.g. (100, 60, 40, 20).",
    },
    {
      q: "A Tullock contest with r = 1: five firms lobby for a government contract worth 1 million. In the symmetric equilibrium, total lobbying spending is about:",
      options: [
        "200,000",
        "500,000",
        "800,000",
        "1,000,000",
      ],
      answer: 2,
      explain: "Each firm spends x* = (n − 1)V/n² = 4 × 1,000,000/25 = 160,000; total = (n − 1)V/n = 4/5 × 1,000,000 = **800,000** — 80% of the prize's value is dissipated by the competition for it. More contestants means more dissipation: 50% with two, 90% with ten. This is the social cost of rent-seeking in Stage 12.4.",
    },
    {
      q: "A company discovers that its salespeople poach each other's leads and hide accounts. Following Lazear (1989), how should the quarterly prize be redesigned?",
      options: [
        "Widen the winner–loser spread so effort overwhelms the sabotage",
        "Compress the spread, or rank teams rather than individuals",
        "Raise everyone's base salary",
        "Add more contestants to dilute the sabotage",
      ],
      answer: 1,
      explain: "Effort and sabotage obey the same first-order condition, so widening the spread raises both and the gains cancel. Lazear's conclusion is that the more opportunity for interference, the **smaller** the optimal spread; ranking teams turns opponents into teammates and removes the motive directly. A higher base salary only affects participation, and adding contestants does not change each person's marginal return to sabotage.",
    },
  ],

  further: [
    { label: "Lazear & Rosen (1981), “Rank-Order Tournaments as Optimum Labor Contracts”, JPE — the original tournament paper", url: "https://doi.org/10.1086/261010" },
    { label: "Rosen (1986), “Prizes and Incentives in Elimination Tournaments” — convex prizes in brackets (NBER working paper page)", url: "https://www.nber.org/papers/w1668" },
    { label: "Lazear (1989), “Pay Equality and Industrial Politics”, JPE — sabotage and pay compression", url: "https://doi.org/10.1086/261616" },
    { label: "Ehrenberg & Bognanno (1990), “Do Tournaments Have Incentive Effects?”, JPE — the classic golf test", url: "https://doi.org/10.1086/261736" },
    { label: "Benson, Li & Shue (2019), “Promotions and the Peter Principle”, QJE — the best salespeople become the worst managers", url: "https://doi.org/10.1093/qje/qjz022" },
  ],
};
