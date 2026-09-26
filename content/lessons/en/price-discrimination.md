---
id: price-discrimination
prereqs: screening, oligopoly-models
demo: pricing-ladder
---

# Price Discrimination & Versioning: Charging Each Person What They'll Pay

## @hook
The same coffee, the same software, the same seat on a plane — why does it sell to different people at different prices? Because **one price can only carve a rectangle out of demand, while willingness to pay is a triangle**. Price discrimination is the family of tricks — by person, by quantity, by version, by time — for carving out more of that triangle. It is the skeleton of nearly every business model in the information economy: free vs. pro, student pricing, the Saturday-night stay, “contact sales.” This lesson works Pigou's three degrees through one demand curve, derives versioning from the incentive-compatible menus of [[screening|Stage 4.3]], shows why bundling flattens lumpy valuations, and then confronts the AI-era temptation of one-price-per-person — and the cases where you should not discriminate at all.

## @intuition
Suppose you have built a design tool. The product is done and the marginal cost is essentially zero: one more user costs you a few cents of server time. Now you have to set a price.

You have surveyed four kinds of prospective users. Students would pay roughly 8 a month, freelancers 30, small teams 100 per seat, large enterprises 400 per seat. **If you may charge only one price, which one?** At 400 only enterprises buy. At 8 everybody buys, but each hands you 8. Whichever price you pick, you make two mistakes at once: **the people above your price were willing to pay more and did not; the people below it would have created value and were turned away.**

Draw it and you get a downward-sloping demand curve. A single price carves a **rectangle** out of the area beneath it. The whole area is a **triangle**, bigger than any rectangle — the best rectangle covers only half of it. Of the other half, some goes to customers (the money they saved is **consumer surplus**) and some simply evaporates (buyers whose willingness to pay exceeded your cost but who did not buy — **deadweight loss**).

**Price discrimination** is the set of methods for carving out more of the triangle. In The Economics of Welfare (1920), Arthur Pigou sorted them into three degrees. First degree: every person pays exactly their own willingness to pay — perfect, and unrealistic, because you do not know what anyone is willing to pay. Second degree: the seller posts a menu and lets customers **choose** (small or large, free or pro, buy 10 get 1 free). Third degree: prices set by an observable group (students, seniors, countries, time of day). The degrees differ not in moral tone but in **how much the seller knows**. First degree requires reading every mind; third requires only glancing at a student ID; second is the cleverest — it needs no identity at all, because customers reveal themselves through what they pick. You met that idea in [[screening|Stage 4.3]] under its proper name: **screening**.

Why does this lesson sit inside industrial organization, right after the oligopoly models of [[oligopoly-models|Stage 11.1]]? Because **price discrimination is something you can only do with market power.** Under Bertrand competition price is driven to cost and there is no triangle to carve. Add a little differentiation, brand or switching cost and the triangle appears — and how to carve it becomes one of a company's most consequential decisions. Shapiro and Varian put it more sharply in Information Rules (1998): information goods have huge fixed costs and near-zero marginal costs, so **uniform pricing often cannot recover the cost of making the product at all**. Versioning is not an option; it is a condition of survival.

But this is not a lesson in squeezing customers. Three easily-missed points run through it. **Third-degree discrimination does not necessarily reduce welfare** — if it lets people buy who otherwise could not (student tickets, drug prices in poorer countries), welfare may rise; if it merely shuffles output between groups, welfare falls. **Customers fight back**: reselling, VPNs, a borrowed student ID — arbitrage, the natural enemy of discrimination, and AI is making it cheaper. **Real people care about fairness**: when Amazon was found in 2000 showing different customers different prices for the same DVD, the reaction was anger, not “economically reasonable” — the fairness constraint of [[fairness|Stage 9.1]] showing up directly in pricing.

**In this lesson we break it into six pieces:**

- **① Pigou's three degrees: one demand curve, computed three ways**
- **② The welfare question: does discrimination make the world better or worse?**
- **③ Versioning and deliberately damaged goods: menus that sort customers**
- **④ Bundling: flattening lumpy valuations**
- **⑤ Time and the individual: skimming, the Coase conjecture and the AI limit of one-price-per-person**
- **⑥ The founder's pricing ladder: how to build one, and when not to**

## @mechanics
### ① Pigou's three degrees: one demand curve, computed three ways

One example runs through the whole lesson. Market demand is \(P = 100 - Q\) and unit cost is \(c = 20\). Every point on the demand curve is “one person willing to pay at most \(P\)”; line them up from \(Q = 0\) to \(Q = 100\) and willingness to pay falls from 100 to 0.

**Uniform pricing (no discrimination).** Marginal revenue is \(\text{MR} = 100 - 2Q\). Set \(\text{MR} = c\): \(100 - 2Q = 20\), so \(Q = 40\) and \(P = 60\).

$$
\begin{aligned}
\text{Profit } \pi &= (60 - 20) \times 40 = 1{,}600\\
\text{Consumer surplus } \text{CS} &= \tfrac{1}{2} \times 40 \times (100 - 60) = 800\\
\text{Deadweight loss } \text{DWL} &= \tfrac{1}{2} \times (80 - 40) \times (60 - 20) = 800
\end{aligned}
$$

The efficient quantity is 80 (everyone whose willingness to pay exceeds cost should be served); the seller sells only 40. The whole triangle is worth 3,200. The seller gets half, customers a quarter, and a quarter evaporates.

**First-degree (perfect) discrimination.** The seller knows every willingness to pay and charges the \(q\)-th customer \(100 - q\), selling as long as that is at least 20 — down to \(Q = 80\).

$$
\pi = \tfrac{1}{2} \times 80 \times (100 - 20) = 3{,}200, \quad \text{CS} = 0, \quad \text{DWL} = 0
$$

Notice both faces of this result. **Output is efficient** — every trade that should happen does — **but customers keep nothing.** The peak of efficiency and the extreme of distribution arrive together. In practice it stays a thought experiment: you neither know every mind, nor can you stop A from buying at 30 and reselling to B at 50.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif" font-size="10.5"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The same demand curve P = 100 − Q, c = 20: one price vs. one price per person</text><g fill="var(--muted)"><text x="160" y="40" text-anchor="middle" font-weight="600">Uniform price P = 60</text><text x="480" y="40" text-anchor="middle" font-weight="600">Perfect discrimination: q-th buyer pays 100 − q</text><text x="30" y="134" text-anchor="end">60</text><text x="30" y="214" text-anchor="end">c = 20</text><text x="30" y="54" text-anchor="end">100</text><text x="136" y="264" text-anchor="middle">40</text><text x="232" y="264" text-anchor="middle">80</text><text x="290" y="264" text-anchor="end">Q</text><text x="240" y="240">Demand</text><text x="350" y="214" text-anchor="end">c = 20</text><text x="350" y="54" text-anchor="end">100</text><text x="552" y="264" text-anchor="middle">80</text><text x="610" y="264" text-anchor="end">Q</text><text x="372" y="166">CS = 0, DWL = 0</text><text x="160" y="290" text-anchor="middle">The seller captures only half the triangle</text></g><polygon points="40,50 40,130 136,130" fill="var(--blue-soft)"/><rect x="40" y="130" width="96" height="80" fill="var(--orange-soft)"/><polygon points="136,130 136,210 232,210" fill="var(--red-soft)"/><polygon points="360,50 360,210 552,210" fill="var(--orange-soft)"/><path d="M40 48V250H290M360 48V250H610" fill="none" stroke="var(--line)" stroke-width="1.5"/><path d="M40 50L280 250M360 50L600 250" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M40 210H290M360 210H610" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M40 130H136V250M552 210V250" fill="none" stroke="var(--orange)" stroke-dasharray="3 3"/><text x="66" y="108" fill="var(--blue)">CS = 800</text><text x="48" y="174" font-weight="700" fill="var(--orange-ink)">Profit = 1,600</text><text x="148" y="196" fill="var(--red)">DWL = 800</text><text x="372" y="150" font-weight="700" fill="var(--orange-ink)">Profit = 3,200</text><text x="480" y="290" text-anchor="middle" fill="var(--green)">Efficient output (80), but all surplus goes to the seller</text></svg><figcaption>Left: one price carves a rectangle (profit 1,600); the triangle above it goes to customers (800) and the triangle to the right evaporates (800). Right: one price per person hands the whole triangle (3,200) to the seller — deadweight loss vanishes, and so does consumer surplus.</figcaption></figure>

**Third-degree discrimination: pricing by observable group.** Suppose the market is really two groups and the seller can check student IDs. Professionals demand \(Q_p = 120 - P\); students demand \(Q_s = 100 - 2P\). Students are more price-sensitive (a 1-unit price rise costs 2 student sales but only 1 professional sale).

Price each market separately by setting \(\text{MR} = c\) in each:

- Professionals: \(P = 120 - Q\), \(\text{MR} = 120 - 2Q = 20\), so \(Q = 50\), **\(P = 70\)**, profit 2,500.
- Students: \(P = 50 - Q/2\), \(\text{MR} = 50 - Q = 20\), so \(Q = 30\), **\(P = 35\)**, profit 450.
- Total profit **2,950**.

If the seller could not tell the groups apart, it would post \(P = 70\) and sell only to professionals (students' maximum willingness to pay is 50, and any price low enough to bring them in earns less than 2,500). So here the student price **opens a market that did not exist**: 30 extra users, 450 in profit, and student surplus of \(\tfrac{1}{2} \times 30 \times 15 = 225\).

Third-degree discrimination comes with an elegant formula. In each market the monopolist's optimal price satisfies \((P - c)/P = 1/\varepsilon\), i.e.

$$
P_i = \frac{c}{1 - 1/\varepsilon_i}
$$

where \(\varepsilon_i\) is group \(i\)'s price elasticity of demand. Check: students at \(P = 35\), \(Q = 30\) have \(\varepsilon = 2 \times 35/30 \approx 2.33\), and \(20/(1 - 1/2.33) = 35\) ✓; professionals at \(P = 70\), \(Q = 50\) have \(\varepsilon = 70/50 = 1.4\), and \(20/(1 - 1/1.4) = 70\) ✓. **The more elastic the group, the lower its price.** That is the arithmetic core of every student rate, senior rate, Tuesday special and developing-country edition: not charity, elasticity.

Discrimination needs three conditions: **market power** (you set prices rather than take them), **a way to segment or let customers self-select** (observe identity, or design a menu), and **a way to block arbitrage** (buyers of the cheap version cannot resell to the group that pays dear). The third is the one most often forgotten and most often fatal.

### ② The welfare question: does discrimination make the world better or worse?

In the student example above, discrimination made everyone better off: the seller earned more, students went from nothing to something, professionals' price did not move. Now change student demand to \(Q_s = 120 - 2P\) (maximum willingness to pay 60) and the conclusion flips.

Separate prices: professionals still \(P = 70\), \(Q = 50\), profit 2,500; students \(P = 60 - Q/2\), \(\text{MR} = 60 - Q = 20\), so \(Q = 40\), \(P = 40\), profit 800. Total profit 3,300 and **total output 90**.

Uniform price: for \(P \le 60\) both groups buy and total demand is \(Q = 240 - 3P\), i.e. \(P = 80 - Q/3\); \(\text{MR} = 80 - 2Q/3 = 20\) gives \(Q = 90\), \(P = 50\), profit 2,700 (above the 2,500 from professionals alone). **Total output is also 90.**

Same output, different allocation. Discrimination raises professionals' price from 50 to 70 (they buy 20 fewer) and lowers students' from 50 to 40 (they buy 20 more). Units move from people with higher willingness to pay to people with lower willingness to pay. Total welfare (profit plus consumer surplus): uniform \(2{,}700 + 2{,}450 + 100 = 5{,}250\); discrimination \(3{,}300 + 1{,}250 + 400 = 4{,}950\). **Discrimination lowers welfare by 300** — the seller gains 600, customers lose 900.

This is not a coincidence. Joan Robinson showed in 1933 that with linear demands and both markets served, third-degree discrimination leaves total output unchanged and therefore **must** reduce welfare. Schmalensee (1981) and Varian (1985) gave the general test:

$$
\begin{aligned}
&\text{Necessary condition for third-degree discrimination to raise welfare:}\\
&\qquad \text{total output must increase}
\end{aligned}
$$

The intuition: discrimination moves units from high-value to low-value buyers, which is itself wasteful; only if it also creates new trades (opening a market, as in the first student example) can their value outweigh the misallocation. So when judging any scheme, ask first: **does it get more people served?** Low-income-country drug prices, free student editions and cheap airline fares usually pass; “members see higher prices” does not.

One step further is the argument of Shapiro and Varian's Information Rules (1998). Information goods have an extreme cost structure: writing software, shooting a film or training a model costs tens of millions; copying it costs almost nothing. **Marginal-cost pricing (\(P = c \approx 0\)) recovers not a cent of the fixed cost, and uniform pricing, capturing only half the triangle, is frequently not enough either.** Versioning then stops being “extraction” and becomes the condition under which the product exists — just as the two-sided platforms of [[platform-competition|Stage 11.4]] survive only by subsidizing one side with the other. This is the strongest defense of price discrimination: **without it, many information goods would never be made.** [[behavioral-pricing|Stage 17.5]] pushes the logic into the behavioral layer of subscriptions and freemium.

### ③ Versioning and deliberately damaged goods: menus that sort customers

Third degree needs an ID card. Most of the time you cannot see one. Then you use the method of [[screening|Stage 4.3]]: **post a menu and let customers announce who they are by what they choose.**

Two types: 100 professionals and 200 students. The full edition is worth 300 to a professional and 150 to a student; the lite edition is worth 120 to a professional and 100 to a student. (Note the **single-crossing** property: professionals value the extra features more — \(300 - 120 = 180\) versus \(150 - 100 = 50\).) Marginal cost is zero.

- Sell only the full edition at 300: \(100 \times 300 =\) **30,000** (students excluded).
- Sell only the full edition at 150: \(300 \times 150 =\) **45,000**.
- **Post a menu**: lite at 100 (the students' participation constraint, IR, binds exactly — they buy and keep nothing); full at some price \(p\) chosen so professionals prefer it — the incentive-compatibility constraint, IC: \(300 - p \ge 120 - 100 = 20\), so \(p \le 280\). Set \(p = 280\). Revenue \(200 \times 100 + 100 \times 280 =\) **48,000**.

The menu wins by 3,000. Two things to notice. First, professionals keep 20 of surplus — the **information rent** of [[screening|Stage 4.3]]: since you cannot tell who is a professional, the only way to keep them on the top tier is to make it a better deal than dropping down, and that 20 is the payment for staying up voluntarily. Second, the lite edition **must be bad enough**. Were it worth 200 to a professional (instead of 120), IC would become \(p \le 300 - 100 = 200\), revenue \(20{,}000 + 20{,}000 = 40{,}000\), and a single edition at 150 would do better. **The gap between versions must be wide enough that the high type will not step down, and narrow enough that the low type still buys.**

That explains some episodes in business history that look absurd, which Deneckere and McAfee (1996) named **damaged goods**:

- IBM's LaserPrinter E (1990) was reported to be hardware-identical to the standard model except for an added chip that slowed it from 10 to 5 pages per minute — **the “worse” version cost more to make**.
- Intel's 486SX (1991) was reported, in its early batches, to be a 486DX with the floating-point unit disabled, sold at a lower price.
- Every “student,” “home” or “community” edition of software: the features are **removed** from the full product, at negative engineering cost.

Deneckere and McAfee's key result: as long as the low type cares little about the removed features and the high type cares a lot, a damaged good can leave **nobody worse off** — the low type gets something it could not buy before, the high type's price does not change, and the seller earns more.

Airlines are the grandmasters of versioning, except that their versions are not features but **restrictions**: Saturday-night stay, 21-day advance purchase, no refunds. Dana (1998) showed these fences are engineered screening devices: business travelers (employer pays, plans change, mid-week returns) can hardly satisfy them, vacationers satisfy them easily. You never ask “business or leisure?” — the fence asks for you.

Now add a behavioral layer. Simonson (1989) documented the **compromise effect**: with three options, the middle one is chosen far more often, because “I picked the middle” is an easy reason to give yourself. So real pricing pages are almost always three columns, the tier you actually want to sell in the middle labeled “most popular,” and the most expensive column there mainly to make the middle look reasonable — the **decoys** of [[behavioral-pricing|Stage 17.5]]. Rational-agent theory computes the skeleton of the menu; behavioral economics decides what it looks like.

### ④ Bundling: flattening lumpy valuations

Versioning handles “one product, several grades.” Bundling handles **several products whose valuations are lumpy across customers.**

Four customers, two pieces of software (a word processor and a spreadsheet), zero marginal cost, valuations as follows:

<table class="pm"><tr><th>Customer</th><th>Word processor</th><th>Spreadsheet</th><th>Bundle</th></tr><tr><th>A</th><td>90</td><td>10</td><td>100</td></tr><tr><th>B</th><td>60</td><td>40</td><td>100</td></tr><tr><th>C</th><td>40</td><td>60</td><td>100</td></tr><tr><th>D</th><td>10</td><td>90</td><td class="hl">100</td></tr></table>

**Sold separately**: the word processor's valuations are \(\{90, 60, 40, 10\}\). Price 90 earns 90; price 60 sells 2 for 120; price 40 sells 3 for 120; price 10 earns 40. Best: 120. The spreadsheet is symmetric: 120. Total **240**.

**Pure bundle**: every customer values the pair at exactly 100. Price it at 100 and all four buy: **400**.

The source of the gap is plain. Single-product valuations range from 10 to 90 and no one price cuts them well; after bundling, **the dispersion disappears** — people who love the word processor care less about the spreadsheet, and the sums come out alike. Stigler saw this in 1963 analyzing Hollywood block booking (theaters had to buy films in blocks). Adams and Yellen (1976) generalized it and showed that **mixed bundling** — selling both the components and the bundle — often beats pure bundling: extreme customers buy a component, middle customers the bundle. (Change A's spreadsheet value to 2 and D's word-processor value to 2 and mixed bundling starts to win; the demo will compute it for you.)

Bakos and Brynjolfsson (1999) took the idea to its limit: **the more goods in the bundle, the more tightly each customer's per-good average valuation concentrates around the mean** (the law of large numbers), so the bundle's demand curve flattens toward a horizontal line and one price captures almost the whole triangle. That is why office suites, channel packages, streaming subscriptions and cloud tiers are sold as bundles: for zero-marginal-cost goods, bundling costs almost nothing and flattens valuations dramatically.

The boundary of bundling is antitrust. When a firm with a monopoly in A **ties** B to it, it may be using A's power to foreclose B's competitors — the issue in United States v. Microsoft (1998, browser tied to operating system) and the EU's 2018 Android decision. “Bundling raises efficiency” and “bundling forecloses rivals” can both be true at once, which is why the legal line is never clean.

### ⑤ Time and the individual: skimming, the Coase conjecture and the AI limit of one-price-per-person

**Intertemporal discrimination.** A new phone launches high and is discounted six months later, so the most impatient buyers pay the most — carving the triangle by time, known as skimming. But Coase (1972) proposed a conjecture that has haunted the strategy ever since: **a durable-goods monopolist competes with its own future self.** Customers know you will cut the price tomorrow, so they do not buy today; you know they know, so you cut faster; in the limit, if you can revise prices continuously, buyers wait until you reach cost (Stokey 1981, Bulow 1982 and Gul–Sonnenschein–Wilson 1986 proved versions under different assumptions). Every escape is a **commitment** (the old friend from [[chicken-commitment|Stage 2.3]]): renting instead of selling (IBM's mainframes in the 1950s, Xerox's copiers), limited editions, planned obsolescence, or a reputation for never discounting ([[reputation|Stage 3.3]]).

**Behavior-based pricing.** The seller now knows not only who you are but what you bought last time. Fudenberg and Villas-Boas's 2006 survey draws a counterintuitive conclusion: under **competition**, pricing on purchase history can lower **every** firm's profit — each firm cuts prices to poach the rival's existing customers (Fudenberg–Tirole 2000), and, as in the prisoner's dilemma of [[prisoners-dilemma|Stage 2.1]], nobody dares abstain and everyone ends up poorer. It is the Bertrand logic of [[oligopoly-models|Stage 11.1]] echoing in the data era.

**Algorithmic and surge pricing.** Uber's surge carves the triangle by time and place ([[dynamic-pricing|Stage 17.2]] examines it in detail). It is third-degree discrimination, but it feels to customers like first-degree (“why is my price higher than his?”), and people react to first-degree far more violently than to third.

**The AI-era limit: approaching first degree.** With browsing histories, device models and purchase records, how close can a seller get to one price per person? Shiller (2014) estimated it with Netflix-style data: pricing on demographics alone raised profits by roughly 0.3%; adding web-browsing behavior raised them by roughly 1.4% — far more useful, yet still far from perfect discrimination. Two reasons: predicting willingness to pay is genuinely hard, and the closer you get to personal prices the harder the **fairness backlash**. In 2000, Amazon customers found the same DVD displayed at different prices to different people (a random price test, as reported); the company quickly apologized and refunded the difference. Kahneman, Knetsch and Thaler's 1986 surveys had already shown the pattern: people accept “our costs rose so the price rose,” and sharply reject “you want it more so you pay more.” The fairness constraint of [[fairness|Stage 9.1]] binds harder in pricing than almost anywhere else. The legal boundary is tightening too: the US Robinson–Patman Act (1936) bars discriminatory pricing between competing business buyers (it governs wholesale, largely not consumers); the EU's GDPR Article 22 restricts purely automated profiling decisions, and the 2019 consumer-rights amendments require sellers to **disclose** when a price was personalized through automated decision-making. [[ai-debias-hypernudge|Stage 19.5]] places “AI-inferred willingness to pay” inside the wider hypernudge debate.

### ⑥ The founder's pricing ladder: how to build one, and when not to

Back to the design-tool company. Four segments, four feature sets, willingness to pay per seat per month (invented numbers, real method):

<table class="pm"><tr><th>Segment (size)</th><th>Basic</th><th>Pro</th><th>Team</th><th>Enterprise</th></tr><tr><th>Students (1,000)</th><td>5</td><td>8</td><td>8</td><td>8</td></tr><tr><th>Freelancers (400)</th><td>10</td><td>25</td><td>28</td><td>30</td></tr><tr><th>Small teams (150)</th><td>15</td><td>40</td><td>90</td><td>100</td></tr><tr><th>Enterprises (30)</th><td>20</td><td>60</td><td>150</td><td>400</td></tr></table>

**Step one: the single-price baseline.** Sell the full feature set at one price. At 400: 12,000. At 100: \(180 \times 100 = 18{,}000\). At 30: \(580 \times 30 = 17{,}400\). At 8: 12,640. Best: **18,000**.

**Step two: build the ladder by solving the IC chain from the bottom up.** First decide who the lowest paying segment is — say we exclude students. Pro goes to freelancers at their full willingness to pay, **25** (IR binds). Team goes to small teams, who must prefer Team to stepping down to Pro: \(90 - p_T \ge 40 - 25 = 15\), so **\(p_T = 75\)** (leaving 15 of information rent). Enterprise goes to enterprises: \(400 - p_E \ge 150 - 75 = 75\), so **\(p_E = 325\)** (leaving 75 of rent). Then check the non-adjacent deviations: an enterprise buying Pro gets \(60 - 25 = 35 < 75\) ✓; a small team buying Enterprise gets \(100 - 325 < 0\) ✓; a freelancer buying Team gets \(28 - 75 < 0\) ✓. Monthly revenue \(400 \times 25 + 150 \times 75 + 30 \times 325 =\) **31,000**, 72% above the best single price.

**Step three: should you add a (deliberately damaged) free or basic tier?** Offer students a Basic tier at 5: \(1{,}000 \times 5 = 5{,}000\). But freelancers value Basic at 10, and now \(10 - 5 = 5 > 0 = 25 - 25\), so they **step down** — the ladder is cannibalized. Repairing it means cutting Pro to 20, and the whole chain shifts: \(p_T = 70\), \(p_E = 320\). Total \(5{,}000 + 8{,}000 + 10{,}500 + 9{,}600 =\) **33,100** — still above 31,000, because the newly opened student market (5,000) exceeds the rent that cascades upward (2,900). Better still is the Deneckere–McAfee move: **damage Basic until freelancers value it at only 5** (remove export, say), so IC no longer binds, the chain does not move, and revenue is 36,000. **Each tier's “badness” must be placed precisely where the tier above cares and this tier does not.**

Now map the arithmetic onto familiar pricing practices:

- **Usage-based vs. seat-based pricing**: both second-degree. When usage correlates with willingness to pay (API calls, storage), per-usage pricing is a continuous menu; when organization size does, per-seat is better. Pick the wrong dimension and the ladder leaks.
- **Geographic pricing**: third degree. Its enemy is arbitrage — VPNs, cross-border gift cards, resale. Regional price gaps on digital goods survive only through account binding and payment restrictions, and AI is making “bulk sign-ups plus automated resale” bots ever cheaper: **the walls between segments are thinning.**
- **Student and nonprofit discounts**: screening on elasticity, and at the same time public relations and customer acquisition — post-graduation lock-in is an implicit intertemporal price.
- **Coupons and promo codes**: **hassle cost** as the fence ([[screening|Stage 4.3]]). Whoever spends ten minutes hunting for a code has revealed high elasticity; whoever cannot be bothered pays full price.
- **“Contact sales”**: the enterprise column rarely shows a price because it is **first-degree discrimination by negotiation** — the salesperson infers willingness to pay from budget, headcount and urgency. It is the bargaining of [[bargaining|Stage 2.5]], with “no deal” as the seller's outside option and a competitor as the buyer's.
- **AI-inferred willingness to pay**: using an LLM to read customer conversations, company size and job postings to estimate each account's budget is feasible today. The ethical and legal line is drawn in [[ai-debias-hypernudge|Stage 19.5]]; the economic line is closer: once customers realize the price follows their “profile,” they **strategically disguise themselves** (downplay interest, get quotes from throwaway accounts), and the revelation principle of [[revelation-principle|Stage 5.2]] says what you then need is not sharper inference but a mechanism under which they are willing to tell the truth.

**When not to discriminate?** First, markets with strong **fairness norms**: consumer-facing, price-transparent, word-of-mouth products, where one exposé of “different prices for different faces” can wipe out years of pricing gains. Second, **brand positioning**: luxury goods almost never discount, because “never discounts” is part of the product (and a commitment that escapes the Coase conjecture). Third, **cheap arbitrage**: if the product can be resold, accounts shared or IPs switched, the walls will not stand, and a simple good price beats a leaky ladder.

**Honest limits.** Every number above assumed you knew each cell's willingness to pay. In practice elasticities are very hard to measure — A/B-testing prices damages perceived fairness, and in historical data price and demand co-move for reasons that are correlated rather than causal ([[experiments-ab|Stage 16.4]]). Segments leak; fences get climbed. Reactions to framing and fairness ([[framing-mental-accounting|Stage 8.3]]) are often larger than reactions to price itself: the same 10-unit gap is accepted as “students save 10” and resented as “non-students pay 10 more.” And in competitive markets the effect of discrimination can reverse entirely: Corts (1998) showed that when two firms disagree about which customer group is their “strong” market, allowing discrimination triggers **all-out competition** — each firm cuts price in the rival's strong market, all prices fall, and consumers gain. So the strongest defense of price discrimination (more people served, information goods made possible, competition intensified) and the strongest critique (surplus extraction, misallocation, eroded fairness) are both true; they hold in different market structures. **The strategy designer's job is to judge which kind of market you are standing in.**

## @analogy
Picture a street vendor selling watermelon by the slice. One melon gives ten slices, from the sweetest center to the palest rind. The customers form a row too: the hungriest would pay 10 for a slice, the next 9, down to the last, who would pay 1. Cutting a slice costs 2.

**With one posted price**, the vendor writes “6 a slice.” The first five buy and he earns \((6 - 2) \times 5 = 20\). The first four would have paid more and together saved \(4 + 3 + 2 + 1 = 10\). The next three, willing to pay 5, 4 and 3, would each have earned him money, but they walk away — the value of those slices evaporates.

**If the vendor knew everyone**, he would say 10 to the first, 9 to the second, and so on down to the one willing to pay 3, earning \(8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = 36\), with no profitable slice wasted. But he does not know them, and he cannot stop the first customer from buying at 3 through the last one.

So he does three realistic things. **Check identity**: anyone wearing a school badge pays 4 (third degree). **Post a menu**: “center slices 8, rind slices 3” — the hungry choose the center, the frugal the rind, and he never asks anyone anything (second degree); the rind just has to be genuinely paler, or the hungry will buy it too. **Bundle**: “a slice plus a cup of the unpopular mung-bean soup for 9,” pulling melon-lovers-who-hate-soup and soup-lovers-who-shrug-at-melon onto one price. Toward evening he cuts prices (intertemporal) — but regulars learn to come at dusk, so he announces “only ten slices today, until they're gone” (the Coase conjecture, and a commitment).

Everything the vendor does is an attempt to carve a little more of that triangle. And your only counter-move as a customer is to see through him before he sees through you — or to get a few more melon stands opened on the same street.

## @misconceptions
- **“Price discrimination is just gouging; it always hurts consumers.”** — Not necessarily. Third-degree discrimination that opens a new market (a student edition, low-income-country drug prices) raises total output and lets people buy who otherwise could not, so welfare can rise; and information goods that cannot be versioned may never be produced at all. The Schmalensee–Varian test is whether total output increases. When discrimination merely shuffles units between two groups that were both already served (linear demands, both markets covered), welfare does fall.
- **“First-degree discrimination is the worst case, because the seller takes everything.”** — On distribution it is the most extreme; on efficiency it is the best: every trade whose value exceeds cost happens and deadweight loss is zero. Efficiency and fairness come apart completely here. That is why the debate over one-price-per-person cannot be settled in the language of efficiency alone — it is fundamentally a distributional fight, the fairness question of [[fairness|Stage 9.1]].
- **“Free and student editions are charity or marketing, not pricing theory.”** — They are the standard tool of second-degree discrimination: features are deliberately removed until the low type still wants the product and the high type does not (damaged goods). A free tier's value lies not in its revenue but in expanding the market and making the paid tier's IC constraint easier to satisfy. They are also marketing; the two are not in tension.
- **“The bigger the gap between tiers the better — premium users will buy premium anyway.”** — Too small a gap and the high type steps down (IC violated); too large and the low type finds the low tier not worth buying (IR violated). The right gap comes from the incentive-compatibility chain: the low type's price is set by its participation constraint, the high type's by the “do not step down” constraint, and the high type must be left an information rent in between. In the demo, nudge the enterprise price and watch exactly where the ladder snaps.
- **“With enough data you can charge everyone their own price and multiply profits.”** — Shiller's 2014 Netflix-style estimate found that demographics raised profits by roughly 0.3% and browsing behavior by roughly 1.4% — nowhere near a multiple. Willingness to pay is hard to predict; the more personal the price, the more customers disguise themselves strategically (the revelation principle's warning), the fiercer the fairness backlash, and the tighter the legal limits (GDPR profiling rules, disclosure duties). Data carves a little more of the triangle; it does not carve to the bottom.

## @quiz
1. Market demand is \(P = 100 - Q\) and unit cost is 20. What are the uniform-price monopoly profit, the profit under perfect price discrimination, and the deadweight loss under uniform pricing?
   - [ ] 1,600; 3,200; 0
   - [ ] 1,600; 2,400; 800
   - [x] 1,600; 3,200; 800
   - [ ] 3,200; 3,200; 800
   > Uniform: \(\text{MR} = 100 - 2Q = 20\) gives \(Q = 40\), \(P = 60\), profit \(40 \times 40 =\) **1,600**; deadweight loss is the triangle between \(Q = 40\) and \(Q = 80\), \(\tfrac{1}{2} \times 40 \times 40 =\) **800**. Perfect discrimination sells out to \(Q = 80\) and earns the whole triangle \(\tfrac{1}{2} \times 80 \times 80 =\) **3,200**, with zero deadweight loss.

2. Students have demand elasticity 2 and professionals 1.4; unit cost is 20. By the inverse-elasticity rule, what are the separate prices?
   - [x] Students 40, professionals 70
   - [ ] Students 70, professionals 40
   - [ ] Students 30, professionals 60
   - [ ] Both 60
   > \(P = c/(1 - 1/\varepsilon)\). Students: \(20/(1 - 1/2) = 20/0.5 =\) **40**. Professionals: \(20/(1 - 1/1.4) = 20/0.2857 \approx\) **70**. **The more elastic the group, the lower its price** — the price-sensitive segment gets the discount.

3. Two types: professionals (100) value the full edition at 300 and the lite at 120; students (200) value them at 150 and 100. Marginal cost is zero. With the lite edition priced at 100, what is the highest full-edition price that keeps professionals from stepping down, and what is total revenue?
   - [ ] 300; 50,000
   - [ ] 200; 40,000
   - [ ] 250; 45,000
   - [x] 280; 48,000
   > Incentive compatibility: a professional's surplus from the full edition, \(300 - p\), must be at least the surplus from the lite, \(120 - 100 = 20\), so \(p \le\) **280**. Revenue \(200 \times 100 + 100 \times 280 =\) **48,000**, above the 45,000 from selling the full edition alone at 150. The 20 left with professionals is the **information rent**.

4. Four customers value two programs at (90, 10), (60, 40), (40, 60) and (10, 90); marginal cost is zero. Moving from separate sales to a pure bundle changes revenue from what to what?
   - [ ] \(240 \to 300\)
   - [x] \(240 \to 400\)
   - [ ] \(200 \to 400\)
   - [ ] \(300 \to 400\)
   > Separately, each program's best price is 60 or 40, earning 120 each — **240** in total. The bundle is worth exactly 100 to everyone, so a bundle price of 100 sells to all four: **400**. The reason is **negatively correlated** valuations: lumpy on each product, flat on the pair — the mechanism of Stigler, Adams–Yellen and Bakos–Brynjolfsson.

5. Coase's 1972 conjecture says a durable-goods monopolist may be forced to price at cost. Which of the following is NOT a commitment device for escaping it?
   - [ ] Renting rather than selling, so secondhand markets and future cuts cannot erode today's price
   - [ ] Announcing and honoring a limited edition
   - [x] Cutting the price quickly and often, to close sales before customers start waiting
   - [ ] Building a reputation for never discounting
   > The conjecture's mechanism is precisely “customers expect a cut and wait, so you cut faster.” **Frequent cuts fall into the conjecture; they do not escape it.** Renting, limited editions and a no-discount reputation are commitment devices that make “it will not be cheaper tomorrow” credible, so today's high price can stand — the same commitment logic as [[chicken-commitment|Stage 2.3]].

## @further
- [A. C. Pigou, The Economics of Welfare (1920) — the original source of the three degrees (full text at the Library of Economics and Liberty)](https://www.econlib.org/library/NPDBooks/Pigou/pgEW.html)
- [Hal Varian's homepage — Information Rules (Shapiro & Varian 1998), versioning and price-discrimination papers](https://people.ischool.berkeley.edu/~hal/)
- [Bakos & Brynjolfsson (1999), “Bundling Information Goods: Pricing, Profits, and Efficiency”, Management Science — the law of large numbers and bundling](https://pubsonline.informs.org/doi/10.1287/mnsc.45.12.1613)
- [Nobel Prize 1991: Ronald Coase — author of “Durability and Monopoly” (1972), the source of the Coase conjecture](https://www.nobelprize.org/prizes/economic-sciences/1991/coase/facts/)
- [Nobel Prize 2014: Jean Tirole — chapter 3 of his Theory of Industrial Organization is the standard textbook treatment of price discrimination](https://www.nobelprize.org/prizes/economic-sciences/2014/tirole/facts/)
