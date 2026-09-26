---
id: prospect-theory
prereqs: bounded-rationality, mixed-strategies
demo: prospect-value-function
---

# Prospect Theory: Loss Aversion, Reference Points & Probability Weighting

## @hook
Flip a coin: heads you win $150, tails you lose $100. The expected value is +$25 and the standard theory says take it — yet most people refuse. In 1979 Kahneman and Tversky published “Prospect Theory” in Econometrica and explained the refusal with three parts: **people evaluate gains and losses relative to a reference point rather than final wealth; a loss hurts roughly 2.25 times as much as an equal gain feels good; and people overweight small probabilities while underweighting large ones.** Together these explain why the same person buys both lottery tickets and insurance, why investors sell winners and cling to losers, and why “your trial ends and you will lose your projects” converts better than “subscribe to keep your projects.” This lesson works the formulas by hand — and is honest about where they break.

## @intuition
Two quick questions. Don't calculate; answer from the gut.

**Question 1.** A: an 80% chance of $4,000, otherwise nothing. B: $3,000 for sure. Most people pick B — even though A's expected value is $3,200, higher than B.
**Question 2.** C: an 80% chance of *losing* $4,000, otherwise nothing. D: lose $3,000 for sure. Now most people pick C — the gamble — even though C's expected loss is $3,200, worse than D.

These are Kahneman and Tversky's 1979 experiments almost verbatim: about 80% chose the sure thing in Question 1, about 92% chose the gamble in Question 2. The same people, facing two problems that are **mirror images**, avoid risk on one side and seek it on the other. Expected utility theory — the machinery we quietly used in [[mixed-strategies|Stage 1.4]] to compute the payoff of a mixed strategy — cannot accommodate this: it evaluates final wealth, and in wealth terms the two questions have the same structure.

[[bounded-rationality|Stage 8.1]] told the story of how Simon, Kahneman and Tversky turned “people aren't perfectly rational” from a complaint into a measurable science. This lesson is about their single most important product: **prospect theory**. It is not a list of biases but a model you can write down and compute with, replacing three assumptions of expected utility with three parts:

- **A reference point.** People don't ask “how much will I have?” They ask “compared to some baseline, did I gain or lose?” The same outcome flips from gain to loss when the baseline moves.
- **Loss aversion.** Losing $100 hurts about as much as gaining $225 feels good. The value function has a **kink** at zero, and the loss side is steeper.
- **Probability weighting.** A 1% chance feels like 5.5%; a 99% chance feels like 91%. Small probabilities are inflated and large ones discounted — which is why people buy lottery tickets (inflating the tiny chance of winning) *and* insurance (inflating the tiny chance of disaster).

For a strategy designer, prospect theory is like the prisoner's dilemma of [[prisoners-dilemma|Stage 2.1]]: once you can see it, you see it everywhere. The pricing page that says “don't miss your discount” rather than “get your discount”; the end-of-trial screen that says “you will lose your 12 projects”; the losing stocks investors can't bring themselves to sell; the down round a founder refuses; the language app whose users can't bear to break a 200-day streak — **it is all the same curve at work.** It also has limits: parameters vary across people and settings, the reference point is often unobservable, and some celebrated field applications replicated poorly. We will be honest about all of that.

**In this lesson we break it into six pieces:**

- **① Cracks in expected utility: the Allais paradox, the reflection effect and the isolation effect**
- **② The value function: reference points, curvature and 2.25-to-1 loss aversion**
- **③ Probability weighting: why the same person buys lottery tickets and insurance**
- **④ Reference points in the wild: mugs, stocks, taxis and golf**
- **⑤ Founders, products and investors: turning the curve into leverage — and where the ethical line runs**
- **⑥ Honest limits: unstable parameters, unobservable reference points, rival theories and loss aversion inside games**

## @mechanics
### ① Cracks in expected utility: the Allais paradox, the reflection effect and the isolation effect

First, what is under attack. Von Neumann and Morgenstern showed in 1944 that if your preferences over gambles obey a few innocent-looking axioms (completeness, transitivity, continuity and **independence**), you behave *as if* you maximize **expected utility**, \(\text{EU} = \sum p_i \cdot u(x_i)\). That is how we computed mixed-strategy payoffs in [[mixed-strategies|Stage 1.4]]. Your attitude to risk is captured entirely by the curvature of \(u\) — concave means risk-averse, convex means risk-seeking.

**The Allais paradox (1953).** At a conference, the French economist Maurice Allais handed Leonard Savage two problems. Here is the Kahneman–Tversky 1979 version:

- Problem 1: **A** = 33% chance of 2,500, 66% chance of 2,400, 1% chance of 0. **B** = 2,400 for sure. About 82% chose B.
- Problem 2: **C** = 33% chance of 2,500, 67% chance of 0. **D** = 34% chance of 2,400, 66% chance of 0. About 83% chose C.

Why can no expected-utility maximizer hold both preferences? Set \(u(0) = 0\). Choosing B means \(u(2400) > 0.33 \cdot u(2500) + 0.66 \cdot u(2400)\), which rearranges to **\(0.34 \cdot u(2400) > 0.33 \cdot u(2500)\)**. Choosing C means **\(0.33 \cdot u(2500) > 0.34 \cdot u(2400)\)**. The inequalities point in opposite directions; **no utility function satisfies both**. Notice that Problem 2 is Problem 1 with a common “66% chance of 2,400” removed from both options; by the independence axiom, a common component should not affect the choice. But that is not how people think. In Problem 1, B is **certain**, and A's 1% chance of walking away with nothing is glaring; in Problem 2 both options are uncertain, and a one-point difference feels like nothing. This is the **certainty effect**: dropping from 100% to 99% hurts far more than dropping from 34% to 33%.

**The reflection effect.** This is the pair of questions from the introduction. On the gain side (4,000 with 80% vs 3,000 for sure) about 80% take the sure thing; on the loss side (−4,000 with 80% vs −3,000 for sure) about 92% gamble. Put a minus sign on every number and preferences flip like a mirror. Expected utility uses one function \(u\) for both sides; a concave \(u\) cannot become risk-seeking just because the numbers are negative.

**The isolation effect.** A two-stage game: a 75% chance the game ends with nothing in stage one, a 25% chance you proceed to choose between “80% chance of 4,000” and “3,000 for sure” — but you must commit **before** stage one. Multiplied through, this is “20% chance of 4,000” versus “25% chance of 3,000.” Offered that choice directly, about 65% took the gamble; in the two-stage version, about 78% chose “3,000 for sure.” People **discard** the first stage and see only a certain-versus-uncertain choice. **How a problem is presented changes what people choose** — the framing effects of [[framing-mental-accounting|Stage 8.3]] grow out of this.

### ② The value function: reference points, curvature and 2.25-to-1 loss aversion

Kahneman and Tversky's 1979 paper, “Prospect Theory: An Analysis of Decision under Risk” (Econometrica), and Tversky and Kahneman's 1992 follow-up, “Advances in Prospect Theory: Cumulative Representation of Uncertainty,” replace the utility function with a **value function** \(v\) defined over **gains and losses \(x\) relative to a reference point \(r\)**, not final wealth. The form estimated in 1992 is the one everyone uses:

$$
\begin{aligned}
v(x) &= x^{\alpha} && \text{for } x \ge 0 \text{ (gains)}\\
v(x) &= -\lambda \cdot (-x)^{\beta} && \text{for } x < 0 \text{ (losses)}\\
&\text{Estimates: } \alpha \approx \beta \approx 0.88,\ \lambda \approx 2.25
\end{aligned}
$$

Three properties, each visible in the figure below:

- **Reference dependence.** \(x\) is a deviation from the reference point. A $30,000 bonus is a +$10,000 gain if your reference is “last year's $20,000” and a −$20,000 loss if it is “my colleague's $50,000.” Same final wealth, two different experiences.
- **Concave for gains, convex for losses** (\(\alpha, \beta < 1\)). Each additional dollar gained adds less pleasure than the last — so a sure 3,000 beats a gamble on 4,000. Each additional dollar lost adds less pain than the last — so a gamble on −4,000 beats a sure −3,000. This one property **generates the reflection effect**.
- **Loss aversion** (\(\lambda > 1\)). The curve kinks at the origin and the loss side is 2.25 times steeper. \(v(+100) = 100^{0.88} \approx \mathbf{57.5}\); \(v(-100) = -2.25 \times 57.5 \approx \mathbf{-129.5}\).

<figure><svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="240" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Value function v(x): an S-curve kinked at the reference point</text><text x="600" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Weighting function w(p): small p inflated, large p discounted</text><line x1="50" y1="165" x2="430" y2="165" stroke="var(--line)" stroke-width="1.5"/><line x1="240" y1="50" x2="240" y2="290" stroke="var(--line)" stroke-width="1.5"/><text x="428" y="180" text-anchor="end" font-size="10.5" fill="var(--muted)">gains x →</text><text x="56" y="158" text-anchor="start" font-size="10.5" fill="var(--muted)">← losses</text><text x="246" y="60" text-anchor="start" font-size="10.5" fill="var(--muted)">v(x)</text><text x="240" y="305" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)" font-weight="600">reference point r (0 = status quo / expectation)</text><line x1="330" y1="165" x2="330" y2="140.8" stroke="var(--green)" stroke-width="1" stroke-dasharray="3 3"/><line x1="240" y1="140.8" x2="330" y2="140.8" stroke="var(--green)" stroke-width="1" stroke-dasharray="3 3"/><line x1="150" y1="165" x2="150" y2="219.4" stroke="var(--red)" stroke-width="1" stroke-dasharray="3 3"/><line x1="150" y1="219.4" x2="240" y2="219.4" stroke="var(--red)" stroke-width="1" stroke-dasharray="3 3"/><polyline points="60,265.1 78,256.2 96,247.2 114,238.1 132,228.8 150,219.4 168,209.7 186,199.7 204,189.3 222,178.2 240,165.0 258,159.1 276,154.2 294,149.6 312,145.1 330,140.8 348,136.6 366,132.5 384,128.5 402,124.5 420,120.5" fill="none" stroke="var(--orange)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="330" cy="140.8" r="4" fill="var(--green)"/><text x="336" y="136" text-anchor="start" font-size="10.5" fill="var(--green)">+100 → v ≈ +57.5</text><circle cx="150" cy="219.4" r="4" fill="var(--red)"/><text x="140" y="206" text-anchor="end" font-size="10.5" fill="var(--red)">−100 → v ≈ −129.5</text><text x="330" y="100" text-anchor="middle" font-size="10.5" fill="var(--muted)">concave: risk-averse over gains</text><text x="140" y="280" text-anchor="middle" font-size="10.5" fill="var(--muted)">convex: risk-seeking over losses</text><text x="150" y="100" text-anchor="middle" font-size="10" fill="var(--red)" font-weight="600">λ ≈ 2.25: loss side twice as steep</text><rect x="500" y="65" width="200" height="200" fill="var(--surface-2)" stroke="var(--line)"/><line x1="500" y1="265" x2="700" y2="65" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 3"/><polyline points="500,265.0 502,253.9 504,248.8 508,241.5 512,236.1 518,229.6 526,222.7 536,215.4 550,206.9 566,198.2 584,189.0 600,180.9 616,172.4 632,163.3 648,152.8 662,141.8 674,130.0 684,116.9 690,106.4 694,96.9 697,87.1 699,77.0 700,65.0" fill="none" stroke="var(--blue)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="502" cy="254" r="3.5" fill="var(--blue)"/><text x="512" y="252" text-anchor="start" font-size="10" fill="var(--blue)">w(0.01) ≈ 0.055</text><circle cx="698" cy="82.7" r="3.5" fill="var(--blue)"/><text x="692" y="100" text-anchor="end" font-size="10" fill="var(--blue)">w(0.99) ≈ 0.91</text><text x="600" y="282" text-anchor="middle" font-size="10.5" fill="var(--muted)">objective probability p</text><text x="492" y="68" text-anchor="end" font-size="10" fill="var(--muted)">1</text><text x="492" y="268" text-anchor="end" font-size="10" fill="var(--muted)">0</text><text x="640" y="236" text-anchor="middle" font-size="10" fill="var(--muted)">45° line = rational agent</text><text x="600" y="305" text-anchor="middle" font-size="10.5" fill="var(--muted)">γ ≈ 0.61; the curves cross near p ≈ 0.35</text></svg><figcaption>Left: the value function with the 1992 parameters (α = β = 0.88, λ = 2.25) — concave for gains, convex for losses, kinked at the origin; the same $100 is worth +57.5 as a gain and −129.5 as a loss. Right: the probability-weighting function w(p) — probabilities below roughly 0.35 are inflated, those above are discounted, most dramatically at the extremes.</figcaption></figure>

**Now compute the coin flip.** 50% to win 150, 50% to lose 100, reference point = the status quo:

$$
\begin{aligned}
V &= 0.5 \cdot v(150) + 0.5 \cdot v(-100)\\
&= 0.5 \times 150^{0.88} - 0.5 \times 2.25 \times 100^{0.88}\\
&= 0.5 \times 82.2 - 0.5 \times 129.5\\
&= 41.1 - 64.7 \approx -23.6 < 0
\end{aligned}
$$

A gamble with expected value +25 has *negative* prospect value — **rejected**. For it to become acceptable, the winning amount \(G\) must satisfy \(G^{0.88} \ge 2.25 \times 100^{0.88}\), i.e. \(G \ge 100 \times 2.25^{1/0.88} \approx \mathbf{251}\). To get an ordinary person to flip a coin that might cost them 100, you have to offer roughly 2.5 times that on the upside. That ratio of about 2.5 is the unit of measurement for every product application later in this lesson.

Couldn't a concave \(u\) in ordinary expected utility explain the refusal? Matthew Rabin proved in 2000 (Econometrica) that it cannot: if someone turns down a “lose 100 / win 110” coin flip at *every* wealth level, expected utility implies they must also turn down “lose 1,000 / win **any amount whatsoever**” — absurd. **Risk aversion over small stakes can only come from loss aversion**, not from the curvature of utility over wealth.

### ③ Probability weighting: why the same person buys lottery tickets and insurance

The second part: people do not weight outcomes by objective probability \(p\) but by a **decision weight** \(w(p)\). The 1992 cumulative version uses:

$$
\begin{aligned}
w(p) &= \frac{p^{\gamma}}{\left(p^{\gamma} + (1-p)^{\gamma}\right)^{1/\gamma}}\\
&\text{with } \gamma \approx 0.61 \text{ for gains and } \approx 0.69 \text{ for losses}
\end{aligned}
$$

Look at the blue curve in the figure: \(w(0.01) \approx 0.055\) (inflated more than five-fold), \(w(0.5) \approx 0.42\), \(w(0.9) \approx 0.71\), \(w(0.99) \approx 0.91\) (discounted by eight points); it crosses the 45° line near \(p \approx 0.35\). It explains three things at once.

**The certainty effect and the resolution of Allais.** From 100% to 99% the weight falls by 0.09; from 34% to 33% it falls by 0.005. In Problem 1, B's certainty is precious; in Problem 2, the one-point gap between C and D barely registers. Run the numbers with the 1992 parameters: \(V(A) \approx 871 < V(B) \approx 943\), so choose B; \(V(C) \approx 327 > V(D) \approx 320\), so choose C. **Prospect theory accommodates both problems**; expected utility can accommodate neither.

**Lotteries and insurance.** Pay $2 for a one-in-a-million shot at $1,000,000: expected value −$1. But \(w(10^{-6})\) is roughly \(2 \times 10^{-4}\) — inflated about 200-fold — and multiplied by \(v(1{,}000{,}000) \approx 190{,}000\) that gives +42, against \(v(-2) \approx -4\). Net positive: **buy**. The same person now considers insurance: a 1% chance of losing $10,000, premium $120 (the expected loss is only $100, so the premium is actuarially unfair). Uninsured: \(w(0.01) \cdot v(-10{,}000) \approx 0.055 \times (-7{,}450) \approx -412\). Insured: \(v(-120) \approx -152\). Since −152 beats −412: **buy**. A rational agent would make opposite choices in these two situations; prospect theory explains both with one \(w(p)\).

**The fourfold pattern of risk attitudes.** Stack the value function (concave gains, convex losses) on the weighting function (small \(p\) inflated, large \(p\) discounted) and “risk attitude” stops being a personality trait and becomes a 2×2 table:

<table class="pm"><tr><th></th><th>Small probability</th><th>Large probability</th></tr><tr><th>Gains</th><td class="hl">Risk-seeking<br/>lottery tickets, angel investing, the long-shot product bet</td><td>Risk-averse<br/>take the sure 3,000 over a gamble on 4,000; lock in profits early</td></tr><tr><th>Losses</th><td>Risk-averse<br/>insurance, extended warranties, “just in case” redundancy</td><td class="hl">Risk-seeking<br/>holding a losing stock; the dying company's all-in gamble</td></tr></table>

The highlighted cells are the ones expected utility struggles with most: **risk-seeking over small-probability gains** (\(w\) inflates the chance of winning) and **risk-seeking over large-probability losses** (the convex loss side plus a \(w\) that discounts “almost certain to lose”). The winner's curse of [[winners-curse|Stage 6.2]] and the overconfidence of [[overconfidence|Stage 8.4]] often pile onto that bottom-right cell.

### ④ Reference points in the wild: mugs, stocks, taxis and golf

Does the theory survive outside the lab? Here is the most-cited evidence, with its controversies attached.

**The endowment effect (mugs).** Kahneman, Knetsch and Thaler (1990, Journal of Political Economy) handed Cornell mugs to a random half of a class. The median **selling price** (willingness to accept, WTA) among those who got a mug was about $5–7; the median **buying price** (willingness to pay, WTP) among those who didn't was about $2–3 — **\(\text{WTA} \approx 2 \times \text{WTP}\)**, strikingly close to \(\lambda\). The Coase theorem predicts that mugs should flow to those who value them most; actual trading volume was roughly half the prediction. The controversy: Plott and Zeiler (2005) argued that unfamiliarity with the procedures inflates the gap, and John List (2003) found that experienced sports-card traders show almost no endowment effect. **Experience sands it down** — a fact designers should remember.

**The disposition effect (stocks).** Terrance Odean (1998, Journal of Finance) examined about 10,000 accounts at a discount broker and found that investors' propensity to sell **winning** positions (about 15% of available gains realized) was roughly half again higher than their propensity to sell **losing** positions (about 10%) — even though tax considerations should push them the other way. The value-function story: selling a winner converts a paper gain into a certain gain (the concave side loves certainty); selling a loser makes a paper loss real (the convex side would rather gamble on a rebound). The reference point is the purchase price.

**Taxi drivers' daily income targets.** Camerer, Babcock, Loewenstein and Thaler (1997, Quarterly Journal of Economics) found that New York cab drivers quit **earlier** on busy days — as if each had a daily income target and went home once they hit it, implying a negative wage elasticity, the opposite of standard labor-supply theory (higher wages should mean more hours). **The critique:** Henry Farber (2005) re-examined the decision with fuller trip sheets and found that quitting was explained by cumulative **hours** far better than by cumulative **income**; in 2015, using GPS data on essentially every New York cab, he found positive wage elasticities for most drivers, with reference-dependent behavior only among a minority of novices. Crawford and Meng (2011) offered a reconciliation: if the reference point is *expected* income and hours rather than a fixed target, the data fit. Reference dependence exists, but it is weaker and more experience-dependent than the early papers suggested.

**The equity premium and myopic loss aversion.** Why have U.S. stocks returned roughly 6 percentage points a year more than Treasury bonds over the long run — far more than reasonable risk compensation? Benartzi and Thaler (1995, QJE): investors are loss-averse *and* **check their portfolios too often**. The more often you look, the more often you see a loss, and with \(\lambda = 2.25\) each loss needs more than twice its size in gains to offset it. If investors evaluate their portfolios about once a year, they calculated, this premium is exactly what makes stocks and bonds equally attractive in prospect value. **Myopia plus loss aversion** equals an excessive demand for compensation to hold stocks.

**Golf putts.** Pope and Schweitzer (2011, American Economic Review) analyzed about 2.5 million putts on the PGA Tour. From the same distance and position, putts **for par** (missing means “losing” a stroke) were made about 2 percentage points more often than putts **for birdie** (making it is a “gain”). Professionals concentrate harder when a loss is at stake. Using par as the reference point costs about one stroke per tournament by their estimate — roughly $1 million a year for top players. Even Tiger Woods is loss-averse.

**Status quo bias.** Samuelson and Zeckhauser (1988): with the status quo as reference point, every downside of any change is magnified by \(\lambda\). This is half of why default options work in [[nudges|Stage 9.4]] (the other half is inertia and the present bias of [[present-bias|Stage 8.5]]).

**Where does the reference point come from?** The 1979 paper left it as “the status quo” or “expectations” without a theory. Kőszegi and Rabin (2006, QJE) supplied one: the reference point is your **rational expectation** — whatever you expected to get. Expect a 10% raise and receive 5%, and you have suffered a loss. Two consequences: reference points **move** with information, so they can be designed; and once you state an expectation you must deliver on it — **a promise is the act of installing a reference point in someone else's head.**

### ⑤ Founders, products and investors: turning the curve into leverage — and where the ethical line runs

Each item below can be computed with the formulas of ②.

**Framing prices and discounts.** The same $30: “pay annually and **save** $30” is a gain (\(v \approx +20\)); “pay monthly and **pay an extra** $30” is a loss (\(v \approx -45\)). Thaler noticed in 1980 that the credit-card industry lobbied to keep “cash discount” legal and ban “credit-card surcharge” — mathematically identical, emotionally 2.25 times apart. [[framing-mental-accounting|Stage 8.3]] and [[behavioral-pricing|Stage 17.5]] expand this into a full toolkit of behavioral pricing.

**Free trials and the endowment effect.** During a 14-day trial the user has built 12 projects. Two ways to write the expiry screen: “Subscribe to continue” (gain frame) and “**You will lose your 12 projects**” (loss frame). The second sets the subscription price, \(v(-10) \approx -17\), against the loss of projects the user now *owns* — and once owned, WTA is roughly twice WTP. A free trial is not a way to let users “have a look”; it is a way to **hand them an endowment first, then confront them with its loss.** Cancellation flows and retention emails work the same way: “after you cancel you will lose…” and “3 days left to use your $20 credit” both turn a to-do into a to-lose.

**The rhythm of concessions in negotiation.** The curvature of the value function yields a geometric rule: **segregate gains, integrate losses** (Thaler's 1985 “hedonic editing”). Two concessions of $100k each: \(2 \times v(10) = 2 \times 7.6 = 15.2\). One concession of $200k: \(v(20) = 14.0\). Conceding in two steps feels about 9% more generous to the other side. Conversely, when *asking* for concessions, one demand of $200k costs them \(v(-20) = -31.4\), while two demands of $100k cost \(2 \times v(-10) = -34.1\). **Concede in small steps; ask in one.** This is the bargaining of [[bargaining|Stage 2.5]] with a layer of psychological geometry on top.

**Investors: how often to look.** The direct implication of myopic loss aversion: if your strategy is buy-and-hold, **look less**. For a stock with 7% expected annual return and 20% volatility, the chance of seeing a loss over any given month is roughly 46%, over a year roughly 36%, over a decade roughly 13% (rough lognormal arithmetic). Every loss you see costs 2.25 times its weight in gains; move the evaluation period from monthly to annual and the same portfolio can go from negative to positive prospect value. This is not investment advice; it is the accounting of your own psychology.

**Founders: the reference point is the last valuation.** The company raised at $50 million; the market now offers $30 million. On current fundamentals, $30 million may be a fair price. Against a $50 million reference point it is a −$20 million loss, \(v \approx -2.25 \times 2000^{0.88}\), and the founder would rather “push through another six months and see” — the bottom-right cell of the table: a large-probability loss, risk-seeking. The result is a graveyard of companies that could have taken a dignified down round and instead ran out of cash. Auditing your own reference point is a founder's cheapest self-examination; the liquidation preferences of [[startup-equity|Stage 10.5]] exist partly to hedge investors against this psychology.

**Gamification: streaks are loss-aversion engines.** Checking in on day one is a small gain; breaking a streak on day 200 is a large loss. The product has turned your consecutive-day count into an **endowment**, and every push notification says “don't lose it.” [[gig-incentives|Stage 17.4]] shows gig platforms using the same machinery on drivers (“2 more rides to unlock this week's bonus”).

**The ethical line.** The same curve can exploit people or help them. What separates the two is not the technique but **direction and consent**. Helping users hit goals they have declared for themselves — saving, exercising, shipping on time — by turning their own commitment into their reference point (commitment contracts like stickK) is a nudge in the sense of [[nudges|Stage 9.4]]. Locking users into a subscription they don't want, or using “you will lose…” to frighten someone who genuinely should leave, is a dark pattern. [[ai-debias-hypernudge|Stage 19.5]] asks the harder question: when an AI can estimate each individual's \(\lambda\) in real time, who guards that line?

### ⑥ Honest limits: unstable parameters, unobservable reference points, rival theories and loss aversion inside games

**Steelman the critics first.** First, **the parameters are unstable**. \(\alpha \approx 0.88\), \(\lambda \approx 2.25\) and \(\gamma \approx 0.61\) are medians from 25 graduate students in 1992. Later estimates put \(\lambda\) anywhere from about 1 to 4, and it shifts with stake size, real versus hypothetical money, experience and culture. That is not fatal for a model, but it means **you cannot plug 2.25 into a product as a constant** — it is an order of magnitude, not a law. Gal and Rucker (2018) go further: loss aversion as a general principle is overrated, and many “loss” effects are really inertia or status quo.

Second — and sharpest — **the reference point is unobservable**. Any choice can be “explained” after the fact by picking the right reference point: the purchase price, an expectation, a colleague's salary, last year's number. A theory that can explain everything explains nothing. This critique is fair, and it is precisely what Kőszegi and Rabin (2006) set out to fix by tying the reference point to **independently measurable expectations**, so that the theory becomes falsifiable again. But expectations themselves often have to be measured by survey, so the problem has been pushed back a step rather than eliminated.

Third, **rival theories**. John Quiggin's **rank-dependent utility** (1982) independently proposed cumulative weighting, and the 1992 cumulative prospect theory absorbed it. **Regret theory** — Loomes and Sugden (1982), David Bell (1982) — explains parts of Allais and the reflection effect through comparison with the road not taken, with no probability weighting at all. Which is better depends on the setting; prospect theory's advantage is that **its parameters are estimated and it is easy to compute with**, not that it is necessarily “truer.”

Fourth, **replication in the field**. The cab-driver evidence nearly reversed in Farber's hands; the endowment effect nearly vanishes among experienced traders. The disposition and putting effects replicate well, because the samples are huge and the reference points (purchase price, par) are plainly observable. Rule of thumb: **the more observable the reference point and the larger the sample, the more reliable the prediction.** [[replication-limits|Stage 9.5]] treats the replication crisis as a whole.

**The final limit is the one that matters most for this course.** Prospect theory is a theory of **individual** choice: the decision-maker faces nature (a probability), not another thinking player. What happens inside a game? Jonathan Shalev (2000) defined a “loss-aversion equilibrium”: when players take their expected payoff as the reference point and apply \(\lambda\) to outcomes below it, the set of Nash equilibria changes. Loss-averse players are more reluctant to deviate from an equilibrium they already expect, so **focal points in coordination games become stickier, concessions in bargaining slow down, and rejections in the ultimatum game rise** ([[fairness|Stage 9.1]]). For mechanism designers this is both a constraint — the behavioral mechanism design of [[behavioral-mechanism-design|Stage 13.2]] must write participation constraints for real people's \(\lambda\) rather than for rational agents — and a lever: turn “participation” into an endowment and exit becomes a loss. In [[chicago-vs-thaler|Stage 13.4]] the Chicago school will ask whether markets weed out loss-averse people. Partly, in competitive markets with fast feedback (List's card traders); not in decisions made a few times in a lifetime (buying a house, raising a round, choosing a career). **Prospect theory is most useful for the second kind of decision — and most of a founder's critical decisions are exactly that kind.**

## @analogy
Imagine there is a **scale** inside your head. It does not weigh “how much you have in total”; it weighs only “more or less than a moment ago.” The scale has three defects, and each one is a part of prospect theory.

First, the zero point can be moved by someone else. You walk into a salary negotiation with $30,000 in mind; the employer offers $32,000 and the needle swings right — a gain. But if a friend told you last night that “this role pays at least $40,000,” the same $32,000 swings the needle left — a loss. The number did not change; the **zero** was nudged. Whoever can move your zero decides whether the same event feels like a win or a loss. That is why experienced negotiators name a number first, and why products give you the trial before they give you the price.

Second, the scale is far more sensitive on the left. Put 100 grams on the right and the needle moves 57 marks; put 100 grams on the left and it moves 129. So you will pay more than twice as much to keep the needle from moving left as to move it the same distance right — the scale that keeps you holding a losing stock, refusing to break a streak, and clicking “keep my subscription” the moment you read “you will lose.”

Third, the scale misreads probabilities: it reads “one in ten thousand” as “a few in a thousand,” and “ninety-nine percent” as “ninety.” So the same person buys a lottery ticket in the morning and an extended warranty in the evening — inflating a tiny chance of winning, then a tiny chance of breakage — and feels sensible both times.

Prospect theory does not say the scale is broken; in the environment that shaped it, where one bad loss could end you, it worked well. It simply reminds you: **before an important decision, check where the zero is, ask who put it there, and consider weighing the thing again on a different scale.** And as a designer, remember that the finger on other people's zero is yours.

## @misconceptions
- **“Prospect theory says people are irrational.”** — It says people deviate from expected utility **systematically and predictably** — which is exactly why the deviations can be written as formulas and computed. “Irrational” would mean random and unmodelable; prospect theory is the opposite. Moreover, loss aversion was a sensible survival strategy in an evolutionary environment where one bad loss could be fatal; it only becomes a liability in modern financial decisions.
- **“Loss aversion is just risk aversion.”** — They are different. Risk aversion is a dislike of uncertainty and comes from the curvature of the utility function; loss aversion is the fact that losses hurt more than equal gains please, and comes from the kink \(\lambda\) at the origin. Rabin (2000) showed that refusing a small gamble (lose 100 / win 150) can **only** be explained by loss aversion — explaining it with risk aversion leads to absurd conclusions. And prospect-theory agents actually **seek** risk on the loss side.
- **“\(\lambda = 2.25\) is a constant you can plug in.”** — It is a median estimate from 25 subjects in 1992. Later studies find \(\lambda\) anywhere from about 1 to 4, varying with stake size, experience, real versus hypothetical money and culture; experienced traders show almost no endowment effect. Treat it as an **order of magnitude** (losses hurt roughly twice as much) rather than a law, and measure it in your own product with A/B tests ([[experiments-ab|Stage 16.4]]).
- **“The reference point is the status quo.”** — The 1979 paper often defaulted to the status quo, but Kőszegi and Rabin (2006) argued the reference point is **expectation**: expecting a 10% raise and getting 5% is a loss even though the status quo improved. This explains why promises “install” reference points and why founders benchmark against the last valuation rather than current fundamentals. The difficulty of observing reference points is where prospect theory demands the most caution.
- **“Probability weighting means people can't compute probabilities.”** — Even when the objective probability is stated explicitly (“exactly 1%”), the decision weight is still about 5.5%. This is not a calculation error; it is a **decoupling of weights from probabilities**: certainty carries extra weight, and tiny possibilities carry extra weight. It is distinct from the biased probability *estimates* (the availability heuristic) discussed in [[bounded-rationality|Stage 8.1]], and the two can operate at the same time.

## @quiz
1. Using the value function with \(\alpha = 0.88\) and \(\lambda = 2.25\), evaluate the coin flip “50% win 150, 50% lose 100” (reference point = status quo, no probability weighting). The prospect value is roughly:
   - [ ] +25 — accept
   - [x] About −23.6 — reject
   - [ ] About +41 — accept
   - [ ] 0 — indifferent
   > \(V = 0.5 \times 150^{0.88} - 0.5 \times 2.25 \times 100^{0.88} = 0.5 \times 82.2 - 0.5 \times 129.5 \approx \mathbf{-23.6}\). The expected value is +25, but once the loss is magnified 2.25-fold the prospect value is negative, so the gamble is rejected. To be accepted, the winning amount would have to reach about 251.

2. In the Allais paradox, people choose “2,400 for sure” (B) in Problem 1 and “33% chance of 2,500” (C) in Problem 2. Why can expected utility theory not accommodate this pair?
   - [ ] Because it violates the transitivity axiom
   - [ ] Because 2,500 is larger than 2,400
   - [x] Because the two choices imply \(0.34 \cdot u(2400) > 0.33 \cdot u(2500)\) and \(0.33 \cdot u(2500) > 0.34 \cdot u(2400)\) simultaneously — a contradiction
   - [ ] Because expected utility theory does not allow outcomes with 1% probability
   > Set \(u(0) = 0\). Choosing B gives **\(0.34 \cdot u(2400) > 0.33 \cdot u(2500)\)**; choosing C gives **\(0.33 \cdot u(2500) > 0.34 \cdot u(2400)\)**. They point in opposite directions, so no utility function satisfies both. The axiom being violated is **independence** (the common “66% chance of 2,400” should not affect the choice). Prospect theory accommodates it through the certainty effect: \(w(1) - w(0.99)\) is far larger than \(w(0.34) - w(0.33)\).

3. Odean (1998) found that individual investors are more likely to sell winning stocks and hold losing ones (the disposition effect). Which part of prospect theory explains this most directly?
   - [x] The purchase price as reference point plus concave gains / convex losses: realizing a gain is a “sure win,” realizing a loss is a “sure loss,” so people gamble on a rebound
   - [ ] Probability weighting: investors overweight the small chance that a stock rises
   - [ ] Present bias: investors only care about the immediate moment
   - [ ] Overconfidence: investors are certain their picks will rise
   > The reference point is the **purchase price**. A winning position sits on the concave segment, where converting it to a certain gain is attractive; a losing position sits on the convex segment, where people **seek risk** and would rather hold on and gamble on a rebound than make the paper loss real. Tax considerations should push investors the other way, which makes the effect especially telling.

4. In a negotiation you are prepared to concede $200k in total. Given the curvature of the value function, which approach makes the other side feel best?
   - [ ] Concede $200k at once to signal sincerity
   - [x] Concede in two steps of $100k each: \(2 \times v(10) \approx 15.2 > v(20) \approx 14.0\)
   - [ ] Concede $300k first, then claw back $100k
   - [ ] The pattern doesn't matter; only the total counts
   > Gains are concave (\(\alpha = 0.88\)), so **segregate gains**: \(2 \times 10^{0.88} \approx 15.2\) exceeds \(20^{0.88} \approx 14.0\) — about 9% more felt value. Conversely, when asking for concessions, **integrate losses** and ask once: \(v(-20) \approx -31.4\) hurts less than \(2 \times v(-10) \approx -34.1\). Option three manufactures a loss after a gain — the worst of all.

5. Which of the following is the **strongest** critique of prospect theory (rather than a straw man)?
   - [ ] It assumes people are fully rational
   - [ ] It has no experimental support
   - [x] Reference points are often assigned after the fact, making the theory hard to falsify; Kőszegi–Rabin's tying of the reference point to measurable expectations is a response to exactly this
   - [ ] It applies only to money, not to other kinds of decisions
   > The sharpest critique is that **the reference point is unobservable**: any choice can be rationalized by choosing a reference point afterwards, which drains the theory of falsifiability. Kőszegi and Rabin (2006) defined the reference point as rational expectations so that it can be measured independently — a partial answer. The other three options are straw men: prospect theory is precisely about systematic departures from rationality, it rests on a large experimental literature, and it applies to non-monetary outcomes as well.

## @further
- [Kahneman & Tversky (1979), “Prospect Theory: An Analysis of Decision under Risk”, Econometrica — the original paper, with the Allais, reflection and isolation experiments](https://www.jstor.org/stable/1914185)
- [Tversky & Kahneman (1992), “Advances in Prospect Theory: Cumulative Representation of Uncertainty” — cumulative prospect theory and the estimates of α, λ and γ](https://link.springer.com/article/10.1007/BF00122574)
- [Barberis (2013), “Thirty Years of Prospect Theory in Economics”, Journal of Economic Perspectives — the authoritative survey of applications and controversies](https://www.aeaweb.org/articles?id=10.1257/jep.27.1.173)
- [Kahneman, Knetsch & Thaler (1990), “Experimental Tests of the Endowment Effect and the Coase Theorem”, JPE — the mug experiments](https://www.jstor.org/stable/2937761)
- [Nobel Prize: Daniel Kahneman, 2002 Prize in Economic Sciences (facts and lecture)](https://www.nobelprize.org/prizes/economic-sciences/2002/kahneman/facts/)
