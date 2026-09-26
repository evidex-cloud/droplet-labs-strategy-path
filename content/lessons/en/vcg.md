---
id: vcg
prereqs: revelation-principle
demo: vcg-calculator
---

# The VCG Mechanism: Charge Everyone the Cost They Impose on Others

## @hook
Three co-founders are deciding whether to buy a 900-dollar espresso machine. Privately it is worth 500, 300 and 200 to them — 1,000 in total, so it should be bought. But tie payments to “how much you say it's worth” and everyone understates; fix the payments and everyone overstates. The VCG mechanism gives an answer that feels like a magic trick: **pick the outcome that maximizes total reported value, then charge each person exactly one thing — the loss their presence inflicts on everyone else.** Under that rule, truth is a dominant strategy for every participant, whatever anyone else says. Stitched together from Vickrey 1961, Clarke 1971 and Groves 1973, it is the efficiency benchmark of all mechanism design — and precisely because it is so beautiful, it stands almost alone in practice: revenue can be zero, it invites collusion, and its budget never balances.

## @intuition
Start from the last lesson ([[revelation-principle|Stage 5.2]]). The revelation principle says: **anything any mechanism can achieve, one that simply asks people to report their private information can achieve too** — provided telling the truth is optimal for each of them. That tells you where to look, not what you will find. This lesson delivers the most famous concrete answer in the history of mechanism design.

Take something every small company has lived through. Three co-founders — A, B and C — are debating a 900-dollar espresso machine for the office. A drinks four cups a day and privately values it at 500. B has one now and then: 300. C barely drinks coffee: 200. The numbers add up to 1,000, more than 900, so **from the group's point of view the machine should be bought** — it creates 100 dollars of surplus.

The trouble is that those three numbers live inside three heads. How do you ask?

- **“Split the cost in proportion to the value you report.”** Then A thinks: if I say 200, B and C pick up more of the bill. Everyone understates, the reported total slides below 900, and the machine is never bought. This is **free riding**, the disease of public goods ([[public-goods|Stage 12.1]]).
- **“Split it three ways, 300 each, and vote.”** Now C (value 200) votes no — he would pay 300 for something worth 200 — while A shouts “it's worth 2,000!” because his 300 is fixed whatever he says. Overstating is free.

Both questions tie “what you say” to “what you pay” the wrong way. Vickrey in auctions (1961), Clarke in public goods (1971) and Groves in team decisions (1973) each discovered **the same right way**:

**Step one: pick the outcome that maximizes the sum of what everyone reports. Step two: charge each person the difference between “what the others could have had without you” and “what the others actually get with you.”** You pay the **externality** you impose on everyone else — no more, no less.

Run the espresso machine through that rule. Without A, B and C together are worth only 500, short of 900, so the machine would not be bought and the others' net welfare is 0. With A, it is bought and the others — B, C, and the company account that fronts the 900 — sit at \(300 + 200 - 900 = -400\). A dragged them from 0 to −400, so A pays 400. Likewise B pays \(900 - 700 = 200\) and C pays \(900 - 800 = 100\). Each pays less than the machine is worth to them. **Nobody loses, and nobody wants to lie** — overstating cannot change your bill (it depends only on the others), and understating can only kill a purchase that would have earned you your 100.

You may already have spotted the awkward number: the three pay 700 in total, and the machine costs 900. Who covers the missing 200? Not an arithmetic slip — a wound VCG is born with. The second half of this lesson lays out its wounds — revenue that can fall to zero, defenselessness against collusion and fake identities, a budget that never balances — and explains why, even so, it remains the yardstick no auction designer, ad platform or AI scheduler can avoid. [[four-auctions|Stage 6.1]] shows that VCG on a single item is exactly Vickrey's second-price auction; [[ad-auctions|Stage 6.5]], that Facebook ran a trillion-dollar ad market on it while Google did not; [[token-governance|Stages 18.2]] and 19.3, that quadratic funding and compute auctions are its relatives.

**In this lesson we break it into six pieces:**

- **① The problem: values are private, people can lie, and we want the socially best outcome**
- **② Vickrey–Clarke–Groves: maximize total value, then bill the externality**
- **③ Why truth is dominant: a one-line proof**
- **④ Two items, three bidders: VCG's wounds — zero revenue, collusion, more bidders for less money**
- **⑤ Where VCG lives: Facebook, spectrum, quadratic funding, congestion charges and AI compute**
- **⑥ The founder's version: allocate scarce resources by “pay the externality” — and when not to**

## @mechanics
### ① The problem: values are private, people can lie, and we want the socially best outcome

Write the espresso machine in the language of [[what-is-mechanism-design|Stage 5.1]]. The **outcome set** is \(X = \{\text{buy}, \text{don't buy}\}\). The **players** are A, B and C, each with a **type** \(v_i\) known only to themselves: what the machine is worth to them. Buying costs 900 from the company account — think of it as a −900 attached to “buy.”

The **goal** is allocative efficiency: maximize total welfare \(W(x) = \sum v_i(x) - \text{cost}(x)\). For “buy,” \(W = 500 + 300 + 200 - 900 = 100\); for “don't buy,” \(W = 0\). Efficiency says: buy.

The **constraint** is incentive compatibility: each person knows only their own \(v_i\), so all you can do is ask for a report, and reports need not be honest. The revelation principle lets us restrict attention to direct mechanisms: each person reports a number \(r_i\), and the mechanism maps \((r_A, r_B, r_C)\) to a decision and a payment each. The question: **how do you design the payment rule so that \(r_i = v_i\) is optimal for everyone?**

The two failed schemes fail for the same reason: the payment depends on your own report. Under proportional sharing a higher report means a higher bill, so everyone understates; under fixed shares plus a vote the report does not touch the bill, so overstating is free. To make truth optimal you must do something counter-intuitive: **your payment must not depend on your own report at all, only on the others'; your report may affect exactly one thing — which outcome is chosen.**

This is [[dominance|Stage 1.2]]'s dominant strategy echoing inside a mechanism. We are not asking for truth to be optimal in equilibrium (that would require guessing the others correctly) but **whatever the others report** — dominant-strategy incentive compatibility, DSIC. In [[prisoners-dilemma|Stage 2.1]]'s prisoner's dilemma, dominant strategies pushed everyone into a bad outcome. VCG runs the film backwards: dominant strategies push everyone into the good one.

### ② Vickrey–Clarke–Groves: maximize total value, then bill the externality

Three papers, three levels of generality. William Vickrey (1961, “Counterspeculation, Auctions, and Competitive Sealed Tenders”) showed that in a sealed-bid second-price auction for one item, bidding your true value is dominant. Edward Clarke (1971, “Multipart Pricing of Public Goods”) carried the idea to public decisions and proposed the **pivot rule**: only people who change the decision pay. Theodore Groves (1973, “Incentives in Teams”) gave the general form and proved a whole family of such mechanisms incentive compatible. Posterity joined the names: the **VCG mechanism**.

The general form is two lines:

$$
\begin{aligned}
&x^{*} = \arg\max_x \textstyle\sum_i r_i(x)\\
&\qquad \text{(choose the outcome with the highest reported total)}\\
&p_i = W_{-i}(x^{*}_{-i}) - W_{-i}(x^{*})\\
&\qquad \text{(pay the externality you impose on the others)}
\end{aligned}
$$

Here \(W_{-i}(x) = \sum_{j \ne i} r_j(x)\) is the total welfare of **everyone except \(i\)** at outcome \(x\) (cost term included), and \(x^{*}_{-i}\) is the outcome the others would choose **if \(i\) did not exist**. So the first term of \(p_i\) is “the best the others could do without you,” the second “what the others actually get with you.” The difference is the damage your presence does to them. Clarke's pivot rule is the special case: if your presence changes nothing, the two terms are equal and you pay 0.

**The espresso machine, worked in full** (values 500 / 300 / 200, cost 900, the cost booked to “the others”):

- **Total welfare**: \(\text{buy} = 1{,}000 - 900 = 100 > 0 = \text{don't buy}\). Decision: buy.
- **A**: without A, the others' welfare is \(\text{buy} = 300 + 200 - 900 = -400\) versus \(\text{don't buy} = 0\), so they would choose **don't buy**: \(W_{-A}(x^{*}_{-A}) = 0\). With A, the decision is buy and the others sit at \(W_{-A}(\text{buy}) = -400\). A pays \(0 - (-400) =\) **400**.
- **B**: without B, \(\text{buy} = 500 + 200 - 900 = -200 < 0\), so don't buy, welfare 0. With B, buy, others at −200. B pays **200**.
- **C**: without C, \(\text{buy} = 500 + 300 - 900 = -100 < 0\), don't buy. With C, others at −100. C pays **100**.

All three are **pivotal** — remove any one and the machine is not bought — so all three pay. Total: \(400 + 200 + 100 =\) **700** against a cost of 900, a **deficit of 200**. Each person's net gain: A \(500 - 400 = 100\), B \(300 - 200 = 100\), C \(200 - 100 = 100\) — each exactly the social surplus of 100. Not a coincidence; ③ explains it.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Clarke pivot payment: you pay (others' best without you = 0) − (others' welfare with you)</text><line x1="60" y1="90" x2="600" y2="90" stroke="var(--ink)" stroke-width="1.5"/><text x="62" y="80" text-anchor="start" font-size="10.5" fill="var(--muted)">Without you the others would choose “don't buy” → their welfare = 0 (baseline)</text><rect x="115" y="90" width="70" height="120" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.5"/><rect x="285" y="90" width="70" height="60" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.5"/><rect x="455" y="90" width="70" height="30" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.5"/><defs><marker id="arrowVCGEn" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><line x1="195" y1="92" x2="195" y2="208" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowVCGEn)"/><line x1="365" y1="92" x2="365" y2="148" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowVCGEn)"/><line x1="535" y1="92" x2="535" y2="118" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowVCGEn)"/><text x="202" y="150" text-anchor="start" font-size="12" font-weight="700" fill="var(--orange-ink)">pays 400</text><text x="372" y="120" text-anchor="start" font-size="12" font-weight="700" fill="var(--orange-ink)">pays 200</text><text x="542" y="109" text-anchor="start" font-size="12" font-weight="700" fill="var(--orange-ink)">pays 100</text><text x="150" y="226" text-anchor="middle" font-size="10.5" fill="var(--blue)">With A, buy: others 300+200−900 = −400</text><text x="320" y="166" text-anchor="middle" font-size="10.5" fill="var(--blue)">With B, buy: others 500+200−900 = −200</text><text x="490" y="136" text-anchor="middle" font-size="10.5" fill="var(--blue)">With C, buy: others 500+300−900 = −100</text><text x="150" y="252" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">A (value 500)</text><text x="320" y="252" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">B (value 300)</text><text x="490" y="252" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">C (value 200)</text><text x="320" y="282" text-anchor="middle" font-size="11" fill="var(--red)">Total 400 + 200 + 100 = 700 &lt; cost 900 → deficit 200; each nets 500−400 = 300−200 = 200−100 = 100</text></svg><figcaption>Each blue bar is “the others' welfare (including the company account that fronts the cash) when you are present”; the baseline is “the others' best choice without you” (don't buy, welfare 0, for all three). The teal arrow is your bill: however far your presence pulls the others down, that is what you top up. The three bars sum to 700 — not enough to cover the 900.</figcaption></figure>

**A non-pivotal example.** Change A's value to 700. The total is 1,200: buy. Without A, \(300 + 200 - 900 < 0\), don't buy — A is still pivotal and pays 400. Without B, \(700 + 200 - 900 = 0\): break-even, the others are indifferent, so B no longer changes the outcome and pays 0. Without C, \(700 + 300 - 900 = 100 > 0\): the others would buy anyway, so C pays 0. Only 400 is collected, a deficit of 500. **The more everyone loves the machine, the less money comes in** — because each person matters less.

**A single-item auction is the Vickrey auction.** Three bidders value one item at 100, 80 and 60. Step one: give it to bidder 1. Step two: without her, the best the others can do is give the item to bidder 2, welfare 80; with her, the others get 0. She pays \(80 - 0 =\) **80** — the second-highest value. Bidders 2 and 3 get nothing and changed nothing, so they pay 0. **VCG on a single item is exactly the Vickrey auction of [[four-auctions|Stage 6.1]].**

One easily missed detail: the first term of the payment is a free choice. Groves showed that any payment \(p_i = h_i(r_{-i}) - W_{-i}(x^{*})\) is incentive compatible as long as \(h_i\) **does not depend on \(i\)'s own report**. Clarke's \(h_i = W_{-i}(x^{*}_{-i})\) is merely the most natural choice — non-pivotal people pay nothing and nobody is charged more than their value. Pick a different \(h_i\) — “split the cost 300 each first, then compute pivot payments on the net values” — and A pays \(300 + 100 = 400\) (without A, B and C net \(0 + (-100) < 0\), so A pulls them from 0 to −100), B and C pay 300 each, total 1,000, a **surplus of 100**. Same family: one version runs a 200 deficit, the other a 100 surplus — and no choice balances the budget exactly. ④ explains why that is a theorem, not bad luck.

### ③ Why truth is dominant: a one-line proof

Write down i's utility — the value she gets from the outcome minus what she pays:

$$
\begin{aligned}
u_i &= v_i(x^{*}) - \big[W_{-i}(x^{*}_{-i}) - W_{-i}(x^{*})\big]\\
&= \big[v_i(x^{*}) + W_{-i}(x^{*})\big] - W_{-i}(x^{*}_{-i})\\
&= W(x^{*}) \text{ computed with } i\text{'s true value} - \text{a constant}
\end{aligned}
$$

The third line is the whole argument. \(W_{-i}(x^{*}_{-i})\) depends only on the **others'** reports; to \(i\) it is a constant she cannot move. So all \(i\) can influence is the first term: **total social welfare, at her true value, at whichever \(x^{*}\) the mechanism chooses.** And the mechanism chooses \(x^{*}\) to maximize the sum of reports. If \(i\) reports truthfully, it picks exactly the outcome that maximizes \(v_i + W_{-i}\) — the outcome that maximizes her own utility. If she lies, it may pick some other \(x'\), but \(x'\) has weakly lower true welfare (\(x^{*}\) was already the maximum), so her utility can only fall or stay flat.

In plain words: **VCG rewrites every private objective into the social objective.** Because your payment equals precisely the loss you impose on others, the only way you can gain a dollar is for society to gain a dollar — so you have no reason to distort the social decision. This is the textbook realization of [[revelation-principle|Stage 5.2]]'s “make honesty optimal,” in its strongest form: it requires no knowledge of anyone else's type, no trust in their honesty, no probability distribution. It is a **dominant strategy**.

Back to the espresso machine for A's lying experiment. A's true value is 500; B and C report 300 and 200. A reports \(r_A\):

- If \(r_A + 500 \ge 900\), i.e. \(r_A \ge 400\), the machine is bought. A's payment is set by B and C alone: \(900 - 500 = 400\), whatever \(r_A\) is. Utility \(= 500 - 400 = 100\).
- If \(r_A < 400\): no machine, no payment, utility 0.

So A's utility is a flat 100 for any report at or above 400 and a flat 0 below. **The truth, 500, sits on the plateau; lying can at best leave her no worse off, never better.** Flip it: if A's true value were 350 (not enough to tip the decision), lying up to 400 would get the machine bought, she would pay 400, and her utility would be \(350 - 400 = -50\) — the lie costs her 50. The demo lets you drag A's report and watch the curve: flat, then falling, never rising.

The proof also answers “why charge money at all?” Without payments each utility is just \(v_i(x^{*})\) and everyone bends the outcome toward themselves. The payment injects \(W_{-i}(x^{*})\) into her utility and forces her to **internalize** the others' welfare. Pigou's 1920 treatment of pollution has the same shape — charge the polluter the damage done to others — except that in VCG the participants themselves report the damage.

### ④ Two items, three bidders: VCG's wounds — zero revenue, collusion, more bidders for less money

With one item VCG is unassailable; the trouble starts with two. A landlord is leasing two adjacent floors, A and B, to three prospective tenants:

<table class="pm"><tr><th></th><th>Floor A only</th><th>Floor B only</th><th>A + B together</th></tr><tr><th>Bidder 1 (needs both floors)</th><td>0</td><td>0</td><td class="hl">10</td></tr><tr><th>Bidder 2 (wants A only)</th><td class="hl">6</td><td>0</td><td>6</td></tr><tr><th>Bidder 3 (wants B only)</th><td>0</td><td class="hl">6</td><td>6</td></tr></table>

Bidder 1's values are **complementary**: the floors are worthless apart and worth 10 together (units: thousands per month). Bidders 2 and 3 each want one floor. VCG step one enumerates every allocation: both to bidder 1 = 10; A to 2 and B to 3 = 12; A to 2 and B to 1 = 6; A to 1 and B to 3 = 6; and so on. The maximum is **12**: A to bidder 2, B to bidder 3, bidder 1 goes home.

Step two, payments. **Bidder 2**: without her, the others' best is both floors to bidder 1, welfare 10; with her, the others get only bidder 3's 6. She pays \(10 - 6 =\) **4**. **Bidder 3** is symmetric: **4**. Bidder 1 gets nothing and pays nothing. Revenue **8**.

Notice: bidder 1 would pay 10 for the pair, and the landlord collected only 8. **A losing bidder was offering more than the entire revenue.** In cooperative-game language the outcome is not in the **core**: bidder 1 and the landlord could strike a private deal at 10 and both gain. This is the mild form of the first wound in Ausubel and Milgrom's wonderfully titled 2006 chapter, “The Lovely but Lonely Vickrey Auction.” Raise bidders 2 and 3 to 10 and 10 for the extreme form:

**Wound one: zero revenue.** Bidder 2 reports \(\mathrm{A} = 10\), bidder 3 reports \(\mathrm{B} = 10\), bidder 1 reports \(\mathrm{AB} = 10\). The efficient allocation is still one floor each to 2 and 3, total value 20. Bidder 2's payment: without her, the others' best is \(\max(\text{bidder 1's 10 for the pair}, \text{bidder 3's 10}) = 10\); with her, the others get bidder 3's 10. She pays \(10 - 10 =\) **0**. So does bidder 3. **The landlord's revenue is zero** — although all three tenants would have paid 10. More competition did not raise the price: bidders 2 and 3 each “cover” for the other in pushing bidder 1 out, so neither is pivotal any more.

**Wound two: collusion and fake identities.** Set bidders 2 and 3 back to true values of 3 and 3. Now both floors go to bidder 1 (\(10 > 6\)), who pays \(6 - 0 = 6\); bidders 2 and 3 lose. So they agree: **both report 10.** The allocation flips — 2 gets A, 3 gets B — and by the arithmetic above each pays 0. Two losers worth 3 each walk away with a free floor, netting 3 apiece. DSIC guarantees that no **single** person gains by lying; it offers no protection against a **group** lying together. Worse, one bidder with a true value of 6 for the pair can register two shell identities, bid 10 on each floor, and take both for nothing — what Yokoo, Sakurai and Matsubara (2004) called false-name bidding. The Sybil attacks of [[dao-sybil|Stage 18.4]] are the same move on a blockchain.

**Wound three: more bidders, less money.** With only bidder 1 (\(\mathrm{AB} = 10\)) and bidder 2 (\(\mathrm{A} = 8\)), the pair goes to bidder 1, who pays 8. Add bidder 3 (\(\mathrm{B} = 8\)): the efficient allocation becomes one floor each to 2 and 3 (\(16 > 10\)); bidder 2 pays \(\max(10, 8) - 8 = 2\), bidder 3 pays 2, revenue **4**. A new bidder willing to pay 8 showed up and revenue halved. That never happens in a first-price or English auction.

The three wounds share a root: VCG bills you only for “what your presence changed,” and among complements several small bidders can **substitute for one another** in crowding out a large one; none is pivotal alone, so none pays.

**Wound four is a theorem, not an example.** Green and Laffont (a 1977 paper, then their 1979 book), with Hurwicz (1975) and Walker (1980), proved that on general value domains **no mechanism can be allocatively efficient, dominant-strategy incentive compatible and budget balanced at once.** Efficiency plus DSIC forces you into the Groves family (Roberts 1979 showed it is the only one), and that family's money never adds up — surpluses must be burned or handed to an outsider, deficits covered from outside. The 200 deficit and 100 surplus in ② are the theorem talking. Relax something? Arrow (1979) and d'Aspremont and Gérard-Varet (1979) built the AGV mechanism, efficient and budget balanced — at the price of downgrading DSIC to **Bayesian** incentive compatibility: you must know the type distribution, and truth is optimal only if the others are truthful too. [[myerson-satterthwaite|Stage 5.5]] shows that adding voluntary participation sinks even the Bayesian version.

Two further wounds are engineering ones: **privacy and complexity.** VCG requires your **entire** value table — \(2^{n} - 1\) numbers for \(n\) items — after which the platform solves \(n + 1\) “best allocation” problems, each NP-hard in general ([[combinatorial-auctions|Stage 6.4]]). Rothkopf's 2007 “Thirteen Reasons Why the Vickrey-Clarke-Groves Process Is Not Practical” opens with exactly these: bidders will not hand their full hand to the auctioneer, and losers who read the payment formula afterward find “the winner paid far less than she bid” politically indefensible.

### ⑤ Where VCG lives: Facebook, spectrum, quadratic funding, congestion charges and AI compute

With that many wounds, does VCG belong in a museum? Look at the record.

**Facebook's ad auction ran on VCG.** Hal Varian and Christopher Harris wrote in “The VCG Auction in Theory and Practice” (2014) that Facebook built the allocation and pricing of its ad slots on VCG: advertisers report a value per click (or impression), the system picks the ranking that maximizes total value, and each winner pays “how much the people below you lost by being pushed down.” **Google, by contrast, uses the generalized second-price auction (GSP), which is not VCG.** GSP charges each position's winner the next bid down — it looks second-price, but Edelman, Ostrovsky and Schwarz (2007) proved it is **not** incentive compatible. [[ad-auctions|Stage 6.5]] and [[case-google-ads|Stage 15.4]] compare the two cell by cell. One conclusion for now: VCG works in a **position auction** because ad slots are substitutes, not complements — and all three wounds in ④ came from complementarity.

**Spectrum auctions do not use VCG, but they are designed around it.** Since 2008 the combinatorial clock auctions in the United Kingdom, Canada and elsewhere ([[combinatorial-auctions|Stage 6.4]], [[case-fcc-spectrum|Stage 15.2]]) have used **core-selecting** pricing: among all payment vectors under which no coalition of losers could have offered more, pick the one closest to VCG — Day and Milgrom (2008), Day and Cramton (2012), who called it “VCG-nearest.” The rule gives up strict DSIC for revenue that cannot hit zero and losers who cannot have outbid the winners. **VCG is the anchor**: the real rule is literally defined as “as close to VCG as is acceptable.”

**Funding public goods: quadratic funding is a VCG relative.** Buterin, Hitzig and Weyl's “A Flexible Design for Funding Public Goods” (2019) gives a project funding equal to the square of the sum of the square roots of individual contributions: small donors' marginal contributions get amplified, and the amplification is paid from a matching pool. The goal is VCG's — make each person internalize the utility their contribution creates for others, so public goods reach the efficient level — and so are the inherited ailments: an outside pool of money (the budget does not balance) and exposure to Sybil attacks ([[token-governance|Stage 18.2]], [[dao-sybil|Stage 18.4]]).

**Congestion charges: VCG without the auction.** Vickrey himself, in “Pricing in Urban and Suburban Transport” (1963), proposed charging vehicles by time of day for entering the city center. Drive onto a congested road and everyone else slows a little; convert that aggregate loss into money and charge it to you, and you have a Pigouvian tax — and the second term of the VCG formula. Singapore since 1975, London since 2003 and New York since 2025 run on that logic: **pay the cost you impose on others.** Nobody reports a value; engineering estimates stand in. It is VCG stripped of its reporting layer.

**The AI era.** When GPU capacity and inference queues become scarce, a scheduler faces exactly the private-information question “whose job is worth more?” [[compute-llm-auctions|Stage 19.3]] shows that treating job values as bids and pricing them by VCG-style externalities is the default academic starting point; the 2024 proposal by Google researchers for auctions over LLM output — allocating tokens in a generated answer among several advertisers — likewise weighs VCG against GSP. More interesting still: when the bidders are themselves AI agents ([[ai-agents-players|Stage 19.1]]), “truth is a dominant strategy” suddenly becomes worth a great deal. An agent need not model its opponents; it just fills in its own value. DSIC is a huge **cognitive discount** for machine players, and that may be why VCG's stock rises in the coming decade.

### ⑥ The founder's version: allocate scarce resources by “pay the externality” — and when not to

The most typical scarce resource inside a company is **engineering time**. One quarter, one “big project” slot, three product teams — X, Y and Z — all want it. Ask “how much is this project worth to your business?” and you get inflated numbers every time. Overstating costs nothing: the “fixed shares plus a vote” disease.

**The VCG-style fix.** Each team reports the project's value in internal budget points: X says 120, Y says 90, Z says 70. The slot goes to X. X's budget is debited not 120 but **the value of the best alternative it displaced, 90** — without X the slot goes to Y and the others' welfare is 90; with X the others get 0; X pays 90. Y and Z pay nothing. Check the incentives: had X said 200 it would still pay 90, so inflating is pointless; if Y wants the slot it must report above 120 and then pay 120 for something worth 90, losing 30. **The team that inflates hurts itself, so inflation stops.** Each team's net gain is its true value minus the loss it imposes on the others — exactly its **incremental** contribution to the company. This is the internal implementation of the “allocative efficiency” line in [[mechanism-checklist|Stage 16.3]]'s mechanism checklist.

**When not to use it, or not literally.**

- **Where do the 90 points go?** Not to Y and Z: the moment losers share what the winner pays, they raise their reports to inflate X's bill and DSIC breaks. The points go into a CEO discretionary pool or are retired. That is Green–Laffont in your own org chart: the budget never balances.
- **Teams collude.** If X and Y alternate low reports, X pays 0 this quarter (without X the slot goes to Y at a reported 0) and Y pays 0 next. VCG's payments depend on what the others say, and it folds the moment they coordinate. A few teams who know each other well is exactly the environment [[collusion-cartels|Stage 3.4]] identifies as most collusion-prone.
- **Value is not one number.** With several projects, several slots and teams whose values depend on what the others get (complementarity), all three wounds in ④ return.
- **People are not homo economicus.** Losers who see “X reported 120 but paid 90” feel cheated ([[fairness|Stage 9.1]]); winners who see “my bill depends on what others reported” feel priced by strangers. The mechanism is right and the emotions do not care — the layer [[behavioral-mechanism-design|Stage 13.2]]'s behavioral mechanism design has to handle.

**Steelmanning the critics: VCG is a beautiful benchmark, not a deployable rule.** The critique has weight. Revenue can be zero; it is defenseless against collusion; the budget does not balance; it demands your entire value table; the computation is NP-hard; losers find it unfair — all observed in real auctions, which is why Rothkopf, Teisberg and Kahn asked in 1990 “Why Are Vickrey Auctions Rare?” The Hayekian question ([[hayek-critique|Stage 13.3]]) cuts deeper: do participants even know their own value tables?

**The reply.** VCG's value lies not in being used verbatim but in **defining the efficiency frontier.** Roberts' theorem says efficiency plus DSIC is achievable **only** by the Groves family — so every real mechanism, GSP, core-selecting pricing, quadratic funding, your company's project queue, must answer the same question: **where exactly do you depart from VCG, and what do you buy with the departure?** GSP gives up DSIC for simplicity and revenue; core-selecting rules give up DSIC for non-zero revenue; quadratic funding gives up budget balance to amplify small donors. Without the VCG yardstick none of those trades can be stated clearly. And Facebook's practice proves one more thing: in a market of substitutes with weak complementarities, VCG is not just the yardstick. It is a rule you can run.

A reminder: this is analytical framework and history, not investment or legal advice.

## @analogy
Picture a shared house with one big ceiling light in the living room. Anyone can flip the switch; how do you split the bill? Per head, and the night owls leave it blazing because everyone pays the same. By “tell us how much you need it,” and everyone swears they don't.

The landlord tries a rule: **when you flip the switch, you pay not the electricity but “how much your light cost the others” — in money and in sleep.** If the others wanted the light on anyway, you pay nothing. If they were about to go to bed and you dragged them from quiet darkness into a lit-up night, that loss, in cash, is yours.

Under this rule everyone's calculation becomes simple: **my benefit from the light minus the harm I do to the others** — on if positive, off if negative. Which is exactly the calculation “is this good for the house as a whole?” Nobody has a reason to exaggerate how badly they need the light: exaggerating cannot change the bill, which the others set. Nobody has a reason to pretend they don't need it either: pretend, and the light really stays off, and you sit in the dark.

Then the landlord notices three odd things. Some months the money collected does not cover the electricity; other months there is a surplus with nowhere to go. Two night owls both declare “I absolutely must have it on,” and suddenly neither counts as “the one who made the difference,” so neither pays. And when one more housemate moves in, the money collected goes down. Only then does he see it: the rule is a perfect measuring stick for “should the light be on?” but, as a bill, it is doomed never to balance. The rule he finally adopts is “stay as close to that stick as you can while still collecting the money” — which is, more or less, the attitude of every real auction toward VCG.

## @misconceptions
- **“VCG just means the winner pays the second-highest bid.”** — That is only the single-item special case (the Vickrey auction). The general rule is that you pay **the externality you impose on the others**: the best the others could have done without you, minus what they actually get with you present. In a public-goods decision nobody “wins,” yet pivotal people still pay; in a multi-item auction winners may pay far less than any losing bid, even zero.
- **“VCG is the revenue-maximizing auction.”** — VCG's objective is allocative efficiency (maximum total value), not seller revenue. In the two-complementary-items example, three bidders each willing to pay 10 can produce revenue of 0. For revenue you need Myerson's optimal auction ([[optimal-auctions|Stage 6.3]]), which deliberately sacrifices efficiency — reserve prices, items left unsold — to extract money. Efficiency and revenue are different objectives, and VCG serves only the first.
- **“Truth is a dominant strategy, so VCG cannot be manipulated.”** — Dominant-strategy incentive compatibility only covers **deviations by one person**. A group of losers jointly inflating their bids, or one bidder registering several fake identities (false-name bidding), can win items for nothing under VCG. Collusion and Sybil attacks ([[dao-sybil|Stage 18.4]]) are among VCG's weakest points, and the main reason spectrum auctions replaced it with core-selecting rules.
- **“If too much money comes in, refund it; if too little, have everyone chip in.”** — The moment you refund, payments again depend on your own report (inflate the others' bills and you get a bigger refund), and incentive compatibility collapses. The Green–Laffont theorem says efficiency, DSIC and budget balance cannot coexist: a surplus must be burned or given to an outsider, and a deficit must be covered from outside. That is not a bug you can patch; it is a theorem.
- **“Google doesn't use VCG, so it's a theoretical toy.”** — Facebook ran its ad auction on VCG for years (Varian and Harris 2014); spectrum auctions define core-selecting prices explicitly as “the acceptable payments nearest to VCG”; quadratic funding and congestion charges apply the same externality logic. More fundamentally, Roberts' theorem says efficiency plus DSIC is achieved **only** by the Groves family, so every real mechanism is an answer to “where do we depart from VCG, and for what?”

## @quiz
1. Three founders value a 900-dollar espresso machine at 500, 300 and 200; the cost is booked to “the others.” Under the Clarke pivot rule, how much does the founder with value 500 pay?
   - [ ] 500, her reported value
   - [ ] 300, a one-third share of the cost
   - [x] 400, equal to \(900 - (300 + 200)\)
   - [ ] 0, because the total value of 1,000 already exceeds the cost
   > Without her, the others' best choice is not to buy (\(300 + 200 - 900 < 0\)), welfare 0. With her, the machine is bought and the others' welfare is \(300 + 200 - 900 = -400\). She pays \(0 - (-400) =\) **400**. The number depends only on the others' reports, not on hers — which is exactly why telling the truth is dominant.

2. One item, three bidders with values 100, 80 and 60. Under VCG, who gets the item and what do they pay?
   - [x] The bidder with value 100 gets it and pays 80
   - [ ] The bidder with value 100 gets it and pays 100
   - [ ] The bidder with value 100 gets it and pays 60
   - [ ] The bidder with value 80 gets it and pays 60
   > The efficient allocation goes to the highest value. Without her, the others' best is to give the item to the value-80 bidder, welfare 80; with her, the others get 0. She pays \(80 - 0 =\) **80** — the second-highest value. On a single item VCG is exactly Vickrey's second-price auction ([[four-auctions|Stage 6.1]]).

3. What is the core reason truth-telling is a dominant strategy under VCG?
   - [ ] The mechanism punishes anyone caught lying
   - [x] Your payment is fixed by the others' reports alone, and your report only affects the outcome — which is chosen to maximize total welfare, so distorting it can only lower your utility (\(= \text{total welfare} - \text{a constant}\))
   - [ ] Everyone's value distribution is common knowledge, so nobody gains by deviating in equilibrium
   - [ ] Your payment equals your own reported value, so what you say is what you pay and lying is pointless
   > Utility \(u_i = v_i(x^{*}) + W_{-i}(x^{*}) - W_{-i}(x^{*}_{-i}) = \text{total welfare at true values} - \text{a constant that does not depend on } i\). The mechanism's \(x^{*}\) already maximizes reported welfare, so under a truthful report it also maximizes \(i\)'s utility; a lie can only swap \(x^{*}\) for an outcome with lower true welfare. No distribution and no guess about the others is needed.

4. Two floors A and B. Bidder 1 values the pair at 10 (each floor alone 0); bidder 2 values A alone at 10; bidder 3 values B alone at 10. What is the landlord's VCG revenue?
   - [ ] 20
   - [ ] 10
   - [ ] 8
   - [x] 0
   > The efficient allocation is one floor each to bidders 2 and 3 (\(20 > 10\)). Bidder 2's payment: without her the others' best is \(\max(\text{bidder 1's 10 for the pair}, \text{bidder 3's 10}) = 10\); with her the others get bidder 3's 10. She pays 0, and so does bidder 3. **Revenue is zero** although all three would pay 10 — the central example of Ausubel and Milgrom's “The Lovely but Lonely Vickrey Auction.”

5. The Green–Laffont impossibility (1977/1979) says which three properties cannot all hold on general value domains?
   - [ ] Allocative efficiency, individual rationality, Bayesian incentive compatibility
   - [ ] Revenue maximization, allocative efficiency, anonymity
   - [x] Allocative efficiency, dominant-strategy incentive compatibility, budget balance
   - [ ] Dominant-strategy incentive compatibility, budget balance, computational tractability
   > Efficiency plus DSIC forces the Groves family (Roberts 1979), and that family's payments never sum to exactly the cost: the espresso example runs a 200 deficit under one \(h_i\) and a 100 surplus under another. The first option is the Myerson–Satterthwaite trio ([[myerson-satterthwaite|Stage 5.5]]), which fails only once voluntary participation is added; the AGV mechanism shows efficiency + budget balance + Bayesian IC is attainable.

## @further
- [Vickrey (1961), “Counterspeculation, Auctions, and Competitive Sealed Tenders”, Journal of Finance — where the V comes from: second-price auctions and truthful bidding](https://onlinelibrary.wiley.com/doi/10.1111/j.1540-6261.1961.tb02789.x)
- [Clarke (1971), “Multipart Pricing of Public Goods”, Public Choice — the original pivot rule](https://link.springer.com/article/10.1007/BF01726210)
- [Groves (1973), “Incentives in Teams”, Econometrica — the general form and the incentive-compatibility proof](https://www.jstor.org/stable/1914085)
- [Ausubel & Milgrom (2006), “The Lovely but Lonely Vickrey Auction”, in Combinatorial Auctions (MIT Press) — the classic statement of the wounds](https://mitpress.mit.edu/9780262033428/combinatorial-auctions/)
- [Varian & Harris (2014), “The VCG Auction in Theory and Practice”, AER Papers & Proceedings — why Facebook used VCG](https://www.aeaweb.org/articles?id=10.1257/aer.104.5.442)
