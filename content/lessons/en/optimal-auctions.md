---
id: optimal-auctions
prereqs: four-auctions, revelation-principle
demo: myerson-reserve
---

# Myerson's Optimal Auction: Virtual Values & Reserve Prices

## @hook
[[four-auctions|Stage 6.1]] told you the four standard auctions raise the same revenue — so what is left for a seller to do? In 1981 Roger Myerson changed the question: not “which format?” but “**of all conceivable rules, which one maximizes expected revenue?**” The answer is startlingly short. Give every bidder a **virtual value** \(\psi(v) = v - (1 - F(v))/f(v)\); award the item to the highest virtual value; if even the highest is negative, **keep it**. With symmetric uniform bidders this is simply a **second-price auction with a reserve of 50**: two bidders, expected revenue rises from 33.3 to 41.7, at the cost of a 25% chance of no sale. This lesson takes the formula apart: why it is the monopolist's marginal-revenue curve, why the reserve does not depend on the number of bidders, why the optimal auction deliberately lets a lower-value bidder win, and why “one more bidder” beats any clever reserve.

## @intuition
You are selling a domain name. Two serious buyers, each with a private number in their head; all you know is that each number is roughly uniform between 0 and 100 thousand. [[four-auctions|Stage 6.1]] says first-price, second-price, English, Dutch — all give you an expected 33.3 thousand. It looks as though the seller has nothing to decide: pick a format, wait.

But there is one obvious move you would make anyway: **set a floor**. “Nothing below 50.” What does that do? With probability 25% (both buyers below 50) you sell nothing. But whenever at least one buyer is above 50, he pays at least 50 rather than the other buyer's low number. Work it out and expected revenue climbs from 33.3 to **41.7**. No format changed; you added one sentence and revenue rose by a quarter.

That raises a bigger question. If one sentence buys a quarter, is there a cleverer sentence? The space of rules is infinite — reserves, entry fees, discounts for some bidders, lotteries, making the runner-up pay something. Where should a seller stop?

In 1981 Roger Myerson, in “Optimal Auction Design,” searched that infinite space once and for all. His key was the revelation principle of [[revelation-principle|Stage 5.2]]: any equilibrium outcome of any auction can be reproduced by a direct mechanism in which bidders simply report their values, so it is enough to optimize over direct mechanisms. And a direct mechanism has only two parts: **who gets the item** (the allocation rule) and **who pays what** (the payment rule) — and [[revelation-principle|Stage 5.2]] showed that the payment rule is pinned down by the allocation rule. The problem collapses to one line: **choose an allocation rule that maximizes expected revenue.**

The answer introduces a new quantity. For each buyer, discount his value \(v\) to \(\psi(v) = v - (1 - F(v))/f(v)\), the **virtual value**. For the uniform distribution on \([0, 100]\), \(\psi(v) = 2v - 100\): a buyer worth 80 has virtual value 60, a buyer worth 50 has virtual value 0, a buyer worth 30 has virtual value −40. Myerson proved that **the seller's expected revenue equals the expected virtual value of the winner.** To maximize revenue, then, give the item to whoever has the highest virtual value — and if even that is negative, **do not sell**: selling to him loses money.

That sentence contains far more than it seems. First, the point where virtual value turns negative is the reserve price: \(\psi(r) = 0\) gives \(r = 50\), and **it depends only on the distribution, not on how many bidders there are.** Second, with symmetric bidders “highest virtual value” is the same person as “highest value,” so the optimal auction is just a second-price auction with a reserve — no fancier rule is needed. Third, with **asymmetric** bidders the two are not the same: the “strong” bidder whose distribution sits higher gets a bigger discount, and the optimal auction **deliberately lets a lower-value weak bidder win** — trading efficiency for revenue. Fourth, all of it presumes you know \(F\), and in 1996 Bulow and Klemperer proved something humbling: **one more bidder and no reserve at all always beats \(n\) bidders plus the cleverest reserve.**

Virtual value is not a tool only auctioneers use. It is the monopolist's **marginal-revenue curve**: read “the share of buyers worth more than \(v\)” as a demand curve, and virtual value is the marginal revenue of selling one more unit; the reserve is where \(\text{MR} = 0\). So pricing a product, flooring a domain sale, setting a floor on an ad slot, and telling an acquirer “below this we don't talk” are one and the same problem. By [[ad-auctions|Stage 6.5]] you will see Google and Meta ship that problem as a product feature; by [[compute-llm-auctions|Stage 19.3]] you will see compute and generated-content auctions in the AI era start again from this very formula.

**In this lesson we break it into six pieces:**

- **① The seller's real question: from “which format” to “which mechanism”**
- **② Virtual value: a marginal-revenue curve, and “revenue = the winner's virtual value”**
- **③ Four consequences, each computed: reserve 50, revenue 41.7, deliberate inefficiency and handicaps**
- **④ The practical toolkit: the behavioral side of reserves, entry fees, Bulow–Klemperer, and what to do when you don't know \(F\)**
- **⑤ Founder applications: selling a domain or a company, floors, posted prices, and when not to bother**
- **⑥ Honest limits: independence, risk neutrality, one item, and “revenue is not the only goal”**

## @mechanics
### ① The seller's real question: from “which format” to “which mechanism”

The revenue equivalence theorem of [[four-auctions|Stage 6.1]] is a **negative** result: among auctions with independent private values, risk-neutral symmetric bidders, and rules that always award the item to the highest value, the seller has nothing to choose. Myerson's 1981 paper “Optimal Auction Design” (Mathematics of Operations Research; he shared the 2007 Nobel with Hurwicz and Maskin) turned its attention to the qualifier — “always award the item to the highest value.” **What if you don't always give it to the highest value — or don't always sell?**

Set the problem up cleanly. One seller, one item, the seller's own value is 0 (or a cost \(c\); we use 0 below — \(c\) just shifts everything). There are \(n\) buyers; buyer \(i\)'s value \(v_i\) is private information, drawn independently from a distribution \(F_i\) with density \(f_i\). Buyers are risk-neutral: utility = value if they get the item, minus payment.

By the revelation principle of [[revelation-principle|Stage 5.2]] we need only consider **direct mechanisms**: each buyer reports \(\hat v_i\), and the mechanism returns an allocation \(x_i(\hat v)\) (the probability \(i\) gets the item) and a payment \(t_i(\hat v)\). Two constraints: **incentive compatibility** (IC — truth-telling is optimal for every type) and **participation** (IR — truth-telling yields expected utility \(\ge 0\)). [[revelation-principle|Stage 5.2]]'s envelope formula says that under IC, type \(v\)'s expected utility is \(U_i(v) = U_i(0) + \int_0^{v} \bar x_i(s)\,ds\), where \(\bar x_i(v)\) is \(i\)'s probability of winning when reporting \(v\) (averaged over the others' types), and **\(\bar x_i\) must be non-decreasing** — a higher report cannot lower your chance of winning (this is also sufficient for IC). Expected payment is therefore locked in by the allocation: \(\bar t_i(v) = v\cdot\bar x_i(v) - U_i(v)\). IR only requires \(U_i(0) \ge 0\), and of course the seller sets it to exactly 0 — not a cent more for the lowest type.

The seller's problem becomes: **over all monotone allocation rules \(x\), maximize \(\sum_i E[\bar t_i(v_i)]\).** A clean optimization problem; the next section solves it.

### ② Virtual value: a marginal-revenue curve, and “revenue = the winner's virtual value”

**Myerson's lemma.** Take \(\bar t_i(v) = v\cdot\bar x_i(v) - \int_0^{v} \bar x_i(s)\,ds\) and average over \(v\); integrate the second term by parts:

$$
\begin{aligned}
&E\Big[\int_0^{v} \bar x(s)\,ds\Big] = \int_0^{\infty} \bar x(s)\,(1 - F(s))\,ds\\
&\text{so } E[\bar t_i] = \int \bar x_i(v)\cdot\Big[v - \frac{1 - F_i(v)}{f_i(v)}\Big]\cdot f_i(v)\,dv\\
&\qquad\qquad = E[\psi_i(v_i)\cdot\bar x_i(v_i)]\\
&\text{where } \psi_i(v) = v - \frac{1 - F_i(v)}{f_i(v)} \text{ is the virtual value}
\end{aligned}
$$

Sum over the \(n\) buyers and you have the heart of the theorem: **the seller's expected revenue = \(E[\sum_i \psi_i(v_i)\cdot x_i(v)]\) = the expected virtual value of the winner** (counting 0 when nobody wins). This removes “how to charge” from the problem entirely — you only decide **who gets it**, and IC computes the money for you.

Uniform on \([0, 100]\): \(F(v) = v/100\), \(f = 1/100\), so \((1 - F)/f = 100 - v\) and **\(\psi(v) = 2v - 100\)**. Value \(80 \to 60\); value \(50 \to 0\); value \(30 \to -40\).

What is the subtracted term \((1 - F(v))/f(v)\)? It is the **information rent** discussed in [[revelation-principle|Stage 5.2]]: to make a buyer worth \(v\) tell the truth, you must let every buyer worth more than \(v\) earn a little extra, and that money leaks out of the seller's pocket. Virtual value = value minus the rent you pay for learning that value.

**Bulow and Roberts's picture (1989).** “The Simple Economics of Optimal Auctions” (Journal of Political Economy) pointed out that none of this is new: it is the **monopolist's marginal revenue**. Put \(q = 1 - F(v)\) on the horizontal axis — “the probability of selling at price \(v\),” i.e. quantity demanded — and price on the vertical axis; then the inverse of \(1 - F\), \(p(q)\), is the demand curve. Revenue \(R(q) = q\cdot p(q)\), and marginal revenue \(\text{MR}(q) = p + q\cdot p'(q) = p - q/f(p) = \psi(p)\). **Virtual value is MR.** The monopolist stops where \(\text{MR} = 0\) (with zero cost); the auctioneer sets the reserve where \(\psi = 0\) — the same point on the same line.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The Bulow–Roberts picture: demand, marginal revenue = virtual value, and the reserve at MR = 0</text><polygon points="80,50 340,200 80,200" fill="var(--orange-soft)"/><line x1="80" y1="40" x2="80" y2="280" stroke="var(--line)" stroke-width="1.5"/><line x1="80" y1="200" x2="600" y2="200" stroke="var(--line)" stroke-width="1.5"/><text x="600" y="215" text-anchor="end" font-size="11" fill="var(--muted)">q = 1 − F(v): probability of selling at price v →</text><text x="52" y="160" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 52 160)">price / marginal revenue</text><text x="72" y="54" text-anchor="end" font-size="10.5" fill="var(--muted)">100</text><text x="72" y="129" text-anchor="end" font-size="10.5" fill="var(--muted)">50</text><text x="72" y="204" text-anchor="end" font-size="10.5" fill="var(--muted)">0</text><text x="72" y="279" text-anchor="end" font-size="10.5" fill="var(--muted)">−50</text><text x="340" y="215" text-anchor="middle" font-size="10.5" fill="var(--muted)">0.5</text><text x="600" y="228" text-anchor="end" font-size="10.5" fill="var(--muted)">1</text><line x1="80" y1="50" x2="600" y2="200" stroke="var(--blue)" stroke-width="2.5"/><line x1="80" y1="50" x2="470" y2="275" stroke="var(--orange)" stroke-width="2.5"/><line x1="340" y1="200" x2="340" y2="125" stroke="var(--ink)" stroke-width="1" stroke-dasharray="4 3"/><line x1="80" y1="125" x2="340" y2="125" stroke="var(--ink)" stroke-width="1" stroke-dasharray="4 3"/><circle cx="340" cy="200" r="6" fill="var(--orange)" stroke="var(--surface-2)" stroke-width="2"/><circle cx="340" cy="125" r="5" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="352" y="118" text-anchor="start" font-size="11" font-weight="700" fill="var(--ink)">Reserve r* = 50 (the price on the demand curve at q* = 0.5)</text><text x="352" y="190" text-anchor="start" font-size="11" font-weight="700" fill="var(--orange-ink)">MR = ψ = 0 ⇒ q* = 0.5</text><text x="455" y="150" text-anchor="start" font-size="11" fill="var(--blue)">Demand p(q) = 100(1 − q)</text><text x="478" y="268" text-anchor="start" font-size="11" fill="var(--orange-ink)">MR(q) = 100 − 200q = ψ(p)</text><text x="600" y="90" text-anchor="end" font-size="10.5" fill="var(--muted)">q &gt; 0.5 ⇔ v &lt; 50: ψ &lt; 0</text><text x="600" y="105" text-anchor="end" font-size="10.5" fill="var(--muted)">rent &gt; value for these buyers: don't sell</text><text x="128" y="180" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">shaded area = single-buyer revenue 25</text></svg><figcaption>Read “the share of buyers worth more than v” as a demand curve (blue); virtual value is its marginal-revenue curve (teal). MR crosses zero at q = 0.5, which corresponds to a price of 50 — the reserve. The area between MR and the zero line over q ∈ [0, 0.5] (shaded) is 25, exactly the expected revenue from posting price 50 to one buyer; with n buyers you simply collect the highest virtual value whenever it lands in the positive region.</figcaption></figure>

**The theorem.** Assume each \(\psi_i\) is increasing (Myerson calls such distributions **regular**; uniform, normal and exponential all qualify). Then the optimal mechanism is: **award the item to the bidder with the largest \(\psi_i(v_i)\), if and only if that largest value is positive; otherwise keep it.** The proof is one sentence: to maximize \(E[\sum \psi_i x_i]\), put \(x\) pointwise on the largest positive \(\psi\); regularity guarantees the resulting \(\bar x_i\) is monotone, so it really is IC. Payments follow from the envelope formula: the winner pays the lowest value at which he would still have won. When a distribution is not regular (\(\psi\) has decreasing stretches) you “iron” it — replace \(\psi\) by its monotone version — and the optimal mechanism then runs a lottery over some intervals.

### ③ Four consequences, each computed: reserve 50, revenue 41.7, deliberate inefficiency and handicaps

**Consequence one: the reserve depends on the distribution, not on the head count.** The item goes unsold when \(\max_i \psi_i(v_i) \le 0\). With symmetric bidders that means the highest value has \(\psi(v) \le 0\), i.e. \(v \le r^{*}\), where **\(\psi(r^{*}) = 0\)**. Uniform \([0, 100]\): \(2r - 100 = 0\), **\(r^{*} = 50\)**. There is no \(n\) in that equation. One bidder, two bidders, eight bidders — the optimal reserve is 50 every time (Riley and Samuelson reached the same conclusion independently in “Optimal Auctions,” AER 1981). What changes with \(n\) is only how much the reserve is **worth**: the probability that the highest value falls below 50 is \((1/2)^{n}\), so the reserve is triggered less and less often.

**Consequence two: with symmetric bidders, the optimal auction = second-price auction + reserve \(r^{*}\).** With a common increasing \(\psi\), “highest \(\psi\)” and “highest \(v\)” are the same person; the winner pays the lowest value at which he would still win = \(\max(r^{*}, \text{second-highest value})\) — a second-price auction with a reserve. An English auction opened at \(r^{*}\), or a first-price auction with the same reserve, implements the same allocation and expected revenue (revenue equivalence, again).

**Compute \(n = 2\).** Two bidders, values independent uniform on \([0, 100]\), reserve \(r = 50\), second-price rule. Three cases:

- Both below 50 (probability \(0.5 \times 0.5 = 0.25\)): no sale, revenue 0.
- Exactly one above 50 (probability \(2 \times 0.5 \times 0.5 = 0.5\)): he pays the reserve, 50. Contribution \(0.5 \times 50 = 25\).
- Both above 50 (probability 0.25): the winner pays the second-highest value, whose conditional expectation is \(50 + 50/3 \approx 66.67\). Contribution \(0.25 \times 66.67 \approx 16.67\).

Total **41.67**, versus 33.33 without a reserve — a gain of 8.33 (+25%). Check it with virtual values: revenue = \(E[\psi(\text{highest value})\cdot\mathbf{1}\{\text{highest} \ge 50\}]\); the highest of two uniforms has density \(2v/10^{4}\), and \(\int_{50}^{100} (2v - 100)(2v/10^{4})\,dv = 41.67\). Two routes, one number. For general \(r\) with \(n = 2\), \(R(r) = 100/3 + r^{2}/100 - 2r^{3}/(3\cdot 10^{4})\); differentiate, \(2r/100 - 2r^{2}/10^{4} = 0 \Rightarrow r = 50\), a maximum.

Other head counts: \(n = 1\) gives 25 (versus 0 without a reserve — a second-price auction with one bidder and no reserve collects nothing); \(n = 3\) goes from 50 to 53.1; \(n = 5\) from 66.7 to 67.2; \(n = 8\) from 77.8 to 77.8, essentially no change. **The reserve is a thin-market tool.**

**Consequence three: with asymmetric bidders, the optimal auction deliberately lets the lower value win.** Bidder A is uniform on \([0, 100]\); bidder B is uniform on \([0, 200]\) — B is the “strong” bidder. \(\psi_A(v) = 2v - 100\), \(\psi_B(v) = 2v - 200\). For B to win we need \(\psi_B > \psi_A\), i.e. \(2v_B - 200 > 2v_A - 100\), or **\(v_B > v_A + 50\)**. Each also faces his own reserve: A needs \(v_A \ge 50\), B needs \(v_B \ge 100\).

Take \(v_A = 80\), \(v_B = 120\). B values the item more, so the efficient thing is to give it to B. But \(\psi_A = 60 > \psi_B = 40\), and Myerson gives it to **A**, who pays the lowest value at which he would still win, \(\max(50, v_B - 50) = 70\). Now take \(v_A = 80\), \(v_B = 140\): \(\psi_B = 80 > 60\), B wins and pays \(\max(100, v_A + 50) = 130\) — where an ordinary second-price auction would have charged him 80. **The point of the handicap is not that A wins often; it is that B pays a lot when he wins.** B knows that beating A by a little is not enough, so his high values can no longer free-ride on A's low ones.

Expected revenue (numerical integration): efficient second-price with no reserve, 41.7; second-price with the best common reserve (about 75), roughly 55.7; second-price with bidder-specific reserves of 50 and 100, roughly 62.5; the full Myerson mechanism (reserves plus a handicap of 50), **64.6**. A wins with the lower value 12.5% of the time — that wedge is the price paid in efficiency for revenue. Notice how the gain is distributed: from 41.7 to 62.5 is almost entirely reserves; the handicap squeezes out only 2.1 more. **In practice, bidder-specific reserves capture most of the value, and the handicap is the last small bite — and the most controversial one** (the bidding credits for small businesses in the FCC spectrum auctions of [[case-fcc-spectrum|Stage 15.2]] are a policy cousin of this logic, and their effects have been debated ever since).

**Consequence four: the revenue–efficiency trade-off.** Even with symmetric bidders the reserve creates inefficiency: a buyer worth 45 would pay 45, the seller's cost is 0, there is 45 of surplus on the table — and the mechanism refuses to trade. With two bidders the probability of “surplus but no sale” is 25%, and the expected surplus destroyed is \(\int_0^{50} v\cdot(2v/10^{4})\,dv = 8.3\) — which for the uniform case happens to equal exactly the seller's extra 8.3 (the two are not equal in general, but they are of the same order). **The seller's extra money comes from the buyers' lost information rent plus the surplus society throws away.** This is the mirror image of [[myerson-satterthwaite|Stage 5.5]]'s Myerson–Satterthwaite: there, bilateral trade *cannot* be efficient; here, a one-sided seller *does not want* to be.

### ④ The practical toolkit: the behavioral side of reserves, entry fees, Bulow–Klemperer, and what to do when you don't know F

**Reserve vs entry fee.** Riley and Samuelson (1981) showed that under the standard assumptions a suitably chosen entry fee (only bidders above some value threshold will pay to enter) implements the same allocation and revenue as a reserve. In practice the two differ: an entry fee shifts risk onto buyers, deters the risk-averse, and feels like “pay first, ask later”; a reserve is transparent. On eBay, the starting price is a reserve, a “secret reserve” is a second kind of reserve, and listing fees are approximately entry fees.

**The behavioral side of reserves.** In the theory a reserve merely switches between “not binding” and “binding.” Real people are not like that. A reserve is also an **anchor** (the anchoring heuristic of [[bounded-rationality|Stage 8.1]]): a high starting price raises people's estimate of what the item is worth but reduces the number who enter; a low starting price draws more people in, and once in, their sunk effort and the escalation of bidding push the final price up. David Reiley's 2006 field experiments on eBay, selling Magic: The Gathering cards, found that reserves did reduce the number of bidders and raise conditional sale prices, with the net revenue effect depending on the item and on how many bidders showed up — **the theory's direction is right; magnitudes need experiments.** [[behavioral-mechanism-design|Stage 13.2]] takes up how to write such regularities back into mechanism design.

**Bulow–Klemperer 1996: one more bidder beats the cleverest rule.** “Auctions Versus Negotiations” (AER) proves that for any regular distribution, **a second-price (or English) auction with \(n + 1\) bidders and no reserve earns at least as much as the optimal auction with \(n\) bidders.** Numbers: with \(n = 1\) the optimum is to post 50 and collect 25, while two bidders with no reserve yield 33.3; with \(n = 2\) the optimum is 41.7, while three bidders with no reserve yield 50. The intuition: everything the optimal auction extracts from \(n\) bidders comes from the threat of not selling; one more real competitor turns the threat into an actual bid, and wastes no trade. **The lesson for founders is extremely practical: spend the budget on finding the next serious buyer, not on tuning the reserve.** It is also a warning: a seller who explains high revenue by “clever rules” rather than “more bidders” is usually kidding himself.

**The Wilson doctrine: you don't actually know \(F\).** Robert Wilson argued in 1987 that good mechanisms should not depend on the designer's detailed knowledge of participants' beliefs and distributions — the “knowledge problem” that [[behavioral-mechanism-design|Stages 13.2]] and 13.3 develop. Myerson's mechanism depends on \(F\) everywhere: \(r^{*}\) is a function of \(F\), the handicap is a function of \(F_A\) and \(F_B\). Misestimate the distribution and the “optimal” auction can do worse than a plain second-price auction. Algorithmic mechanism design has two replies. **Simple is approximately optimal**: Hartline and Roughgarden (2009) showed that in many environments a second-price auction with a single well-chosen reserve captures a constant fraction of the optimal revenue. **Prior independence**: the “single sample” mechanism of Dhangwatnotai, Roughgarden and Yan (2015) draws one extra sample from the same distribution and uses it as the reserve (or uses one bidder's bid as another's reserve), guaranteeing at least half the optimal revenue without knowing \(F\) at all. Bulow–Klemperer is the ancestor of these results — it is itself a robust, \(F\)-free statement.

### ⑤ Founder applications: selling a domain or a company, floors, posted prices, and when not to bother

**Selling a domain, an NFT, a company.** Two serious buyers whose values you judge roughly uniform on 0–100 million. No floor: expected 33.3. Floor at 50: expected 41.7, with a 25% chance the deal dies. If your “cost” is not zero — the company is worth \(c\) to you if you keep running it — solve \(\psi(r) = c\): for the uniform case \(r^{*} = (100 + c)/2\), so \(c = 40\) gives \(r^{*} = 70\). **The floor is your outside option plus half the information rent, not “what you'd like to get.”** More important still is Bulow–Klemperer: rather than agonizing over the floor with two buyers, bring in a third — expected revenue jumps to 50 with no threat of walking away. That is why investment banks selling a company spend most of their effort **widening the buyer list** rather than engineering clever terms. (History and frameworks only; not investment or legal advice.)

**A marketplace's minimum bid.** Should a resale or auction platform impose a default starting price? Myerson's answer depends on **market thickness** ([[market-design-principles|Stage 7.4]]): in hot categories with a dozen bidders per item, a reserve adds almost no revenue and produces failed listings and bad reviews; in cold categories with one or two bidders, the reserve is the main source of revenue. The right product decision is not “whether” but **segmentation by category and expected bidder count**.

**Floor prices on ad exchanges.** [[ad-auctions|Stage 6.5]] covers ad auctions. On long-tail inventory where each impression attracts only one or two high bids, the floor price *is* Myerson's reserve. Google, Meta and the major exchanges all ship “floor optimization” as a product and algorithmic feature. Ostrovsky and Schwarz's Yahoo field experiment (Journal of Political Economy, 2023) set keyword-level reserves for search ads using Myerson's formula and **raised revenue meaningfully** — one of the few large-scale, real-world tests optimal auction theory has received.

**Pricing for a single buyer.** With \(n = 1\), Myerson's mechanism is **a posted price**: choose \(p\) so that \(\psi(p) = 0\). Two things follow. First, the screening menus of [[screening|Stage 4.3]] and the price discrimination of [[price-discrimination|Stage 11.3]] are the same problem as auctions at a different \(n\). Second, a monopolist “pricing where \(\text{MR} = \text{MC}\)” and a seller “setting the reserve where \(\psi = \text{cost}\)” are saying one sentence. When you price a SaaS product, you are running an \(n = 1\) Myerson auction against a crowd of buyers you cannot see, and \(1 - F\) is your demand curve.

**When not to bother.** Many bidders (\(n \ge 5\) with a not-too-skewed distribution), no confidence in \(F\), or a high reputational cost of failed sales ([[reputation|Stage 3.3]]) — in all three cases the theory itself tells you: set a mild floor to protect cost, then **spend your energy on attracting bidders.**

**The AI era: learning reserves from data.** Platforms run hundreds of millions of auctions a day; \(F\) is no longer an assumption but something to estimate. Sample-complexity results such as Cole and Roughgarden (2014) say how much history is needed to learn a near-optimal reserve. But a new problem appears: **buyers know you are learning.** In a repeated auction, a strategic buyer who deliberately underbids today lowers the reserve you will learn tomorrow — the work of Amin, Rostamizadeh and Syed (2013) on “strategic buyers against a learner” studies exactly this. [[compute-llm-auctions|Stage 19.3]] shows the new versions of this in compute and LLM ad auctions, and [[ai-agents-players|Stage 19.1]] asks how the game changes when the buyers themselves are AI agents.

### ⑥ Honest limits: independence, risk neutrality, one item, and “revenue is not the only goal”

First the strongest version of the theory: in a world of independent private values, risk-neutral bidders, one item, and a seller who knows the distributions, Myerson's answer is **complete and unimprovable** — not “a good method” but the optimum over **all** IC + IR mechanisms. The theorem's power is that it rules out infinitely many tricks.

Then the boundaries it admits.

**Independence.** Crémer and McLean (1988) showed that if bidders' values are even slightly correlated, the seller can in principle design a mechanism that **extracts the entire surplus**, using “your value reveals information about others' values” to construct side bets. The result is widely regarded as “too strong to be believed” (it leans heavily on distributional knowledge and risk neutrality), but it makes one thing clear: independence is not a harmless technicality; it is the foundation of the whole information-rent logic.

**Risk neutrality.** If bidders are risk-averse, first-price auctions raise more than second-price ([[four-auctions|Stage 6.1]] mentioned this), and Maskin and Riley (1984) showed that the optimal mechanism becomes more complex and may include “insurance” for losers.

**One item.** Optimal auctions for several distinct items have no general solution to this day — even with a single buyer and two items the optimal mechanism may require lotteries and randomized menus (the combinatorial auctions of [[combinatorial-auctions|Stage 6.4]] and the open problems of [[open-problems|Stage ∞.1]]). The tidiness of Myerson 1981 is the tidiness of a one-dimensional type.

**Behavior.** Real people do not shade as the theory says: they anchor on the reserve, escalate impulsively in the final minutes, and read a failed sale as a judgment on themselves. Theory gives the direction; magnitudes come from the experiments of [[experiments-ab|Stage 16.4]].

**Goals.** Revenue maximization is not always the seller's real objective. A new market needs **liquidity** (volume and word of mouth); a platform needs **perceived fairness** (the fairness preferences of [[fairness|Stage 9.1]] punish handicaps); a government wants **efficiency and industrial policy** ([[case-fcc-spectrum|Stage 15.2]]). Myerson gives you the optimum along the revenue dimension and an itemized bill of its costs; which dimensions go into the objective is the designer's own call. The value of knowing how to compute \(\psi\) is precisely that it lets you see how much you are giving up when you make that call.

## @analogy
Picture yourself at a market stall selling an old family clock, with two people looking it over. You don't know either one's private number; you only sense that “anywhere from 0 to 1,000” is possible. The straightforward move is to let them outbid each other and sell to the higher — on average you get 333.

An experienced stallholder says one sentence first: “**Not below 500.**” The sentence doesn't mean “I think it's worth 500.” It is a piece of arithmetic. A buyer worth 400 would pay 400, which looks like a deal — but to stop the higher-value buyers from pretending to be worth 400, the stallholder has already had to give them a hefty “bonus for not lying.” Myerson calls that bonus the information rent, and the value minus the rent the virtual value. The buyer worth 400 has a virtual value of −200: selling to him means the stallholder pays for the privilege. 500 is the point where rent and value break even. With the sentence, the average sale is 417; the cost is one day in four when the clock goes home unsold.

If one of the two is plainly a wealthy collector, the stallholder has another move: “You have to beat that gentleman by 500 before I'll sell to you.” It looks unfair to the collector and may hand the clock to the lower bidder — but it forces the collector to reach for something near his true number when he really wants it. A little efficiency traded for more revenue.

The most seasoned stallholder, though, will tell you something else: instead of scheming against two people, **carry the clock to where the crowd is.** One more genuine buyer and no floor at all yields 500 on average — more than every trick you can play on two. Cleverness in the rules has a ceiling; the number of bidders does not. That is the lesson Bulow and Klemperer taught every seller.

## @misconceptions
- **“The more bidders, the higher the reserve should be.”** — It is simpler than that, and the opposite of what intuition suggests: with symmetric regular distributions the optimal reserve is set by \(\psi(r^{*}) = 0\) alone, independent of \(n\) (always 50 for uniform \([0, 100]\)). The head count only changes how much the reserve is **worth**: +8.3 with \(n = 2\), essentially nothing with \(n = 8\). Reserves are a thin-market tool; in thick markets they mostly produce failed sales.
- **“The optimal auction gives the item to the highest bidder and then charges as much as it can.”** — Myerson's allocation rule is “give it to the highest **virtual value**.” With symmetric bidders that coincides with the highest value, but with asymmetric bidders it deliberately lets a lower-value weak bidder win (\(A \sim U[0,100]\) vs \(B \sim U[0,200]\): B must beat A by 50; the weak bidder wins with the lower value 12.5% of the time), and when the highest virtual value is negative it does not sell at all. Revenue maximization and efficiency part ways here explicitly.
- **“The reserve price is the seller's ‘asking price’ or cost.”** — The reserve solves \(\psi(r) = c\), where \(c\) is the seller's outside option or cost. For the uniform case \(r^{*} = (100 + c)/2\): 50 when cost is 0, 70 when cost is 40. It always sits above cost — the gap is the information rent the seller refuses to pay, not a psychological target.
- **“Since the optimal auction adds 25%, every seller should start by engineering the reserve.”** — Bulow–Klemperer 1996: an English auction with \(n + 1\) bidders and no reserve earns at least as much as the optimal auction with \(n\). Two bidders plus the optimal reserve yield 41.7; three bidders with no reserve yield 50. Recruit first, tune rules second — and remember that the optimal auction presumes you know \(F\); misestimate the distribution and it can lose to a plain second-price auction (the Wilson doctrine, prior-independent mechanisms).
- **“Myerson 1981 solved optimal auctions; what remains is application.”** — It solved the problem for **one item, independent private values, risk-neutral bidders and a seller who knows the distribution**. With correlated values Crémer–McLean's full surplus extraction changes everything; with risk-averse bidders the optimum is more complex; multi-item optimal auctions have no general solution ([[combinatorial-auctions|Stage 6.4]], [[open-problems|Stage ∞.1]]); and real people do not shade as the theory says. The theorem's strength is that it states precisely in which world it is the whole answer.

## @quiz
1. Values are independent and uniform on \([0, 100]\); the seller's cost is 0. What is the optimal reserve, and how does it vary with the number of bidders \(n\)?
   - [x] 50, independent of \(n\)
   - [ ] \(100\cdot(n - 1)/(n + 1)\), rising with \(n\)
   - [ ] \(50/n\), falling with \(n\)
   - [ ] \(100/3\), independent of \(n\)
   > The optimal reserve solves \(\psi(r) = 2r - 100 = 0\), so **\(r^{*} = 50\)**, and \(n\) does not appear in the equation. \(n\) only changes the probability \((1/2)^{n}\) that the reserve binds — how much it is worth. \(100(n - 1)/(n + 1)\) is the expected revenue of a no-reserve second-price auction, not a reserve.

2. Two bidders with independent uniform \([0, 100]\) values, second-price auction with a reserve of 50. What is expected revenue?
   - [ ] 33.3
   - [ ] 50
   - [x] 41.7
   - [ ] 25
   > Three cases: both below 50 (probability 0.25) yields 0; exactly one above 50 (probability 0.5) yields 50, contributing 25; both above 50 (probability 0.25) yields the second-highest value, conditional expectation 66.67, contributing 16.67. Total **41.67**. 33.3 is revenue without a reserve, 25 is the \(n = 1\) posted price of 50, and 50 is three bidders with no reserve.

3. A's value is uniform on \([0, 100]\), B's on \([0, 200]\). We observe \(v_A = 80\), \(v_B = 120\). What does Myerson's optimal auction do?
   - [ ] Gives it to B, who pays 80 (highest value wins, second price)
   - [x] Gives it to A, who pays 70 (\(\psi_A = 60 > \psi_B = 40\))
   - [ ] Gives it to B, who pays 130
   - [ ] Does not sell, because both virtual values are negative
   > \(\psi_A(80) = 2\cdot 80 - 100 = 60\) and \(\psi_B(120) = 2\cdot 120 - 200 = 40\). The higher virtual value is **A's**, despite his lower value. A pays the lowest value at which he would still win, \(\max(50, v_B - 50) = 70\). This is the optimal auction's handicap on the strong bidder — a 12.5% chance of inefficiency traded for higher expected revenue (\(41.7 \to 64.6\)).

4. A founder is selling her company. She has two serious buyers with values roughly uniform on \([0, 100]\). Which action raises the expected sale price the most?
   - [ ] Raise the floor from 0 to the optimal 50
   - [ ] Switch from open bidding to first-price sealed bids
   - [x] Bring in a third serious buyer and set no floor
   - [ ] Set a higher floor for the wealthier buyer
   > Bulow–Klemperer 1996: \(n + 1\) bidders with no reserve \(\ge\) the optimal auction with \(n\) bidders. Three buyers with no floor yield an expected **50**, above the 41.7 from two buyers plus the optimal floor. Changing the format does not change revenue (revenue equivalence); bidder-specific floors add nothing with symmetric buyers. Recruit first, then talk rules.

5. In the virtual value \(\psi(v) = v - (1 - F(v))/f(v)\), what is the best economic reading of the subtracted term?
   - [ ] The seller's marginal cost
   - [x] The information rent that must be conceded to make a buyer worth \(v\) tell the truth; \(\psi\) equals the monopolist's marginal revenue
   - [ ] The buyer's risk premium
   - [ ] The conditional expectation of the second-highest value
   > \((1 - F)/f\) is the **information rent** — the extra that IC forces the seller to leave to higher types. Bulow and Roberts (1989) showed that if \(1 - F\) is read as a demand curve, \(\psi\) is its **marginal revenue**; setting the reserve where \(\text{MR} = 0\) (or \(= \text{cost}\)) is the same problem as monopoly pricing.

## @further
- [Roger Myerson (1981), “Optimal Auction Design,” Mathematics of Operations Research 6(1) — the original paper (DOI)](https://doi.org/10.1287/moor.6.1.58)
- [The 2007 Sveriges Riksbank Prize in Economic Sciences: Hurwicz, Maskin and Myerson — the official overview of mechanism design theory](https://www.nobelprize.org/prizes/economic-sciences/2007/summary/)
- [Paul Klemperer's homepage — Auctions: Theory and Practice (2004), the full book online, including Bulow–Klemperer and the discussion of reserve prices](https://www.nuffield.ox.ac.uk/users/klemperer/)
- [Jason Hartline, Mechanism Design and Approximation — an open textbook that teaches Myerson's lemma, prior independence and single-sample mechanisms from a modern algorithmic angle](http://jasonhartline.com/MDnA/)
- [Tim Roughgarden's homepage — Twenty Lectures on Algorithmic Game Theory (lectures 3, 5 and 6: Myerson's lemma, revenue maximization, Bulow–Klemperer and prior-independent auctions)](https://timroughgarden.org/)
