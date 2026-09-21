export default {
  id: "chicago-vs-thaler",
  stage: 13,
  order: 4,
  title: "Rational vs Behavioral: Becker, Chicago & Thaler's Thirty-Year Fight",
  difficulty: "systems",
  prereqs: ["replication-limits", "prospect-theory", "does-anyone-play-nash"],

  oneLiner:
    "From Thaler's first “anomalies” paper in 1980 to his Nobel in 2017, the Chicago school and behavioral economics argued for more than thirty years. Chicago said: **assumptions need not be realistic, predictions must be right, and markets weed out mistakes**. Thaler said: **the mistakes are real, and they do not wash out in markets either**. This lesson lays out the strongest version of each side and then asks where the fight actually landed. The answer is not a winner but a better question — for every claimed “irrationality,” ask **who profits from it and who would arbitrage it away**. That question sits underneath every pricing decision, every contrarian bet, and every attempt to govern your own team's biases.",

  intuition: `
In 1962 Gary Becker of the University of Chicago published a paper that looked like heresy for a Chicago economist: “Irrational Behavior and Economic Theory.” He assumed consumers were **not rational at all** — buying at random, or out of habit — and proved that as long as they faced a budget constraint, **market demand still slopes downward**. Becker's conclusion was sharp: the most important law in economics does not need rational people. It needs **constraints**.

Eighteen years later Richard Thaler, then at Cornell, published “Toward a Positive Theory of Consumer Choice” (1980), a catalogue of things the rational model could not explain. People refuse to sell what they own unless offered far more than they would pay to buy it (the endowment effect). Money already spent changes future decisions (sunk costs). From 1987 he ran a column in the Journal of Economic Perspectives titled “Anomalies,” one hole in the rational model per issue. To Chicago, this looked like exactly what it was: **a list without a theory**.

Then, in 1995, Thaler moved to Chicago's business school — **into the opponent's home**. Merton Miller, the 1990 Nobel laureate, asked why he had not blocked the hire, answered roughly: **“each generation has to make its own mistakes.”** Eugene Fama, father of the efficient-markets hypothesis, became his golf partner and public opponent. In 2013 Fama and Robert Shiller shared the Nobel in the same year — one for showing markets are efficient, the other for showing they have bubbles. The committee was admitting that **the argument had produced no winner, only a division of territory**.

Why should founders and investors study this? Because it is a methodological lesson. **“People make mistakes” and “mistakes affect outcomes” are two different claims.** A mistake made in the lab may, in a market, be eaten by a competitor, erased by an arbitrageur or averaged away — or it may not. Chicago tells you when it will; Thaler when it will not. Stage 8.2 taught you loss aversion, Stage 9.5 told you how much of it replicates, and Stage 13.1 asked whether anyone plays Nash. This lesson asks the next question up: **even if individuals are not rational, will the market be rational on their behalf?**

The answer drives real decisions. Your customers are behavioral, but your **competitors** are rational and will arbitrage every gap in your pricing. You want to short an “obviously” overvalued market, but it can stay irrational longer than you can stay solvent — a lesson Long-Term Capital Management paid roughly 4.6 billion dollars to learn in 1998. You have tucked a “resort fee” into your hotel's fine print; will the market punish you? Gabaix and Laibson (2006): **it depends on how many customers cannot see the fee** — and an honest rival often cannot make money by exposing you.

**In this lesson we break it into six pieces:**

- **① Chicago's position, steelmanned: Friedman, Becker, Stigler and Fama**
- **② Thaler's campaign: anomalies that survive markets, and the limits of arbitrage**
- **③ Where the debate landed: five conclusions most economists now accept**
- **④ The methodological core: when “as if” is enough and when it is not**
- **⑤ Founder and investor applications: shrouded fees, rational rivals, contrarian bets and team biases**
- **⑥ Verdict: both sides won something, and one question to ask every time**
`,

  mechanics: `
### ① Chicago's position, steelmanned: Friedman, Becker, Stigler and Fama

State Chicago's case so well that Chicago itself would nod. It is not the slogan “people are rational” but five interlocking arguments.

**Argument one: assumptions need not be realistic; predictions are what count (Friedman 1953).** “The Methodology of Positive Economics” offered a famous image: a professional billiards player does not solve differential equations, but if you assume he plays **as if** he did, you will predict his shots extremely well. A theory is valuable for what it predicts, not for whether its assumptions photograph reality. Objecting that “people don't really maximize utility” is like objecting that billiards players don't do physics — true, and beside the point.

**Argument two: even irrational people produce downward-sloping demand (Becker 1962).** Imagine 2,000 consumers, each with 100 dollars, facing apples at price p and “everything else” at price 1, each picking a point on the budget line **completely at random**. At p = 1 the line runs from 0 to 100 apples, so the average random choice is 50 and total demand is about 100,000. Raise p to 2: nobody can afford more than 50, the average becomes 25, total demand falls to about 50,000. **Demand halved, and not one person deliberated.** “Inert” consumers who repeat last period's purchase unless they can no longer afford it give the same result: when the price rises, some are **pushed** by the budget line into buying less. Conclusion: **the law of demand comes from constraints, not from rational preferences**.

**Argument three: do not explain behavior by changing tastes (Stigler and Becker 1977, “De Gustibus Non Est Disputandum”).** If “preferences changed” can explain anything, it explains nothing. The discipline: **assume stable tastes and explain behavior through prices, incomes and constraints.** Becker carried it into crime (1968), the family (1981), discrimination (1957) and addiction — Becker and Murphy's 1988 “A Theory of Rational Addiction” predicts that an **announced future price increase reduces consumption today**, which cigarette data partly support. Squeeze the simplest model dry before reaching for another.

**Argument four: markets select against mistakes (Alchian 1950, Friedman 1953, Fama 1970).** Firms that err go bankrupt; traders that err run out of money; the survivors behave “as if” rational. Fama's 1970 efficient-markets hypothesis formalized this for finance: **prices reflect all available information**, because any predictable error is eaten by arbitrageurs until it vanishes.

**Argument five: behavioral economics is a list of anomalies without a theory (Gul and Pesendorfer 2008, “The Case for Mindless Economics”).** The subject matter of economics is **choice**, not feelings: “mental accounts” are either identifiable from choice data (then they are ordinary choice models) or not (then they are not economics). A list of biases with no unifying model cannot tell you which bias will appear in a **new** environment — explanatory power after the fact, no predictive power before it. After the replication crisis of Stage 9.5, this critique carries more weight.

Together, Chicago's position is a **discipline**: few assumptions, explain behavior through constraints and prices, trust competition to grind down individual noise, demand that theory predict in environments it has not yet seen. Thaler himself respected it.

### ② Thaler's campaign: anomalies that survive markets, and the limits of arbitrage

Thaler's strategy was clever. Instead of arguing in the laboratory, he **went hunting for anomalies on Chicago's proudest ground — financial markets**, where players are most professional and arbitrage cheapest. If mispricing survived even there, “markets wash out mistakes” would fail on its own terms.

**The equity premium puzzle.** Mehra and Prescott (1985) found that over roughly a century, U.S. stocks returned about 6 percentage points a year more than government bonds. Explaining that with the standard model requires an absurd coefficient of risk aversion (around 30 or more; plausible values are 1 to 3). Benartzi and Thaler (1995) offered **myopic loss aversion**: investors evaluate portfolios with the loss aversion of Stage 8.2 (λ ≈ 2.25) and **look at their accounts about once a year**. Over one year stocks lose money roughly a third of the time, and losses hurt 2.25 times as much as gains please, so the premium must be large. The evaluation horizon that matches a 6% premium comes out at almost exactly one year. **The market did not wash out this error, because the people making it are the market.**

**Closed-end fund discounts.** Lee, Shleifer and Thaler (1991): a closed-end fund holds a basket of listed stocks and is itself listed, so its price should equal the basket's value — yet it traded at an average discount of roughly 10%, and the discounts **moved together** with retail sentiment. If arbitrage were free, that could not survive a day.

**The winner's curse.** Stage 6.2 showed that in common-value auctions the highest bidder is usually the most optimistic, so winning means overpaying. Thaler's 1988 column showed oil companies, sports teams and acquirers falling in **repeatedly** — the players best able to afford advisers.

**Calendar effects.** The January effect, the weekend effect and their cousins have mostly **shrunk or vanished** after publication. On Chicago's side of the ledger: **anomalies that can be arbitraged cheaply do get arbitraged away.**

**The endowment effect and experience.** John List's 2003 field experiments at sports-memorabilia shows: **novice** traders showed the textbook endowment effect, **experienced** dealers almost none — a Chicago win. But the same paper marks the boundary: most people are novices in most markets that matter, and experience works only where **feedback is fast, consequences clear and repetitions many**.

**Why mistakes persist: the limits of arbitrage (Shleifer and Vishny 1997).** Behavioral finance's most important theoretical contribution, and the demo's second sandbox. Efficient markets assume arbitrageurs with unlimited capital and patience. Real arbitrageurs are **people managing other people's money**, under three constraints:

- **Arbitrage is risky.** Short a stock that is 20% overvalued and it may reach 60% before it falls — noise traders' next move is random (the “noise-trader risk” of De Long, Shleifer, Summers and Waldmann 1990).
- **Arbitrage is costly.** Borrowing shares costs money; when the price moves against you, margin is called.
- **Arbitrageurs have horizons.** Their capital comes from investors who withdraw when they see losses — **precisely when the mispricing is largest and the opportunity best**.

The result is a counterintuitive theorem: **the larger the mispricing, the less willing professional arbitrageurs are to attack it**, because a large error signals strong noise and high risk. Long-Term Capital Management in 1998 is the textbook case: a portfolio of “convergence trades” run by two Nobel laureates; after Russia's default the spreads widened instead of converging, positions levered roughly 25 to 1 lost about 4.6 billion dollars within weeks, and the Federal Reserve organized a rescue. **Most of LTCM's trades were eventually right. The fund did not live to see it.** GameStop in January 2021 is the modern version: the short sellers were right about the fundamentals, but a coordinated retail crowd drove the price from about 20 dollars to an intraday high near 480 within a month; Melvin Capital lost roughly 53%.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="160" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Becker: random choices still slope demand down</text><text x="480" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Thaler: the arbitrageur dies before convergence</text><line x1="50" y1="250" x2="300" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="50" y1="250" x2="50" y2="50" stroke="var(--line)" stroke-width="1.5"/><text x="300" y="268" text-anchor="end" font-size="10.5" fill="var(--muted)">apples →</text><text x="58" y="60" text-anchor="start" font-size="10.5" fill="var(--muted)">other goods</text><line x1="50" y1="90" x2="250" y2="250" stroke="var(--orange)" stroke-width="2"/><line x1="50" y1="90" x2="150" y2="250" stroke="var(--blue)" stroke-width="2"/><text x="252" y="243" text-anchor="start" font-size="10" fill="var(--orange-ink)">p = 1</text><text x="156" y="243" text-anchor="start" font-size="10" fill="var(--blue)">p = 2</text><circle cx="70" cy="106" r="2.5" fill="var(--orange)"/><circle cx="135" cy="158" r="2.5" fill="var(--orange)"/><circle cx="180" cy="194" r="2.5" fill="var(--orange)"/><circle cx="235" cy="238" r="2.5" fill="var(--orange)"/><circle cx="62" cy="109" r="2.5" fill="var(--blue)"/><circle cx="95" cy="162" r="2.5" fill="var(--blue)"/><circle cx="118" cy="199" r="2.5" fill="var(--blue)"/><circle cx="150" cy="170" r="6" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><circle cx="100" cy="170" r="6" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><defs><marker id="arrowCvTEn" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--ink)"/></marker></defs><path d="M143 170 L109 170" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#arrowCvTEn)"/><text x="150" y="184" text-anchor="start" font-size="10" fill="var(--orange-ink)">mean 50</text><text x="62" y="184" text-anchor="start" font-size="10" fill="var(--blue)">mean 25</text><text x="160" y="80" text-anchor="start" font-size="10.5" fill="var(--muted)">Double the price and random</text><text x="160" y="94" text-anchor="start" font-size="10.5" fill="var(--muted)">buyers halve their purchases:</text><text x="160" y="108" text-anchor="start" font-size="10.5" font-weight="700" fill="var(--ink)">the constraint is rational for them</text><line x1="350" y1="250" x2="610" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="350" y1="250" x2="350" y2="50" stroke="var(--line)" stroke-width="1.5"/><text x="610" y="268" text-anchor="end" font-size="10.5" fill="var(--muted)">time →</text><text x="358" y="60" text-anchor="start" font-size="10.5" fill="var(--muted)">price</text><line x1="350" y1="180" x2="610" y2="180" stroke="var(--green)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="606" y="194" text-anchor="end" font-size="10" fill="var(--green)">fundamental value V</text><line x1="350" y1="88" x2="610" y2="88" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="606" y="82" text-anchor="end" font-size="10" fill="var(--red)">short seller's margin line</text><polyline points="350,150 370,140 390,120 410,130 430,105 450,95 470,80 490,90 510,70 530,85 550,110 570,150 590,175 610,180" fill="none" stroke="var(--blue)" stroke-width="2"/><circle cx="350" cy="150" r="5" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="360" y="146" text-anchor="start" font-size="10" fill="var(--orange-ink)">short entry (20% overvalued)</text><circle cx="470" cy="80" r="7" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2.5"/><text x="480" y="66" text-anchor="start" font-size="10.5" font-weight="700" fill="var(--red)">margin call</text><text x="516" y="232" text-anchor="middle" font-size="10" fill="var(--muted)">…the price converges, but without you</text></svg><figcaption>Left: Becker 1962 — as the budget line pivots from p = 1 (teal) to p = 2 (blue), the mean random purchase falls from 50 to 25; demand slopes down with nobody being rational. Right: Shleifer–Vishny 1997 — short a 20% overvalued asset, noise traders push it higher first, and the arbitrageur hits the margin line before the price returns. Both conclusions true.</figcaption></figure>

### ③ Where the debate landed: five conclusions most economists now accept

Thirty years of argument produced five conclusions most economists on both sides now accept.

**Conclusion one: markets discipline some errors — and are harder on firms than on consumers.** Selection acts on players who **participate repeatedly, face fatal consequences and get clear feedback**. A firm that errs goes bankrupt; a consumer who errs overpays a little. Levitt and List (2007, 2008): the “altruism” and “fairness” of lab games shrink in real markets, while present bias, loss aversion and default effects remain robust in the field. So “markets wash out mistakes” needs a qualifier: **they wash out the supply side's mistakes; the demand side's remain — and are often monetized.**

**Conclusion two: individuals are behavioral, aggregates are sometimes “as if” rational — Becker's argument holds for demand curves and fails for asset prices and savings.** Aggregation needs errors that are **independent and offsetting**, with a constraint capping each person. Demand curves qualify. Asset prices do not: investors' errors are **correlated** (everyone gets optimistic and panics together — Shiller 1981), and leverage removes the budget line that would push a bubble back. Savings do not either: present bias (Stage 8.5) pushes almost everyone in the **same direction** — saving too little. **The test: are the errors independent, and is there a constraint pushing them back?**

**Conclusion three: the two professions merged.** Behavioral finance was certified mainstream in 2013 when Fama, Hansen and Shiller shared the Nobel. Behavioral industrial organization (Ellison's 2006 survey; Heidhues and Kőszegi's 2018 handbook chapter) reached a finding sharper than Thaler's original: **in competitive equilibrium, firms systematically exploit consumer biases** — shrouded fees, auto-renewals, decoy pricing (Stage 17.5). The market does not “fix” consumer errors; it **prices them and sells them** — unless competition on the hidden attribute itself is possible (part ⑤ works the numbers).

**Conclusion four: “structural behavioral economics” took over the toolbox.** Kőszegi and Rabin's 2006 reference-dependent preferences, Laibson's 1997 β–δ discounting, DellaVigna's 2009 field-evidence survey — this generation uses **Chicago's tools (optimization, equilibrium, structural estimation) with behavioral primitives (loss aversion, present bias, limited attention)**. These models have parameters that can be estimated, falsified and transported — Gul and Pesendorfer's demand, met.

**Conclusion five: the replication crisis partly vindicated Chicago's skeptics.** As Stage 9.5 explained, widely cited effects shrank or vanished in preregistered replications; DellaVigna and Linos (2022) found academic nudge papers report average effects of about 8.7 percentage points while government nudge units get about 1.4. **A list of biases without theoretical discipline really does inflate into false positives.**

### ④ The methodological core: when “as if” is enough and when it is not

For a first-principles thinker, the most valuable part of this fight is a methodological question: **when does the realism of assumptions matter?** Friedman said never; Thaler said always. The right answer lies between.

**When you only want to predict within the existing environment, “as if” is enough.** The billiards analogy works because the table does not change; Becker's random consumers predict the demand curve because the budget constraint stays put. There, a model with false assumptions and accurate predictions is a good model.

**When you want to change the environment, assumptions must be true.** This is the behavioral version of Robert Lucas's 1976 critique: relationships estimated from history break down when policy changes, because expectations change with it. Applied to behavioral parameters: **is a bias stable under intervention?** If your product leans on users' default effect while competitors, regulators and users' own experience are changing that effect, your estimated “30% conversion lift” is not a stable parameter. Nudge effects shrinking from 8.7 percentage points in papers to 1.4 in practice is partly this: **biases are functions of the environment, not constants of the person.** Conversely, to design a new environment — a new contract, price structure or market (Stage 13.2) — you need to know **why** people choose as they do, because there is no history for an “as if” model to fit.

**Two disciplines in tension: parsimony versus evidence.** Chicago's discipline is parsimony: never two parameters where one will do. The behavioral discipline is evidence: whatever the data show, the model must contain. The tie-breaker when they collide is Matthew Rabin's 2013 proposal of **PEEMs — portable extensions of existing models**. A new psychological assumption earns admission only if it (a) embeds in an existing model rather than replacing it, (b) reduces to the original where the original works (λ = 1 is standard utility), and (c) explains phenomena in **more than one domain with the same parameters**. Prospect theory qualifies: one λ ≈ 2.25 explains the equity premium, the endowment effect and taxi drivers' income targets. The “January effect” explains only itself. **Theory's job is to tell you which anomalies deserve attention.**

**A checklist** for the next “people irrationally …” claim you read:

- Is the bias **independent across people, or correlated**? Independent errors average out.
- Is there a **constraint or an arbitrageur** pushing it back? If so, it will shrink.
- Do the people making the error **get selected out**? If so, it will fade.
- Does it have a **portable parameter**? If not, it may not show up in your environment at all.

### ⑤ Founder and investor applications: shrouded fees, rational rivals, contrarian bets and team biases

**Application one: when do hidden fees pay? The Gabaix–Laibson arithmetic.** Two hotels compete. A room costs c = 100 dollars to provide; customers have mild preferences between the two (a Hotelling “transport cost” t = 20, which gives each hotel a margin of 20 in symmetric equilibrium). Each hotel can charge an add-on (a resort fee, say) up to ā = 40 dollars, at zero cost. **Naive** customers (share α) look only at the room rate, discover the add-on at checkout and pay it. **Sophisticated** customers (share 1 − α) know it is coming and spend e = 10 dollars of effort avoiding it.

When both hotels **shroud**, each guest brings an expected α × 40 of add-on revenue, so competition drives the room rate down to **p* = c + t − αā = 120 − 40α**. At α = 0.6 the room rate is 96 — below cost. Naive guests pay 136 in total; sophisticated guests pay 106. Had both hotels competed on the all-in price, it would be c + t = 120. So **naive guests overpay by 16 and sophisticated guests underpay by 14**: the add-on is not a transfer from consumers to firms but **from naive to sophisticated consumers**, plus 10 dollars of avoidance effort wasted by every sophisticate.

The key question: **can one hotel win by switching to honest, all-in pricing?** Suppose its honest advertising “educates” every customer. Sophisticated customers now compare the honest hotel's all-in price with the shrouding rival's effective price, 96 + 10 = 106. The honest hotel's best price works out to p_A = c + t − (αā − e)/2 = 120 − (24 − 10)/2 = **113**, its share to 1/2 − (αā − e)/(4t) = 0.5 − 14/80 = **32.5%**, its profit to 13 × 0.325 ≈ **4.2 per customer in the market** — against **10** (20 × 0.5) from continuing to shroud. **Honesty loses more than half its profit.** This is the “curse of debiasing”: you make customers savvy, and savvy customers walk to the rival for a room rate of 96 that the naive have subsidized, then dodge the fee themselves. **Shrouding is an equilibrium if and only if αā > e** (here α > 10/40 = 25%). Recompute at α = 0.15: αā = 6 < 10, so the honest hotel's best price is 122, its share 55%, its profit 12.1 — more than 10. **With fewer naive customers, honesty starts to pay.** That is why airline pricing changed when U.S. rules required advertised fares to include all mandatory fees in 2012: **force competition on the total price and the shrouding equilibrium collapses** — not because firms turned virtuous, but because α was forced to zero. If your product depends on shrouding, ask what your α is — and whether comparison sites and AI shopping agents (Stage 19.6) are pushing it down.

**Application two: customers are behavioral, competitors are rational.** Every premium in your pricing not backed by cost or competition is an arbitrage opportunity. A SaaS company sells expensive monthly plans by anchoring on “save 20% with annual billing”; a rational rival sets a genuinely low price at the **monthly** tier you used as a decoy, and your most price-sensitive customers are gone. Behavioral pricing (Stage 17.5) is a lever on **customers**, not a moat against **competitors**. Moats come from switching costs, network effects and data (Stage 11.4).

**Application three: should you bet against an “irrational” market?** The frame is Shleifer and Vishny's three variables: **capital K, leverage limit, horizon H**. Make it a number: if within your horizon there is a 30% chance the price goes from 20% overvalued to 60%, and your margin is called at 40%, then **you are right about the direction and still have a 30% chance of being carried out** — the demo's second sandbox lets you turn those dials. Keynes's line about markets staying irrational longer than you stay solvent is, here, a theorem. For founders the same logic governs **burning cash while waiting for the market to come to its senses**: a rival's subsidies may indeed be unsustainable — but how long is your runway? None of this is investment advice; it is a frame: **being right against the crowd × the probability of surviving until it pays**, and the second factor is often the one that matters.

**Application four: govern your team's biases as a Chicago-style selection problem.** Stage 8.4 covered overconfidence and the planning fallacy. Instead of teaching people “don't be overconfident”, **build an environment in which errors are costly and visible** — write predictions down before outcomes arrive, run premortems, keep a public scorecard of estimate versus actual. The mechanism by which markets select out mistaken firms, reproduced inside a company as one that selects out mistaken estimates: Becker's “constraints do the rational work,” applied to organizations.

**Application five (the AI era): the ultimate Chicago agent has entered the market.** An AI trading or purchasing agent has no loss aversion, no present bias, and does not panic-withdraw at a paper loss (Stage 19.1). With a **rational minority** in the market, do Becker's aggregation results return? Partly yes: where there are constraints, arbitrage and independent errors — procurement, ad bidding, airfare comparison — AI agents quickly erase behavioral pricing premia; your shrouded fee faces an α near zero. Partly no: AI agents also manage other people's money under capital and horizon limits, and when every agent runs a similar model their errors become **correlated** (the 2010 flash crash was a preview). Subtler still is Stage 19.5: AI can debias people, or **hypernudge** them. Behavioral customers coexisting with rational agents is one of the open problems of Stage ∞.1.

### ⑥ Verdict: both sides won something, and one question to ask every time

Thirty years on, the ledger reads like this.

**Behavioral economics won the description of individuals.** Loss aversion, reference dependence, present bias and limited attention are in textbooks, Nobel citations and product design documents. “People are rational” as a description of **individuals** has failed.

**Chicago won the discipline of the question.** For every bias: does it aggregate away, does it arbitrage away, are the people making it selected out, is it stable in new environments, does it have a theory? Those questions killed a crowd of false anomalies and hardened the survivors.

**The practitioner's synthesis** fits in one sentence: **model people as they are and markets as filters.** Individually, use behavioral parameters; at the market level, ask which of the three filters — constraints, arbitrage, selection — are operating. Then, for every “irrationality” you plan to rely on or bet against, ask:

**Who profits from this bias, and who would arbitrage it away?**

If “my competitors will arbitrage it,” it is not a moat. If “nobody can, because the arbitrageur goes bust first,” it may last — long enough that you might go bust too. If “naive customers are subsidizing savvy ones,” you have located your business model's regulatory and technological risk. Stage 13.5 folds this question, with the other questions the three lenses ask, into a single founder's checklist.
`,

  demo: "rational-vs-behavioral-arena",

  analogy: `
Picture a small town's vegetable market. Nobody shops with any method — some buy on a whim, some by habit — but everyone has 100 dollars in their pocket. The week tomatoes go up in price, the town's tomato purchases really do fall. Nobody weighed anything; the money in their pockets did the weighing. This is Becker's town: **the constraint does the rational work.**

In the same town a sharp pawnbroker notices that the antique shop has priced a vase at double its worth. He borrows the vase and sells it, planning to buy it back cheaper. But over three months the town's gossip inflates the vase's legend and its price doubles again; the lender sees the paper loss and demands the vase back. He buys it at the top and is ruined. Six months later the vase falls back to its true value. He was right, and he was dead. This is Thaler's town: **the market stays mad longer than he stays solvent.**

Now the town's two inns. Both bury a “hot-water fee” in small print. Careless guests pay it; careful guests bring a kettle. One inn decides to be honest and folds the fee into its posted price. The careful guests do the sum: the other inn's room rate is cheaper (subsidized by careless guests' fees) and they can dodge the fee anyway — so they all go there. The honest inn stands empty. This is Gabaix and Laibson's town: **the market does not fix customers' mistakes; it prices them.**

The three towns are the same town. Chicago saw the first, Thaler the second, behavioral industrial organization the third. A strategy designer entering any market asks first: which town is this?
`,

  misconceptions: [
    "**“The Chicago school believes people are perfectly rational.”** — Chicago's strongest arguments do not rest on individual rationality at all. Becker (1962) assumed random or habitual consumers and still derived downward-sloping market demand; Friedman (1953) asked only that a model predict “as if” it were true. Chicago's position is methodological — start with the simplest model plus constraints, and trust competition and aggregation to grind down individual noise — not the psychological claim that nobody makes mistakes.",
    "**“Thaler proved markets are irrational, so the efficient-markets hypothesis is dead.”** — Thaler showed that **some** mispricings persist (the equity premium, closed-end fund discounts), and Shleifer and Vishny (1997) explained why: arbitrage is risky, costly and horizon-limited. But cheaply arbitrable anomalies (most calendar effects) really did vanish after publication, and active fund managers still mostly fail to beat the index. Fama and Shiller sharing the 2013 Nobel is the profession acknowledging that each side holds real territory.",
    "**“Since people are irrational, a firm just needs to exploit biases to make money.”** — In Gabaix and Laibson's 2006 equilibrium, shrouded fees under competition do **not** raise firm profits: add-on revenue is competed away into lower base prices, and the net effect is naive customers subsidizing sophisticated ones. Exploiting biases is a lever on customers, not a moat against competitors; and it depends on the naive share α, which comparison tools and AI agents are steadily eroding.",
    "**“The endowment effect disappears among experienced traders (List 2003), so behavioral economics does not apply in markets.”** — List's finding is real, but it draws a boundary rather than a verdict: experience sands down biases only where feedback is fast, consequences are clear and repetitions are many. Most people make their most important decisions — buying a home, raising money, choosing a career, saving for retirement — only a handful of times and never get that training. Levitt and List themselves stress that present bias and default effects remain robust in the field.",
    "**“Friedman's ‘as if’ methodology means assumptions never matter.”** — “As if” suffices when the environment is fixed and all you want is prediction. The moment you want to change the environment — a new price structure, a new contract, a new policy — whether the behavioral parameters are stable becomes the central question, the behavioral version of the Lucas critique. Nudge effects shrinking from roughly 8.7 percentage points in papers to roughly 1.4 in practice is evidence that biases are functions of the environment, not constants of the person.",
  ],

  quiz: [
    {
      q: "Becker's 1962 paper shows that even when consumers choose completely at random, market demand still slopes downward. Which condition does this result depend on?",
      options: [
        "Consumers learn to be rational over time",
        "The budget constraint caps what each person can buy at a higher price, and individual random errors offset one another",
        "Firms adjust prices in response to demand",
        "All consumers share the same preferences",
      ],
      answer: 1,
      explain: "Becker's aggregation argument rests on two things: the **budget line** pivots inward when the price rises, capping feasible purchases; and random choices are **independent** errors that average out across 2,000 people. It needs no learning and no identical preferences. That is also why the same argument fails for asset prices, where errors are correlated and leverage lets people break through the constraint.",
    },
    {
      q: "Shleifer and Vishny's 1997 “Limits of Arbitrage” reaches a counterintuitive conclusion. Which one?",
      options: [
        "The larger the mispricing, the faster arbitrageurs rush in, so large errors vanish quickest",
        "Sufficiently clever arbitrageurs eliminate any mispricing immediately",
        "The larger the mispricing, the stronger the noise and the higher the risk, so professional arbitrageurs are less willing to attack it",
        "Arbitrage fails only in the closed-end fund market",
      ],
      answer: 2,
      explain: "Arbitrageurs manage other people's money under capital, leverage and horizon constraints; before converging, a price may diverge further (noise-trader risk), triggering margin calls or investor withdrawals. So **the biggest mispricing is the most dangerous trade**. LTCM in 1998 and GameStop in 2021 are two versions of the same story.",
    },
    {
      q: "Two hotels: room cost c = 100, Hotelling margin t = 20, maximum add-on ā = 40, and sophisticated guests can dodge the add-on at effort cost e = 10. Under the Gabaix–Laibson logic, when is shrouding an equilibrium?",
      options: [
        "When α > e / ā = 25% (the naive share exceeds 25%)",
        "When α > t / c = 20%",
        "When α < e / ā = 25%",
        "For any α > 0",
      ],
      answer: 0,
      explain: "Under shrouding the room rate is competed down to c + t − αā. If one hotel goes honest and educates customers, sophisticated guests can go to the rival and pay c + t − αā + e. Honesty wins only if c + t < c + t − αā + e, i.e. **αā < e**. So shrouding is an equilibrium exactly when α > e/ā = 10/40 = 25%. The more naive customers, the less honesty pays.",
    },
    {
      q: "Applying the Lucas critique to behavioral economics yields which conclusion?",
      options: [
        "Behavioral biases do not exist, because people form rational expectations",
        "A bias measured in the lab can be applied directly to any product design",
        "An “as if” model is always superior to a model with realistic assumptions",
        "When you want to change the environment (a new policy or price structure), you must know whether the bias is stable under intervention, so the realism of assumptions matters",
      ],
      answer: 3,
      explain: "Lucas argued that historical relationships break when policy changes; the behavioral version is that biases are functions of the environment. “As if” is enough for prediction within a fixed setting; **designing a new setting** requires understanding why people choose as they do. The shrinkage of nudge effects from papers to practice is evidence for the critique.",
    },
    {
      q: "A founder sees a rival grabbing market share with unsustainable subsidies, concludes that “the market will come to its senses,” and decides to burn cash and wait. Using this lesson's frame, what should she compute first?",
      options: [
        "Exactly how irrational the rival's subsidies are",
        "Whether her runway lasts until the market corrects — being right against the crowd times the probability of surviving until it pays",
        "Whether her customers are loss averse",
        "Whether regulators will ban subsidies",
      ],
      answer: 1,
      explain: "This is the startup version of the limits of arbitrage: being right about the direction is not the same as getting paid. Shleifer and Vishny's three variables — capital, leverage, horizon — map onto cash, fundraising capacity and runway. **The probability of surviving to the payoff** is often the decisive term; the demo's second sandbox computes exactly that probability.",
    },
  ],

  further: [
    { label: "Gary Becker (1962), “Irrational Behavior and Economic Theory”, Journal of Political Economy — random consumers still produce downward-sloping demand", url: "https://www.journals.uchicago.edu/doi/10.1086/258584" },
    { label: "Richard Thaler (1980), “Toward a Positive Theory of Consumer Choice”, Journal of Economic Behavior & Organization — the first “anomalies” paper", url: "https://doi.org/10.1016/0167-2681(80)90051-7" },
    { label: "Shleifer & Vishny (1997), “The Limits of Arbitrage”, Journal of Finance — why mispricing survives", url: "https://doi.org/10.1111/j.1540-6261.1997.tb03807.x" },
    { label: "Gabaix & Laibson (2006), “Shrouded Attributes, Consumer Myopia, and Information Suppression in Competitive Markets”, QJE — the equilibrium of hidden fees", url: "https://doi.org/10.1162/qjec.2006.121.2.505" },
    { label: "Nobel Prize: The Sveriges Riksbank Prize in Economic Sciences 2017 (Thaler) — includes the scientific background on the whole debate", url: "https://www.nobelprize.org/prizes/economic-sciences/2017/summary/" },
  ],
};
