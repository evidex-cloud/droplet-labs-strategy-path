export default {
  id: "your-opportunities",
  stage: "∞",
  order: 2,
  title: "Your Opportunities: Research, Building, Investing & Product",
  difficulty: "infinity",
  prereqs: ["open-problems", "entrepreneur-as-designer", "founder-strategy-ai"],

  oneLiner:
    "The three disciplines in this course share one strange habit: **they produce results far faster than the world absorbs them.** Vickrey wrote down the auction theory in 1961; the FCC first used it in 1994. Gale and Shapley published their algorithm in 1962; it fixed the American residency market in 1998. Kahneman and Tversky published prospect theory in 1979; it became Nudge in 2008. A thirty-year lag is where the opportunities live. This lesson writes an honest “what to do next” for each of the four seats in this course — founder, product/developer, investor, scholar: ten theses you could build a company on, one career path called mechanism engineering, a mechanism-design lens for due diligence (not investment advice), and a map into the research conversation. The methods are the course's. The judgment is yours.",

  intuition: `
After twenty stages you hold three lenses: game theory gives structure, mechanism design gives leverage, behavioral economics gives correction. The question is plain: **wearing them, what can you do that other people cannot?**

Start with a recurring fact: almost every world-changing mechanism in this course took roughly thirty years to go from paper to practice:

- Vickrey's 1961 paper “Counterspeculation, Auctions, and Competitive Sealed Tenders” contained the second-price auction and the seed of revenue equivalence (Stage 6.1). The first economist-designed FCC spectrum auction ran in 1994 (Stage 15.2). **33 years.**
- Gale and Shapley wrote down deferred acceptance in seven pages in 1962 (Stage 7.1). The Roth–Peranson redesign of the National Resident Matching Program went live in 1998 (Stage 15.5). **36 years.**
- Kahneman and Tversky published prospect theory in 1979 (Stage 8.2). Thaler and Sunstein turned it into policy with Nudge in 2008 (Stage 9.4). **29 years.**

Why so slow? Not because the theory is hard. Because **putting a mechanism into the world requires a combination of skills that theorists usually lack and practitioners usually do not know they are missing**: understand the theorem, and also write the code, sell it, and carry the responsibility when it fails. The combination is scarce, so the lag is long; and because the lag is long, every new result sits inside a ring of unclaimed ground. Stage ∞.1 listed the unsolved problems — the frontier. This lesson is about the ground next to it: results that are **solved but unused**. That is where most people can actually step.

The seats see different ground. A founder's edge is **shipping** the mechanism: one auction or matcher running on real users persuades more than a hundred papers. An investor's edge is **pricing** it: which mechanism becomes a moat. A scholar's edge is **proving** it: the odd behavior a live mechanism produces is raw material for the next theorem. A product person's edge is **testing** it: Stage 16.4's experimental design is the only road from “I think” to “the data say.”

One meta-skill runs through all four seats: the five-step method of Stage 16.1. **Read the situation in front of you as a game** — players, information, payoffs, order of moves — then ask the question this course has trained you to ask: **“Who could design this better?”** If the honest answer is “nobody is doing it,” you have found unclaimed ground.

One caveat up front: on investing, this lesson offers frameworks and historical cases only and **is not investment advice**. The ten founder theses will be wrong in detail and roughly right in structure — targets to practice on, not answers to copy.

**In this lesson we break it into six pieces:**

- **① The lag is the opportunity: three thirty-year timelines and four seats**
- **② For founders: ten theses derived from the course**
- **③ For product people and developers: from reading to building — the mechanism engineer's portfolio**
- **④ For investors: due diligence through a mechanism-design lens (not advice)**
- **⑤ For scholars and the curious: entering the research conversation**
- **⑥ The honest close: methods, not answers; judgment, not lenses**
`,

  mechanics: `
### ① The lag is the opportunity: three thirty-year timelines and four seats

Draw the three lines, each from publication to first deployment at scale:

<figure><svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">From paper to practice: three lags of roughly thirty years</text><line x1="70" y1="215" x2="600" y2="215" stroke="var(--line)" stroke-width="1.5"/><g font-size="10.5" fill="var(--muted)" text-anchor="middle"><text x="70" y="233">1955</text><text x="158" y="233">1965</text><text x="246" y="233">1975</text><text x="334" y="233">1985</text><text x="422" y="233">1995</text><text x="510" y="233">2005</text><text x="598" y="233">2015</text></g><g stroke="var(--line)" stroke-width="1"><line x1="70" y1="212" x2="70" y2="218"/><line x1="158" y1="212" x2="158" y2="218"/><line x1="246" y1="212" x2="246" y2="218"/><line x1="334" y1="212" x2="334" y2="218"/><line x1="422" y1="212" x2="422" y2="218"/><line x1="510" y1="212" x2="510" y2="218"/><line x1="598" y1="212" x2="598" y2="218"/></g><defs><marker id="arrowOppEn" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><line x1="122.8" y1="70" x2="410" y2="70" stroke="var(--orange)" stroke-width="3" marker-end="url(#arrowOppEn)"/><circle cx="122.8" cy="70" r="5" fill="var(--blue)"/><circle cx="413.2" cy="70" r="5" fill="var(--green)"/><text x="122.8" y="52" text-anchor="start" font-size="10.5" fill="var(--ink)">Vickrey 1961: auction theory</text><text x="413.2" y="52" text-anchor="end" font-size="10.5" fill="var(--ink)">FCC spectrum auction 1994</text><text x="268" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">33 years</text><line x1="131.6" y1="125" x2="445" y2="125" stroke="var(--orange)" stroke-width="3" marker-end="url(#arrowOppEn)"/><circle cx="131.6" cy="125" r="5" fill="var(--blue)"/><circle cx="448.4" cy="125" r="5" fill="var(--green)"/><text x="131.6" y="107" text-anchor="start" font-size="10.5" fill="var(--ink)">Gale–Shapley 1962: deferred acceptance</text><text x="448.4" y="107" text-anchor="end" font-size="10.5" fill="var(--ink)">NRMP redesign 1998</text><text x="290" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">36 years</text><line x1="281.2" y1="180" x2="533" y2="180" stroke="var(--orange)" stroke-width="3" marker-end="url(#arrowOppEn)"/><circle cx="281.2" cy="180" r="5" fill="var(--blue)"/><circle cx="536.4" cy="180" r="5" fill="var(--green)"/><text x="281.2" y="162" text-anchor="start" font-size="10.5" fill="var(--ink)">Kahneman–Tversky 1979: prospect theory</text><text x="536.4" y="162" text-anchor="end" font-size="10.5" fill="var(--ink)">Nudge 2008</text><text x="408" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">29 years</text></svg><figcaption>Blue dots mark publication, green dots first deployment at scale. The three lags average about 33 years — a gap in which the theory was already right and nobody had built it.</figcaption></figure>

Put the 33-year average on your timeline: results published around 2020 — Calvano and co-authors on algorithmic collusion (Stage 17.2), equilibria among AI agents (Stage 19.1), robust mechanism design (Stage ∞.1) — would at the historical pace be “fully deployed” around 2050. You do not have to wait.

Why is the lag so long? Three costs, each corresponding to a kind of person:

- **Translation cost.** Theorems are written for mathematicians; mechanisms must be installed in law, code and a sales pitch. Whoever does this is the “economic engineer” — Roth's 2002 “The Economist as Engineer” is the job description (Stage 7.2).
- **Verification cost.** A mechanism incentive compatible on paper may not be on real people (Stage 13.2). Someone has to run the experiment (Stage 16.4).
- **Credibility cost.** Whoever adopts a new mechanism owns the failure. Before Roth redesigned the NRMP, hospitals and residents had argued for years over whether the old algorithm favored hospitals; somebody had to sign.

Map the costs onto the seats and you have each seat's **edge**. Founders carry translation and credibility: you make the mechanism a product and answer for the outcome. Product people carry verification: you run it on live traffic. Investors carry pricing: you judge which translation becomes a moat. Scholars carry proof: you turn the live system's anomalies into theorems. One game, four chairs — the demo lets you switch chairs and watch the same list re-rank.

### ② For founders: ten theses derived from the course

Each of the ten follows one template: **motivation (which stage) → core mechanism → moat logic (one of the six categories of Stage 19.6) → main risk → why now → first customer.** None of it is investment advice or a product spec. Each thesis is a theorem read backwards: “if this is true, who should be paying for it?”

**(1) Provenance and reputation infrastructure for an AI-flooded web.** Motivation: Stage 17.1's ratings and Stage 18.4's Sybil attacks. When a review or a résumé costs nothing to generate, every system that quietly relied on the signal “this took effort to write” (Stage 4.2) fails at once. Mechanism: verifiable proof of origin plus calibrated attestations — endorsers pay a reputational cost for endorsing wrongly (Stage 17.1's shrinkage, Stage 19.4's calibration). Moat: a reputation network bound to identity (category 1) — the earlier it accumulates, the harder to move. Risk: without an identity layer, Sybils forge attestations in bulk; the product must first solve “one person, one voice.” Why now: producing content became orders of magnitude cheaper in two years; verifying it did not. First customer: hiring and second-hand platforms whose ratings are being diluted by generated content.

**(2) Collusion audits and compliance tooling for algorithmic pricing.** Motivation: Stages 17.2 and 19.1 — independently trained pricing algorithms learn tacit collusion, and antitrust law handles only collusion with communication. Mechanism: deviation testing as a service. Given sellers' price series, construct counterfactuals (is a cost shock passed through? does a rival's cut trigger retaliation?) and output a “looks like collusion” score. Example: four sellers' prices stay within 2% of each other for 90 days and none passes through a 10% cost cut — nearly impossible under Bertrand competition (Stage 11.1), natural under Stage 3.4's trigger strategies. Moat: regulation and compliance (category 3) — once a regulator accepts your test, you are the standard. Risk: regulatory tempo; rules can sit still for a decade or land overnight. Why now: EU and US enforcers have reportedly opened algorithmic-pricing inquiries. First customer: large retailers and platforms using third-party pricing software — the first to be asked “what is your algorithm doing?”

**(3) Market-design consulting and software for vertical marketplaces.** Motivation: Roth's three principles in Stage 7.4 — thickness, congestion, safety. Nearly every vertical marketplace (used equipment, clinical-trial recruitment, legal outsourcing) fails on one of the three without knowing the failure has a name. Mechanism: diagnostics (which side is too thin? are deals dying in congestion? are participants trading off-platform because it feels unsafe?) plus ready-made deferred-acceptance matching (Stage 7.1) for hiring, allocation and scheduling. Moat: liquidity in thin markets (category 1) and workflow embedding (category 6). Risk: each vertical is small and consulting does not scale. Why now: AI agents make buyer multi-homing cheap (Stage 19.6); what they cannot manufacture is a counterparty in a thin market. First customer: a vertical-platform founder writing up their third failed cold start (Stage 7.5).

**(4) Incentive-design tooling for gig and creator platforms.** Motivation: Stage 17.4's bonuses and rankings and Stage 17.3's attention auctions. Payouts are usually “pro rata by plays” — the 1/n problem of Stage 12.1 plus the Sybil problem of Stage 18.4: bot farms take money from real creators. Mechanism: replace linear-by-volume payouts with identity thresholds and quality signals (peer prediction, Stage 19.2). Moat: learning speed (category 5) — a team that recalibrates weekly against platform data understands the creators better than the platform's own growth team. Risk: platforms rarely outsource payout rules; you may be limited to auditing. Why now: opaque revenue sharing has become a public reputational problem for platforms. First customer: the operations lead at a mid-sized creator platform whose KPI is top-creator churn.

**(5) Calibrated-trust interfaces for AI products.** Motivation: Stage 19.4 — people trust AI too much (automation bias) or too little, and both destroy the product's value. Mechanism: forcing functions (mandatory checkpoints), genuinely calibrated confidence displays (“when I say 80%, am I right 80% of the time?”), and reliance metrics (how often is output accepted unchecked?). Example: a legal-drafting assistant shows confidence in three bands and forces human review only in the lowest; if calibration is honest, review workload falls by roughly half with no rise in errors — testable with Stage 16.4's A/B design. Moat: brand as a promise to pay (category 4) — “our confidence is calibrated” is auditable and therefore worth money. Risk: calibrated displays look less confident, and short-run conversion may fall. Why now: liability for AI output is shifting from “user beware” to “vendor accountable.” First customer: AI vendors in regulated industries — medicine, finance, law.

**(6) Honest behavioral products: commitment devices and boosts.** Motivation: Stage 8.5's present bias, Stage 9.4's nudges and their critics, Stage 19.5's hypernudge — most “behavioral design” serves the platform, not the user. Mechanism: commitment devices on the user's side (rules today's self sets for tomorrow's self) and a “user's AI” that strips manipulation — spotting decoys, anchors and default traps (Stage 17.5). Moat: brand and reputation (category 4) — the value proposition is “we do not do that thing,” and one violation is fatal. Risk: users willing to pay not to be manipulated may be few — a hypothesis to test, not assume. Why now: AI agents shopping for users (Stage 19.6) give user-side mechanisms a technical carrier for the first time. First customer: employers buying benefits — they pay for employees' long-run behavior.

**(7) Market design for compute and inference.** Motivation: Stage 19.3 — GPU time and inference quotas are mostly allocated at fixed prices or first come, first served, while the auction theory of Stages 6.1 to 6.4 sits idle. Mechanism: queue mechanisms (order jobs by reported delay cost, charge VCG prices, Stage 5.3) and spot markets (batch auctions with reserves, Stage 6.3). Moat: complementarity with the model layer (category 6) — you do not build the model, you schedule it. Risk: envelopment — a cloud provider can build your auction into its console tomorrow. Why now: inference is the largest marginal cost line for most AI products. First customer: mid-sized companies where teams share a GPU cluster and the fight over it has turned political.

**(8) Data markets and attribution.** Motivation: Stage 19.2 — training data is AI's raw material, yet it is priced at zero (scraping) or as a bulk license; nobody pays by “how much this record contributed.” Mechanism: Shapley-style contribution pricing (Stage 5.3's VCG idea reversed: paid for the marginal value you add rather than charged for the marginal harm you impose) and peer prediction to assess quality without ground truth. Moat: switching costs rooted in data about you (category 2) once suppliers' histories accumulate with you. Risk: exact Shapley values are exponential to compute, and suppliers may game the approximation (Stage 5.2's IC question). Why now: copyright litigation and licensing deals are setting the first benchmarks for “data has a price.” First customer: publishers and trade associations holding specialized corpora.

**(9) Public-goods funding rails with an identity layer.** Motivation: Stage 12.1's free riding and Stage 18.2's quadratic funding. QF is beautiful on paper and collapses without identity: 100 real people each giving 1 dollar produce a match of (Σ√1)² = 100² = 10,000; one person splitting 100 dollars across 100 wallets produces the same 10,000. The mechanism cannot tell them apart. Mechanism: pairwise-bounded QF, retroactive funding (pay after seeing results, turning moral hazard into ex-post evaluation, Stage 4.5), and a verifiable identity layer. Moat: a network bound to identity (category 1). Risk: the identity layer is itself a public good — who pays for it? Why now: open-source and AI-safety funders want allocation methods more resistant to lobbying (Stage 12.4) than committee scoring. First customer: foundations and open-source grant programs.

**(10) Experimentation infrastructure for mechanism changes.** Motivation: Stage 16.4 — an A/B test inside a marketplace is nothing like one on a web page: put half the users on the new mechanism and the other half's behavior changes too (interference), and the measured effect is wrong. Mechanism: switchback designs (alternating time blocks), cluster randomization (by city), and estimators built for equilibrium effects. Moat: learning speed (category 5) and workflow embedding (category 6). Risk: only platforms need this, and the largest build it themselves. Why now: as mechanisms iterate faster, “we changed the rule and do not know what happened” is a platform's most expensive blind spot. First customer: second-tier marketplaces — large enough to have interference, small enough to lack an experimentation team.

The common structure: **each of the ten is “a proven theorem plus an unpaid translation cost.”** They fall into two groups — those that depend on AI (2, 5, 7, 8) and those that depend only on trust, identity and matching (1, 3, 4, 6, 9, 10). If foundation models stopped improving tomorrow, none of the second group would die. Mechanisms for trust outlast mechanisms for prediction, because they fight human nature, not technology.

### ③ For product people and developers: from reading to building — the mechanism engineer's portfolio

Stage 4.2 gave the logic of signaling: a signal separates only if it is more expensive for the low type. “I have read many papers” is cheap for everyone and separates nobody. **A mechanism that has run on real data** is expensive for someone who has never built one, so it separates. For product people and developers, “what to do next” is one item: turn the course's demos into products.

**Four projects, each starting from a demo in this course:**

- **An auction with reserve prices.** Start from the Myerson calculator of Stage 6.3 and build a service that collects bids, computes virtual values, sets a reserve and settles. Add what the demo lacks: log every gap between reported bid and inferred value (in a sealed second-price auction they should be equal) — your record of incentive-compatibility violations.
- **A deferred-acceptance matcher.** Start from the Stage 7.1 demo and match internships, mentors or shifts. Real data forces what the demo skips: ties, capacity limits, and people gaming their rankings — whether Stage 7.2's stability and strategy-proofness hold on real humans.
- **A quadratic-funding round with Sybil defenses.** Start from Stage 18.2, implement pairwise-bounded matching, and attack it with synthetic Sybils (one donor split into k wallets). At k = 10, how much does naive matching inflate, and how much survives pairwise bounding?
- **A reputation score with Bayesian shrinkage.** Start from Stage 17.1. A seller with 2 reviews averaging 5.0 versus one with 50 reviews averaging 4.6 — who ranks higher? Shrink toward a prior mean μ = 4.0 with strength k = 5: the first gets (2×5.0 + 5×4.0)/(2 + 5) ≈ 4.29, the second (50×4.6 + 5×4.0)/(50 + 5) ≈ 4.55. The second ranks higher, and you can explain exactly why.

Step two is **measurement**: flag IC violations in the logs (first item on the Stage 16.3 checklist), record reliance (Stage 19.4), run a real experiment (Stage 16.4, even with a few hundred participants), and write it up with numbers. Step three: publish. A repository with four working mechanisms is, for a team hiring a “market design engineer,” the most expensive signal available — and therefore the most credible.

**Mechanism engineer is a real job.** When Roth wrote “The Economist as Engineer” in 2002 it was an aspiration. Today, as publicly known, Amazon, Uber, Airbnb, Google, Meta, Microsoft, LinkedIn, Lyft and DoorDash all run economics or market-design teams working on pricing, matching, auctions and experimentation (Stages 15.4 and 15.5 tell two origin stories). What they lack is not people who understand theorems but **people who can turn a theorem into code and own what happens when it ships.** Your portfolio is built for that gap.

An honest warning: failures on this path are almost never mathematical but the ones Stage 16.5 catalogs — assuming rationality, ignoring the information structure, treating an anecdote as a law. Say which assumption broke; that proves more than “the effect improved 8%.”

### ④ For investors: due diligence through a mechanism-design lens (not advice)

First, plainly: what follows points the course's tools at investment decisions as an object of analysis only. **It is not investment advice**; any actual decision deserves a licensed professional.

The investor's edge is pricing mechanisms. Five questions:

**(1) Read the business as a game.** Who are the players — customers, suppliers, the platform, regulators? Is the customer relationship a one-shot or a repeated game (Stage 3.1)? What is the company's **added value** — how much smaller is the pie without it (Stage 11.5)? Stage 19.6 gave the formula: added value = Σ vₖ (1 − rₖ), where rₖ is the share of value component k that someone else can replicate. Ask the founder to fill in that table; the rows they cannot fill are where diligence goes.

**(2) Check the company's own incentive chain.** The 2008 case in Stage 15.3 supplied the sharpest question: **who got paid before the risk materialized?** Rating agencies were paid before the bonds defaulted; mortgage brokers before the loans went bad. Ask the same of a startup: commissions at signing or at collection? Growth bonus on sign-ups or 90-day retention? On the cap table of Stage 10.5, liquidation preferences and participation rights set the valuation at which founders will seriously negotiate an exit. These structures decide whether the dashboard can be believed.

**(3) Evaluate moats as commitment and information.** Entry deterrence in Stage 11.2 is credible only when backed by sunk costs. Of the six moat categories in Stage 19.6, which survive AI? One stress test: **if the foundation-model provider shipped your feature tomorrow, would your customers leave?** If yes, the moat is an illusion. If no, say why — almost always identity, reputation, compliance or liquidity in a thin market.

**(4) Do behavioral due diligence on yourself.** Overconfidence, Stage 8.4: what was the error on your last three-year revenue forecast? The winner's curse, Stage 6.2: in a hot round ten funds value the company and the highest bid wins; with ±30% noise per estimate, the winner is almost certainly the most optimistic, and winning is itself evidence of overpaying. Stage 13.4's limits of arbitrage: even when you are right, the market can stay wrong for a long time. And Tetlock's evidence from Stage 8.4: experts' long-range political and economic forecasts perform on average about as well as chance; only a few “superforecasters” beat it consistently, through frequent updating, calibration and a willingness to say “I don't know.” Humility here is not a virtue. It is data.

**(5) Draw a platform-risk map.** Regulation is a game (Stage 12.4): who lobbies, who pays? Sybil and collusion exposure (Stages 18.4 and 17.2): can the core metrics be forged in bulk? Could the pricing algorithm be “colluding” without anyone knowing?

**A worked example: two companies with identical metrics.** Two SaaS companies, each with 5 million in annual recurring revenue, 15% monthly growth and 120% net revenue retention — indistinguishable on the numbers. Now look at the incentive chains:

<table class="pm"><tr><th></th><th>Company A</th><th>Company B</th></tr><tr><th>Sales commission</th><td>Paid in full at signing</td><td class="hl">Paid over 12 months as cash is collected; clawed back on refunds</td></tr><tr><th>Growth-team bonus</th><td>Per new sign-up</td><td class="hl">Per paying user retained at 90 days</td></tr><tr><th>Revenue recognition</th><td>Full contract value in month one</td><td class="hl">Monthly, audited</td></tr><tr><th>Founder liquidation preference</th><td>2x participating (Stage 10.5)</td><td class="hl">1x non-participating</td></tr><tr><th>Whose 5 million do you trust?</th><td>Discount it</td><td class="hl">Close to face value</td></tr></table>

Every number at A was produced before the risk materialized: sales is paid to sign customers who may refund, growth is paid for sign-ups who may not stay, revenue is booked before churn. B's came after the risk. **The same 5 million: one is a promise, the other a fact.** A is not necessarily fabricating anything; its numbers simply contain more you cannot observe, and the moral hazard of Stage 4.5 requires a discount.

### ⑤ For scholars and the curious: entering the research conversation

The scholar's edge is proof. Four doors:

**Journals and venues.** General: Econometrica, the American Economic Review, the Journal of Political Economy, the Quarterly Journal of Economics, the Review of Economic Studies. Theory: Games and Economic Behavior, the Journal of Economic Theory. Management and marketing: Management Science, Marketing Science. Computer science: ACM EC (Economics and Computation), AAMAS, and the mechanism-design and multi-agent workshops at NeurIPS and ICML. Behavioral and experimental: the Journal of Behavioral and Experimental Economics. Reading path: the planner in Stage 14.5.

**Communities and summer schools.** As publicly known: the Stony Brook Center for Game Theory hosts an international conference every summer; the Stanford Institute for Theoretical Economics (SITE) and the NBER's market-design program hold regular meetings; experimental economists gather around the Economic Science Association. The point is not the talks but finding the two or three people on your problem — Roth's thickness principle (Stage 7.4) applies to the academic market too.

**Thesis topics are sitting in Stage ∞.1.** Robust mechanism design (how the Wilson doctrine lands on real people), behavioral mechanism design (what incentive compatibility means under bounded rationality, Stage 13.2), AI–AI equilibria (what equilibrium means when players are learning algorithms, Stage 19.1). Each has a sub-question that fits in a year.

**Replication is an underrated contribution.** Stage 9.5 covered the replication crisis: classic behavioral effects shrank by half or vanished in large samples. A rigorous replication — especially one carrying a lab effect into a real market — is often worth more than a new small-effect paper, and it takes discipline rather than inspiration.

**The interdisciplinary edges are the richest.** Computer science and economics (algorithmic mechanism design, games among AI agents); psychology and economics (the experimental base of behavioral mechanism design); law and mechanism design (liability for algorithmic collusion, data property rights, platform regulation). The longest lags sit where two disciplines each assume the other is responsible.

### ⑥ The honest close: methods, not answers; judgment, not lenses

This course gives you **methods**, not answers. The theses, projects, diligence questions and research doors above will all be wrong in detail — markets, rules and models change. Their structure will roughly hold: the lag persists, someone still pays the translation cost, and trust and identity outlast prediction.

One thing the lenses cannot do for you: Stage 13.5 introduced Knight's 1921 distinction between **risk**, uncertainty with a probability, and **uncertainty**, which has none. The lenses compute risk. Facing Knightian uncertainty — which of the ten theses will hold in your time and place — only judgment can choose. Judgment is not a mystical faculty outside the lenses; it is what is left after wearing them in the world, being wrong, updating, and being wrong again.

Finally, the one moat you fully control. The reputation game of Stage 3.3 explains why a chain store fights an unprofitable price war: it cares how the next market reads it. You and your own reputation are in an infinitely repeated game too. Every honest post-mortem, every number you did not inflate, every “I was wrong” is a deposit. Markets, regulators and models are not in your hands. This is.

Take it into Stage ∞.3: analyze a situation and design a mechanism by hand. This time, the situation is your own.
`,

  demo: "opportunity-finder",

  analogy: `
Picture a mining district that has just been surveyed. Over sixty years the geological team — the theorists — drew a precise map of the ore bodies: copper here, gold there, depth and grade marked, the maps published openly in journals. Yet only a handful of shafts dot the district. Between the map and a working mine lie roads, permits, equipment and crews — things geologists do not do. Thirty years pass, most of the ore is still underground, and the map-makers have collected their Nobel prizes.

Now you stand at the edge of the district with the map. **The miner** (the founder) sees which ore body is closest to the road — the ten theses are ten ore bodies near the road. **The equipment builder** (the product person or developer) sees that the first job is a drill that works, tested on real rock — your portfolio is that drill. **The financier** (the investor) sees whose mine keeps its books after the ore comes out and whose before — the incentive chain decides whose accounts to trust. **The geologist** (the scholar) sees where the rock does not match the map — the anomalies are where the next map begins.

The map is public. What is scarce is the ability to turn it into a mine — precisely what this course teaches: read the situation as a game, design the rules backwards from the goal, treat real people's deviations as constraint and lever. The ore is there, untouched for thirty years. You do not have to wait until 2050.
`,

  misconceptions: [
    "**“If the theory is already proven, the opportunity must already be taken.”** — The opposite. Vickrey to the FCC took 33 years, Gale–Shapley to the NRMP 36, prospect theory to Nudge 29. The lag exists not because nobody knew the theory but because the combination of skills needed to translate a theorem into code, law and a sales pitch — and own the result — is scarce. Proven but undeployed is exactly the unclaimed ground this lesson describes.",
    "**“The ten theses are this course's recommended startups or investments.”** — They are not. They are practice targets made by reading the course's theorems backwards (“if this is true, who should pay?”). They will be wrong in detail and roughly right in structure. This lesson explicitly offers no investment or business advice; Knightian uncertainty (Stage 13.5) means only your judgment can pick which thesis holds in your time and place.",
    "**“The best opportunities are all in AI.”** — Only four of the ten depend on AI; the other six depend only on trust, identity and matching. If foundation models stopped improving tomorrow, none of those six would die. Mechanisms for trust outlast mechanisms for prediction because they fight human nature rather than technology — toggle the AI interest off in the demo and see which theses survive.",
    "**“Due diligence means checking whether the metrics are good.”** — Two companies with identical metrics can have opposite incentive chains: one pays commissions at signing, books full contract value in month one and rewards sign-ups; the other pays commissions as cash arrives, recognizes revenue monthly under audit and rewards 90-day retention. Stage 15.3's question — who got paid before the risk materialized — decides how much of the same 5 million is a promise and how much is a fact.",
    "**“To enter research you need a completely new idea.”** — Replication is a badly underrated contribution (Stage 9.5): carrying a laboratory effect into a real market and testing it rigorously is often worth more than a new small-effect paper. Every open problem in Stage ∞.1 contains a one-year sub-question, and the interdisciplinary edges — CS and economics, psychology and economics, law and mechanism design — have the longest lags and the most unclaimed ground.",
  ],

  quiz: [
    {
      q: "This lesson uses three timelines to argue that the lag is the opportunity. Which pairing has the right dates?",
      options: [
        "Vickrey 1961 → FCC spectrum auction 1994",
        "Gale–Shapley 1962 → NRMP redesign 1984",
        "Kahneman–Tversky 1979 → Nudge 1998",
        "Nash 1950 → FCC spectrum auction 1994",
      ],
      answer: 0,
      explain: "Vickrey's 1961 auction paper to the first FCC spectrum auction in 1994 (Stage 15.2) is 33 years. The Roth–Peranson NRMP algorithm went live in 1998 (1984 is the year of Roth's paper analyzing the NRMP); Nudge was published in 2008; Nash's 1950 equilibrium concept was not the direct theoretical source of the FCC design.",
    },
    {
      q: "Two SaaS companies have identical ARR, growth and net retention. Under this lesson's diligence framework, which fact should most raise your trust in one company's numbers?",
      options: [
        "Its founder tells a more compelling fundraising story",
        "Its sales commissions are paid as cash is collected with clawbacks, and revenue is recognized monthly under audit",
        "Its valuation is higher, so the market must like it more",
        "Its sign-up count is growing faster",
      ],
      answer: 1,
      explain: "Stage 15.3's question is who gets paid before the risk materializes. Commissions paid after collection and revenue recognized after customers actually stay mean the numbers were produced after the risk, with less unobservable content. Narrative is a cheap signal in the AI era (Stage 19.6); a higher valuation should trigger winner's-curse caution (Stage 6.2); sign-ups are the metric most easily distorted by incentives.",
    },
    {
      q: "A seller with 2 reviews averaging 5.0 versus a seller with 50 reviews averaging 4.6. Shrinking toward a prior mean of 4.0 with prior strength 5, who scores higher after shrinkage?",
      options: [
        "The first: a 5.0 average is higher and shrinkage cannot change the order",
        "They tie",
        "The second: roughly 4.55 versus 4.29",
        "They cannot be compared because the sample sizes differ",
      ],
      answer: 2,
      explain: "The shrinkage formula is (n·x̄ + k·μ)/(n + k). The first seller gets (2×5.0 + 5×4.0)/7 ≈ 4.29; the second gets (50×4.6 + 5×4.0)/55 ≈ 4.55. A high average on few reviews is pulled toward the prior — the basic tool the reputation systems of Stage 17.1 use against “two five-star reviews.”",
    },
    {
      q: "Of the ten founder theses, which group would be least affected if foundation models stopped improving tomorrow?",
      options: [
        "Compute-market design and data markets with attribution",
        "Calibrated-trust interfaces and algorithmic-pricing compliance audits",
        "Provenance and reputation infrastructure, vertical market design, and identity-backed public-goods funding",
        "All ten depend equally on AI progress",
      ],
      answer: 2,
      explain: "The lesson splits the ten into theses that depend on AI (compliance audits, trust interfaces, compute markets, data markets) and theses that depend only on trust, identity and matching (reputation infrastructure, vertical market design, gig incentives, honest behavioral products, public-goods funding, experimentation infrastructure). The second group fights human nature rather than technology, so it is more durable — which is what toggling AI off in the demo is meant to show.",
    },
    {
      q: "In naive quadratic funding, what matching amounts result from 100 real people each giving 1 dollar, versus one person splitting 100 dollars across 100 wallets?",
      options: [
        "10,000 and 100",
        "10,000 and 10,000",
        "100 and 100",
        "100 and 10,000",
      ],
      answer: 1,
      explain: "Naive QF matches (Σ√cᵢ)², which is (100×1)² = 10,000 in both cases — the mechanism cannot distinguish real people from Sybils (Stage 18.4). That is exactly why thesis 9 requires an identity layer and pairwise-bounded QF (Stage 18.2).",
    },
  ],

  further: [
    { label: "Alvin E. Roth, “The Economist as Engineer: Game Theory, Experimentation, and Computation as Tools for Design Economics,” Econometrica (2002) — the job description for mechanism engineers (Roth's homepage)", url: "https://web.stanford.edu/~alroth/" },
    { label: "Nobel Prize in Economic Sciences 2012 (Roth and Shapley): the official account of stable allocations and the practice of market design", url: "https://www.nobelprize.org/prizes/economic-sciences/2012/summary/" },
    { label: "Buterin, Hitzig & Weyl (2019), “A Flexible Design for Funding Public Goods” — the original quadratic-funding paper (arXiv)", url: "https://arxiv.org/abs/1809.06421" },
    { label: "Frank H. Knight, Risk, Uncertainty and Profit (1921) — the classic distinction between risk and uncertainty (full text at Econlib)", url: "https://www.econlib.org/library/Knight/knRUP.html" },
    { label: "ACM SIGecom: the Economics and Computation conference and community — the main door into the CS–economics intersection", url: "https://www.sigecom.org/" },
  ],
};
