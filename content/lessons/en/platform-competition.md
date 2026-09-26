---
id: platform-competition
prereqs: platforms-as-designers, oligopoly-models, coordination-focal
demo: two-sided-pricing
---

# Platform Competition & Two-Sided Markets: Rochet–Tirole & the Chicken-and-Egg

## @hook
Card networks charge merchants and pay cardholders rewards; console makers sell hardware below cost and take a cut from developers; search engines are free for users and charge advertisers. Behind these odd-looking prices sits one structure: **a platform serves two groups, and the arrival of one group makes the other more willing to show up**. Rochet and Tirole showed in 2003 that in such markets **the price structure (who pays) matters as much as the price level (how much)** — shift one euro from one side to the other and total volume changes. This lesson derives, with numbers you can check by hand, why the optimal price on one side can be negative; when network effects tip a market into winner-take-all and when they do not; how founders should choose the money side, set a take rate and assess envelopment risk — and why both sides of antitrust cases now cite the same theory.

## @intuition
Three prices that make single-market thinking squirm:

- Visa and Mastercard charge merchants roughly 2% per transaction and hand cardholders miles and cash back. **Same transaction: one side pays, the other gets paid.**
- Sony and Microsoft have long sold consoles at or below cost and made their money from game developers — a royalty on every copy sold.
- Adobe's PDF reader is free; the tools that write PDFs cost money. Google search is free for you and expensive for advertisers.

With the one-sided toolkit of [[oligopoly-models|Stage 11.1]] — cost plus markup, price to elasticity — none of this makes sense. The answer is that **these companies do not sell a product; they sell the meeting of two groups**. More cardholders make merchants more willing to accept the card; more accepting merchants make the card more useful to cardholders. More developers make a console worth buying; more buyers make it worth developing for. Each group's arrival is a gift to the other — a **cross-group network externality**.

Once the two sides depend on each other, pricing becomes a two-sided problem. Charge cardholders a dollar more and you lose some cardholders and the merchants who leave because of it. Pay cardholders a dollar more and the extra cardholders bring extra merchants — who will pay for them. **The side that should pay is the side that cares more about the other side being present; the side that should be subsidized is the one the other side values but which does not much value the other side back.** That is the core insight of Jean Tirole (Nobel 2014) and Jean-Charles Rochet's 2003 paper “Platform Competition in Two-Sided Markets”: in a two-sided market **the price structure itself affects total volume**. Move one euro from the merchant side to the cardholder side and the number of transactions changes. In an ordinary market who nominally pays a tax does not change the quantity traded; in a two-sided market, who pays determines who shows up.

An almost counter-intuitive consequence follows: **the optimal price can be negative** — not as a stunt or a land-grab, but as the steady-state profit maximum. We will compute it: when side B values each additional A user at 1.2 while A values each B user at only 0.2, the platform's best move is to **pay each A user 20** and charge each B user 130 — earning about 49% more than “charge both sides the same.”

The second theme is the **chicken-and-egg**. Cold starts were the practical problem of [[platforms-as-designers|Stage 7.5]]; formally they are a case of the coordination game of [[coordination-focal|Stage 2.2]]: with no merchants, cardholders do not come; with no cardholders, merchants do not come — and “nobody comes” is a perfectly self-consistent equilibrium. Caillaud and Jullien's 2003 paper “Chicken & Egg” named the way out: **divide and conquer** — subsidize one side in, then recoup from the other.

The third theme is **tipping**. When do network effects make a market winner-take-all? Intuition says “always,” yet ride-hailing, delivery and payments are full of markets where platforms coexist for years. Eisenmann, Parker and Van Alstyne (2006) gave three conditions; the decisive variable is **multi-homing** — whether users can be on two platforms at once. Riders keep two ride-hailing apps on one phone, so Uber and Lyft cannot swallow each other; gamers buy one console, so console markets concentrate.

The fourth theme is **antitrust and envelopment**. When a platform bundles a product into an adjacent one, favors its own products, or takes 30% in an app store, two-sided theory is used both to defend and to prosecute. In 2018 the U.S. Supreme Court held 5–4 in Ohio v. American Express that antitrust analysis of card platforms must consider both sides at once — we will lay out each side's strongest argument.

Finally, the founder's view: which side to charge, how high a take rate before sellers route around you ([[platforms-as-designers|Stage 7.5]]), whom a free tier subsidizes, whether to encourage multi-homing, and whether a neighbor can envelop you. [[founder-strategy-ai|Stage 19.6]] adds the newest question: when AI agents shop every platform on a user's behalf, does the single-homing bottleneck dissolve?

**In this lesson we break it into six pieces:**

- **① What makes a market two-sided: price structure matters more than price level**
- **② A model you can compute: who pays, who is subsidized, and the chicken-and-egg**
- **③ Network effects and tipping: when winner-take-all happens and when it does not**
- **④ Envelopment, openness and antitrust: how two-sidedness rewrites competition analysis**
- **⑤ Founder applications: choosing the money side, setting a take rate, resisting envelopment, facing AI agents**
- **⑥ Honest limits: what the theory assumes and what reality takes back**

## @mechanics
### ① What makes a market two-sided: price structure matters more than price level

Rochet and Tirole's 2006 survey “Two-Sided Markets: A Progress Report” gives an operational definition. A platform charges groups A and B prices \(p_A\) and \(p_B\). If **total volume depends not only on the sum \(p_A + p_B\) but on how it is split between the sides**, the market is two-sided. Cut A's price by a dollar and raise B's by a dollar: if volume changes, the market is two-sided; if not, you are looking at an ordinary intermediary.

Why would it change? Because of **cross-group network externalities**: one more person on side A makes everyone on side B better off, and vice versa. Unlike the **same-side** network effect (more telephone users, more useful telephones), the effect runs **across** sides: a cardholder does not care how many other cardholders exist; she cares how many merchants accept the card.

Who pays and who is subsidized:

- **Payment cards**: merchants pay (an interchange fee of roughly 2%), cardholders are subsidized (cash back, miles, no annual fee).
- **Game consoles**: players are subsidized (hardware at or below cost), developers pay (per-copy royalties, licensing).
- **Search and social media**: users are free, advertisers pay (the ad auctions of [[ad-auctions|Stage 6.5]] are the collection mechanism).
- **Marketplaces and app stores**: buyers free, sellers pay a take rate on each sale ([[platforms-as-designers|Stage 7.5]]).

The pattern: **the subsidized side is the side the other side most wants to meet.** Mark Armstrong's 2006 paper “Competition in Two-Sided Markets” turned this into a formula. In plain words:

$$
\begin{aligned}
&\text{price charged to a side} = \text{cost of serving that side}\\
&\qquad - \text{the value each of its users brings to the other side}\\
&\qquad + \text{the usual monopoly markup}\\
&p_A = c_A - (\text{externality A confers on B}) + \text{markup}
\end{aligned}
$$

The middle term is unique to two-sided markets. If every additional A user lets the platform earn more on side B, a rational platform “refunds” part of that to A — pushing A's price below cost and possibly below zero. So **the optimal price can be negative**: not a loss leader, but a recognition that this side's users are the product the platform sells to the other side.

### ② A model you can compute: who pays, who is subsidized, and the chicken-and-egg

Now the numbers. A platform faces two groups; participation on each side depends on that side's own price and on how many people are on the other side:

$$
\begin{aligned}
n_A &= 100 - p_A + \alpha \cdot n_B\\
n_B &= 100 - p_B + \beta \cdot n_A
\end{aligned}
$$

\(\alpha\) is the value each B user brings to side A (the more B, the more A want to join); \(\beta\) is the value each A user brings to side B. Serving a user costs \(c = 10\). Profit is \((p_A - 10) \cdot n_A + (p_B - 10) \cdot n_B\).

First solve the **fixed point** — the two participation levels depend on each other and must hold simultaneously. Substituting one equation into the other:

$$
\begin{aligned}
n_A &= \frac{(100 - p_A) + \alpha(100 - p_B)}{1 - \alpha\beta}\\[4pt]
n_B &= \frac{(100 - p_B) + \beta(100 - p_A)}{1 - \alpha\beta}
\end{aligned}
$$

The factor \(1/(1 - \alpha\beta)\) is a **multiplier**: a price cut attracts A users, who attract B users, who attract more A users… As long as \(\alpha\beta < 1\) the chain converges. It is the “flywheel” of [[platforms-as-designers|Stage 7.5]] in mathematical form.

Take **\(\alpha = 0.2\), \(\beta = 0.8\)**: side A does not care much about B (readers barely notice how many authors there are), side B cares a lot about A (authors care enormously about readers). Setting each price's profit derivative to zero gives:

- \(p_A^{*} = 28\), \(p_B^{*} = 82\); participation 90 on each side; profit \(= 18 \times 90 + 72 \times 90 =\) **8,100**.

Compare two obvious pricing rules:

- **Symmetric price**: charge both sides the same; the best level is 55 (the ordinary monopolist's \((100 + 10)/2\)). Participation is \((45 + 0.2 \cdot 45)/0.84 \approx 64.3\) on A and \((45 + 0.8 \cdot 45)/0.84 \approx 96.4\) on B; profit \(\approx 45 \times 160.7 \approx\) **7,232**. About 11% less.
- **Siloed pricing**: treat the sides as two independent markets, each setting a monopoly price while taking the other side's headcount as given — what two divisions do when each runs its own P&L. At the steady state \(p_A \approx 61.6\), \(p_B \approx 75.6\), profit \(\approx\) **6,965**, about 14% less — the division running side A has no idea how much a slightly lower price would earn for side B.

Where does A's lower price come from? Its optimal price decomposes into three terms — Armstrong's formula as it appears in this model:

$$
\begin{aligned}
p_A^{*} &= c - \beta \cdot (p_B^{*} - c) + (1 - \alpha\beta) \cdot n_A^{*}\\
&= 10 - 0.8 \times 72 + 0.84 \times 90 = 10 - 57.6 + 75.6 = 28
\end{aligned}
$$

The second term, \(-57.6\), is the key: **each A user brings 0.8 B users, each B user contributes a margin of 72, so each A user is “worth” 57.6** — and the platform deducts that from A's price.

Now push \(\beta\) to **1.2** (side B values A intensely, as advertisers value users). The same derivation gives:

- \(p_A^{*} = -20\), \(p_B^{*} = 130\); participation 150 on each side; profit \(= (-30) \times 150 + 120 \times 150 =\) **13,500**.
- The symmetric price (still 55) earns \(\approx 9{,}059\). The optimal two-sided price earns about **49%** more.

The platform **pays 20 for every A user it attracts**, because that user brings 1.2 B users, each worth a margin of 120 — the A user is “worth” 144, which drives the price below zero. This is the arithmetic behind free search, below-cost consoles and card rewards: **the subsidized side is the product; the paying side is the customer**.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Optimal price structure at α = 0.2, β = 1.2, c = 10: side A is paid, side B pays</text><defs><marker id="arrowPCe" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker><marker id="arrowPCeb" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--blue)"/></marker></defs><path d="M110 95 Q320 15 530 95" fill="none" stroke="var(--orange)" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#arrowPCe)"/><text x="320" y="40" text-anchor="middle" font-size="11" fill="var(--orange-ink)">Each A user brings side B value β = 1.2 (B cares a lot about A)</text><path d="M530 185 Q320 275 110 185" fill="none" stroke="var(--blue)" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#arrowPCeb)"/><text x="320" y="252" text-anchor="middle" font-size="11" fill="var(--blue)">Each B user brings side A value α = 0.2 (A cares little about B)</text><rect x="20" y="100" width="150" height="80" rx="8" fill="var(--orange-soft)" stroke="var(--orange-line)" stroke-width="1.5"/><text x="95" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Side A (e.g. users)</text><text x="95" y="142" text-anchor="middle" font-size="11" fill="var(--ink)">n_A* = 150</text><text x="95" y="162" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--orange-ink)">p_A* = −20 (paid)</text><rect x="250" y="88" width="140" height="104" rx="8" fill="var(--surface-2)" stroke="var(--line)" stroke-width="1.5"/><text x="320" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Platform</text><text x="320" y="132" text-anchor="middle" font-size="10.5" fill="var(--muted)">cost c = 10 per user</text><text x="320" y="152" text-anchor="middle" font-size="10.5" fill="var(--muted)">profit = (−30)×150</text><text x="320" y="168" text-anchor="middle" font-size="10.5" fill="var(--muted)">+ 120×150</text><text x="320" y="184" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--green)">= 13,500</text><rect x="470" y="100" width="150" height="80" rx="8" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.5"/><text x="545" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Side B (e.g. advertisers)</text><text x="545" y="142" text-anchor="middle" font-size="11" fill="var(--ink)">n_B* = 150</text><text x="545" y="162" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--blue)">p_B* = 130 (pays)</text><line x1="250" y1="140" x2="176" y2="140" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowPCe)"/><text x="212" y="131" text-anchor="middle" font-size="10" fill="var(--orange-ink)">pays 20 / user</text><line x1="470" y1="140" x2="396" y2="140" stroke="var(--blue)" stroke-width="2" marker-end="url(#arrowPCeb)"/><text x="432" y="131" text-anchor="middle" font-size="10" fill="var(--blue)">B pays 130 / user</text><text x="320" y="290" text-anchor="middle" font-size="10.5" fill="var(--muted)">p_A* = 10 − 1.2×120 + 0.76×150 = −20; a symmetric 55/55 earns only 9,059</text></svg><figcaption>Side A's users are the “product” the platform sells to side B, so the platform pays A and charges B. Dashed arcs show the direction and strength of the cross-group externalities; solid arrows show where the money flows. Turn β back down to 0.8 and p_A returns to +28 — the subsidy is not charity, it is a function of β.</figcaption></figure>

**The chicken-and-egg.** The model above assumes both sides are already in place. Real platforms start from zero: at \(n_A = n_B = 0\) neither side has a reason to join. “Nobody joins” is a self-fulfilling expectation — the bad equilibrium of the coordination game in [[coordination-focal|Stage 2.2]]. Caillaud and Jullien's 2003 paper “Chicken & Egg” shows that even between identical platforms, competition can end with **one taking everything and the other idling**, and that the winner's technique is **divide and conquer**: offer one side a price below cost, even negative (“divide”), so that joining is safe whatever the other side does; once that side is in, joining becomes a dominant choice for the other side, from which the subsidy is recouped (“conquer”). The tactics of [[platforms-as-designers|Stage 7.5]] — single-player value first, one city first, be your own supply first — implement the same idea: **turn a coordination game that needs both sides to believe at once into a sequential game where one side moves first and the other follows** ([[sequential-games|Stage 1.5]]).

### ③ Network effects and tipping: when winner-take-all happens and when it does not

The classic theory of network effects comes from Katz and Shapiro's 1985 “Network Externalities, Competition, and Compatibility” and Farrell and Saloner's 1985 “Standardization, Compatibility, and Innovation.” They distinguish **direct** network effects (same side: more phone users, more useful phones) from **indirect** ones (cross-side: more Windows users, more developers, more software) and identify the same dynamic: **positive feedback amplifies small initial leads**, and the market can “tip” to one firm — not necessarily the better one (VHS versus Betamax is the disputed classic).

But “there are network effects” does not imply “winner-take-all.” Eisenmann, Parker and Van Alstyne's 2006 Harvard Business Review article “Strategies for Two-Sided Markets” lists **three conditions for tipping**, all of which must hold together:

1. **Network effects are strong and positive** — one more user adds noticeable value.
2. **Multi-homing costs are high** — users cannot or will not be on two platforms at once.
3. **Demand for differentiation is low** — users care about which platform has more people, not about flavor.

The condition most often skipped, and the most decisive, is the second: **multi-homing**. Riders keep both Uber and Lyft on their phones and drivers run both apps. So even though ride-hailing has obvious network effects (more drivers → shorter waits → more riders → more drivers), it did not tip: multi-homing turns the network effect from **exclusive** into **shared**, so every platform can offer riders “all the drivers in the city.” Consoles differ: players rarely buy two (they single-home), while developers ship for both (they multi-home). That asymmetry is Armstrong's 2006 **competitive bottleneck**: **the single-homing side is the bottleneck — platforms compete fiercely for it (subsidizing players) and then exercise monopoly power over the multi-homing side (taxing developers)**, because the only way to reach a player is through the one console she owns. The same logic explains why newspapers are cheap for readers and expensive for advertisers, and why app stores can take 30% from developers.

Numbers make the dynamics visible (the demo's second tab runs this model). Two platforms; half of users lean toward platform 1 and half toward platform 2, with taste strength \(d\); every user values the headcount on her own platform (network-effect strength \(\nu\)); a second platform costs a multi-homing cost \(m\). Take \(\nu = 2.5\), \(d = 0.3\), \(m = 0.8\) and an initial 55/45 split: multi-homing is cheap, and after 40 periods both platforms are near 100% — everyone uses both; the market **coexists**. Raise \(m\) to 3: the ten-point lead is amplified by feedback, platform 1 reaches roughly 100% and platform 2 vanishes — the market **tipped**. Now raise \(d\) to 0.6: even with expensive multi-homing, shares settle at 50/50 — differentiation shelters the smaller platform. The three sliders are the three conditions.

Theory says “may tip”; the evidence says “often does not.” Evans and Schmalensee's 2016 book Matchmakers surveys dozens of platform markets and finds durable winner-take-all to be the minority: most sustain two to four platforms, and **leaders are displaced more often than the lock-in story predicts** (MySpace by Facebook, Yahoo by Google). Network effects also amplify exits: the same loop accelerates collapse.

### ④ Envelopment, openness and antitrust: how two-sidedness rewrites competition analysis

**Envelopment.** Eisenmann, Parker and Van Alstyne's 2011 paper named the most common attack between platforms: **platform envelopment** — bundling an adjacent platform's functionality into your own product, using an **overlapping user base** and **bundling economies** to push the rival out. The classic case is Microsoft folding Internet Explorer into Windows and crushing Netscape; recent examples are Meta copying Snapchat's Stories into Instagram, or WeChat layering payments and mini-programs into a chat app. Envelopment works when **users overlap heavily** and bundled pricing can exploit the two-sided structure — give the enveloped feature away on the subsidy side, recoup on the money side. For the enveloped firm, the greatest threat is often **a neighbor that already owns your users**.

**Open or closed.** Parker and Van Alstyne's 2005 paper “Two-Sided Network Effects” proved something counter-intuitive: **giving a product (a complement) away for free can be profit-maximizing** — not as a prelude to raising prices, but because the free side expands demand on the paying side. That is the logic of Adobe's free reader and Google's free Android. Boudreau (2010), using handheld-device data, separated two kinds of “openness”: **granting access** (letting third-party developers in) sharply increased innovation; **devolving control** (letting others alter the platform itself) had a much smaller effect. **How open, and open to whom, is a dial rather than an ideology** — the modularity boundary of [[theory-of-firm|Stage 10.4]] becomes a product decision.

**Self-preferencing and essential facilities.** When a platform is both referee and player — Amazon selling private-label goods on its marketplace, Apple selling its own apps in its store — **self-preferencing** disputes follow. Critics invoke the **essential facilities** doctrine: a platform that is the only route to users is like a railway and should offer equal access. Defenders reply that forced access weakens the incentive to build the facility, and that a platform has every reason to keep its ecosystem healthy — destroying its complements is against its interest.

**The regulatory turn.** The EU's Digital Markets Act (2022) imposes ex-ante obligations on designated “gatekeepers”: no self-preferencing, mandatory sideloading and third-party payments, interoperability — it prescribes conduct instead of proving harm case by case. In the United States, Epic Games v. Apple (district court 2021, affirmed 2023, Supreme Court review denied 2024) did not find Apple a monopolist under federal antitrust law but, under California law, barred Apple from stopping developers from telling users about outside payment options; as reported, enforcement has produced further disputes. No legal judgment here, only an observation: **regulators are shifting from “prove consumer harm” to “directly constrain gatekeepers' price structures and access rules.”**

**Ohio v. American Express (2018) — both sides, in their strongest form.** Amex's merchant contracts contained “anti-steering” provisions forbidding merchants from nudging customers toward cheaper cards; a group of states argued this suppressed competition among card networks. The Court ruled 5–4 for Amex. The majority (Justice Thomas) reasoned in two-sided terms: a credit card is a **two-sided transaction platform** serving merchant and cardholder at once, so the relevant market is the transaction as a whole, and plaintiffs must show net harm **across both sides** — merchants paid more, but cardholders received more rewards, and the combined price was not shown to exceed competitive levels. The strongest version: look only at the paying side and every two-sided platform looks exploitative, so courts would punish legitimate two-sided pricing. The dissent (Justice Breyer), at its strongest: **the two sides cannot simply be netted** — the higher merchant fee does not flow entirely to cardholders; platform profit and inefficiency sit in between; and anti-steering suppresses competition on the merchant side, a harm provable without an accounting of the other side. Economists remain divided too: Rochet–Tirole shows the sides are linked, not that harm must be summed across them. **The theory supplies the lens; what you see still depends on who is wearing it.**

### ⑤ Founder applications: choosing the money side, setting a take rate, resisting envelopment, facing AI agents

**Disclaimer: what follows is a set of thinking frameworks and historical cases, not investment or legal advice.**

**Decision one: pick the money side.** Return to the model of ② (\(\alpha = 0.2\), \(\beta = 0.8\), \(c = 10\)). You run a marketplace linking buyers (A) and sellers (B). Three plans, three profits: 55 on both sides — 7,232; siloed per-side pricing — 6,965; the optimal two-sided price (buyers 28, sellers 82) — 8,100. **The side that cares more about the other side's presence is the side that pays.** The test: “if the other side shrank by 10%, how much of this side would leave?” The side that would leave in greater numbers has the larger \(\beta\) and should pay more. Sellers care more about buyers than buyers care about one more seller — which is why nearly every marketplace charges sellers.

**Decision two: the ceiling on your take rate is not in the formula.** The textbook single-market rule is “\(\text{take rate} = 1/(1 + \text{seller elasticity})\)”: with elasticity 2, take 33%. Two-sided markets add a constraint: when the take rate climbs too high, sellers **route around the platform** — meet on it, close the deal by text message ([[platforms-as-designers|Stage 7.5]]). The demo's third tab draws both constraints: elasticity says you may take 33%; a disintermediation threshold of 25% says that beyond it sellers move deals off-platform. **The real ceiling is set by how easy it is to bypass you.** Airbnb can take roughly 15% because hosts and guests find it hard to establish trust offline (the reputation systems of [[reputation-systems|Stage 17.1]] are the moat); home-cleaning marketplaces take far less because the second visit is easy to book privately. Raise the ceiling not by raising the price but by raising the cost of bypassing: escrow, insurance, dispute resolution, ratings.

**Decision three: a free tier is a two-sided subsidy, not a marketing expense.** Free users are not “unconverted paying users”; they are **the product you sell to the paying side**. Document tools make reading free because more readers make writers depend on them more. Judge a free tier not by its conversion rate but by the \(\beta\) it delivers to the paying side. [[behavioral-pricing|Stage 17.5]] revisits freemium from the behavioral-pricing angle.

**Decision four: should you encourage multi-homing?** The competitive-bottleneck logic gives an asymmetric answer: **on the side where you are weak, encourage multi-homing; on the side where you are strong, manufacture single-homing.** A challenger should make it trivial for the incumbent's drivers to “also run our app” — the lower the multi-homing cost, the less exclusive the incumbent's network effect (the logic of every “import from a rival in one click” feature). Incumbents do the opposite: exclusive content, loyalty programs and switching costs lock the critical side into single-homing.

**Decision five: envelopment risk and openness.** Ask three questions. How much do a neighboring platform's users overlap with mine? Could it give my core feature away as its subsidy side? Do I have a side it lacks — supply that is exclusively mine? If the answers are “a lot,” “yes” and “no,” you are Netscape; the defense is to make some side's supply belong only to you. For openness, use Boudreau's checklist: **granting access** (APIs, SDKs) multiplies complements and raises \(\beta\); **devolving control** has uncertain returns and high coordination costs.

**Two new questions for the AI era.** First, foundation-model companies are **three-sided platforms**: developers building on an API, end users of chat products, and providers of data and compute. The subsidized side (free users) is no longer “nearly costless” — it is **compute-hungry**; every free user burns inference cost. [[compute-llm-auctions|Stage 19.3]] discusses how compute auctions might price that side. Second, and deeper: if users let AI agents **shop every platform at once** — comparing prices, goods, drivers — then “users single-home” stops being true and the competitive bottleneck dissolves. Platforms lose their lever over the multi-homing side, and take-rate ceilings fall across the board. [[founder-strategy-ai|Stage 19.6]] finishes that thread: a platform's moat shifts from “owning attention” to “owning supply or trust nobody else has.”

### ⑥ Honest limits: what the theory assumes and what reality takes back

First, **the model assumes the platform can price the two sides separately**. In reality the same person is often both buyer and seller (resale marketplaces), and “charge A, pay B” becomes an arbitrage: register two accounts and harvest the subsidy (the Sybil-attack problem of [[dao-sybil|Stage 18.4]]).

Second, **negative prices are constrained by fairness and law**. The fairness preferences of [[fairness|Stage 9.1]] mean the paying side asks “why do I pay 130 while they are handed 20?” — merchants' litigation over interchange fees and developers' anger at app-store commissions are that sense of unfairness turned into legal pressure. The optimal structure is often unenforceable because one side feels exploited.

Third, **network-effect strength is routinely overestimated ex ante**. Around 2015 a wave of platform startups raised money on winner-take-all stories and later found that multi-homing was easy, differentiation mattered, and network effects were local (city by city, not nationwide). Eisenmann's three conditions are a tool for **rejecting** tipping expectations, not for supporting them.

Fourth, **“two-sided market” has become a shield in antitrust**. Since Amex, nearly every defendant platform argues it is two-sided and that harm must be netted; critics worry this exempts platforms from scrutiny. The theory is neutral: Rochet–Tirole says price structure affects volume, not that any particular structure is efficient. A reader with the first-principles discipline of [[first-principles|Stage 0.4]] should ask, every time someone says “this is a two-sided market”: **how large is the cross-group externality, really? How hard is multi-homing, really? Are you explaining, or defending?**

## @analogy
Picture a small-town weekend market. The organizer must decide whom to charge: stallholders or shoppers.

Shoppers barely care about one more stall. Stallholders care intensely about one more shopper — each is a possible sale. So a clever organizer charges stall fees, lets shoppers in free, and even hands out parking vouchers and lemonade: **the shoppers are the product being sold to the stallholders**. Charge shoppers a 5-dollar ticket instead and half stay home, stallholders' sales halve, and the fees they will pay fall with them — the organizer loses on both ends. That is “price structure affects total volume.”

The first year is hardest: without stalls, shoppers do not come; without shoppers, stalls do not come. The organizer's fix is to let twenty stallholders trade free for three months (“divide”); once the market is lively, later arrivals pay (“conquer”).

The next town opens a market too. If the two are close, shoppers and stallholders go to both and neither can kill the other. If they are far apart (multi-homing is expensive), the bigger one grows until the smaller one shuts. If one sells vegetables and the other cloth (differentiation), both survive even at a distance.

Finally the merchants' association sues: “Your stall fees are too high.” The organizer answers: “But I give shoppers free lemonade — net across both sides, I am not overcharging.” The association replies: “The lemonade never reached the stallholders.” That is the argument heard in the U.S. Supreme Court in 2018, with a credit card in place of a market.

## @misconceptions
- **“Selling consoles at a loss and giving search away is a burn-cash-then-raise-prices land grab.”** — Not necessarily. In a two-sided market a negative price on one side can be the **steady-state** profit maximum: when the value the subsidized side confers on the paying side (\(\beta\)) is large enough, each extra subsidized user is net profitable. Google search has been free for more than two decades not because it has yet to raise prices. To tell a temporary growth subsidy from a structural one, estimate \(\beta\): how much will the other side pay for this side's presence?
- **“A market with network effects is bound to be winner-take-all.”** — Tipping needs three conditions at once: strong network effects, high multi-homing costs and low demand for differentiation. Ride-hailing, food delivery, payments and social media are full of markets where two or three platforms coexist for years, because users and suppliers multi-home or tastes differ. Evans and Schmalensee's 2016 case collection finds durable winner-take-all to be the minority. Treating network effects as a guarantee of dominance is why so many platform startups of the mid-2010s overestimated themselves.
- **“The optimal take rate is \(1/(1 + \text{elasticity})\).”** — That is the one-sided monopolist's formula. A two-sided market adds a constraint: above some rate, sellers route around the platform and close deals off it (disintermediation). The real ceiling is set by how easy it is to bypass you, not by elasticity — and the way to raise it is to make on-platform deals safer (escrow, insurance, ratings), not to change the price.
- **“Amex shows that two-sided theory helps big platforms, so the theory is biased toward them.”** — The theory is neutral. Rochet–Tirole proved that price structure affects volume; it did not say gains and losses must be netted across sides. Both the majority and the dissent can be built from the same model — it can explain why merchants should pay more and it can compute how much a platform extracts from its multi-homing side. Litigants weaponize the theory; the theory does not take sides.
- **“The subsidized side is the weak party and the paying side is the strong one.”** — Usually the reverse. The subsidized side is typically the **single-homing bottleneck**: precisely because it is on only one platform, platforms must court it; the paying side is usually the multi-homing side, which must go through every platform to reach that bottleneck user and is therefore taxed. Players are subsidized and developers taxed; readers are subsidized and advertisers pay. The subsidy reflects bargaining position, not sympathy.

## @quiz
1. By Rochet and Tirole's 2006 definition, which of the following shows that a market is two-sided?
   - [ ] The platform charges both groups money
   - [x] Shifting one dollar of price from one side to the other changes total volume
   - [ ] The platform's marginal cost is zero
   - [ ] The platform has strong economies of scale
   > The test is that **price structure affects volume**: hold the total price fixed, change the split, and the number of transactions changes. An ordinary intermediary cares only about the sum (who pays does not change quantity, as with tax incidence). Charging both sides, zero marginal cost and scale economies are not the criterion — a newspaper charges both sides too, but what makes it two-sided is the externality between readers and advertisers.

2. In this lesson's model (\(n_A = 100 - p_A + \alpha n_B\), \(n_B = 100 - p_B + \beta n_A\), \(c = 10\)), with \(\alpha = 0.2\) and \(\beta = 1.2\) the optimal prices are \(p_A = -20\) and \(p_B = 130\). Why is the platform willing to pay side A?
   - [ ] Because the cost of serving side A is negative
   - [ ] Because side A users will pay in the future
   - [x] Because each A user brings 1.2 B users, each worth a margin of 120, so an A user is “worth” 144
   - [ ] Because symmetric pricing is illegal
   > \(p_A^{*} = c - \beta(p_B^{*} - c) + (1 - \alpha\beta)n_A^{*} = 10 - 1.2 \times 120 + 0.76 \times 150 = 10 - 144 + 114 = -20\). The middle term is unique to two-sided markets: **the margin an A user generates on side B is deducted from A's price**. It is a steady-state solution that does not rely on future price increases.

3. Riders and drivers both run two ride-hailing apps, while gamers usually buy a single console. By the Eisenmann–Parker–Van Alstyne (2006) conditions, which market is more likely to tip to winner-take-all?
   - [x] Consoles, because players single-home
   - [ ] Ride-hailing, because its network effects are stronger
   - [ ] Both equally, because both have network effects
   - [ ] Neither, because both are differentiated
   > Among the three tipping conditions, **multi-homing cost** is the decisive variable. In ride-hailing both sides multi-home, so the network effect becomes shared rather than exclusive and the market coexists; console players single-home, so the network effect is exclusive and the market concentrates. Single-homing players are also Armstrong's **competitive bottleneck** — platforms subsidize them and tax the multi-homing developers.

4. A marketplace estimates seller elasticity at 2; the textbook formula says the optimal take rate is \(1/(1 + 2) \approx 33\%\). But data show that above 20%, sellers meet buyers on the platform and then close deals privately. What should the platform do?
   - [ ] Set the take rate at 33%; the elasticity formula is optimal
   - [x] Keep the take rate under 20% and invest in escrow, insurance and ratings to raise the cost of bypassing the platform
   - [ ] Charge buyers 33% as well
   - [ ] Ban sellers and buyers from exchanging contact details
   > **The take-rate ceiling is set by disintermediation, not elasticity**: past 20% sellers move deals off-platform and revenue falls. The right lever is to raise the cost of bypassing — make on-platform deals safer for both sides ([[platforms-as-designers|Stage 7.5]], [[reputation-systems|Stage 17.1]]). Charging buyers would crush the subsidy side; a ban on exchanging contacts is unenforceable in most settings and damages the experience.

5. In Ohio v. American Express (2018), what was the core claim of the Supreme Court's majority opinion?
   - [ ] Card networks are exempt from antitrust law
   - [ ] A rise in merchant fees is by itself sufficient proof of harm
   - [x] Credit cards are two-sided transaction platforms, so harm must be assessed across merchants and cardholders together
   - [ ] Anti-steering provisions are unlawful price fixing
   > The majority defined credit cards as **two-sided transaction platforms** and required plaintiffs to show net harm across both sides; the dissent argued the two sides' effects cannot simply be netted. This lesson does not rule on who is right, but asks you to restate each side's strongest argument — the theory itself says only that the sides are linked, not that harm must be summed.

## @further
- [Rochet & Tirole (2003), “Platform Competition in Two-Sided Markets,” Journal of the European Economic Association — the founding paper](https://doi.org/10.1162/154247603322493212)
- [Armstrong (2006), “Competition in Two-Sided Markets,” RAND Journal of Economics — the pricing formula, multi-homing and competitive bottlenecks](https://doi.org/10.1111/j.1756-2171.2006.tb00036.x)
- [Eisenmann, Parker & Van Alstyne (2006), “Strategies for Two-Sided Markets,” Harvard Business Review — the three tipping conditions and a practical guide to choosing the subsidy side](https://hbr.org/2006/10/strategies-for-two-sided-markets)
- [Nobel Prize in Economic Sciences 2014: Jean Tirole — market power and regulation, including the two-sided-markets work](https://www.nobelprize.org/prizes/economic-sciences/2014/summary/)
- [Ohio v. American Express Co. (2018) — Oyez case page (opinion, oral argument, majority and dissent)](https://www.oyez.org/cases/2017/16-1454)
