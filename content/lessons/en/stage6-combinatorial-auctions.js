export default {
  id: "combinatorial-auctions",
  stage: 6,
  order: 4,
  title: "Multi-Unit & Combinatorial Auctions: From FCC Spectrum to Milgrom–Wilson",
  difficulty: "core",
  prereqs: ["four-auctions", "vcg"],

  oneLiner:
    "To sell one thing, the four auctions of Stage 6.1 are all you need. Sell **many things at once** — dozens of spectrum licenses, a fleet of trucking lanes, a room full of GPUs — and everything changes: a New York license and a New Jersey license together are worth far more than the two apart, yet if you sell them separately, the bidder who wants the pair either bids timidly or wins half at a loss. That is the **exposure problem**. In 1994 Milgrom, Wilson and McAfee designed the simultaneous multi-round auction for the FCC, putting economics on a stage worth tens of billions of dollars — and surfacing a chain of new problems: coded collusion, the threshold problem, NP-hard winner determination, VCG's revenue collapse. This lesson explains how each was patched, and which of the patches you can use today in procurement, compute allocation and asset sales.",

  intuition: `
Start with the simplest picture. You are selling two chairs, A and B, made as a pair. Zhang wants the pair (a single chair is worth 20 to him, the pair 100). Li will take either chair, at 40 each. You plan to **sell them one at a time**, each in the second-price auction of Stage 6.1.

Zhang is stuck. If he bids honestly on each chair at its stand-alone value (20), he loses both to Li's 40 — even though the pair is worth most in his hands (100 > 40 + 40 = 80). If he bids 50 on each to secure the pair, then should anyone snatch the other chair (say a third buyer who wants only B and bids 55), he wins one chair at 40 that is worth 20 to him alone — a **loss of 20**. Don't bid, and he misses out; bid, and he can be stranded with half. This is the **exposure problem**: when items are **complements**, selling them separately exposes the bidder who wants the set to the risk of winning only part of it.

The mirror-image trouble exists too. Suppose you let Zhang bid directly on “the pair.” Now two buyers who each want one chair must **jointly** outbid him. Li will pay 50 for A, Wang 50 for B — 100 in total, enough to beat Zhang's 90. But who puts up the extra money? Each hopes the other will. That is the free riding of Stage 12.1, and in auctions it is called the **threshold problem**.

So a multi-object auction is not “a single-object auction copied N times.” The relations between items — **complements** (worth more together) and **substitutes** (one is enough) — mean each bidder must think not “what is this item worth?” but “**which bundle** is worth what, and how will others break my bundle apart?” The number of bundles also explodes: 10 items have 1,023 non-empty bundles; 50 items, more than 10 to the 15th power.

In 1993 the U.S. Congress authorized the FCC to auction mobile spectrum. Until then licenses went by hearings and lotteries — lotteries that handed licenses to dentists and homemakers who flipped them to carriers while the Treasury collected nothing. Paul Milgrom and Robert Wilson at Stanford (advising Pacific Bell) and Preston McAfee at Texas (advising AirTouch) arrived at proposals that converged on the **simultaneous multi-round auction** (SMRA): all licenses open at once, prices rise round by round, anyone can move between licenses, and nothing closes until no one bids anew. The first auction, in December 1994, worked. Dozens of countries copied it, and the FCC kept patching: activity rules against “snakes in the grass,” click-box bidding against signals hidden in trailing digits, anonymous bidding against retaliation — and eventually **package bids**, the combinatorial auction. In 2020 Milgrom and Wilson received the Nobel Prize for this work. Stage 15.2 tells the story as a full case; this lesson covers the **theory**: why many items are hard, and what each design solves and costs.

None of this is remote. Tender a set of trucking lanes (a round trip is far cheaper than two one-way legs), allocate GPU clusters inside your company (Stage 19.3), sell a portfolio of domains (bundle or piecemeal?), or price ad slots that reinforce one another (Stage 6.5), and you are designing a multi-object auction. By the end you should be able to answer two questions: **when to allow package bids**, and **how to price packages without falling into VCG's revenue collapse**.

**In this lesson we break it into six pieces:**

- **① Why many items are harder than one: complements, substitutes, exposure and thresholds**
- **② Identical units: uniform price, pay-as-bid and demand reduction**
- **③ FCC 1994: the design of the simultaneous multi-round auction and the holes it fell into**
- **④ Combinatorial auctions: package bids, NP-hard winner determination and core-selecting prices**
- **⑤ Multi-object auctions for founders: procurement, compute, asset sales and internal allocation**
- **⑥ Honest limits: complexity, computation and “good enough” hybrids**
`,

  mechanics: `
### ① Why many items are harder than one: complements, substitutes, exposure and thresholds

In the world of Stage 6.1 each bidder has one number, a value v. With many items each bidder holds **a table of values**: one for every possible bundle. With two items A and B that is three numbers, v(A), v(B) and v(AB), and their relationship defines the relationship between the items:

- **Complements**: v(AB) > v(A) + v(B). A New York license plus a New Jersey license makes a contiguous network; a matched pair of chairs; two trucking lanes that form a round trip.
- **Substitutes**: v(AB) < v(A) + v(B). Two adjacent frequency blocks when one is enough; two domains that do the same job.
- **Additive**: v(AB) = v(A) + v(B). Unrelated.

Complements create the **exposure problem**. Work through the numbers from the intuition: Zhang has v(A) = 20, v(B) = 20, v(AB) = 100; Li values each item at 40 (additive). The items are sold in two separate second-price auctions.

- Zhang bids **cautiously** (20 on each, his stand-alone values): he loses both to Li. Total welfare is 80, against an optimum of 100 (the pair to Zhang).
- Zhang bids **aggressively** (splitting the 100 into 50 per item): if Li is the only rival, Zhang pays 40 + 40 = 80 for a pair worth 100 and nets 20 — fine. But add one more bidder who wants only B and bids 55, and Zhang wins only A: he pays 40 for a stand-alone value of 20, a **net loss of 20**. Welfare is 20 + 55 = 75, worse even than A to Li and B to the newcomer (40 + 55 = 95).

The crux: when Zhang bids, he **does not know** whether the other item will be taken. His bid “for the pair” can be cashed in on one piece. He has not miscalculated; the **rules** give him no way to say “both or nothing.” The more rational the set-seeker, the more cautious he becomes, and the more complementary value is wasted.

Allowing package bids kills the exposure problem but summons the **threshold problem**. Let a big bidder bid 90 for the package AB only; two small bidders each want one item, at 50 each. Splitting the items between the small bidders yields 100 > 90 — efficient. But to win, the small bidders' bids must sum to more than 90, at least 45 each on average. Each thinks: “40 from me should do it; let the other bid 50.” If both think so, the total is 80 < 90, the big bidder takes the package, and 10 of welfare is lost. The small bidders cannot communicate (and should not collude); every extra dollar each puts toward their joint victory is a **public good** (Stage 12.1) — everyone free-rides, and the threshold is never crossed.

<figure><svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Payment space for the threshold example: VCG falls outside the core, core-selecting lifts it back</text><defs><marker id="arrowCAen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><line x1="120" y1="270" x2="580" y2="270" stroke="var(--line)" stroke-width="1.5"/><line x1="120" y1="270" x2="120" y2="40" stroke="var(--line)" stroke-width="1.5"/><text x="580" y="290" text-anchor="end" font-size="11" fill="var(--muted)">Small bidder 2's payment p₂ →</text><text x="92" y="48" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 92 48)">Small bidder 3's payment p₃ →</text><polygon points="296,86 472,178 472,86" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.5"/><text x="440" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="var(--green)">The core</text><text x="440" y="126" text-anchor="middle" font-size="10" fill="var(--green)">p₂ + p₃ ≥ 90, each ≤ 50</text><line x1="296" y1="86" x2="472" y2="178" stroke="var(--blue)" stroke-width="2"/><text x="330" y="70" text-anchor="start" font-size="10.5" fill="var(--blue)">p₂ + p₃ = 90 (the big bidder's package bid)</text><line x1="296" y1="40" x2="296" y2="270" stroke="var(--line)" stroke-width="1" stroke-dasharray="4 3"/><line x1="120" y1="178" x2="580" y2="178" stroke="var(--line)" stroke-width="1" stroke-dasharray="4 3"/><line x1="472" y1="40" x2="472" y2="270" stroke="var(--line)" stroke-width="1" stroke-dasharray="4 3"/><line x1="120" y1="86" x2="580" y2="86" stroke="var(--line)" stroke-width="1" stroke-dasharray="4 3"/><text x="296" y="286" text-anchor="middle" font-size="10.5" fill="var(--muted)">40 = VCG</text><text x="472" y="286" text-anchor="middle" font-size="10.5" fill="var(--muted)">50 = value cap</text><text x="112" y="182" text-anchor="end" font-size="10.5" fill="var(--muted)">40</text><text x="112" y="90" text-anchor="end" font-size="10.5" fill="var(--muted)">50</text><path d="M296 178 L376 136" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowCAen)"/><circle cx="296" cy="178" r="8" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2.5"/><text x="284" y="206" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--red)">VCG (40, 40)</text><text x="284" y="220" text-anchor="middle" font-size="10.5" fill="var(--red)">revenue 80 < 90: the loser offered more</text><circle cx="384" cy="132" r="8" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2.5"/><text x="404" y="150" text-anchor="start" font-size="11.5" font-weight="700" fill="var(--orange-ink)">Core-selecting (45, 45)</text><text x="404" y="164" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">the core point nearest to VCG</text></svg><figcaption>Payment space for the threshold example (big bidder offers 90 for the package; two small bidders value one item each at 50). The green triangle is the core: the small bidders' payments must sum to at least 90 (otherwise the seller and the big bidder could deal privately) and neither can exceed its value of 50. VCG charges each 40, total 80 — outside the core. The Day–Milgrom core-selecting rule moves it along the shortest path to (45, 45).</figcaption></figure>

### ② Identical units: uniform price, pay-as-bid and demand reduction

Start with the simplest multi-object case: **many identical units** — Treasury bills, electricity, emission permits, shares in an IPO (Stage 6.6). Bidders submit a **demand curve** (“at price p I want q units”) and units go to the highest bids. Two ways to charge:

- **Pay-as-bid** (discriminatory): each unit is paid at the price bid for it. The U.S. Treasury used it until 1998.
- **Uniform price**: every winner pays the same market-clearing price, usually the highest rejected bid. The Treasury switched to it in 1998.

Intuitively the uniform-price auction looks like a multi-unit Vickrey auction, so truthful bidding should be optimal. **It is not.** Ausubel and Cramton's 1998 paper “Demand Reduction and Inefficiency in Multi-Unit Auctions” shows that in a uniform-price auction your bids for **later units** affect the price you pay for **earlier units**, so large bidders have a systematic incentive to **reduce demand**. A two-unit example:

Two units for sale. A big bidder values each unit at 10 (20 for both); a small bidder wants one unit, worth 6. The price is the highest rejected bid.

- The big bidder tells the truth (bids 10 and 10); the small bidder bids 6. The big bidder wins both, the highest rejected bid is 6, she pays 6 × 2 = 12, surplus 20 − 12 = **8**.
- The big bidder reduces demand (bids 10 for the first unit, 0 for the second). Each bidder wins one unit; the highest rejected bid is the big bidder's own 0, so **the price is 0**. She gets a unit for nothing: surplus **10 > 8**.

Reducing demand pays. The cost: a unit worth 10 to the big bidder goes to someone who values it at 6 (efficiency loss 4), and revenue collapses from 12 to 0. The fewer and bigger the bidders, the worse it gets — and Treasury markets, with a handful of primary dealers, are exactly that structure.

The true multi-unit Vickrey rule is: **for the k-th unit you win, pay what that unit would have fetched from others had you not been there** — the bids you displaced. In the example the big bidder wins both units and pays the displaced 6 and the next rejected bid of 0, a total of 6, for a surplus of 14; no demand reduction can beat that, so truth-telling is dominant (this is the VCG of Stage 5.3 applied to identical goods). Ausubel's 2004 **ascending clock auction** implements it with a rising price clock: at each price bidders state how many units they still want, and the moment the others' total demand falls below the remaining supply, you **clinch** a unit at the current price. It unpacks Vickrey pricing into a public clock, preserving truthful incentives.

Then why doesn't the Treasury use Vickrey? Because its payment rule reads as “the same bonds sold to different people at different prices,” and because with common values (Stage 6.2) Vickrey's truth-telling is no longer clean. **Uniform price wins on simplicity and transparency; pay-as-bid on resistance to shading; Vickrey on efficiency** — no free winner among the three.

### ③ FCC 1994: the design of the simultaneous multi-round auction and the holes it fell into

Back to heterogeneous items: hundreds of licenses covering different regions and bands, their values entangled. In 1993 the FCC faced three candidate designs:

- **Sequential auctions**: sell one license at a time. The trouble is that bidders deciding on early licenses know nothing about the prices of later ones — someone assembling a national network cannot judge what to pay for New York.
- **A one-shot sealed-bid combinatorial auction**: each bidder submits a table of bids over all bundles and the auctioneer computes the best allocation. The trouble: the tables can be astronomically large, winner determination is hard, and there is no price discovery — with strong common-value components, bidders need to see rivals' bids to correct their own estimates (the winner's curse of Stage 6.2).
- **The simultaneous multi-round auction** (SMRA, Milgrom–Wilson–McAfee): **all licenses open at once and the auction proceeds in rounds**. Each round anyone may bid on any license (above the standing high bid plus an increment); high bids are published; **as long as any license receives a new bid, all licenses continue to the next round**; when a round passes with no new bids anywhere, everything closes together.

The elegance lies in **simultaneous** and **multi-round**. Simultaneous means a bidder can switch from New York to Chicago as New York gets expensive, assembling a bundle while watching prices — public, gradual price discovery that greatly eases (but does not eliminate) exposure. Closing everything together means no license is settled early.

But “you can always come back” has a hole: the **snake in the grass**, who bids nothing early, lets others discover the prices, and pounces at the last moment. Milgrom and Wilson's fix was the **activity rule**: an upfront deposit buys “eligibility,” and each round the bidder must be active (holding or placing a high bid) on a fraction of it — 60% early, 80% later, 100% at the end — or lose it permanently. Wait until the end and your eligibility is gone. Nearly every multi-round auction since has used it: mechanism design bolting shut the “last moment” of backward induction.

The design was sound, yet practice fell into holes. Cramton and Schwartz's 2000 paper “Collusive Bidding: Lessons from the FCC Spectrum Auctions” documents **code bidding** in the 1996–97 DEF-block auction: the **last three digits** of bid amounts carried messages. A firm outbid in market 378 would bid an amount ending in 378 on a market the rival cared about — “leave 378 and I'll leave here.” There was also **jump bidding** (raising far above the minimum increment to announce “this one is mine”) and retaliatory bidding. This is the collusion of Stage 3.4, spoken in numbers rather than words. The FCC's patches: **click-box bidding** (bids chosen from a menu of system-set increments, so no custom trailing digits), **anonymous bidding** in some later auctions (prices published, bidder identities withheld), and tighter activity rules.

A more painful hole lay not in the bidding rules but in the **payment rules**. The 1996 C-block auction gave small businesses installment terms — 10% down, the rest over years. NextWave and others bid far above market (roughly $10 billion in total), then went bankrupt; the FCC reclaimed the licenses and litigation ran until a 2003 Supreme Court decision. The lesson, which Stage 6.6 repeats: **an auction that permits default is selling a call option**, and bids will be absurdly high.

### ④ Combinatorial auctions: package bids, NP-hard winner determination and core-selecting prices

SMRA eased the exposure problem without curing it. The cure is **package bidding**: bid one price for “New York + New Jersey,” and win the package whole or not at all. That is a **combinatorial (package) auction**, and it raises two new problems.

**The first is computation.** The auctioneer must pick, from all bids, a set of non-overlapping packages with the highest total — the **set-packing problem**, which Rothkopf, Pekeč and Harstad showed in 1998 to be NP-hard: worst-case effort grows exponentially with the number of items. In practice: small instances (dozens of items, thousands of bids) are solved in seconds by integer-programming solvers; large ones need restricted bid structures (only contiguous packages, say) or approximate solutions; and bidders must restrict themselves — nobody can price 2 to the 50th power bundles, so rules usually cap each bidder at a few dozen packages.

**The second is pricing.** The natural rule is the VCG of Stage 5.3: each winner pays the harm it imposes on others, and truth-telling is dominant. But in package auctions VCG has a fatal **revenue collapse**. Let a big bidder bid 100 for AB and two small bidders bid 100 each for A and B. The efficient allocation splits the items between the small bidders (200 > 100). Small bidder 2's VCG payment = the others' best welfare without her (100, the package to the big bidder) − what the others get with her (100, bidder 3 gets B) = **0**. The same for bidder 3. **Seller revenue is zero**, while the big bidder stood ready to pay 100. Worse, the rule invites collusion and shill bidders: if the two small bidders were really one firm bidding under two identities, they could push VCG payments to zero — the Sybil attack of Stage 18.4, here called “false-name bidding.”

In game-theoretic language, the VCG outcome is **not in the core**. An outcome is in the core if and only if **no group of participants (including the seller) could privately strike a deal that makes all of them better off**. Here the seller and the big bidder could trade at 100 and both gain, so the VCG outcome is blocked. Losers complain, with justice: “I offered more than the winners paid!” — politically fatal.

Day and Milgrom's 2008 **core-selecting auction** is the answer: among all payment vectors in the core, choose the one **nearest to VCG** (“VCG-nearest”). In the threshold example of the figure, VCG charges the two small bidders 40 each, 80 < 90; the core requires at least 90; the core point nearest to (40, 40) is (45, 45). The price is that truth-telling is no longer strictly dominant — winners have a mild incentive to shade — but Day and Milgrom prove that the core-selecting rule reduces this incentive to the **minimum achievable by any core rule**. A textbook mechanism-design trade: give up a little incentive compatibility for robust revenue and resistance to collusion.

Put the pieces together and you have the **combinatorial clock auction** (CCA) proposed by Ausubel, Cramton and Milgrom in 2006:

- **Clock phase**: one price clock per category of item rises round by round; each round bidders report the package they want at current prices, until demand no longer exceeds supply. This is price discovery.
- **Supplementary round**: after the clocks stop, each bidder submits one batch of sealed bids on any number of packages, constrained for consistency with its clock-phase behavior (you cannot suddenly bid high on a package you abandoned during the clock).
- **Winner determination and core pricing**: all bids go into the solver, which finds the highest-value allocation and then applies core-selecting payments.

The UK's Ofcom used a CCA for its 2013 4G auction (roughly £2.3 billion); Canada, Switzerland and Australia have used it too. Virtues: no exposure (package bids), price discovery (clocks), protected revenue (core pricing). Vices: see part ⑥.

Finally, the craft's masterpiece: the FCC's 2016–17 **Broadcast Incentive Auction**. The task was to clear the 600 MHz band, occupied by television stations, for mobile networks — but the stations held private rights, so the spectrum had to be **bought back** before it could be **sold**. Milgrom and Segal designed a two-sided structure: a **reverse auction** (a descending clock; each station decides at what price it will go off air or move channels) and a **forward auction** (an ascending clock in which carriers bid for the cleared spectrum), linked by a clearing target in MHz; if the forward auction fails to cover the reverse-auction cost, the target is lowered and both run again. The hard part sat inside each step of the reverse auction: if one station refuses to exit, can the rest be **repacked** into a narrower band without mutual interference? That is a graph-coloring problem over two thousand-plus stations and tens of thousands of constraints. Leyton-Brown, Milgrom and Segal's 2017 PNAS paper describes the custom SAT solver that brought each feasibility check under a minute. The auction cleared 84 MHz, the forward auction raised roughly $19.8 billion, and roughly $10 billion of it went to exiting broadcasters. This is the full case of Stage 15.2 and the subject of Milgrom and Segal's 2020 “Clock Auctions and Radio Spectrum Reallocation.”

### ⑤ Multi-object auctions for founders: procurement, compute, asset sales and internal allocation

Every piece of the theory above has a much smaller business version.

**Combinatorial bids in logistics procurement.** A retailer outsources 200 shipping lanes to carriers. Carriers' costs are naturally complementary: a truck that runs Chicago → Atlanta and picks up a return load Atlanta → Chicago serves the two lanes at 30% or more below the cost of running them separately (empty miles are trucking's biggest waste). Tendered lane by lane, carriers can only quote their worst case. Sears Logistics pioneered combinatorial bidding in the early 1990s (Ledyard and co-authors, 2002), letting carriers bid on lane packages and reportedly saving roughly 13% on freight; Home Depot followed (Elmaghraby–Keskinocak 2003), and Chris Caplice at MIT systematized “combinatorial procurement.” The operational version: when a supplier says “give me these orders together and I can go cheaper,” let suppliers bid on packages and use a solver (Excel's Solver handles a few dozen lanes) to pick the cheapest combination.

**Compute allocation.** Stage 19.3 covers spot markets and reserved instances in the cloud. Training a large model needs not “512 GPUs” but “**512 GPUs in one building on a high-speed interconnect**” — extreme complementarity: 256 in Virginia plus 256 in Oregon are nearly worthless. A per-GPU spot market is selling the chairs separately: teams dare not bid (exposure) or win half (waste). The sensible design lets bidders bid on **whole racks or whole clusters** — a small combinatorial auction — and core-selecting prices stop a large customer from splitting itself into several accounts to drive prices down.

**Asset sales: bundle or piecemeal?** You are selling a set of domains, a batch of inventory, a business unit's patents. The rule comes straight from this lesson: **allow package bids when complementarities are large and the relevant packages few**; otherwise sell piecemeal, because bundling introduces the threshold problem, drives away the small buyers who want one item, and costs you competition. A numeric case: three patents worth 3 million together to one large firm, while three small firms each want one patent at 1.2 million. Piecemeal is efficient (3.6 > 3) and the three small firms compete; bundled, the large firm takes the lot at just above what the small firms could muster jointly — but they will not muster it (threshold problem), and it might pay only 2 million.

**Ad slots.** The keyword auctions of Stage 6.5 price each slot independently, but “top banner + sidebar” is complementary for brand advertisers; bids on same-screen combinations push GSP toward a combinatorial auction (Stage 17.3 meets the structure again).

**Internal allocation: engineers to projects.** You have 8 engineers and 4 projects, and project leads want complementary bundles (a front-end, a back-end and someone who knows data — all or nothing). No money changes hands, but the structure is identical: letting each engineer choose independently produces exposure (no team is ever complete), so someone must referee the “package allocation.” Matching with complementary preferences is far harder than the stable matching of Stage 7.1 — one of the open problems of Stage ∞.1.

One practical rule: **allow package bids only when complementarities are large and the number of relevant packages is small.** With small complementarities, the gain from bundling cannot pay for the threshold problem and the complexity; with too many relevant packages, bidders cannot price them and you cannot solve them.

### ⑥ Honest limits: complexity, computation and “good enough” hybrids

First, the critics' strongest case. Levin and Skrzypacz's 2016 paper in the American Economic Review analyzes the CCA and argues that **the supplementary-round bidding problem is unreasonably hard for bidders**: under core-selecting prices your payment depends on the combination of all losing bids, so your optimal bid depends on rivals' bids across dozens of packages that you never observe. They show the CCA has multiple equilibria, some with bids far from true values, and unstable revenue and efficiency. In practice, carriers entering a CCA hire teams of economists and optimizers to prepare bids — itself a **barrier to entry** that undermines the competition the auction was meant to create. Stage 13.2's behavioral mechanism design has real evidence here: once rules are too complex to compute, the theoretical equilibrium stops predicting behavior.

The second limit is computation. NP-hardness is not just an academic label: worst-case solve times for winner determination are uncontrolled, so an auctioneer must either restrict bid formats or accept that “the allocation we found may not be optimal.” The incentive auction needed a custom SAT solver and heavy engineering — not every auctioneer can hire Leyton-Brown. The Hayekian critique of Stage 13.3 has a technical version here: **the more a rule tries to process all information centrally, the more it is bound by the computing power available to process it.**

The third limit is the **permanent tension** between goals: efficiency, revenue, simplicity, speed. VCG is best on efficiency and worst on revenue; core-selecting stabilizes revenue but loses strict incentives; SMRA is simple and transparent but exposed; the CCA kills exposure but is frighteningly complex; sequential sales are fastest and simplest but offer no price discovery. **No design wins on all four dimensions**, which is the spirit of the Wilson doctrine (Stage 13.2): mechanisms should depend as little as possible on assumptions about participants' beliefs and computational abilities. Real auctions are almost all **hybrids** — “a clock phase plus limited package bids,” or “SMRA plus a few pre-set packages.” Not optimal; good enough.

Finally, a fair word for sequential sales. Milgrom himself concedes that when complementarities are weak, bidders few and time short, **selling one item at a time** is often fine — everyone understands the rules, there is no exposure and no threshold, and no solver is needed. Sotheby's sells a house of furniture that way. The lesson is not “more complex is better,” but **see how complementary your items really are, then decide how much complexity to buy**. Stage 16.3's mechanism-design checklist turns that judgment into a table.
`,

  demo: "package-auction-builder",

  analogy: `
Picture an auction for parking spaces in an apartment complex. Management is selling two adjacent spaces, A and B. Zhang owns a camper van that needs two adjacent spaces — the pair is worth 100,000 to him, a single space almost nothing (20,000, as a place to store junk). Li and Wang each own an ordinary car, each want one space, and each will pay 40,000.

If management **sells the spaces one at a time**, Zhang is trapped. Bid 20,000 on each at stand-alone value and he loses both to the 40,000 bids; bid 50,000 on each to secure the pair and he risks winning only one — paying 40,000 for a storage spot worth 20,000. That is the exposure problem. Zhang most likely gives up, the spaces go to Li and Wang at 40,000 each, and the camper van never finds a home — though the pair would have created 100,000 of value in Zhang's hands.

Suppose management instead **allows package bids**, and Zhang bids 100,000 for “A + B.” Now Li and Wang must jointly beat him — 80,000 together is not enough, and even if each would go to 50,000, they would first have to agree “you raise too,” and they have never met. That is the threshold problem.

A clever manager does two things. First, let prices **rise publicly, round by round** (the SMRA clock), so all three see each other's limits. Second, set final prices by **what the losers were willing to pay** (core pricing), or Li will complain: “I offered more than he paid; why did he get it?” This parking-lot auction is a scale model of what the FCC spent twenty-plus years learning: **see how the items relate to each other, then decide whether to sell them apart, together, or let the prices slowly speak for themselves.**
`,

  misconceptions: [
    "**“A multi-object auction is just a single-object auction run N times.”** — Only when items are neither complements nor substitutes (values are additive). With complements, selling separately creates the exposure problem (the bidder who wants the set bids timidly or wins half at a loss); allowing packages creates the threshold problem (small bidders cannot coordinate). All the difficulty of multi-object auctions comes from the **relations** between items.",
    "**“The uniform-price auction is the multi-unit Vickrey auction, so truthful bidding is optimal.”** — No. Under uniform pricing your bids for later units raise the price of your earlier units, so large bidders reduce demand (Ausubel–Cramton 1998). In this lesson's two-unit example the big bidder cuts her second-unit bid from 10 to 0, raises her surplus from 8 to 10, and the price collapses to 0. The true multi-unit Vickrey rule is “pay the bids you displaced for each unit,” implemented by Ausubel's 2004 ascending clock.",
    "**“VCG is the best combinatorial auction because truth-telling is dominant.”** — VCG suffers a severe revenue collapse in package auctions: a big bidder offering 100 for the pair against two small bidders offering 100 each leaves both small bidders with a VCG payment of 0. The outcome is outside the core, losers can say “I offered more than the winners paid,” and one bidder splitting into several identities can push prices to zero. That is why real auctions use Day–Milgrom's 2008 core-selecting prices — a little incentive compatibility traded for robust revenue.",
    "**“The FCC auctions succeeded because the economists' design was perfect from day one.”** — The first auction worked, but the 1996–97 DEF-block auction saw collusion signaled through the trailing digits of bids (Cramton–Schwartz 2000), and the C-block's installment plan let NextWave and others win roughly $10 billion in licenses and then go bankrupt. Click-box bidding, anonymous bidding and the end of installment payments were all patches applied **afterwards**. Mechanism design is iterative engineering, not a one-shot theorem.",
    "**“The more complex the combinatorial auction, the more advanced; allow bids on every package.”** — Winner determination is NP-hard and bidders cannot price exponentially many packages; the CCA's supplementary round is so hard that Levin–Skrzypacz (2016) show its equilibria are unstable, and in practice it became a barrier to entry for small bidders. The practical rule: allow package bids only when complementarities are large and relevant packages few; otherwise simple sequential or simultaneous sales are often good enough (the Wilson doctrine).",
  ],

  quiz: [
    {
      q: "Zhang values A and B at 20 each and the pair at 100; Li values each item at 40; a third bidder wants only B, at 55. The items are sold in separate second-price auctions and Zhang splits his 100 into a bid of 50 on each. What happens?",
      options: [
        "Zhang wins both, pays 80, gains 20",
        "Zhang wins only A, pays 40, loses 20",
        "Zhang wins neither and breaks even",
        "Zhang wins B, pays 55, loses 35",
      ],
      answer: 1,
      explain: "On A, Zhang's 50 is highest and he pays the second-highest bid of 40; on B, 55 > 50 and he loses. He has paid 40 for an item worth 20 to him alone — a **loss of 20**. That is the exposure problem: a bid made for the pair, cashed in on one piece.",
    },
    {
      q: "Two identical units are sold in a uniform-price auction (price = highest rejected bid). A big bidder values each unit at 10; a small bidder wants one unit, worth 6. Why does the big bidder “reduce demand”?",
      options: [
        "She fears the winner's curse and doubts her own estimate",
        "One unit is all she actually needs",
        "Bidding 0 for the second unit drops the price from 6 to 0 and raises her surplus from 8 to 10",
        "The rules forbid one bidder from taking every unit",
      ],
      answer: 2,
      explain: "Truthful bids (10, 10) win both units at 6 × 2 = 12, surplus 8; reducing demand (10, 0) wins one unit at the highest rejected bid, now 0, for a surplus of 10. **Bids for later units set the price of earlier ones** — the systematic inefficiency of uniform-price auctions identified by Ausubel–Cramton (1998).",
    },
    {
      q: "What problem does the “activity rule” in the FCC's simultaneous multi-round auction solve?",
      options: [
        "Bidders signaling collusion through the trailing digits of their bids",
        "Bidders sitting out early, letting others discover prices, and pouncing at the last moment (the snake in the grass)",
        "Small businesses defaulting on licenses after winning them",
        "Guaranteeing that every license attracts at least two bidders",
      ],
      answer: 1,
      explain: "The activity rule requires bidders to stay active on a set fraction of their eligibility each round or lose it permanently, making “lurk, then pounce” unprofitable. Coded bids were addressed by **click-box bidding**; defaults by ending installment payments.",
    },
    {
      q: "A big bidder offers 100 for the package AB; two small bidders offer 100 each for A and B. What is the seller's revenue under VCG, and what does a core-selecting rule do?",
      options: [
        "Revenue 200; core-selecting cuts it to 100",
        "Revenue 100; core-selecting leaves it unchanged",
        "Revenue 0; core-selecting raises the small bidders' total to at least 100, and the nearest point charges 50 each",
        "Revenue 0; core-selecting awards the package to the big bidder instead",
      ],
      answer: 2,
      explain: "Small bidder 2's VCG payment = others' best welfare without her (100) − what others get with her (100) = 0; the same for bidder 3, so **revenue is 0**. That is outside the core (the seller and the big bidder could trade privately at 100). Day–Milgrom's core-selecting rule picks the core point nearest to VCG: 100 in total, 50 each. The allocation is unchanged — still to the two small bidders, who are more efficient.",
    },
    {
      q: "You are selling three patents: one large firm values the set at 3 million; three small firms each want one patent at 1.2 million. By this lesson's practical rule, you should:",
      options: [
        "Sell piecemeal: complementarity is modest (3 < 3.6), and bundling would introduce the threshold problem and drive off the three small firms",
        "Sell as a bundle: package bids always raise more revenue than piecemeal sales",
        "Use VCG: truth-telling is dominant, so revenue is naturally highest",
        "Sell to the large firm first and let it resell to the small firms",
      ],
      answer: 0,
      explain: "Piecemeal is both efficient (3.6 > 3) and competitive; a bundle puts the three small firms in a threshold problem (nobody wants to put up the extra share), and the large firm could take the lot for well under 3 million. **Allow package bids only when complementarities are large and relevant packages few.** VCG suffers revenue collapse in package settings — it is not “naturally highest.”",
    },
  ],

  further: [
    { label: "Nobel Prize 2020: Paul Milgrom and Robert Wilson — “for improvements to auction theory and inventions of new auction formats” (popular and advanced information)", url: "https://www.nobelprize.org/prizes/economic-sciences/2020/summary/" },
    { label: "Paul Milgrom's Stanford homepage — Putting Auction Theory to Work (2004) and the papers behind the FCC and incentive auctions", url: "https://milgrom.people.stanford.edu/" },
    { label: "Cramton, Shoham & Steinberg (eds.), Combinatorial Auctions (MIT Press, 2006) — the standard collection, including Ausubel–Cramton–Milgrom's chapter on the clock-proxy auction", url: "https://mitpress.mit.edu/9780262033428/combinatorial-auctions/" },
    { label: "Milgrom & Segal (2020), “Clock Auctions and Radio Spectrum Reallocation”, Journal of Political Economy — the design paper for the Broadcast Incentive Auction", url: "https://www.journals.uchicago.edu/doi/10.1086/704074" },
    { label: "Leyton-Brown, Milgrom & Segal (2017), “Economics and computer science of a radio spectrum reallocation”, PNAS — how SAT solvers powered the incentive auction", url: "https://www.pnas.org/doi/10.1073/pnas.1701997114" },
  ],
};
