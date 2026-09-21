export default {
  id: "reputation-systems",
  stage: 17,
  order: 1,
  title: "Ratings & Reputation Systems: How Platforms Make Strangers Trust",
  difficulty: "newera",
  prereqs: ["reputation", "signaling-lemons", "platforms-as-designers", "institutions-equilibria"],

  oneLiner:
    "You wire $300 to a stranger you will never meet, for an object you have never touched. By the market for lemons (Stage 4.2) and the one-shot prisoner's dilemma (Stage 2.1), that trade should not happen. It happens hundreds of millions of times a day. What makes it possible is not virtue but a **mechanism**: the platform remembers everyone's past and shows the record to the next stranger. This lesson takes the rating system apart as a mechanism — what makes it work, the six ways it fails and the game-theoretic diagnosis of each, how Bayesian shrinkage is computed, what the eBay and Airbnb experiments found, and how the whole design must change when an LLM can write fake reviews for free and AI agents need reputations of their own.",

  intuition: `
Start with how bad the problem is. When eBay launched in 1995, many economists' first reaction was “this cannot work.” Two earlier beads say why:

- **The market for lemons (Stage 4.2).** Buyers cannot tell good sellers from bad, so they pay only an average price; good sellers find that price insulting and leave; the remaining pool is worse, buyers cut their offer again, and the market unravels.
- **The one-shot prisoner's dilemma (Stage 2.1).** A stranger trades with a stranger exactly once. Shipping junk is the seller's dominant strategy; refusing to pay is the buyer's. With no tomorrow, there is no reason to keep your word.

eBay did not unravel. It did one plain thing: **every transaction leaves a record, the record hangs under the seller's name, and the next buyer can read it.** That changes both problems at once. Buyers have information — imperfect, but not zero — so the lemons market's “average price” becomes “price by record.” And the seller no longer faces *this* buyer but *every future buyer*: junk today costs him on every sale tomorrow. In the language of Stage 3.1, the platform **manufactures a shadow of the future** for people who will never meet again.

This is not new. Stage 12.5 covered Milgrom, North and Weingast's 1990 analysis of the medieval Law Merchant: traders at the Champagne fairs came from everywhere and knew no one; what held trade together was a private judge who enforced nothing — he kept records. Cheat, and your next counterparty could ask the judge; cheaters were shunned by the whole community. eBay feedback, Airbnb stars and Uber driver ratings are that judge, rewritten as software. **A reputation system is an institution** — one that converts one-shot games into repeated ones.

Institutions break, though, and most of this lesson is about how this one breaks — not to be gloomy, but because every failure maps onto a concept you already own, and once you can name it you know which part to fix.

- Buyers fear retaliation and give 5 stars when they mean 3 — a mutual-reciprocity equilibrium, which turns ratings into the **pooling** outcome of Stage 4.2: good and bad look alike.
- Dissatisfied buyers do not review at all — self-selection, and the average drifts upward.
- Everyone is a 4.8 — compression, where a 4 becomes a punishment.
- Sellers buy fake reviews — the Sybil attack of Stage 18.4; the cost of faking the signal has collapsed.
- New sellers have no history, so nobody buys, so they never get one — the cold start of Stage 7.5, hardening into the entry barrier of Stage 11.2.
- A seller planning to quit can safely cheat on the last few orders — the end-game problem of Stage 3.3.

Each has a remedy, and the remedies also come from earlier beads. Holmström's informativeness principle (Stage 10.1) says “use the less noisy, harder-to-game signal,” which is why eBay stopped asking only for stars and started counting returns. Ostrom's graduated sanctions (Stage 12.2) correspond to Uber's tiered deactivation. The mechanism-design checklist of Stage 16.3 applies line by line. And the AI era sharpens the subject: LLMs write convincing fake reviews at zero marginal cost, so the single-crossing condition of Stage 4.2 fails at the level of text and reputation must retreat to **verifiable behavior**; meanwhile the AI agents of Stage 19.1 need reputations of their own — an agent's identity can only be its track record.

**In this lesson we break it into six pieces:**

- **① What a reputation system solves: a shadow of the future for strangers**
- **② Six failures and their game-theoretic diagnoses**
- **③ How to aggregate: Bayesian shrinkage, time decay and the coarseness of display**
- **④ Reputation beyond marketplaces: credit scores, licenses, GitHub and social credit**
- **⑤ The founder's playbook: five design rules, with the arithmetic**
- **⑥ The AI era: free fakes, verifiable behavior and reputations for agents**
`,

  mechanics: `
### ① What a reputation system solves: a shadow of the future for strangers

Write a stranger-to-stranger sale as a game. The seller chooses “good item” or “junk”; the buyer, on receipt, chooses “positive,” “negative” or “no review.” One-shot and unrecorded, shipping junk saves the seller a cost (say $30) and nothing the buyer says has any consequence. Junk is dominant, the buyer anticipates it, and the trade never happens — a trade that “should” occur but does not, in the Myerson–Satterthwaite sense of Stage 5.5.

A reputation system adds one rule: **the buyer's review enters the seller's public record, and future buyers choose sellers by record.** Now junk saves $30 today but one negative review lowers future sales. Suppose profit is $200 per period, one negative cuts volume by 10%, and the discount factor is δ = 0.9. The negative review then costs 20 / (1 − 0.9) = $200 of future profit against $30 saved. That is the folk theorem's condition (Stage 3.1): with a heavy enough shadow of the future, honesty is an equilibrium. The twist is that “the future” is not the same buyer returning; it is **every buyer standing in front of the platform's record.** In the Kreps–Wilson reputation model of Stage 3.3, reputation is a belief in the opponent's head. On a platform, that belief is written down as a number that everyone can see.

How hard is the evidence? Resnick and Zeckhauser (2002) found something odd in early eBay data: **more than 99% of feedback was positive**, and buyer and seller feedback were highly reciprocal — you rate me well, I rate you well. Did feedback carry any information at all? Resnick, Zeckhauser, Swanson and Lockwood (2006) ran a field experiment: matched lots of vintage postcards, sold either under an established identity with more than two thousand positives or under new identities, everything else identical. The established identity earned **roughly 8% more**. Reputation has a price even when ratings are watered down. Dellarocas (2003), “The Digitization of Word of Mouth,” named the class — online reputation mechanisms — and noted what separates them from gossip: scale (between strangers), designability (the platform controls collection and display), and, for the same reason, manipulability.

### ② Six failures and their game-theoretic diagnoses

**Failure 1: reciprocity bias in two-sided reviews.** Early eBay and early Airbnb let both sides rate each other, each rating visible the moment it was posted. The buyer's calculation: “If I give him 3 stars, he gives me a bad review, and I will have a harder time renting next time.” So the dissatisfied buyer gives 5. This is a **reciprocity equilibrium** — Stage 9.2's reciprocity as extortion rather than virtue. The result is the pooling equilibrium of Stage 4.2: good and bad sellers' ratings bunch together and the signal stops separating. In 2014 Airbnb switched to **simultaneous reveal**: neither review is visible until both are submitted (or a 14-day window expires). Fradkin, Grewal and Holtz (2021) evaluated the change with Airbnb's experimental data: it did reduce reciprocity-driven inflation, but modestly. Fear of retaliation is only one source of inflation; the next failure is another.

**Failure 2: the sound of silence.** Nosko and Tadelis (2015), studying eBay, found that dissatisfied buyers mostly **do not review** rather than review negatively. “Percent positive” therefore stops discriminating — almost everyone sits at 99%. Their replacement, **effective percent positive** = positives ÷ all transactions, counts the silent in the denominator — and it predicted whether a buyer would return to eBay when percent positive did not. eBay then began using **non-review signals** in search ranking — return rates, complaint rates, “item not as described” disputes. That is Holmström's informativeness principle (Stage 10.1) in action: **any signal that reduces the noise in inferring the agent's behavior belongs in the contract.** A return is a vote cast with the buyer's feet; it is far less noisy than a star and far harder to manipulate.

**Failure 3: inflation and compression.** Zervas, Proserpio and Byers (2021) found that roughly 95% of Airbnb listings were rated between 4.5 and 5 stars. When the distribution is crushed against the ceiling, a 4 becomes a bad review. Uber deactivates drivers whose rating falls below a threshold (it varies by city; press reports cluster around 4.6), so a passenger's casual 4 is a real punishment she does not know she is imposing. Compression is **lost information**: variance carries the signal, and when the variance goes, so does the signal.

**Failure 4: fake reviews and Sybils.** Stage 18.4 made the point that every one-person-one-vote mechanism collapses when identities are free. Ratings are no exception. Mayzlin, Dover and Chevalier (2014) compared the same hotels on TripAdvisor (anyone can review) and Expedia (verified guests only). Independent hotels (as opposed to chains) and hotels with a competitor next door had suspiciously more five-star reviews on TripAdvisor, and their neighbors suspiciously more one-stars — the fingerprint of **strategic fakery**, which happens where the return to faking is highest. Luca and Zervas (2016) found that about 16% of Yelp restaurant reviews were flagged as suspicious by Yelp's filter, and that new restaurants and restaurants with declining ratings were more likely to fake. In signaling terms: the lower the cost of faking, the smaller the cost gap between good and bad types, the weaker the single-crossing condition of Stage 4.2, and the harder a separating equilibrium is to sustain.

**Failure 5: cold start and the entry barrier.** A new seller has no reviews. Between “4.8 from 300 reviews” and “no reviews yet,” buyers pick the former — so no buyers, no reviews, forever. This is the cold start of Stage 7.5 on a single seller, and an **entry barrier** in the Stage 11.2 sense: the incumbent's stock of reputation is a wall even when the incumbent is no better than the entrant. Every remedy is borrowed reputation — newcomer badges, guarantees, escrow, probabilistic exposure in search results, probationary volume limits — the platform fronting the newcomer some credit.

**Failure 6: reputation as a transferable asset.** Once reputation is an asset, it gets traded: high-rated storefronts are sold whole, old accounts are rented. Transfer is not inherently bad (franchising is rented reputation), but it feeds the **end-game problem** of Stage 3.3: a seller planning to exit has no future in the last few dozen orders, so cheating becomes rational. Cabral and Hortaçsu (2010) saw this in eBay data: after a seller's first negative, sales growth drops markedly and exit becomes more likely. Reputation depreciates like capital, and past a point the owner liquidates it.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowRSen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--ink)"/></marker><marker id="arrowRSoen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The five links of a reputation mechanism, and where each one breaks</text><text x="320" y="42" text-anchor="middle" font-size="10.5" fill="var(--muted)">today's stranger trade → the platform's record → tomorrow's stranger chooses by it</text><g fill="var(--surface-2)" stroke="var(--line)"><rect x="20" y="70" width="100" height="44" rx="8"/><rect x="142" y="70" width="100" height="44" rx="8"/><rect x="264" y="70" width="100" height="44" rx="8" fill="var(--orange-soft)" stroke="var(--orange-line)"/><rect x="386" y="70" width="100" height="44" rx="8"/><rect x="508" y="70" width="112" height="44" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/></g><g text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)"><text x="70" y="88">① Trade</text><text x="192" y="88">② Collect</text><text x="314" y="88" fill="var(--orange-ink)">③ Aggregate</text><text x="436" y="88">④ Display</text><text x="564" y="88" fill="var(--blue)">⑤ Next buyer</text></g><g text-anchor="middle" font-size="10" fill="var(--muted)"><text x="70" y="104">good item or junk</text><text x="192" y="104">stars, returns, disputes</text><text x="314" y="104" fill="var(--orange-ink)">mean / shrink / decay</text><text x="436" y="104">score / badge / rank</text><text x="564" y="104" fill="var(--blue)">picks by record</text></g><g stroke="var(--ink)" stroke-width="1.5" marker-end="url(#arrowRSen)"><path d="M120 92 L140 92"/><path d="M242 92 L262 92"/><path d="M364 92 L384 92"/><path d="M486 92 L506 92"/></g><g stroke="var(--red)" stroke-width="1" stroke-dasharray="3 3"><line x1="70" y1="114" x2="70" y2="134"/><line x1="192" y1="114" x2="192" y2="134"/><line x1="314" y1="114" x2="314" y2="134"/><line x1="436" y1="114" x2="436" y2="134"/><line x1="564" y1="114" x2="564" y2="134"/></g><g text-anchor="middle" font-size="10" fill="var(--red)"><text x="70" y="148">end-game cheating</text><text x="70" y="162">accounts for sale</text><text x="192" y="148">silence · reciprocity</text><text x="192" y="162">fakes / Sybils</text><text x="314" y="148">compression · pooling</text><text x="314" y="162">small-sample noise</text><text x="436" y="148">coarse = less info</text><text x="436" y="162">fine = easy to game</text><text x="564" y="148">cold-start barrier</text><text x="564" y="162">bias encoded</text></g><path d="M564 178 L564 236 L70 236 L70 184" fill="none" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowRSoen)"/><text x="317" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">Shadow of the future: how tomorrow's buyer chooses decides what today's seller does</text><g text-anchor="middle" font-size="10.5" fill="var(--muted)"><text x="317" y="262">Links ②③④ are designed by the platform (mechanism); links ①⑤ are players' best responses (equilibrium)</text><text x="317" y="280">Credible, costly to fake, relevant to the next counterparty — lose any one and the shadow fades</text></g></svg><figcaption>A reputation mechanism is a closed loop: the platform designs collection, aggregation and display (aggregation, in brand color, is the core), and buyers and sellers best-respond inside the loop. Red text marks each link's typical failure; the orange return path is the manufactured shadow of the future.</figcaption></figure>

### ③ How to aggregate: Bayesian shrinkage, time decay and the coarseness of display

Apply the checklist of Stage 16.3 and a reputation mechanism must answer six questions: **what to elicit, from whom, how to aggregate, how to display, how to punish, and how to seed newcomers.** Part ② covered elicitation (stars vs outcomes vs behavior) and from whom (both sides? simultaneous reveal?). Here is the one people most often get wrong: aggregation.

**The problem with the raw mean.** A new seller has 3 reviews, all 5 stars: average 5.0. A veteran has 30 averaging 4.9. By raw mean the newcomer ranks first — yet everyone knows 3 reviews prove nothing. That is small-sample noise, and the fake reviewer's favorite hole: buy three 5-stars and top the list.

**Bayesian shrinkage** starts from a prior — every seller is probably about average for the site — and trusts the seller's own data more as it accumulates:

$$ displayed = (C × μ₀ + Σ ratings) / (C + n)
$$ μ₀ = prior mean (e.g. the site average, 4.6); C = the prior's “equivalent number of reviews”; n = this seller's review count

Take μ₀ = 4.6 and C = 10:

- Newcomer, n = 3, all 5s: (10 × 4.6 + 15) / 13 = 61 / 13 ≈ **4.69**.
- Veteran, n = 30, mean 4.9: (46 + 147) / 40 = 193 / 40 ≈ **4.83**.

The ranking flips: the veteran comes first. The weight on a seller's own data is n / (n + C): only 23% at n = 3, 50% at n = 10, 75% at n = 30. **Your own data begins to outweigh the prior only after C reviews** — that is the answer to “how many reviews before a rating means something,” and C is a knob the platform controls. A larger C lowers the marginal return to fake reviews, but also delays the moment a genuinely excellent newcomer can show it. It is a classic bias–variance trade-off; IMDb's Top 250 uses a variant of this formula.

**Time decay.** Sellers change — a new supplier, a new owner, a plan to exit. Weight each review by w = 0.5^(t / half-life); with a six-month half-life a year-old review counts a quarter. You catch a deteriorating seller faster (and forgive a reformed one faster); the cost is that the last few noisy reviews are amplified and the end-game problem worsens, since a seller planning to exit can “refresh” his history more easily.

**Weighting by reviewer reliability.** Dellarocas argued that not every review deserves one vote: an account that has only ever given 5 stars, one created yesterday, one whose reviews contradict its own later behavior (repurchases, returns) should count less. It is the same idea as pricing labelers in the data markets of Stage 19.2: **the sources of the signal have reputations too.**

**Coarseness of display: information vs incentives.** Tadelis's 2016 survey lays this trade-off out cleanly. The finer the display (4.83 vs 4.79), the more information buyers receive — but the stronger the motive to manipulate a decimal that, in a compressed distribution, is mostly noise anyway. The coarser the display (a “top seller” badge, yes or no), the smaller the return to gaming — but information is lost. The usual compromise is **a threshold badge plus a hidden fine-grained ranking**: buyers see the badge; search uses the platform's internal score (returns, complaints, response times). Sellers know there is a line but not where, so gaming it costs more.

**How to punish.** One of Ostrom's design principles (Stage 12.2) is **graduated sanctions**: warn, then down-rank, then cap volume, then deactivate. A single cliff-edge threshold creates two problems: sellers at the edge have an intense incentive to fake (precisely the fakery at the margin that Mayzlin and co-authors observed), and sellers safely above it have no incentive to improve.

**The review itself is a public good.** A careful review is valuable to the next buyer and almost worthless to the reviewer — Olson's free-rider problem from Stage 12.1. So platforms nag: a pop-up the moment the service ends, “rate before your next order,” loyalty points. Each has a side effect: pop-ups produce reflexive 5s (compression), points produce reviews written for points (noise), mandatory reviews produce perfunctory ones. Nosko and Tadelis's move — count silence in the denominator — forces no one to speak; it treats not speaking as the signal it is.

### ④ Reputation beyond marketplaces: credit scores, licenses, GitHub and social credit

The same mechanism, under other names, runs through the economy.

**Credit scores.** A FICO score is a reputation system: repayment records, aggregated into a number, shown to the next lender. What is distinctive is the regulation. The US Fair Credit Reporting Act of 1970 specifies what may be used and for how long (most negative items fall off after seven years) and what may not (race, religion). It is a **reputation mechanism whose inputs are fixed by law**, and one feature deserves every platform's attention: an expiry date on negative records is time decay written into statute.

**Licenses vs ratings.** Taxis run on medallions (Stage 12.4 showed how licenses become instruments of rent-seeking); ride-hailing runs on ratings. A license screens **before** the fact (a threshold); a rating screens **after** it (a record). Ratings are continuous, cheap and based on actual performance; their weakness is that a passenger has to ride first before contributing a signal. The sensible answer is usually both: a minimum bar up front, reputation afterward.

**Employer reviews and open source.** Glassdoor puts employers inside a reputation system, with obvious selection bias (leavers write more). GitHub is the signaling of Stage 4.2 in modern dress: a commit history is a **costly signal** — far harder to fake convincingly than a résumé, which is why it separates. Stage 17.3 takes up how creator and developer scores feed recommendation systems.

**Social credit.** China's State Council issued a planning outline for a social credit system in 2014, and several cities began pilots in 2015. Factually, the core of what exists is joint enforcement against blacklists — court-ordered debtors who refuse to pay, firms with administrative penalties — a long way from the popular image of one unified personal score; a few cities (Rongcheng, most often cited) trialed citizen point schemes of limited reach. The debate deserves both sides at full strength. The strongest case for: an economy with weak contract enforcement and an explosion of stranger transactions needs some cross-platform record, or every platform repeats the cold start and a cheat launders himself by switching apps; the state is the only actor able to keep a record across platforms. The strongest case against: of the three conditions for reputation to work — credible record, costly to fake, **relevant to the next transaction** — the third is the one a state-run system is most tempted to violate. Linking a traffic violation to loan eligibility puts unrelated records into one number; that is not information, it is leverage. And the state is both record-keeper and a party to many of the interactions it records, without a platform's fear of losing users. The argument's value is that it forces us to say precisely **when reputation works**: the record is credible, faking it is costly, and its content is relevant to the next counterparty. Lose any one and a score turns from information into noise, or into power.

### ⑤ The founder's playbook: five design rules, with the arithmetic

What follows is a thinking framework with worked examples, not investment or legal advice. Suppose you run a home-services marketplace with 500 providers and 50 new ones a month.

**Rule 1: prefer outcomes to surveys.** Stars are what buyers say; repeat bookings, cancellations, complaints and punctuality are what buyers do. The operational informativeness principle: **list every observable outcome signal first, then ask how much information a star rating adds on top.** Usually the answer is: little. In the demo, switching aggregation from mean stars to return rates lifts the rank correlation between displayed score and true quality from about 0.6 to above 0.8 — and makes it almost immune to fake reviews.

**Rule 2: shrink, and compute C.** Use the formula with μ₀ = 4.6 and C = 10. A new provider's first 10 jobs display at roughly the site average; by job 20 her own data carries two-thirds of the weight. If providers average 15 jobs a month, “your rating becomes your own after about a month” is a promise you can make in those words — far more credible than “do more jobs and reviews will come.”

**Rule 3: seed newcomers with probation plus a guarantee, and cost it.** Tag a provider's first 10 jobs “newcomer guarantee: full refund if unsatisfied.” Say the average ticket is $150, the first-job dissatisfaction rate is 6% for newcomers and 3% for veterans. The extra exposure is 3% × $150 × 10 jobs = $45 per newcomer, or $2,250 a month for 50 newcomers. What does it buy? In the demo, newcomer survival through the first eight periods can fall below 50% without a guarantee and sits near 90% with one. Each provider you keep, at 15 jobs × $150 × a 15% take, contributes about $340 of gross margin a month. A couple of thousand dollars to keep dozens of providers alive is the price of **thickness** in Roth's sense (Stage 7.4) — astonishingly cheap. If the dissatisfaction gap is 30 points rather than 3, the guarantee will be abused — and the problem is your onboarding screen, not your reputation system.

**Rule 4: make the review flow blind, simultaneous and time-limited.** Each side submits independently; nothing is revealed until both have (or a 14-day window closes); negative feedback can go privately to the platform. This costs almost nothing and dismantles the reciprocity equilibrium directly.

**Rule 5: treat the ratings distribution as a product metric, and hunt Sybils in the graph, not the text.** Look at the histogram weekly. If 95% of ratings are 5 stars, your system has stopped producing information — not because every provider is excellent, but because the signal is broken. Do not fight fakes by reading review text (in the AI era it can be faked perfectly — see ⑥); look at behavior: shared devices and payment accounts, accounts that review the moment they register, clustered timestamps, co-occurrence networks among reviewers. The conclusion of Stage 18.4 holds exactly: **making identity costly beats detecting text.**

**The investor's lens.** The “ratings moat” is real — buyers who leave lose their basis for judging sellers, sellers who leave lose accumulated reputation — but it depreciates. Uber and Lyft drivers run both apps and hold a rating on each. The “reputation passport” (take your score with you) keeps being proposed, and the EU's Digital Markets Act includes data-portability duties that, as reported, apply to designated gatekeepers — a step in that direction. When evaluating a platform company, ask: **how much of its reputation data is genuinely hard-to-copy outcome signal, and how much is stars that can be accumulated in parallel somewhere else?**

### ⑥ The AI era: free fakes, verifiable behavior and reputations for agents

**The cost of faking goes to zero.** The separating equilibrium of Stage 4.2 requires signaling to be cheaper for the good type than the bad. The “authenticity” of review text used to be such a cost — 200 distinct, plausibly detailed reviews took people to write. LLMs push that cost toward zero; single crossing fails at the level of text, and reviews as a signal can only **pool**. An arms race between AI detectors and generators is one response, but by the logic of Stage 18.4 it is a war of attrition. The sturdier path moves the signal back to **verifiable behavior**: verified purchases, fulfilment records, payment flows. The on-chain version (Stage 18.2) makes these non-transferable credentials — “soulbound tokens” — which solves forgery and creates a privacy problem: a public, permanent, undeletable reputation is the opposite of the wisdom in “negative items expire after seven years.”

**Aggregation becomes editorial power.** When a platform has an LLM condense 3,000 reviews into three sentences, aggregation stops being arithmetic and becomes editing: what the model highlights and omits is all the buyer sees. That is far more power than tuning C, and far harder to audit. A reasonable constraint is traceability — click the summary, see the reviews it drew on — a commitment device the platform imposes on itself.

**Reputations for agents.** Stage 19.1 treats AI agents as players. An agent that books your flights, negotiates prices and places orders — why should the counterparty trust it? It has no face and no passport; **its identity can only be its history.** Hence the **reset problem**: switching accounts costs a human seller something (identity checks, social ties), but rebooting an agent yields a brand-new agent. If a reset is free, reputation cannot constrain it, and we are back in the one-shot game. The fixes bind the agent to a costly identity (an operator's deposit, a legal entity) or make its actions costly (the proof-of-stake logic of Stage 18.1: stake something before you play). Theoretically this is open — one of the problems on the list in Stage ∞.1.

**Honest limits.** Reputation systems are not a cure-all. They **entrench incumbents** — an early lead in score is self-reinforcing even once the incumbent has gone mediocre. They **encode bias**: Edelman, Luca and Svirsky (2017) found in an Airbnb field experiment that requests from guests with distinctively African-American names were about 16% less likely to be accepted — hosts fed their prejudice into the system, and the system passed it on as “record.” And they substitute **popularity for quality**: the most-reviewed is not the best, only the most bought. Whoever designs one should remember they are building not a mirror but an institution — with its own equilibria and its own ways of failing.
`,

  demo: "reputation-system-lab",

  analogy: `
Picture a market town with no telephone and no internet. A traveling merchant arrives to sell cloth. Nobody knows him and he will not be back — so he should skimp on the thread, the townspeople should offer next to nothing, and no trade should happen. But an old woman sits by the gate. She polices nobody. She does one thing: who bought what from whom, and whether they were satisfied, goes into her notebook. When a stranger arrives, you can ask her.

The notebook changes the merchant's arithmetic. Whatever he saves today by cutting the cloth is less than what he loses tomorrow when the whole town walks past his stall. That is a reputation system: her notebook is the platform's database, her good name is the platform's credibility.

And the notebook fails in every way this lesson described. Buyers dare not call the cloth poor, because the merchant can tell her they haggled dishonestly — reciprocity. The dissatisfied cannot be bothered to walk to the gate — silence. The merchant hires people to pretend to buy and report delight — fakes. A new merchant's page is blank and nobody risks him — cold start. If she writes only “satisfied” or “not,” she cannot tell “fine” from “superb” — display too coarse. A wise old woman fixes each: buyer and seller write sealed slips she opens together; she counts who brought the cloth back rather than only asking; she hands the newcomer a sign reading “first three sales, I make good any complaint”; and she watches people who register opinions without ever buying. This lesson is her craft.
`,

  misconceptions: [
    "**“A higher-rated seller is a better seller; the rating measures quality.”** — A rating is the output of an equilibrium, not a thermometer. It reflects true quality together with who chooses to speak (selection), who dares to speak (reciprocity), who is faking (Sybils) and how the platform aggregates. When 95% of sellers are 4.8, the variance of ratings is near zero and the number carries almost no information. Look at the distribution before you look at the score.",
    "**“More reviews are always better; platforms should make every user rate.”** — Compulsory rating produces perfunctory reviews and compression, not information. Nosko and Tadelis's approach is smarter: treat silence itself as a signal (effective percent positive puts unreviewed transactions in the denominator). What matters is the **representativeness** of the review sample, not its size — and whether outcome signals such as returns and complaints can replace the survey altogether.",
    "**“Simultaneous reveal fixed rating inflation.”** — It removes one source: the reciprocity equilibrium. Fradkin, Grewal and Holtz's 2021 evaluation found the effect real but limited, because silence, social pressure (the host was so nice), and the habit of “unsatisfied, so I will not return” rather than “unsatisfied, so I will write a bad review” have nothing to do with retaliation. Inflation has several causes stacked on top of each other and needs several tools.",
    "**“Bayesian shrinkage is unfair to newcomers — it turns their honest 5.0 into a 4.7.”** — Shrinkage does not penalize newcomers; it penalizes **small-sample noise**. Three 5-star reviews genuinely prove little, and displaying them as 5.0 is the unfairness — to veterans and to buyers. The real fairness problem is the cold start, where newcomers never get the chance to accumulate a sample; that is solved with badges, guarantees and probabilistic exposure, not by abandoning shrinkage.",
    "**“AI detection will solve fake reviews.”** — Detectors and generators are in an arms race, and the marginal cost of generation is heading to zero. The separating equilibrium at the level of text has already failed. The durable defense is the cost of identity — verified purchase, behavioral graphs, deposits — not text classification. The conclusion of Stage 18.4 on Sybil resistance applies here unchanged.",
  ],

  quiz: [
    {
      q: "In early eBay data more than 99% of feedback was positive. Which explanation best matches what Nosko and Tadelis (2015) found?",
      options: [
        "Almost all eBay sellers really were excellent",
        "Dissatisfied buyers mostly chose not to review rather than review negatively, so “percent positive” stopped discriminating",
        "Buyers gave positive feedback in exchange for seller discounts",
        "eBay deleted all negative feedback",
      ],
      answer: 1,
      explain: "**The sound of silence**: dissatisfied buyers exit by not reviewing rather than by reviewing negatively, pushing every seller's percent positive toward 100%. Nosko and Tadelis proposed effective percent positive (positives ÷ all transactions), which counts silence in the denominator and does predict buyer retention when percent positive does not.",
    },
    {
      q: "Using Bayesian shrinkage with prior μ₀ = 4.6 and C = 10: seller A has 3 reviews, all 5 stars; seller B has 30 reviews averaging 4.9. Their displayed scores are approximately:",
      options: [
        "A 4.69, B 4.83 — B ranks first",
        "A 5.00, B 4.90 — A ranks first",
        "A 4.60, B 4.60 — a tie",
        "A 4.83, B 4.69 — A ranks first",
      ],
      answer: 0,
      explain: "A: (10 × 4.6 + 15) / 13 = 61 / 13 ≈ **4.69**. B: (46 + 147) / 40 = 193 / 40 ≈ **4.83**. The weight on a seller's own data is n / (n + C): 23% for A, 75% for B. Shrinkage pulls small samples toward the prior, so three fake 5-stars cannot top the list.",
    },
    {
      q: "In 2014 Airbnb switched to revealing reviews only after both sides had submitted. Which failure did that change directly target?",
      options: [
        "Cold start: new hosts with no reviews",
        "Compression: everyone at 4.8",
        "Fake reviews and Sybil attacks",
        "Reciprocity bias: inflated ratings from fear of retaliation",
      ],
      answer: 3,
      explain: "**Simultaneous reveal** breaks the “if I rate you badly, you will retaliate” equilibrium. It does nothing directly about silence, compression or fakes — and Fradkin, Grewal and Holtz (2021) found it reduced inflation without eliminating it.",
    },
    {
      q: "eBay later used return rates and complaint rates in ranking, not just stars. This most directly applies which principle from earlier in the course?",
      options: [
        "The folk theorem (Stage 3.1)",
        "Revenue equivalence (Stage 6.1)",
        "Holmström's informativeness principle (Stage 10.1)",
        "Stable matching (Stage 7.1)",
      ],
      answer: 2,
      explain: "**The informativeness principle**: any signal that reduces the noise in inferring the agent's behavior belongs in the incentive contract. Returns are votes cast with the buyer's feet, immune to silence, reciprocity and fake reviews, and far less noisy than stars — so they deserve the weight.",
    },
    {
      q: "An AI agent that negotiates and places orders on your behalf needs a reputation before counterparties will deal with it. Compared with a human seller, what is its most distinctive problem?",
      options: [
        "It cannot rate others",
        "The reset problem: a reboot is a new identity, and if resets are free, reputation cannot constrain it",
        "Its rating is always 5 stars",
        "It is unaffected by time decay",
      ],
      answer: 1,
      explain: "Reputation works only when identity is **costly**. A human switching accounts must pass identity checks and loses social ties; an agent restarts for free, which returns us to the one-shot game. Fixes bind the agent to a costly identity (an operator's deposit, a legal entity) or make its actions costly — the proof-of-stake logic of Stage 18.1.",
    },
  ],

  further: [
    { label: "Resnick, Zeckhauser, Swanson & Lockwood (2006), “The Value of Reputation on eBay: A Controlled Experiment”, Experimental Economics — the roughly 8% premium for an established identity", url: "https://link.springer.com/article/10.1007/s10683-006-4309-2" },
    { label: "Nosko & Tadelis (2015), “The Limits of Reputation in Platform Markets: An Empirical Analysis and Field Experiment”, NBER Working Paper — the sound of silence and effective percent positive", url: "https://www.nber.org/papers/w20830" },
    { label: "Tadelis (2016), “Reputation and Feedback Systems in Online Platform Markets”, Annual Review of Economics — the best survey", url: "https://www.annualreviews.org/doi/10.1146/annurev-economics-080315-015325" },
    { label: "Mayzlin, Dover & Chevalier (2014), “Promotional Reviews: An Empirical Investigation of Online Review Manipulation”, American Economic Review — the fingerprint of hotel review fraud", url: "https://www.aeaweb.org/articles?id=10.1257/aer.104.8.2421" },
    { label: "Edelman, Luca & Svirsky (2017), “Racial Discrimination in the Sharing Economy: Evidence from a Field Experiment”, AEJ: Applied Economics — how a reputation system encodes bias", url: "https://www.aeaweb.org/articles?id=10.1257/app.20160213" },
  ],
};
