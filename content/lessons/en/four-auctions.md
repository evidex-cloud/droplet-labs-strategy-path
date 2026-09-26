---
id: four-auctions
prereqs: bayesian-games, revelation-principle
demo: auction-simulator
---

# Four Auctions, One Conclusion: Vickrey & the Revenue Equivalence Theorem

## @hook
In 1961 William Vickrey of Columbia asked a question that sounds easy: **there are four common ways to auction one object — English ascending, Dutch descending, first-price sealed-bid, second-price sealed-bid — so which one makes the seller the most money?** The answer surprised everyone: under a clean set of assumptions, **all four raise exactly the same expected revenue**, the expected value of the second-highest valuation. Bidders shade in a first-price auction and tell the truth in a second-price auction, and the shading exactly offsets the overpaying. This lesson derives that result by hand and then shows you when it breaks in practice — because the way it breaks is precisely where an auction designer should be looking.

## @intuition
In the flower-auction hall at Aalsmeer, an enormous clock ticks downward while hundreds of buyers watch; the first to press a button buys the cart of tulips at the price on the clock. At Sotheby's the auctioneer runs the other way, calling prices upward while paddles drop until one bidder is left. eBay asks for the most you would pay and bids on your behalf, just enough to beat the runner-up. A procurement office asks suppliers to seal their quotes; the lowest wins and is paid its own quote.

These look like four completely different games: prices fall, prices rise, or there is no process at all. If you are the seller, intuition says they should raise different amounts, and that it is worth picking the most lucrative one.

In 1961 William Vickrey published “Counterspeculation, Auctions, and Competitive Sealed Tenders” in the Journal of Finance and overturned that intuition. He first did something nobody had done carefully before: **he solved an auction as a game** — each bidder has a valuation only she knows, the rules decide who wins and pays what, and the question is each bidder's optimal bid. Two things fell out. First, four formats are really two: the Dutch auction and the first-price sealed-bid auction are the same game in different clothes, and the English auction and the second-price sealed-bid auction (later named the Vickrey auction after him) coincide as long as each bidder cares only about her own valuation. Second, and more startling, **the two remaining formats raise the same expected revenue.** In a second-price auction bidders report their true valuations and the winner pays the second-highest; in a first-price auction bidders shade, but the shading is on average exactly the gap between the top two valuations — so the seller still collects the expected second-highest valuation.

Twenty years later Roger Myerson (1981) and Riley and Samuelson (1981) showed this was no quirk of the uniform distribution but a general theorem: **if bidders are risk-neutral, valuations are independent draws from a common distribution, the mechanism gives the object to the highest valuation, and the lowest type earns nothing, then no matter how elaborate the rules, expected revenue is the same.** That is the revenue equivalence theorem. It is a direct corollary of the revelation principle and the envelope formula of [[revelation-principle|Stage 5.2]]: once incentive compatibility holds, every type's expected payoff is pinned down by the allocation rule, and the payment rule has no freedom left.

The right way to use the theorem is not “so the format doesn't matter.” Quite the opposite: it is a baseline. When two formats raise visibly different revenue in the world — ad-tech exchanges switching from second-price to first-price in 2019, art sold English-style and flowers Dutch-style, lab subjects bidding above theory in first-price auctions — you know **one of the five assumptions has snapped**, and you go looking for which. Are bidders afraid of losing (risk aversion)? Are valuations correlated (the winner's curse, [[winners-curse|Stage 6.2]])? Are bidders asymmetric? Is someone colluding? Is the number of bidders itself changing? Each answer maps to a design move.

For founders and investors this lesson is directly useful. Selling a company, issuing an RFP, bidding on an ad platform, pulling several VCs into a round — each is a choice of auction format or a bid inside one. Revenue equivalence tells you what not to agonize over (the format's fine print), and its corollary — Bulow and Klemperer's 1996 “auctions versus negotiations” — tells you what matters: **one more serious bidder is worth more than any negotiating tactic and any reserve price.**

**In this lesson we break it into six pieces:**

- **① Four formats, two equivalences: there are really only two auctions**
- **② How to bid: truth is dominant in the second-price auction; shade to \((n-1)/n\) in the first-price**
- **③ The revenue equivalence theorem: why four roads lead to one number, and how to compute it**
- **④ When equivalence breaks and which format wins: risk aversion, affiliation, asymmetry, collusion and bidder count**
- **⑤ Founder and investor applications: selling a company, RFPs, ad tech's 2019 switch and fundraising rounds**
- **⑥ Honest footnotes: overbidding in the lab, expectation is not every sale, the theorem is a ruler**

## @mechanics
### ① Four formats, two equivalences: there are really only two auctions

Pin down the four formats. For each: how does the price move, who wins, what does the winner pay?

**English auction (ascending).** The auctioneer calls prices upward (or an electronic clock rises); bidders who are willing stay in, the rest drop out, and the hammer falls when one remains, at roughly the price at which the second-to-last bidder quit. Sotheby's, eBay's proxy bidding, and several VCs chasing one round are all English auctions.

**Dutch auction (descending).** A clock starts high and ticks down; the **first** bidder to press the button buys at the clock price. Royal FloraHolland at Aalsmeer moves tens of millions of stems a day this way — it is fast, pricing a cart in seconds. Google's 2004 IPO used a modified version ([[auctions-in-practice|Stage 6.6]]).

**First-price sealed-bid auction.** Everyone submits a sealed bid; the highest wins and **pays her own bid**. Procurement tenders (reversed: lowest quote wins), mineral-rights sales, and programmatic display advertising since 2019 all work this way.

**Second-price sealed-bid auction (Vickrey auction).** Sealed bids; the highest wins but **pays the second-highest bid**. Before 1961 it barely existed — Vickrey essentially invented it to make a theoretical point. It later became the skeleton of eBay's proxy bidding, the ancestor of Google's GSP ad auction ([[ad-auctions|Stage 6.5]]), and the single-object special case of the VCG mechanism of [[vcg|Stage 5.3]].

Put the four in a 2×2 grid: across, open outcry versus sealed bids; down, pay a rival's price versus pay your own.

<table class="pm"><tr><th></th><th>Winner pays a rival's price</th><th>Winner pays her own price</th></tr><tr><th>Open, dynamic</th><td class="hl">English (ascending)</td><td>Dutch (descending)</td></tr><tr><th>Sealed, one-shot</th><td class="hl">Second-price (Vickrey)</td><td>First-price</td></tr></table>

**First equivalence: Dutch ≡ first-price.** In a Dutch auction you must decide, before the clock starts, “at what number will I press?” That number is a sealed bid: everyone picks one, the highest number presses first and pays that number. Same strategy sets, same payoffs — **a strict strategic equivalence that needs no assumption about valuations at all.** The Dutch clock tells you nothing useful: until it stops, all you learn is “nobody has been willing to pay this much yet,” which you also know in a sealed-bid auction.

**Second equivalence: English ≡ second-price — but only with private values.** In an English auction your dominant strategy is “stay in until the price reaches my valuation, then quit,” so the highest-valuation bidder wins at the price where the second-highest quit. In the second-price sealed-bid auction, as we prove next, truthful bidding is dominant and the winner pays the second-highest valuation. Same outcome. But this equivalence is weaker than the first: it requires that each bidder's valuation depend only on her own information (**private values**). Once valuations are correlated — an oil tract, where a rival's dropping out reveals his estimate of the reserves — watching others quit becomes useful information, you update, and the two formats diverge. That is exactly the starting point of the winner's curse and affiliated values in [[winners-curse|Stage 6.2]].

So four formats are really **two**: pay-your-own-bid (first-price/Dutch) and pay-the-second-highest (second-price/English). The question becomes: which of the two raises more?

### ② How to bid: truth is dominant in the second-price auction; shade to \((n-1)/n\) in the first-price

**Second-price auction: truth is a dominant strategy.** Suppose your valuation is 100. Compare three bids: 80 (shade down), 100 (truth), 120 (inflate). Call the highest rival bid \(r\) and split into cases:

- **\(r = 90\) (below your valuation).** Bid 100: win, pay 90, earn 10. Bid 120: win, pay 90, still earn 10 — inflating gains nothing because you pay someone else's price. Bid 80: lose, earn 0 — shading threw away 10.
- **\(r = 110\) (above your valuation).** Bid 100: lose, earn 0. Bid 80: lose, earn 0. Bid 120: win, pay 110, **lose 10** — inflating bought you something worth less than you paid.

Add the in-between case \(r = 95\): bid 100 earns 5; bid 80 earns 0; bid 120 pays 95 and earns 5. Lay every case out and **truth is never worse than the alternatives and sometimes strictly better** — the definition of a dominant strategy from [[dominance|Stage 1.2]]. The reason fits in one sentence: **your bid decides only whether you win, never what you pay**, so it should sit exactly at the boundary between “worth winning” and “not worth winning,” which is your valuation. The argument needs no knowledge of who your rivals are, how their valuations are distributed, or how many there are — the dominant-strategy incentive compatibility of [[revelation-principle|Stage 5.2]], far stronger than Bayesian IC.

**First-price auction: shade — but by how much?** Bidding your true valuation in a first-price auction is foolish: win and you pay 100 for something worth 100, earning nothing. You must shade, but the more you shade the less often you win. This is a genuine Bayesian game ([[bayesian-games|Stage 4.1]]): your best bid depends on your beliefs about rivals' valuations and on their bidding rule.

Derive it the direct-mechanism way from [[revelation-principle|Stage 5.2]] — cleaner than a differential equation. Take \(n\) bidders with valuations independent and uniform on \([0, 1]\). In any symmetric equilibrium where the highest valuation wins, type \(v\) wins when all \(n - 1\) rivals are below her:

$$
\begin{aligned}
&x(v) = v^{n-1}\\
&\text{Envelope formula: } U(v) = U(0) + \int_0^v x(s)\,ds = v^{n}/n\\
&\text{Expected payment } m(v) = v\cdot x(v) - U(v) = v^{n} - v^{n}/n = (n-1)v^{n}/n
\end{aligned}
$$

Now specialize to the first-price auction: a bidder with valuation \(v\) bids \(b(v)\) and pays only if she wins, so her expected payment is \(b(v) \times P(\text{win}) = b(v)\cdot v^{n-1}\). Set it equal to \(m(v)\):

$$
b(v)\cdot v^{n-1} = (n-1)v^{n}/n \;\Longrightarrow\; b(v) = (n-1)v/n
$$

The formula has a lovely reading: **\((n-1)v/n\) is exactly the expected second-highest valuation, conditional on yours being the highest** — the \(n - 1\) rivals are spread uniformly over \([0, v]\), and the top one sits on average at \((n-1)/n\) of the way up. In other words, the equilibrium first-price bid equals your best guess of “what a second-price auction would charge me if I won.” The seed of equivalence is planted.

Check with a first-order condition for \(n = 2\): if your rival bids half his valuation, a bid of \(b\) wins with probability \(2b\); expected payoff \((v - b)\cdot 2b\); derivative \(v - 2b = 0\); so \(b = v/2\) — matching the formula, so “everyone bids half” is self-consistent (the worked example of [[bayesian-games|Stage 4.1]] §④).

Plug in numbers for a bidder whose valuation is 100:

- \(n = 2\): bid **50**. Half shaded away.
- \(n = 3\): bid **66.7**.
- \(n = 5\): bid **80**.
- \(n = 10\): bid **90**.

**More rivals, less shading.** Each extra dollar of shading earns a dollar more when you win but raises the chance you lose; with more rivals the “second-highest” sits closer to you and the room to shade shrinks. As \(n \to \infty\) the bid converges to the true valuation — competition squeezes out the margin, as in Bertrand competition ([[oligopoly-models|Stage 11.1]]).

### ③ The revenue equivalence theorem: why four roads lead to one number, and how to compute it

**Theorem (Vickrey 1961; Myerson 1981; Riley–Samuelson 1981).** Assume: (a) **independent private values** — each bidder's valuation depends only on her own information and is independent of the others'; (b) **risk neutrality**; (c) **symmetry** — all valuations come from the same distribution; (d) the two mechanisms have the **same allocation rule in equilibrium** (e.g., both give the object to the highest valuation); (e) **the lowest-valuation bidder gets the same expected payoff in both** (usually zero). Then every type's **expected payment is the same** in both mechanisms, and hence the seller's **expected revenue is the same**.

**Why.** The proof is already done in ②. The envelope formula \(U(v) = U(0) + \int x(s)\,ds\) says that once incentive compatibility holds, a type's expected payoff is fixed by the allocation rule \(x(\cdot)\) and the constant \(U(0)\). All four formats give the object to the highest valuation, so \(x(v) = v^{n-1}\) in each; the lowest type earns zero, so \(U(0) = 0\). So every type's \(U(v)\) and expected payment \(m(v) = v\cdot x(v) - U(v)\) coincide — and revenue is the expectation of \(m(v)\). **Different formats merely cut the same expected payment into different shapes**: the second-price auction has you “pay a random price whenever you win,” the first-price auction has you “pay a fixed price, but only when you win,” and the averages agree. This is the “engine of payoff equivalence” from [[revelation-principle|Stage 5.2]] — there for a single buyer, here for many.

**Computing the number.** Expected revenue = expected second-highest valuation. \(n\) uniform draws on \([0, 1]\) cut it into \(n + 1\) gaps averaging \(1/(n+1)\); the highest sits at \(n/(n+1)\) on average, the second-highest at \((n-1)/(n+1)\). Hence:

$$
\begin{aligned}
&E[\text{revenue}] = E[\text{second-highest valuation}] = (n-1)/(n+1)\\
&n = 2\text{: } 1/3 \approx 33.3\%; \quad n = 5\text{: } 2/3 \approx 66.7\%; \quad n = 10\text{: } 9/11 \approx 81.8\%
\end{aligned}
$$

Verify via the first-price auction: the winner is the highest valuation, she bids \((n-1)/n\) of it, and the expected maximum is \(n/(n+1)\), so \(\text{expected revenue} = (n-1)/n \times n/(n+1) = (n-1)/(n+1)\). **Identical.** You can also check type by type: with \(n = 2\) and a valuation of 80 (out of 100), the second-price bidder wins with probability 0.8 and, when she wins, the rival's valuation is uniform on \([0, 80]\) with mean 40 — expected payment \(0.8 \times 40 = 32\). In the first-price auction she bids 40 and wins with probability 0.8 — expected payment \(0.8 \times 40 = 32\). To the penny.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">First-price bid functions vs the 45° truthful line of the second-price auction (values uniform on [0, 1])</text><polygon points="70,260 430,260 430,84" fill="var(--orange-soft)" opacity="0.8"/><line x1="70" y1="260" x2="520" y2="260" stroke="var(--line)" stroke-width="1.5"/><line x1="70" y1="260" x2="70" y2="40" stroke="var(--line)" stroke-width="1.5"/><text x="70" y="278" text-anchor="middle" font-size="10.5" fill="var(--muted)">0</text><text x="295" y="278" text-anchor="middle" font-size="10.5" fill="var(--muted)">0.5</text><text x="520" y="278" text-anchor="middle" font-size="10.5" fill="var(--muted)">1</text><text x="430" y="278" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--orange-ink)">0.8</text><text x="295" y="294" text-anchor="middle" font-size="11" fill="var(--muted)">Bidder's valuation v</text><text x="62" y="264" text-anchor="end" font-size="10.5" fill="var(--muted)">0</text><text x="62" y="154" text-anchor="end" font-size="10.5" fill="var(--muted)">0.5</text><text x="62" y="44" text-anchor="end" font-size="10.5" fill="var(--muted)">1</text><text x="28" y="150" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 28 150)">Bid b</text><line x1="70" y1="260" x2="520" y2="40" stroke="var(--blue)" stroke-width="2.5"/><line x1="70" y1="260" x2="520" y2="84" stroke="var(--orange)" stroke-width="2"/><line x1="70" y1="260" x2="520" y2="113.3" stroke="var(--orange)" stroke-width="2" stroke-dasharray="6 3"/><line x1="70" y1="260" x2="520" y2="150" stroke="var(--orange)" stroke-width="2" stroke-dasharray="2 3"/><line x1="430" y1="260" x2="430" y2="84" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><circle cx="430" cy="84" r="4" fill="var(--blue)"/><circle cx="430" cy="119.2" r="4" fill="var(--orange)"/><circle cx="430" cy="142.7" r="4" fill="var(--orange)"/><circle cx="430" cy="172" r="4" fill="var(--orange)"/><text x="526" y="44" text-anchor="start" font-size="11" font-weight="700" fill="var(--blue)">2nd-price: b = v</text><text x="526" y="88" text-anchor="start" font-size="11" fill="var(--orange-ink)">1st-price n=5: 0.8v</text><text x="526" y="117" text-anchor="start" font-size="11" fill="var(--orange-ink)">1st-price n=3: 0.67v</text><text x="526" y="154" text-anchor="start" font-size="11" fill="var(--orange-ink)">1st-price n=2: 0.5v</text><text x="82" y="58" text-anchor="start" font-size="10.5" fill="var(--muted)">More rivals pull the first-price bid toward the 45° line</text><text x="82" y="73" text-anchor="start" font-size="10.5" fill="var(--muted)">shading vanishes as n → ∞</text><text x="290" y="243" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">Shaded area = 0.8² / 2 = 0.32</text><text x="290" y="256" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">= expected payment of type 0.8 when n = 2</text></svg><figcaption>The blue line is the truthful bid b = v of the second-price/English auction; the three teal lines are the first-price/Dutch equilibrium bids (n−1)v/n for n = 2, 3, 5. The dashed vertical marks a bidder with valuation 0.8: she bids 0.8 in the second-price auction and 0.40, 0.53, 0.64 in the first-price auction. The shaded triangle's area, 0.32, is her expected payment under both formats when n = 2 — 0.8 × 40/100 in the second-price, 0.8 × 0.4 in the first-price.</figcaption></figure>

**Two details that are easy to miss.** First, the theorem is about **expectations**. Second-price revenue is the second-highest valuation itself; first-price revenue is \((n-1)/n\) of the highest. Same mean, **different variance** — first-price fluctuates less, which matters to a seller who sells once (a family with one house). Second, the theorem requires the same allocation rule. A reserve price changes the allocation, but as long as both formats use the **same** reserve they stay equivalent to each other — how a reserve raises revenue is [[optimal-auctions|Stage 6.3]]'s question.

### ④ When equivalence breaks and which format wins: risk aversion, affiliation, asymmetry, collusion and bidder count

Five assumptions; break any one and the two great formats separate. This section is the auction designer's diagnostic checklist.

**Risk-averse bidders → first-price wins.** Truth is dominant in the second-price auction regardless of how much you fear losing, so bids do not move. In the first-price auction the bid trades “earn a bit more” against “lose more often,” and a bidder who fears losing tilts toward winning — **she shades less**. A standard result (Riley–Samuelson 1981; Cox–Roberson–Smith 1982): with utility \(u(x) = x^{1-\gamma}\) (\(\gamma\) the coefficient of relative risk aversion, \(\gamma = 0\) being neutral), the uniform-case first-price equilibrium becomes

$$
b(v) = (n-1)v/(n - \gamma)
$$

At \(\gamma = 0\) this is \((n-1)v/n\) again. Take \(n = 2\) and \(\gamma = 0.5\): bids rise from \(v/2\) to \(v/1.5 \approx 0.667v\), and expected revenue rises from 33.3 to \(0.667 \times 66.7 \approx\) **44.4** (out of 100). The second-price auction still yields 33.3. So **the more bidders fear losing, the more a seller should prefer first-price** — and this is one candidate explanation for why first-price auctions consistently out-earn second-price auctions in the laboratory (see ⑥).

**Affiliated or common values → English wins.** When every bidder's valuation is driven by the same unknown truth (the reserves in an oil field, a company's real prospects), other people's information is useful to you. Milgrom and Weber (1982) proved the **linkage principle**: the more tightly the price is linked to information other than the winner's own, the less bidders fear the winner's curse, the more boldly they bid, and the more the seller collects. The English auction lets everyone watch everyone else quit — the tightest linkage; the second-price auction prices off the second-highest bid — next; the first-price auction uses only the winner's own bid — loosest. Ranking: **\(\text{English} \ge \text{second-price} \ge \text{first-price} = \text{Dutch}\)**. This is the subject of [[winners-curse|Stage 6.2]].

**Asymmetric bidders → no general ranking (Maskin–Riley 2000).** If one bidder's valuations come from a visibly higher distribution (a strong bidder versus a weak one), the second-price auction stays efficient — truth is dominant, the highest valuation wins. In the first-price auction the strong bidder shades more and the weak one less, so the weak bidder can win with a lower valuation — **inefficiency**. On revenue the two formats trade wins depending on the distributions. Lesson: with asymmetric bidders, don't expect the theorem to choose for you — compute.

**Budget constraints.** When bidders' spending is capped, the first-price auction often beats the second-price (Che–Gale 1998): truthful second-price bids hit the budget wall; shaded first-price bids already sit inside it.

**Collusion → English and second-price are more fragile ([[auctions-in-practice|Stage 6.6]]).** Suppose a bidding ring wants to hold prices down. In a second-price or English auction the ring designates one member to bid his true valuation while the rest bid zero; he wins cheaply and the spoils are shared. Nobody gains by cheating, because the designee bids up to the true valuation anyway. In a first-price auction the designee bids very low, so any member can cheat profitably by bidding a hair above — the ring falls apart. **So markets with high collusion risk (a handful of familiar suppliers who meet repeatedly) should lean first-price** — the cartel logic of [[collusion-cartels|Stage 3.4]] echoing inside an auction.

**Entry costs and bidder count → matter far more than format.** Every comparison above holds the number of bidders fixed. In reality that number responds to the rules: high entry costs mean fewer bidders. Bulow and Klemperer (1996) proved the most useful theorem a seller can know: **an English auction with no reserve and \(n + 1\) bidders raises more expected revenue than the optimal mechanism (best reserve, any trick you like) with \(n\) bidders.** With valuations uniform on \([0, 100]\):

- 1 bidder, optimal reserve of 50 ([[optimal-auctions|Stage 6.3]]): \(\text{revenue} = 50 \times P(\text{valuation} \ge 50) =\) **25**.
- 2 bidders, no reserve: \(\text{revenue} = 100/3 \approx\) **33.3**. Already ahead.
- 2 bidders plus the optimal reserve of 50: revenue \(\approx\) **41.7**.
- 3 bidders, no reserve: \(\text{revenue} = 2 \times 100/4 =\) **50**. Ahead again.

**One more serious bidder is worth more than any reserve price and any format tweak.** Every other design move divides the pie among a fixed set of bidders; one more bidder makes the pie bigger.

### ⑤ Founder and investor applications: selling a company, RFPs, ad tech's 2019 switch and fundraising rounds

(What follows is a way of thinking plus historical cases, not investment or legal advice.)

**Selling a company: auction or negotiation?** A banker's sale process is a two-round first-price auction: non-binding indications narrow the field, binding bids decide. Bulow–Klemperer in a founder's words: **rather than grinding one buyer on terms, go find a second buyer who genuinely wants the asset.** With one buyer your entire leverage is “I won't sell” (a reserve), worth an expected 25; the moment a second buyer walks in, with no negotiating skill at all, the expected price is 33.3. It also explains why an exclusivity period is dangerous: you have cut \(n\) from 2 to 1, and the other side knows it.

**Procurement RFPs are reverse first-price auctions.** A supplier's cost is private; the quote is cost plus a markup, and the markup mirrors shading — more rivals, thinner markup. If supplier costs are uniform on \([0, 100]\), the buyer's expected payment is the expected second-lowest cost, \(2 \times 100/(n+1)\): two suppliers 66.7, three 50, five 33.3. **Going from two bidders to three cuts the price by 25% on average** — more than any negotiation could. And from the supplier's side, the first question is “how many others are bidding,” and only the second is “what does this cost me.”

**Programmatic advertising's 2019 switch.** For over a decade display-ad exchanges ran second-price auctions — “bid what it's worth to you; we only charge the second-highest.” In 2019 Google Ad Manager announced, and by September completed, a move to a **unified first-price auction**, and the industry followed. Why abandon a mechanism in which truth is dominant? Two reasons. First, **header bidding** let publishers offer the same impression to several exchanges at once and compare the winners — so the winning bid from one second-price auction became a pay-your-own-bid entry in the next layer. Stacked auctions meant second-price was no longer really second-price, and truth was no longer dominant. Second, hidden **soft floors** and fees made the “second-highest price” opaque; buyers stopped believing it. First-price — you pay what you bid — is transparent. Revenue equivalence set the right expectation: **the switch would not conjure extra revenue** — buy-side DSPs quickly shipped bid-shading algorithms that pull bids toward \((n-1)/n\); what changed was transparency. [[ad-auctions|Stage 6.5]] tells the story in full.

**A fundraising round is an informal English auction.** A founder takes the first term sheet to a second fund, then a third; the valuation climbs with “who else is looking,” and the price is set by the **second-most-eager investor** — the most eager one only has to beat the runner-up by a little. That is English-auction revenue logic. Two reminders: (1) Bulow–Klemperer — one more serious fund beats any “valuation anchoring” script; (2) VCs' valuations are not private — they call each other and watch who leads, so valuations are affiliated, producing the herding and winner's curse of [[winners-curse|Stage 6.2]] and a collective retreat when the market turns.

**Domains and NFTs.** The Ethereum Name Service allocated names by Vickrey auction at its 2017 launch; most NFT marketplaces run English auctions with a time extension to stop last-second sniping.

**The AI era: bidding agents that learn to shade.** Almost every bid in today's first-price ad markets is placed by an algorithm. They do not solve equations; they learn a “bid landscape” from past clearing prices and converge toward shading rules like \((n-1)/n\) — after which, as equivalence predicts, revenue returns to second-price levels. But when every bidder is a learning algorithm, can they learn bids below equilibrium — tacit collusion? That is the question of [[ai-agents-players|Stage 19.1]] and [[compute-llm-auctions|Stage 19.3]], where auction theory most needs to grow.

### ⑥ Honest footnotes: overbidding in the lab, expectation is not every sale, the theorem is a ruler

**People in the lab bid above theory.** From Cox, Smith and Walker (1988) to Kagel and Levin (1993), experiments agree: in first-price auctions subjects bid **systematically above** the risk-neutral Nash prediction (with \(n = 2\), closer to \(0.6v\)–\(0.7v\) than \(0.5v\)), so lab first-price revenue reliably exceeds second-price. More awkward for theory, Kagel and Levin found **subjects also often bid above their valuations in second-price auctions** — violating a dominant strategy.

Steelman the two leading explanations. **Risk aversion** (the CRRA model of Cox and co-authors): fitting \(\gamma\) to first-price data works well and matches the formula in ④; but it cannot explain second-price overbidding, since risk preferences do not change a dominant strategy. **Joy of winning and anticipated regret** (Filiz-Ozbay and Ozbay 2007; the quantal response equilibrium of Goeree, Holt and Palfrey 2002): people enjoy winning itself, or anticipate the sting of “I'd have won if I'd bid a little more,” and overbid in both formats; this covers both facts at the cost of one more parameter. The honest verdict: **both are at work, and neither alone explains all the data** — a problem handed to the behavioral mechanism design of [[behavioral-mechanism-design|Stage 13.2]]. For sellers the implication is the same either way: against humans rather than algorithms, first-price tends to earn a little more.

**Equivalence is about expectations, not about any one sale.** Revenue variance differs across formats (③), and every individual clearing price is random. The theorem promises only that “over ten thousand sales the average is unchanged.”

**The theorem is a ruler, not a command.** Its most valuable use is **in reverse**: when two formats raise different revenue in practice, check the assumptions one by one — do bidders fear losing? are valuations correlated? are bidders symmetric? is anyone colluding? has the number of bidders changed? Every “yes” points to a concrete design move. The mechanism-design checklist of [[mechanism-checklist|Stage 16.3]] generalizes this diagnostic to every mechanism.

## @analogy
You want to sell your old bicycle to someone in your dorm. Four people are interested, each with a private number in their head that you cannot see.

You could stand in the lobby and call prices upward from 100, letting people walk away until one is left — that is English. You could call downward from 800 until someone shouts “mine” — Dutch. You could ask all four to slip a note into your mailbox: highest note takes the bike and pays what the note says — first-price; or highest note takes the bike but pays what the second note says — second-price.

Vickrey's insight is that whichever method you use, **the price is set by the second person who wants the bike most.** In open bidding, the keenest buyer only has to raise a hand once more than the runner-up. Second-price notes literally charge the runner-up's number. With first-price notes, the keenest buyer guesses “what would the second-keenest write?” and writes that — on average the runner-up's number again. Four rules are four ways of getting the runner-up's number said out loud.

So if you want more money, don't agonize over how to call the prices; go upstairs and fetch the fifth person who wants the bike. The moment she arrives, “the runner-up's number” moves up on its own. Only when the four know each other and might agree to hold their numbers down does the method matter — then sealed first-price notes make the pact harder to keep. Four auctions, one conclusion, plus a rule for when the format matters — that is the lesson.

## @misconceptions
- **“The second-price auction charges the winner only the second-highest bid, so the seller must earn less than in a first-price auction.”** — No. Second-price bidders report their true valuations (they pay someone else's price), while first-price bidders shade to \((n-1)v/n\). The gap between first and second valuation that the second-price seller forgoes and the slice the first-price bidder shades away are equal in expectation — both equal the expected second-highest valuation. That is revenue equivalence.
- **“In a first-price auction you should bid your true valuation too — it's fairest and safest.”** — Bidding your valuation means earning zero even when you win. The first-price equilibrium is to shade: with \(n\) uniformly distributed rivals, bid \((n-1)v/n\) — 50 with two bidders and 80 with five, for a valuation of 100. Shading is not gamesmanship; it is your best estimate of the second-highest valuation given that you win.
- **“Revenue equivalence means the format doesn't matter, so pick any.”** — The theorem rests on five assumptions: independent private values, risk neutrality, symmetry, identical allocation, zero payoff for the lowest type. Break any one and the formats separate: risk-averse bidders favor first-price, affiliated values favor English, collusion risk favors first-price, asymmetric bidders demand a calculation. Use the theorem as a diagnostic ruler, not as a stamp of indifference.
- **“English and second-price auctions are always equivalent.”** — Only under private values. When valuations are correlated (oil, companies, spectrum), a rival's dropping out in an English auction is information, and bidders update on it; a sealed second-price auction reveals nothing. Milgrom and Weber's 1982 linkage principle shows the English auction then raises more. By contrast, Dutch ≡ first-price is an unconditional strategic equivalence.
- **“The key to seller revenue is a well-chosen reserve price and the right format.”** — Bulow–Klemperer 1996: an English auction with one extra bidder and no reserve beats any optimal mechanism with one fewer bidder. With uniform values, one bidder plus the optimal reserve is worth 25; two bidders with no reserve are worth 33.3. Format and reserve divide the pie among a fixed set of bidders; another bidder makes the pie bigger.

## @quiz
1. Second-price sealed-bid auction. Your valuation is 100 and the highest rival bid is 90. You bid 120 instead of 100. What happens?
   - [ ] You win, pay 120, and lose 20
   - [x] You win, pay 90, and earn 10 — exactly the same as bidding 100
   - [ ] You win, pay 100, and earn 0
   - [ ] You lose, because bids above valuation are invalid
   > In a second-price auction the winner pays the **second-highest bid**, independent of her own. Bidding 120 or 100 both win, both pay 90, both earn 10. Inflating gains nothing here — and when the rival bids 110 it makes you win something not worth the price and lose 10. That is why truth is dominant.

2. First-price sealed-bid auction, 5 bidders, valuations independent and uniform on \([0, 100]\). Your valuation is 80. In the risk-neutral equilibrium you should bid:
   - [ ] 40
   - [ ] 80
   - [x] 64
   - [ ] 72
   > The equilibrium bid is \(b(v) = (n-1)v/n = 4 \times 80 / 5 =\) **64**. It equals the expected second-highest valuation given that yours is the highest: four rivals spread over \([0, 80]\), the top one averaging \(0.8 \times 80 = 64\). Only with two bidders would you bid half (40).

3. 5 risk-neutral bidders, valuations independent and uniform on \([0, 100]\), no reserve. Whether the format is English, Dutch, first-price or second-price, the seller's expected revenue is:
   - [ ] 50
   - [ ] 80
   - [ ] 33.3
   - [x] 66.7
   > Expected revenue = expected second-highest valuation \(= (n-1)/(n+1) \times 100 = 4/6 \times 100 \approx\) **66.7**. Check via first-price: the winner's expected valuation is \(5/6 \times 100 \approx 83.3\), and she bids 0.8 of it \(\approx 66.7\). Same in all four formats — revenue equivalence.

4. Which of the following makes the first-price auction's expected revenue **exceed** the second-price auction's?
   - [x] Bidders are risk-averse
   - [ ] Bidders' valuations are highly correlated (common value)
   - [ ] The number of bidders rises from 2 to 5
   - [ ] The seller sets a reserve of 50 in both formats
   > **Risk-averse** bidders shade less in the first-price auction (they fear losing), raising bids from \((n-1)v/n\) to \((n-1)v/(n-\gamma)\); in the second-price auction truth remains dominant and bids do not move, so first-price revenue rises. Correlated values favor English (linkage principle); more bidders raise both formats together; an identical reserve does not break equivalence.

5. You are selling a company; buyer valuations are roughly uniform on \([0, 100]\) (millions). Plan A: negotiate with 1 buyer using the optimal reserve of 50. Plan B: find 2 buyers, set no reserve, let them bid. The expected prices are:
   - [ ] \(\text{A} = 50\), \(\text{B} = 33.3\) — A is better
   - [x] \(\text{A} = 25\), \(\text{B} = 33.3\) — B is better
   - [ ] \(\text{A} = 25\), \(\text{B} = 50\) — B is better
   - [ ] Both 33.3 — no difference
   > A: the reserve of 50 sells only when the buyer's valuation is \(\ge 50\) (probability 1/2), so the expectation is \(50 \times 0.5 =\) **25**. B: the expected second-highest of two valuations is \(1/3 \times 100 \approx\) **33.3**. This is Bulow–Klemperer 1996: one more bidder with no reserve beats the optimal mechanism with one fewer.

## @further
- [Vickrey (1961), “Counterspeculation, Auctions, and Competitive Sealed Tenders”, Journal of Finance — the original paper on the four formats and revenue equivalence](https://doi.org/10.1111/j.1540-6261.1961.tb02789.x)
- [Myerson (1981), “Optimal Auction Design”, Mathematics of Operations Research — the general form of revenue equivalence and the optimal auction](https://doi.org/10.1287/moor.6.1.58)
- [Bulow & Klemperer (1996), “Auctions versus Negotiations”, American Economic Review — one more bidder beats the optimal reserve](https://www.jstor.org/stable/2118262)
- [Klemperer (1999), “Auction Theory: A Guide to the Literature”, Journal of Economic Surveys — the most readable survey of the field](https://doi.org/10.1111/1467-6419.00083)
- [Nobel Prize: 2020 Economic Sciences (Milgrom & Wilson) popular information, covering the four formats and the linkage principle](https://www.nobelprize.org/prizes/economic-sciences/2020/popular-information/)
