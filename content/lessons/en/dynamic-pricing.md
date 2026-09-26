---
id: dynamic-pricing
prereqs: price-discrimination, fairness, collusion-cartels, platforms-as-designers
demo: algorithmic-pricing-arena
---

# Dynamic & Algorithmic Pricing: Surge, Fairness Perceptions & Tacit Collusion

## @hook
The ride home in a rainstorm costs 2.1×, the concert ticket went up $40 while you refreshed the page, the gas station changed its price ten times today. These are all **the same tool**: letting price move with time, demand and rivals. Economics says it is the fastest route to a cleared market (30% more cars, seats sold to the people who need them most). Behavioral economics says it is the surest way to enrage customers (the snow shovel that went up after the storm — 82% called it unfair). And antitrust law is facing something new: two pricing algorithms that never “talked,” armed only with memory and punishment, **taught themselves to run a cartel**. This lesson uses [[collusion-cartels|Stage 3.4]], 9.1 and 11.3 together to answer when to price dynamically, how to frame it, and how not to collude with a rival by accident.

## @intuition
Three true stories.

**Scene one: Sydney, 15 December 2014.** A hostage situation unfolds downtown and people scramble to leave. Uber's algorithm sees demand spike and drivers scarce, and pushes prices to 4×. Within half an hour social media is on fire — “profiting from a tragedy.” Uber apologizes, refunds and makes the zone free. **The algorithm got every equation right and made a mistake any child could see.**

**Scene two: Madison Square Garden, 21 March 2015.** An Ariana Grande concert lets out and twenty thousand people want a ride. Surge works as designed: the multiplier rises to about 1.8×, drivers stream in, and **waits barely move while completion stays near 100%**. Two months earlier, on New Year's Eve, the surge system had failed for 26 minutes — prices stayed flat, waits exploded, and the share of requests that got a car fell to roughly three-quarters. Hall, Kendrick and Nosko put the two nights side by side in 2015: **surge is not a grab; it moves cars to where they are needed and gives them to the riders who need them most.**

**Scene three: German gas stations, 2017.** Nobody met, nobody phoned. Stations simply handed pricing to software. Assad, Clark, Ershov and Xu (2024) found that in two-station markets, once *both* adopted algorithmic pricing, **margins rose by roughly 28%**. The programs never conferred. Each just learned the same lesson — a cut gets matched instantly, so hold prices high together.

Three scenes, three themes: **efficiency, fairness, collusion**. One tool, three verdicts.

First, letting price move is almost always right on the economics. [[market-design-principles|Stage 7.4]] gave you Roth's **thickness** principle. A market whose price cannot move must ration a demand shock by queue and by luck; one whose price can move pulls supply in (the driver who stays out one more hour — [[gig-incentives|Stage 17.4]]) and allocates it to the people who value it most. Cohen and coauthors (2016) estimated that in four large US cities alone, Uber generated roughly $2.9 billion of consumer surplus in 2015 — an estimate only possible *because* surge makes prices jump discretely.

Second, letting price move is often wrong on the psychology. [[fairness|Stage 9.1]] introduced Kahneman, Knetsch and Thaler's 1986 **dual entitlement**: customers feel entitled to the **reference price**, firms to their **reference profit**. Raise a snow shovel from $15 to $20 after a blizzard and 82% call it unfair. Sydney's 4× was that shovel. Everything Uber did afterwards — caps, upfront fares, hiding “2.1×,” paying drivers bonuses instead of charging riders multiples — applies [[framing-mental-accounting|Stage 8.3]]'s framing: **same money, different words, different sense of fairness.**

Third, letting an *algorithm* move the price puts you in a part of antitrust law with no map. [[collusion-cartels|Stage 3.4]] explained why cartels are hard to hold together: too many members, too little patience, too slow to detect and punish cheating. Algorithms flip every condition: they play every minute (\(\delta\) near 1), see every posted price (perfect monitoring), retaliate next period (zero lag). Calvano, Calzolari, Denicolò and Pastorello showed in the 2020 AER that two Q-learning pricing bots in a repeated Bertrand game, with no communication whatsoever, learn prices well above Nash — and **punish a rival's price cut, then forgive**. They rediscovered [[folk-theorem|Stage 3.1]]'s folk theorem. The problem: Section 1 of the Sherman Act requires an “agreement,” and nobody signed anything.

**In this lesson we break it into six pieces:**

- **① Surge pricing: the economics of market clearing, and the fairness wall it hits**
- **② The dynamic-pricing family: airline revenue management, tickets, retail repricing and the customer who waits**
- **③ Algorithmic collusion: how Q-learning bots find the folk theorem on their own**
- **④ Should the platform set the price? Centralized, decentralized and hybrid designs**
- **⑤ The founder's playbook: when to use it, how to frame it, how to test it, how to stay clear of collusion**
- **⑥ The AI era: pricing agents that read the news, machine bargaining and the consumer's counter-move**

## @mechanics
### ① Surge pricing: the economics of market clearing, and the fairness wall it hits

The smallest possible model. In normal hours 100 riders request a car and 100 drivers are online, the base fare is $20, supply equals demand. Now demand doubles — a storm — to 200 requests per hour.

**If the price cannot move.** Supply is still 100 cars and 200 people want one. Whoever tapped first gets a car — nothing to do with who needs it most. This is the **congestion** of [[market-design-principles|Stage 7.4]]: a market that has not cleared, rationing by queue.

**If the price can move.** Let \(m\) be the multiplier. Suppose demand falls linearly, \(D(m) = 200 \times (1.4 - 0.4m)\) (nobody requests at 3.5×), and supply rises, \(S(m) = 50 + 50m\) (at 2× drivers online go from 100 to 150 — Chen and Sheldon (2016) showed with Uber's data that drivers really do extend hours in surge, with a supply elasticity around 0.5). Set \(D = S\):

$$
\begin{aligned}
200(1.4 - 0.4m) &= 50 + 50m\\
280 - 80m &= 50 + 50m\\
m^{*} &= 230 / 130 \approx 1.77
\end{aligned}
$$

The market clears at roughly 1.8×, with \(50 + 50 \times 1.77 \approx\) **138 rides** — 38% more than with a frozen price — and those rides go to the riders with the highest willingness to pay: the person catching a flight, the parent with a sick child. The 1.8× on the Ariana Grande night was not a coincidence. It was the intersection of two curves.

**The steelman for efficiency.** With a frozen price you imagine you have “saved” half the riders money; what you have done is leave them in the rain together. **A queue is also a price — paid in time, and paid to nobody.** No driver stays out an extra hour because you waited twenty more minutes. Surge converts a time cost into a money cost, and money at least becomes driver income, which becomes more cars. Cohen, Hahn, Hall, Levitt and Metcalfe (2016) used the jumps in the multiplier at rounding thresholds to identify demand: about $2.9 billion of consumer surplus in four cities in 2015.

**The steelman for fairness.** Switch lenses. Kahneman, Knetsch and Thaler's dual entitlement ([[fairness|Stage 9.1]]) is not a claim that people fail to understand economics. It is an **empirical regularity**: people treat past terms of trade as an entitlement. A firm may raise prices to **protect its reference profit** (costs went up — most accept it) but not to **exploit the customer's circumstances** (demand went up — most object). In the shovel study 82% called the post-blizzard increase unfair, while a cost pass-through drew objections from only about one in five. Surge lands **squarely in the exploitation cell**: your costs did not change; my circumstances did. Sydney's 4× said “we know you have no way out.” And fairness has equilibrium consequences — in [[fairness|Stage 9.1]]'s ultimatum game people burn their own money to punish. Riders punish by deleting the app, leaking screenshots and lobbying (after 2015 several jurisdictions capped emergency multipliers), at a cost that routinely exceeds whatever the surge collected.

**The design response.** Every step Uber took between 2014 and 2018 reads as mechanism design balancing efficiency against fairness:

- **Caps.** Multiplier ceilings during emergencies (a 2014 agreement with the New York Attorney General, then rolled out widely) — a little less clearing, and the most offensive numbers deleted.
- **Reframe ([[framing-mental-accounting|Stage 8.3]]).** In 2016 Uber introduced **upfront pricing** and removed “2.1×” from the rider's screen, showing only a total. Same arithmetic, but a multiplier is a glaring fairness-violation signal and “$38 total” is not.
- **Move the incentive to the supply side.** Show riders “estimated wait 12 min” rather than “1.8×”; pay drivers **surge bonuses** (after 2018, fixed dollar add-ons). “Riders are overcharged” becomes “drivers are paid extra” — same pocket, different story ([[gig-incentives|Stage 17.4]]).
- **Explain the mechanism.** “Prices are higher to bring more drivers to your area” reframes exploitation as protection.

The honest caveat: hiding the multiplier reduced resentment and also **transparency** — drivers no longer see what the rider paid, and [[gig-incentives|Stage 17.4]]'s dispute over opaque take rates grows out of this. Mechanism design solved one fairness problem and manufactured another.

### ② The dynamic-pricing family: airline revenue management, tickets, retail repricing and the customer who waits

Surge is the youngest member of a family whose patriarch is the airline industry.

**Littlewood's two-fare rule (1972).** An aircraft has 150 seats, an early discount fare of $150 and a late full fare of $400. How many seats should you **protect** for the late full-fare passengers? Littlewood: accept a discount booking as long as **\(\text{discount fare} \ge \text{full fare} \times P(\text{full-fare demand exceeds the seats protected})\)**. Protect \(y\) seats until \(P(D_{\text{full}} > y) = 150/400 = 0.375\). If full-fare demand is normal with mean 40 and standard deviation 10, \(z \approx 0.32\): **protect about 43 seats**, sell up to 107 at the discount. This is [[price-discrimination|Stage 11.3]]'s second-degree price discrimination (separating passengers by self-selected features like booking early) plus one **inventory constraint**. Belobaba (1989) extended it to many fare classes as EMSR; every airline and hotel runs its descendants. The price is **recomputed continuously** as inventory and time run down, and at departure an empty seat is worth zero: **time-perishable inventory** is the most defensible setting for dynamic pricing.

**Tickets.** Concert seats have the identical structure and a much higher fairness wall. Ticketmaster moved Bruce Springsteen's 2022 tour to “demand-based” pricing and some seats were reported at $4,000–5,000; in 2024 UK prices for the Oasis reunion reportedly doubled in the queue, prompting a Competition and Markets Authority inquiry. Economically this is an airline seat. Behaviorally it is not: fans treat a “reasonable” ticket price as an **entitlement**; air travelers long ago accepted that the next seat may have cost half. **Same mechanism, different reference point, opposite reaction** — [[behavioral-pricing|Stage 17.5]] returns to this.

**Retail repricing.** Amazon reportedly changes millions of prices a day, and third-party repricers track rivals every few minutes — “dynamic” here means responding to **competitors**, which opens part ③.

**The customer who waits, and the Coase conjecture.** Dynamic pricing has an old enemy from [[price-discrimination|Stage 11.3]]. Coase (1972) observed that a durable-goods monopolist who cannot commit not to cut prices will find customers waiting, and waiting depresses today's price; Su (2007) formalized the strategic-customer problem. A two-period skimming example (part ⑤ works the full version): 100 customers, values uniform on 0–100. If everyone is myopic, the optimal plan is $66.7 then $33.3, profit 3,333 — 33% above the single-price 2,500. Let 40% of customers **do the arithmetic** (“it will be cheaper next period”) and the same prices earn about 2,889. The best response is not to abandon skimming but to **shrink the markdown**: $70.5 then $41, profit 2,941. **The more strategic customers, the flatter the optimal price path.** This is also the commitment value of a price guarantee — [[chicken-commitment|Stage 2.3]]'s steering wheel out the window, a credible promise that removes the reason to wait.

**Personalized pricing and the legal boundary.** First-degree discrimination — everyone pays their own willingness to pay ([[price-discrimination|Stage 11.3]]) — is now implementable through device type, browsing history and location, which pushes it to the edge of the law. The Robinson–Patman Act of 1936 covers business buyers; personalized consumer pricing is mostly legal in the US unless it tracks a protected characteristic. But in July 2024 the FTC opened a “surveillance pricing” inquiry with 6(b) orders to eight companies, and since 2022 EU rules require disclosure of automated personalized prices. **Moving price with time and inventory is broadly safe; moving price with *who you are* is under scrutiny.**

### ③ Algorithmic collusion: how Q-learning bots find the folk theorem on their own

Recall [[collusion-cartels|Stage 3.4]]'s table of collusion conditions: the **discount factor \(\delta\)**, the **number of firms**, the **clarity of monitoring**, the **speed of punishment**, the **stability of demand**. Human cartels lose on every line — OPEC meets quarterly.

**Algorithms flip every line.** A repricer moves every minute; a year is half a million periods, and even at a 10% annual discount rate the per-period \(\delta\) is 0.9999…. Rivals' prices are posted, so monitoring is perfect; retaliation comes next period. [[folk-theorem|Stage 3.1]]'s condition \(\delta \ge (\pi_{\text{deviate}} - \pi_{\text{collude}})/(\pi_{\text{deviate}} - \pi_{\text{Nash}})\) is met trivially.

**With numbers.** Two firms, demand \(q_i = 44 - 2p_i + p_j\), unit cost 8 — [[oligopoly-models|Stage 11.1]]'s differentiated Bertrand:

- **Nash equilibrium.** First-order condition \(44 - 4p + p + 16 = 0\) gives \(p_N = 20\); each sells 24 units, profit \(12 \times 24 =\) **288**.
- **Joint monopoly.** Maximize \((p - 8)(44 - p)\) together: \(p_M = 26\), each sells 18, profit \(18 \times 18 =\) **324**.
- **Deviation.** With the rival holding at 26, I maximize \((p - 8)(70 - 2p)\): \(p_D = 21.5\), I sell 27, profit \(13.5 \times 27 =\) **364.5**.

Grim trigger sustains collusion if \(\delta \ge (364.5 - 324)/(364.5 - 288) = 40.5/76.5 \approx\) **0.53**. For managers who meet quarterly, that is a stretch. For an algorithm acting every minute, \(\delta\) exceeds 0.99: **the collusion condition is a door standing wide open**.

**The Calvano et al. (2020) experiment.** Two (later three and four) Q-learning agents price in a repeated Bertrand game. Each knows only a grid of 15 prices, last period's prices (its **memory**) and its own profit. No communication, no model of the opponent — just trial and error updating a Q-table: “in this state, this price is worth this much over the long run.” The results:

- Prices settle between Nash and monopoly, **closing roughly seventy to ninety percent of the profit gap** between them.
- The **mechanism** is what matters. The authors force one agent to cut price for a single period; the other cuts next period as punishment, and within a few periods both climb back to the collusive price. That is not “both happened to price high.” That is **a strategy with punishment** — a finite-memory cousin of tit for tat ([[tit-for-tat|Stage 3.2]]). The algorithm never read the folk theorem. It found it.
- Remove memory (agents cannot see last period's prices) and punishment cannot be conditioned on anything, so prices fall back toward Nash. **The ingredient of collusion is not communication. It is memory.**

**From simulation to the field.** Assad, Clark, Ershov and Xu (2024, JPE) used high-frequency German gas-station prices and dated the adoption of pricing software around 2017. In duopoly markets, margins rose roughly 28% once *both* stations adopted and did not change significantly when only one did — exactly what “collusion needs both sides to have memory and fast reaction” predicts. It is the strongest field evidence to date — and one market, one product, one country.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The deviation test: price paths of two Q-learning pricing agents (stylized)</text><line x1="60" y1="250" x2="610" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="60" y1="250" x2="60" y2="40" stroke="var(--line)" stroke-width="1.5"/><text x="610" y="270" text-anchor="end" font-size="11" fill="var(--muted)">period →</text><line x1="60" y1="70" x2="610" y2="70" stroke="var(--green)" stroke-width="1" stroke-dasharray="5 4"/><text x="606" y="64" text-anchor="end" font-size="10.5" fill="var(--green)">monopoly price 26</text><line x1="60" y1="220" x2="610" y2="220" stroke="var(--red)" stroke-width="1" stroke-dasharray="5 4"/><text x="606" y="236" text-anchor="end" font-size="10.5" fill="var(--red)">Nash price 20</text><polyline points="60,120 110,120 160,120 210,120 260,120 310,220 360,145 410,120 460,120 510,120 560,120 610,120" fill="none" stroke="var(--orange)" stroke-width="2.5"/><polyline points="60,126 110,126 160,126 210,126 260,126 310,126 360,245 410,160 460,126 510,126 560,126 610,126" fill="none" stroke="var(--blue)" stroke-width="2.5"/><circle cx="310" cy="220" r="6" fill="var(--orange)"/><text x="310" y="205" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">A is forced down to 20</text><circle cx="360" cy="245" r="6" fill="var(--blue)"/><text x="372" y="262" text-anchor="start" font-size="10.5" fill="var(--blue)">B punishes next period: 19</text><text x="470" y="105" text-anchor="middle" font-size="10.5" fill="var(--muted)">both back near 23 within two periods</text><text x="70" y="100" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">converged price ≈ 23 (between Nash and monopoly)</text></svg><figcaption>A stylized redrawing of Calvano et al.'s deviation test: A is forced to cut for one period, B cuts even lower the next, and both climb back to the collusive level. Punish-and-recover is exactly the strategy Stage 3.1's folk theorem describes.</figcaption></figure>

**RealPage and the hub and spoke.** The first real cases had a different structure. RealPage sells “recommended rents” to a large share of US landlords, and its algorithm ingests each landlord's **non-public** lease and vacancy data (ProPublica, 2022). In August 2024 the Department of Justice and several states sued RealPage for using its algorithm to coordinate landlords' prices; in late 2025 the parties reportedly reached a proposed settlement limiting the use of competitors' non-public data. That is not Calvano-style tacit collusion. It is [[collusion-cartels|Stage 3.4]]'s **hub-and-spoke** conspiracy: the spokes (landlords) have no agreement among themselves, but all feed private information to one hub, which then “recommends.” The Apple e-books case (2013) rested on the same theory.

**The legal puzzle.** Section 1 of the Sherman Act requires an **agreement**. Two Calvano-style algorithms never communicate; their owners may not know they are “punishing” anyone. Harrington (2018) asked: when autonomous agents learn to collude, who is liable? Ezrachi and Stucke's *Virtual Competition* (2016) sorts the cases into four: the **messenger** (humans collude, algorithms execute — plainly illegal), the **hub and spoke** (RealPage-type — actionable), the **predictable agent** (similar algorithms, converging outcomes) and the **digital eye** (autonomous tacit collusion). The further down the list, the less purchase current law has. **[[ai-agents-players|Stage 19.1]] takes this head-on: when the players are algorithms, the solution of the game does not change, but the legal subject does.**

**Honest limits.** Calvano's results depend on the learning rule — Q-learning, slowly decaying exploration, hundreds of thousands of periods; most real repricers are simple rules (“undercut the lowest rival by 1%”) that never learn to punish. Field evidence is thin, and gasoline is an extreme case — homogeneous, posted, high-frequency. And prices above Nash are not proof of collusion; differentiation, capacity and search costs explain part of any gap. Are algorithms **more prone** to tacit collusion than people? Theory says yes. Evidence says probably.

### ④ Should the platform set the price? Centralized, decentralized and hybrid designs

If you run a platform — Amazon, DoorDash, an app store — you face a design choice: **do you set prices (centralized), or do sellers (decentralized)?**

**Centralized pricing (the Uber model, [[platforms-as-designers|Stage 7.5]]).** The platform sees the whole market, so it can **internalize network effects** — in [[platform-competition|Stage 11.4]]'s two-sided market the price on one side changes participation on the other, and only the platform can optimize both. It enforces fairness constraints uniformly and eliminates algorithmic collusion outright (one price-setter — though it may price like a monopolist). The cost is [[hayek-critique|Stage 13.3]]'s **Hayekian knowledge problem**: a restaurant knows its kitchen is idle on Tuesdays and could discount; DoorDash does not.

**Decentralized pricing (the Amazon model).** Sellers price, the platform provides the stage. Information is used fully, but two risks appear: part ③'s algorithmic collusion — sellers' repricers watching each other — and **Sybil sellers** ([[dao-sybil|Stage 18.4]]), one operator running ten storefronts that appear to compete.

**Hybrid designs.** Real platforms live in between:

- **Price ceilings.** Amazon's “fair pricing policy” bans prices “significantly higher than recent prices” — a centralized fairness constraint over decentralized pricing.
- **The Buy Box as a mechanism.** The default “buy” button goes to one seller, chosen on price, delivery and ratings ([[reputation-systems|Stage 17.1]]) — a **continuous auction** in the spirit of [[ad-auctions|Stage 6.5]] that gives repricers an explicit objective, win the Buy Box, and pushes competition toward Bertrand.
- **Most-favored-nation clauses.** “Your price here may not exceed your price anywhere else.” It looks consumer-friendly, but [[collusion-cartels|Stage 3.4]] classified it as a **facilitating practice**: it kills the incentive to discount elsewhere and lets the platform raise its take rate without fear. The Apple e-books case (2013) and Amazon's dropped price-parity clauses (EU 2013, US 2019) were its antitrust consequences.

On [[mechanism-checklist|Stage 16.3]]'s checklist: centralized pricing is strong on **controllability**, weak on **information**; decentralized is the reverse, and weak on **robustness** to collusion and Sybils. Early platforms usually need centralization (both sides are thin at the cold start); mature ones can devolve pricing while adding ceilings, audits and anti-Sybil enforcement.

### ⑤ The founder's playbook: when to use it, how to frame it, how to test it, how to stay clear of collusion

Compress the four parts into a checklist. (Frameworks and history only — **not investment or legal advice**.)

**When should you price dynamically?** When three conditions hold:

1. **Capacity-constrained, time-perishable inventory** — seats, rooms, shows, delivery capacity, compute slots. Software subscriptions and long-tail e-commerce **fail** this test: nothing perishes, and a moving price only creates distrust.
2. **Measurable demand** — enough history to estimate a demand curve. Littlewood's rule needs a distribution.
3. **Low fairness salience** — air travelers do not treat the base price as an entitlement; concert fans do; riders in a storm very much do. Apply dual entitlement ([[fairness|Stage 9.1]]): does your increase protect a reference profit (your costs changed) or exploit circumstances (theirs did)?

**How do you frame it?** Three rules from [[framing-mental-accounting|Stage 8.3]]:

- **Discount down from a high anchor rather than surcharge up from a base.** “List $400, early-bird $150” and “base $150, late booking +$250” are the same table; the first is a gain, the second a loss, and [[prospect-theory|Stage 8.2]]'s loss aversion makes the loss hurt about twice as much.
- **Cap it, and say so.** “Never more than 2×” is itself a fairness signal.
- **Explain the mechanism.** “Prices are higher to bring more drivers near you.”

**How do you test it?** [[experiments-ab|Stage 16.4]]'s A/B pitfalls plus one more: **user-level randomization contaminates the result** — if half the riders in a city see 1.5× and half see 1×, supply is shared, and you measure cars shifted between groups, not pricing. Use **market-level randomization** by city or time block (Uber's “switchback” experiments) and compare completion, supply response, retention and complaints.

**How do you avoid collusion liability?** Four principles (get counsel — this only marks the minefield):

1. **Never share a pricing algorithm or pricing data with competitors.** A third-party tool serving you and your rivals on everyone's non-public data is the RealPage structure.
2. **Condition your algorithm on public information only, and document it.** Posted prices, not anyone's private data — the clearest line in current law.
3. **Audit whether your algorithm is learning to punish.** With memory, a reward and a repeated game, it may find the folk theorem. Run part ③'s deviation test: when a rival cuts, does your system *follow*, or *over-punish and recover*?
4. **The investor's lens.** Margin expansion from algorithmic pricing is real (about 28% at German gas stations) and **regulatorily fragile** — one complaint or new rule can erase it. Ask what the engine conditions on, whose data it uses and whether it punishes.

**A worked two-period example.** You are launching a hardware product: 100 potential buyers, values uniform on 0–100, two selling periods. The single-price optimum is $50 for 2,500.

- **Everyone myopic.** Period one at $66.7 sells to the 33 buyers valued at 66.7 or more (2,222); period two at $33.3 sells to the next 33 (1,111). Total **3,333**, 33% above one price.
- **40% strategic** (they discount next period's surplus by 0.8, so they wait when \(v - p_1 < 0.8(v - p_2)\)). Keep $66.7/$33.3 and every strategic high-value buyer waits; profit drops to 2,889. The best response is **$70.5 then $41**: period one sells only to myopic high-value buyers (about 18), period two catches the waiters at a higher price, profit **2,941**. The markdown narrows from 50% to 42% — and still beats 2,500.
- **Everyone strategic** (\(\beta = 0.8\)). Without commitment the equilibrium is $51/$42.5 for 2,571 — skimming has almost vanished. If you can **credibly pre-announce** the second-period price (a price guarantee), the optimal commitment is $52.5/$47 for 2,631. Commitment is worth only about 2% here, but it makes you the one who sets the rules rather than the one led by expectations — [[chicken-commitment|Stage 2.3]]. And note: **“we never discount” is not the optimal commitment** (it collapses to the single price, 2,500). The optimal commitment is “we will cut a little — less than you think.”

### ⑥ The AI era: pricing agents that read the news, machine bargaining and the consumer's counter-move

Calvano's agents saw a price grid and last period's prices. Today's pricing agents are language models that read competitors' websites, trade news and the weather. That pushes part ③ in two opposite directions.

**Faster tacit coordination.** Richer information means finer “states”: an agent can tell “the rival cut to clear inventory” from “the rival cut as a provocation,” and punish precisely. [[collusion-cartels|Stage 3.4]] identified noise as the main reason cartels collapse; less noise, fewer collapses. Early experiments since 2024 that put LLMs into repeated pricing games report Calvano-like prices, and the prompt's wording — “maximize long-run profit” versus “this quarter's profit” — materially changes behavior. That is [[ai-agents-players|Stage 19.1]]'s question of **algorithmic intent**: if the prompt says “long run” and the agent learns to collude, is that the principal's intent? **More noise**, on the other hand: LLMs misread news and can be prompt-injected by a rival's web page, and tacit collusion needs a **predictable** partner — one that makes mistakes keeps triggering punishments. Which dominates is open.

**From posted prices back to bargaining.** The posted price is an industrial-age invention because haggling was too expensive. When both sides have agents, bargaining costs go to zero and [[bargaining|Stage 2.5]]'s Rubinstein alternating offers may return at machine speed — **every transaction as a negotiation**.

**The consumer's counter-move.** Everything so far assumed sellers have algorithms and buyers are people. When buyers also have shopping agents — comparing fifty sellers at once, waiting automatically for markdowns — demand elasticity jumps and [[oligopoly-models|Stage 11.1]]'s Bertrand pressure returns: in part ③'s model, a higher own-price elasticity shrinks the gap between Nash and monopoly prices, and with it the room for collusion. **Buyer-side AI is the natural counterweight** — provided the buyer's agent is not owned by the platform.

**The regulatory toolkit.** Ban algorithms that pool non-public competitor data (the RealPage route); require disclosure of personalized prices (the EU route); or — hardest — define “algorithmic intent” (Harrington 2018: treat an algorithm *capable of executing a punishment strategy* as itself prohibited, agreement or not). Each would also catch legitimate dynamic pricing. Theory explains parts ① and ③ best; what most needs developing is a **definition of algorithmic intent**, and what is left of “a price” once both sides of a trade are agents.

## @analogy
A small town, two taxi companies — Zhou's and Li's — fifty cars each, metered fares. One rainy night the train station disgorges two thousand people.

**Zhou's company holds the fare.** A queue forms and whoever pushes to the front gets a car. A mother with an infant is three-hundredth in line; a young man hurrying home for the match is twentieth. The drivers look at the rain, decide one more run isn't worth it, and half go home. Two hours later eight hundred people are still waiting.

**Li's company goes to 1.8×.** Word spreads, drivers who had gone home come back out, drivers from the next town drive over — the fleet goes from 50 cars to 90. Some people wait out the rain in a convenience store; among those who stay, the mother gets a car. But the morning headline reads “Taxis Profiteer in Downpour,” and the residents' association demands a cap. Li learns: the sign no longer says “1.8×,” it says “Rainy-night fare $45, includes $15 driver overtime bonus.” Same arithmetic, half the outrage. **That is part ①: clearing is right, and the words have to be right too.**

**In year three both companies buy the same pricing software.** It holds no meetings; it glances at the other company's posted fare every minute. Zhou's software tries a cut once; a minute later Li's cuts harder; two minutes later both are back where they were. Six months on, both margins are up thirty percent and nobody has signed anything — Zhou and Li themselves can't explain it. A reporter asks the competition authority whether this counts as collusion. The director leafs through the statute: “The law requires an agreement. The agreement here is two machines' **memory**.” That is part ③ — and the question [[ai-agents-players|Stage 19.1]] comes back to.

## @misconceptions
- **“Surge pricing is just profiteering from people in trouble.”** — Look at the data first. Hall, Kendrick and Nosko (2015) compared a night when surge worked (waits flat, completion near 100%) with 26 minutes when it failed (waits spiked, completion fell to roughly three-quarters). The main effect of the higher price is to **bring drivers in** (Chen and Sheldon 2016 confirmed drivers extend hours in surge) and to allocate cars to those with the highest willingness to pay. The sense of exploitation is real — that is dual entitlement — but it is a fairness problem calling for a design response, not an efficiency failure.
- **“Without communication there is no collusion, so the law has nothing to say.”** — Separate two things. Calvano et al. (2020) showed that agents **learn supra-competitive prices with punishment and no communication** — tacit collusion in the economic sense. In the legal sense Section 1 does require an agreement, so pure tacit coordination is hard to prosecute today — that is a gap in the law, not an absence of collusion. And many real cases (RealPage) are not tacit at all but hub-and-spoke: a shared algorithm ingesting non-public data, which is actionable.
- **“The more flexible the pricing the better — prices should track demand at all times.”** — Three counterexamples. When inventory does not perish (software, long-tail goods) moving prices only breeds distrust. When fairness salience is high (concerts, emergencies) the extra revenue does not cover the reputational bill. And when many customers are strategic, the more you are expected to cut, the more they wait (the Coase conjecture); the optimal response is to **narrow the markdown and commit**. In part ⑤'s example, 40% strategic waiters shrink the optimal discount from 50% to 42%.
- **“The evidence for algorithmic collusion is already overwhelming.”** — The core evidence is simulations (Calvano 2020, Klein 2021) plus one field study (German gasoline, Assad et al. 2024). Simulation outcomes depend on the learning rule and training length; most real repricers are simple rules that never learn punishment; gasoline is a homogeneous, posted, high-frequency extreme. Theory says algorithms collude *more easily*; the evidence says *probably*. The honest summary: the risk is real, the mechanism is clear, the scale is unknown.
- **“Hiding the multiplier inside the total fare solves the fairness problem.”** — It removes the most glaring signal on the rider's side and creates a new problem: riders cannot see their premium and drivers cannot see what riders paid (the take-rate transparency dispute in [[gig-incentives|Stage 17.4]] starts here). Framing changes perceptions, not facts, and when the facts surface — a journalist compares both receipts — the fairness backlash is sharper. Good mechanism design does not hide things; it makes what is hidden survive being seen.

## @quiz
1. Demand is \(D(m) = 200(1.4 - 0.4m)\) and supply is \(S(m) = 50 + 50m\), where \(m\) is the price multiplier. Compared with a frozen price (\(m = 1\)), how many more rides does market clearing complete?
   - [x] About 38 more (clearing multiplier \(\approx 1.77\), 138 rides vs 100)
   - [ ] 100 more (every request is served)
   - [ ] The same number, just at a higher price
   - [ ] Fewer, because the higher price scares riders away
   > Set \(D = S\): \(280 - 80m = 50 + 50m\), so \(m \approx 1.77\) and rides \(= 50 + 50 \times 1.77 \approx 138\). With a frozen price supply stays at 100 and the other 100 requests queue. Clearing does not serve everyone — the higher price does deter some riders — but it raises supply 38% and allocates cars to the highest-value riders.

2. According to Kahneman, Knetsch and Thaler's (1986) dual entitlement, which of these price increases is least likely to be judged unfair?
   - [ ] Raising a snow shovel from $15 to $20 the morning after a blizzard
   - [ ] Doubling concert ticket prices in the queue because demand is heavy
   - [x] Raising a retail price by the same amount that the wholesale cost rose
   - [ ] A ride-hail platform going to 4× during a hostage crisis
   > Dual entitlement: firms may protect their **reference profit** (a cost-driven increase is broadly accepted) but may not exploit the customer's **circumstances** (a demand-driven increase is broadly rejected). The three wrong options are all demand-side increases; only passing through a higher wholesale cost protects a reference profit.

3. Two firms: collusive profit 324, Nash profit 288, one-period deviation profit 364.5. What is the minimum discount factor for grim trigger to sustain collusion — and what does pricing every minute imply?
   - [ ] \(\delta \ge 0.89\); algorithms have a low per-period \(\delta\), so collusion is harder
   - [x] \(\delta \ge 0.53\); algorithms have a per-period \(\delta\) near 1, so the condition is easily met
   - [ ] \(\delta \ge 0.11\); the frequency of pricing is irrelevant
   - [ ] It cannot be sustained, because deviation profit exceeds collusive profit
   > \(\delta \ge (364.5 - 324)/(364.5 - 288) = 40.5/76.5 \approx 0.53\). Deviation profit always exceeds collusive profit — that is what makes it a temptation; the question is whether future punishment outweighs it. Playing every minute makes the per-period discount negligible (\(\delta \approx 1\)), and with perfect monitoring and instant retaliation every stability factor in [[collusion-cartels|Stage 3.4]]'s table tilts toward collusion.

4. In Calvano et al. (2020), removing the agents' memory of last period's prices sends prices back toward Nash. What does this identify as the essential ingredient of algorithmic collusion?
   - [ ] A communication channel between the agents
   - [ ] Knowledge of the rival's costs
   - [x] Memory — without it a strategy cannot condition on the rival's behavior, so punishment is impossible
   - [ ] Longer training time
   > Folk-theorem collusion rests on “if you cut, I retaliate,” which requires strategies that **condition on history**. A memoryless agent can only learn one fixed price — the best response to the rival's fixed price, which is Nash. There was no communication at all in the experiment, so that is not the ingredient; cost knowledge and training length are not decisive either.

5. 100 customers with values uniform on 0–100, two-period skimming. With myopic customers the optimum is $66.7/$33.3 for 3,333. If 40% of customers wait strategically (\(\beta = 0.8\)), what is the firm's best response?
   - [ ] Abandon skimming and charge a single price of $50 for 2,500
   - [ ] Deepen the second-period discount to keep the waiters
   - [ ] Keep $66.7/$33.3 unchanged
   - [x] Raise both prices and narrow the markdown (about $70.5/$41), for roughly 2,941
   > Waiters show up in period two with high values, so the optimal second-period price rises (41, not 33.3) and the first-period price rises with it. The markdown narrows from 50% to 42% and profit is 2,941 — below the myopic 3,333 but above the 2,889 from unchanged prices and the 2,500 from a single price. Strategic customers flatten the price path; they do not eliminate skimming.

## @further
- [Calvano, Calzolari, Denicolò & Pastorello (2020), “Artificial Intelligence, Algorithmic Pricing, and Collusion,” AER — Q-learning agents spontaneously learn collusion with punishment](https://www.aeaweb.org/articles?id=10.1257/aer.20190623)
- [Hall, Kendrick & Nosko (2015), “The Effects of Uber's Surge Pricing: A Case Study” — the Ariana Grande concert versus the New Year's Eve outage](https://eng.uber.com/wp-content/uploads/2015/09/effects_of_ubers_surge_pricing.pdf)
- [Kahneman, Knetsch & Thaler (1986), “Fairness as a Constraint on Profit Seeking: Entitlements in the Market,” AER — dual entitlement and the snow shovel](https://www.jstor.org/stable/1806070)
- [Assad, Clark, Ershov & Xu (2024), “Algorithmic Pricing and Competition: Empirical Evidence from the German Retail Gasoline Market,” JPE — the field evidence](https://www.journals.uchicago.edu/doi/10.1086/726906)
- [Ezrachi & Stucke (2016), Virtual Competition, Harvard University Press — the four scenarios of algorithmic collusion and the legal puzzle](https://www.hup.harvard.edu/books/9780674545472)
