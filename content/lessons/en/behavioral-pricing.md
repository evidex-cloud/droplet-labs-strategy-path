---
id: behavioral-pricing
prereqs: framing-mental-accounting, present-bias, price-discrimination, nudges
demo: pricing-page-lab
---

# Subscriptions, Freemium & Behavioral Pricing: Defaults, Anchors & Decoys

## @hook
A pricing page is two things at once: a **mechanism** (three tiers = the second-degree price discrimination of [[price-discrimination|Stage 11.3]], with incentive-compatibility constraints letting customers sort themselves) and a piece of **choice architecture** (a decoy, a “most popular” badge, a monthly price billed annually, an auto-renew default, a fee that appears at checkout — each one pulling on a bias from [[bounded-rationality|Stages 8–9]]). The first layer works on rational and real people alike; the second works only on real people, and its effects are smaller than the papers suggest and more context-dependent than founders assume. This lesson prices the two layers separately: build an honest ladder from IC, add behavioral layers one at a time, see what each is worth and which ones bite back after 24 months — then replace the buyer with an AI shopping agent and watch which “tricks” evaporate on the spot.

## @intuition
Open the pricing page of almost any SaaS product and you will see the same picture: three columns, the middle one shaded darker with a “Most popular” ribbon; prices written as “$8.33/month, billed annually”; on the far right an absurdly expensive “Enterprise” tier marked “Contact sales”; below, a 14-day free trial with auto-renew pre-checked.

That is not an aesthetic coincidence. It is **two disciplines stacked on top of each other**.

The first layer is **mechanism**. Three tiers are the second-degree price discrimination of [[price-discrimination|Stage 11.3]]: the seller does not know what each customer would pay, so it lays out a menu and lets customers reveal who they are by what they pick (the screening of [[screening|Stage 4.3]]). To keep high-value customers from “playing poor” and buying the cheap tier, the expensive tier must leave them a little surplus — the incentive-compatibility constraint. This layer works on perfectly rational customers too; it is the skeleton of the page.

The second layer is **choice architecture**. “Most popular” is the social proof and default of [[nudges|Stage 9.4]]; “$8.33/month” is the framing and mental accounting of [[framing-mental-accounting|Stage 8.3]] — cut $100 into small numbers and the pain of paying shrinks; the absurd Enterprise tier is the anchoring of [[bounded-rationality|Stage 8.1]], making the middle column look “reasonable”; auto-renew exploits the present bias of [[present-bias|Stage 8.5]] — today's you signs up, tomorrow's you cannot be bothered to cancel; “you will lose all your projects” at the end of the trial is the loss aversion of [[prospect-theory|Stage 8.2]]. This layer **works only on real people**, because it pulls on biases, not preferences.

Keeping the two layers apart matters for three reasons.

**First, they differ by an order of magnitude.** The skeleton decides whether you can separate the $100 customer from the $10 customer — routinely 30–50% of revenue. The behavioral layer is usually a few percentage points, and fragile: the decoy effect is beautiful in the lab and often vanishes with photographs of real products ([[replication-limits|Stage 9.5]]'s replication crisis is not someone else's problem).

**Second, they differ ethically.** An honest ladder helps customers find the tier that fits them; a “service fee” on the last checkout screen exploits their inability to keep the running total. Both “work,” but customers who see the first nod and customers who see the second complain. Thaler and Sunstein's line for nudges ([[nudges|Stage 9.4]]) — “**would the customer still endorse the design if they saw how it works?**” — is sharper on a pricing page than anywhere else.

**Third, they behave in opposite ways over time.** Dark patterns almost always win month one: conversion jumps, visible churn falls (cancelling is too hard). But pricing is a repeated game ([[folk-theorem|Stage 3.1]]): customers refund, complain, warn each other in reviews, and regulators knock. After 24 months the books usually tell a different story — and this lesson does the arithmetic.

The pricing page is the most asymmetric page in your company: one line can move conversion by a few points, and a few points times lifetime value is a valuation. This lesson wants you to use the levers, know where they end, and see the world arriving now: when the buyer is an AI agent no decoy can move ([[founder-strategy-ai|Stage 19.6]]), only the skeleton of your page is left standing.

**In this lesson we break it into six pieces:**

- **① Two layers of a pricing page: the IC ladder is the skeleton, decoys and compromises are the skin**
- **② Subscriptions and the psychology of paying: pain of paying, flat-rate bias, annual framing, auto-renew**
- **③ Freemium: screening, damaged goods, network effects and one piece of arithmetic**
- **④ Anchors, charm prices and the ethics line: from helping people decide to deciding for them**
- **⑤ The founder playbook: ladder first, behavioral layers second, test everything — a $120 product with four pages**
- **⑥ The AI era: personalized pricing pages, agents that don't bite, and A/B tests multiplied**

## @mechanics
### ① Two layers of a pricing page: the IC ladder is the skeleton, decoys and compromises are the skin

Compute the skeleton first. Your product has three tiers — Basic, Pro, Business — and per 1,000 visitors there are 400 light users, 400 professionals and 200 enterprise buyers. Their **monthly willingness to pay** is below — private information you can only screen for with a menu (the “types” of [[bayesian-games|Stage 4.1]]):

<table class="pm"><tr><th></th><th>Basic</th><th>Pro</th><th>Business</th></tr><tr><th>Light (400)</th><td>5</td><td>7</td><td>8</td></tr><tr><th>Professional (400)</th><td>8</td><td>15</td><td>17</td></tr><tr><th>Enterprise (200)</th><td>10</td><td>22</td><td class="hl">40</td></tr></table>

The naive instinct is to price each tier at its target customer's valuation: 5 / 15 / 40. But a professional would reason: Pro gives me \(15 - 15 = 0\) surplus, Basic gives me \(8 - 5 = 3\) — and buy Basic. That is the **incentive-compatibility** (IC) constraint of [[price-discrimination|Stage 11.3]]: each tier's price must leave its target customer **no worse off than the tier below**.

$$
\begin{aligned}
\text{Pro price } p_2 &\le 15 - (8 - 5) = 12\\
\text{Business price } p_3 &\le 40 - (22 - 12) = 30
\end{aligned}
$$

So the honest ladder is **5 / 12 / 30**. Professionals keep 3 of surplus and enterprises 10 — the **information rent** of [[revelation-principle|Stage 5.2]], the price of truth-telling. Monthly revenue: \(400 \times 5 + 400 \times 12 + 200 \times 30 = \mathbf{12{,}800}\). Compare the best you can do with one tier and one price — Business at 17, bought by professionals and enterprises: \(600 \times 17 = 10{,}200\). The ladder earns roughly 25% more and needs no behavioral economics — rational customers sort themselves exactly this way.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The IC ladder: why Pro is priced at 12, not 15</text><line x1="70" y1="260" x2="610" y2="260" stroke="var(--line)" stroke-width="1.5"/><line x1="70" y1="40" x2="70" y2="260" stroke="var(--line)" stroke-width="1.5"/><text x="64" y="264" text-anchor="end" font-size="10" fill="var(--muted)">0</text><text x="64" y="154" text-anchor="end" font-size="10" fill="var(--muted)">20</text><text x="64" y="44" text-anchor="end" font-size="10" fill="var(--muted)">40</text><g fill="var(--surface-2)" stroke="var(--line)"><rect x="123" y="232" width="22" height="28"/><rect x="303" y="221" width="22" height="39"/><rect x="483" y="216" width="22" height="44"/></g><g fill="var(--blue-soft)" stroke="var(--blue)"><rect x="149" y="216" width="22" height="44"/><rect x="329" y="177" width="22" height="83"/><rect x="509" y="166" width="22" height="94"/></g><g fill="var(--green-soft)" stroke="var(--green)"><rect x="175" y="205" width="22" height="55"/><rect x="355" y="139" width="22" height="121"/><rect x="535" y="40" width="22" height="220"/></g><g stroke="var(--orange)" stroke-width="3"><line x1="115" y1="232" x2="205" y2="232"/><line x1="295" y1="194" x2="385" y2="194"/><line x1="475" y1="95" x2="565" y2="95"/></g><g font-size="10.5" font-weight="700" fill="var(--orange-ink)"><text x="210" y="236">price 5</text><text x="390" y="198">price 12</text><text x="570" y="99">price 30</text></g><g stroke="var(--blue)" stroke-width="2"><line x1="160" y1="216" x2="160" y2="232"/><line x1="340" y1="177" x2="340" y2="194"/></g><line x1="160" y1="224" x2="340" y2="186" stroke="var(--blue)" stroke-dasharray="4 3"/><text x="250" y="200" text-anchor="middle" font-size="10" fill="var(--blue)">Professional: surplus 3 = surplus 3 (IC binds)</text><g stroke="var(--green)" stroke-width="2"><line x1="366" y1="139" x2="366" y2="194"/><line x1="546" y1="40" x2="546" y2="95"/></g><line x1="366" y1="166" x2="546" y2="67" stroke="var(--green)" stroke-dasharray="4 3"/><text x="452" y="112" text-anchor="middle" font-size="10" fill="var(--green)">Enterprise: surplus 10 = surplus 10</text><g font-size="11.5" font-weight="700" fill="var(--ink)" text-anchor="middle"><text x="160" y="280">Basic</text><text x="340" y="280">Pro</text><text x="520" y="280">Business</text></g><text x="80" y="45" font-size="10" fill="var(--muted)">Bars = light (grey) / professional (blue) / enterprise (green) WTP; orange = price</text></svg><figcaption>Pro is priced down to 12 so that a professional is exactly indifferent between buying Pro and “playing poor” with Basic (the two blue surplus segments are equal); Business is pushed down to 30 for the same reason. The gap between price and willingness to pay is the information rent.</figcaption></figure>

Now the skin. In 1982 Huber, Payne and Puto documented a violation of a basic axiom of rational choice: add to options A and B a third option C that is **completely dominated by B** (dearer and worse), and B's share **goes up**. They called it the asymmetric-dominance effect; everyone else calls it the **decoy effect**. Dan Ariely's 2008 Predictably Irrational made it famous with the Economist's subscription page: web-only $59, print-only $125, print + web $125. Print-only is a pure decoy — nobody chooses it. But as he reports from a classroom experiment with 100 MIT students, with the decoy present about 84% chose the $125 bundle; without it the bundle's share fell to about 32% (as reported in the book; a classroom demonstration, magnitudes indicative only). Rough arithmetic: \(100 \times (0.84 \times 125 + 0.16 \times 59) \approx \$11{,}400\) against \(100 \times (0.32 \times 125 + 0.68 \times 59) \approx \$8{,}000\) — an option nobody buys lifted revenue by roughly 40%.

Its companion is Simonson's 1989 **compromise effect**: among three options the middle one is favored because “neither the cheapest nor the dearest” is itself a reason. That is the Enterprise tier's second job — not just an anchor, it makes Pro the compromise.

What does game theory say? That **a dominated option is irrelevant**: the iterated elimination of [[dominance|Stage 1.2]] deletes it first, and the game that remains is the original one. So the decoy effect is a clean counterexample to the rational-agent model. But be honest about the evidence: in 2014 Frederick, Lee and Baskin reported that when options are shown as pictures of real products rather than numeric attributes, the effect often disappears or reverses; Huber and colleagues replied the same year that it is real but depends on presentation. Both are right — **the decoy effect exists, but it is a function of context, not a constant of nature.** That is [[replication-limits|Stage 9.5]]'s lesson: test behavioral effects on your own customers before building them into a page.

### ② Subscriptions and the psychology of paying: pain of paying, flat-rate bias, annual framing, auto-renew

**Pain of paying and decoupling.** Prelec and Loewenstein (1998) argued that every payment carries a real psychological sting that shrinks when payment and consumption are separated in time (“decoupled”). A prepaid holiday feels free on the beach; a taxi meter makes every kilometre hurt. Subscriptions are decoupling at its limit — the charge lands at 3 a.m. on a day you are not using the product. This is [[framing-mental-accounting|Stage 8.3]]'s mental accounting applied directly, and why usage-based pricing often converts worse than a subscription at the same total cost.

**Flat-rate bias.** Lambrecht and Skiera (2006), using an internet provider's data, found many customers chose a flat rate when pay-per-use would have been clearly cheaper at their actual usage — and were happier with the choice. Three explanations: an insurance effect (fear of a runaway bill), a taximeter effect (not wanting to feel each use), and overestimated future usage (the overconfidence of [[overconfidence|Stage 8.4]]). The gym study of [[present-bias|Stage 8.5]] (DellaVigna and Malmendier 2006) is the extreme case: members paying roughly $70 a month attended about four times, roughly $17 per visit, when a day pass cost $10. **People pay for an imagined version of themselves.**

**Annual framing.** “$8.33/month, billed annually at $99.96” next to “$9.99/month” looks 17% cheaper. This is Gourville's 1998 “pennies-a-day” **partitioning effect**: a large sum re-expressed in small units gets compared with small expenses (a coffee) rather than large ones. It works, and it is **essentially honest** — as long as the total is visible, the customer really does save 17%. The real problem comes next.

**Auto-renew defaults and cancellation friction.** Auto-renew is the commercial version of [[nudges|Stage 9.4]]'s default option. The default itself is no sin: most people who keep using a product want it to continue. The problem is **asymmetric friction** — one click to subscribe, but a phone call, five screens and a confirm-shaming dialog (“Are you sure you want to give all this up?”) to leave. Einav, Klopack and Mahoney (2023, working paper) used customers forced to re-decide when a replacement card is issued to estimate that a meaningful share of active subscriptions survive because customers are inattentive, not because they want them. In 2024 the US Federal Trade Commission announced a rule requiring that cancelling be as easy as signing up (“click-to-cancel”); as reported, a federal appeals court vacated it in 2025 on procedural grounds, but state and EU rules along the same lines keep advancing. This is what Thaler calls **sludge**: a nudge in reverse.

**Price increases and the reference transaction.** Kahneman, Knetsch and Thaler's 1986 fairness study ([[fairness|Stage 9.1]]) found that people judge an increase against a “reference transaction”: cost-justified increases are accepted, purely demand-driven ones are read as exploitation ([[dynamic-pricing|Stage 17.2]]'s surge pricing lives on that line). For a subscription business: **give a cost-based reason**, **grandfather existing customers**, announce in advance — not as decoration but to preserve the cooperative equilibrium of [[folk-theorem|Stage 3.1]]'s repeated game.

**Churn is a present-bias story.** Present bias signs people up for a subscription they “plan to use later”; the same bias makes them “plan to cancel next month” — the **intention–action gap**. Gyms monetize it; for a software product it means your “active subscribers” include zombies — not retained, just not yet churned. Monthly churn of 4% versus 2.5% means an average lifetime of 25 versus 40 months; at $10 a month, lifetime values of roughly $250 versus $400. One point of churn is worth tens of points of valuation — exactly why “make cancelling hard” is so tempting.

### ③ Freemium: screening, damaged goods, network effects and one piece of arithmetic

Freemium extends the ladder of ① one rung further down, to a price of zero. It does four things at once.

**It is a damaged good.** [[price-discrimination|Stage 11.3]] introduced Deneckere and McAfee's 1996 observation that firms deliberately build a crippled version even when crippling costs money. The free tier is exactly that: a project cap, no export, a watermark — enough for light users, not enough for professionals. **The degree of damage is the IC constraint at the bottom of the ladder.** Too little and professionals stay free; too much and the free tier attracts nobody.

**It is a screening device.** [[screening|Stage 4.3]]'s logic: who converts, when, and on hitting which limit reveals type more reliably than any survey. Someone who pays on hitting the “fourth project” cap and someone who pays on day one are two types, worth two prices.

**It exploits the endowment effect.** Trials let customers “own” first — projects, data and habits live inside. The expiry message “you will lose 12 projects” is the loss aversion of [[prospect-theory|Stage 8.2]] productized: the same feature is worth far more as something to be lost than as something to be gained (in Kahneman, Knetsch and Thaler's 1990 mug experiments, selling prices were roughly twice buying prices).

**Zero is a special price.** Shampanier, Mazar and Ariely (2007): a Hershey's Kiss at 1 cent versus a Lindt truffle at 14 cents, and most people take the Lindt; cut both by a cent to 0 versus 13 and most switch to the Kiss (roughly from three in ten to seven in ten, as reported). The gap is unchanged, but zero opens a different mental account — **free is not the limit of cheap; it is a different category.** That is why a free tier brings in far more users than a “$1 tier” would.

**It is the subsidy side of a two-sided market.** [[platform-competition|Stage 11.4]]'s Rochet–Tirole logic: if free users create value for paying users (invitees in a collaboration tool, buyers in a marketplace), free is an investment in network effects, not a giveaway. The test: **do free users appear in the paying users' utility function?**

**The arithmetic.** All sound reasons — but freemium is ultimately a subtraction:

$$
\begin{aligned}
\text{Contribution} &= N \times c \times \text{ARPU} - N \times s\\
\text{Breakeven conversion } c^{*} &= s / \text{ARPU}
\end{aligned}
$$

\(N\) is the number of free users, \(c\) the conversion rate, \(s\) the monthly cost to serve one free user. Take \(N = 100{,}000\), \(c = 3\%\) (Kumar's 2014 Harvard Business Review piece puts typical rates around 2–5%), \(\text{ARPU} = \$10\) a month, \(s = \$0.05\) (storage and bandwidth for an ordinary SaaS): revenue \(3{,}000 \times 10 = 30{,}000\), cost 5,000, contribution **$25,000 a month**; \(c^{*} = 0.05 / 10 = 0.5\%\), a wide margin. Now set \(s = \$0.50\) — an AI product calling a large model on every use: cost 50,000, contribution **\(-\$20{,}000\)**; \(c^{*} = 5\%\), above your actual conversion. The same freemium model, under an AI-era cost structure, **turns from a money printer into a leaking bucket.** A 14-day trial (two weeks of serving cost, and trial conversion is typically far higher, say 15%) may then screen better — it filters out people who never meant to pay, at the cost of some network effect. The demo's third tab lets you turn these dials.

### ④ Anchors, charm prices and the ethics line: from helping people decide to deciding for them

The page carries a pile of smaller levers, each with its own paper.

**The high anchor.** [[bounded-rationality|Stage 8.1]] covered Tversky and Kahneman's 1974 anchoring: see a number first and later estimates drift toward it. “Enterprise: $499/month” on the far right, even if nobody buys it, pulls the $49 Pro tier into the “reasonable” range and stacks with ①'s compromise effect. **As long as Enterprise is real — real sales process, real customers, features worth the price — it is an honest anchor.** If it is a label that exists only to flatter the middle column, it is a decoy's close cousin.

**The “most popular” badge.** Social proof plus default ([[nudges|Stage 9.4]]). Hung on the tier most people actually pick and that suits most people, it **saves customers cognitive effort**; hung on the highest-margin tier that is overkill for most, it exploits conformity. Same pixels, two ethics.

**Charm prices.** Thomas and Morwitz's 2005 **left-digit effect**: $9.99 is encoded as “nine-something” because the brain reads the leftmost digit first; Anderson and Simester's 2003 mail-order experiments found 9-endings raised sales significantly. Strulov-Shlain (2023), using retail scanner data, estimates that consumers react to a one-cent increase across a dollar threshold as if the price had risen fifteen to twenty-five cents, and that retailers **do not exploit it fully** (his estimates; magnitudes indicative). Charm prices are mostly harmless: nobody is fooled by 9.99, merely soothed.

**Partitioned prices and drip pricing.** Here the line is crossed. Morwitz, Greenleaf and Johnson (1998) found that splitting a price into “item + shipping” makes people underestimate the total; drip pricing goes further: show a low headline price, then add taxes, service fees and seat fees one drop at a time over the last few screens — airline “base fares” and ticketing “service fees” are textbook cases. Why has competition not eliminated it? Gabaix and Laibson's 2006 **shrouded attributes** model gives an elegant answer: a firm that unshrouds its fees and educates consumers creates sophisticated customers who buy the low headline price elsewhere and avoid the add-ons there — **exposing a rival's hidden fees does not pay, so in equilibrium nobody does.** A variant of [[prisoners-dilemma|Stage 2.1]]'s prisoner's dilemma, with consumers trapped inside.

**Where regulators draw the line.** Brignull coined “dark patterns” in 2010; the FTC's 2022 report Bringing Dark Patterns to Light catalogues them: hidden fees, fake countdowns, confirm-shaming (“No thanks, I don't want to save money”), roach motels, pre-ticked boxes. The EU's Unfair Commercial Practices Directive and Article 25 of the 2022 Digital Services Act prohibit interface designs that “distort or impair” users' autonomous decisions. The line is where [[nudges|Stage 9.4]] put it: **helping customers reach the decision they would endorse themselves** (default to what most people want, total visible at a glance) is inside; **using their biases to get a decision they would not make with a clear head** is outside.

**A decision test and a game-theoretic reason.** [[entrepreneur-as-designer|Stage 13.5]] gave founders a test: if customers saw every reason behind the page's design, would they nod or curse? Nodding designs are nudges; cursing designs are sludge. Game theory supplies a reason with no moral vocabulary: **exploitation is a one-shot strategy.** [[folk-theorem|Stage 3.1]]'s shadow of the future says that as long as customers return and talk to each other (reviews, chargebacks), any one-shot profit from an informational edge must be weighed against the future value of cooperation. Google putting quality scores into its auction ([[case-google-ads|Stage 15.4]]) is the same idea: **trust is a stock; exploitation draws it down.** The next section prices that stock.

### ⑤ The founder playbook: ladder first, behavioral layers second, test everything — a $120 product with four pages

Fold the four sections into one procedure.

**Step 1: build the ladder from IC.** Estimate a few customer types' willingness to pay for a few tiers from interviews and usage data ([[price-discrimination|Stage 11.3]]'s demo does exactly this), solve prices with the downward-binding IC chain, drop tiers nobody picks. This decides most of the revenue.

**Step 2: add behavioral layers honestly.** Anchor with a real Enterprise tier (real sales process, real customers); badge the tier most people should pick; write the annual total next to the monthly-equivalent price; decouple the pain of paying with annual plans, not concealment.

**Step 3: test every layer.** [[experiments-ab|Stage 16.4]]'s warning: behavioral pricing effects are usually a few percentage points, which need tens of thousands of samples to separate from noise. Fix a minimum detectable effect in advance (say a 5% relative lift), compute the sample size, run it out. The blog post where “one badge doubled conversion” is survivorship bias or a tiny sample.

**Step 4: treat refunds and complaints as ethics telemetry.** Conversion is visible in month one; refund rates, chargebacks and support tickets saying “I didn't know I was paying” are the early signal of a dark pattern — when they rise, your trust stock is falling.

**Step 5: make cancelling as easy as subscribing.** Not only for compliance: it is a credible commitment. “Leave anytime” lowers the perceived risk of signing up and raises conversion — and the customers it loses are the ones who would have complained anyway.

Now the 24-month ledger: the same $10-a-month ($120-a-year) product, 10,000 visitors a month, four page designs. **Every multiplier is illustrative** (in the spirit of [[framing-mental-accounting|Stage 8.3]]'s demo: assumptions in plain sight, yours to change). Trust follows a simple rule: each percentage point of monthly complaint rate lowers next month's conversion baseline by 0.6%; honest word of mouth adds 0.3% a month; each complaint costs $20 in support and chargeback fees and refunds that month's charge.

<table class="pm"><tr><th>Page design</th><th>Month-1 conversion</th><th>Monthly churn</th><th>Monthly complaints</th><th>24-month net revenue</th></tr><tr><th>A Bare ladder</th><td>2.00%</td><td>4.0%</td><td>0.5%</td><td>≈ 444k</td></tr><tr><th>B Honest layers (real anchor, badge, annual framing)</th><td>2.31%</td><td>3.4%</td><td>0.8%</td><td class="hl">≈ 565k</td></tr><tr><th>C = B + hard cancellation</th><td>2.31%</td><td>2.4%</td><td>3.3%</td><td>≈ 500k</td></tr><tr><th>D Full dark (decoy, drip fees, fake countdown, hard cancel)</th><td>3.01%</td><td>2.4%</td><td>7.6%</td><td>≈ 500k</td></tr></table>

How to read it: **D wins month one handsomely** — conversion 3.01% against 2.31%, visible churn only 2.4%, revenue per user 6% higher (the decoy pushes people up a tier). Over the first six months D's cumulative revenue leads B by about 6%; at month 12 they are level; by month 24 D trails by about 11%, and its trust baseline has fallen to 35% of the start — from then on every new visitor converts at roughly 40% of B's rate. C is the more instructive row: adding only hard cancellation cuts visible churn from 3.4% to 2.4%, but complaints quadruple, and over two years it earns about $65k **less** than B. **Hard cancellation reduces the visibility of churn, not churn; it converts churn into complaints.**

The investor's reading: a subscription business is valued on its retention curve, whose quality comes from **retention mechanisms** (the product being used, honestly high switching costs, annual commitments), not acquisition tricks. Diligence looks past month-1 conversion to month-12 retention, refund rates and NPS — readings of the trust stock. (Numbers and framework here are for teaching only, not investment advice.)

### ⑥ The AI era: personalized pricing pages, agents that don't bite, and A/B tests multiplied

**Personalized pricing pages.** Deciding in real time, from behavioral data, which ladder each visitor sees, which tier carries the badge, whether a decoy appears — off-the-shelf technology now. It is the behavioral version of [[price-discrimination|Stage 11.3]]'s first-degree discrimination and the **hypernudge** of [[ai-debias-hypernudge|Stage 19.5]]: choice architecture designed not for “people in general” but for “your biases, right now.” The legal exposure is large: the EU's Digital Services Act and several US state laws are beginning to require disclosure of personalized pricing, and “raising the price because you hesitated,” once discovered, violates the reference transaction (②) flagrantly — [[dynamic-pricing|Stage 17.2]]'s surge-pricing backlash would look mild.

**The buyer is an agent.** When purchases are made by an LLM shopping agent — one that reads the whole page, computes totals, compares rivals and chooses by the utility function its user gave it — **the skin fails completely**: the agent does not find 9.99 cheaper than 10, is not pushed toward the middle by a decoy, ignores “most popular,” cancels an unused subscription on day one, and adds dripped fees back into the total before comparing. [[founder-strategy-ai|Stage 19.6]] made the general point: when information asymmetry collapses, what remains is real differences in value; on a pricing page, what remains is ①'s IC ladder, which held for rational buyers all along. **Design for the buyer you will have in five years:** a page living on skin today will suddenly be skeleton only, and your skeleton may never have been built properly. [[ai-agents-players|Stage 19.1]] adds a twist: the seller's opponent becomes the pair “user + agent” — the decoy fails on the agent but may still work on **the person configuring it** (the budget handed to the agent may itself be anchored).

**A/B tests multiplied by AI.** A generative model can produce 200 pricing-page variants overnight. That is not better measurement but the industrialization of the **multiple-comparisons problem** ([[experiments-ab|Stage 16.4]]): at 5% significance, 200 variants yield about 10 “significant” winners by chance. Without pre-registration and multiplicity corrections, AI just lets you fool yourself faster.

**The compliance turn.** Regulators use AI too, crawling pricing interfaces to flag fake countdowns and hidden fees automatically. Dark patterns survived on being too small to sue over; as detection costs fall toward zero, the line gets enforced.

**Honest limits.** First, for most products behavioral pricing is second-order relative to product value and distribution — a wrongly built ladder costs ten times a wrongly placed badge. Second, the literature's effect sizes are inflated ([[replication-limits|Stage 9.5]]); “a decoy raised revenue 40%” was a classroom exercise. Third, pricing is a repeated game with customers who talk to each other — every skin layer's net present value must be computed after depreciating the trust stock.

## @analogy
Picture a noodle shop in a small town with three bowls on the menu: plain broth 15, beef noodles 28, the house special 68. The owner built it with the logic of ①: students order the plain bowl, office workers the beef, people entertaining guests the special. Beef cannot be priced too high or office workers slide back to the plain bowl with an egg on top — his incentive-compatibility constraint.

His wife added a few small things: beef noodles printed in red with “our most popular”; an 88 “deluxe special” next to the 68 that almost nobody orders but makes 68 look sensible; “28” rewritten as “27.9.” Same townspeople, yet beef sales rose a tenth. **This is skin, and it cheats nobody** — the regulars see the red ink, smile, and order the beef anyway, because that is what they wanted.

A new place opened next door and learned the lesson harder: the menu says 19.9, and only when the bowl arrives do you hear that extra broth is 3, extra noodles 5, seating 2; a prepaid card takes a minute to buy and the owner's signature, Tuesdays only, to refund. For a month the turnover next door made the owner envious. After three months the townspeople were warning each other to check the bill; after six, the neighbor's only regulars were tourists. **The town is a repeated game; tourists are a one-shot game** — the neighbor's tactics work only on tourists, and most of the town's money comes from regulars.

Later still, the townspeople let the assistants on their phones order takeout. The assistant ignores red ink and “most popular,” adds broth, noodles and seating into a total and compares. Next door's 19.9 is 29.9 to the assistant; the owner's 27.9 is 27.9 — the beef is still the beef, the ladder still the ladder. The owner never changed his menu, and business in the age of assistants got better: **because he built the skeleton right from the start.**

## @misconceptions
- **“Three-tier pricing is a psychological trick — it's basically the decoy effect.”** — The skeleton of tiering is [[price-discrimination|Stage 11.3]]'s second-degree price discrimination: customers with different willingness to pay sort themselves, and prices come from incentive-compatibility constraints. That layer works on perfectly rational customers, and an AI shopping agent sorts itself the same way. Decoys, badges and anchors are skin on the skeleton and do nothing to a rational buyer. Confuse the layers and you may find, when buyers turn rational, that you never built the skeleton.
- **“The decoy effect is one of behavioral economics' most reliable findings — just use it.”** — It replicates in lab tasks with numeric attributes, but Frederick, Lee and Baskin (2014), using photographs of real products, found it often vanishes or reverses. Ariely's Economist example is a classroom demonstration, not your customers. Every behavioral layer has to be tested on your own traffic, with a minimum detectable effect fixed in advance ([[experiments-ab|Stage 16.4]]).
- **“Make cancelling a little harder and churn falls, so LTV rises.”** — Cancellation friction lowers the visibility of churn: unwanted subscribers become complaints, refunds and chargebacks, the trust baseline falls, and every future visitor converts worse. In this lesson's illustrative ledger, adding only a hard-cancellation layer earns about 11% less over two years than the honest design. The law is also moving toward “cancelling must be as easy as subscribing.”
- **“Freemium always beats a free trial because it brings more users.”** — Freemium is a subtraction: \(\text{contribution} = N \times c \times \text{ARPU} - N \times s\), with breakeven conversion \(c^{*} = s / \text{ARPU}\). When the cost of serving a free user rises from $0.05 to $0.50 (a model call on every use), \(c^{*}\) jumps from 0.5% to 5%, beyond most products' conversion rates. A time-limited trial then screens better, at the cost of some network effect.
- **“If it's legal, anything goes on a pricing page.”** — Legality is a floor, and the floor is moving (the FTC's 2022 report, Article 25 of the EU Digital Services Act, state auto-renewal laws). The deeper constraint is the repeated game: customers return, talk to each other and refund; exploitation is a one-shot strategy. The test is [[entrepreneur-as-designer|Stage 13.5]]'s question — would customers nod or curse if they saw every reason behind the design?

## @quiz
1. Three customer types value Basic/Pro at: light 5/7, professional 8/15, enterprise 10/22. Basic is priced at 5. To keep professionals from “playing poor” and buying Basic, what is the highest price Pro can carry?
   - [ ] 15
   - [x] 12
   - [ ] 10
   - [ ] 7
   > A professional's surplus from Basic is \(8 - 5 = 3\). Incentive compatibility requires Pro to give at least 3: \(15 - p \ge 3\), so **\(p \le 12\)**. Those 3 dollars are the information rent that makes professionals tell the truth — no behavioral economics involved.

2. The Economist's page offered web-only $59, print-only $125, print + web $125. Under standard game theory (iterated elimination of dominated strategies), what role should print-only play?
   - [ ] It raises the bundle's appeal, so keep it
   - [ ] It anchors, making $59 look cheap
   - [x] It is strictly dominated and irrelevant; removing it should change no one's choice
   - [ ] It is the middle option in a compromise effect
   > Print-only costs the same as the bundle and contains less — a **strictly dominated** option. Rational choice theory says deleting it changes nothing. The shift in shares Ariely reported is exactly a counterexample to that prediction — though replications show the effect depends on presentation.

3. A freemium product has 100,000 free users costing $0.50 each per month to serve, and paying ARPU of $10 a month. What is the breakeven conversion rate?
   - [ ] 0.5%
   - [ ] 2%
   - [x] 5%
   - [ ] 10%
   > \(c^{*} = s / \text{ARPU} = 0.50 / 10 = \mathbf{5\%}\). At an actual 3% conversion, contribution is \(3{,}000 \times 10 - 100{,}000 \times 0.5 = -\$20{,}000\) a month. High cost-to-serve is exactly what breaks freemium for AI products; a time-limited trial may fit better.

4. Gabaix and Laibson's 2006 “shrouded attributes” model explains why competition does not eliminate hidden fees. What is the core mechanism?
   - [ ] Customers simply don't care about add-on fees
   - [x] A firm that exposes rivals' hidden fees creates sophisticated customers who buy the low headline price elsewhere and avoid the add-ons there, so nobody has an incentive to expose
   - [ ] Regulation forbids firms from disclosing rivals' fees
   - [ ] Hidden fees are always smaller than search costs
   > Educating customers is a public good: sophisticated customers buy the cheap headline price anywhere and dodge the add-ons, so **the educator captures no return**. “Nobody unshrouds” is the equilibrium — a prisoner's dilemma with consumers trapped inside.

5. Replace human buyers with an LLM shopping agent that chooses by total price and a utility function. Which layer of the pricing page still works?
   - [x] The tier ladder built from incentive-compatibility constraints
   - [ ] The “most popular” badge
   - [ ] The $9.99 charm price
   - [ ] A service fee revealed on the last checkout screen
   > The agent does not conform, is immune to the left-digit effect, and adds dripped fees back into the total. Only the **IC ladder** survives — it held for rational buyers all along. That is what “design for the buyer you'll have in five years” means.

## @further
- [Huber, Payne & Puto (1982), “Adding Asymmetrically Dominated Alternatives”, Journal of Consumer Research — the original decoy-effect paper](https://doi.org/10.1086/208899)
- [Gabaix & Laibson (2006), “Shrouded Attributes, Consumer Myopia, and Information Suppression in Competitive Markets”, QJE — why competition does not kill hidden fees](https://doi.org/10.1162/qjec.2006.121.2.505)
- [Shampanier, Mazar & Ariely (2007), “Zero as a Special Price: The True Value of Free Products”, Marketing Science](https://doi.org/10.1287/mksc.1060.0254)
- [DellaVigna & Malmendier (2006), “Paying Not to Go to the Gym”, American Economic Review — classic evidence on flat-rate bias and present bias](https://www.aeaweb.org/articles?id=10.1257/aer.96.3.694)
- [FTC (2022), “Bringing Dark Patterns to Light” — the US regulator's catalogue of dark patterns](https://www.ftc.gov/reports/bringing-dark-patterns-light)
