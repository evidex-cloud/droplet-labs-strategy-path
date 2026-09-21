export default {
  id: "case-fcc-spectrum",
  stage: 15,
  order: 2,
  title: "Case: FCC Spectrum Auctions 1994–2017 — Economists' Biggest Experiment",
  difficulty: "mastery",
  prereqs: ["combinatorial-auctions", "auctions-in-practice", "vcg"],

  oneLiner:
    "In July 1994 the U.S. Federal Communications Commission allocated radio spectrum by auction for the first time — ten licenses, roughly $617 million, a format designed by three game theorists. Over the next two decades the FCC ran close to a hundred auctions, collected on the order of $100 billion, and fell into almost every trap a designer can fall into: a bankruptcy wave caused by installment payments, collusion signalled through the trailing digits of bids, bidders stuck holding half a footprint. Then in 2016–17 it did something nobody had done before: a two-sided auction that **bought** spectrum back from TV stations and **sold** it to mobile carriers in the same procedure, with a SAT solver deciding each round whether the remaining stations could still be squeezed into the leftover band. This lesson reads that history as a running experiment: **every accident corresponds to a theorem from earlier in this course, and every fix is a piece of mechanism design.**",

  intuition: `
Start with a fact that sounds like a joke. In 1959 Ronald Coase of the University of Chicago testified before the FCC and proposed that radio spectrum be **auctioned** to the highest bidder rather than handed out by a committee deciding who “deserved” it. According to later accounts, one commissioner asked whether he was joking. Coase's paper (“The Federal Communications Commission,” 1959) became a founding text of the economics of property rights; the proposal sat in Washington for 34 years.

During those 34 years the FCC tried two other methods. The first was the **comparative hearing** — nicknamed the “beauty contest”: each applicant argued why it was the most deserving, and the commissioners voted. Slow, expensive, and with no checkable standard. The second, used from 1982, was the **lottery**: apply, get a ticket, win a license. The cellular lotteries of the 1980s drew hundreds of thousands of applications, many from speculators who pooled money to “buy tickets” and resold the license to a real operator the moment they won. A group of dentists, as the story is usually told, won a cellular license for Cape Cod and flipped it for roughly $40 million. A public resource was being handed at random to lucky people, and whoever actually wanted to use it had to buy it a second time.

In 1993 Congress authorized spectrum auctions in the Omnibus Budget Reconciliation Act. Now the question became: **auction it how?** Not one object but dozens or hundreds of licenses, cut by geography and band. Adjacent regions are complements; two bands in one region may be substitutes. No carrier knew what digital technology would be worth, and everyone's estimates were correlated (the common values of Stage 6.2). Bidders ranged from national giants to one-town companies. The single-object theory of Stage 6.1 was not enough.

The FCC hired economists as advisers, and the big carriers hired their own to write comments. Paul Milgrom and Robert Wilson of Stanford (for Pacific Bell) and Preston McAfee (for AirTouch) proposed what was adopted: the **simultaneous multi-round auction** (SMRA). All licenses open at once; bidding proceeds in discrete rounds with all standing prices public; the auction ends when a round passes with no new bids.

Why a case study of its own? Because this was **mechanism design's first deployment at this scale**, and it was not “theory gets it right the first time” but two decades of trial and error. The first auction was hailed as “the greatest auction ever”; two years later the C-block, reserved for small businesses, raised roughly $10 billion and watched its winners go bankrupt, with licenses stuck in court for seven years. A year later, bidders were caught using the **last three digits** of their bids to tell rivals “this market is mine.” After each accident the FCC changed a rule; each rule maps onto a theorem from an earlier lesson.

By 2016 the experiment produced its most complex artifact: the **Broadcast Incentive Auction**. The government had to **buy** spectrum back from hundreds of TV stations, rearrange the channels of those that stayed (“repacking”), and sell the cleared band to carriers — three tasks in one auction. The buying side used a **descending clock**, the selling side an ascending auction, and between them ran a feasibility check every round: if this station stops selling, can the rest still be packed in? An NP-hard question, answered in seconds by SAT solvers. Outcome: roughly $10 billion paid to broadcasters, roughly $19.8 billion collected from carriers, 84 MHz cleared.

This lesson goes facts first, analysis second, with the course's tools taking the stage in turn — the linkage principle (Stage 6.2), exposure (Stage 6.4), collusion channels (Stage 3.4), asset substitution (Stage 10.1), obvious strategy-proofness (Stage 13.2). **You will also see something textbooks leave out: what made it work was not any one theorem but the discipline of treating dozens of auctions as experiments and changing one thing at a time.**

**In this lesson we break it into five pieces:**

- **① Before 1994: beauty contests, lotteries, and Coase's ridiculed proposal**
- **② The 1994 design: why the simultaneous multi-round auction looks the way it does**
- **③ Accidents and fixes: the C-block bankruptcies, code bidding, exposure, and package bids in 2008**
- **④ The 2016–17 Incentive Auction: a two-sided design, a SAT solver, and obvious strategy-proofness**
- **⑤ The scorecard, the lessons, and the honest footnotes**
`,

  mechanics: `
### ① Before 1994: beauty contests, lotteries, and Coase's ridiculed proposal

Put the three pre-1994 methods side by side and grade each in the language of this course.

- **Comparative hearings (1934 to the 1980s).** Applicants make their case; commissioners decide. Not incentive compatible: each applicant's best strategy is to exaggerate its public value and hire the best lawyers. This is the rent-seeking contest of Stage 12.4: lobbying money is pure social waste, and the allocation is only loosely related to who could use the spectrum best.
- **Lotteries (1982–1993).** Random draw. This cut rent-seeking down to the filing fee but created a new waste: if applying is nearly free and the prize is worth millions, everyone applies. The winner and the best user are different people, so every license changes hands again on a secondary market — with transaction costs (Stage 10.4) and idle spectrum in the meantime. **The government collected almost nothing from a public asset worth billions.**
- **Coase's proposal (1959).** An auction gives the license to the highest bidder, and under private values the highest bidder is the party that can use it best (Stage 6.1); the revenue goes to the public rather than to luck. Two objections deserve a steelman. “A public resource should not be sold to the rich” — but lotteries gave it to private parties too, just lucky ones. “The highest bidder may not have the highest public value (public broadcasting, say)” — partly true, answered later with **reserved bands** and **bidding credits for small businesses** rather than by abandoning auctions.

Congress's 1993 authorization came with political constraints: give small businesses, minority-owned firms and rural telephone companies a real chance (this led directly to the C-block); “avoid excessive concentration”; move fast. The technical problems made a list of their own:

- **Many objects.** The first broadband PCS auction had 99 licenses (51 trading areas × A and B bands, minus a few already assigned); later auctions had hundreds.
- **Complements and substitutes.** Adjacent regions are complements (roaming, network scale); A and B in the same region are near substitutes. A bidder wants a **package**.
- **Common values.** Nobody knew what digital cellular was worth; each estimate was a noisy observation of the same unknown — where Stage 6.2's winner's curse bites hardest.
- **Wildly different sizes.** A national carrier wants dozens of licenses, a local company one; budgets differ by three orders of magnitude.

### ② The 1994 design: why the simultaneous multi-round auction looks the way it does

Every component of the Milgrom–Wilson–McAfee design answers one of the problems above.

**Why simultaneous.** If licenses were sold one after another, a bidder who wants “New York + New Jersey” would have to guess, while bidding on New York, how expensive New Jersey will turn out to be; guess wrong and you overpay or miss the package. Opening everything at once lets bidders **assemble packages while watching prices**: if New Jersey is getting too expensive, switch to Philadelphia. Not a combinatorial auction (Stage 6.4), but a good part of its benefit at 1994 complexity.

**Why ascending.** Stage 6.2 covered Milgrom and Weber's 1982 **linkage principle**: with a common-value component, an open ascending auction lets bidders watch rivals during the bidding, partially revealing private information; the winner's curse shrinks, bidding is bolder, revenue is higher. A first-price sealed bid makes everyone shade heavily against the curse. Given 1994's technological uncertainty, this was the core reason for ascending.

**Why multi-round.** Continuous outcry on hundreds of licenses is unmanageable; discrete rounds give each bidder a fixed window to recompute its package. But rounds open a loophole: the **snake in the grass** — a bidder who never bids, waits until everyone else is exhausted and prices seem settled, then strikes. Since everyone would wait to be the snake, the auction never gets going.

**Activity rules and eligibility points** (McAfee and Milgrom's key invention). Each license carries “eligibility points” based on population; a bidder's deposit buys an eligibility ceiling. **Each round, your activity (points where you stand high plus points on new bids) must be at least a stated fraction of your eligibility — 60% early, then 80%, then 95% — or your eligibility permanently shrinks to your activity.** A would-be snake's eligibility collapses to zero in the first rounds; everyone must show demand from round one.

**Minimum increments and withdrawal penalties.** A new bid must exceed the standing high bid by a stated percentage (5%–10%), so the auction ends in finitely many rounds. Bids may be withdrawn (to handle exposure — see ③), but the withdrawer owes the gap between its withdrawn bid and the license's eventual price, so fake bids cannot jam the auction.

**Alternatives rejected**: **sequential English auctions** (one license at a time) destroy package assembly and distort early prices with expectations about later ones; **first-price sealed bids** invite heavy shading under common values and allow no package assembly; and

- **A full combinatorial auction** (bids on arbitrary packages): the most beautiful in theory — Stage 5.3's VCG is its extreme form — but winner determination is NP-hard, and neither the computers nor the bidders' software of 1994 could handle it. More important, bidders had no idea how to price thousands of packages. **A design must match what its participants can do** — formalized later in Stage 13.2.

**The results.** The first auction, July 1994 — nationwide narrowband PCS (paging), ten licenses — raised roughly $617 million, far above estimates. The broadband PCS A/B blocks, December 1994 to March 1995, 99 licenses, raised roughly $7.7 billion. The New York Times called it “the greatest auction ever,” and McMillan's 1994 Journal of Economic Perspectives essay presented it as a major success for game theory (as widely reported). Cramton's early assessments (1995, 1997) were more measured but positive: licenses went overwhelmingly to real operators, neighboring prices lined up, and the feared snakes barely appeared.

<figure><svg viewBox="0 0 640 262" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The Incentive Auction (2016–17): buy back → feasibility check → sell</text><text x="130" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--blue)">Reverse clock: buying from stations (price ↓)</text><text x="505" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--orange-ink)">Forward SMRA: selling to carriers (price ↑)</text><line x1="36" y1="60" x2="36" y2="238" stroke="var(--line)" stroke-width="1.5"/><line x1="36" y1="238" x2="240" y2="238" stroke="var(--line)" stroke-width="1.5"/><text x="30" y="66" text-anchor="end" font-size="10" fill="var(--muted)">$</text><text x="240" y="252" text-anchor="end" font-size="10" fill="var(--muted)">rounds →</text><polyline points="40,74 84,74 84,110 128,110 128,146 172,146 172,182 216,182 216,218 236,218" fill="none" stroke="var(--blue)" stroke-width="2"/><circle cx="106" cy="110" r="6" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="106" y="100" text-anchor="middle" font-size="9.5" fill="var(--blue)">KHHH exits, stays on air</text><circle cx="150" cy="146" r="6" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="150" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--red)">KCCC frozen, sold</text><circle cx="194" cy="182" r="6" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="194" y="204" text-anchor="middle" font-size="9.5" fill="var(--blue)">KDDD exits</text><rect x="262" y="118" width="116" height="62" rx="8" fill="var(--surface-2)" stroke="var(--ink)" stroke-width="1.5"/><text x="320" y="140" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Repacking feasible?</text><text x="320" y="156" text-anchor="middle" font-size="10" fill="var(--muted)">SAT solver, every round</text><text x="320" y="171" text-anchor="middle" font-size="10" fill="var(--red)">infeasible → freeze at price</text><defs><marker id="arrowFCCen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--muted)"/></marker></defs><path d="M150 152 L150 200 L262 200 L262 176" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3" marker-end="url(#arrowFCCen)"/><path d="M378 149 L398 149" fill="none" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowFCCen)"/><line x1="404" y1="60" x2="404" y2="238" stroke="var(--line)" stroke-width="1.5"/><line x1="404" y1="238" x2="610" y2="238" stroke="var(--line)" stroke-width="1.5"/><text x="610" y="252" text-anchor="end" font-size="10" fill="var(--muted)">rounds →</text><polyline points="408,218 450,218 450,182 492,182 492,146 534,146 534,110 576,110 576,80 604,80" fill="none" stroke="var(--orange)" stroke-width="2"/><text x="471" y="174" text-anchor="middle" font-size="9.5" fill="var(--orange-ink)">carrier T raises</text><text x="555" y="102" text-anchor="middle" font-size="9.5" fill="var(--orange-ink)">carrier V raises</text><text x="590" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--orange-ink)">no new bids: close</text></svg><figcaption>Left: the descending clock; a station exits when the price falls below its value, but if its exit would make the remaining stations impossible to pack, it is frozen at the current price and sold (KCCC). Middle: a SAT solver checks feasibility every round. Right: the cleared spectrum is sold to carriers in an ascending auction; if forward revenue does not cover reverse cost, the clearing target is lowered and both sides rerun (126 → 114 → 108 → 84 MHz).</figcaption></figure>

### ③ Accidents and fixes: the C-block bankruptcies, code bidding, exposure, and package bids in 2008

So much for the success story. Now the part that actually teaches — **the part that went wrong.**

**Accident one: the C-block (1996) and the design of the money.** To give small businesses a chance, the FCC reserved the C-block for “entrepreneurs” (defined by size thresholds) and allowed **installment payments**: roughly 10% down, the rest over ten years at a favorable rate. The C-block raised roughly $10 billion — more than twice the A/B price per unit of population. Why? In the language of Stage 10.1, installments turned the license into an **option**. Pay 10% and you hold the license; if the technology succeeds you keep the entire upside; if it fails, you go bankrupt, hand the license back, and lose only the down payment. **Limited liability + high leverage = asset substitution**: the payoff is convex, so willingness to pay far exceeds expected value. A numerical example: the license will be worth 150 or 30 with equal probability, expected value 90. A cash bidder pays at most 90. An installment bidder who bids B gets 150 − B if things go well and loses 0.1B otherwise; 0.5(150 − B) − 0.05B ≥ 0 up to about B = 136. So it bids toward 136 — and the higher it bids, the likelier it “wins” a contract it will certainly default on.

That is what happened. The largest winner, NextWave, bid roughly $4.7 billion and filed for bankruptcy in 1998. The FCC tried to reclaim and re-auction the licenses (a 2001 re-auction raised roughly $17 billion, mostly voided later); the case reached the Supreme Court, which ruled for NextWave in 2003. Prime spectrum sat idle for nearly a decade. The lesson is not “don't help small businesses.” It is: **however good the allocation mechanism, if the payment structure hands bidders a free option, the winners will be the boldest gamblers rather than the best users.** The FCC abolished installments and switched to bidding credits — a discount on the winning price. A discount changes the price, not the convexity of the payoff.

**Accident two: code bidding (the 1996–97 DEF-block auction).** Cramton and Schwartz documented this in 2000. SMRA's transparency is also a collusion channel (Stage 3.4: public information lets a cartel monitor its members). Bids were accepted to the dollar, so the last three digits could **carry messages**: a firm placed a bid ending in “…378” on one market, where 378 was the number of another — “stay out of 378 and I'll stay out of this one.” Retaliatory bids — jump a rival's market, then withdraw — served as warnings. The fix was **click-box bidding** — each round a bidder chooses from a few system-generated increments, so trailing digits are flattened — and later **anonymous bidding** (prices published, identities not), which cut the “identify and punish” channel collusion requires.

**Accident three: exposure and demand reduction.** Stage 6.4 covered both. Exposure: a bidder who wants “New York + New Jersey” bids high on both because the package is valuable, wins only New Jersey, and finds it alone is not worth the price. Withdrawals help, but their penalties make bidders shade preemptively. Demand reduction: a large bidder knows that asking for one more license pushes up the price of every license, so it deliberately asks for fewer, ceding objects to rivals in exchange for low prices. In several late-1990s auctions two large firms “voluntarily” demanded less and split the market near reserve prices — the mechanism behind the failed 2000 European 3G auctions of Stage 6.6.

**Fix four: the 2008 700 MHz auction and package bids.** The digital-TV transition freed the 700 MHz band; the auction (number 73) raised roughly $19.1 billion and carried two innovations. First, the C-block had a reserve of roughly $4.6 billion and “open access” conditions (the licensee could not restrict users' devices and applications). That was Google's lobbying: Google publicly committed to bid at least the reserve so the conditions would take effect, and by all accounts its strategy was “bid to the reserve and stop”: it wanted the conditions, not the license. Verizon won at roughly $4.7 billion; Google spent nothing and got the open rules — a textbook case of using an auction as a **tool for negotiating rules**. Second, the C-block tested **hierarchical package bidding**: bids on a few pre-defined large packages (national, regional), tied to single-license bids by a simple pricing formula — the “good enough” combinatorial auction that sidesteps the NP-hard winner determination and opaque pricing of Stage 6.4.

### ④ The 2016–17 Incentive Auction: a two-sided design, a SAT solver, and obvious strategy-proofness

By the 2010s mobile data was exploding while one of the best bands, around 600 MHz, was occupied by over-the-air TV stations — hundreds of them, each on a 6 MHz channel, chopping the band into fragments. The government could not confiscate, and negotiation was hopeless: mutual interference, and every station hoping to be the last holdout. Stage 5.5's Myerson–Satterthwaite theorem says bilateral trade under private information is inefficient even one-on-one, let alone hundreds against dozens. In 2012 Congress authorized an **incentive auction**: use the proceeds from selling spectrum to induce stations to give up channels voluntarily. Milgrom and Segal designed it (Journal of Political Economy, 2020); Kevin Leyton-Brown's team built the feasibility solver (PNAS 2017).

**The structure has three parts.**

**The reverse auction (buying)**: a **descending clock**. The FCC sets a clearing target (say 126 MHz), quotes each participating station a very high opening price, then lowers prices by a percentage each round. Each station answers one question per round: **will I still sell at this price?** If not, it exits — back to its channel, still broadcasting, paid nothing. If it stays, the price keeps falling. The crucial step is the exit. Before a station may exit, the FCC checks: **can this station, together with every station that has already exited, still be assigned channels in the post-clearing band without interference?** That is graph coloring (stations as nodes, interference as edges, channels as colors) over two thousand stations and millions of constraints — NP-hard; Leyton-Brown's SAT-solver portfolio answered almost every instance within seconds. If the answer is “cannot be packed,” the station is **not allowed to exit**: it is **frozen** at the current price and sells at that price. What a station receives is the clock price at the moment it became indispensable.

**Repacking**: the channel assignment from the feasibility checks becomes the actual plan (roughly 1,000 stations changed channels, with a relocation fund of roughly $1.75 billion). **The forward auction (selling)**: the cleared spectrum, cut into paired 10 MHz blocks, is sold to carriers with a clock version of SMRA.

**Clearing-target stages** link the two sides. Stage 1 set 126 MHz; the reverse auction's commitment to stations came to roughly $86 billion while the forward auction stalled near $23 billion. The target dropped to 114 MHz and both sides reran; then 108; at stage 4, 84 MHz, reverse cost was roughly $10 billion against forward revenue of roughly $19.8 billion, and the condition held. **The clearing target is a lever sliding between the supply and demand curves**; the demo's third tab lets you slide it.

**Why a descending clock — and why it is “obvious” for stations.** Station owners are mostly not auction experts — family businesses, churches, local newspaper groups. A sealed-bid design (“how much would you need to sell?”) would force them to guess rivals' asks, the solver's behavior and the clearing target, and a wrong guess could cost tens of millions. The descending clock compresses the decision into one question per round: “is today's price above my value?” Yes, stay; no, exit. Li's 2017 paper (Stage 13.2) calls this **obvious strategy-proofness**: at every decision point, the **worst** outcome from telling the truth is no worse than the **best** outcome from any deviation — no need to imagine rivals' types or compute an equilibrium, only to compare two numbers. The demo's “should I exit now?” panel performs that comparison. Freezing does not break it: being frozen only means receiving more than your value. Participation depends on it: the supply curve is thick (Stage 7.4) only if stations dare to stay on the clock.

**A small numerical example, matching the demo.** Eight stations in three interference clusters, each able to keep one station on air. The clock starts at 80 and falls by 5. KHHH (value 65) exits at 60, taking the single slot in both East and West. KCCC (55, also East) wants to exit at 50; the check says “East cannot hold a second station,” so it is frozen at 55 and sold. KFFF (42, West) is frozen at 45. KDDD (30, Central, still empty) exits cleanly at 25. Six stations are bought for about 170, only about 8 of it information rent — every frozen station is locked within one 5-unit step of its value. **Prices are set by the feasibility structure, not by anyone's choice**: KCCC gets 55 while its neighbor KDDD gets 0, purely because KHHH took the slot first.

### ⑤ The scorecard, the lessons, and the honest footnotes

**The scorecard (all figures approximate).** From 1994 to the late 2010s the FCC ran on the order of a hundred auctions and collected well over $100 billion (AWS-3 alone, in 2015, roughly $45 billion). Most licenses went straight to operators who built networks — an obvious gain over “draw first, resell later.” Cramton and others gauge residual inefficiency by secondary-market activity: a meaningful number of licenses were still resold or swapped afterwards, so SMRA did not fully solve package assembly — but volumes were far below lottery-era levels. The format spread worldwide — the UK's 2000 3G auction (roughly £22.5 billion, Stage 6.6's Klemperer–Binmore design), Germany, India's 2010 3G, most 4G/5G auctions of the 2010s — as SMRAs or clock variants.

**The lessons, in the course's language:**

- **Match the format to the value structure.** Common values call for open ascending formats (Stage 6.2); private values with collusion risk may call for sealed bids (Stage 6.6).
- **Attracting entry beats squeezing every dollar.** Stage 6.6's Bulow–Klemperer: one more genuine bidder beats any clever reserve. The C-block shows the converse — “attract” entry with a free option and you attract gamblers.
- **Close the collusion channels.** Transparency aids price discovery and cartels alike (Stage 3.4); click-box and anonymous bidding balance the two.
- **Handle complements only as far as computation and bidders allow.** From SMRA to hierarchical packages to clock auctions, each step was “good enough” (Stage 6.4).
- **Make it obviously strategy-proof for the unsophisticated side.** Stations got a descending clock; only carriers got the complex SMRA (Stage 13.2).
- **Design the money with the allocation.** Installments, defaults, deposits and withdrawal penalties each reshape the payoff curve (Stage 10.1).

**The founder mapping.** You will probably never sell spectrum, but you will face isomorphic problems. (1) **Allocating internal resources**: dividing GPU hours, engineering headcount or marketing budget among ten teams, each with private information about its project's worth and with complementarities between projects. An internal multi-round ascending auction — internal credits, prices published each round, an activity rule — extracts real demand better than a CEO sitting through ten beauty contests. But watch for Stage 12.4's rent-seeking: if credits can be hoarded or resold, you have recreated the lottery era. (2) **Selling a portfolio of assets**: liquidating patents, domains and customer contracts, where buyers want packages. Selling one at a time makes everyone shade for exposure risk; a simultaneous multi-round sale usually beats sealed bids or one-by-one negotiation. (3) **Financing terms**: the C-block's installments are an earn-out by another name; Stage 10.5's liquidation preferences and vesting exist to de-convexify payoff curves. Frameworks and history only — not investment or legal advice.

**The honest footnotes.** First, much of the “success” narrative was written by the designers themselves: Milgrom, McAfee and Cramton were both architects and the most influential evaluators. An insider's dissent is worth hearing: the FCC's own economists Evan Kwerel and Gregory Rosston, in a 2000 retrospective, pointed to visible inefficiencies in the early auctions — demand reduction, tacit regional carve-ups, package-assembly costs from a license map cut too fine — and read the C-block failure as political constraints colliding with mechanism design, not bad luck. Second, **revenue is not welfare.** High revenue may reflect carriers' expectation of charging consumers more later; conversely, some 2017 spectrum later traded far above auction prices, which some read as the public capturing too little — though that may only mean demand outran expectations, a judgment carrying Stage 8.4's hindsight bias. Third, and most important: **the experiment's real product was learning.** The 1994 design did not foresee code bidding; the 1996 design did not foresee option-like bidding; the 2008 package bids were a cautious trial. Every improvement came from the previous auction's data and accidents. Milgrom and Wilson's 2020 Nobel Prize honored both the theory and this discipline of putting theory into the world and letting the world revise it — what Stage 16.4 teaches about treating every mechanism launch as an experiment. When you reach Stage 19.3 and meet compute auctions and markets designed for AI agents, remember that this road took twenty-three years to build.
`,

  demo: "spectrum-auction-replay",

  analogy: `
Picture an old city block due for redevelopment: eight shops (the TV stations) each hold one storefront. A developer (the mobile carrier) wants to knock the block through into a mall, which needs contiguous space. The city refuses to expropriate, so it runs a two-ended auction.

First it calls out a very high compensation price and lowers it one notch at a time. Each shopkeeper answers one question per notch: “at this price, will I still move?” Say no and you exit — stay put, keep trading, receive nothing. Say yes and you hear the next notch. But before a shop may stay, the planner checks whether it, plus every shop that already decided to stay, can be rearranged so nobody blocks anyone's door. If not, the shop may not stay; its compensation freezes at the current notch — the price at which it became indispensable.

Once the cleared space is known, the city runs an ascending auction among the developers until nobody raises. The last gate: the developers' money must cover the shops' compensation. If it does not, clear fewer shops and run it again, until the two sides balance.

Every mechanism in this lesson is in that picture: the descending clock (shopkeepers compare two numbers and never guess about anyone else), the planner's “can it be rearranged?” (the SAT solver), compensation set by structure rather than haggling, competition among developers pushing prices toward real value, and the clearing target as the lever between revenue and cost. History adds that the picture took twenty-three years, dozens of auctions and several accidents to get right.
`,

  misconceptions: [
    "**“The FCC auctions prove that game theory can design a perfect mechanism in one shot.”** — The opposite. The 1994 SMRA did not foresee option-like bidding under installments (1996), messages in the trailing digits of bids (1996–97), or demand reduction and regional carve-ups (late 1990s). Every fix — abolishing installments, click-box bidding, anonymous bidding, hierarchical packages, the descending clock — came out of the previous auction's accidents. The case's real product is two decades of learning, not a theorem.",
    "**“Ascending auctions raise more revenue, so always use an ascending auction.”** — The advantage depends on common values (the linkage principle, Stage 6.2) and on enough bidders; the same transparency is a collusion channel (Stage 3.4). With few, familiar bidders who can talk through their bids, sealed bids do better (Klemperer's argument in Stage 6.6). The FCC's click-box and anonymous bidding were precisely attempts to make the ascending format less transparent.",
    "**“The C-block failed because small businesses could not run spectrum.”** — The real cause was the payment structure: 10% down, ten-year installments, and the right to return the license in bankruptcy turned it into a nearly free option, and a convex payoff makes it rational to bid far above expected value (asset substitution, Stage 10.1). A firm of any size would have done the same with that contract. Bidding credits kept the goal of helping small firms and removed the convexity.",
    "**“In the Incentive Auction, a station received the price it asked for.”** — Stations never quoted a price. They only answered “still selling?” at each tick of a descending clock. What a station received was the clock price at the moment it became indispensable, as determined by the SAT solver's feasibility check. A high-value station could receive zero (it exited cleanly) while a lower-value station received more (it was frozen). That is exactly why the design is obviously strategy-proof: you only compare the current price with your own value.",
    "**“High revenue means the mechanism is good.”** — Revenue is not welfare. High revenue can come from carriers expecting to charge consumers more, or from option-like bidding (a large share of the C-block's $10 billion was never paid). The design goal is to put spectrum in the hands of those who can use it best; revenue is a by-product. Measuring residual inefficiency by secondary-market resales (Cramton) is more honest than reading the revenue headline.",
  ],

  quiz: [
    {
      q: "The 1994 SMRA chose an open ascending format over first-price sealed bids. What was the central theoretical reason?",
      options: [
        "Sealed bids need more computing resources",
        "Under common values, an ascending auction lets bidders reveal information to each other, easing the winner's curse and raising bids (the linkage principle)",
        "Ascending auctions prevent collusion",
        "Congress required a transparent process",
      ],
      answer: 1,
      explain: "In 1994 nobody knew what digital cellular was worth — a textbook common-value setting. Milgrom and Weber's 1982 **linkage principle** (Stage 6.2) shows that open ascending bidding partially reveals private information during the auction, so the winner's curse shrinks and bids are bolder. Ascending formats are in fact *more* vulnerable to collusion (option C is wrong) — the code-bidding episode proves it.",
    },
    {
      q: "The 1996 C-block allowed 10% down, ten-year installments, and return of the license in bankruptcy. A license is worth 150 with probability 0.5 and 30 with probability 0.5. A cash bidder pays at most 90. Roughly how high will an installment bidder go?",
      options: [
        "Still 90 — the payment method does not change the value",
        "About 100",
        "About 136",
        "About 150",
      ],
      answer: 2,
      explain: "With bid B the installment bidder earns 150 − B if things go well and loses only the 0.1B down payment otherwise. Expected payoff 0.5(150 − B) − 0.05B ≥ 0 ⇔ B ≤ 136.4. **Limited liability plus leverage makes the payoff convex**, so bids run far above the expected value of 90 (asset substitution, Stage 10.1). That is the mechanism behind the C-block's roughly $10 billion of bids and the defaults that followed.",
    },
    {
      q: "In the DEF-block auction, bidders set the trailing digits of a bid to another market's number (“…378”). Which later FCC fix most directly cut off that channel?",
      options: [
        "Click-box bidding: each round a bidder can only choose among a few system-generated increments, so trailing digits are flattened",
        "Raising the minimum bid increment",
        "Abolishing installment payments",
        "Longer rounds",
      ],
      answer: 0,
      explain: "Trailing-digit messages depend on bids being accepted to the dollar. **Click-box bidding** restricts bids to fixed system-generated amounts, so the digits cannot encode anything; anonymous bidding later hid who was bidding. This is Stage 3.4's principle: collusion needs channels to identify and punish, and blocking the channel weakens the cartel.",
    },
    {
      q: "In the Incentive Auction's reverse clock, a station wants to exit when the price falls below its value, but the feasibility check says the remaining channels cannot accommodate it. What happens?",
      options: [
        "It must sell at the current price but may request a revaluation",
        "It is forced to exit and receives nothing",
        "The auction pauses and a new clearing target is set",
        "It is frozen at the current price and sold, receiving more than its own value",
      ],
      answer: 3,
      explain: "**Freezing**: the station may not exit and sells at the current clock price. Since its value lies between the next tick and the current price, the frozen price is at least its value — it receives the price at the moment it became indispensable. This is also why the descending clock is obviously strategy-proof (Stage 13.2): the worst outcome from staying on the clock is no worse than exiting.",
    },
    {
      q: "Why did the 2016–17 Incentive Auction descend from a 126 MHz clearing target all the way to 84 MHz?",
      options: [
        "Carriers jointly boycotted the higher targets",
        "The SAT solver could not find a feasible repacking at 126 MHz",
        "At the high target, the reverse-auction commitment to stations (roughly $86 billion) far exceeded forward revenue (roughly $23 billion), so the target had to fall until revenue covered cost",
        "Congress capped clearing at 84 MHz",
      ],
      answer: 2,
      explain: "The clearing target is the lever joining the two sides: a higher target means buying more and dearer stations (reverse cost rises convexly) while carriers' marginal willingness to pay falls (forward revenue rises concavely). Stage 1 at 126 MHz fell far short, so the target stepped down through 114 and 108 until stage 4 at 84 MHz, where roughly $19.8 billion ≥ roughly $10 billion. The demo's third tab lets you slide the lever yourself.",
    },
  ],

  further: [
    { label: "Nobel Prize 2020: Milgrom & Wilson — “improvements to auction theory and inventions of new auction formats” (popular background including the FCC case)", url: "https://www.nobelprize.org/prizes/economic-sciences/2020/summary/" },
    { label: "McMillan (1994), “Selling Spectrum Rights”, Journal of Economic Perspectives — a first-hand account of the original design", url: "https://www.aeaweb.org/articles?id=10.1257/jep.8.3.145" },
    { label: "Milgrom & Segal (2020), “Clock Auctions and Radio Spectrum Reallocation”, Journal of Political Economy — the Incentive Auction design paper", url: "https://www.journals.uchicago.edu/doi/10.1086/704074" },
    { label: "Leyton-Brown, Milgrom & Segal (2017), “Economics and computer science of a radio spectrum reallocation”, PNAS — the SAT solvers and repacking", url: "https://www.pnas.org/doi/10.1073/pnas.1701997114" },
    { label: "Li (2017), “Obviously Strategy-Proof Mechanisms”, American Economic Review — why the descending clock is “obvious” for stations", url: "https://www.aeaweb.org/articles?id=10.1257/aer.20160425" },
  ],
};
