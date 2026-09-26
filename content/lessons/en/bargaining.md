---
id: bargaining
prereqs: sequential-games, chicken-commitment
demo: bargaining-table
---

# Bargaining: The Nash Solution, Rubinstein's Alternating Offers & the Ultimatum

## @hook
Two people face a pie. Agree and they split it; fail and each goes home with whatever they had. For a century economists knew that “who gets how much” depends on bargaining power, but could not say what power *is*. This lesson hands you three rulers. The **Nash solution** says power comes from your fallback if talks collapse. **Rubinstein's model** says power comes from patience — whoever is hurt more by one more round of delay is the one who gives ground. The **ultimatum experiments** say real people will burn money to punish unfairness, so the “rational” 1% offer is the worst offer you can make. Valuation talks, acquisitions, platform revenue splits and negotiating against an AI agent all run on these three rulers.

## @intuition
You are selling a used car. The least you would take is 50,000; the most the buyer would pay is 70,000. The 20,000 in between is something the two of you *create together*: if you close, it exists; if you walk, it vanishes. There is only one question left: **how is that 20,000 divided?**

In 1881 Francis Edgeworth looked hard at this question in *Mathematical Psychics* and reached a deflating conclusion. Economics can tell you the price must land between 50,000 and 70,000 — outside that range someone prefers no deal — but **it cannot tell you where**. Every price in the range is an equilibrium: nobody can improve by changing alone. This is the famous “indeterminacy of bargaining.” The price-setting machinery of markets fails here because there is no market, just two people.

For the next seventy years textbooks answered “it depends on bargaining power,” which is no answer at all. What is power? Why does this person have it? In 1950 a 22-year-old John Nash gave the first computable answer in two pages: first ask what each side gets if talks fail, then **split what remains equally**. The better your fallback, the more you get. Everyone has that intuition; Nash turned it into a formula and proved it is the *only* rule consistent with four reasonable requirements.

But the Nash solution has a hole. It is an *arbitrator*'s answer: it assumes a fair referee dividing the pie by axioms. Real negotiations have no referee, only offers and counteroffers. In 1982 Ariel Rubinstein filled the hole. Let the two sides **take turns making offers**, and let the pie shrink a little with each round of delay (money has a time cost, businesses have opportunity costs, startups have runway). The answer is startlingly clean: **the deal closes in the first round, and the more patient side gets more** — and when both sides are very patient, the split converges to exactly Nash's. In other words, Nash's referee had been hiding inside people's patience all along.

Both models assume people care only about money. In 1982 three German economists ran the simplest possible test: A proposes how to split a sum; B can only accept or reject; rejection means both get nothing. Theory says A should offer a pittance and B should accept anything positive. Real people offered 40–50%, and offers below 20% were routinely rejected — people would **rather take nothing than let someone get away with an unfair split**. The theory is not wrong so much as incomplete: there is a term in people's payoffs it left out, a taste for fairness. [[fairness|Stage 9.1]] shows how to write it in.

Master these three rulers and you can read almost any negotiation. When an investor says “the market rate is this valuation,” they are pushing on your disagreement point. When the other side says “let's revisit next quarter,” they are testing whose discount factor is higher. The revenue split a platform offers creators ([[platforms-as-designers|Stage 7.5]]) is the platform's patience measured against theirs. And by [[ai-agents-players|Stage 19.1]] you will meet AI negotiation agents that turn “patience” into a parameter you can set to infinity.

**In this lesson we break it into six pieces:**

- **① The bargaining problem and the Nash solution: the disagreement point decides the split**
- **② Rubinstein's alternating offers: patience is power**
- **③ The outside option principle: a fallback only counts if it beats your share at the table**
- **④ The ultimatum game: theory says offer 1%, people reject 20%**
- **⑤ The founder's table: valuation, terms, growing the pie and AI negotiators**
- **⑥ Six common mistakes: splitting the difference, showing your hand, positions vs interests, the first-mover myth**

## @mechanics
### ① The bargaining problem and the Nash solution: the disagreement point decides the split

Start by writing the situation in the language of [[normal-form|Stage 1.1]]. A **bargaining problem** is defined by two things:

- The **feasible set**: every pair of payoffs the two sides could jointly achieve. In the simplest case they divide a pie of size \(S\), so any \((u_1, u_2)\) with \(u_1 + u_2 \le S\) is feasible.
- The **disagreement point** \(d = (d_1, d_2)\): what each gets if talks fail. Also called the outside option, the threat point, or in negotiation courses the BATNA (best alternative to a negotiated agreement).

**Nash's 1950 answer:** among all feasible splits that leave neither side worse off than disagreement, pick the one that **maximizes the product of the two gains** over the disagreement point:

$$
\begin{aligned}
&\text{maximize } (u_1 - d_1) \times (u_2 - d_2)\\
&\text{subject to } u_1 + u_2 \le S,\; u_1 \ge d_1,\; u_2 \ge d_2
\end{aligned}
$$

**Work it through.** Pie of 100. A's disagreement payoff is 20 (there is another buyer offering 20); B's is 0. Substitute \(u_2 = 100 - u_1\) and maximize \(f(u_1) = (u_1 - 20)(100 - u_1)\). Differentiate: \(f' = (100 - u_1) - (u_1 - 20) = 120 - 2u_1\). Set it to zero: **\(u_1 = 60,\ u_2 = 40\)**.

There is a quicker way to read it. Take the pie of 100, subtract the disagreement payoffs \(20 + 0\), and what remains — **80 — is the genuine bargaining surplus**. The Nash solution **splits the surplus in half**: each side gets its disagreement payoff plus 40. A: \(20 + 40 = 60\). B: \(0 + 40 = 40\). In general:

$$
\begin{aligned}
u_1^{*} &= d_1 + \dfrac{S - d_1 - d_2}{2}\\
u_2^{*} &= d_2 + \dfrac{S - d_1 - d_2}{2}
\end{aligned}
$$

Hence the first prediction: **a better fallback means a bigger share**. Raise A's fallback from 20 to 40 and A's share rises from 60 to 70. Note that this is not “split the pie in half” but “split the *surplus* in half.” Skilled negotiators are all doing the same thing in different costumes: raising their own disagreement point, or lowering the other side's.

<figure><svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The Nash solution: from the disagreement point, find where the iso-product curve touches the frontier</text><polygon points="80,270 80,30 560,270" fill="var(--surface-2)" stroke="none"/><line x1="80" y1="270" x2="580" y2="270" stroke="var(--line)" stroke-width="1.5"/><line x1="80" y1="270" x2="80" y2="30" stroke="var(--line)" stroke-width="1.5"/><text x="580" y="292" text-anchor="end" font-size="11" fill="var(--muted)">A's payoff u₁ →</text><text x="48" y="150" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 48 150)">B's payoff u₂ →</text><line x1="80" y1="30" x2="560" y2="270" stroke="var(--ink)" stroke-width="2"/><text x="150" y="70" text-anchor="start" font-size="10.5" fill="var(--ink)">Frontier u₁ + u₂ = 100</text><polyline points="252.8,30 262.4,56.6 272,78 291.2,110 320,142 368,174 416,193.2 464,206 512,215 560,222" fill="none" stroke="var(--orange)" stroke-width="2" stroke-dasharray="6 4"/><text x="330" y="48" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">Iso-product curve (u₁ − 20) × u₂ = 1600 (the maximum)</text><line x1="176" y1="270" x2="368" y2="270" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="3 3"/><line x1="368" y1="270" x2="368" y2="174" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="3 3"/><text x="272" y="260" text-anchor="middle" font-size="10.5" fill="var(--blue)">A gains +40</text><text x="378" y="226" text-anchor="start" font-size="10.5" fill="var(--blue)">B gains +40</text><circle cx="176" cy="270" r="7" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="176" y="306" text-anchor="middle" font-size="11" font-weight="700" fill="var(--red)">Disagreement point d = (20, 0)</text><circle cx="320" cy="150" r="6" fill="var(--surface-2)" stroke="var(--muted)" stroke-width="1.5"/><text x="310" y="140" text-anchor="end" font-size="10.5" fill="var(--muted)">Naive 50/50 (50, 50)</text><circle cx="368" cy="174" r="9" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2.5"/><text x="384" y="170" text-anchor="start" font-size="11.5" font-weight="700" fill="var(--ink)">Nash solution (60, 40)</text><text x="384" y="186" text-anchor="start" font-size="10.5" fill="var(--muted)">surplus of 80 split in half</text><text x="98" y="52" text-anchor="start" font-size="10" fill="var(--muted)">(0, 100)</text><text x="556" y="288" text-anchor="end" font-size="10" fill="var(--muted)">(100, 0)</text></svg><figcaption>Pie of 100, disagreement point (20, 0). The shaded triangle is the feasible set and the black line its frontier. The dashed teal curve is the iso-product curve “product of gains = 1600”; it just touches the frontier at (60, 40) — move in any direction and the product falls. The grey dot at (50, 50) is the naive half-and-half split, which ignores A's fallback.</figcaption></figure>

**The four axioms.** Nash proved that if you accept the following four requirements, this is the only rule you can end up with. In plain words:

- **Pareto efficiency**: leave no money on the table — if someone could be made better off without hurting the other, you are not done.
- **Symmetry**: if the two sides are in identical positions (symmetric feasible set, equal disagreement payoffs), they get identical outcomes.
- **Invariance to the payoff scale**: if A relabels payoffs from dollars to cents, the real outcome does not change (payoffs are just a ruler for utility).
- **Independence of irrelevant alternatives (IIA)**: if A was chosen from a big menu, deleting some *unchosen* items from the menu should not change the choice.

The fourth is the contested one. In 1975 Ehud Kalai and Meir Smorodinsky pointed out that real negotiators treat “the most I could possibly get” as a reference point, so deleting some of the other side's good options — even “irrelevant” ones — changes what feels fair. They swapped IIA for a monotonicity axiom and got a different solution (split in proportion to each side's maximum feasible gain). The lesson: **an axiomatic solution is a *definition* of fairness, not a law of nature.**

**The second prediction: risk aversion costs you.** The Nash product is computed in utility, not money. Suppose the pie is 100, both disagreement payoffs are 0, B is linear in money, and A is risk-averse with utility \(u_1 = \sqrt{x}\) ([[prospect-theory|Stage 8.2]] has more on such concave curves). Maximize \(\sqrt{x} \times (100 - x)\): the first-order condition gives \(100 - x = 2x\), so **\(x = 33.3\)**. A gets a third. Intuition: the side that fears breakdown gives ground more easily in the face of the *threat* of breakdown — the other side does not need to actually walk, only to make you believe it might. So a founder who “cannot afford to fail” is structurally weak — a point we recompute in ③ and ⑤.

### ② Rubinstein's alternating offers: patience is power

The Nash solution is a **cooperative** answer: it assumes the two sides can sign a binding agreement and asks only what a fair arbitrator should decree. Real bargaining is **non-cooperative**: you offer, I counter, and there is no arbitrator in the room. In 1982 Ariel Rubinstein published “Perfect Equilibrium in a Bargaining Model” in *Econometrica* and solved that process with the backward induction of [[sequential-games|Stage 1.5]].

**The rules.** Two players divide a pie of size 1. In round 1, A proposes (A keeps \(x\), B gets \(1 - x\)). B accepts and the game ends, or B rejects and round 2 begins with B proposing; A accepts or rejects; and so on, potentially forever. **Delay is costly**: A has discount factor \(\delta_1\) and B has \(\delta_2\) — a dollar received next round is worth only \(\delta_1\) to A today and \(\delta_2\) to B ([[folk-theorem|Stage 3.1]] covers discount factors in depth).

**First, two rounds, to see the logic.** Suppose the game lasts exactly two rounds and both get zero if round 2 fails. Backward induction:

- **Round 2**: B proposes. A gets zero by rejecting, so B can take essentially everything — B keeps 1, A gets 0 (strictly \(\varepsilon\); we round to 0).
- **Round 1**: A proposes. B knows that by rejecting she can take 1 next round, but next round is a round away, so that is worth only \(\delta_2\) today. A therefore needs to offer B exactly **\(\delta_2\)**, and B accepts (rejection buys nothing more). A keeps **\(1 - \delta_2\)**.

With \(\delta_2 = 0.9\), A keeps 0.1 and B gets 0.9: in a two-round game, the *last* proposer holds the cards. Add a third round and the last proposer is A again, who would take everything in round 3; so in round 2 B must offer A \(\delta_1 \times 1\) and keep \(1 - \delta_1\); so in round 1 A must offer B \(\delta_2(1 - \delta_1)\) and keeps \(1 - \delta_2(1 - \delta_1)\). With both \(\delta = 0.9\), A keeps 0.91. Four rounds: 0.181. Five: 0.837. The first proposer's share swings from one side to the other, each swing smaller than the last, **converging to a limit**. The second tab of this lesson's demo lays that ladder out round by round.

**The infinite-horizon solution.** Rubinstein proved the infinite game has a **unique** subgame perfect equilibrium, and it is *stationary*: whenever A proposes, A proposes the same split \(x\); whenever B proposes, B proposes the same split \(y\) (writing \(y\) for A's share). Two conditions pin it down:

- When A proposes, the \(1 - x\) offered to B must be exactly enough that B does not prefer to reject: rejecting lets B propose next round and keep \(1 - y\), worth \(\delta_2(1 - y)\) today. So **\(1 - x = \delta_2(1 - y)\)**.
- When B proposes, the \(y\) offered to A must be exactly enough that A does not prefer to reject: **\(y = \delta_1 x\)**.

Substitute the second into the first: \(1 - x = \delta_2(1 - \delta_1 x)\). Rearranging:

$$
\begin{aligned}
x^{*} &= \dfrac{1 - \delta_2}{1 - \delta_1\delta_2} &&\text{(share of A, the first proposer)}\\
1 - x^{*} &= \dfrac{\delta_2(1 - \delta_1)}{1 - \delta_1\delta_2} &&\text{(share of B)}
\end{aligned}
$$

**Three sets of numbers.**

- \(\delta_1 = \delta_2 = 0.9\): \(x^{*} = 0.1 / (1 - 0.81) = 0.1 / 0.19 =\) **52.6%**. The first proposer has a slight edge (the other side loses 10% by waiting a round), but only 2.6 points.
- \(\delta_1 = 0.9,\ \delta_2 = 0.8\) (B is more impatient): \(x^{*} = 0.2 / (1 - 0.72) = 0.2 / 0.28 =\) **71.4%**.
- \(\delta_1 = 0.8,\ \delta_2 = 0.9\) (A is the impatient one, and A proposes first): \(x^{*} = 0.1 / 0.28 =\) **35.7%**. Going first does not rescue an impatient player.

Three conclusions — each counterintuitive, each checkable:

1. **Agreement is immediate.** Delay is costly and both sides can foresee exactly how the other will reason, so the first proposer opens with precisely the split the other will not refuse. Marathon negotiations in the real world are therefore not a *prediction* of this model but a *departure* from it — usually explained by asymmetric information ([[bayesian-games|Stage 4.1]]: you do not know the other side's \(\delta\) or fallback) or by commitment tactics ([[chicken-commitment|Stage 2.3]]).
2. **Patience is power.** Shares are set by the \(\delta\)s, and the side whose \(\delta\) is closer to 1 gets more. Whoever faces a higher time cost of money, a shorter runway, or a more impatient boss is the side with the smaller \(\delta\).
3. **As \(\delta \to 1\) the split converges to the Nash solution.** When both sides are extremely patient (rounds are very short), \(x^{*} \to 1/2\); more generally, Binmore, Rubinstein and Wolinsky showed in 1986 that with disagreement points and unequal patience included, the limit of alternating offers is exactly the (asymmetric) Nash solution, with the weights given by relative patience. This is what it means to say that Nash's referee was hiding inside people's patience: **the cooperative, axiomatic solution is held up from below by a non-cooperative equilibrium.**

### ③ The outside option principle: a fallback only counts if it beats your share at the table

The Nash solution treats a fallback as the disagreement point: every improvement in your fallback lifts your share. How do fallbacks enter Rubinstein's model? In 1984 Avner Shaked and John Sutton gave a much sharper answer, now called the **outside option principle**.

**Setup.** Alternating offers as before, \(\delta_1 = \delta_2 = 0.9\), pie of 100, A proposes first. Besides accepting or countering, B can **walk away at any time** and collect an outside option \(b\) (say, a rival's bid). The equilibrium:

- If \(b\) is **below** B's share in the original equilibrium, 47.4, the outside option **does nothing at all**: B still gets 47.4. “I'll walk” is not a credible threat when walking gets 30 and staying gets 47.4 — you will not walk, and the other side knows it.
- If \(b\) is **above** 47.4, say 60, B gets **exactly 60** and A gets 40. The other side pays just enough to keep you at the table, and not a cent more.

Compare the Nash solution: treat \(b = 30\) as a disagreement point and it hands B \(30 + (100 - 30)/2 = 65\). The two models are not disagreeing about arithmetic; they are **modeling two different kinds of fallback**. Nash's \(d\) is what you collect *each round while talks continue* — strike pay during a strike, a business that keeps running while you negotiate its sale — and it changes your patience round by round. Shaked and Sutton's \(b\) is a one-shot “leave and never return.” The first is an *inside* option, the second an *outside* option. **Knowing which kind you actually hold** matters more than either formula. Experiments by Binmore, Shaked and Sutton in 1989 broadly supported the principle — though subjects were also visibly pulled by fairness, the topic of ④.

**Deadlines and who goes first.** Replace “infinite rounds” with “the pie disappears after round \(T\).” The last-round proposer is issuing an ultimatum and takes almost everything; walking backward, the first proposer's share swings as in ②. When \(T\) is large and \(\delta\) is near 1 the swings die out and the first-mover advantage with them. So “who makes the first offer” matters in exactly two situations: very few rounds (a one-shot deal), or an impatient counterpart. Otherwise **the real effect of going first is behavioral — anchoring** ([[bounded-rationality|Stage 8.1]]) — not game-theoretic.

**Founder arithmetic: able to walk vs forced to close.** A founder with 3 months of runway is negotiating a Series A. Say each round takes a month, the fund is nearly indifferent to time (\(\delta = 0.97\)), and the founder slides toward a cliff each month — call it \(\delta = 0.7\). The founder proposes first; the Rubinstein share is \((1 - 0.97)/(1 - 0.7 \times 0.97) = 0.03/0.321 \approx\) **9%**. Of the surplus on the table, the founder captures under a tenth. The same founder with 18 months of runway, \(\delta \approx 0.95\), gets \(0.03/(1 - 0.9215) \approx\) **38%**. **Your runway is your discount factor**, and the other side can see it ([[signaling-lemons|Stage 4.2]]). Hence the old advice: raise money when you do not need it.

### ④ The ultimatum game: theory says offer 1%, people reject 20%

Cut alternating offers down to a single round and you have the **ultimatum game** that Werner Güth, Rolf Schmittberger and Bernd Schwarze ran in Cologne in 1982: A proposes a split of a sum (say 100); B can only accept or reject; rejection leaves both with zero. Backward induction is blunt: B should accept any positive amount (1 beats 0), so A should offer 1 and keep 99.

**What people actually do** (all figures are rough ranges):

- **Proposers**: the modal offer is 40–50%, the mean roughly 40%. Almost nobody offers 1–10%.
- **Responders**: offers below 20% are rejected roughly half the time; offers below 10% almost always. Rejecters know they are choosing zero.
- The pattern holds across dozens of countries and survives stakes worth several months' wages (Roth and co-authors' four-country study in 1991; Cameron's Indonesian experiments). Colin Camerer's *Behavioral Game Theory* (2003) surveys over a hundred studies.
- **Cross-cultural variation is real**: Henrich and co-authors ran the game in 15 small-scale societies in 2001 and found mean offers from roughly 26% (the Machiguenga of Peru) to roughly 58% (the Lamalera whale hunters of Indonesia); some societies even rejected *over*-generous offers. The variation tracks how much daily life there depends on cooperation and market exchange.

What does this mean? **Not that people are irrational, but that the standard payoff function is missing a term**: an aversion to being treated unfairly. Fehr and Schmidt wrote it down in 1999 ([[fairness|Stage 9.1]] goes deeper): \(\text{the responder's utility} = \text{money received} - \alpha \times \max(\text{other's amount} - \text{mine}, 0)\). With a pie of 100, A offers B an amount \(x\) and keeps \(100 - x\). B accepts when \(x - \alpha \times (100 - 2x) \ge 0\), that is when **\(x \ge 100\alpha/(1 + 2\alpha)\)**. Someone with \(\alpha = 0.5\) needs at least 25; \(\alpha = 1\) needs at least 33; \(\alpha = 4\) needs at least 44. Fehr and Schmidt fitted the experimental data with a population that is 30% \(\alpha = 0\), 30% \(\alpha = 0.5\), 30% \(\alpha = 1\) and 10% \(\alpha = 4\). Now compute the proposer's expected payoff: offer 1 and only 30% accept, expected value \(0.99 \times 30 \approx 30\); offer 25 and 60% accept, \(0.75 \times 60 = 45\); offer 34 and 90% accept, \(0.66 \times 90 \approx\) **59**; offer 45 and everyone accepts, 55. **The best offer is around a third, and the “rational” 1% offer has the lowest expected value of any sensible offer.** Proposers offer 40% not out of generosity but because they can count. The third tab of the demo lets you reshape that population yourself.

**The dictator game as a control.** Remove B's power to reject — A simply decides — and the average gift falls from roughly 40% to roughly 20%, with a sizable fraction giving nothing (Forsythe and co-authors, 1994). So about half of the ultimatum's 40% is genuine generosity and half is **strategic defense against rejection**. Keep both halves in mind. At a real table, “fairness” is at once a genuine preference and the most common weapon: “that's not a fair price” is a threat to reject dressed as a moral claim — and in an ultimatum, rejection is credible because people really do it.

### ⑤ The founder's table: valuation, terms, growing the pie and AI negotiators

Bring the three rulers to a fundraising table. (What follows is a framework with worked numbers, not investment or legal advice.)

**A valuation negotiation is a Nash bargaining problem.** A fund will accept a pre-money valuation up to 12 million — above that, its alternative deal is a better use of the money; that is the fund's disagreement point. The founder will accept as low as 8 million — below that, better to stretch the runway or find another investor. **Bargaining range 8 to 12 million; surplus 4 million.** Knowing nothing else, the Nash solution splits the surplus: **10 million**. Now the founder produces a competing term sheet at 9 million. The founder's disagreement point rises from 8 to 9, the range becomes 9 to 12, and the Nash solution moves to **10.5 million**. A term sheet you never intend to sign is worth half a million in valuation. Conversely, if the fund learns you have 3 months of runway, it applies the arithmetic of ③: your share of the surplus drops from a half to roughly a tenth, and the valuation drifts toward **8.4 million**. **Asymmetric information is money here**: how much of your \(\delta\) and \(d\) the other side can see decides how much of the surplus you keep.

**Terms: changing the pie, or changing the split?** Valuation is only the split. Terms can change the pie itself. Liquidation preferences, participation rights and anti-dilution clauses ([[startup-equity|Stage 10.5]] covers them in detail) re-divide the pie in downside scenarios — who gets paid first when things go badly — and are often worth more than the headline number. Milestone-based tranches, board seats and ratchets, by contrast, **change the feasible set**: they alter future incentives and therefore the expected value of the company — some enlarge the pie (aligning incentives), some shrink it (forcing the founder to be short-sighted). The incomplete-contracts theory of [[incomplete-contracts|Stage 10.3]] will tell you what these clauses are really allocating: **residual control rights** — who decides in the situations the contract failed to anticipate.

**“Growing the pie”: integrative bargaining and its limits.** Roger Fisher and William Ury's *Getting to Yes* (1981) argued: stop tugging on positions; find the differences in what each side cares about — you want cash, I want control; you want speed, I want certainty — and trade on those differences to push the frontier outward. Its strength first: this is true, and many negotiators have never considered that the feasible set is not fixed, so they leave Pareto improvements on the floor. Then its limits: **once the pie is bigger it still has to be divided.** Growing it does not dissolve the distributive conflict; it relocates it onto a larger pie. And “let's grow the pie together” is often integrative language wrapped around a distributive act (say, persuading you to drop anti-dilution protection in the name of a “shared vision”). The value of Nash and Rubinstein here is that while the other side talks about growing, you keep a running tally of how it will be split.

**Negotiating with a platform, or an acquirer.** A creator negotiating a revenue split with a platform faces wildly asymmetric disagreement points: the platform's fallback is millions of other creators; the creator's is a platform with a fraction of the traffic. That is why the platforms of [[platforms-as-designers|Stage 7.5]] can set a 30% take rate without fearing exit — until a counterpart like Epic, big enough to build its own channel, shifts the disagreement point. Acquisition talks are textbook patience games: acquirers slow-walk deliberately — one more round of diligence, one more board meeting — because the target's employees, customers and investors are all waiting, and \(\delta\) is falling. The countermeasure is to **manufacture an outside option**: run a second buyer in parallel, if only to make the first believe you can walk.

**AI negotiators: players with infinite patience.** In 2017 Facebook AI Research trained “Deal or No Deal” negotiation bots that learned, unprompted, to feign interest in an item they did not value and then “concede” it for what they actually wanted — an old human trick, rediscovered by a machine. In 2022 Meta's Cicero reached top-human level in *Diplomacy* by wiring strategic reasoning to natural-language negotiation. When your counterpart (or your agent) is such a system, the key parameter of ② changes: **its \(\delta\) can be set to 1** — it does not tire, worry or need to get home for dinner, and can run a thousand negotiations at once — while yours has not changed. [[ai-agents-players|Stage 19.1]] takes this seriously: how equilibria change when both sides are agents, and what protection the human needs when only one side is. If you are building such a product, remember ④: an agent with \(\delta = 1\) and no fairness term will offer 1% in an ultimatum and be rejected by human responders again and again. **The “rational” agent may be the one that makes the least money.**

### ⑥ Six common mistakes: splitting the difference, showing your hand, positions vs interests, the first-mover myth

- **Splitting the difference by default.** “Meet in the middle” sounds fair — but the middle of what? The Nash solution halves the *surplus*, not the pie, and not the gap between two opening bids. Splitting the gap has a worse problem: it rewards extreme openings. You ask 100, I offer 60, we settle at 80; I offer 40 instead, we settle at 70. That is the negotiation version of the anchoring of [[bounded-rationality|Stages 8.1]] and 17.5 — the first number drags the final one, and the drag has nothing to do with fairness.
- **Revealing your fallback too early.** The outside option principle says a fallback matters only when it beats your share at the table. So revealing a *weak* fallback is a pure loss — it tells the other side you cannot walk. Some hope that candor invites candor, but that is the cheap talk of [[cheap-talk|Stage 4.4]]: the other side has no reason to reciprocate.
- **Confusing positions with interests.** A position is “I want a 12 million valuation.” An interest is “I want 18 months of runway before the next round without losing control.” One interest can be served by many positions, and different positions carve out feasible sets of different shapes. This is Fisher and Ury's most valuable lesson, and it is also why the Nash solution demands that you draw the feasible set before you compute anything.
- **Believing the first mover always wins.** ② already computed it: with both \(\delta\) at 0.9 the first proposer gains 2.6 points, and an impatient first mover still ends up with 35.7%. In bargaining the first-mover advantage is mostly behavioral (anchoring); treating it as structural makes you rush to name a number when you should wait.
- **Treating the disagreement point as fixed.** Disagreement points can be built: find a second buyer, prepare a plan B, get the business to where it survives without this round. The most productive hour before a negotiation is rarely spent rehearsing lines; it is spent raising \(d\).
- **Forgetting the other side is human.** A 1% offer should be accepted in theory; in practice it is rejected and poisons the relationship. Conversely, when you receive an insulting offer, ask whether rejecting it **defends a reputation that will matter later** ([[reputation|Stage 3.3]] — that is rational) or merely buys a moment of satisfaction at a price.

## @analogy
The night market is closing and Old Zhou has one watermelon left; it cost him 5. You walk up; the most you would pay is 15. The 10 between those numbers is the pie the two of you share.

Zhou has a last bus to catch, and every extra minute stings — his discount factor is low. You are in no hurry; you would happily wander — yours is high. Rubinstein says the patient side takes the bigger slice. You offer 7. Zhou was going to counter at 12, but he pictures three more rounds of haggling and the bus pulling away, and waves his hand: 8, done. You captured 7 of the 10. **Whoever is hurt more by delay is the one who gives ground.**

Now suppose the next stall also has a watermelon, at 9. That is your outside option. It is *worse* than the 8 you can get from Zhou, so it has **no effect whatsoever** on this negotiation — Zhou knows you will not walk for the sake of a 9. But if the next stall were charging 6, you would have a credible fallback, and Zhou would have to go below 6 to keep you. **A fallback only counts when it beats what is already on the table.**

Finally, suppose you know Zhou must sell tonight, and you open with “one yuan, take it or leave it.” Theory says he should take it — one is better than a melon rotting in the crate. Most likely, Zhou puts the melon back: “Not for sale. Go on.” He will eat the loss of one yuan rather than let you get away with that. This is what the ultimatum experiments see over and over. **A negotiator who can only count money loses, at that moment, to one who can get angry.** Three rulers — fallback, patience, fairness — measuring one table.

## @misconceptions
- **“A fair deal means splitting it down the middle.”** — The Nash solution halves the **surplus** (the pie minus both disagreement payoffs), not the pie. With a pie of 100 and a fallback of 20 for A, the Nash solution is 60/40, not 50/50. “Splitting the difference between two offers” is worse still: it rewards extreme openings and is just anchoring in a negotiation costume — it has nothing to do with fairness.
- **“Whoever makes the first offer has the upper hand.”** — In Rubinstein's model the first proposer's edge is \((1 - \delta_2)/(1 - \delta_1\delta_2) - 1/2\); with both \(\delta\) at 0.9 that is 2.6 points, it vanishes as \(\delta \to 1\), and an impatient first mover (\(\delta_1 = 0.8\) vs 0.9) still gets only 35.7%. In practice the first offer works mainly through anchoring, which is behavioral, not structural. The structural sources of power are patience and fallbacks.
- **“More alternatives are always better, so put every fallback on the table.”** — The outside option principle (Shaked–Sutton 1984): a fallback changes the outcome only if it is **better** than the share you would get anyway. Revealing a weak fallback tells the other side you cannot walk — a pure loss. If you show one, show the one that genuinely beats the table.
- **“The ultimatum experiments prove people are irrational.”** — A responder who rejects 10% is maximizing a utility that includes fairness (Fehr–Schmidt: \(x - \alpha \cdot \max(\text{other's excess}, 0)\)); a proposer who offers 40% is maximizing expected payoff given the rejection rates, and doing the arithmetic very well. What the experiments overturn is not “people compute” but “people compute only money.”
- **“Grow the pie first and the division takes care of itself.”** — Integrative bargaining really can push the frontier outward. But a bigger pie still has to be divided, and “let's grow the pie together” is often the language of a distributive move. Growing and dividing are two separate problems, and both must be computed.

## @quiz
1. Pie of 100. A's disagreement payoff is 20, B's is 0, both risk-neutral. The Nash bargaining solution is:
   - [ ] A 50, B 50
   - [x] A 60, B 40
   - [ ] A 70, B 30
   - [ ] A 80, B 20
   > \(\text{Surplus} = 100 - 20 - 0 = 80\), and the Nash solution **splits the surplus in half**: A gets \(20 + 40 = 60\), B gets \(0 + 40 = 40\). Equivalently, maximize \((u_1 - 20)(100 - u_1)\); the derivative \(120 - 2u_1 = 0\) gives \(u_1 = 60\).

2. Rubinstein alternating offers, A proposes first, \(\delta_1 = 0.9\), \(\delta_2 = 0.8\). A's equilibrium share is roughly:
   - [ ] 52.6%
   - [ ] 64.3%
   - [x] 71.4%
   - [ ] 90%
   > \(x^{*} = (1 - \delta_2)/(1 - \delta_1\delta_2) = 0.2/(1 - 0.72) = 0.2/0.28 \approx\) **71.4%**. B is the impatient one (smaller \(\delta_2\)) and loses more by waiting a round, so A need only offer 28.6% to keep B from rejecting. 52.6% is the answer when both \(\delta\) are 0.9.

3. \(\delta_1 = \delta_2 = 0.9\), pie of 100, A proposes first, and B gets 47.4 in equilibrium. Now B gains an outside option: walk away at any time and collect 30. B's share becomes:
   - [x] Still 47.4: the outside option is below the share at the table, so walking is not a credible threat
   - [ ] 65: treat 30 as the disagreement point and split the remaining surplus
   - [ ] 30: B walks
   - [ ] 77.4: the outside option is added on top of the share
   > The **outside option principle** (Shaked–Sutton 1984): an outside option matters only when it exceeds the share you would already get in equilibrium. \(30 < 47.4\), so “I'll walk” is not credible and A still offers 47.4. Only if the option were 60 would B get exactly 60. The 65 comes from mistaking it for a Nash disagreement point.

4. Which statement about the ultimatum-game evidence matches the literature?
   - [ ] Proposers typically offer 1–5% and responders almost always accept
   - [ ] Proposers typically offer 40–50% but responders accept any positive amount
   - [ ] Once the stakes reach several months' wages, behavior returns to the theoretical prediction
   - [x] Proposers typically offer 40–50%, offers below 20% are frequently rejected, and mean offers across cultures range from roughly 26% to roughly 58%
   > Hundreds of studies since Güth et al. 1982 (surveyed in Camerer 2003): offers cluster at 40–50%, offers below 20% are rejected about half the time, higher stakes reduce rejections only modestly, and Henrich et al. 2001 found mean offers from roughly 26% to roughly 58% across 15 small-scale societies. The fourth statement is right; each of the first three has one error.

5. A founder with 3 months of runway is negotiating a valuation with a fund. According to this lesson's models, which action does most to raise the founder's share?
   - [ ] Open first with an extremely high valuation to exploit the first-mover advantage
   - [x] Before negotiating, secure a second term sheet or extend the runway, raising the disagreement point and the discount factor
   - [ ] Tell the fund candidly that only 3 months remain, to earn goodwill
   - [ ] Insist on “meeting in the middle” between the two sides' numbers
   > Shares are set by the **disagreement point** (Nash) and by **patience** (Rubinstein). A second term sheet raises \(d\); a longer runway raises \(\delta\) (from a share of about 9% to about 38%). The first-mover edge is nearly zero when \(\delta\) is near 1; revealing a weak fallback is a pure loss (outside option principle); splitting the difference just means being anchored.

## @further
- [John Nash (1950), “The Bargaining Problem”, Econometrica — the two pages that defined the cooperative solution (JSTOR)](https://www.jstor.org/stable/1907266)
- [Ariel Rubinstein (1982), “Perfect Equilibrium in a Bargaining Model”, Econometrica — the original alternating-offers paper (JSTOR)](https://www.jstor.org/stable/1912531)
- [Nobel Prize 1994: Nash, Harsanyi and Selten — official summary and lectures](https://www.nobelprize.org/prizes/economic-sciences/1994/summary/)
- [Güth, Schmittberger & Schwarze (1982), “An Experimental Analysis of Ultimatum Bargaining”, JEBO — the original ultimatum experiment](https://doi.org/10.1016/0167-2681(82)90011-7)
- [Henrich et al. (2001), “In Search of Homo Economicus: Behavioral Experiments in 15 Small-Scale Societies”, AER — the cross-cultural ultimatum study](https://www.aeaweb.org/articles?id=10.1257/aer.91.2.73)
