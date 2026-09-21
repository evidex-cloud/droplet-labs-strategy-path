export default {
  id: "case-cartels",
  stage: 15,
  order: 6,
  title: "Case: OPEC, Airlines & Crypto Mining Pools — The Rise and Fall of Cartels",
  difficulty: "mastery",
  prereqs: ["collusion-cartels", "folk-theorem", "consensus-as-game"],

  oneLiner:
    "Stage 3.4 compressed a cartel into one number, δ*. This lesson puts that number back into history. **OPEC** flooded the market four times in sixty years and then widened its tent to include Russia; **airlines** negotiated fare increases through footnotes in a shared database, talked about “capacity discipline” on earnings calls, and were blown open in air cargo by a leniency program; a **Bitcoin mining pool** once touched half the network's hash power and voluntarily backed off, while Ethereum's staking concentration is still being argued over. Three cases, one toolkit — n, symmetry, monitoring, frequency, demand volatility, entry, enforceability, multi-market contact — scored side by side. The finding: **a cartel's “stability” is almost never the clean equilibrium of the textbook; it is a tug-of-war between heterogeneity, leadership, and the many equilibria the folk theorem allows.** By the end you can read your own industry's cartel-proneness and price what it costs to enter a coordinated market.",

  intuition: `
Suppose you remember one line from Stage 3.4: “more members and slower detection make a cartel fragile.” Then OPEC should puzzle you. Thirteen sovereign states with no enforceable contract, output estimated by counting tankers, demand swinging with the world economy — by that logic it should have dissolved within years. Founded in 1960, it is still meeting.

Now suppose you remember the opposite line: “few players, transparent prices, daily interaction — collusion is easy.” Then airlines should puzzle you. Three or four carriers, fares visible in one database, prices changed daily — they ought to be quietly profitable together. Instead they are the world's most famous price-war business.

And a third case: Bitcoin mining pools. Four or five pools control most of the hash power, every block's author is public on-chain, and monitoring is so perfect that no spy is needed. By the checklist this should be the easiest cartel in history. Yet the pools have never jointly raised the minimum fee.

**Three cases, three “by that logic” statements, all wrong.** The error is not in the Stage 3.4 formula but in treating it as a forecast. δ* tells you whether cooperation **can** be an equilibrium; the folk theorem (Stage 3.1) tells you there are **many** equilibria. Between “can” and “will” sit heterogeneity (whose costs are low, whose treasury is empty), leadership (who cuts first and loses first), entry (who waits under the price umbrella), and what the players are actually fighting over — OPEC fights over price, mining pools over something else.

How to read this lesson: **facts first, approximate figures flagged; then the Stage 3.4 tools applied one by one; then all three cases in one scoring table**, to see where the theory explains beautifully and where it needs a patch. Founders and investors take away three things: their industry's cartel-proneness, the bill for entering a coordinated market, and one legal line never to cross. Figures come from public reporting and research; “roughly” means an order of magnitude. Frameworks and history only — **not investment or legal advice**.

**In this lesson we break it into six pieces:**

- **① Sixty years of OPEC: a history written in trigger strategies**
- **② Scoring OPEC: heterogeneous δ, late monitoring, and “is it even a cartel?”**
- **③ Airlines: the tacit-collusion frontier — footnotes, earnings calls, alliances, and a cargo confession**
- **④ Mining pools and validators: a “cartel” whose quota is hash power, whose monitoring is perfect, and whose members have no identity**
- **⑤ The three cases side by side: a stability scorecard, and the questions it throws back at the theory**
- **⑥ Arithmetic for founders and investors: industry cartel-proneness, the entrant's bill, the legal line, and the algorithmic era**
`,

  mechanics: `
### ① Sixty years of OPEC: a history written in trigger strategies

Facts first. Dates are exact; prices and volumes are rounded.

- **September 1960, Baghdad.** Iran, Iraq, Kuwait, Saudi Arabia and Venezuela found OPEC, originally to resist the “Seven Sisters” oil majors' unilateral cuts to posted prices — **a sellers' alliance facing a buyers' oligopoly**.
- **October 1973.** Arab members embargo supporters of Israel and cut output; the price rises from roughly $3 to roughly $12 a barrel within months — more politics than quota discipline, but members see what joint cuts can do.
- **March 1982.** Formal **production quotas** — only from here does OPEC look like a cartel institutionally.
- **1981–1985, the swing producer.** High prices depress demand; members over-produce. Saudi Arabia cuts unilaterally to defend the price, from roughly 10 million barrels a day to roughly 3.5 by 1985 — **about 65%**, absorbing almost the whole adjustment alone.
- **1986, the flood.** Saudi Arabia quits the swing role and raises output sharply; the price falls from roughly $27 to roughly $10. A textbook **punishment phase** — the Green–Porter logic of Stage 3.4: the price war is the cost of credible collusion.
- **The 1990s and the 1998 collapse.** Chronic over-production by Venezuela and others; in November 1997 the Jakarta meeting **raises** quotas on the eve of the Asian financial crisis; demand collapses and the price is back near $10 by late 1998 — not a punishment but **misjudged demand plus collective cheating**.
- **The 2000s boom.** Chinese demand pushes the price to roughly $147 in July 2008; the financial crisis knocks it to roughly $35.
- **2014–2016, the price war against shale.** US crude output rises from roughly 5 million barrels a day in 2008 to roughly 9.5 in 2015. On 27 November 2014 Saudi Arabia refuses to cut; the price falls from roughly $110 to below $30 by early 2016. This punishment **targets entrants outside the door** — Stage 11.2's entry deterrence between nations.
- **December 2016, OPEC+.** Russia and nine other non-members join a coordinated cut — the biggest free-riders pulled into the quota table; n goes from 13 to roughly 23.
- **March 2020, rupture and repair.** Russia refuses additional cuts as the pandemic begins; Saudi Arabia raises output and discounts. Price war and demand collapse coincide; on 20 April WTI futures settle at roughly −$37. Within a month OPEC+ agrees its largest cut ever, roughly 9.7 million barrels a day — punishment over, cooperation restored.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">OPEC 1960–2022: oil price (log scale, approximate) and four punishment phases</text><rect x="286" y="40" width="14" height="220" fill="var(--red-soft)"/><rect x="395" y="40" width="11" height="220" fill="var(--red-soft)"/><rect x="543" y="40" width="15" height="220" fill="var(--red-soft)"/><rect x="593" y="40" width="5" height="220" fill="var(--red-soft)"/><line x1="60" y1="260" x2="612" y2="260" stroke="var(--line)" stroke-width="1.5"/><line x1="60" y1="260" x2="60" y2="40" stroke="var(--line)" stroke-width="1.5"/><text x="52" y="174" text-anchor="end" font-size="10" fill="var(--muted)">$10</text><text x="52" y="84" text-anchor="end" font-size="10" fill="var(--muted)">$100</text><text x="60" y="278" text-anchor="middle" font-size="10" fill="var(--muted)">1960</text><text x="237" y="278" text-anchor="middle" font-size="10" fill="var(--muted)">1980</text><text x="415" y="278" text-anchor="middle" font-size="10" fill="var(--muted)">2000</text><text x="592" y="278" text-anchor="middle" font-size="10" fill="var(--muted)">2020</text><polyline points="60,233 149,233 175,217 184,163 229,154 237,121 282,131 291,163 326,139 388,145 397,166 415,130 486,81 495,100 530,78 557,127 574,94 592,116 595,143 598,120 610,80" fill="none" stroke="var(--orange)" stroke-width="2.5"/><rect x="70" y="42" width="10" height="10" fill="var(--red-soft)" stroke="var(--red)" stroke-width="1"/><text x="85" y="51" text-anchor="start" font-size="10.5" fill="var(--muted)">punishment phase (flood / price war)</text><text x="293" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--red)">1986 flood</text><text x="400" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--red)">1998 collapse</text><text x="540" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--red)">2014–16 shale war</text><text x="612" y="66" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--red)">2020 Saudi–Russia split</text><text x="170" y="203" text-anchor="end" font-size="10.5" fill="var(--orange-ink)">1973 embargo</text><text x="200" y="105" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">1982 quotas</text><text x="566" y="175" text-anchor="middle" font-size="10.5" fill="var(--blue)">2016 OPEC+</text></svg><figcaption>Teal: stylized nominal oil price (log scale, rounded). Red bands: punishment phases readable with the trigger strategies of Stage 3.4. After each one cooperation resumed — and the flooder was always the member best able to bear low prices, which is what makes punishment credible.</figcaption></figure>

### ② Scoring OPEC: heterogeneous δ, late monitoring, and “is it even a cartel?”

Apply the Stage 3.4 toolkit item by item. That lesson derived the symmetric linear-market threshold δ*(n) = (n + 1)²/(n² + 6n + 1) and showed that a detection lag of L periods raises it to δ*(n)^(1/L). **No re-derivation here; we plug in numbers.**

**n.** OPEC has 13 members: δ*(13) = 196/248 ≈ **0.79**. OPEC+ has roughly 23: δ*(23) = 576/668 ≈ **0.86**. Output is estimated from tanker tracking, meetings are quarterly, and detecting a cheat often takes two quarters; with L = 2 the thresholds become √0.79 ≈ 0.89 and √0.86 ≈ 0.93. **For a symmetric OPEC to hold, every member would need a patience of about 0.9 per quarter.**

**Heterogeneous δ.** But the members are anything but symmetric. Saudi Arabia lifts oil for under roughly $10 a barrel, holds a sovereign wealth fund in the trillions, and thinks in decades. Venezuela or Nigeria produce at far higher cost, fund budgets from oil, and need to pay salaries next month. In Stage 3.1 language the first has δ near 1; the second may have 0.6–0.7. **A cartel's stability is set by its lowest-δ member** — which is why OPEC's cheater list has hardly changed in decades: always the ones short of cash. In the demo, widen “cost and horizon heterogeneity” and the binding constraint lands on the highest-cost member.

**The leader.** This is Saudi Arabia's role, and where OPEC leaves the symmetric model. In that model a detected cheat sends **everyone** into punishment. In OPEC, Saudi Arabia **absorbs** first: others over-produce, it cuts, the price holds. So a cheater faces not “a brief T then permanent P” but “a long run of T” — so they cheat. The demo's “cumulative cost of leadership” counts this bill: from 1981 to 1985 Saudi Arabia withheld roughly 6.5 million barrels a day, at roughly $28 about $180 million a day (approximate). **The swing producer is a self-dissolving role**: the more reliable it is, the more others dare to cheat, until absorption runs out — 1986 was that point.

**Green–Porter noise.** 1998 was a misread, not a punishment: when demand collapses, a low price could be cheating or bad luck, a cartel that only sees price cannot tell, and everyone protects themselves. In the demo, raise “demand volatility” σ and punishment fires on false alarms even when nobody cheats.

**Entrants.** The 2014 target was outside the door: dozens of shale producers with no quota to negotiate, so OPEC's only tool was to push the price below their costs — the incumbent of Stage 11.2, whose **punishment cost scales with its own size** (arithmetic in part ⑥).

**The empirical debate: is it a cartel at all?** Steelman both sides. **Yes:** Griffin (1985) and successors found most members' output fits “partial market sharing” better than competition; and the three floods are explained cleanly by trigger strategies. **No:** Alhajji and Huettner (2000) compared OPEC with other commodity cartels and found it lacks the defining features — no monitoring or punishment institution, most members producing near capacity, only one country actually adjusting. Their verdict: **dominant-firm pricing by Saudi Arabia** with a competitive fringe. Smith (2005) found coordination among members well above non-members yet far below a “full cartel.” **The two sides reconcile.** A dominant producer holding the floor while others cheat at the margin is exactly what a heterogeneous-δ model predicts — neither pure cartel nor pure competition, but one of the many folk-theorem equilibria, selected by the leader.

### ③ Airlines: the tacit-collusion frontier — footnotes, earnings calls, alliances, and a cargo confession

Airlines tick every box on Stigler's list for collusion: few players (four carriers, roughly 80% of US capacity), fares transparent in real time through the global distribution systems (GDS), thousands of interactions a day, a homogeneous product, and **contact on hundreds of routes at once**. They also tick every box against it: high fixed costs that make every empty seat a temptation, demand that swings with shocks (2001, 2008, 2020), and low-cost carriers that can enter any route. The result: **tacit coordination alternating with periodic price wars.** Four episodes.

**The ATPCO case (1992–1994).** Eight carriers uploaded fares daily through a jointly owned clearinghouse, the Airline Tariff Publishing Company. The Justice Department found they were using it to “negotiate”: one carrier posted an increase with a **future effective date** and a footnote; rivals posting matching increases meant “agreement,” otherwise the initiator withdrew it before it took effect. **Not one ticket was sold at the proposed price, yet a complete offer–acceptance–withdrawal cycle took place.** The DOJ sued in December 1992; United and USAir settled at once, the other six signed a consent decree in March 1994. In Stage 3.4 terms, a shared channel cut the detection lag L to zero and gave the coordination game of Stage 2.2 a focal point. The remedy was to cut the channel.

**“Capacity discipline” (2015).** In July 2015, as reported, the DOJ sent civil investigative demands to the four largest US carriers over whether repeated talk of “capacity discipline” on earnings calls was coordinating capacity. **Telling investors “we will stay disciplined” is also telling rivals “I won't add flights, and neither should you.”** This is the frontier of Stage 4.4's cheap talk: lawful disclosure to investors, possibly a facilitating practice toward competitors. It reportedly closed in 2017 without charges.

**Alliances and antitrust immunity (the 2000s).** Star Alliance (1997), oneworld (1999) and SkyTeam (2000) formed, and transatlantic joint ventures received **antitrust immunity** from the US Department of Transportation to set prices jointly, share revenue and coordinate capacity — the rare exception in the “enforceability” column: **a regulator converting tacit collusion into a legal contract**, on the argument that network complementarities benefit consumers. The evidence is split.

**The air-cargo cartel and leniency (2006–2010).** In the early 2000s the cargo divisions of over twenty airlines coordinated fuel and security surcharges. In late 2005 Lufthansa confessed first to US and EU authorities for full immunity; the dominoes fell, and US fines eventually totaled roughly $1.7–1.8 billion. Stage 3.4's leniency mechanism in the flesh: **once one member reckons a rival might confess first, confessing becomes dominant.**

**Analysis: multi-market contact, and booms versus busts.** Bernheim and Whinston (1990) showed that firms meeting in many markets can pool incentive constraints: the temptation to cheat on route A is held down by the punishment on route B. Evans and Kessides (1994) found in US route data that the more two carriers meet elsewhere, the higher the fare on a given route. In the demo's Airlines preset, dragging k from 1 to 6 lowers the binding δ* from roughly 0.95 to roughly 0.82 — **coordination gets easier.**

When do price wars come? Two theories disagree. Rotemberg and Saloner (1986) say **in booms**: when demand is high, cheating captures more, so the cartel must cut prices to hold temptation down. Green and Porter (1984) say **in busts**: low observed prices trigger punishment. Airline evidence leans to the latter — the three most brutal fare collapses (2001, 2008, 2020) came with demand collapses, and Busse (2002) found financially weak carriers most likely to start price wars, matching OPEC: **the lowest-δ member moves first.** But steelman Rotemberg–Saloner: airlines do fight in booms, only through capacity expansion rather than fare cuts — every carrier adds flights when demand is good.

### ④ Mining pools and validators: a “cartel” whose quota is hash power, whose monitoring is perfect, and whose members have no identity

The third case pushes cartel theory to its edge.

**The birth and concentration of pools.** In November 2010 the Slush pool went live: miners combine hash power and share block rewards pro rata. It solves a variance problem — a miner with 0.1% of the network would wait years between blocks alone but earns a steady income in a pool: the **insurance** function of Stage 4.5, legitimate and valuable. But concentration created a new problem: in June 2014 GHash.io approached, and by some reports briefly exceeded, 51% of network hash power. The community erupted; GHash.io pledged to stay under roughly 40%, and some miners switched pools. **A “cartel” with no court and no contract was half-dissolved by public pressure and self-limitation** — the informal institutions of Stage 12.5.

**Selfish mining: a defection from the protocol's equilibrium.** Eyal and Sirer's 2014 paper “Majority is not Enough” describes the strategy: a pool that finds a block **withholds it** and mines secretly on a private chain while the network wastes work on the public one; when the public chain catches up, the pool releases its chain at once, orphaning rivals' blocks. Let α be the pool's share and γ the fraction of other miners it wins over in a fork race (network advantage). Its relative revenue is

$$ R(α, γ) = [α(1 − α)²(4α + γ(1 − 2α)) − α³] / [1 − α(1 + (2 − α)α)]

Honest mining earns α. **When α > (1 − γ)/(3 − 2γ), R > α and selfish mining pays more.** With γ = 0 the threshold is 1/3; at γ = 0.5 it is 1/4; as γ → 1 it approaches 0. Numbers: α = 0.34, γ = 0 gives R ≈ 0.346, just over 0.34; α = 0.40, γ = 0 gives R ≈ 0.484, about 21% more than honesty; α = 0.30, γ = 0.5 gives R ≈ 0.327, about 9% more. In Stage 18.1 language this is **a defection from the protocol's intended equilibrium**: Nakamoto assumed honest broadcasting is everyone's best response; Eyal–Sirer showed that holds only while nobody exceeds roughly a third.

**Why haven't pools colluded on fees?** Four or five pools control most hash power, on-chain monitoring is perfect, and interaction is every ten minutes — by the Stage 3.4 checklist the most collusion-friendly structure in history. Yet no “minimum fee” has ever been coordinated. Three reasons. **Entry**: hash is mobile; any miner can repoint machines within an hour, so a pool raising its floor loses hash at once. **Anonymity**: pools split, rename and regroup (the Sybil problem of Stage 18.4), so you would punish a label, not a person. **No punishment mechanism**: honest block production *is* the competitive outcome; there is no lower price to flood with. **The theory fails here, instructively: collusion needs more than fewness and transparency — it needs an identity that can be hurt.**

**Ethereum, Lido and MEV.** After Ethereum's 2022 move to proof of stake, the quota became staked ETH. Lido, the liquid-staking protocol, at points in 2023 held roughly 30–32% of staked ETH (as reported), near the 33% at which finality can be disrupted. Rocket Pool and others pledged to stay below roughly 22%; Lido's DAO voted in June 2022 **against** self-limiting. MEV (Stage 18.3) adds another: in 2023–24 two block builders at times packaged over 80% of blocks (approximately). The structure is the same: **concentration produces a control cartel, not a price cartel** — the threat is not what users pay but who can censor, reorder or roll back transactions.

### ⑤ The three cases side by side: a stability scorecard, and the questions it throws back at the theory

Score each case on the Stage 3.4 stability factors (“+” favors collusion, “−” works against it, “±” cuts both ways) — not measurement, but **qualitative judgments on one coordinate system.**

<table class="pm"><tr><th>Stability factor</th><th>OPEC / OPEC+</th><th>Airlines (US domestic)</th><th>Bitcoin mining pools</th></tr><tr><th>Members n</th><td>− 13 / 23, δ* ≈ 0.79 / 0.86</td><td>+ about 4, δ* ≈ 0.61</td><td>+ about 4–5, δ* ≈ 0.64</td></tr><tr><th>Symmetry</th><td>− 10× cost spread</td><td>± similar costs</td><td>+ similar costs</td></tr><tr><th>Monitoring</th><td>− tanker tracking, L ≈ 2</td><td>+ GDS, real time</td><td>+ on-chain, perfect</td></tr><tr><th>Frequency</th><td>± quarterly meetings</td><td>+ daily</td><td>+ every ten minutes</td></tr><tr><th>Demand volatility</th><td>− high</td><td>− high</td><td>− extreme</td></tr><tr><th>Entry threat</th><td>− shale after 2014</td><td>± low-cost carriers</td><td>− hash moves within an hour</td></tr><tr><th>Enforceability</th><td>− sovereigns, no court</td><td>± alliances with immunity</td><td>− no identity to punish</td></tr><tr><th>Multi-market contact</th><td>− single market</td><td>+ hundreds of routes</td><td>− single market</td></tr><tr><th>Leniency</th><td>n/a</td><td>− cargo case, 2006</td><td>n/a</td></tr><tr><th>Leader</th><td class="hl">+ Saudi Arabia</td><td>± rotating price leaders</td><td>− none (GHash self-limited)</td></tr><tr><th>Prediction</th><td class="hl">fragile but persistent</td><td>tacit coordination punctuated by wars</td><td>concentration without cartel pricing</td></tr></table>

Each column says something about the theory.

**OPEC is a puzzle for pure prisoner's-dilemma logic.** On n, monitoring, symmetry and enforceability it should have fallen apart first; it has lasted sixty years. **The answer is the last row**: a low-cost, long-horizon leader with about a third of output, bearing the adjustment most of the time and punishing credibly the rest. The folk theorem allows asymmetric equilibria where the leader cuts more and followers cheat more — OPEC lives in one. **The theory is not wrong; we just habitually look only at symmetric equilibria.**

**Airlines confirm the checklist and expose its blind spot.** Fewness, transparency, frequency and multi-market contact all say “easy collusion,” and fares do track multi-market contact. What the checklist omits: **demand volatility plus high fixed costs plus one financially weak member** collapses the understanding in every recession. Read Green–Porter as a theory of cycles — the price war is the structure's breathing rhythm.

**Mining pools show the checklist is missing a row.** Fewness, transparency and frequency are all satisfied, yet there is no price collusion — “punishable identity” is zero and “entry” is effectively infinite. The pools' real risks (selfish mining, censorship, MEV cartels) are not on the classical list at all; they concern control, not price. **Crypto's incentives are still evolving; treat this column as an experiment in progress.**

An honest footnote: **the cartel history we know is the history of cartels that got caught.** Levenstein and Suslow's 2006 survey of prosecuted international cartels found an average lifespan of roughly 5–8 years (approximate) and a commonest cause of death of **entry and demand collapse**, not internal cheating. But the sample is biased toward failures: successful tacit coordination leaves no file.

### ⑥ Arithmetic for founders and investors: industry cartel-proneness, the entrant's bill, the legal line, and the algorithmic era

**Read your own industry first.** Score your market on the table. Three to five suppliers, public comparable prices, the same customers every day — and whether or not anyone ever held a meeting, you live inside the Stage 3.4 table. Two corollaries. **First, expect price wars and hold cash for the cycle.** In the demo's Airlines preset roughly a third of sixty periods are punishment and the average price index is about 85 (cartel = 100, Cournot roughly 56). Your cash-flow forecast needs a scenario of “once every three years, several quarters, prices down twenty to thirty percent.” **Second, do not be the lowest-δ member.** The financially weakest player starts the price war (Busse 2002).

**Entering a coordinated market: compute the incumbent's punishment cost.** Shale is the template. In 2014 OPEC produced roughly 30 million barrels a day and US shale roughly 4.5 million. To squeeze shale out, OPEC had to push the price from roughly $100 to below shale's cost — a full-cycle break-even of roughly $60–70 then, but **a cash cost on already-drilled wells of only roughly $30–40** (approximate). Simplified: pushing the price from 100 to 45, the incumbent forgoes 30 million × 55 ≈ **$1.65 billion a day**, the entrant 4.5 million × 55 ≈ **$250 million a day** — roughly 7 : 1. And the entrant's existing wells still cover cash costs at $45; it stops drilling but does not leave. Two years later shale's break-even was roughly $40–50 and OPEC had to cut again. **The formula: the incumbent's punishment cost is proportional to its volume times the price drop; the entrant's loss to its volume times the same drop; and the entrant survives if the price cannot be pushed below its cash cost.** Three disciplines follow: a cash cost below the floor the incumbent will tolerate; a scale too small to be worth fighting yet too dispersed to be fought to extinction; and capacity that can **hibernate** through a punishment phase. Switch on “shale entry” in the demo and the leader's cumulative shortfall is more than ten times an ordinary member's — **the punisher hurts far more than the punished**, which is why punishment phases end.

**The legal line.** This lesson is about recognition and design, not a manual for colluding: explicit collusion is illegal, often criminal, in the United States, the EU and China, and nothing here is legal advice. The line: **never discuss prices, output, territories or customer allocation with a competitor**. ATPCO teaches that signaling through a third-party system counts as communication. The capacity-discipline probe teaches that what you tell investors is read as what you told rivals — “we will remain disciplined” needs a lawyer's eye. The cargo case teaches that once anyone starts coordinating, **the first to confess walks free and the second goes to prison**.

**The investor's eye: cartel rents exist, and they end.** When excess profits come from coordination, their persistence depends on every row of the table — above all “entry” and “demand volatility.” Oil near $100 from 2011 to 2014 was, in hindsight, when shale turned n into “infinity”; the airlines' capacity-discipline dividend went to zero in 2020. **The mean reversion of cartel rents is not a probability; it is a structure.** In crypto, treat hash-power and staking concentration as protocol-level risk: a third of the network in one coordinable entity's hands faces the selfish-mining and finality-attack thresholds — a discount belongs in the valuation. All of this is framework, **not investment advice**.

**The ATPCO of the AI era.** Calvano, Calzolari, Denicolò and Pastorello (2020) let two independent reinforcement-learning pricing algorithms interact repeatedly with no communication; they learned to hold prices high, retaliate after a rival's cut, and return to high prices a few periods later — trigger strategies, self-taught. Airline-like markets — transparent prices, thousands of daily adjustments, a handful of players — are where algorithms learn tacit coordination fastest. The 2023–2024 US litigation over RealPage's rental-pricing software (as reported; ongoing) is the real-world version: dozens of landlords feed one algorithm the same non-public data and receive “recommended” rents — **the shared database of the 1990s in new clothing?** Stage 17.2 and Stage 19.1 take up the answer. For founders: a product giving pricing recommendations to many firms in one industry is an ATPCO by construction — hire the antitrust lawyer on day one.

Back to the spine. A cartel is the dilemma of Stage 2.1 partially repaired by the shadow of the future of Stage 3.1. The three cases are three fates of that repair: with a leader holding it up, fragile but persistent; with cycles and regulators watching, tacit but periodically collapsing; with no punishable identity, never forming around price at all. See those fates and you can read any market where “everyone is holding back”: who holds the floor, who breaks first, who stands outside the door.
`,

  demo: "cartel-case-explorer",

  analogy: `
Picture an old street with a dozen restaurants and an unspoken rule: no set meal under 30. The biggest place on the corner, “Old Sal,” has the lowest costs and cares most about the long run — it keeps the rule. When someone quietly sells at 25, Old Sal does not argue; it seats fewer tables and lets customers flow away, so the average price looks unchanged. Over time more owners notice that “Sal will cover it” and discount. Then one day Old Sal reprints its menu at 15 and turns tables until midnight, and the whole street is beaten back to cost for a year. The next year they agree on 30 again. That is OPEC.

Across the road are three coffee chains. They never meet, but each sees the other two's prices on its phone and can change its own three times a day. One that wants to raise prices writes “from next week, americano 28” on its sign and watches whether the others follow; if not, the sign comes down. They do well — until the slow season, when the one with the tightest finances cuts first, the others follow, and months later they all climb back. One year the regulator says the signs may no longer say “from next week.” That is the airlines.

At the end of the street is a shared kitchen where a few big contractors take most orders, and every order's cook is written on a public ledger on the wall. Yet they have never jointly raised the delivery fee — any small cook can carry their stove to another contractor, and a contractor called A today can split into B and C tomorrow, so nobody knows whom to punish. Their real problem is different: once the largest contractor holds over a third of the orders, it can hold a few back and release them all at once, wasting everyone else's work. That is the mining pools.

Three streets, three fates — decided not by “do they want to cooperate” but by **who will lose first, who is shortest of cash, who waits outside, and whether the cheater has a face that can be remembered.**
`,

  misconceptions: [
    "**“OPEC has lasted sixty years, so Stage 3.4's ‘more members means more fragile’ must be wrong.”** — δ*(n) is the threshold for symmetric members sustaining cooperation with symmetric punishment. OPEC lives in an asymmetric equilibrium in which Saudi Arabia bears most of the adjustment and the others cheat at the margins of their quotas. The folk theorem allows such equilibria, but they require a low-cost, long-horizon leader with enough size — a condition most industries lack. OPEC is not a counterexample to the theory; it is the specimen for the theory's “leader” row.",
    "**“Airlines have transparent prices and few players, so they are always colluding.”** — Transparency and fewness lower δ*; they do not remove demand volatility or high fixed costs. The industry's actual pattern is tacit coordination alternating with periodic price wars: the capacity gluts of 2001, 2008 and 2020 all came with demand collapses, consistent with Green–Porter's bust-time wars. “Easy to collude” and “always colluding” are different claims, separated by a trigger line that can be tripped at any time.",
    "**“Pools control most of the hash power and monitoring is perfect, so Bitcoin fees must already be manipulated by a cartel.”** — Collusion needs a punishable identity and a barrier to entry. Hash power can move to another pool within an hour, pools can split and rename (the Sybil problem), and there is no price lower than “honest block production” to punish with. The pools' real risks are selfish mining and censorship — contests over control, not price. Forcing the price-cartel frame onto the consensus layer misplaces the risk.",
    "**“Selfish mining only pays above 51%.”** — Eyal and Sirer's (2014) threshold is α > (1 − γ)/(3 − 2γ): one third with no network advantage (γ = 0), one quarter at γ = 0.5, and approaching zero as the network advantage grows. Fifty-one percent is the threshold for rewriting the ledger, not for profiting by deviating from the protocol — that threshold is far lower, which is exactly why GHash.io near 40% and Lido near 30% each set off community alarm.",
    "**“A price war means the cartel is dead.”** — After the floods of 1986, 2014 and 2020 OPEC restored quota discipline each time; after every recession airline fares returned to coordinated levels. In Green–Porter's logic the punishment phase is the cost of making collusion credible, not its end. A cartel is truly dead only when nobody wants to return to the table after the punishment — because entrants have become too numerous or demand has shrunk for good. Levenstein and Suslow's survey finds that entry and demand collapse, not internal cheating, are the commonest causes of death.",
  ],

  quiz: [
    {
      q: "From 1981 to 1985 Saudi Arabia cut output from roughly 10 to roughly 3.5 million barrels a day to hold up the oil price while other members kept over-producing. In Stage 3.4 language, which description of that period is most accurate?",
      options: [
        "A Green–Porter punishment phase",
        "The leader unilaterally absorbing the cheaters' output, so cheaters faced a long run of T rather than a brief T followed by permanent P",
        "Members reaching a symmetric trigger-strategy equilibrium",
        "A false alarm triggered by demand noise",
      ],
      answer: 1,
      explain: "As swing producer, Saudi Arabia offset the cheaters' over-production with its own cuts, so the price held and punishment never came — cheaters enjoyed a **sustained** temptation payoff. The role is self-dissolving: the more reliable the leader, the more others dare to cheat, until absorption capacity ran out in 1986 and the real punishment phase began (option A describes 1986, not 1981–85).",
    },
    {
      q: "What was the core conduct the US Justice Department challenged in the ATPCO case (1992–94)?",
      options: [
        "Verbal fare agreements at trade-association meetings",
        "Posting fares with future effective dates and footnotes through a shared fare database, coordinating increases by offer, response and withdrawal",
        "Secret market-allocation contracts",
        "Predatory pricing against low-cost carriers",
      ],
      answer: 1,
      explain: "No ticket was ever sold at a proposed fare, yet the offer to raise, the rivals' “acceptance” (posting matching increases) and the withdrawal when they declined all took place inside the database. **A shared information channel is enough to turn tacit collusion into de facto negotiation** — the consent decree banned pre-announced future fares and footnote signaling.",
    },
    {
      q: "Under the Eyal–Sirer (2014) formula, a pool can win over γ = 0.5 of other miners in a fork race. Above roughly what share α does selfish mining out-earn honest mining?",
      options: [
        "α > 0.51",
        "α > 1/3",
        "α > 1/4",
        "α > 0.10",
      ],
      answer: 2,
      explain: "The threshold is α > (1 − γ)/(3 − 2γ). With γ = 0.5 that is (1 − 0.5)/(3 − 1) = 0.25. One third applies only when γ = 0, and 51% is the ledger-rewriting threshold, unrelated to whether deviating pays. This is why the community starts to worry when a single pool approaches 30%.",
    },
    {
      q: "The large Bitcoin mining pools control most hash power and on-chain monitoring is perfect, yet for over a decade they have never jointly raised the minimum fee. Which of the following is NOT one of the reasons?",
      options: [
        "Hash power can migrate to another pool or a new pool within hours, so entry barriers are near zero",
        "Pools can split, rename and regroup, so punishment cannot target a persistent identity",
        "On-chain monitoring is too poor to tell who is cheating",
        "There is no price lower than honest block production to punish with",
      ],
      answer: 2,
      explain: "On-chain monitoring is precisely the one thing that is perfect — every block carries its pool's tag. The pools have not formed a price cartel because of entry (mobile hash), identity (the Sybil problem) and the absence of a punishment mechanism, not because of monitoring. The case shows the Stage 3.4 checklist needs one more row: **collusion needs an identity that can be hurt.**",
    },
    {
      q: "In 2014 OPEC produced roughly 30 million barrels a day and US shale roughly 4.5 million. If the price is pushed from $100 to $45 to punish the entrant, which statement best matches this lesson's arithmetic?",
      options: [
        "Losses scale with volume: the incumbent forgoes roughly 7 times as much revenue per day as the entrant, and the entrant stays in as long as the price exceeds its cash cost",
        "Because the entrant is small, its proportional loss is larger and it exits before the incumbent",
        "The cost of the punishment falls mainly on consumers and does not affect the incumbent",
        "If the punishment lasts long enough, the incumbent's cost is always lower than the entrant's",
      ],
      answer: 0,
      explain: "30 million × 55 ≈ $1.65 billion a day versus 4.5 million × 55 ≈ $250 million a day, roughly 7 : 1. Already-drilled wells have cash costs of roughly $30–40, so at $45 the entrant stops expanding but does not leave. **The punisher's cost is proportional to its own size** — which is why punishment phases end, and why OPEC turned to Russia and cut again in 2016.",
    },
  ],

  further: [
    { label: "OPEC — Brief History (the organization's own timeline of founding, quotas and conferences)", url: "https://www.opec.org/opec_web/en/about_us/24.htm" },
    { label: "Levenstein & Suslow (2006), “What Determines Cartel Success?”, Journal of Economic Literature — the survey of cartel lifespans and causes of death", url: "https://www.aeaweb.org/articles?id=10.1257/jel.44.1.43" },
    { label: "Green & Porter (1984), “Noncooperative Collusion under Imperfect Price Information”, Econometrica — punishment phases as the cost of collusion", url: "https://www.jstor.org/stable/1911462" },
    { label: "Eyal & Sirer (2014), “Majority is not Enough: Bitcoin Mining is Vulnerable” — the selfish-mining paper (arXiv)", url: "https://arxiv.org/abs/1311.0243" },
    { label: "Calvano, Calzolari, Denicolò & Pastorello (2020), “Artificial Intelligence, Algorithmic Pricing, and Collusion”, AER — algorithms discovering trigger strategies", url: "https://www.aeaweb.org/articles?id=10.1257/aer.20190623" },
  ],
};
