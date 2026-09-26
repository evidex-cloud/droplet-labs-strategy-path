---
id: mechanism-checklist
prereqs: what-is-mechanism-design, behavioral-mechanism-design, five-step-modeling
demo: mechanism-checker
---

# The Mechanism-Design Checklist: IC, IR, Efficiency, Budget & Robustness

## @hook
Between [[what-is-mechanism-design|Stage 5]] and [[case-cuban-missile|Stage 15]] you met dozens of mechanisms: second-price auctions, VCG, deferred acceptance, GSP, quadratic funding, referral bonuses. Each is elegant, and each is **guaranteed to fail somewhere** — not because its designer was careless, but because theorems say you cannot have everything. This lesson compresses the whole discipline into one **operational checklist**: write the objective, then who plays and what they know that you don't, what you will ask them to submit, and how submissions become outcomes; then pass five gates — **incentive compatibility, participation, efficiency, budget, robustness** — each with a test you can actually run and a failure example. The real skill is not turning all five lights green. It is **seeing which light must stay red, and saying so out loud in the design review**.

## @intuition
A founder comes to you: “Our marketplace wants to let sellers bid for sponsored listings. Does this rule look right?” She hands you a page describing the rule: how much to bid, how to rank, how to charge.

Don't read the rule first. Turn the page over and ask four questions: **What do you want? Who plays, and what do they know that you don't? What will you ask them to submit? How do submissions become outcomes?** Nine times out of ten, the first question stalls — “I want revenue, but also relevance, and new sellers need to get in.” Those goals fight: a higher reserve raises revenue and pushes out new sellers; ranking by bid raises revenue and lowers relevance. [[optimal-auctions|Stage 6.3]] showed the conflict between revenue and efficiency; [[school-choice|Stage 7.2]] showed the conflict between stability and efficiency. **An unranked list of goals is not an objective. It is a wish list.**

Only then do you read the rule — in a particular way. Since [[what-is-mechanism-design|Stage 5.1]], mechanism design has taught a counter-intuitive order: don't ask “what will happen under this rule?”; ask “**is the outcome I want an equilibrium under this rule?**” The revelation principle of [[revelation-principle|Stage 5.2]] gives a shortcut: assume everyone reports the truth, compute the outcome, then check whether the truth is actually each person's best choice. If it isn't, find the most profitable lie and compute how much it earns. That number is the incentive-compatibility test.

Then four more gates. Participation: does every type prefer inside to outside? Efficiency: is total value maximized, and if not, is the loss **deliberate**? Budget: where does money come from and go — who subsidizes, what gets burned? Robustness: change the distribution, let two participants coordinate, let one person register ten accounts, let participants misunderstand the rule, let a participant be an algorithm running ten thousand times a day — does it still stand?

Every gate has a test that produces a number. The second-price auction ([[four-auctions|Stage 6.1]]) is green on the first four, but its budget is “money flows to the seller” — fine for a seller, fatal for a public-goods mechanism that wants to refund participants (the VCG surplus of [[vcg|Stage 5.3]] cannot be refunded). Quadratic funding ([[token-governance|Stage 18.2]]) is beautiful on efficiency and turns red the moment you run the Sybil test: split a 100-dollar donation across four identities giving 25 each and the matching base goes from 100 to 400. **Every mechanism fails some gate. The checklist does not exist to help you build an all-green mechanism — the theorems say there isn't one. It exists to force you to choose where to fail, and to write that choice into the design document.**

**In this lesson we break it into six pieces:**

- **① Start from the objective, not the rule: objective, types, messages, outcome function**
- **② Five gates, five tests: incentive compatibility, participation, efficiency, budget, robustness**
- **③ The impossibility map: which wall you are hitting, and what to sacrifice on purpose**
- **④ The human and operational layer: simplicity, obviousness, fairness, transparency, transition, monitoring, law**
- **⑤ Two complete walk-throughs: a sponsored-listing auction and an engineer allocation**
- **⑥ The one-page checklist: using it in a design review, and red-teaming with an algorithm**

## @mechanics
### ① Start from the objective, not the rule: objective, types, messages, outcome function

The five-step method of [[five-step-modeling|Stage 16.1]] turns any situation into a game. Mechanism design is its inverse: fix the outcome, then build the game. Page one of the checklist has four lines, and every line must be filled with numbers.

**Line one: the objective, ranked.** The usual candidates are six: efficiency (maximize total value), revenue, fairness, speed, simplicity (one sentence?), and participation (thickness, [[market-design-principles|Stage 7.4]]). They conflict, so write “primary goal + constraints”: “primary goal revenue; constraints: relevance at least \(X\), first-month retention of new sellers at least \(Y\).” [[optimal-auctions|Stage 6.3]] proved that Myerson's optimal auction deliberately refuses to sell to low-value buyers to raise revenue — an efficiency cost. Write it down; don't pretend it isn't there.

**Line two: participants and their private information.** In the language of [[bayesian-games|Stage 4.1]]: what is each participant's **type**? The seller knows what a click is worth to her; you don't. The engineer knows which team he wants; the manager doesn't. And how much do you know about the **distribution** of that information? This is the seed of the robustness gate: the more the mechanism leans on the distribution, the more brittle it is.

**Line three: messages.** What will you ask them to submit? A number (a bid), a ranking (a preference list), a yes/no, or a menu choice (the screening of [[screening|Stage 4.3]])? A smaller message space is easier to understand and more likely to omit information.

**Line four: the outcome function.** How do messages become allocations and transfers — who gets what, who pays how much?

With the four lines written, take the revelation-principle shortcut of [[revelation-principle|Stage 5.2]]: **if everyone reports truthfully, what does the outcome function produce?** That is your target outcome. Then ask: is truthful reporting each person's best choice? That opens page two.

<figure><svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowMCen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--muted)"/></marker></defs><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The checklist: four definitions → five gates → pick a wall to hit on purpose</text><rect x="20" y="38" width="130" height="36" rx="7" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="85" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--orange-ink)">Objective (ranked)</text><rect x="175" y="38" width="130" height="36" rx="7" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="240" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--orange-ink)">Types (private)</text><rect x="330" y="38" width="130" height="36" rx="7" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="395" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--orange-ink)">Messages</text><rect x="485" y="38" width="135" height="36" rx="7" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="552" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--orange-ink)">Outcome function</text><line x1="150" y1="56" x2="173" y2="56" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowMCen)"/><line x1="305" y1="56" x2="328" y2="56" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowMCen)"/><line x1="460" y1="56" x2="483" y2="56" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowMCen)"/><line x1="320" y1="74" x2="320" y2="108" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowMCen)"/><text x="328" y="96" text-anchor="start" font-size="9.5" fill="var(--muted)">Revelation principle: assume truth, then test whether it is optimal</text><rect x="20" y="114" width="108" height="50" rx="7" fill="var(--green-soft)" stroke="var(--green)"/><text x="74" y="134" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">① IC</text><text x="74" y="152" text-anchor="middle" font-size="9.5" fill="var(--muted)">best lie’s gain?</text><rect x="143" y="114" width="108" height="50" rx="7" fill="var(--green-soft)" stroke="var(--green)"/><text x="197" y="134" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">② IR</text><text x="197" y="152" text-anchor="middle" font-size="9.5" fill="var(--muted)">every type joins?</text><rect x="266" y="114" width="108" height="50" rx="7" fill="var(--green-soft)" stroke="var(--green)"/><text x="320" y="134" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">③ Efficiency</text><text x="320" y="152" text-anchor="middle" font-size="9.5" fill="var(--muted)">loss deliberate?</text><rect x="389" y="114" width="108" height="50" rx="7" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="443" y="134" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--red)">④ Budget</text><text x="443" y="152" text-anchor="middle" font-size="9.5" fill="var(--muted)">who pays? burned?</text><rect x="512" y="114" width="108" height="50" rx="7" fill="var(--green-soft)" stroke="var(--green)"/><text x="566" y="134" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">⑤ Robustness</text><text x="566" y="152" text-anchor="middle" font-size="9.5" fill="var(--muted)">priors·collusion·Sybil</text><rect x="20" y="180" width="600" height="66" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="34" y="200" text-anchor="start" font-size="11.5" font-weight="700" fill="var(--ink)">Impossibility map: when you hit one, give something up on purpose</text><text x="34" y="220" text-anchor="start" font-size="10" fill="var(--blue)">Green–Laffont: efficiency + DSIC + budget balance  ·  Myerson–Satterthwaite: efficient trade + IC + IR + budget</text><text x="34" y="237" text-anchor="start" font-size="10" fill="var(--blue)">Gibbard–Satterthwaite: strategy-proof voting + non-dictatorial  ·  Roth: stable + two-sided strategy-proof</text><text x="604" y="210" text-anchor="end" font-size="26" font-weight="700" fill="var(--red)">✕</text></svg><figcaption>Three layers of the checklist: write the mechanism as four objects, push it through five gates (budget is red here — the gate where second-price and VCG most often give way), and when you hit an impossibility theorem, sacrifice one property on purpose and document it.</figcaption></figure>

### ② Five gates, five tests: incentive compatibility, participation, efficiency, budget, robustness

Each gate is written as “**a test you can run + a failure example**” — the five tests this lesson's demo runs automatically.

**Gate one: incentive compatibility (IC).** For every type, is truthful reporting (or the behavior you want) a best response? **Test**: pick one participant, hold everyone else fixed, enumerate her possible lies, compute each payoff, and report how much the most profitable lie earns over the truth. If that number is 0, the mechanism is dominant-strategy incentive compatible (DSIC). If it is 0 only when others also play the equilibrium, it is Bayesian incentive compatible (BIC). If it is clearly positive, the mechanism is manipulable. **Example**: second-price auction, your value 100, rival bids 80. Bid 100: win, pay 80, profit 20. Bid 90: win, pay 80, profit 20. Bid 70: lose, profit 0. Bid 120: win, pay 80, profit 20. No lie earns more — IC gain \(= 0\). Now a first-price auction with two bidders whose values are independent and uniform on 0–100, and a rival who plays the equilibrium bid of half her value. Your value is 80. **Bid the truth, 80: you always win and earn 0. Bid 40: you win with probability \(40/50 = 0.8\) and earn \(0.8 \times 40 = 32\).** The lie earns 32 — first-price is not DSIC, though in the equilibrium where everyone shades to half, it is BIC ([[four-auctions|Stage 6.1]]). IC comes in strengths: dominant > Bayesian > “no obvious manipulation.” For real people there is one more layer — the **obvious strategy-proofness** of [[behavioral-mechanism-design|Stage 13.2]] (Li 2017): the rule must be visibly strategy-proof to someone who does not reason about counterfactuals. The sealed-bid second-price auction is DSIC but not obvious (many lab subjects still bid above value); the ascending English auction is both.

**Gate two: participation (individual rationality, IR).** Is every type at least as well off inside as outside? **Test**: for each type, compute “expected utility from participating − outside option” and take the minimum. Negative means someone leaves — usually the type you most needed. **Example**: a marketplace takes a 20% commission. On a 100-dollar item the seller nets 80; a seller with cost 85 loses 5 and leaves. Who leaves? Often the high-cost, high-quality sellers — which is why the two-sided pricing of [[platform-competition|Stage 11.4]] must account for this tier. [[myerson-satterthwaite|Stage 5.5]] showed that IR is a pillar of the Myerson–Satterthwaite impossibility: voluntary participation requires leaving information rents, and someone has to pay them.

**Gate three: efficiency.** Does the outcome maximize total value? If not, is the loss **deliberate**? **Test**: draw types 500 times, divide realized welfare by the first-best (what an omniscient planner could achieve), report the percentage. **Example**: one item, one buyer with value uniform on 0–100, seller values it at 0. No reserve: trade always happens, expected welfare 50, efficiency 100%, but a one-bidder second-price auction earns 0. Reserve of 50: the half of buyers below 50 don't buy, lost expected welfare \(0.5 \times 25 = 12.5\), so **efficiency drops to 75% while revenue rises from 0 to 25**. The textbook trade-off of [[optimal-auctions|Stage 6.3]]: 25% of efficiency for 25 dollars of revenue. Sacrificing efficiency is not a mistake; hiding it is. The screening menus of [[screening|Stage 4.3]] distort deliberately in the same way, degrading the low type's quality so the high type won't imitate it.

**Gate four: budget balance and feasibility.** Where does money come from and go? Does someone run a deficit? Is there a surplus nobody can take? **Test**: compute the expected sum of transfers. Positive is a surplus (who keeps it, and does that distort them?); negative is a deficit (who fills it?). **Example**: three residents decide whether to build a road. After splitting the cost equally, net values are +120, +40 and −60; the sum is \(+100 > 0\), so build. Under the Clarke pivot rule of [[vcg|Stage 5.3]]: remove A and the rest sum to \(40 - 60 = -20\), so no road — A is pivotal and pays 20. Remove B or C and nothing changes, so they pay 0. **The mechanism collects 20, and that 20 cannot be refunded to any of the three** — whoever receives it gains an incentive to misreport. It must be burned or handed to an outsider. Conversely, efficient bilateral trade runs a deficit: getting both buyer and seller to tell the truth requires an outside subsidy. The second-price auction's budget looks “fine” only because it has a natural outsider — the seller — who keeps the surplus.

**Gate five: robustness.** Does the mechanism survive outside your assumptions? This gate has sub-tests:

- **Swap the distribution** (the Wilson doctrine, [[optimal-auctions|Stage 6.3]]): change values from uniform to skewed — do efficiency and revenue collapse? Myerson's reserve is computed from the distribution; get the distribution wrong and the reserve is wrong.
- **Collusion** ([[vcg|Stage 5.3]], [[collusion-cartels|Stage 3.4]]): can two participants gain by coordinating? In a second-price auction, bidders with values 100 and 80 agree that the second bids 0; the winner pays 0 instead of 80 and they split the 80. VCG is worse — even losers can collude profitably.
- **Sybils / false names** ([[dao-sybil|Stage 18.4]]): can one person gain by registering \(k\) identities? Quadratic funding: one donor gives 100, matching base \((\sqrt{100})^{2} = 100\); split into four identities giving 25 each, base \((4 \times \sqrt{25})^{2} = 400\), **300 more**.
- **Bounded rationality** ([[behavioral-mechanism-design|Stage 13.2]]) and **learning** ([[folk-theorem|Stage 3.1]]): what systematic mistakes will real people make, and will repeated play teach participants to game it?
- **Computation** ([[combinatorial-auctions|Stage 6.4]]): is winner determination tractable at scale? Combinatorial VCG becomes intractable at a few dozen items.

Write the five gates as a scorecard (✓ pass, △ partial, ✗ fail) — the format the demo produces:

<table class="pm"><tr><th>Mechanism</th><th>① IC</th><th>② IR</th><th>③ Efficiency</th><th>④ Budget</th><th>⑤ Robustness</th></tr><tr><th>Second-price auction</th><td class="hl">✓ dominant</td><td class="hl">✓</td><td class="hl">✓</td><td>△ surplus to seller</td><td class="br">✗ collusion</td></tr><tr><th>GSP ad auction</th><td>△ equilibrium only</td><td class="hl">✓</td><td>△ bid × quality</td><td class="hl">✓</td><td>△ few-seller collusion</td></tr><tr><th>Deferred acceptance</th><td>△ proposers only</td><td class="hl">✓</td><td>△ stable, not optimal</td><td class="hl">✓ no money</td><td>△ capacity misreports</td></tr><tr><th>Referral bonus</th><td class="br">✗ self-referral</td><td class="hl">✓</td><td>△</td><td>△ pays for fake users</td><td class="br">✗ Sybil</td></tr></table>

### ③ The impossibility map: which wall you are hitting, and what to sacrifice on purpose

The most common argument in a design review is “why can't we have both A and B?” The answer is usually: there is a theorem. Laid out as a map, the theorems let you recognize which wall you are hitting:

- **Green–Laffont (1977) / Hurwicz (1975)**: in general quasi-linear environments, **efficiency + dominant-strategy IC + budget balance** cannot all hold. VCG takes the first two and drops the third — which is why the 20 dollars in gate four must be burned. Restoring budget balance means retreating to Bayesian IC (the AGV mechanism of 1979), and then participation can no longer be guaranteed.
- **Myerson–Satterthwaite (1983, [[myerson-satterthwaite|Stage 5.5]])**: one buyer, one seller, overlapping value distributions — **efficient trade + IC + voluntary participation + budget balance** cannot coexist. In the Chatterjee–Samuelson split-the-difference double auction with both values uniform on 0–100, trade happens only when the buyer's value exceeds the seller's cost by more than 25 — **roughly a quarter of efficient trades are forgone**, and that is among the best the theorem permits.
- **Gibbard–Satterthwaite (1973/1975, [[impossibility|Stage 5.4]])**: with three or more candidates, every non-dictatorial voting rule is manipulable. There is no strategy-proof voting; you can only choose which manipulation is hardest.
- **Roth (1982, [[gale-shapley|Stage 7.1]])**: no stable matching mechanism is strategy-proof for both sides. Deferred acceptance is strategy-proof for the proposing side and not for the receiving side — hospitals can misreport capacity.
- **Arrow (1951, [[impossibility|Stage 5.4]])**: no social ranking satisfies a handful of mild axioms. When you rank several objectives on line one, you are already making a dictatorial choice in Arrow's sense.

How to use it: find the line you are hitting, **deliberately** give up one property, and write it down: “This mechanism is not budget balanced; the annual deficit is roughly \(X\), subsidized by the platform, because we rank efficiency above revenue.” Saying that sentence is honesty. Not saying it is a mine with a delayed fuse.

### ④ The human and operational layer: simplicity, obviousness, fairness, transparency, transition, monitoring, law

Five theoretical gates passed, the mechanism is still not in production. The second checklist is for real people and operations.

**Simplicity.** The “explain it to a new user” test: one sentence, and they know what to do? “Bid what it's worth to you; you pay the second-highest bid” — yes. “Rank by bid times quality score; pay the next bid times the next quality score divided by your quality score” — no. That is why platforms bid on sellers' behalf.

**Obviousness.** Li's (2017) standard is stricter than strategy-proofness: participants should see that truth is optimal without reasoning about counterfactuals. The ascending auction is obvious; the sealed-bid second-price is not. When designing for humans, prefer the obvious implementation even when the theory says the two are equivalent.

**Defaults and framing ([[nudges|Stage 9.4]]).** Defaults are not neutral: automated bidding or manual? Opt in or opt out? Design the default as part of the mechanism, and accept the critics' reminder: a default is power, and it should be disclosed.

**Perceived fairness ([[fairness|Stage 9.1]]).** A theoretically optimal rule can be rejected because it looks unfair. A 3× surge multiplier in a blizzard is an efficient allocation and a public-relations disaster, so platforms cap it. “Different people pay different prices for the same item” invites complaints, so many platforms choose uniform-price auctions at a small cost in revenue.

**Transparency versus manipulability ([[rent-seeking|Stage 12.4]]).** Prat (2005) separates two kinds of transparency: disclosing **outcomes** is usually beneficial; disclosing **process or actions** can make agents distort behavior to look good. Publish the full ranking formula and sellers optimize for the formula, not for the user.

**Disputes and transition.** Who adjudicates errors? What about those who did well under the old rule (grandfathering)? Pilot one category or launch everywhere? The 1998 NRMP redesign succeeded largely because of its transition design ([[case-matching-reforms|Stage 15.5]]).

**Monitoring metrics ([[market-design-principles|Stage 7.4]]).** After launch, watch thickness (participant counts and retention), congestion (decision time, timeouts) and safety (are truth-tellers getting hurt?). Add a fourth: **IC violations visible in the data** — bid-shading patterns, truncated preference lists (the system allows 10 choices and applicants list 3), retaliatory reviews. These are the mechanism telling you which gate leaked.

**Law.** The checklist flags; it does not advise — nothing in this course is legal or investment advice. Three flags: antitrust ([[collusion-cartels|Stage 3.4]]: could the mechanism facilitate collusion?); consumer protection ([[nudges|Stage 9.4]]: nudges or dark patterns?); securities and gambling rules ([[token-governance|Stage 18.2]]: tokens, lotteries and points programs are specially regulated in many jurisdictions). Flag them and hand them to a lawyer.

### ⑤ Two complete walk-throughs: a sponsored-listing auction and an engineer allocation

**Walk-through A: a marketplace's sponsored-listing auction.**

- *Objective*: primary goal revenue; constraints are relevance (click-through at least 80% of organic ranking) and new-seller participation.
- *Types*: each seller's private value per click \(v\), unknown to the platform; the platform knows each seller's quality score \(q\) (historical click-through rate).
- *Messages*: a per-click bid \(b\).
- *Outcome function*: rank by \(b \times q\); position \(i\) pays \(b_{(i+1)} \times q_{(i+1)} / q_{(i)}\) — GSP with quality scores ([[ad-auctions|Stage 6.5]]).
- *Gate one, IC*: **not DSIC**. Three sellers with per-click values 10, 6 and 2; two slots with click rates 10 and 5 (equal quality scores). Bidding truthfully, the top seller pays 6 and gets 10 clicks: profit \((10 - 6) \times 10 = 40\). Bid 5 instead: drop to slot two, pay 2, get 5 clicks: profit \((10 - 2) \times 5 = 40\) — exactly indifferent; nudge a parameter and a profitable deviation appears. GSP has an equilibrium (Edelman–Ostrovsky–Schwarz 2007, Varian 2007), but truth is not it, and it is not obvious. Remedy: automated bidding for sellers who don't understand it — the platform does the equilibrium reasoning. An honest “partial.”
- *Gate two, IR*: the reserve sits near the platform's marginal cost, so no seller is forced to participate at a loss; new sellers' quality scores are cold-started at the category mean ([[platforms-as-designers|Stage 7.5]]). Pass.
- *Gate three, efficiency*: ranking by \(b \times q\) approximates ranking by \(v \times q\) in equilibrium — roughly efficient for total click value. Pass, but monitor.
- *Gate four, budget*: money flows from sellers to the platform; no deficit. Pass.
- *Gate five, robustness*: distribution swap — GSP needs no prior; fine. Collusion — **in a thin category with three sellers, rotating bids can drive payments to the reserve**; red, remedy a higher category reserve plus bid-rotation monitoring. Sybils — click fraud can raise rivals' costs or inflate one's own quality score; red, remedy click-fraud detection (itself a game, [[attention-auctions|Stage 17.3]]). Humans — manual bidders make systematic errors; remedy default automated bidding.
- *Trade-offs chosen*: give up DSIC for a simpler payment rule and higher equilibrium revenue (Google's choice, [[case-google-ads|Stage 15.4]]); accept collusion risk in thin categories, backstopped by reserves and monitoring.

**Walk-through B: an internal engineer allocation.** A 200-person company reorganizes every six months; five teams share twelve mobile engineers.

- *Objective*: primary goal efficiency (the right people in the right places); constraints are fairness (engineers cannot be “traded”) and stability (no private swaps afterwards).
- *Types*: each team's value for each engineer; each engineer's preference over teams.
- *Messages*: engineers submit a ranking of teams; teams submit a ranking of engineers plus a capacity.
- *Outcome function*: engineer-proposing deferred acceptance ([[gale-shapley|Stage 7.1]]) with team quotas.
- *Gate one, IC*: strategy-proof for engineers (Dubins–Freedman 1981, Roth 1982) — **the reason for choosing the proposing-side version**; not for teams, whose managers can misreport capacity or rankings. Partial, deliberately: protect the side with less information and bargaining power.
- *Gate two, IR*: engineers can rank “stay on my current team,” so nobody is forcibly moved. Pass.
- *Gate three, efficiency*: stable but possibly not Pareto optimal ([[school-choice|Stage 7.2]]): two engineers each get their second choice, a swap would give each their first, but it makes some team worse off, so DA won't do it. Partial, deliberately: a little efficiency for stability.
- *Gate four, budget*: no money, so balanced by construction. Pass.
- *Gate five, robustness*: collusion and capacity misreports — managers swapping rankings to lock in a hire, or under-reporting capacity to manufacture scarcity; remedy: capacities certified by HR. Humans — engineers truncating lists to two choices; remedy: say clearly that a full list cannot hurt, and monitor truncation. Time — run twice a year, managers learn to game capacities, so capacities must be exogenous.
- *Trade-offs chosen*: give up strategy-proofness for teams in exchange for stability and strategy-proofness for engineers; give up Pareto optimality in exchange for “no private swaps afterwards.”

What the walk-throughs share: **every gate gets an explicit “pass / partial / fail + reason + remedy,”** never a “should be fine.”

### ⑥ The one-page checklist: using it in a design review, and red-teaming with an algorithm

Compressed to one page for the design review:

> **Definition**: objective + ranking | types + how well the distribution is known | messages | outcome function | what happens if everyone tells the truth?
> **Gate one, IC**: what is the most profitable lie? How much does it earn? Dominant / Bayesian / manipulable? Obvious?
> **Gate two, IR**: which type is most likely to leave? What is their outside option?
> **Gate three, efficiency**: realized welfare / first-best = ? Is the loss deliberate? In exchange for what?
> **Gate four, budget**: expected sum of transfers = ? Who fills a deficit? Where does a surplus go?
> **Gate five, robustness**: distribution swap / collusion / Sybils / bounded rationality / learning / computation.
> **The wall**: which impossibility theorem are you hitting? Which property are you giving up on purpose? Document it.
> **Human layer**: one sentence? Obvious? What is the default? Perceived fairness? What is disclosed?
> **Operational layer**: disputes / transition / three metrics + IC-violation signals / legal flags.
> **Red team**: let an optimizer (or an LLM agent) run ten thousand times looking for holes before launch.

The review protocol: the designer fills the page first; reviewers do one thing — find any cell that says “pass” without a number, and demand the number. **A “pass” without a number is a gate that was never checked.** The demo's audit tool works the same way: it doesn't say whether the mechanism is good; it computes the five numbers and puts them in front of you. When the page is full, go to [[experiments-ab|Stage 16.4]] and experiment before you deploy.

Finally, the AI-era change. When participants are algorithms ([[ai-agents-players|Stage 19.1]]), gate one shifts from “would a human think of this lie?” to “**can an optimizer find a profitable deviation?**” A human may never compute the 40-versus-40 indifference point in GSP; an autobidder will, daily. In the compute and LLM ad auctions of [[compute-llm-auctions|Stage 19.3]], the bidders are themselves models. So the checklist gains a step: **red-team with an algorithm**. Write a hill-climbing or reinforcement-learning agent and let it search your mechanism for the best reporting strategy; if it beats truth-telling by a meaningful margin, your IC exists only on paper. The reverse holds too: the obviousness of [[behavioral-mechanism-design|Stage 13.2]] was built for humans and can be relaxed for algorithms; but collusion and Sybil tests must be **tightened**, because algorithmic collusion needs no meeting ([[collusion-cartels|Stage 3.4]]). The skeleton is unchanged; the pass threshold in each cell moves with the participants' capabilities.

## @analogy
Think of the mechanism-design checklist as a pre-flight checklist. A pilot does not run it because she cannot fly; the more skilled the pilot, the more she relies on it, because what it guards against is the confidence skill produces. Every item is an action with a number: flaps to this many degrees, this much fuel, this weight distribution — never “the flaps are probably fine.”

The five gates work the same way. “Incentive compatible” is not an adjective; it is an action — pick a participant, try every lie, report how much the best one earns. “Budget balanced” is not a hope; it is a number — the expected sum of transfers, and if it is positive who keeps it, if negative who pays.

The checklist has a second function: it tells you before take-off what **cannot come along today**. An aircraft has a maximum take-off weight; a mechanism has impossibility theorems — efficiency, dominant-strategy IC and budget balance cannot all board, and one stays behind. Which one is decided by the route (the objective), not the checklist; but the checklist makes you write the one left behind on the manifest, rather than stuffing it in a suitcase and pretending not to notice.

And the checklist does not expire when an autopilot replaces the pilot. An autopilot never forgets the flaps, but it finds the gap in every rule with a precision no human would. So one more line: before take-off, let another autopilot try to crash the plane in the simulator.

## @misconceptions
- **“A good mechanism passes all five gates.”** — Green–Laffont, Myerson–Satterthwaite, Gibbard–Satterthwaite and Roth each prove that certain combinations cannot coexist. The second-price auction's surplus goes to the seller, VCG's surplus must be burned, deferred acceptance is strategy-proof for only one side — these are failures required by theorems, not designer errors. The checklist exists so that you **choose** where to fail and state why, not so that you pretend every light is green.
- **“Incentive compatibility means ‘nobody wants to lie’ — you can check it by intuition.”** — IC is a number: how much the most profitable lie earns over the truth. Bidding 40 with a value of 80 in a first-price auction earns 32; truthful and shaded bids are exactly indifferent in the GSP example; splitting into four identities in quadratic funding earns 300 extra. None of these is visible to intuition. Enumerate the deviations and compute each one. A “pass” with no number is a gate that was never checked.
- **“An efficiency loss means the mechanism is wrong.”** — Efficiency is one of five objectives, not the only one. A reserve price deliberately gives up 25% of efficiency for revenue ([[optimal-auctions|Stage 6.3]]); a screening menu deliberately degrades the low type's quality so the high type won't imitate it ([[screening|Stage 4.3]]); deferred acceptance deliberately gives up Pareto optimality for stability. The error is not sacrificing efficiency; it is **not knowing** you are sacrificing it, or not saying so.
- **“If it is strategy-proof in theory, real people won't manipulate it.”** — The sealed-bid second-price auction is dominant-strategy incentive compatible, yet a substantial share of lab subjects bid above their values; deferred acceptance is strategy-proof for applicants, yet applicants still truncate their lists. Li's (2017) obvious strategy-proofness exists for exactly this reason: the rule must be visibly strategy-proof to someone who does not reason about counterfactuals. For humans, prefer the obvious implementation of the same allocation rule (an ascending auction over a sealed second-price one).
- **“Once the participants are algorithms, the behavioral layer can be skipped.”** — Only half of it. Algorithms do not need obviousness, but they find the gaps in IC with a precision no human matches, and they collude without a meeting ([[ai-agents-players|Stage 19.1]]). So when the participants are algorithms, relax obviousness, tighten IC, collusion and Sybil, and add a “red-team with an optimizer” step: let an agent search your mechanism for the best reporting strategy and measure how much it beats the truth.

## @quiz
1. First-price sealed-bid auction, two bidders with values independent and uniform on 0–100, rival bidding half her value in equilibrium. Your value is 80. Using the “how much does the best lie earn” test for IC, what do you find?
   - [ ] 0, because the first-price auction is dominant-strategy incentive compatible
   - [ ] About 80: bidding truthfully always loses
   - [x] About 32: bidding 40 wins with probability 0.8 for a profit of \(0.8 \times 40 = 32\), while bidding 80 earns 0
   - [ ] It cannot be computed because the rival's strategy is unknown
   > The rival's bid is uniform on 0–50, so a bid \(b \le 50\) wins with probability \(b/50\). Profit \((80 - b) \times b/50\) peaks at \(b = 40\), giving 32; bidding 80 always wins but pays 80, for a profit of 0. **The lie earns 32**, so first-price is not DSIC — it is only Bayesian incentive compatible in the equilibrium where everyone shades to half.

2. Three residents decide whether to build a road; after splitting the cost, their net values are +120, +40 and −60. Under the Clarke pivot rule, who pays what — and can the money be refunded to the three?
   - [x] A pays 20, B and C pay 0; the 20 cannot be refunded to any of them without breaking incentive compatibility
   - [ ] Each pays 20; it can be refunded equally
   - [ ] C pays 60 because he opposed the road
   - [ ] Nobody pays, because the sum is positive
   > Remove A and the rest sum to \(40 - 60 = -20\), so the road would not be built — A is pivotal and pays the harm he imposes, 20. Removing B or C changes nothing, so they pay 0. Refunding the surplus to any participant changes their reporting incentives, so it must be burned or given to an outsider. This is **Green–Laffont**: efficiency + DSIC + budget balance cannot coexist.

3. In quadratic funding, a donor gives 100. If she splits it into 4 identities giving 25 each, the matching base \(\bigl(\sum \sqrt{\text{contribution}}\bigr)^{2}\) changes from what to what — and which gate of the checklist is this?
   - [ ] From 100 to 100, unchanged; the efficiency gate
   - [ ] From 100 to 200; the participation gate
   - [ ] From 100 to 400; the budget gate
   - [x] From 100 to 400; the Sybil / false-name sub-test of the robustness gate
   > \((\sqrt{100})^{2} = 100\); \((4 \times \sqrt{25})^{2} = 20^{2} = 400\), so 300 more. One person gaining by registering several identities is a **Sybil attack** — a sub-test of the robustness gate ([[dao-sybil|Stage 18.4]]). Quadratic funding's efficiency properties are beautiful, but all of them rest on the assumption of one person, one identity.

4. A company allocates engineers using engineer-proposing deferred acceptance. Which statement describes this choice correctly?
   - [ ] Strategy-proof for both engineers and teams; all five gates green
   - [x] Strategy-proof for engineers but not for teams; stable but possibly not Pareto optimal — both are deliberate trade-offs
   - [ ] Strategy-proof for teams but not for engineers, so engineers' list truncation must be monitored
   - [ ] Unstable, because teams can misreport capacity
   > Roth (1982) proved that no stable matching mechanism is strategy-proof for both sides; proposer-side DA is strategy-proof for proposers (Dubins–Freedman 1981) and not for receivers — managers can misreport capacity, so capacities should be set exogenously. DA is stable but may not be Pareto optimal ([[school-choice|Stage 7.2]]). The checklist requires both to be **written down as deliberate trade-offs**, not disguised as green lights.

5. In a design review, a mechanism's scorecard says “pass” on gate three (efficiency) with no number attached. According to this lesson, what should the reviewer do?
   - [ ] Accept it — efficiency is a theoretical property and needs no number
   - [ ] Skip efficiency and move on to the budget gate
   - [ ] Require the mechanism be changed to VCG, since VCG is always efficient
   - [x] Demand the number: simulate draws, report realized welfare / first-best as a percentage, and state whether any loss is deliberate and what it buys
   > **A “pass” without a number is a gate that was never checked.** The efficiency test is realized welfare divided by first-best — for instance, a single-buyer auction with a reserve of 50 runs at 75%, and the loss must be documented as deliberate (it buys 25 in revenue). Switching to VCG merely pushes the problem to the budget gate; it is not an answer.

## @further
- [Roger Myerson, 2007 Nobel lecture “Perspectives on Mechanism Design in Economic Theory” — the originator of the revelation principle surveys the constraints himself](https://www.nobelprize.org/prizes/economic-sciences/2007/myerson/lecture/)
- [Shengwu Li (2017), “Obviously Strategy-Proof Mechanisms”, AER — the stricter-than-strategy-proof standard for designing for real people](https://www.aeaweb.org/articles?id=10.1257/aer.20160425)
- [Myerson & Satterthwaite (1983), “Efficient Mechanisms for Bilateral Trading”, JET — the original proof that efficiency + IC + IR + budget balance cannot coexist](https://doi.org/10.1016/0022-0531(83)90048-0)
- [Alvin Roth (2002), “The Economist as Engineer”, Econometrica — the methodological manifesto for treating mechanism design as an engineering discipline](https://doi.org/10.1111/1468-0262.00335)
- [Andrea Prat (2005), “The Wrong Kind of Transparency”, AER — why disclosing outcomes and disclosing actions have opposite effects](https://www.aeaweb.org/articles?id=10.1257/0002828054201297)
