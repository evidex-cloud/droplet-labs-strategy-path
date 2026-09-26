---
id: signaling-lemons
prereqs: bayesian-games
demo: signaling-separator
---

# Signaling: The Market for Lemons & Spence's Diploma

## @hook
When one side knows the quality and the other doesn't, markets do two strange things. The first is **collapse**: Akerlof showed in 1970 that a used-car market in which every buyer values every car 50% more than its seller can end up trading nothing at all — not because buyers are foolish, but because they **reason correctly**. The second is **self-certification by burning money**: Spence showed in 1973 that people will spend years earning a diploma that adds nothing to their productivity, simply because the less able **cannot afford** the same sacrifice. Understand those two results and you understand warranties, advertising, dividends, IPO underpricing, peacock tails, GitHub portfolios — and why the whole equilibrium shifts the moment AI makes a signal cheap to fake.

## @intuition
You see a used car listed online for 10,000. The seller knows whether it is a good car or a “lemon” (American slang for a car that looks fine and breaks constantly). You don't. What do you think?

Most people think: “If this car were really worth 10,000, why is he in such a hurry to sell?” The moment that thought crosses your mind, you are doing the reasoning in Akerlof's 1970 paper. **The only cars a seller will part with at price \(p\) are the ones worth less than \(p\) to him.** So wherever \(p\) is set, what's on offer is always the batch of “quality at most \(p\).” You bid on the average of that batch; the better cars pull out; the remainder is worse; you bid lower still — down to nothing. Akerlof's tiny example makes the point brutally: even if buyers value every car 50% more than sellers do, the market can go to zero. The buyers are not irrational. On the contrary: **at every step they update their beliefs correctly by Bayes' rule** — the very skill [[bayesian-games|Stage 4.1]] taught you turns out to be poison for the market.

The phenomenon is called **adverse selection**: when only one side knows the quality, the people who volunteer to trade are precisely the ones you least want. Insurers learned this first — people who seek out critical-illness cover are sicker than average. Banks know it — borrowers happy to pay 30% interest are mostly the ones who won't repay. Startup investors know it too: if an allocation in a hot round trickles down to you, a small angel, the first question is **“why is this deal available to me?”**

So why hasn't every such market died? Because people invented countermeasures: warranties, third-party inspections, dealers with reputations ([[reputation|Stage 3.3]]), certification. Behind all of them is one logic, and Spence spelled it out in 1973: **information cannot simply be spoken, but it can be “performed” at a cost.** The seller of a good car can afford a one-year warranty because the car won't come back; the seller of a lemon can't. The warranty is cheap for the good car and ruinous for the bad one — and that **asymmetry of cost** is what lets a buyer read “will he offer a warranty?” as “is his car good?”

Spence's own example was the diploma. In his model education adds **nothing whatsoever** to productivity; it is a pure certificate. Yet it is still worth money, because able people get through a degree more easily. An employer sees the degree, infers “probably able,” and pays more; a less able person finds that mimicking costs more than the extra wage is worth, and stays away. Everyone's own action **reveals their own type**: a **separating equilibrium**. If both kinds of people find school equally easy, the diploma sorts nobody and everyone earns the same wage — a **pooling equilibrium**. The sharpest sentence in this lesson is this: **the moment the bad type can afford the same signal, the signal is dead.** Hold on to it and you will see at a glance which industries' signaling systems AI-generated portfolios and AI-written application essays are about to knock over ([[founder-strategy-ai|Stage 19.6]]).

[[bayesian-games|Stage 4.1]] taught you to write “I don't know who I'm facing” as types and beliefs. This lesson teaches how asymmetric information can make a market eat itself, and how the informed side can push information across at a cost. The next lesson ([[screening|Stage 4.3]]) reverses the direction — the **uninformed** side designs a menu that makes the other side confess: screening. [[cheap-talk|Stage 4.4]] then asks why words that cost nothing usually count for nothing.

**In this lesson we break it into six pieces:**

- **① Akerlof's market for lemons: iterating a market down to zero**
- **② Spence's diploma: education as a costly signal, and solving for the separating equilibrium**
- **③ Separating, pooling and the multiplicity problem: how the Intuitive Criterion picks the cheapest one**
- **④ Signals everywhere: find the cost asymmetry in each example**
- **⑤ Founders and investors: computing which signals the bad type cannot afford to mimic**
- **⑥ Evidence and honest limits: is a diploma human capital or a signal? Did the lemons market really collapse?**

## @mechanics
### ① Akerlof's market for lemons: iterating a market down to zero

George Akerlof published “The Market for ‘Lemons’: Quality Uncertainty and the Market Mechanism” in the Quarterly Journal of Economics in 1970. Three journals had rejected it first; in 2001 it earned him the Nobel Prize, shared with Spence and Stiglitz. The core example fits on a napkin:

- There are many used cars. To their **sellers** they are worth \(v\), uniformly distributed between 0 and 2,000 dollars (average 1,000).
- **Buyers** need cars more than sellers do: a buyer values any given car at 1.5 times what its seller does. So in principle **every car should trade** — any price between \(v\) and \(1.5v\) makes both sides better off.
- But only the seller knows his own car's \(v\). The buyer knows only the distribution.

Now let the market price be \(p\). Which sellers are willing to sell? Only those with \(v \le p\). So the cars on offer have quality uniformly distributed between 0 and \(p\) — **average quality \(p/2\)**. What a buyer will pay for the “average car on offer” is \(1.5 \times p/2 =\) **\(0.75p\)**. But the market price is \(p\), and \(0.75p < p\). Buyers won't buy. **No positive price can stand.**

As a sequence of adjustments:

- Round 0: buyers naively assume every car is for sale; average quality 1,000; willing to pay 1,500.
- Round 1: at 1,500 only cars with \(v \le 1{,}500\) are offered; average 750; buyers will pay only 1,125.
- Round 2: at 1,125 the cars on offer average 562.5; willingness to pay 843.75.
- Round 3: 632.8 … each round multiplies by 0.75. Round 10 is about 84 dollars; round 20 is under 5.
- Limit: **price 0, volume 0.** A market in which every trade would create 50% of value completes no trades at all.

$$
\begin{aligned}
&\text{Equilibrium condition: } p = 1.5 \times E[v \mid v \le p] = 1.5 \times p/2 = 0.75p\\
&\qquad \Rightarrow\; \text{the only solution is } p = 0\\
&\text{Generalized: buyer's multiplier } k \text{, worst car worth } a\text{:}\\
&\qquad p^{*} = k\cdot a/(2 - k) \quad (\text{for } k < 2)
\end{aligned}
$$

The second line says two things. First, as long as \(k < 2\) (the buyer's premium is under 100%) and the worst car is worth \(a = 0\), the market goes to zero. Second, if even the worst car is worth something — say \(a = 500\) — then \(p^{*} = 1.5 \times 500 / 0.5 = 1{,}500\): cars worth between 500 and 1,500 trade, **about two-thirds of the market survives**. Partial collapse rather than death. That is one reason real used-car markets still exist: quality has a floor. In the demo you can drag both sliders and watch.

The general shape of **adverse selection**: **the people who decide whether to participate hold the private information that determines what participants are worth.** It is everywhere:

- **Insurance.** People who know they are unhealthy are keener to buy cover; premiums are set on average risk; the healthy leave; the pool gets sicker; premiums rise again. Rothschild and Stiglitz (1976) showed a competitive equilibrium in such a market may not exist at all.
- **Credit.** The higher the interest rate, the more the willing borrowers are the ones planning to default or gamble. That is Stiglitz and Weiss's 1981 explanation of why banks ration credit rather than raise rates.
- **Startup fundraising.** Why would an allocation in a hot round “leak” down to you, a small angel? **Why is this deal available to me?** If the answer is “because everyone who could see more clearly passed,” you are the buyer of that car — the twin of the winner's curse in [[winners-curse|Stage 6.2]].

The remedies are just as general: **warranties** (keep the risk with the informed party), **third-party inspection** (make private information public), **dealer reputation** ([[reputation|Stage 3.3]]: a shop that wants to be in business in ten years can't sell you a lemon), **certification**, and the subject of the rest of this lesson — **costly signals sent by the informed party itself**.

### ② Spence's diploma: education as a costly signal, and solving for the separating equilibrium

Michael Spence's “Job Market Signaling” (1973) asked a deliberately perverse question: **if education raised productivity by exactly nothing, would people still go to school?** Yes — as long as it can “say” who the students are.

Here is a version you can solve by hand. Workers come in two types: low-ability workers produce 100, high-ability workers 200; a fraction \(\lambda\) are high-ability (start with 0.5). A worker can choose \(e\) years (or “units”) of education. Education contributes nothing to productivity but has a cost: **20 per unit for the low type (\(c_L = 20\)) and 10 per unit for the high type (\(c_H = 10\))** — the able find school easier. Employers see only \(e\), not type, and competition makes them pay **expected productivity given \(e\)**.

A **separating equilibrium** is a self-confirming set of expectations: employers believe “\(e^{*}\) means high-ability, 0 means low-ability,” so they pay \(w(e^{*}) = 200\) and \(w(0) = 100\); given that schedule, high types really choose \(e^{*}\) and low types really choose 0 — beliefs confirmed by behavior, behavior sustained by beliefs. It needs two conditions:

$$
\begin{aligned}
&\text{Low type does not mimic: } && 100 \ge 200 - 20\cdot e^{*} &&\Rightarrow\; e^{*} \ge 5\\
&\text{High type is willing to signal: } && 200 - 10\cdot e^{*} \ge 100 &&\Rightarrow\; e^{*} \le 10
\end{aligned}
$$

The low type's arithmetic is clearest as a table (with \(e^{*} = 5\)):

<table class="pm"><tr><th>Low type's choice</th><th>Wage paid</th><th>Cost of education</th><th>Net</th></tr><tr><th>No education (treated as low)</th><td>100</td><td>0</td><td class="hl">100</td></tr><tr><th>5 years (treated as high)</th><td>200</td><td>20 × 5 = 100</td><td>100</td></tr><tr><th>4 years (still treated as low)</th><td>100</td><td>80</td><td>20</td></tr></table>

At \(e^{*} = 5\) the low type is exactly indifferent; one unit more and mimicking is a loss. The high type takes 5 years and nets \(200 - 50 =\) **150**, far better than the 100 from staying out. So **every \(e^{*}\) between 5 and 10 is a separating equilibrium** — a whole interval of them. That is the “too many equilibria” problem Spence discovered, and part ③ deals with it.

<figure><svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Spence's separating equilibrium: two indifference lines pin down 5 ≤ e* ≤ 10</text><rect x="298.3" y="40" width="208.4" height="240" fill="var(--orange-soft)" opacity="0.55"/><line x1="90" y1="280" x2="600" y2="280" stroke="var(--line)" stroke-width="1.5"/><line x1="90" y1="280" x2="90" y2="40" stroke="var(--line)" stroke-width="1.5"/><text x="340" y="308" text-anchor="middle" font-size="11" fill="var(--muted)">Years of education e →</text><text x="90" y="296" text-anchor="middle" font-size="10.5" fill="var(--muted)">0</text><text x="298.3" y="296" text-anchor="middle" font-size="10.5" fill="var(--muted)">5</text><text x="506.7" y="296" text-anchor="middle" font-size="10.5" fill="var(--muted)">10</text><text x="82" y="249" text-anchor="end" font-size="10.5" fill="var(--muted)">100</text><text x="82" y="78" text-anchor="end" font-size="10.5" fill="var(--muted)">200</text><text x="60" y="160" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 60 160)">Wage w →</text><line x1="90" y1="245.7" x2="298.3" y2="245.7" stroke="var(--ink)" stroke-width="2.5"/><line x1="298.3" y1="245.7" x2="298.3" y2="74.3" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 4"/><line x1="298.3" y1="74.3" x2="590" y2="74.3" stroke="var(--ink)" stroke-width="2.5"/><text x="180" y="236" text-anchor="middle" font-size="10.5" fill="var(--ink)">Employer's wage schedule w(e)</text><line x1="90" y1="245.7" x2="340" y2="40" stroke="var(--blue)" stroke-width="2"/><line x1="90" y1="245.7" x2="590" y2="40" stroke="var(--orange)" stroke-width="2"/><text x="346" y="46" text-anchor="start" font-size="10.5" fill="var(--blue)">Low type's indifference line (slope c_L = 20)</text><text x="415" y="127" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">High type's line (slope c_H = 10)</text><circle cx="90" cy="245.7" r="7" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="102" y="264" text-anchor="start" font-size="11" font-weight="700" fill="var(--blue)">Low type: e = 0, w = 100</text><circle cx="298.3" cy="74.3" r="7" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2.5"/><text x="290" y="62" text-anchor="end" font-size="11" font-weight="700" fill="var(--orange-ink)">High type: e* = 5, w = 200</text><circle cx="506.7" cy="74.3" r="6" fill="var(--surface-2)" stroke="var(--orange)" stroke-width="2" stroke-dasharray="3 2"/><text x="508" y="96" text-anchor="start" font-size="10" fill="var(--muted)">e = 10: high type's limit</text><text x="402.5" y="272" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">Separating range 5 ≤ e* ≤ 10</text></svg><figcaption>Years of education on the horizontal axis, wage on the vertical. The two straight lines through (0, 100) are the two types' indifference curves: the low type needs 20 more in wages for each extra year to break even (blue, steep); the high type needs only 10 (teal, flat). The employer's wage schedule is the black step. Separation requires the point \((e^{*}, 200)\) to lie on or below the blue line (low type won't mimic) and on or above the teal line (high type is willing), which leaves only the shaded band from 5 to 10. The two curves cross exactly once — that is the single-crossing condition.</figcaption></figure>

The key geometric fact in the figure is the **single-crossing condition** (also called the Spence–Mirrlees condition): **the two types' indifference curves cross at most once**, because the high type's marginal rate of substitution — wage per unit of education — is always lower. Without it, “more \(e\)” would not map monotonically onto “higher type” and the signal could not be read. It is the foundation under every signaling and screening model ([[screening|Stage 4.3]]).

Now the sentence that makes educators uncomfortable: **in this model, education is a social waste.** The high type burns 50 of real resources and total output does not move; all the signal does is get the **allocation** of 200 and 100 right. Privately, school is perfectly rational; socially, if employers could see type directly, the 50 would be saved. The other side deserves its strongest statement: **human capital theory** (Becker, Mincer) holds that education raises productivity, and reality is almost certainly a mixture — what medical school teaches is obviously useful, while a large slice of an elite MBA may be sorting. Part ⑥ looks at the evidence. For now keep the structure: **the private return to a signal can far exceed its social return**, which is why signals get over-supplied — a credentials arms race.

### ③ Separating, pooling and the multiplicity problem: how the Intuitive Criterion picks the cheapest one

Part ② left two loose ends. First, the separating equilibria form an interval (5 to 10). Second, there are also **pooling equilibria**: employers believe “whatever \(e\) is, this is a random draw,” so they pay everyone expected productivity \(0.5 \times 200 + 0.5 \times 100 =\) **150**; since schooling does not move the wage, nobody goes; the belief is confirmed. And there are stranger pooling equilibria still: employers believe “anyone with less than \(e = 3\) is low-ability,” so everyone takes 3 years and everyone earns the same 150 — a **purely wasteful pool**, also self-consistent.

A theory with a pile of equilibria predicts nothing. This is the **multiplicity problem** of signaling games, and its root is that for education levels nobody reaches in equilibrium, Bayes' rule **says nothing** about what the employer should believe — any off-path belief is admissible, and absurd beliefs prop up absurd equilibria.

In 1987 In-Koo Cho and David Kreps, in “Signaling Games and Stable Equilibria,” proposed the **Intuitive Criterion** to cut away unreasonable beliefs. In plain words: **if a deviation could never pay for some type no matter what the employer believed afterwards, the employer should not believe the deviator is that type.** Run it twice on the same numbers:

- **Killing the pool (\(e = 0\), wage 150).** Suppose someone deviates to \(e = 3\). A low type, even if paid 200, nets \(200 - 60 = 140 < 150\) — **he would never do this**. So on seeing \(e = 3\) the only sensible inference is “high type,” pay 200; the high type nets \(200 - 30 = 170 > 150\) and **really does deviate**. The pool cannot stand.
- **Killing wasteful separation (say \(e^{*} = 8\)).** Consider a deviation to \(e = 5.5\). A low type nets at most \(200 - 110 = 90 < 100\) — never. So the employer infers “high type” and pays 200; the high type nets \(200 - 55 = 145 > 120\) and deviates. \(e^{*} = 8\) cannot stand, nor can any \(e^{*} > 5\).

Only **\(e^{*} = 5\)** survives: the point where the low type is just unwilling to mimic, the least-cost separating equilibrium, known in the literature as the Riley outcome (Riley 1979). That is where the demo's “least-cost \(e^{*}\)” comes from.

Now an honest twist. Raise the share of high types to \(\lambda = 0.7\). The pooling wage becomes 170, while the high type's net under separation is still 150. **Everyone prefers the pool** — low types get 170 instead of 100, high types 170 instead of 150 — yet the Intuitive Criterion still kills it (deviate to \(e = 2\): the low type gets at most \(160 < 170\) and won't; the high type gets \(180 > 170\) and will). Separation here is **an arms race nobody wants and nobody can leave**: as long as employers read signals, high types must send them. This is a well-known criticism of the criterion (Mailath, Okuno-Fujiwara and Postlewaite's 1993 “undefeated equilibrium” chooses differently), and the lesson is that **a refinement is itself a choice loaded with assumptions**, not a law of nature.

One more case: the **semi-separating equilibrium** (a mixed signal). Low types mimic with some probability, so the wage paid on seeing the signal lands between 100 and 200, and that intermediate wage is exactly what makes the low type indifferent between mimicking and not — the mixed-strategy logic of [[mixed-strategies|Stage 1.4]] imported into a game of information.

### ④ Signals everywhere: find the cost asymmetry in each example

To decide whether something is a genuine signal, ask one question: **is it cheap for the good type and expensive for the bad one?** Run the ruler over the classics:

- **Warranties** (Grossman 1981). The expected repair bill on a good car is small; on a lemon it is large. A one-year warranty costs the good seller 50 and the lemon's seller 500 — the buyer reads quality off “will he offer it?”
- **Money-burning advertising** (Nelson 1974; Milgrom and Roberts 1986). A Super Bowl ad carries no product information, yet it is informative: only a brand that expects **repeat purchases** can recoup the spend; a shoddy product gets one sale and no second, so the same budget is pure loss for it. Milgrom and Roberts showed that **a high price and advertising can jointly serve as a signal** — the origin of “price as a quality signal” in [[behavioral-pricing|Stage 17.5]].
- **Dividends** (Bhattacharya 1979) and **IPO underpricing** (Allen and Faulhaber 1989; Welch 1989). A firm with shaky cash flow cannot sustain a steady dividend; a good firm can afford to sell its first day cheap because it knows it can issue more shares later at a high price — [[auctions-in-practice|Stage 6.6]] will meet this again.
- **Luxury goods** (Veblen 1899). A 50,000-dollar watch does not keep better time; its function is precisely that **others cannot afford it**. Once everyone can, it is dead as a signal.
- **The peacock's tail** (Zahavi's handicap principle, 1975). A huge tail is a burden when fleeing a predator, but precisely because **only a genuinely strong male can carry it**, females read it as a certificate of health. [[evolutionary-games|Stage 3.5]] on evolutionary games explains it without any rationality at all.
- **Open-source contributions and GitHub portfolios.** A working project is a few weekends for someone who can write it and impossible for someone who can't — and **the content can be verified** — which is why it beats a résumé line saying “proficient in Python.”
- **Costly commitments in negotiation** ([[chicken-commitment|Stage 2.3]]). Throwing the steering wheel out of the window is credible because it is catastrophic for someone who planned to swerve and irrelevant to someone who planned to go straight.

Turn the ruler around and **when signals fail** has only two answers:

1. **The cost is the same for both types.** Saying “our product is excellent” takes the same effort for a good firm and a bad one — that is cheap talk, and [[cheap-talk|Stage 4.4]] covers the narrow conditions under which it can mean anything.
2. **The bad type can afford it too.** When diplomas are universal, when warranties get cheap enough for lemon sellers to offer, when a portfolio can be generated with one click, the lower bound of the separating interval (the threshold at which the bad type stops mimicking) climbs toward the upper bound (the most the good type will pay), and the interval squeezes to nothing — **the equilibrium slides from separation back to pooling.** The demo's “cost equalizer” slider is exactly this process.

### ⑤ Founders and investors: computing which signals the bad type cannot afford to mimic

(What follows is an analytical framework with historical cases; **it is not investment or legal advice**.)

**Founders signaling to investors.** Suppose an early-stage company is one of two true types: a good company (worth 10 million post-money) or a bad one (worth 2 million). The founder knows which; the VC can't tell. The VC invests 1 million this round. If taken for good, the valuation is 10 million and the VC gets 10%; if taken for bad, 2 million and the VC gets 50%. Now do the bad founder's arithmetic:

- Identified as bad: keeps 50% of a 2-million company, worth **1.0 million**.
- Successfully passes as good: keeps 90% of 2 million, worth **1.8 million**. The gain from mimicking is 0.8 million.

Signal one: **the founder puts \(X\) of personal money into the round.** The good founder buys her own stock at a fair 10-million valuation, so her true cost is only illiquidity and concentration risk; call it \(0.2X\). The bad founder buys stock truly worth 2 million at a 10-million price: each dollar buys twenty cents, so his cost is **\(0.8X\)**. He stays honest when \(0.8X \ge 0.8\) million, i.e. **\(X \ge 1\) million**. Being mistaken for bad would shrink the good founder's stake from 9 to 5 million, so she is willing as long as \(0.2X \le 4\) million — up to \(X = 20\) million. The separating range is 1 to 20 million; the least-cost signal is **1 million of the founder's own money**. That is why “real skin in the game” is the hardest signal a VC can get — and its limit: **most good founders don't have a million dollars.** This is the famous soft spot of signaling — **when the good type cannot afford the signal, the poor-but-good get misclassified as bad** — and why VCs lean on screening instead (tranches and milestones, [[screening|Stage 4.3]]).

Signal two: **quitting your job.** Giving up a 300,000 salary costs both types the same — **no cost asymmetry** — so it separates “serious” from “dabbling,” not “good” from “bad.” Signal three: **a paying pilot customer.** Not a money-burning signal but **verifiable evidence** (disclosure in Grossman's sense): the bad company can't produce it, not because it is expensive but because it is impossible. That is the strongest class of all, and its importance rises in the AI era.

**Investors signaling to founders.** The asymmetry runs both ways: the founder can't tell a VC who helps from one who only nags for metrics. Leading the round (money and name on the line), a board seat (time on the line), and a reputation that past portfolio founders can verify ([[reputation|Stage 3.3]], [[reputation-systems|Stage 17.1]]) all cost a bad VC more than a good one.

**Companies signaling to customers.** If a SaaS product's refund rate is 2%, an unconditional money-back guarantee costs about 2% of revenue; if the product is bad and the refund rate would be 30%, the guarantee is suicide. So “30-day no-questions refund” is cheap for a good product and lethal for a bad one — exactly what separation needs. SOC-2 compliance, public incident reports and roadmaps can be signals too, but each must pass the ruler: **a roadmap with no record of delivery is cheap talk.** Price is a signal as well — [[price-discrimination|Stage 11.3]] and [[behavioral-pricing|Stage 17.5]] cover when a high price reads as “quality” and when as “rip-off.”

**The AI twist.** A polished portfolio, a moving essay, a clean code sample used to cost the good type dozens of hours and be nearly impossible for the bad type; now both take minutes. In the language of part ④: **\(c_L\) collapses to \(c_H\), the separating interval shrinks to zero, and the equilibrium returns to pooling** — recruiters and admissions officers face a stack of equally beautiful materials and can only bid the average, dragging the good down and lifting the bad: the smell of a lemons market. The new costly signals will be whatever **AI still cannot fake at symmetric cost**: live, time-boxed work samples; deliveries a third party can verify; engagements with a deposit or trial period; endorsements by people with reputations at stake. [[founder-strategy-ai|Stage 19.6]] takes this thread to its end.

### ⑥ Evidence and honest limits: is a diploma human capital or a signal? Did the lemons market really collapse?

**Is the return to education human capital or signaling?** Thirty years of argument, hard evidence on both sides, and each deserves its strongest version.

- **The human-capital side.** Angrist and Krueger (1991) used quarter of birth as an instrument — compulsory-schooling laws let children born early in the year drop out sooner — and found that the extra schooling the law **forced** on people raised earnings, roughly 7%–10% per year. Those people mostly earned no new credential, which a pure signaling story struggles to explain. Card's 1999 survey put quasi-experimental returns to a year of schooling at roughly 6%–10%.
- **The signaling side.** **Sheepskin effects** (Hungerford and Solon 1987; Jaeger and Page 1996): the diploma year pays far more than any other, with jumps at year 12 and year 16 — if school were only about learning, the last year should not be special. Bryan Caplan's The Case Against Education (2018) is the strongest statement: he estimates that between half and 80% of the return is signaling, pointing to how little people retain, how rarely employers check transcripts, and credential inflation.
- **Evidence in between.** Altonji and Pierret (2001) found that employers **learn**: a few years into a job, wages track true ability more and the credential less, so the signal's value **decays** and the share it explains may be smaller than Caplan's figure.

The honest conclusion: **both are real, and the mix varies by field, country and era.** For a founder the useful lesson is operational: when hiring, design a signal that is cheaper and harder to fake than a diploma (a paid one-week work trial); when running a school, recognize that half of what you sell is the certificate.

**Did the lemons market actually collapse?** Akerlof's model is a stripped-down extreme, and the tests are instructive. Eric Bond (1982) compared maintenance records of used pickup trucks with those of same-age, same-mileage trucks kept by their original owners and **found no evidence the used ones were worse** — no collapse, no pile of lemons. Later studies (Genesove 1993 on dealer auctions; Lewis 2011 on eBay Motors) found **mild adverse selection**, and found that the more photos and condition detail a listing disclosed, the closer its price tracked quality. Insurance has even shown **advantageous selection** (Finkelstein and McGarry 2006): cautious people both buy more cover and have fewer accidents.

None of this overturns Akerlof; it confirms the second half of his paper: **institutions exist precisely to keep lemons markets from collapsing.** CarFax histories, certified pre-owned programs, eBay feedback ([[reputation-systems|Stage 17.1]]) — each turns private information public, or turns a one-shot game into the repeated game of [[folk-theorem|Stage 3.1]]. Sometimes the strongest evidence for a theory is not that the disaster it predicts happened, but that **people spend enormous resources making sure it doesn't.** That is where mechanism design ([[what-is-mechanism-design|Stage 5.1]]) begins: if asymmetric information kills trades, design rules that squeeze the information out — and screening, next lesson, is the first exercise in that craft.

## @analogy
Picture a small town's matchmaking market. There are two kinds of young people, reliable and unreliable, and you cannot tell them apart by looking. The matchmaker knows only that it's roughly half and half.

The first thing that happens: **the unreliable ones show up most eagerly.** The reliable ones have other options and feel that being priced as “average” is a bad deal, so they stop coming; the pool gets worse; the matchmaker's assessments drop; even fewer reliable people come. A few years on, the market holds only the people nobody wants. That is Akerlof's market for lemons — not because the matchmaker is dim, but because she guessed right at every step.

The second thing: one young man finds a way out. He publicly posts a 100,000 bond with his prospective in-laws — “forfeited if I am at fault within three years of the wedding.” For someone who intends to be a good husband the bond costs almost nothing: the money comes back. For someone who doesn't, it is 100,000 in real money. So the reliable start posting bonds, the unreliable can't, and the matchmaker reads “who dares to post?” as “who is reliable?” That is Spence's signal: **the bond makes nobody more reliable, but it separates the reliable from the unreliable.**

The third thing is the one to remember. A company opens in town that will cheaply insure anyone's bond. From the next morning everyone posts one, and the matchmaker is blind again — **once the bad type can afford the same signal, the signal is dead.** The reliable must find something new that the unreliable still cannot afford. That is the morning we are living through now, staring at AI-generated résumés and portfolios.

## @misconceptions
- **“The lemons market collapses because buyers are stupid or paranoid.”** — The opposite. Buyers in Akerlof's model update correctly by Bayes' rule at every step: at price \(p\) the cars on offer really do average \(p/2\), and paying \(0.75p\) is exactly right. Collapse is the product of correct reasoning, not a flaw in it. A “trusting” buyer who paid 1,500 on the assumption of average quality 1,000 would lose money systematically. So the fix is not to ask buyers to trust more; it is to change the information structure — warranties, inspection, reputation, signals.
- **“The signaling model proves education is useless.”** — Spence **assumed** education adds nothing to productivity in order to show that it still has equilibrium value even then — a thought experiment, not an empirical verdict. In reality education is almost certainly a mix of human capital and signaling, in proportions that vary by field and country (Angrist–Krueger points one way, sheepskin effects the other). The model's real contribution is to **isolate** the signaling component and show it can be over-supplied.
- **“If an action is expensive, it's a credible signal.”** — Expensive is not enough; it has to be **more expensive for the bad type than for the good type**. Quitting a job costs the founder of a good company and the founder of a bad one the same, so it barely distinguishes quality; the founder investing her own money costs the bad founder four times what it costs the good one, and that is what separates them. For any signal ask one question: how much more does the bad type pay to mimic it?
- **“A separating equilibrium is better for everyone, because information gets revealed.”** — Not necessarily. When high types are common (say 70%), the pooling wage of 170 beats the high type's 150 net in the separating equilibrium, and low types prefer 170 to 100 too — **everyone prefers the pool**, yet as long as employers read signals, high types are forced to send them. Separation can be an arms race nobody wants: the private return to the signal exceeds its social return, which is the engine of credential inflation.
- **“The Intuitive Criterion is part of the definition of equilibrium; anything that fails it isn't an equilibrium.”** — Pooling equilibria and wasteful separating equilibria are perfectly legitimate perfect Bayesian equilibria. The Intuitive Criterion is a **refinement** proposed by Cho and Kreps in 1987, adding the assumption that employers won't hold obviously unreasonable beliefs about deviators. It is powerful but not gospel: the “undefeated equilibrium” of Mailath, Okuno-Fujiwara and Postlewaite (1993) can select pooling in the same example. A refinement is a choice with assumptions; say which one you are using.

## @quiz
1. In Akerlof's example, sellers' values are uniform on 0–2,000 and buyers value cars at 1.5 times the seller's value. If the market price is 800, what are the average quality of cars on offer and the buyer's willingness to pay?
   - [ ] 1,000 and 1,500
   - [x] 400 and 600
   - [ ] 800 and 1,200
   - [ ] 400 and 800
   > At 800 only cars with \(v \le 800\) are offered, so average quality is **400**; buyers pay 1.5 times that, **600** \(< 800\). The price keeps sliding — each round multiplies by 0.75 — until it hits zero.

2. Spence's model: productivities 100/200, education costs \(c_L = 20\) and \(c_H = 10\) per unit. If \(c_L\) falls to 12, the range of separating \(e^{*}\) becomes:
   - [ ] \(5 \le e^{*} \le 10\) (unchanged)
   - [x] \(8.33 \le e^{*} \le 10\)
   - [ ] \(10 \le e^{*} \le 12\)
   - [ ] No separating equilibrium exists
   > Low type won't mimic: \(100 \ge 200 - 12e \Rightarrow e \ge 100/12 \approx\) **8.33**; high type is willing: \(e \le 100/10 = 10\). The interval shrinks from \([5, 10]\) to \([8.33, 10]\). If \(c_L\) falls all the way to 10 the lower bound catches the upper bound and separation vanishes — “once the bad type can afford it, the signal is dead.”

3. Which of the following is **not** a signal in Spence's sense (costlier for the bad type)?
   - [ ] A used-car dealer offers a one-year warranty
   - [ ] A brand runs a Super Bowl ad with no product information
   - [ ] A SaaS company offers a 30-day no-questions refund
   - [x] A startup writes “our product is the best in the industry” on its website
   > Warranties and refund guarantees cost low-quality sellers far more; money-burning ads pay off only for high-quality brands that earn repeat purchases. A **bare claim** costs a good firm and a bad firm exactly the same — that is cheap talk ([[cheap-talk|Stage 4.4]]) and carries no credible information.

4. How does the Intuitive Criterion (Cho–Kreps 1987) eliminate the pooling equilibrium in which nobody gets educated and everyone earns 150?
   - [ ] It proves the pooling equilibrium is not a Nash equilibrium
   - [ ] It assumes employers always treat deviators as high types
   - [x] There is some \(e\) (e.g. 3) at which a low type would lose even if treated as high, so a deviator must be a high type — and a high type really wants to deviate
   - [ ] It requires every equilibrium to be Pareto efficient
   > A low type choosing \(e = 3\) nets at most \(200 - 60 = 140 < 150\), **so he never does it whatever the employer believes**; hence the employer should infer the deviator is a high type and pay 200, and the high type nets \(170 > 150\) and genuinely deviates. The pooling beliefs are unreasonable and the equilibrium is discarded. The criterion changes nothing about the definition of Nash equilibrium and demands no Pareto efficiency.

5. AI makes portfolios and application essays nearly free for everyone. In the language of this lesson, what does that mean for the hiring market?
   - [x] \(c_L\) and \(c_H\) fall to roughly equal levels, the separating interval shrinks to zero and the equilibrium moves toward pooling; the market needs new signals whose faking cost is still asymmetric
   - [ ] Signals become more effective because everyone can now present themselves
   - [ ] High types benefit because their portfolios also look better
   - [ ] The market automatically switches to pricing human capital and no longer needs signals
   > Signals work through **cost asymmetry**. When the bad type can afford the signal too, the low type's no-mimic threshold (\(100/c_L\)) catches up with the high type's ceiling (\(100/c_H\)) and separation disappears. Recruiters can only bid the average — the good are dragged down, the bad lifted, the flavor of a lemons market. The new signals will be whatever AI still cannot fake at symmetric cost: live work samples, verifiable deliveries, trials with a deposit, endorsements by people with reputations at stake.

## @further
- [Akerlof (1970), “The Market for ‘Lemons’: Quality Uncertainty and the Market Mechanism”, QJE — the original](https://academic.oup.com/qje/article-abstract/84/3/488/1896241)
- [Spence (1973), “Job Market Signaling”, QJE — education as a costly signal](https://academic.oup.com/qje/article-abstract/87/3/355/1909092)
- [Cho & Kreps (1987), “Signaling Games and Stable Equilibria”, QJE — the Intuitive Criterion](https://academic.oup.com/qje/article-abstract/102/2/179/1861697)
- [Nobel Prize 2001: Akerlof, Spence and Stiglitz — analyses of markets with asymmetric information](https://www.nobelprize.org/prizes/economic-sciences/2001/summary/)
- [Bryan Caplan, The Case Against Education (Princeton University Press, 2018) — the strong signaling view](https://press.princeton.edu/books/hardcover/9780691174655/the-case-against-education)
