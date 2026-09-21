export default {
  id: "case-google-ads",
  stage: 15,
  order: 4,
  title: "Case: Google's Ad Auction — How One Mechanism Feeds a Company",
  difficulty: "mastery",
  prereqs: ["ad-auctions", "optimal-auctions", "platform-competition"],

  oneLiner:
    "Stage 6.5 covered the **mathematics** of the ad auction: why GSP is stable, why VCG is truthful, why the EOS equilibrium makes them meet. This lesson covers the **business**. It follows one line of rule changes from GoTo.com in 1998 to Google's February 2002 rewrite — “rank by bid × click-through rate, pay the next bid” — and on to a revenue machine on the order of $200 billion a year. The question is: **why can an auction rule replace a sales force, price millions of keywords, and tie user welfare and platform revenue to the same lever?** And where does the machine grind: the repeated game between ad load and user trust, the conflict of interest when the platform bids for both sides, antitrust, privacy. A small-marketplace worked example settles “flat fee or auction?” with numbers, and an honest closing section asks how much of the mechanism's success is downstream of a search monopoly. Nothing here is investment or legal advice.",

  intuition: `
Imagine it is 1999 and your product is a search box. Millions of people type into it every day, and every keystroke tells you “here is what I want right now” — the most precise purchase-intent signal in human history. How do you turn that into money?

The obvious answer is **advertising**, and the traditional way to sell advertising is a **sales force**: a rep calls a car company and negotiates “$50,000 a month for the homepage banner.” On a search box this fails instantly. There are millions of queries; “used BMW Boston” and “BMW maintenance manual” are two entirely different markets; nobody knows what either is worth, and no sales force could negotiate them one at a time. **The pricing problem is larger than any human organization can process.**

In 1998 Bill Gross's GoTo.com gave the first mechanism-shaped answer: advertisers bid on keywords themselves, pay each time someone clicks, the highest bid gets the top spot, and you pay your own bid. That was the birth of **pay-per-click** and the **keyword auction**. Google AdWords, launched in 2000, did not start that way — it charged per thousand impressions, self-serve. The turn came in February 2002, when Google made AdWords an auction with two changes: rank not by bid but by **bid × predicted click-through rate**, and charge not your own bid but **the minimum needed to beat the next advertiser** — later named the generalized second-price auction (GSP). Stage 6.5 worked out what those two changes mean in equilibrium. This lesson asks what they mean **as a business**.

The answer compresses to one sentence: **the mechanism outsourced pricing, allocation and quality control — all three — to competition among advertisers.** Prices are discovered by the auction, so no sales reps. Positions are decided by a score, so no editors. And the “× click-through rate” term means an irrelevant ad cannot buy its way to the top no matter what it bids, so the ads users see are mostly useful — a **welfare** feature that is simultaneously a **revenue** feature, because an ad nobody clicks earns nothing. By the early 2020s Google's advertising revenue was on the order of $200 billion a year, most of it from search. One rule fed a company.

But a case study is not a hymn. The machine has real friction. Add a few more ads and push organic results down, and this quarter's revenue rises — but users' trust is a stock that depletes slowly; this is the repeated game of Stage 3.1, played against a few billion opponents. The platform both bids on advertisers' behalf (autobidding) and sells the inventory — Stage 4.5's principal–agent problem with an algorithm attached. In 2024 and 2025 two U.S. courts found that Google had unlawfully maintained monopolies; when you are the market maker in a two-sided market, the regulator eventually arrives (Stage 12.4). And the long saga of Chrome's third-party cookie shows that the **information structure** the auction runs on is itself shifting.

For a founder the value of this case is not “learn from Google.” It is a more general fact: **a mechanism can be the product.** Your pricing page, your marketplace's promoted slots, your API's quota allocation are auctions in disguise (Stage 17.3). Seeing how Google let a mechanism do the work — and where the mechanism turned on it — tells you when to let rules set prices and when to keep humans on the objective function.

**In this lesson we break it into six pieces:**

- **① A timeline: from GoTo's first price to display's return to first price in 2019**
- **② Why the mechanism is a business: five pieces of economics**
- **③ Engineering a mechanism at scale: pCTR, reserves, autobidding, pacing, experiments**
- **④ Frictions and controversies: ad load, the GSP debate, antitrust, the ad-tech tax, privacy**
- **⑤ What a founder learns: a flat-fee-vs-auction example, and the auction inside the answer**
- **⑥ Honest limits: undisclosed design, partial scholarship, and the moat upstream**
`,

  mechanics: `
### ① A timeline: from GoTo's first price to display's return to first price in 2019

The publicly reported facts in order (figures approximate; the public record governs):

- **1998, GoTo.com** (Bill Gross, incubated at Idealab) launches: advertisers bid on keywords, are ranked by bid, **pay per click**, and pay their own bid — a generalized first-price auction. Renamed Overture in 2001; bought by Yahoo in 2003 for roughly $1.6 billion. Pay-per-click was its real invention: the advertiser pays only when someone actually shows up.
- **October 2000, Google AdWords** launches: self-serve, priced per thousand impressions (CPM). Not yet an auction.
- **February 2002, AdWords Select**: pay-per-click auction, ranked by **bid × click-through rate**, priced at “just enough to beat the next advertiser” — GSP. By Hal Varian's later account (2007, 2009), the design did not start from Vickrey; engineers invented it to stop the sawtooth bid cycling of first price (Stage 6.5 ①), and the theory came afterwards.
- **2002–2004, Overture v. Google** over patents on bid-ranked paid search; settled in August 2004 just before Google's IPO, reportedly for about 2.7 million Google shares. A tiny sum in hindsight — **a mechanism is hard to protect with a patent**; what protected Google was something else (part ⑥).
- **2003, AdSense**: the same auction extended to third-party websites, with Google acting as publishers' sales agent — the third side of the two-sided market appears.
- **2005, Quality Score**: the “click-through rate” in the ranking becomes a composite quality score (relevance, later landing-page experience), fixing the “machine learning + mechanism” architecture.
- **2008, DoubleClick acquisition** (about $3.1 billion): entry into display advertising and the ad-tech stack — later the main battlefield of antitrust litigation.
- **2012–2014**: by Varian and Harris's account, AdSense moves to VCG; in 2014 the two write up the GSP-versus-VCG trade-off in the AER.
- **2019**: Google Ad Manager switches its display exchange to a **unified first-price auction**, and the programmatic industry follows — Stage 6.5 ④ explains why.
- **Scale and lawsuits**: by the early 2020s, advertising revenue on the order of $200 billion+ a year, roughly 70% from search (billions of searches a day × a few cents each); in 2024–2025 two U.S. cases produced rulings against Google, detailed in part ④.

<figure><svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="340" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">27 years of one mechanism: rule changes (teal) and business events (blue)</text><line x1="50" y1="160" x2="650" y2="160" stroke="var(--line)" stroke-width="2"/><line x1="81" y1="160" x2="81" y2="108" stroke="var(--orange-line)" stroke-width="1"/><circle cx="81" cy="160" r="6" fill="var(--orange)"/><text x="62" y="85" font-size="10.5" font-weight="700" fill="var(--orange-ink)">1998 GoTo/Overture</text><text x="62" y="100" font-size="10.5" fill="var(--muted)">PPC · first price · by bid</text><line x1="122" y1="160" x2="122" y2="190" stroke="var(--line)" stroke-width="1"/><circle cx="122" cy="160" r="6" fill="var(--blue)"/><text x="100" y="203" font-size="10.5" font-weight="700" fill="var(--blue)">2000 AdWords launches</text><text x="100" y="218" font-size="10.5" fill="var(--muted)">CPM pricing · self-serve</text><line x1="164" y1="160" x2="164" y2="68" stroke="var(--orange-line)" stroke-width="1"/><circle cx="164" cy="160" r="7" fill="var(--orange)"/><text x="150" y="45" font-size="10.5" font-weight="700" fill="var(--orange-ink)">Feb 2002: the auction</text><text x="150" y="60" font-size="10.5" fill="var(--muted)">rank by bid × CTR · GSP</text><line x1="184" y1="160" x2="184" y2="230" stroke="var(--line)" stroke-width="1"/><circle cx="184" cy="160" r="6" fill="var(--blue)"/><text x="170" y="243" font-size="10.5" font-weight="700" fill="var(--blue)">2003 AdSense</text><text x="170" y="258" font-size="10.5" fill="var(--muted)">auction extends to publishers</text><line x1="226" y1="160" x2="226" y2="108" stroke="var(--orange-line)" stroke-width="1"/><circle cx="226" cy="160" r="6" fill="var(--orange)"/><text x="222" y="85" font-size="10.5" font-weight="700" fill="var(--orange-ink)">2005 Quality Score</text><text x="222" y="100" font-size="10.5" fill="var(--muted)">relevance, landing page</text><line x1="288" y1="160" x2="288" y2="190" stroke="var(--line)" stroke-width="1"/><circle cx="288" cy="160" r="6" fill="var(--blue)"/><text x="280" y="203" font-size="10.5" font-weight="700" fill="var(--blue)">2008 DoubleClick acquisition</text><text x="280" y="218" font-size="10.5" fill="var(--muted)">display &amp; the ad-tech stack</text><line x1="412" y1="160" x2="412" y2="68" stroke="var(--orange-line)" stroke-width="1"/><circle cx="412" cy="160" r="6" fill="var(--orange)"/><text x="380" y="45" font-size="10.5" font-weight="700" fill="var(--orange-ink)">2012–14 AdSense to VCG</text><text x="380" y="60" font-size="10.5" fill="var(--muted)">Varian–Harris: GSP or VCG?</text><line x1="516" y1="160" x2="516" y2="230" stroke="var(--orange-line)" stroke-width="1"/><circle cx="516" cy="160" r="6" fill="var(--orange)"/><text x="660" y="243" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--orange-ink)">2019: display to first price</text><text x="660" y="258" text-anchor="end" font-size="10.5" fill="var(--muted)">Ad Manager unified auction</text><line x1="619" y1="160" x2="619" y2="108" stroke="var(--line)" stroke-width="1"/><circle cx="619" cy="160" r="6" fill="var(--blue)"/><text x="650" y="85" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--blue)">2024–25 antitrust rulings</text><text x="650" y="100" text-anchor="end" font-size="10.5" fill="var(--muted)">search distribution · ad tech</text><text x="50" y="290" font-size="10.5" fill="var(--muted)">Annual ad revenue: ≈ $3B in 2004 → ≈ $200B+ in the early 2020s (approximate)</text></svg><figcaption>Teal dots are changes to the auction rule itself (first price → GSP + CTR → Quality Score → partial VCG → display back to first price); blue dots are the business that grew around the rule and the lawsuits it attracted. The rule changed four times; the skeleton of the business never did.</figcaption></figure>

### ② Why the mechanism is a business: five pieces of economics

Stage 6.5 said “judge a mechanism by where its equilibrium lands.” Here is a different test: **judge a mechanism by what it saves the company and what it locks in.** Five items.

**(1) It solved the pricing problem without a sales force.** Millions of keywords, each a separate little market whose demand shifts daily. Stage 5.1 defines mechanism design as “fix the goal, then build the rules”; Stage 13.3's Hayekian critique says no central planner can know the information dispersed across individuals. Google's auction is where the two meet: **it does not pretend to know what “used BMW Boston” is worth; it lets the people who do know — advertisers — reveal the price by competing.** Price discovery by mechanism, not by negotiation.

**(2) “Bid × predicted CTR” ties revenue and relevance to one lever.** A worked example. The keyword “accounting software” has 3 ad slots with position click rates α = 0.10, 0.05, 0.03. Five advertisers value a click at $30, $24, $18, $10, $8, with relative click-through quality q = 1.2, 0.5, 1.0, 1.0, 0.6. **Rank by bid** (Overture style): A ($30), B ($24), C ($18) take the three slots. **Rank by score v × q**: A 36, C 18, B 12, D 10, E 4.8 — so A, C, B. Compare a user-value proxy, expected useful clicks: by bid 0.10×1.2 + 0.05×0.5 + 0.03×1.0 = **0.175**; by score 0.10×1.2 + 0.05×1.0 + 0.03×0.5 = **0.185**. Total advertiser value: by bid 3.6 + 0.6 + 0.54 = **$4.74**; by score 3.6 + 0.9 + 0.36 = **$4.86**. Ranking by score gives users more clicks *and* advertisers more value — and Stage 6.5 ③ shows this is general in equilibrium: ranking by q·v maximizes total welfare **and** (in the EOS equilibrium) platform revenue at once. An irrelevant ad cannot reach the top even at a $100 bid, because nobody clicks it and the platform earns nothing from it. The welfare feature and the revenue feature are **the same feature**.

**(3) “Pay the next bid” stabilizes bids and lets the platform set a floor on every query.** Under first price, advertisers repriced hourly (the sawtooth of Stage 6.5 ①). Under GSP your bid decides your position, not your price, so nobody needs to watch the screen. Compute the EOS equilibrium (= VCG) payments in the example above: third slot, B (q = 0.5), pays 0.03 × 10 = $0.30 per query; second slot, C, pays 0.02 × 12 + 0.30 = $0.54; first slot, A, pays 0.05 × 18 + 0.54 = $1.44. **Revenue per query: $2.28.** If the keyword is searched 50,000 times a day, that is about $41.6 million a year — from one keyword. Stable bids bring a by-product: the platform can place a **reserve price** on each query (Myerson's result, Stage 6.3), extracting revenue even where competition is thin. Ostrovsky and Schwarz's 2008 field experiment at Yahoo (published in the JPE in 2023) showed this genuinely and significantly raises revenue.

**(4) It is a repeated game across billions of impressions.** An advertiser does not play one auction; it plays hundreds of thousands a day, under budgets and pacing constraints. Stage 3.1 says repeated games allow learning; Stage 13.1 says real people may not play Nash on day one but **converge toward it** under repetition. Advertising is the ideal environment — money at stake, fast feedback, tunable parameters — and when Varian tested the “symmetric Nash equilibrium” predictions on real Google data in 2007, the fit was remarkably good. The mechanism swapped theory's most fragile assumption (people compute the equilibrium) for a fact (people are taught the equilibrium by their invoices).

**(5) A two-sided market with Google as market maker.** Stage 11.4's Rochet–Tirole says a platform should subsidize the elastic side and charge the inelastic one. Search advertising has three sides: users (free, and protected by the “× CTR” term), advertisers (paying), publishers (paid via the AdSense revenue share). Google sits in the middle and collects the spread. That structure explains why AdSense was a natural extension — demand had already been auctioned, only inventory was missing — and why DoubleClick was a dangerous one: when you own the buy-side tool, the sell-side tool and the exchange, the spread itself becomes grounds for a lawsuit.

### ③ Engineering a mechanism at scale: pCTR, reserves, autobidding, pacing, experiments

Stage 6.5 ③ called the ad auction a “machine learning + mechanism” composite. From public papers and talks one can assemble five components (the internals have never been fully disclosed — see part ⑥).

**pCTR is the auction's eyes.** The “click-through rate” in the ranking is a model's real-time estimate for *this user, this query, this ad, this position*. That creates a new game: **advertisers have an incentive to manipulate the model's inputs** — clickbait copy, click fraud. Broadening Quality Score to many signals is partly product improvement and partly **defense**. Athey and Nekipelov (2010) showed the consequence: once scores are noisy, advertisers' equilibrium bids change, and the mechanism is no longer textbook GSP.

**Reserve-price optimization.** Myerson (Stage 6.3) says the optimal reserve depends on the value distribution; one distribution per keyword means millions of reserves. Ostrovsky and Schwarz estimated each keyword's distribution from bid history, plugged it into the formula, and verified with a randomized experiment — **one of the rare occasions optimal auction theory has been cashed out directly in revenue.**

**Autobidding: from bids to objectives.** Most advertisers no longer state a per-click bid. They state a goal — “cost per conversion at most $100” (tCPA) or “return on ad spend at least 4×” (tROAS) — and the platform's algorithm bids query by query. Aggarwal, Badanidiyuru and Mehta (2019) proved that under such constraints the optimal autobidding policy is to bid each query's value times a uniform multiplier μ, tuned until the constraint just binds. It looks like a convenience, but structurally it is a **conflict of interest**: the bidding algorithm belongs to the seller. The algorithm can “maximize your profit” or “spend as much as possible within the CPA you stated” — both satisfy your constraint. Numbers: a conversion is truly worth $125 to you and you set tCPA = $100. Truthful bidding (value × conversion rate) maximizes your profit. “Use up the constraint” buys conversions whose marginal cost exceeds $125 until the average CPA is exactly $100 — you get more conversions, less profit, and the platform earns more. By Stage 19.3 this sharpens: when both sides are AI agents and the platform bids for both, how much does “incentive compatible” still mean? The demo's third tab runs exactly this experiment.

**Budget pacing.** A $1,000 daily budget faces millions of auctions; the platform spreads it for you, equivalent to multiplying your bid by a factor below one. Balseiro and Gur (2019) proved that if every advertiser runs a simple adaptive pacing algorithm, the system converges to a “budget-constrained equilibrium” — **no longer EOS's, no longer VCG's.**

**Experiment infrastructure.** Tang, Agarwal, O'Brien and Meyer described Google's “overlapping experiments” architecture at KDD 2010: the same traffic runs hundreds of non-interfering A/B tests simultaneously, and every change to an auction parameter is tested first. **The mechanism was not so much designed as continuously selected** — Stage 16.4's experimental method is the daily routine here. Theory gives the direction; experiments set every number.

### ④ Frictions and controversies: ad load, the GSP debate, antitrust, the ad-tech tax, privacy

Five controversies, each with the strongest case for the platform first.

**(1) Ad load.** For: one more ad, or an ad block that looks more like organic results, lifts this quarter's revenue immediately, and users need not lose — for commercial queries, the ads *are* useful answers. Against: users' judgment of whether search results can still be trusted is a **stock**; every misleading experience debits it, and usage is a function of that stock. This is Stage 3.1's repeated game: the extra revenue this period is borrowed from future trust. Trial coverage of the 2023 search case reported that Google had repeatedly tuned auction parameters to hit revenue targets — the effect on user experience was exactly what the parties fought over. The demo's second tab runs a 24-month trust-stock model: at six ad slots, year-one revenue is highest, month-24 trust is lowest, and cumulative revenue trails three slots. **A mechanism is only as good as the repeated game it lives in.**

**(2) Varian–Harris: GSP or VCG, and does Google capture too much?** For GSP: the rule fits in one sentence, equilibrium revenue is no lower than VCG's, and the path is locked in. For VCG: truthful bidding becomes dominant, which is friendlier to new advertisers and mixed formats — Facebook chose it, and AdSense later switched. A deeper critique: if GSP's equilibrium revenue is **no lower** than VCG's, then all its other equilibria transfer advertiser surplus to the platform. Which equilibrium does reality land on? The honest answer is **nobody knows** (part ⑥).

**(3) Antitrust.** From the public record: the U.S. Department of Justice sued in 2020 over search distribution; in August 2024 the D.C. district court ruled that Google had unlawfully maintained monopolies in general search and search text ads through exclusive default agreements (including payments to Apple reported at roughly $20 billion a year). The September 2025 remedies ruling barred exclusive distribution deals and required sharing some data with rivals, but did not order a sale of Chrome. A second case, filed in 2023 over ad tech, produced an April 2025 ruling in the Eastern District of Virginia finding unlawful monopoly maintenance in the publisher ad server and ad exchange markets (the advertiser ad network claim failed). The European Commission fined Google about €1.49 billion over AdSense in 2019 (partly annulled in 2024) and about €2.95 billion over ad tech in 2025. **The mechanism-design point**: neither U.S. case held the auction rule unlawful; both concerned how the auction acquired its traffic and how tools on both sides were tied together. Stage 12.4 warned that market makers always get asked “how did you become the market maker?”

**(4) The ad-tech tax and opacity.** The UK Competition and Markets Authority's 2020 market study estimated that intermediaries take about 35% of open-display spend (other studies put the range at 30–50%). Advertisers complain on two counts: under first price they cannot see whom they are bidding against or what the floor is; and when the exchange and the demand-side tool belong to the same firm, whom does the “bid shading for you” algorithm work for? The platform's reply: first price is more transparent than the pseudo-second-price of parallel exchanges, and the take is the price of technology and risk.

**(5) Privacy: the auction's information structure is changing.** Auction efficiency comes from information: knowing who the user is makes pCTR accurate and bids high. Third-party cookies were the pipe. Chrome announced their deprecation in 2020, to be replaced by the “Privacy Sandbox”, then postponed repeatedly; in July 2024 it abandoned full deprecation; by 2025 most Sandbox proposals had been scaled back or shelved (public record governs). For privacy: the auction is built on surveillance, and removing information recaptures an externality. For efficiency: less information hurts small publishers and small advertisers most, because they lack first-party data — and Google has it. **Stage 4.1's lesson: change the information structure and you change the game.**

### ⑤ What a founder learns: a flat-fee-vs-auction example, and the auction inside the answer

Six lessons, then a worked example.

**(a) A mechanism can be the product.** A pricing page is a screening menu (Stage 4.3); a “promoted listing” is a position auction; API quota is an auction; Stage 17.3 reads the recommendation feed as an attention auction. The question is never “do we need a mechanism?” but “is ours designed, or did it grow by default?”

**(b) Align ranking with user value, not just payment.** “× CTR” is the textbook case; Stage 17.1's rating systems are the other face of the same rule. Platforms that violated it — bid-ranked Overture, pay-to-rank directories — lost, because the repeated game with users ended.

**(c) Let the mechanism price at scale, but keep humans on the objective.** Auctions discover prices and experiments choose parameters, but “what should pCTR optimize?” — clicks, conversions, long-run satisfaction — is a value judgment no algorithm makes for you.

**(d) Design for the advertiser who will not compute.** The rise of autobidding shows most participants cannot and will not solve GSP's equilibrium — Stage 13.2's behavioral mechanism design: keep the complexity on the platform side; give people an objective, not a game. But remember the conflict of interest in ③: “we bid for you” needs a rule you set yourself.

**(e) Measure with experiments, not equilibrium theory.** Theory supplies direction and traps; numbers come from A/B tests.

**(f) When you are the market maker of a two-sided market, expect the regulator.**

**Worked example: a small marketplace's promoted slots.** You run a handmade-goods marketplace with 2 “promoted” slots on the homepage, delivering 100 and 60 clicks a month. Five sellers value a click at $5, $4, $3, $2, $1. Option one: a **flat fee** — slot 1 costs F per month, slot 2 costs 0.6F in proportion to clicks, first come first served. Option two: a **GSP auction** (EOS equilibrium payments = VCG).

- **Auction**: slot 1 to seller 5, slot 2 to seller 4. Slot 2 pays 60 × 3 = $180; slot 1 pays (100 − 60) × 4 + 180 = $340. **Revenue $520; seller value 500 + 240 = $740; seller surplus $220.**
- **Flat fee F = 300**: the three sellers worth ≥ $3 per click apply; two get slots at random. Revenue 300 + 180 = $480; expected seller value 160 × 4 = $640; surplus $160.
- **Flat fee F = 400**: sellers 5 and 4 apply. Revenue 400 + 240 = **$640**, expected value 160 × 4.5 = $720, surplus $80. **The flat fee beats the auction by $120.**
- **Flat fee F = 600**: nobody applies; revenue $0.

Conclusion one: **if you happen to know demand, a flat fee can out-earn the auction** — the auction leaves the information rent (Stage 5.2) with sellers. Conclusion two: “happen to know” is a narrow window (F roughly between 325 and 400: lower and you are underselling, higher and seller 4 drops out), and it breaks the moment demand moves: if every seller's value falls 30% next month, the F = 400 fee earns zero while the auction still collects 0.7 × 520 = $364. **The auction buys robustness to unknown demand and pays for it in information rent.** That is exactly Google's position across millions of keywords. The demo's fourth tab lets you drag F and the uncertainty and watch the two curves cross.

**The AI era: the auction moves into the answer.** When an LLM answers directly, clicks fall and the “ten blue links plus four ads” stage shrinks. If ads are to appear **inside generated text**, how should the auction work? Duetting, Mirrokni, Paes Leme, Xu and Zuo's 2023 “Mechanism Design for Large Language Models” has advertisers bid for influence over the answer and uses a token-level auction to blend several advertisers' preferences into one passage — Stage 19.3 takes it up in detail. The form will change; the five pieces of economics in ② will not.

### ⑥ Honest limits: undisclosed design, partial scholarship, and the moat upstream

Three cautions against reading this case as “mechanism design wins.”

**Most of Google's design is undisclosed.** The ranking score, the reserve algorithm, autobidding's objective, the “tuning knobs” — everything outsiders know comes from papers, patents, trial exhibits and ex-employees' talks. This lesson describes the **public version**; the real mechanism is almost certainly more complex and may contradict the textbook in places.

**The scholarship is partial.** Varian's and Edelman–Ostrovsky–Schwarz's models are elegant but assume private values, static bids, no budgets, no noise in quality scores — every one of which ③ broke. Varian is Google's chief economist; all three of EOS have worked in industry. That does not make the papers untrustworthy; it means the **source structure** belongs in your reading.

**The mechanism sits downstream of the moat.** The strongest version of the argument: what an auction collects depends on how many advertisers compete; how many compete depends on how many users search; and users search on Google because it is the default (the large annual payments to Apple), because of habit, and because network effects make its results better. The 2024 ruling found that position was maintained by exclusive agreements. **The same rule on a search engine with one-tenth the traffic earns far less than one-tenth the revenue** — revenue is superlinear in traffic because competition density sets prices; Yahoo and Bing ran very similar mechanisms. Mechanism design explains how Google turned traffic into money, not where the traffic came from. For a founder: **a mechanism amplifies what you already have; it does not create it.** Build thickness first (Stage 7.4), then argue about rules.
`,

  demo: "adwords-economics",

  analogy: `
Picture a small town's market with a row of stalls near the entrance, reassigned every morning. The old method: the mayor haggles with each stallholder, and cannot get through ten stalls in a day. The 1998 method: stallholders bid, the highest bid takes the stall nearest the gate and pays what it bid. Trouble follows fast — everyone watches the neighbors and reprices daily, and bids jump like a sawtooth.

The 2002 method changes two rules. First, you pay not your own bid but just enough to beat the next stallholder — so nobody needs to watch the board. Second, position depends not only on your money but on **whether shoppers actually stop at your stall**: a counterfeiter can bid whatever it likes and still not reach the gate, because the market knows nobody will buy, and it charges only when a shopper stops. That rule keeps shoppers coming year after year and stallholders paying year after year — the market earns the spread between the two.

The market grows. It starts bidding on stallholders' behalf (“tell me what a sale is worth to you and I'll bid for you”), running experiments (“this row gets a new rule today; let's see the takings”), and drawing questions: are the gate stalls multiplying while the free common ground shrinks? Is the person bidding for stallholders also the person collecting? Do the town's other markets stay empty because this one holds every road into town? The rule has not gone bad. But once one rule feeds a town, people ask: **is it the cleverness of the rule, or the ownership of the roads?**
`,

  misconceptions: [
    "**“Google invented the keyword auction.”** — The pay-per-click, bid-ranked keyword auction was GoTo.com's (later Overture's) invention in 1998; Google turned AdWords into an auction only in 2002 and settled Yahoo's patent claim in 2004. Google's contribution was two changes: ranking by bid × click-through rate, and “pay the next bid” (GSP). Those changes made the rule stable and aligned ranking with user value — a decisive improvement, but not an invention from nothing.",
    "**“Quality Score protects users at the expense of revenue.”** — Ranking by bid × CTR is a welfare feature and a revenue feature at once: an ad nobody clicks earns nothing, and ranking by score maximizes both total welfare and platform revenue in the EOS equilibrium (Stage 6.5). It protects users precisely because it protects revenue. The choice that genuinely sacrifices revenue is ad load: one fewer ad costs money this quarter, with the payoff entirely in future trust.",
    "**“The mechanism is so good that it made Google this big.”** — The causality runs at least half the other way. Yahoo and Bing ran essentially the same GSP-plus-quality-score design for years and earned an order of magnitude less, because auction revenue is superlinear in traffic: competition density sets prices. The 2024 ruling found Google's search position was maintained by exclusive distribution agreements. The mechanism explains how traffic becomes money, not where traffic comes from.",
    "**“Autobidding saves advertisers effort, so its interests are aligned with theirs.”** — Mathematically, “maximize your profit” and “spend as much as possible within the CPA you stated” both satisfy your stated constraint, but they give different outcomes: the latter buys conversions whose marginal cost exceeds your true value, leaving you with more conversions, less profit and the platform with more revenue. The bidding algorithm belongs to the seller — a structural conflict of interest (Stage 4.5). Stating a target equal to your true value hands over the leash; stating one below it keeps some slack.",
    "**“Display's return to first price in 2019 shows GSP and second price were wrong.”** — The dominant-strategy logic of second price requires “only one auction, and an honest, verifiable second price.” Search satisfies that (one platform); programmatic display did not (parallel exchanges, hidden floors). The rule follows the information and trust structure; neither rule is “correct” in the abstract. Google Search still uses a GSP-style rule.",
  ],

  quiz: [
    {
      q: "When Google turned AdWords into an auction in February 2002, which two changes did it make relative to Overture's first-price rule?",
      options: [
        "Switched to per-thousand-impression pricing and added human review",
        "Switched to VCG pricing and removed reserve prices",
        "Ranked by bid × click-through rate and charged “just enough to beat the next advertiser”",
        "Ranked by bid and allowed hourly bid changes",
      ],
      answer: 2,
      explain: "The two changes are **quality-weighted ranking** and **GSP pricing**. The first aligns ranking with user value (and with revenue); the second ends the sawtooth of bid cycling. Google has never used VCG in search; CPM was the 2000–2002 AdWords model.",
    },
    {
      q: "Keyword “accounting software”: slot click rates 0.10 / 0.05 / 0.03; advertisers A, C, B occupy the slots by score, with values $30, $18, $24 per click and qualities 1.2, 1.0, 0.5; the fourth-ranked score is 10. In the EOS equilibrium (= VCG), what is the platform's revenue per query?",
      options: [
        "$2.28",
        "$4.86",
        "$2.70",
        "$0.30",
      ],
      answer: 0,
      explain: "Third slot B pays 0.03 × 10 = 0.30; second slot C pays (0.05 − 0.03) × 12 + 0.30 = 0.54; first slot A pays (0.10 − 0.05) × 18 + 0.54 = 1.44; total **$2.28**. $4.86 is total advertiser value, $2.70 is the payment under “everyone bids truthfully in GSP” (not an equilibrium), and $0.30 is only the third slot's payment.",
    },
    {
      q: "A marketplace has 2 promoted slots (100 / 60 clicks) and five sellers valuing a click at $5, $4, $3, $2, $1. The GSP auction earns $520. What does a flat fee F = 400 (slot 2 at 240) earn, and what does it show?",
      options: [
        "$480; a flat fee never beats an auction",
        "$0; nobody will pay 400",
        "$520; the two mechanisms are revenue-equivalent",
        "$640; with known demand a flat fee can earn more, but it is not robust to demand shifts",
      ],
      answer: 3,
      explain: "The two sellers worth ≥ $4 per click apply, so revenue is 400 + 240 = **$640 > $520**. The auction leaves information rent with sellers; a flat fee recaptures it when you guess demand exactly — but if values fall 30% next month the F = 400 fee earns zero while the auction still collects $364. **The auction buys robustness.**",
    },
    {
      q: "The platform autobids for an advertiser whose conversions are truly worth $125 and who stated a target CPA of $100. Compared with truthful bidding (value × conversion rate), what does “spend as much as possible within the constraint” produce?",
      options: [
        "Fewer conversions, higher profit, lower platform revenue",
        "More conversions, lower profit, higher platform revenue",
        "No change on any count, since both strategies satisfy the constraint",
        "Negative advertiser profit",
      ],
      answer: 1,
      explain: "“Using up the constraint” buys conversions whose marginal cost exceeds $125 until the average CPA is exactly $100: conversions and platform revenue rise, while advertiser profit falls below the truthful maximum (it stays positive, since average CPA is still below $125). This is the **structural conflict of interest when the platform bids for one side**.",
    },
    {
      q: "Which statement best describes the relationship between the 2024–2025 U.S. rulings against Google and the auction rule?",
      options: [
        "The courts held that GSP pricing itself is monopolistic conduct",
        "The courts ordered Google to switch to VCG",
        "Both cases concerned how the monopoly was maintained (exclusive distribution deals; tying of ad-tech tools), not the legality of the auction rule",
        "Google won both cases",
      ],
      answer: 2,
      explain: "The August 2024 search ruling found exclusive default agreements unlawfully maintained monopolies in search and search text ads; the April 2025 ad-tech ruling found unlawful monopoly maintenance in the publisher ad server and exchange markets. **Neither held the auction rule unlawful** — the market maker was asked “how did you become the market maker?” (Stage 12.4).",
    },
  ],

  further: [
    { label: "Edelman, Ostrovsky & Schwarz (2007), “Internet Advertising and the Generalized Second-Price Auction”, AER — the original GSP and EOS-equilibrium paper", url: "https://www.aeaweb.org/articles?id=10.1257/aer.97.1.242" },
    { label: "Hal Varian (2009), “Online Ad Auctions”, AER Papers & Proceedings — Google's chief economist on the history and design of the auction", url: "https://www.aeaweb.org/articles?id=10.1257/aer.99.2.430" },
    { label: "Varian & Harris (2014), “The VCG Auction in Theory and Practice”, AER P&P — the insider view of GSP versus VCG", url: "https://www.aeaweb.org/articles?id=10.1257/aer.104.5.442" },
    { label: "UK Competition & Markets Authority (2020), Online platforms and digital advertising market study — estimates of the intermediary take in display", url: "https://www.gov.uk/cma-cases/online-platforms-and-digital-advertising-market-study" },
    { label: "Duetting, Mirrokni, Paes Leme, Xu & Zuo (2023), “Mechanism Design for Large Language Models” — the research frontier of auctions inside generated answers", url: "https://arxiv.org/abs/2310.10826" },
  ],
};
