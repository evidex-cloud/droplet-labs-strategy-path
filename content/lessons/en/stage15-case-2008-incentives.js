export default {
  id: "case-2008-incentives",
  stage: 15,
  order: 3,
  title: "Case: 2008 — Ratings Games, Moral Hazard & Herding",
  difficulty: "mastery",
  prereqs: ["moral-hazard", "signaling-lemons", "overconfidence", "collusion-cartels"],

  oneLiner:
    "The 2008 financial crisis is usually told as a story about greedy bankers. This lesson tells it as a **chain**: loan officers paid on volume who sold every loan within weeks; securitizers who pooled thousands of loans, sliced them into tranches and sold the top slice as an “information-insensitive” bond; rating agencies paid by the issuer and competing three-ways for the business; investors who bought on the rating because capital rules told them to; shadow banks funding thirty-year assets with overnight repo; and everyone quietly assuming that if things went wrong, the government would step in. **Six incentive failures, none outrageous on its own, linked end to end and multiplied together.** We take the chain apart link by link with the tools of this course — moral hazard, lemons, reputation games, tournaments, information cascades, Diamond–Dybvig, the commitment problem — and then ask why each post-crisis fix repairs only one link. This is not the Austrian credit-cycle account (that belongs to the sibling course); the lens here is **incentives, information and behavior**. Frameworks and history only — not investment advice.",

  intuition: `
A story from outside finance first.

You run a sales company. Reps earn commission on **signed contracts**; once a deal is signed it goes to delivery, and whether the customer ever pays is not the rep's problem. What happens? The rep signs every deal that can be signed, including customers who obviously cannot pay — not because the rep is bad, but because in the payoff table you handed them, the cell “will this customer default?” reads zero. Stage 4.5 gave this a name: **when the person who decides is not the person who bears the risk, effort disappears** — moral hazard.

Now copy that story six times, new character each time, and join them end to end:

- The **loan officer** is paid on loans originated; the loan is sold within weeks; defaults are someone else's problem.
- The **investment bank** pools thousands of loans, slices the pool into tranches and sells the senior slice; buyers see the wrapper, not the loans.
- The **rating agency** stamps the wrapper “AAA” — a stamp the issuer pays for, with three agencies competing to supply it.
- The **investor** buys AAA because capital rules say AAA needs almost no capital; looking inside is a cost with no reward.
- The **shadow bank** holds thirty-year bonds with money borrowed **overnight**, rolling every morning.
- The **government** cannot credibly say “no bailout,” so everyone's leverage calculation includes a floor under the worst case.

Each link, alone, has a defense. Volume commissions are normal. Pooling and tranching genuinely spreads risk. Issuer-paid ratings worked for decades. Reliance on ratings was written into the rules by regulators. Overnight repo is the most liquid market in the world. Bailouts are not a fantasy. **The problem is not any one link; it is the chain**: every link passes risk downstream and keeps the revenue, so nobody has a reason to look at the loan at the bottom and ask whether it will be repaid.

As with Stage 15.1 and Stage 15.2, this lesson **does not pick a villain; it draws the chain**. We use moral hazard (Stage 4.5) and lemons (Stage 4.2) for the first two links; the reputation game of Stage 3.3 to ask why the shadow of the future failed to discipline the raters; rational ignorance (Stage 12.4) for why investors did not look; the Diamond–Dybvig run of Stage 18.5 for why repo closed overnight; the commitment problem of Stage 2.3 for why “no bailouts” was never believed; and overconfidence (Stage 8.4) and present bias (Stage 8.5) — because “bad incentives” is half the story, and the other half is **a crowd of smart people who believed their own models**. Finally we take each post-crisis remedy and ask, with a mechanism designer's eye: which link does it fix, why is one link not enough, and what did Silicon Valley Bank in 2023 tell us?

One boundary first. This is 2008 through the lens of **incentives, information and behavior**: who got paid when, who bore risk when, who knew what, who followed whom. It is **not** the macro story of credit expansion and interest rates — monetary policy, the savings glut and housing policy all mattered, and the sibling course, The Austrian Path, is devoted to that line. Both lenses together beat either alone; claiming either is the whole truth is a mistake.

**In this lesson we break it into six pieces:**

- **① The chain of six games: who gets paid first, who bears risk last**
- **② Pay and risk-taking: bad incentives, or honest mistakes?**
- **③ Herding and cascades: why smart people are wrong together**
- **④ The remedies and their critics: retention, rating reform, clawbacks, living wills and leverage ratios**
- **⑤ A checklist for founders and investors: audit your own incentive chain**
- **⑥ Honest limits: every single-cause story is wrong**
`,

  mechanics: `
### ① The chain of six games: who gets paid first, who bears risk last

Writing the crisis as a game means Stage 1.1's five elements. For each link, note who decides, who pays and who knows.

**Link 1: originators — the moral hazard of “originate to distribute.”** In the mid-2000s most subprime mortgages were made by specialist lenders and sold to investment banks within weeks; the lender earned volume and fees, the buyer ate the defaults. Stage 4.5 applies directly: screening is unobservable and the agent does not bear the outcome, so effort trends to zero. The evidence is unusually clean. Keys, Mukherjee, Seru and Vig (2010) exploited a rule of thumb: loans to borrowers with FICO scores of 620 or above were easy to securitize, loans just below were not. **If screening had nothing to do with saleability, quality should be continuous across 620.** Instead, loans just above the cutoff defaulted roughly 10–25% more often than loans just below. Same borrowers; one group could be passed on. Moral hazard's fingerprint.

**Link 2: securitization — pooling lemons.** The bank pools thousands of loans and slices the pool by payment priority into senior, mezzanine and equity tranches: losses hit equity first and the senior slice only when losses are very large. Gorton and Pennacchi (1990) explained the **virtue** of the design: the senior claim is “information-insensitive” — its value barely depends on the pool's details, so buyers need not investigate. That is what safe assets are. But Akerlof's Stage 4.2 is here too: **a pool hides the lemons.** Buyers see only averages and the rating, and when originators know buyers are not looking, link 1 gets worse. The two links reinforce each other.

**Link 3: rating agencies — a repeated game that reputation should have disciplined.** Fees are paid by the issuer (a convention since the 1970s), and Moody's, S&P and Fitch compete for the same deals. Bolton, Freixas and Shapiro (2012) wrote this as a game: issuers **shop for ratings**, taking a preliminary rating and, if it disappoints, going to a competitor; an agency that is too strict loses the deal. Skreta and Veldkamp (2009) added that the more complex the product, the more models disagree and the more shopping pays — and subprime CDOs were the most complex products in existence. By Stage 3.3's logic, reputation should have handled this: stamp AAA on junk, get caught, lose future business; if δ is high enough, honesty is the equilibrium. Why did it fail? Three reasons, stacked. First, **the end of a boom is the end-game of a repeated game**: once everyone senses “this is nearly over,” the discounted value of future business shrinks — Stage 3.1's δ falls. Second, in 1975 the SEC created the “Nationally Recognized Statistical Rating Organization” list, and regulation came to reference those ratings everywhere; **the moat was no longer just reputation but a license**, which discounts the cost of being caught. Third, Coval, Jurek and Stafford (2009) did the arithmetic: a senior tranche's rating is extremely sensitive to the assumed default *correlation* — move it from 0.2 to 0.4 and the same tranche can go from AAA to junk — and for new products nobody knew the correlation. The result, per the Financial Crisis Inquiry Commission (2011): of the mortgage securities Moody's rated AAA in 2006, roughly **83%** were later downgraded.

**Link 4: investors — rational ignorance manufactured by rules.** Why did the most sophisticated buyers on earth not look? Because **looking was costly and paid nothing.** Basel II and US capital rules tied capital requirements to ratings, so a AAA asset consumed far less capital than a BBB one; many mandates simply said “AAA only.” Once the rule has made the judgment for you, your own judgment is worth almost nothing. That is Stage 12.4's rational ignorance — an equilibrium designed by the regulator.

**Link 5: shadow banking — Diamond–Dybvig in overnight repo.** Much of the long-dated paper held by investment banks and off-balance-sheet vehicles was financed by **repo**: borrow overnight against the securities, roll tomorrow. Gorton and Metrick (2012) call it “securitized banking” — borrowing short and lending long like a bank, without deposit insurance. Stage 18.5's Diamond–Dybvig model gives such a structure two equilibria: everyone rolls and all is well; nobody rolls, assets are dumped, and not rolling was correct. What flips the switch is **collateral opacity**. Before mid-2007 the repo “haircut” (excess collateral the lender demands) on structured products was roughly zero; by late 2008 haircuts on some collateral reached roughly 45%, so the same collateral raised half as much cash — in a market Gorton puts on the order of $10 trillion. A bank run with no queue.

**Link 6: government — why “no bailout” is not credible.** Kareken and Wallace (1978) showed that any backstop — deposit insurance or an expected rescue — gives banks a reason to lever up, because the downside is truncated: **moral hazard at the level of the system.** In March 2008 Bear Stearns was sold to JPMorgan with roughly $29 billion of Federal Reserve support; on 15 September Lehman was allowed to fail, the government trying to prove it would say no; the next day AIG received roughly $85 billion. **Two opposite answers in two days** — Stage 2.3's commitment problem. Ex ante the government wants to say “no bailout”; ex post, rescuing is optimal; everyone knows this, so the “no” is never believed.

<figure><svg viewBox="0 0 760 214" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowCICen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--muted)"/></marker><marker id="arrowCICenR" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--red)"/></marker></defs><text x="380" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The incentive chain: each link passes risk downstream and keeps the revenue</text><path d="M72 44 L688 44" stroke="var(--orange)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="380" y="39" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">Shared belief: house prices rise ~10% a year (extrapolation) — it makes every link's arithmetic work</text><g font-size="9.5" text-anchor="middle"><rect x="18" y="62" width="108" height="86" rx="7" fill="var(--surface-2)" stroke="var(--line)"/><text x="72" y="82" font-size="11.5" font-weight="700" fill="var(--ink)">① Originator</text><text x="72" y="100" fill="var(--muted)">paid on volume</text><text x="72" y="114" fill="var(--muted)">loans sold in weeks</text><text x="72" y="136" fill="var(--red)" font-weight="600">moral hazard (4.5)</text><rect x="141" y="62" width="108" height="86" rx="7" fill="var(--surface-2)" stroke="var(--line)"/><text x="195" y="82" font-size="11.5" font-weight="700" fill="var(--ink)">② Securitizer</text><text x="195" y="100" fill="var(--muted)">pool and tranche</text><text x="195" y="114" fill="var(--muted)">sell the opaque top</text><text x="195" y="136" fill="var(--red)" font-weight="600">pooled lemons (4.2)</text><rect x="264" y="62" width="108" height="86" rx="7" fill="var(--surface-2)" stroke="var(--line)"/><text x="318" y="82" font-size="11.5" font-weight="700" fill="var(--ink)">③ Rater</text><text x="318" y="100" fill="var(--muted)">issuer pays</text><text x="318" y="114" fill="var(--muted)">three firms compete</text><text x="318" y="136" fill="var(--red)" font-weight="600" font-size="9">reputation fails (3.3)</text><rect x="387" y="62" width="108" height="86" rx="7" fill="var(--surface-2)" stroke="var(--line)"/><text x="441" y="82" font-size="11.5" font-weight="700" fill="var(--ink)">④ Investor</text><text x="441" y="100" fill="var(--muted)">capital rules say AAA</text><text x="441" y="114" fill="var(--muted)">looking does not pay</text><text x="441" y="136" fill="var(--red)" font-weight="600" font-size="8.8">rational ignorance (12.4)</text><rect x="510" y="62" width="108" height="86" rx="7" fill="var(--surface-2)" stroke="var(--line)"/><text x="564" y="82" font-size="11.5" font-weight="700" fill="var(--ink)">⑤ Shadow bank</text><text x="564" y="100" fill="var(--muted)">overnight repo</text><text x="564" y="114" fill="var(--muted)">funds 30-year assets</text><text x="564" y="136" fill="var(--red)" font-weight="600">run equilibrium (18.5)</text><rect x="633" y="62" width="108" height="86" rx="7" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="687" y="82" font-size="11.5" font-weight="700" fill="var(--ink)">⑥ Government</text><text x="687" y="100" fill="var(--muted)">says “no bailout”</text><text x="687" y="114" fill="var(--muted)">then must bail out</text><text x="687" y="136" fill="var(--red)" font-weight="600">commitment (2.3)</text></g><g stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowCICen)"><path d="M127 105 L139 105"/><path d="M250 105 L262 105"/><path d="M373 105 L385 105"/><path d="M496 105 L508 105"/><path d="M619 105 L631 105"/></g><path d="M687 150 L687 186 L72 186 L72 152" fill="none" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#arrowCICenR)"/><text x="380" y="203" text-anchor="middle" font-size="10.5" fill="var(--red)">Bailout expectation feeds back: shadow banks dare more leverage, originators dare looser loans</text></svg><figcaption>The six-link chain. Grey arrows are the flow of risk; the teal dashed line is the shared belief that makes every link's numbers work; the red dashed line is the bailout expectation feeding back upstream. Brackets name the lesson each link comes from.</figcaption></figure>

One line of arithmetic: the originator's private return to screening is r × (reduction in bad loans) × (loss per bad loan), with r the share of risk retained. At r = 0 optimal effort is zero. But when everyone believes house prices rise 10% a year, the “loss per bad loan” *looks* close to zero even at r > 0, so effort collapses anyway. **Moral hazard and extrapolative expectations multiply; they do not add.** The demo is a sandbox for that chain.

### ② Pay and risk-taking: bad incentives, or honest mistakes?

Two readings of the executives; take each at its strongest.

**Reading one: bad incentives.** Three mechanisms stack. First, **option-like pay**: bonuses rise without limit and fall at most to zero, so an executive's payoff is a call option — and Stage 10.1 taught that option holders love volatility (“asset substitution”). Bebchuk, Cohen and Spamann (2010) tallied that the top five executives at Bear Stearns and Lehman cashed out roughly $1.4 billion and $1 billion respectively over 2000–2008, and stayed net positive after their firms collapsed. Second, **tournament-style bonus cultures**: Stage 10.2 covered Hvide (2002) — when pay depends on rank, the trailing player raises variance; a trading floor ranking desks by annual P&L is such a tournament. Third, **“IBGYBG”** — “I'll be gone, you'll be gone,” the traders' phrase recorded by Michael Lewis and others — institutionalizes Stage 8.5's present bias: bonuses settle annually, defaults surface in three to five years, so **the decision's time scale is shorter than its consequences'**, and anyone in that seat under-weights the tail.

**Reading two: honest mistakes.** Fahlenbrach and Stulz (2011) tested the bad-incentives reading's most direct prediction: if executives took risks because incentives were misaligned, CEOs with more equity should have run banks that did better. The result went the other way: **banks whose CEOs held more equity did no better, if anything slightly worse**; those CEOs did not sell before the crisis and lost enormous sums. That does not look like malfeasance. It looks like **genuinely believing the model** — Stage 8.4's overconfidence, plus Stage 8.1's availability heuristic (twenty years without a nationwide house-price decline, so the scenario was not in the model). Acharya and Richardson (2009), and Acharya, Schnabl and Suarez (2013), add that the large banks **did not actually distribute the risk** — through off-balance-sheet vehicles they held huge quantities of the AAA tranches they had issued. If they had known it was junk, why keep it? The simplest explanation: they did not know.

**How do the readings fit?** They describe different links. Moral hazard is strongest where risk is *visible but not borne* — the loan officer, the rater's sales side, the trader paid annually. Overconfidence is strongest where risk is *borne but not visible* — the bank holding AAA tranches, the CEO, the risk department running everyone's model. Mechanism design's lesson: **fix the incentives and the model error is still there.** Behavioral economics' lesson: **even if everyone were honest, the tail would be under-weighted.** Fix one side and you fix half.

### ③ Herding and cascades: why smart people are wrong together

Why would the honest mistake be made by *everyone at once*? Herding.

**Rational cascades.** Bikhchandani, Hirshleifer and Welch (1992) proved that when people decide in sequence, seeing predecessors' actions but not their signals, then once the first few happen to agree, the rational move for everyone after is to **ignore their own signal and follow** — “three people already bought” outweighs “this looks wrong.” A cascade absorbs no new information and is fragile: one public bad-news item reverses it. The 2007 fall of the ABX index (the public price of subprime bonds) was that news.

**Reputational herding.** Scharfstein and Stein (1990) supply a second mechanism: a fund manager cares about reputation, and being wrong *with everyone* hurts far less than being wrong *alone*, so even a manager who privately thinks the market overheated finds imitation the best response. Citigroup's Chuck Prince told the Financial Times in July 2007, as widely reported, that “as long as the music is playing, you've got to get up and dance.” The economics of that sentence: **the cost of leaving is borne alone; the cost of following is shared.**

**Extrapolation and narratives.** Case, Shiller and Thompson (2012) surveyed home buyers in 2003–2005: in hot markets they expected prices to rise roughly 10% a year for a decade, against long-run US real appreciation near zero. That is no weak private signal; it is **belief shaped by the recent price path.** Barberis, Greenwood, Jin and Shleifer (2015) built “extrapolative expectations” into an asset-pricing model and recovered the shape Minsky (1986) and Kindleberger (1978) described: stability breeds confidence to lever up, confidence lifts prices, prices confirm confidence. Shiller later called it narrative economics — “house prices never fall” is a story that spreads. Which raises the Stage 13.4 objection: if prices are wrong, why did smart money not short them?

**Why shorting was not enough.** Shleifer and Vishny's (1997) “limits of arbitrage.” There was no instrument for shorting houses; instruments for shorting subprime bonds (credit default swaps, the ABX index) only took shape in 2005–2006; and even then a short seller pays premiums and faces redemptions until proved right. The Big Short's protagonists — Burry, Eisman, Cornwall Capital — became a story precisely because they were **the exceptions**: the capital able to stand on the other side was negligible next to the capital going long. The cascade persisted not because nobody saw it, but because those who saw it had no leverage to correct it.

### ④ The remedies and their critics: retention, rating reform, clawbacks, living wills and leverage ratios

Every remedy targets one link. Run each through Stage 16.3's checklist: which link, strongest case, critics.

**Risk retention (“skin in the game”).** Section 941 of the Dodd-Frank Act (2010) requires securitizers to retain 5% of the credit risk (rules finalized 2014, with exemptions). Steelman: moving r from 0 to 5% turns screening effort from zero into a positive number, aimed squarely at link 1. Critique: 5% means the originator bears one-twentieth of the marginal loss; with the demo's parameters, retention from 0 to 5% cuts the bad-loan share from roughly 30% to roughly 24%, and it takes 30% to reach roughly 6%. **Five percent is a political number, not the solution of an optimal contract** — Stage 10.1's optimal retention depends on observability and risk aversion. And retaining the equity slice versus a vertical slice creates entirely different incentives.

**Rating-agency reform.** Three designs keep coming back: investor-pays, random assignment of agencies (the “Franken amendment”), and removing references to ratings from regulation (Dodd-Frank section 939A). Steelman: investor-pays cuts the shopping motive at the root; random assignment removes the “too strict, lose the deal” threat; de-referencing dismantles link 4's rational ignorance. Critique and reality: investor-pays hits Stage 12.1's free-rider problem — once published, a rating is free to everyone, which is exactly why the industry moved to issuer-pays in the 1970s; rotation weakens specialization and reputation-building and was never adopted; de-referencing asks “then what?”, and most institutions substituted internal models with even murkier incentives. Nearly two decades on, three issuer-paid agencies still dominate: **a reputation equilibrium is not something one reform can switch.**

**Clawbacks and deferred pay.** Dodd-Frank section 954 requires listed firms to adopt clawback policies (the SEC rule was finalized only in 2022); Basel and the UK's Senior Managers Regime require bonus deferral of three to seven years. Steelman: Stage 10.1's Holmström informativeness principle applied over **time** — a loan's performance three years out says more about today's decision than this year's book profit. Critique: deferral repels risk-averse executives (the incentive–insurance trade-off) and pushes talent toward unconstrained hedge funds and private equity.

**Living wills and resolution regimes.** Dodd-Frank section 165(d) requires large banks to file annual plans for failing in an orderly way without taxpayer money; Title II created an orderly liquidation authority. Steelman: this attacks Stage 2.3's commitment problem head-on — if failure can be orderly, “no bailout” becomes credible. Critique: Silicon Valley Bank in March 2023 was a live test. Not systemically important; roughly $42 billion of deposits (about a quarter) left in one day; two days later regulators invoked the “systemic risk exception” and guaranteed every uninsured deposit. **“No bailout” was overturned ex post once more**, for a bank that was not even too big to fail.

**Leverage ratio versus risk weights.** Basel III introduced a 3% minimum leverage ratio (against total, unweighted assets) alongside risk-weighted capital. The steelman is Andrew Haldane's 2012 Jackson Hole speech, “The Dog and the Frisbee”: a simple leverage ratio **predicted which banks would fail better than the complex risk-weighted ratio** — because risk weights depend on ratings and internal models, precisely the links that failed. The regulator's Wilson doctrine (Stage 13.2): **do not let the rule depend on parameters you do not know.** Critique: a leverage ratio alone invites riskier assets at a given leverage (asset substitution again), so it can only be a floor.

**How large is the too-big-to-fail subsidy?** The honest answer is a range. Ueda and Weder di Mauro (2013) estimate a funding-cost advantage for systemically important banks of roughly 60–80 basis points; the IMF's 2014 Global Financial Stability Report put the implicit US subsidy in 2011–2012 at roughly $15–70 billion a year; the US Government Accountability Office (2014) found it had shrunk sharply, close to zero on some estimates. The range is wide because the number is a **counterfactual** — “what would the rate be if markets did not expect a rescue?” — exactly what link 6 says nobody can credibly commit to.

### ⑤ A checklist for founders and investors: audit your own incentive chain

The chain's logic belongs to any organization built “paid first, risk later.” Five checks, with numbers.

**One: who gets paid before the risk materializes?** Commissions on **bookings** versus **collections** is link 1 inside your company. Suppose 10% on bookings and an 85% collection rate. Switch to “5% at signing plus 5% on collection” and any deal with a collection probability below 50% becomes unprofitable for the rep personally — you have raised r from 0 to one half. Marketplaces likewise: a team measured on GMV tolerates fake orders; one measured on “completed, non-refunded transactions” does not.

**Two: who pays the “rater” you rely on?** Audit reports are paid for by the audited company, SOC-2 certifications by the certified company, app-store ratings are written by the rated company's own users. Not useless — but **discount them when the product is complex, rater competition is fierce, and the end-game is near.** Stage 17.1 examines the same problem inside platform rating systems.

**Three: where is your counterparty's end-game?** A supplier about to be acquired, a partner who must hit a quarter-end number, a fund in its last year — their δ is falling. Stage 3.3's reputation equilibrium unravels toward the end; it did for the raters in 2008.

**Four: how large is your own maturity mismatch?** Shadow banks funded thirty-year assets overnight; a startup funding six-month receivables out of an 18-month runway is a mismatch too. Run the numbers: $3 million cash, $250k monthly burn, $2 million receivable on 90-day terms. Nominal runway is 12 months; if your largest customer (40% of receivables) pays two quarters late, it is 8. **Diamond–Dybvig in your business is “every supplier asked for cash on delivery the same week.”**

**Five: is the hot round a cascade?** Five term sheets in three days does not necessarily mean the company is good; it may mean the first one started a cascade, later investors weighting “someone is leading” over their own judgment. Stage 6.2's winner's curse has a behavioral version: **the round you win is the one others were least sure about.** For investors the antidote is your own diligence; for founders, knowing how fragile heat is — when a cascade reverses, herd money leaves faster than it came.

**Two AI-era addenda.** First, **model risk returns**: in 2008 everyone ran the same correlation model (the Gaussian copula), so errors were correlated; when an industry's credit approval, trading and risk management run on a handful of foundation models, errors will be more correlated still — see Stage 19.3 and Stage 19.4. Second, **AI-generated ratings and reviews**: once reviews, audit summaries and diligence reports can be generated on demand, ratings shopping costs nothing and link 3's game returns in a new form.

### ⑥ Honest limits: every single-cause story is wrong

Three limits must be stated.

**First, the chain is not the whole story.** Why was there so much money looking for AAA assets in 2003–2006? The global savings glut (Bernanke 2005), policy rates kept low too long (Taylor's 2009 critique), housing policy pushing subprime (Wallison's FCIC dissent), household debt (Mian and Sufi 2014) — these are the **fuel** the chain ran on, and this lesson does not explain them. The sibling course, The Austrian Path, tells the credit-expansion line: **one explains why there was so much money; the other why, once it arrived, it was allocated this way.** Either alone is a single-cause story.

**Second, the evidence is uneven across links.** Links 1 (Keys et al.) and 5 (Gorton–Metrick) rest on solid evidence; the weight of deliberate inflation versus honest model error in link 3 is disputed; herding and extrapolation rest on surveys and after-the-fact fitting, and Stage 9.5's replication concerns apply. **State the well-evidenced parts firmly and the rest carefully.**

**Third, and most important: the crisis is an interaction of games, not a sum.** Alone, 5% retention is not absurd, three agencies are not a monopoly, ratings-based rules have a rationale, overnight repo is efficient, and the bailout was optimal ex post. **Every link passes inspection on its own — that is exactly the problem**: loss is the product of the links' failures, and each designer sees only their own link. The first step of Stage 16.1's five-step method here is not “find the villain” but “draw the whole chain.” Draw it and you find every player making a best response inside their own game while the system waits for a spark. **Punish one person and the chain is still there.**
`,

  demo: "crisis-incentive-chain",

  analogy: `
Picture a river through farm country. An upstream village discharges into it, and the fee collector is paid per gallon — water quality is downstream's problem. A mill merges dozens of tributaries into one channel, so clean and muddy water become indistinguishable. At its outlet hangs a sign reading “Clean water,” painted by a sign-writer the mill hires; there are three sign-writers, and the one who paints the nicest sign gets the work. The village downstream must by ordinance drink only water bearing a “Clean” sign. Further down, a waterworks draws from the river every morning and sells the water the same day, nothing in storage. At the bottom sits a county that says “whoever fouls the water is on their own,” though everyone knows that if things go wrong it will send tankers.

Everything works, because everyone believes one sentence: “This river has never run dry.” Then one year the muddy share rises from a tenth to three-tenths, and the sign and the water no longer match. The village discovers it has never tested anything. The waterworks finds today's water unsellable and tomorrow's wages unpayable — every waterworks shuts the same day. The county says “we told you we would not help” while dispatching the tankers.

Afterwards everyone argues about whose fault it was: the discharger? the mill? the sign-writer? the villagers? the waterworks? the county? This lesson's answer: **draw the river.** Each did the locally sensible thing on their own stretch, and the stretches together form a river that carries risk downstream and keeps the money upstream. Fix one stretch and the river keeps flowing.
`,

  misconceptions: [
    "**“2008 was caused by greed.”** — Greed is a constant; people were equally greedy in 2000 and in 2010. What explains the timing and shape of a crisis must be a variable: zero-retention lending, issuer-paid ratings, ratings-based capital rules, overnight repo and bailout expectations. And Fahlenbrach–Stulz's evidence shows that many of the CEOs with the most equity lost the most themselves — they were not scheming, they were believing. Blaming human nature is a way of giving up on fixing the mechanism.",
    "**“The rating agencies were bought, so the problem was corruption.”** — More precisely, the agencies sat in a repeated game that reputation should have disciplined, and three conditions failed at once: δ fell in the end-game of the boom, the NRSRO license substituted for reputation, and nobody could validate the models for new products. Coval–Jurek–Stafford show that even a perfectly honest agency can turn AAA into junk with a small change in the correlation assumption. The corruption story suggests replacing the people; the game story says replace the fee structure and the regulatory references.",
    "**“Five percent risk retention solved moral hazard.”** — Retaining 5% means the originator bears one-twentieth of the marginal loss. In this lesson's arithmetic it lifts screening effort from zero to a small positive number and cuts the bad-loan share from roughly 30% to roughly 24%. It treats link 1, and only partly; it does nothing for links 3, 4, 5 and 6. The optimal retention in a mechanism-design sense varies with observability and risk aversion; 5% is a round number that was easy to legislate.",
    "**“Lehman proved the government can refuse to bail out.”** — The opposite: one day after Lehman, AIG received roughly $85 billion, and within a month Congress passed the $700 billion TARP. Lehman demonstrated the cruelty of the commitment problem — saying “no” in advance and rescuing after the fact is optimal, so the advance “no” is never believed. Silicon Valley Bank's uninsured depositors being made whole in 2023 confirmed it again. Living wills and resolution regimes are attempts to make “no” credible, but they have not yet been proved in a genuinely systemic event.",
    "**“As long as someone can short it, a bubble cannot get too big — markets self-correct.”** — There was no instrument for shorting houses; instruments for shorting subprime bonds appeared only in 2005–2006; and short sellers must pay premiums and survive redemptions until they are proved right (Shleifer–Vishny's limits of arbitrage). The Big Short's protagonists are famous precisely because they were exceptions. Cascades persist not because nobody sees them but because those who see them lack the leverage to correct them.",
  ],

  quiz: [
    {
      q: "Keys, Mukherjee, Seru and Vig (2010) compared loans on either side of a FICO score of 620. What did they find, and what does it show?",
      options: [
        "Loans below 620 defaulted more, showing that credit scores work",
        "Loans just above 620 (easy to securitize) defaulted more, showing that the ability to sell a loan weakened the lender's screening — evidence of moral hazard",
        "Default rates were identical on both sides, showing securitization did not affect lending quality",
        "Loans above 620 carried higher interest rates, showing lenders were pricing risk",
      ],
      answer: 1,
      explain: "If screening effort had nothing to do with whether a loan could be sold, quality should be continuous across 620. Instead the loans just above the cutoff defaulted roughly 10–25% more often. Same borrowers; the difference was that one group could be passed on. That is the empirical fingerprint of Stage 4.5's moral hazard: **whoever does not bear the outcome does not supply the effort.**",
    },
    {
      q: "By the reputation logic of Stage 3.3, the shadow of the future should have disciplined the rating agencies. Which of the following is NOT one of the reasons this lesson gives for why it failed?",
      options: [
        "The end of the boom shrank the discounted value of future business (δ fell)",
        "The NRSRO license from 1975 let regulatory references substitute for part of the reputational moat",
        "The agencies signed an explicit price agreement and operated as a cartel",
        "Ratings on new products were extremely sensitive to correlation assumptions nobody could validate",
      ],
      answer: 2,
      explain: "The three reasons given are the end-game fall in δ, the license weakening reputation's role, and model sensitivity to correlation (Coval–Jurek–Stafford 2009). The agencies' problem was **too much competition leading to ratings shopping** (Bolton–Freixas–Shapiro 2012), not collusion — the opposite of Stage 3.4's cartel.",
    },
    {
      q: "Fahlenbrach and Stulz (2011) found that banks whose CEOs held more equity did no better in the crisis, and that those CEOs lost heavily themselves. Which interpretation does this finding most support?",
      options: [
        "Executive pay has nothing to do with risk-taking, so incentive reform is pointless",
        "The crisis was entirely an external shock unrelated to bank decisions",
        "Regulators should ban executives from holding equity",
        "At least at the CEO level, genuinely believing the model (overconfidence) explains behavior better than knowing misalignment — so fixing incentives alone is not enough",
      ],
      answer: 3,
      explain: "If executives took risks because incentives were misaligned, better-aligned CEOs should have been more careful. The opposite result says **they were not acting knowingly** — Stage 8.4's overconfidence was at work. This does not deny moral hazard at other links (loan officers, ratings sales); it says reform must fix both the incentives and the models.",
    },
    {
      q: "In Gorton and Metrick's (2012) “run on repo,” what was the key variable that flipped the Diamond–Dybvig equilibrium?",
      options: [
        "Rising collateral opacity pushed repo haircuts from roughly zero to roughly 45% on some collateral, so the same collateral suddenly raised far less cash",
        "The Federal Reserve raised its policy rate",
        "The deposit-insurance ceiling was lowered",
        "Investors suddenly became more risk-averse for reasons unrelated to information",
      ],
      answer: 0,
      explain: "Repo is overnight borrowing against securities as collateral. When the collateral (structured products) came under suspicion, lenders demanded far more excess collateral — the haircut — which is a run without a queue: nobody has to line up, they simply do not roll. The switch between Stage 18.5's two equilibria is **information**: collateral went from information-insensitive to information-sensitive.",
    },
    {
      q: "A SaaS company pays sales reps a 10% commission on bookings; the collection rate is 85%. Using this lesson's framework, which change most directly “raises r”?",
      options: [
        "Cut the commission to 8%",
        "Pay 5% at signing plus 5% when cash is collected, so that deals with a low collection probability are unprofitable for the rep personally",
        "Run a quarterly risk-awareness training for the sales team",
        "Require customers to submit financial statements at signing",
      ],
      answer: 1,
      explain: "Link 1's moral hazard comes from “paid first, risk later.” Tying half the commission to collection makes the rep retain half the bad-debt risk, so deals with a collection probability below 50% are ones the rep will walk away from. Cutting the rate changes intensity, not structure; training is cheap talk (Stage 4.4); financial statements are a screening device (Stage 4.3) — useful, but they do not change the rep's payoff structure.",
    },
  ],

  further: [
    { label: "Financial Crisis Inquiry Commission (2011), The Financial Crisis Inquiry Report — the official report, including majority findings and dissents", url: "https://www.govinfo.gov/app/details/GPO-FCIC" },
    { label: "Keys, Mukherjee, Seru & Vig (2010), “Did Securitization Lead to Lax Screening? Evidence from Subprime Loans”, QJE — the FICO 620 discontinuity", url: "https://academic.oup.com/qje/article/125/1/307/1880343" },
    { label: "Gorton & Metrick (2012), “Securitized Banking and the Run on Repo”, JFE — the original paper on the repo run", url: "https://www.sciencedirect.com/science/article/pii/S0304405X1100081X" },
    { label: "Bolton, Freixas & Shapiro (2012), “The Credit Ratings Game”, Journal of Finance — the game-theoretic model of ratings shopping", url: "https://onlinelibrary.wiley.com/doi/10.1111/j.1540-6261.2011.01708.x" },
    { label: "Fahlenbrach & Stulz (2011), “Bank CEO Incentives and the Credit Crisis”, JFE — the evidence against the pure bad-incentives reading", url: "https://www.sciencedirect.com/science/article/pii/S0304405X10001881" },
  ],
};
