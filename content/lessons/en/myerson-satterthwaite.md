---
id: myerson-satterthwaite
prereqs: revelation-principle, bargaining
demo: bilateral-trade-lab
---

# Myerson–Satterthwaite: Why Bilateral Trade Is Doomed to Inefficiency

## @hook
One seller, one buyer, each holding a private number — her cost \(c\), his value \(v\) — that the other cannot see. Whenever \(v > c\) the deal should happen. It often doesn't. In 1983 Roger Myerson and Mark Satterthwaite proved something every negotiation coach would rather not hear: **no trading rule whatsoever** can simultaneously make every worthwhile deal happen, make honesty each side's best policy, leave nobody worse off for showing up, and avoid outside money. Four wishes; at most three come true. It is not a failure of skill or of rationality — it is the price of private information itself. With values and costs uniform on 0–100, that price is a **wedge of 25**: a deal whose value exceeds cost by less than 25 will not get done by rational parties under any rule. Understand the wedge and you understand why mergers collapse, why people litigate, why intermediaries and thick markets earn their keep, and why no negotiating AI, however clever, can bargain it away.

## @intuition
You are selling a used car. To you it is worth 40 — below that you would rather keep driving it. To the buyer it is worth 60. Any price between 40 and 60 makes both of you better off; 20 units of “gains from trade” sit on the table waiting to be split. The oldest intuition in economics — Coase 1960: with zero transaction costs, rational parties always find the mutually beneficial deal — insists the car will sell.

In real life, deals that “obviously should happen” fall apart every day. Not because anyone is irrational, but because **neither side can see the other's bottom line**. The buyer does not say “I'll pay up to 60”; he says “50 or I walk.” You do not say “I'd take 40”; you say “nothing under 58.” Each fights for a share of the surplus and bets on the other's limit. Bet wrong, and the deal dies — a deal that was good for both.

The bargaining theory of [[bargaining|Stage 2.5]] assumed both sides know each other's valuations, which is why the Nash solution and Rubinstein's alternating offers always deliver an agreement. Once valuations become **private information**, the problem changes character: no longer “how do we split the pie” but “how do we get two people who each want to lie to tell the truth — and still divide the whole pie.” That is the mechanism-design question of [[what-is-mechanism-design|Stage 5.1]]. Picture a neutral intermediary: each side hands over a sealed number, and the intermediary announces whether trade happens and at what price. It wants a rule that does four things at once:

- **Efficiency**: trade whenever \(v > c\) — never miss a worthwhile deal.
- **Incentive compatibility**: reporting your true number is your best move (the revelation principle of [[revelation-principle|Stage 5.2]] says the outcome of *any* negotiation protocol can be reproduced by such a “just tell the truth” intermediary, so studying intermediaries is studying every possible way of bargaining).
- **Voluntary participation**: no type of buyer or seller loses by taking part — nobody can be forced in.
- **Budget balance**: what the buyer pays is exactly what the seller receives; the intermediary neither subsidizes nor skims.

In 1983, in the Journal of Economic Theory, Myerson and Satterthwaite proved: **as long as the buyer's range of values and the seller's range of costs overlap, the four cannot hold together.** If every worthwhile deal is to happen, someone must put money in. If nobody does, some worthwhile deals must be given up. That is the “doomed to inefficiency” of this lesson's title.

Why? In one sentence: **to make the buyer honest you must pay him an information rent** — he is tempted to understate his value, and the only way to buy his honesty is to promise that reporting high will not push the price up one-for-one. The seller needs the same rent for the same reason. Together the two rents exceed the surplus the trade creates. The books do not balance.

For founders this theorem matters enormously, because **nearly all of business is bilateral trade**: acquisition talks, enterprise price quotes, house sales, legal settlements, every match on a marketplace. A slice of these deals is **structurally undoable** — regardless of how smart or sincere the parties are. The theorem also shows where the exits are: subsidies (the cold-start incentives of [[platforms-as-designers|Stage 7.5]] are someone paying the wedge on the traders' behalf), market thickness ([[market-design-principles|Stage 7.4]]), and shrinking the private information itself (the screening of [[screening|Stage 4.3]], the collapse of information asymmetry in [[founder-strategy-ai|Stage 19.6]]). It draws a fundamental boundary of mechanism design, just as Arrow and Gibbard–Satterthwaite in [[impossibility|Stage 5.4]] drew the boundary of voting.

**In this lesson we break it into six pieces:**

- **① One buyer, one seller, four wishes: what the theorem says**
- **② Why it is impossible: the information-rent ledger and the 16.67 hole**
- **③ The second best: where the bargaining wedge of 25 comes from**
- **④ What it explains: collapsed mergers, endless lawsuits, intermediaries and thick markets**
- **⑤ Six ways around the boundary, and what each one costs — a founder's arithmetic**
- **⑥ Honest caveats: what the theorem does not say, and the surprise from experimental markets**

## @mechanics
### ① One buyer, one seller, four wishes: what the theorem says

Write the situation as a Bayesian game ([[bayesian-games|Stage 4.1]]). A seller owns one item worth \(c\) to her (her cost, or reservation value). A buyer values it at \(v\). Both numbers are **private information**: each knows their own, and only the distribution of the other's. Throughout we use the simplest assumption: **\(c\) and \(v\) are independent and uniform on 0 to 100.**

When “should” trade happen? The buyer gains \(v\) and the seller gives up \(c\), so welfare changes by \(v - c\). **Trade is efficient if and only if \(v > c\)** — the “first best.” Under the uniform distribution, \(v > c\) with probability 1/2, and the expected gains from trade in a random pair are

$$
E[\max(v - c, 0)] = 100/6 \approx 16.67
$$

A **mechanism** ([[what-is-mechanism-design|Stage 5.1]]) is a rule: each side reports a number; the rule decides whether trade occurs, what the buyer pays and what the seller receives. Myerson and Satterthwaite asked: can any rule satisfy all four of the following?

- **Ex-post efficiency**: for every realized pair \((c, v)\), trade happens if \(v > c\) and not if \(v < c\).
- **Bayesian incentive compatibility (BIC)**: given that the other side reports truthfully, truthful reporting maximizes my **expected** payoff. ([[revelation-principle|Stage 5.2]] explained that this is weaker than dominant-strategy incentive compatibility: honesty need only be optimal on average, not against every type of the other side.)
- **Interim individual rationality (interim IR)**: every type of buyer and seller, knowing their own number but only the distribution of the other's, expects a payoff of at least zero from participating. Nobody is forced in.
- **Budget balance**: the buyer's payment equals the seller's receipt; the rule injects no money and skims none (not even in expectation).

**Theorem**: whenever the supports of \(v\) and \(c\) overlap — some pairs \((c, v)\) should trade and some should not — **no mechanism satisfying the last three properties is ex-post efficient.** Four wishes; at most three.

“At most three” is not a figure of speech: drop any one property and there is a well-known mechanism that delivers the other three (part ②). The structure is exactly that of the Gibbard–Satterthwaite theorem in [[impossibility|Stage 5.4]] — not “it can't be done” but “you can't have it all.”

### ② Why it is impossible: the information-rent ledger and the 16.67 hole

**First, why honesty is expensive.** Try the “naive efficient rule”: each side reports a number; if the reported \(v\) exceeds the reported \(c\), trade at the midpoint of the two reports. It is ex-post efficient, budget balanced and voluntary. It is not incentive compatible. Take a buyer whose true value is 90. Reporting 90, he trades against every \(c\) below 90 (probability 0.9) at price \((90 + c)/2\), for an expected payoff of \(90^{2}/400 = 20.25\). Reporting 60, the trade probability drops to 0.6 but every trade is cheaper, and his expected payoff becomes \((90 \times 60 - 3 \times 60^{2}/4)/100 = 27\). Lying earns 6.75 more than honesty. In general the buyer's best lie is **\(2v/3\)** — shave a third off your value — and the seller's is to inflate her cost to \((100 + 2c)/3\). If both lie, trade occurs only when \(v - c > 50\) and more than half the surplus evaporates.

To buy the buyer's honesty, there is only one way: guarantee that **reporting higher does not raise his price one-for-one**. Equivalently, a high-value buyer must be allowed to keep more surplus than a low-value one — that extra is the **information rent**. Myerson 1981 priced it exactly in the theory of optimal auctions ([[optimal-auctions|Stage 6.3]] works it out): in any incentive-compatible mechanism, what a buyer of value \(v\) really contributes to the budget is not \(v\) but his **virtual value** \(v - (1 - F(v))/f(v)\), which for the uniform case is \(2v - 100\). Likewise a seller of cost \(c\) contributes not \(-c\) but \(-[c + G(c)/g(c)] = -2c\).

**Now the ledger.** For any mechanism that is ex-post efficient, incentive compatible, and leaves the worst-off types (the buyer with \(v = 0\), the seller with \(c = 100\)) exactly at zero, the intermediary's expected budget surplus equals the expected difference of virtual values on trades:

$$
\begin{aligned}
\text{Expected surplus} &= E\big[(2v - 100 - 2c)\cdot \mathbf{1}\{v > c\}\big]\\
&= 2\cdot E\big[(v - c)\cdot \mathbf{1}\{v > c\}\big] - P(v > c)\\
&= 2 \times 16.67 - 100 \times 1/2 = -16.67
\end{aligned}
$$

The surplus is **negative**: the intermediary must inject 16.67 per pair on average — exactly the **entire** expected gains from trade. Buyer's rent plus seller's rent eat the whole pie; “every worthwhile deal happens” and “nobody puts money in” cannot both be true. Myerson and Satterthwaite's general proof runs on exactly this inequality: with overlapping supports, the expected virtual surplus of the efficient allocation is strictly negative.

**Drop any one wish and a famous mechanism delivers the other three.** Lining them up shows where the boundary sits:

- **Drop budget balance**: the bilateral VCG mechanism ([[vcg|Stage 5.3]]). Trade whenever \(v > c\); the buyer pays \(c\) (the externality he imposes by displacing the seller), the seller receives \(v\). Truth-telling is a dominant strategy, participation never hurts, the allocation is efficient — and the intermediary loses \(v - c\) on every trade, 16.67 in expectation. This is mechanism four in the demo.
- **Drop voluntary participation**: the “expected externality” mechanism of d'Aspremont and Gérard-Varet 1979 (AGV). Each party pays an entry fee that depends only on their own report, calibrated to exactly offset the other side's information rent; the budget balances identically, honesty is a Bayesian equilibrium, and the allocation is efficient. The price: some types — a seller with cost near 100 who almost never trades — expect to lose money and would rather stay home. Only **compulsory participation** rescues it.
- **Drop incentive compatibility**: the naive midpoint rule above — the closest thing to an “ideal negotiation,” except nobody tells the truth.
- **Drop ex-post efficiency**: the world we live in — part ③.

### ③ The second best: where the bargaining wedge of 25 comes from

If you cannot have everything, how much surplus **can** you realize under incentive compatibility, voluntary participation and budget balance? Myerson and Satterthwaite's second result: for uniform 0–100, the optimal mechanism **trades if and only if \(v - c \ge 25\).** Every deal in which value exceeds cost by less than 25 is abandoned. That 25 is the price of private information — call it the **bargaining wedge**.

Better still, the optimal mechanism needs no intermediary computing virtual values; the plainest bargaining rule imaginable implements it on its own. The Chatterjee–Samuelson 1983 **double auction**: the buyer submits a sealed bid \(b\), the seller a sealed ask \(s\); if \(b \ge s\), trade at the midpoint \((b + s)/2\); otherwise walk away. It has a linear Bayesian Nash equilibrium:

$$
\begin{aligned}
&\text{Buyer's bid } b(v) = 2v/3 + 100/12 \approx 2v/3 + 8.33\\
&\text{Seller's ask } s(c) = 2c/3 + 25
\end{aligned}
$$

The derivation (buyer's side): conjecture the seller uses a linear rule \(s = \alpha c + \beta\), so from the buyer's viewpoint \(s\) is uniform on \([\beta, 100\alpha + \beta]\). A bid \(b\) trades with probability \((b - \beta)/(100\alpha)\), at price \((b + s)/2\) averaged over \(s\). Write the expected payoff, differentiate in \(b\), set to zero: \(b = 2v/3 + \beta/3\). The seller's mirror-image calculation gives \(s = 2c/3 + (100\alpha + \gamma)/3\), with \(\gamma\) the buyer's intercept. Substitute each into the other; the unique solution is the pair above: \(\alpha = 2/3\), \(\beta = 25\), \(\gamma = 100/12\). **Each side shaves a third off their true number and adds an intercept** — the buyer never bids above 75, the seller never asks below 25.

Expand the trade condition \(b \ge s\): \(2v/3 + 8.33 \ge 2c/3 + 25\), i.e. **\(v - c \ge 25\)** — exactly the Myerson–Satterthwaite cutoff. Two examples: cost 40, value 80 — bid 61.67, ask 51.67, trade at 56.67, buyer gains 23.33, seller 16.67. Cost 40, value 60 — bid 48.33, ask 51.67, **no trade**, although 20 units of surplus sit on the table.

<figure><svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Three regions of the (c, v) square: should trade, can trade, and eaten by the wedge</text><polygon points="120,295 370,45 370,295" fill="var(--surface-2)"/><polygon points="120,295 120,45 370,45" fill="var(--red-soft)"/><polygon points="120,232.5 120,45 307.5,45" fill="var(--green-soft)"/><rect x="120" y="45" width="125" height="125" fill="none" stroke="var(--blue)" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="120" y1="295" x2="370" y2="45" stroke="var(--ink)" stroke-width="1.8"/><line x1="120" y1="232.5" x2="307.5" y2="45" stroke="var(--green)" stroke-width="1.8"/><rect x="120" y="45" width="250" height="250" fill="none" stroke="var(--line)" stroke-width="1"/><text x="182" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="var(--green)">v − c ≥ 25</text><text x="172" y="126" text-anchor="middle" font-size="9.5" fill="var(--green)">double auction trades</text><text x="178" y="207" text-anchor="middle" font-size="10" fill="var(--red)" transform="rotate(-45 178 207)">lost: 0 &lt; v − c &lt; 25</text><text x="300" y="235" text-anchor="middle" font-size="11" fill="var(--muted)">v &lt; c: should not trade</text><text x="124" y="57" text-anchor="start" font-size="9.5" fill="var(--blue)">posted price 50</text><circle cx="220" cy="95" r="5" fill="var(--orange)" stroke="var(--ink)" stroke-width="1"/><text x="228" y="99" text-anchor="start" font-size="10" font-weight="700" fill="var(--ink)">A</text><circle cx="220" cy="145" r="5" fill="var(--orange)" stroke="var(--ink)" stroke-width="1"/><text x="228" y="149" text-anchor="start" font-size="10" font-weight="700" fill="var(--ink)">B</text><text x="120" y="310" text-anchor="middle" font-size="10" fill="var(--muted)">0</text><text x="245" y="310" text-anchor="middle" font-size="10" fill="var(--muted)">50</text><text x="370" y="310" text-anchor="middle" font-size="10" fill="var(--muted)">100</text><text x="245" y="325" text-anchor="middle" font-size="10.5" fill="var(--muted)">seller's cost c →</text><text x="112" y="49" text-anchor="end" font-size="10" fill="var(--muted)">100</text><text x="112" y="174" text-anchor="end" font-size="10" fill="var(--muted)">50</text><text x="112" y="236" text-anchor="end" font-size="10" fill="var(--muted)">25</text><text x="112" y="298" text-anchor="end" font-size="10" fill="var(--muted)">0</text><text x="82" y="170" text-anchor="middle" font-size="10.5" fill="var(--muted)" transform="rotate(-90 82 170)">buyer's value v ↑</text><line x1="395" y1="62" x2="415" y2="62" stroke="var(--ink)" stroke-width="1.8"/><text x="422" y="60" font-size="10" fill="var(--ink)">Diagonal v = c: first-best boundary</text><text x="422" y="72" font-size="9.5" fill="var(--muted)">everything above it = 100% of surplus</text><rect x="395" y="88" width="20" height="12" fill="var(--green-soft)" stroke="var(--green)"/><text x="422" y="94" font-size="10" fill="var(--ink)">Second-best region (double auction)</text><text x="422" y="106" font-size="9.5" fill="var(--muted)">v − c ≥ 25: captures 84.4% of surplus</text><rect x="395" y="122" width="20" height="12" fill="var(--red-soft)" stroke="var(--red)"/><text x="422" y="128" font-size="10" fill="var(--ink)">Efficient trades eaten by the wedge</text><text x="422" y="140" font-size="9.5" fill="var(--muted)">43.75% of efficient trades, 15.6% of surplus</text><rect x="395" y="156" width="20" height="12" fill="none" stroke="var(--blue)" stroke-dasharray="4 3"/><text x="422" y="162" font-size="10" fill="var(--ink)">Posted price p = 50 trade rectangle</text><text x="422" y="174" font-size="9.5" fill="var(--muted)">v ≥ 50 ≥ c: captures 75% of surplus</text><circle cx="405" cy="196" r="5" fill="var(--orange)" stroke="var(--ink)" stroke-width="1"/><text x="422" y="194" font-size="10" fill="var(--ink)">A (40, 80): trades under both</text><text x="422" y="206" font-size="9.5" fill="var(--muted)">B (40, 60): posted yes, auction no</text></svg><figcaption>Seller's cost c horizontally, buyer's value v vertically; every point equally likely. Everything above the diagonal “should” trade. The green triangle is what the three constraints allow (v − c ≥ 25). The red band is what private information eats — 43.75% of efficient trades, but all thin-margin, so only 15.6% of surplus. The dashed blue rectangle is the trade region of a posted price of 50.</figcaption></figure>

**How much does the wedge eat?** Let \(d = v - c\). Under the uniform distribution, \(d\) has density \((100 - d)/100^{2}\) on \([0, 100]\). Efficient trades (\(d > 0\)) occur with probability 1/2; the second best trades only \(d \ge 25\), with probability \((75/100)^{2}/2 = 9/32 \approx 28.1\%\). So **43.75% of efficient trades collapse.** But the abandoned trades are the thin ones. In surplus terms:

$$
\begin{aligned}
\text{Second-best surplus} &= \int_{25}^{100} d\cdot \frac{100 - d}{100^{2}}\,\mathrm{d}d = 100 \times 9/64 \approx 14.06\\
&= 27/32 = 84.4\% \text{ of the first-best } 16.67
\end{aligned}
$$

So **private information costs roughly 15.6% of total surplus.** Compare the simplest mechanism of all — a **posted price**: announce \(p = 50\), trade if the buyer is willing (\(v \ge 50\)) and the seller is willing (\(c \le 50\)). It captures only 12.5, i.e. 75%. Its trade region is the blue rectangle in the figure, not a triangle: it passes up \((c = 10, v = 45)\), a fat deal worth 35, yet executes \((c = 49, v = 51)\), a deal worth 2. The double auction does better because its boundary runs parallel to the diagonal. Hagerty and Rogerson 1987 add a sobering fact: strengthen incentive compatibility from Bayesian to dominant-strategy ([[revelation-principle|Stage 5.2]]'s distinction) while keeping voluntary participation and ex-post budget balance, and **a posted price is essentially the only mechanism left** — you cannot even get those extra 9.4 points. That is the hierarchy behind 75%, 84.4% and 100%: robust, second best, first best, and every step up costs something.

### ④ What it explains: collapsed mergers, endless lawsuits, intermediaries and thick markets

**Why deals that “should” close don't.** Mergers, settlements, house sales, enterprise procurement — all bilateral, one-shot, with private bottom lines. In such settings a slice of mutually beneficial deals is **structurally undoable**, whatever the negotiators' IQ or good faith. Farrell 1987 called this “Information and the Coase Theorem”: Coase says voluntary bargaining reaches efficiency when transaction costs are zero; Myerson–Satterthwaite says private information is itself a transaction cost that no bargaining protocol can remove. When a founder asks “why couldn't we agree?”, the honest answer is often not “they were unreasonable” but “\(v - c\) wasn't big enough.”

**Why people litigate.** Trials are almost always wasteful relative to settlement — legal fees are a joint deadweight loss. Yet Bebchuk 1984 showed, in a settlement model with asymmetric information, that when the plaintiff cannot see how strong the defendant's case is, any settlement offer is rejected by some defendants, and those cases go to court. The courtroom is the red band in the figure: both could have saved the fees, but neither will reveal its hand. This is a different mechanism from the rejections in the ultimatum game of [[bargaining|Stage 2.5]] — those are about fairness ([[fairness|Stage 9.1]]); this is about information.

**Why intermediaries and market makers exist.** The theorem cannot be circumvented by a cleverer bargaining rule, but it can be circumvented by **changing the structure of the game**. Market makers, platforms and auction houses turn the one-shot bilateral game into something else: they absorb the wedge with inventory (quoting to many buyers and sellers at once, so large numbers average private information away), fund subsidies from commissions, or convert two-person haggling into a many-person market. The automated market maker of [[amm-mev|Stage 18.3]] is the extreme form: one formula, one liquidity pool, anyone trades against the formula — **no negotiation at all**.

**Why thicker markets do better.** The theorem is about one-on-one. Rustichini, Satterthwaite and Williams 1994 proved that in a double auction with \(m\) traders per side, equilibrium inefficiency vanishes roughly at rate **\(1/m^{2}\)**: one-on-one loses 15.6% of surplus; extrapolating crudely, four per side lose about a sixteenth of that (around 1%), ten per side almost nothing. With many competitors, shading your bid or ask gains little (each unit of shading knocks your trade probability down fast), so everyone bids close to the truth. This is the theoretical foundation of **market thickness** in Roth's principles ([[market-design-principles|Stage 7.4]]): gather enough buyers and sellers in one place and the bilateral trap becomes an almost-efficient market. The 2007 Nobel citation tells the same story in three names: Hurwicz posed incentive compatibility, Myerson supplied the revelation principle and this boundary, Maskin supplied implementation theory — the “can” and the “cannot” of mechanism design were drawn together.

### ⑤ Six ways around the boundary, and what each one costs — a founder's arithmetic

The theorem is an impossibility over four constraints, so every exit either **relaxes one constraint** or **changes the distribution itself**. Here are the routes, each with its price tag.

**Route one: subsidize — drop budget balance and let a third party pay the wedge.** A platform's “20 off your first order” or “drivers guaranteed 300 this week” is, at bottom, someone paying the Myerson–Satterthwaite deficit so that deals which would otherwise collapse get done. It works, and it is expensive: full efficiency requires injecting the entire expected surplus, 16.67. But **a partial subsidy buys back most of the loss** — push the cutoff from 25 down to 10 and captured surplus rises from 84.4% to about 97%. This is the economics of cold-start incentives in [[platforms-as-designers|Stage 7.5]]: not “burning cash for traffic” but **buying down the price of private information**; once the market thickens (route five) the wedge shrinks on its own and the subsidy can go.

**Route two: the reverse — take a fee and widen the wedge in exchange for revenue.** Same coin, other side. A posted-price market at 50 where the platform charges a 10% take (buyer pays 55, seller nets 45) trades only if \(v \ge 55\) and \(c \le 45\). Trade probability drops from 25% to \(0.45 \times 0.45 = 20.25\%\) — **19% of deals are killed** — for expected revenue of 2.03 per pair. Every marketplace founder must do this arithmetic: **each point of take rate widens the wedge**, and if your deals are thin to begin with (second-hand goods, low-ticket services), a high take rate can kill the market outright.

**Route three: compel participation — drop voluntary participation.** Eminent domain, compulsory licensing, the AGV mechanism. Efficient, but some parties are forced in and may lose, so it is viable only under state power or prior consent (“by joining the platform you accept its arbitration rules”).

**Route four: burn the money — the other way to drop budget balance.** Run the mechanism at a surplus rather than a deficit, then destroy the surplus so nobody receives it. Wasteful, but more credible than “the intermediary quietly pockets it” — the token burns of [[token-governance|Stage 18.2]] and Ethereum's EIP-1559 base-fee burn exist precisely so that no party has an incentive to manipulate the mechanism.

**Route five: change the distribution — thicken the market, separate the supports, or correlate the types.** Part ④ covered thickness. Another option is to make the supports stop overlapping: if every buyer values the item above 60 and every seller's cost is below 40, a posted price of 50 is 100% efficient — **sharp segmentation and positioning** make trade easy. A more ingenious but fragile route: Crémer and McLean 1988 showed that if the two types are **correlated** (say, both move with the same market conditions), the designer can in principle use each side's report to cross-check the other's, extract the full surplus and achieve full efficiency. But it requires the designer to know the correlation structure exactly, and it shatters under small errors — which is precisely why the Wilson doctrine of [[revelation-principle|Stage 5.2]] distrusts it.

**Route six: shrink the private information itself — inspection, escrow, verifiable data, repetition and reputation.** The most fundamental route. Third-party inspections for used cars, appraisals for houses, free trials in SaaS procurement all convert \(v\) and \(c\) from “private” to “verifiable.” The **earn-out** in an acquisition is a beautiful example: the seller says the company is worth 100, the buyer believes 60; a fixed-price negotiation collapses because the seller always has an incentive to exaggerate. Restructure it as “60 now, another 40 if next year's revenue hits the target” and payment is tied to a metric both sides can verify — an observable outcome replaces an unobservable valuation, which **relaxes the incentive-compatibility constraint** ([[incomplete-contracts|Stage 10.3]] covers its limits). Likewise, repeated dealing and reputation ([[reputation|Stage 3.3]], [[reputation-systems|Stage 17.1]]) make a one-time lie unprofitable, which lowers the price of the information rent.

**An enterprise price quote** is the same problem: a price list (posted price) is robust but captures 75%; one-on-one negotiation (the double auction) captures about 9 points more but costs negotiation time on every deal; a tiered menu (the screening of [[screening|Stage 4.3]]) is a third route that lets customers sort themselves.

**The AI twist.** When both sides send AI negotiating agents ([[ai-agents-players|Stage 19.1]]), many expect the wedge to disappear. The theorem says it will not: **its source is information, not intelligence.** Two agents of any sophistication, each holding private information and fighting for its principal, still face the line \(v - c \ge 25\) in equilibrium — the revelation principle guarantees that any negotiation protocol can be replicated by a direct mechanism. Where AI genuinely shrinks the wedge is route six: verifiable usage data, automated audits, on-chain proof of performance — anything that makes the private part of \(v\) and \(c\) smaller and the overlap narrower. [[founder-strategy-ai|Stage 19.6]] picks up this thread: what founders do after information asymmetry collapses.

(The merger, financing and pricing examples here are thinking frameworks and historical cases, not investment or legal advice.)

### ⑥ Honest caveats: what the theorem does not say, and the surprise from experimental markets

**The theorem needs overlapping supports.** If every buyer's value exceeds every seller's cost, any posted price between the two ranges is 100% efficient and the impossibility disappears. It is a theorem about trades that “sometimes should and sometimes shouldn't happen” — which is why it applies to most real negotiations.

**It assumes risk neutrality, no budget constraints, and a common prior.** Risk aversion reshapes the information rent; a spending cap changes the trade region; if the two sides hold different beliefs, “Bayesian incentive compatibility” itself must be redefined. All of these change the number 25. None removes the wedge as long as private information remains.

**Behavioral corrections.** The fairness preferences of [[fairness|Stage 9.1]] make people reject prices that feel “too unfair,” which **widens** the wedge; the loss aversion of [[prospect-theory|Stage 8.2]] makes sellers weigh “giving up the item” more heavily, effectively shifting the distribution of \(c\) upward — in the endowment-effect experiments of Kahneman, Knetsch and Thaler 1990, trading volume was typically only about half of what theory predicted.

**Most important: the success of experimental markets does not contradict the theorem.** Vernon Smith's 1962 experimental double auctions — a handful of buyers and sellers calling out bids and asks in one room — typically converge to the competitive equilibrium within a few rounds, at efficiency close to 100%. This was once read as evidence against the theory. In fact Smith's markets are **many-sided, open and repeated** — the \(1/m^{2}\) world of part ④ — while Myerson–Satterthwaite describes the **one-on-one, one-shot, sealed** extreme. Together they yield a clear design instruction: **the more a bilateral negotiation can be made to look like Smith's room, the thinner the wedge.**

## @analogy
Picture a village market with one apple seller and one apple buyer, each here for one day only. The apples are worth 40 to the seller (below that she would rather eat them herself) and 60 to the buyer. The mayor wants to help them close this win-win deal, and tries four schemes.

Scheme one: each writes their bottom line on a slip and hands it to the mayor, who sets the price halfway between. The buyer writes 40, the seller 60 — neither will show a real card, and both slips are lies. Scheme two: each calls out one price, and if they reach each other the deal closes at the midpoint. Now each holds back a little: the buyer calls 48, the seller 52, four apart, and they go home — 20 units of surplus untouched. Scheme three: the mayor posts a sign, “apples 50, take it or leave it.” Today's deal closes. But tomorrow's seller has cost 55 and tomorrow's buyer values the apples at 90; 35 units of surplus sit there, the sign does not move, no deal.

Scheme four, the mayor's last idea: whenever the buyer's value exceeds the seller's cost, trade — **the buyer pays the seller's cost, the seller receives the buyer's value, and the village treasury covers the difference.** Now nobody lies, because truth is the best policy for both, and every worthwhile deal closes. Then the mayor opens the ledger: the average top-up per deal exactly equals the whole benefit the deal created.

That is Myerson–Satterthwaite. Four schemes, each missing a corner: the slips get no honesty, the shouted prices lose the thin deals, the posted sign misses the fat ones, the subsidy needs someone to pay. The mayor's real way out is not a cleverer sign but **a bigger market** — when twenty sellers and twenty buyers call out prices at once, nobody gains much by holding back, and the price walks to where it belongs on its own.

## @misconceptions
- **“If a deal collapses, someone was irrational or bad at negotiating.”** — Every player in the theorem is perfectly rational and computes expected payoffs exactly; the collapse *is* their Bayesian Nash equilibrium. Under the uniform distribution, mutually beneficial deals with \(v - c < 25\) fail even under the optimal mechanism. That is a structural cost of private information, not a personal failing. Blaming “technique” mistakes a structural problem for an individual one.
- **“A smart enough mediator (or negotiating AI) can solve it.”** — The revelation principle of [[revelation-principle|Stage 5.2]] guarantees that the equilibrium outcome of any mediator, any protocol, any agent can be reproduced by a direct “report your number” mechanism. The theorem is proved for **all** such direct mechanisms, so it automatically covers every intermediary you can imagine. The only way AI shrinks the wedge is by making information verifiable, not by bargaining more cleverly.
- **“The theorem says bilateral trade doesn't work.”** — No: it says trade cannot be **fully** efficient. Under the uniform distribution the second-best mechanism still realizes 84.4% of expected surplus and 56% of efficient trades; what is lost are the thin-margin deals. It is a theorem about a boundary, not about failure.
- **“This refutes the Coase theorem.”** — Coase 1960 assumes zero transaction costs. Myerson–Satterthwaite says **private information is itself a transaction cost**, and one that no bargaining rule can remove (Farrell 1987). The two do not conflict; the latter is a precise footnote to the former's “zero transaction costs.”
- **“Just use VCG — it is efficient and incentive compatible.”** — Bilateral VCG is indeed ex-post efficient, dominant-strategy incentive compatible and voluntary, but it loses \(v - c\) on every trade, an expected deficit equal to the whole gains from trade, 16.67. If nobody will fund it, you are back to the second best. VCG does not evade the theorem; it chooses to give up the budget-balance corner.

## @quiz
1. Myerson–Satterthwaite 1983 says four properties cannot hold together. Which four?
   - [ ] Ex-post efficiency, Nash equilibrium, Pareto optimality, budget balance
   - [ ] Dominant-strategy incentive compatibility, ex-post participation, ex-ante efficiency, budget balance
   - [x] Ex-post efficiency, Bayesian incentive compatibility, interim individual rationality, budget balance
   - [ ] Efficiency, fairness, transparency, budget balance
   > The theorem uses the **weaker** forms — Bayesian (not dominant-strategy) incentive compatibility and **interim** participation (no loss once you know your own type) — plus ex-post efficiency and budget balance. Proving impossibility under weak conditions makes the result stronger.

2. With \(c\) and \(v\) uniform on \([0, 100]\), what is the intermediary's expected budget surplus per pair under an ex-post efficient, incentive-compatible, voluntary mechanism?
   - [x] −16.67, exactly minus the entire expected gains from trade
   - [ ] 0, exactly balanced
   - [ ] +8.33, the intermediary keeps half the surplus
   - [ ] −25, equal to the bargaining wedge
   > \(\text{Surplus} = E[(2v - 100 - 2c)\cdot \mathbf{1}\{v > c\}] = 2 \times 16.67 - 50 =\) **−16.67**. The two sides' information rents eat the whole pie, so full efficiency requires an outside injection equal to the entire expected surplus.

3. In the linear equilibrium of the Chatterjee–Samuelson double auction, the seller's cost is \(c = 30\) and the buyer's value is \(v = 52\). What happens?
   - [ ] Trade at price 41
   - [ ] Trade at price 45
   - [x] No trade, because the bid is below the ask
   - [ ] No trade, because \(v < c\)
   > \(\text{Bid} = 2 \times 52/3 + 8.33 \approx 43.0\); \(\text{ask} = 2 \times 30/3 + 25 = 45.0\). \(\text{Bid} < \text{ask}\), so **no trade** — despite 22 units of surplus. The trade condition is equivalent to \(v - c \ge 25\), and here it is only 22.

4. A posted-price market at 50 (uniform \([0, 100]\)) adds a 10% platform take: the buyer pays 55 and the seller nets 45. Trade probability goes from what to what?
   - [ ] From 50% to 45%
   - [x] From 25% to about 20%
   - [ ] From 25% to 12.5%
   - [ ] Unchanged — the fee only affects how surplus is split
   > No fee: \(P(v \ge 50) \times P(c \le 50) = 0.5 \times 0.5 = 25\%\). With the fee: \(P(v \ge 55) \times P(c \le 45) = 0.45 \times 0.45 \approx\) **20.25%** — about 19% of deals are killed. The take rate widens the wedge; that is its real cost.

5. Which of the following does NOT shrink the Myerson–Satterthwaite wedge?
   - [ ] Increasing the number of traders on each side from 1 to 10
   - [ ] Using an earn-out that ties payment to verifiable future revenue
   - [x] Replacing the buyer's negotiator with a smarter AI agent
   - [ ] Adding third-party inspection that makes the item's quality public
   > The wedge comes from **private information**, not from intelligence; by the revelation principle, any agent's equilibrium can be replicated by a direct mechanism, so a smarter agent does not move the boundary. Thick markets (\(1/m^{2}\)), verifiable contracts and inspection all change the information structure or the distribution, and therefore do.

## @further
- [Myerson & Satterthwaite (1983), “Efficient Mechanisms for Bilateral Trading”, Journal of Economic Theory — the original paper](https://doi.org/10.1016/0022-0531(83)90048-0)
- [Nobel Prize 2007 (Hurwicz, Maskin, Myerson): the foundations of mechanism design theory](https://www.nobelprize.org/prizes/economic-sciences/2007/summary/)
- [Chatterjee & Samuelson (1983), “Bargaining under Incomplete Information”, Operations Research — the linear equilibrium of the double auction](https://doi.org/10.1287/opre.31.5.835)
- [Farrell (1987), “Information and the Coase Theorem”, Journal of Economic Perspectives — private information as an irreducible transaction cost](https://www.aeaweb.org/articles?id=10.1257/jep.1.2.113)
- [Nobel Prize 2002: Vernon Smith — why experimental double auctions converge quickly to efficiency](https://www.nobelprize.org/prizes/economic-sciences/2002/smith/facts/)
