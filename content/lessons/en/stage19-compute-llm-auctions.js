export default {
  id: "compute-llm-auctions",
  stage: 19,
  order: 3,
  title: "Compute Auctions & LLM Ad Auctions: Pricing Generated Content",
  difficulty: "newera",
  prereqs: ["ad-auctions", "combinatorial-auctions", "optimal-auctions", "attention-auctions"],

  oneLiner:
    "The scarcest input of the AI economy is **compute**; its newest “ad slot” is **a sentence written by a model**. The first is allocated today mostly by relationships, prepayment and queues rather than by price; the second exists mostly in papers. But the design problem is the same one: **take a new allocation object — a GPU-hour, a token in a generated answer — and push it through Stage 6 auction theory and the Stage 16.3 checklist to see which theorems survive and which constraints are new**. This lesson uses three real mechanisms — the AWS spot market, Ethereum's EIP-1559, and the 2023 token auction of Duetting and co-authors — plus the per-token price war and the young theory of auctions with algorithmic bidders, to make one point: the object changed, the checklist did not.",

  intuition: `
In spring 2023 a half-joke went around Silicon Valley: “Raising money is easy. Getting H100s is hard.” A startup with tens of millions in the bank still needed a founder's personal relationship with a cloud executive, a year of prepayment and a place near the front of a queue to get a few hundred GPUs. **Price was not allocating compute; relationships were.** Take Al Roth's three words from Stage 7.4 — thickness, congestion, safety — and this market failed all three.

The same year, AI assistants started answering questions like “which laptop should I buy?” When one model answers hundreds of millions of people, merchants naturally ask: **can the answer mention us one more time?** That is the “LLM ad auction.” It differs from Stage 6.5's search advertising in one fundamental way: a search auction sells **positions**, whereas a generated answer has no positions, only one continuous paragraph. **The auctioned object changed from a slot to a probability distribution over text.** Can such a thing be auctioned at all? Does Myerson's payment formula still work? And will users stop trusting the answer?

A third thing: between 2023 and 2025 the per-million-token price of large-model APIs fell by roughly two orders of magnitude, and the same company now sells three or four model sizes at prices differing by a factor of ten or more. It looks like pure technological progress. Structurally it is Stage 11.3's **versioning** plus Stage 11.1's **Bertrand competition**, plus a new character: open-weight models as a **competitive fringe** (Stage 11.2) — set your price too high and users rent machines and run a nearly-as-good model themselves.

The three stories are one exercise: **the AI economy has created new allocation objects, and the old mechanism-design toolbox has to be re-tried piece by piece.** Compute can be sold in Stage 6.4's multi-unit auctions, demand reduction attached; or with Stage 18.1's EIP-1559 — a base price that tracks utilization plus a tip for priority — designed for block space but solving exactly the “which job runs first?” problem of an inference cluster. Ads in generated content can use Stage 6.3's Myerson envelope logic — as long as “influence” is monotone in the bid, the payment formula transfers verbatim — with one constraint from Stage 15.4 bolted on: user trust is a repeated game.

And one more thing makes Stage 19 unlike every earlier stage: **the bidders are no longer people.** Most participants in ad auctions are already autobidding systems (Stage 15.4), and compute markets will soon be schedulers bidding against schedulers. When bidders are learning algorithms, Stage 6.1's “second-price makes truth-telling dominant” is half true at best — an algorithm does not “know” what a dominant strategy is; it tries things. What do trial-and-error bidders learn in a first-price auction? Banchio and Skrzypacz's 2022 simulations gave platforms an uncomfortable answer: collusion.

This lesson gives no investment advice and does not pretend LLM advertising has shipped — as of 2024–25 it is mostly design research. The job is to sort theorems from proposals and conjectures.

**In this lesson we break it into five pieces:**

- **① Compute is scarce: how it is allocated today, and what the mechanism menu looks like**
- **② When the “slot” is a sentence: token auctions and Myerson's payment formula**
- **③ Pricing generated content: per-token tariffs, versioning and the price war**
- **④ When the bidders are algorithms: what learning bidders turn auctions into**
- **⑤ Homework for founders, and the honest limits: the object changed, the checklist did not**
`,

  mechanics: `
### ① Compute is scarce: how it is allocated today, and what the mechanism menu looks like

Start with how compute is **actually** allocated, then with how it **could** be.

**Cloud spot markets.** AWS launched EC2 Spot in December 2009: you name a maximum price, bids above the published “spot price” get machines, and your instance is reclaimed when the spot price rises past your bid. That sounds like Stage 6.4's **uniform-price multi-unit auction**. But in 2013 Agmon Ben-Yehuda, Ben-Yehuda, Schuster and Tsafrir, in “Deconstructing Amazon EC2 Spot Instance Pricing,” reverse-engineered the price series and found that for long stretches the spot price **was not a supply-and-demand clearing price at all but the output of a randomized reserve price** — closer to Stage 6.3's seller-side reserve strategy than to a transparent auction. In late 2017 AWS switched to “smoothed” pricing: prices drift slowly with long-run supply and demand, and nobody bids. The evolution is itself a lesson: **when buyers do not want to learn to bid and the seller does not want to reveal capacity, auctions collapse back into posted prices.**

**Tiers as screening.** On-demand, reserved and spot are three versions of the same machine with declining prices and guarantees — Stage 4.3's **screening menu** and Stage 11.3's **versioning**: a training job that tolerates preemption buys spot; an inference service that cannot be interrupted buys reserved. The menu makes users reveal their patience unasked.

**The GPU shortage of 2023–24.** When H100s were short, public reporting says three things allocated them: **relationships**, **prepayment** and **queues** — all Stage 7.4's **non-price rationing**, all signals of a thin, unsafe market. Hence the wave of startups since 2023 standardizing compute into tradable contracts — doing what Roth would prescribe, making the market thick and safe (opportunities and risks in Stage ∞.2).

**Allocation inside the labs.** By most accounts frontier labs allocate internal compute by **budgets plus committee review** — Stage 13.3's “planner versus market” replayed inside one company. Hayek's side: only the experimenters know which experiment is most worth running, and only an internal price aggregates that dispersed knowledge. The other side: internal markets make teams hoard quota, and “the most valuable experiment” cannot be reported as a number anyway. Both are half right: **use a mechanism where preferences can be written as numbers, and an organization where they cannot** (Stage 10.4).

The **mechanism menu**: given C units of compute and a pile of jobs, how do you allocate?

- **Uniform-price multi-unit auction** (Stage 6.4). Each job bids a per-unit price, allocate in descending order until capacity runs out, everyone pays the highest rejected bid. Simple and transparent, but prone to **demand reduction**. Example: 4 GPUs; a big buyer wants 3 at a value of 10 each; two small buyers want 1 each at values 8 and 7. Asking honestly for 3, the winners are 10, 10, 10, 8, the highest rejected bid is 7, and the big buyer pays 3 × 7 = 21. Asking for only 2, the winners are 10, 10, 8, 7, nobody is rejected, and it pays 0. **One unit less saves 21 and forgoes 10** — of course it shades. A GPU moves from a value of 10 to a value of 7; welfare loss 3. Stage 6.6's Treasury auctions share the disease.
- **Combinatorial auction** (Stage 6.4). Training needs hundreds of cards **in the same building on the same network**; they are complements and half a cluster is worthless. That is Stage 6.4's **exposure problem**, remedied by letting bidders bid on a packaged cluster as a whole. But combinatorial formats earn their complexity only for **genuinely complementary** jobs; thousands of independent inference requests do not need them.
- **Posted price plus priority tiers.** Least effort, but prices adjust slowly and shortages bring back the queue.
- **A utilization-tracking base price plus priority tips.** This is Stage 18.1's **EIP-1559**, live on Ethereum since the London upgrade of August 2021. Every block has a **base fee** all transactions pay; if the previous block used more than the target (Ethereum targets 50% of capacity) the base fee rises by up to 12.5%, otherwise it falls; users may add a **tip** for priority; the base fee is burned, not paid to miners, so miners cannot inflate it with fake transactions. Tim Roughgarden's 2021 analysis spells out what users gain: **most of the time you need not guess what others bid — if your value is at least the base fee, you show up** — no first-price shading.

Porting this to an inference cluster needs no real changes. Capacity 100 GPU-hours per period, target utilization 80%, base price 1.00, maximum adjustment 12.5%. Period 1 fills the machines: the adjustment is 12.5% × (100 − 80)/80 = 3.125%, so the base price becomes 1.031. Ten full periods in a row and it is 1.031 to the tenth power, about 1.36. Jobs worth less than 1.36 drop out on their own, utilization drifts back toward 80%, and the price stops climbing. **Nobody bid, there was no bidding war, and the queue cleared itself.** Tips matter only in the few periods when demand spikes faster than the base price can follow — in effect a small first-price priority auction. The demo's first tab runs it beside a pure first-price priority auction for 100 periods.

### ② When the “slot” is a sentence: token auctions and Myerson's payment formula

Stage 6.5's search auction has a clean allocation object: **positions**, each with a click-through rate; GSP or VCG decides who ranks where. In a generated answer the positions vanish. A user asks for “a light laptop”; the model writes a paragraph; an advertiser wants it to say “light” and its model name more often. **The allocation object has become the paragraph itself — more precisely, the model's output distribution.**

In 2023 Duetting, Mirrokni, Paes Leme, Xu and Zuo of Google gave the first formal framework, “Mechanism Design for Large Language Models” (WWW 2024): the **token auction**. Each advertiser supplies its own LLM — a preferred distribution over text — and a bid; the mechanism aggregates the distributions **token by token** into one output distribution, with higher bids getting more weight. They show that as long as aggregation is **monotone** in bids (paying more never reduces your influence), a payment rule makes truthful bidding optimal — Stage 6.3's Myerson envelope formula. In 2024 Soumalias, Curry and Seuken's “Truthful Aggregation of LLMs” took another route: fold advertisers' preferences into the model with RLHF-style fine-tuning and attach a truthful payment rule; the same year Hajiaghayi, Lahaie, Rezaei and Shin proposed ad auctions built on retrieval-augmented generation, auctioning **which ads get retrieved into the model's context**; and Feizi and co-authors' 2023 survey mapped the opportunities and hazards. **These are proposals, not deployed systems.**

In the course's language: the allocation x is a distribution over text; advertiser i's “allocation” is its **influence share** x_i(b); welfare is user relevance × advertiser value — Stage 6.5's bid × CTR generalized. Then bring out the Stage 16.3 checklist: incentive compatibility, participation, efficiency, budget. **Only one constraint is new: users' trust in the answer.**

A toy version. The answer mixes three phrases: “light,” “battery,” “price.” User relevance r = (1, 1, 0.5). Advertiser A only wants “light,” preference vector p_A = (1, 0, 0); advertiser B only wants “battery,” p_B = (0, 1, 0). The aggregation rule gives each phrase weight

$$ w_j ∝ r_j · (1 + Σ_i b_i · p_ij)
$$ A's influence share x_A = w_light · b_A / (1 + b_A)

The “1 +” is the model's organic distribution — with no ads, the output is relevance itself. Let B bid 1 and A bid 2. Weights = (3, 2, 0.5), normalized to (0.545, 0.364, 0.091). A's influence share = 0.545 × 2/3 = 0.364. Simplify and you find x_A(t) = t / (3.5 + t) — strictly increasing in A's bid t. **Monotonicity holds, so Myerson's machinery can start.**

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The token auction: bids scale influence, Myerson sets the payment</text><rect x="16" y="42" width="160" height="56" rx="8" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="96" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Advertiser A · bid 2</text><text x="96" y="80" text-anchor="middle" font-size="10.5" fill="var(--muted)">prefers p = (light 1, 0, 0)</text><rect x="16" y="118" width="160" height="56" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="96" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Advertiser B · bid 1</text><text x="96" y="156" text-anchor="middle" font-size="10.5" fill="var(--muted)">prefers p = (0, battery 1, 0)</text><rect x="16" y="194" width="160" height="56" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="96" y="214" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">User relevance (organic)</text><text x="96" y="232" text-anchor="middle" font-size="10.5" fill="var(--muted)">r = (1, 1, 0.5)</text><path d="M176 70 L228 118" stroke="var(--orange)" stroke-width="1.8"/><path d="M176 146 L228 146" stroke="var(--orange)" stroke-width="1.8"/><path d="M176 222 L228 174" stroke="var(--orange)" stroke-width="1.8"/><rect x="236" y="96" width="180" height="100" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="326" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Token-by-token aggregation</text><text x="326" y="138" text-anchor="middle" font-size="10.5" fill="var(--ink)">w_j ∝ r_j · (1 + Σ b_i p_ij)</text><text x="326" y="158" text-anchor="middle" font-size="10.5" fill="var(--muted)">weights = (3, 2, 0.5)</text><text x="326" y="178" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">A's influence x_A = 2/5.5 = 0.36</text><path d="M416 146 L436 146" stroke="var(--orange)" stroke-width="1.8"/><rect x="436" y="56" width="196" height="90" rx="8" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="534" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Phrase mix of the answer</text><text x="534" y="100" text-anchor="middle" font-size="10.5" fill="var(--ink)">light 0.55 · battery 0.36 · price 0.09</text><text x="534" y="120" text-anchor="middle" font-size="10" fill="var(--muted)">= (3, 2, 0.5) normalized</text><text x="534" y="136" text-anchor="middle" font-size="10" fill="var(--muted)">— this is the allocation</text><rect x="436" y="160" width="196" height="76" rx="8" fill="var(--green-soft)" stroke="var(--green)"/><text x="534" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Myerson payment (A)</text><text x="534" y="198" text-anchor="middle" font-size="10.5" fill="var(--ink)">b·x(b) − ∫₀ᵇ x(t) dt</text><text x="534" y="216" text-anchor="middle" font-size="10.5" fill="var(--ink)">= 2 × 0.364 − 0.418 = 0.31</text><text x="534" y="232" text-anchor="middle" font-size="10" fill="var(--muted)">value 2: 0.42 truthful vs 0.27 bidding 4</text><text x="320" y="282" text-anchor="middle" font-size="10.5" fill="var(--muted)">Influence x_A(t) = t/(3.5 + t) is monotone in the bid, so truthful bidding is optimal</text></svg><figcaption>A toy token auction: bids scale each advertiser's weight in the aggregation, the resulting phrase mix is the “allocation,” and because influence is monotone in the bid, Myerson's envelope formula hands you the truthful payment.</figcaption></figure>

Myerson's payment (Stage 6.3) is: payment = b · x(b) − ∫₀ᵇ x(t) dt. For A: ∫₀² t/(3.5 + t) dt = 2 − 3.5 · ln(5.5/3.5) ≈ 0.418, so payment = 2 × 0.364 − 0.418 ≈ 0.309. If A's true value per unit of influence is 2, utility = 2 × 0.364 − 0.309 ≈ 0.418. Now let A lie and bid 4: its share rises to 4/7.5 = 0.533, payment = 4 × 0.533 − (4 − 3.5 · ln(7.5/3.5)) ≈ 2.133 − 1.333 = 0.800, utility = 2 × 0.533 − 0.800 ≈ 0.267 — **0.15 less than telling the truth**. Shade down to 1 instead: share 0.222, payment about 0.102, utility about 0.342 — also less. **Utility peaks at the true value.** Not a coincidence: it is the Stage 6.3 theorem with the allocation object swapped from spectrum to sentences. The demo's second tab lets you drag the bid and watch the utility curve.

Now add **user trust**. Stage 15.4 showed that ad load is a repeated game — one more ad earns more today and costs users tomorrow. In generated answers the constraint bites harder: **a sponsored recommendation blended into an answer, once noticed, makes users doubt the whole answer, not just that sentence.** So any LLM ad mechanism needs two extra variables: a **cap** on total ad influence and **disclosure** (Stage 4.4 — undisclosed sponsorship is non-credible cheap talk). In the toy model, let retention fall 5% for every 10 percentage points of ad influence above 40%; the platform then has an endogenous optimal ad load, far below the one that maximizes this period's revenue. This constraint is absent from the original token-auction paper — the part of this lesson explicitly flagged as **needing development**.

### ③ Pricing generated content: per-token tariffs, versioning and the price war

The other side of generated content is **selling generation itself**: APIs priced per token. In Stage 11.3's frame:

**Per-token pricing is a linear tariff**: one price per million input tokens, another per million output tokens (output costs several times more, since generating burns more compute than reading). A linear tariff is the least “mechanism-designed” pricing there is: no fixed fee, no quantity discount. Its virtue is zero friction; its cost is forgoing the two-part-tariff and quantity-screening rents of Stage 11.3.

**Model size is versioning.** Selling small, medium and large models side by side is textbook **versioning**: quality differences let users with different willingness to pay sort themselves. **Rate limits** are a second screening layer (Stage 4.3): want more throughput, upgrade your tier. **Caching discounts** (repeated prompt prefixes billed at a fraction of the price) are a cousin of Stage 17.2's peak-load pricing. **Enterprise contracts** are Stage 2.5 bargaining — volume commitments for discounts — the closest thing to first-degree price discrimination.

Let's price a three-tier ladder and see what incentive compatibility does. Three models: small (cost 0.2 dollars per million tokens, quality 1), medium (cost 1, quality 2), large (cost 5, quality 3.5). Three customer types with willingness to pay per unit of quality: hobbyists 1, startups 3, enterprises 8. If you could see each type — first-degree discrimination — you would charge θ × q: 1, 6 and 28. You cannot, and Stage 4.3 says the menu must make each type **choose its own tier**. The incentive constraints:

$$ p₁ = θ₁ q₁ = 1
$$ p₂ = p₁ + θ₂ (q₂ − q₁) = 1 + 3 × 1 = 4 (not 6)
$$ p₃ = p₂ + θ₃ (q₃ − q₂) = 4 + 8 × 1.5 = 16 (not 28)

Check: an enterprise's surplus is 8 × 3.5 − 16 = 12 from the large tier and 8 × 2 − 4 = 12 from the medium — exactly indifferent, which is what a binding constraint looks like. A startup gets 6 − 4 = 2 from medium and 3 − 1 = 2 from small, indifferent. A hobbyist gets 0 from small. Margins per tier: 0.8, 3, 11. **Startups keep 2 and enterprises keep 12 in information rent** — the price of not asking “who are you?” Stage 6.3's Myerson suggests the next move: degrade the small tier (lower q₁) and the rents above it shrink — which is why free tiers are so often “just annoying enough.”

Now add the **open-weight competitive fringe** (Stage 11.2). Suppose an open model of quality 2 can be self-hosted at a cost of 1.5 — an **outside option** for every type. A startup running it gets 3 × 2 − 1.5 = 4.5, far more than the 2 the menu left it, so p₂ must fall until 6 − p₂ ≥ 4.5, i.e. p₂ ≤ 1.5. Then the incentive chain **carries the pressure to the top**: p₃ ≤ p₂ + 8 × 1.5 = 13.5 (the enterprise's own outside option, 8 × 2 − 1.5 = 14.5, also demands p₃ ≤ 13.5). Hobbyists: p₁ ≤ 1 − (2 − 1.5) = 0.5. Margins go from (0.8, 3, 11) to (0.3, 0.5, 8.5). **Look at the top tier: the open model is nowhere near it in quality, yet it knocked 2.5 off its margin** — because the enterprise's alternative is not “switch to open source” but “drop to medium,” and medium has already been flattened by open source. That is the structure of the 2023–25 API price war: by public accounts, the price of a given capability tier fell roughly two orders of magnitude in two years — partly Stage 11.1's differentiated Bertrand competition, partly the fringe propagating up the incentive chain. The demo's third tab lets you drag the fringe's quality and watch the ladder's margins move.

**Platform structure.** A foundation-model company is a Stage 11.4 multi-sided platform: developers pay, consumers are mostly free (subsidized by enterprise revenue and, prospectively, by the ads of part ②), data providers so far mostly unpaid. The “wrapper” question is Stage 11.5's value-net question: is the value an app adds on top of the model — distribution, data, workflow embedding — large enough that the model company would rather not build it itself?

### ④ When the bidders are algorithms: what learning bidders turn auctions into

Stage 6.1 says second-price auctions make truth-telling dominant. The hidden premise is that **bidders know their values and can reason.** Most participants in today's ad auctions are **autobidding systems** (Stage 15.4): the advertiser supplies a budget and a target and an algorithm bids in billions of auctions; compute markets will soon be scheduler against scheduler. Hence a young sub-field, **the theory of auctions with learning bidders**, and three questions: convergence, efficiency, and what the platform should do.

**Where do they converge?** Nekipelov, Syrgkanis and Tardos's 2015 “Econometrics for Learning Agents” inverted the question: if bidders are no-regret learners rather than equilibrium players, what can bid data reveal? Intervals of values — and on search-ad data the estimates were more sensible than equilibrium-based ones. Feng, Podimata and Syrgkanis (2018) showed that even bidders who do not know their own value have no-regret algorithms available. Kolumbus and Nisan (2022) added the uncomfortable part: in first-price auctions, regret-minimizing dynamics **need not** converge to the Nash bids, and revenue can fall short of the equilibrium prediction.

**How efficient?** Aggarwal, Badanidiyuru and Mehta (2019) showed that when bidders are “value-maximizing” autobidders — maximizing conversions subject to a budget or ROI constraint rather than maximizing surplus — even a truthful mechanism like VCG guarantees only **about half** of the optimal welfare: the **price of anarchy** of the autobidding world. Deng, Mao, Mirrokni, Zhang and Zuo's 2022 “Efficiency of the First-Price Auction in the Autobidding World” carried the analysis to first-price auctions and showed that machine-learned reserves and boosts can tighten the bound. **Once bidders are algorithms rather than people, “which format is better?” has to be recomputed.**

**The most unsettling finding: algorithms learn to collude.** Banchio and Skrzypacz's 2022 “Artificial Intelligence and Auction Design” put two Q-learning bidders, each watching only its own payoff, into the same auction over and over. In a **second-price** auction they converged near truthful bidding. In a **first-price** auction they learned to bid far below their values, together — no communication, no agreement, the same tacit collusion Calvano and co-authors found in pricing games (Stage 17.2), except that this time the victim is the auction platform's revenue. The intuition is direct: in a first-price auction the gain from shading is immediate and visible, while the rival's “punishment” arrives slowly through learning — precisely the Stage 3.1 repeated-game structure that sustains collusion. The demo's fourth tab lets you switch formats and learning rules and run a “deviation audit”: freeze everyone else's strategy and ask each algorithm how much it would gain by changing its bid unilaterally. A large gain means the outcome is not an equilibrium but a tacit arrangement propped up by the learning dynamics.

**What can the platform do?** Four things. (1) **Format choice**: second-price and VCG-like formats are easier for learners to “learn well”; first-price formats are more prone to learned collusion — Stage 6.1's revenue equivalence no longer holds with algorithmic bidders. (2) **Batching and uniform prices** (Stage 18.3's batch-auction idea): merge many auctions and clear at one price, removing the per-auction temptation to shade. (3) **Reserve prices** (Stage 6.3) — but beware the reflexivity: if the platform learns reserves from past bids, bidders learn that “shading today lowers tomorrow's reserve” (Amin, Rostamizadeh and Syed 2013). (4) **Obvious strategy-proofness** (Li 2017, Stage 13.2): this matters little for algorithms but a great deal for **the humans configuring them** — an advertiser who cannot see what the system does on their behalf sets the wrong target, and mis-targeted algorithms are far more common than cheating ones.

### ⑤ Homework for founders, and the honest limits: the object changed, the checklist did not

**If you sell compute or inference.** Design the queue as a mechanism, not an engineering detail: a base price that tracks utilization (target 70–85% to leave headroom for bursts; maximum adjustment 10–15% per period) plus priority tips is more transparent than “first come, first served, plus support tickets,” and cheaper for customers than a first-price priority auction — the demo typically shows the latter overpaying by 10–30%. Version by latency and model size, price the ladder along part ③'s incentive chain, and before every price change ask: **what is the open-weight fringe's outside option right now?** If you sell reserved capacity at a uniform price, watch for large customers' demand reduction — asking for slightly less crashes the clearing price.

**If you buy compute.** The spot/reserved mix is a hedging problem, not a procurement problem. When signing long contracts during a shortage, remember Stage 6.2's **winner's curse**: you may have won those cards precisely because you were the most optimistic about future prices — several companies signed three-year deals in 2023 and watched prices fall by 2025 (structure only; not investment advice).

**If you put ads in answers.** User trust is the **binding constraint**, not a moral ornament. Model it with Stage 15.4's logic — ad share × revenue per share minus the discounted value of lost retention — find the endogenous optimal load, then **disclose** (Stage 4.4). Undisclosed sponsored sentences start a lemons market (Stage 4.2): once users cannot tell organic from sponsored, every recommendation devalues together.

**If you bid in AI-era auctions.** Your autobidder is a player (Stage 19.1). Red-team it: give it a wrong target and see how fast it burns the budget; put it in a first-price environment and see whether it “learns” to shade alongside rivals — which may count as collusion (Stage 17.2).

**The investor's and observer's lens** (a framework, not advice): pricing power in compute depends on how close the fringe is — open models and second-hand GPUs set the margins of the whole ladder; revenue from ads in LLMs depends on whether the trust repeated game holds, not on the elegance of the auction formula.

**Honest limits.** (1) LLM ad auctions are, as of 2024–25, essentially proposals with few disclosed deployments — read them as design research. (2) Compute markets today are dominated by bilateral contracts, not auctions — this lesson's menu is “what could be,” not “what is.” (3) The theory of auctions with learning bidders is unsettled (Stage ∞.1) — convergence results depend on the details of the learning algorithm. The three lenses' joint verdict: **the allocation object changed — slots became sentences, spectrum became GPU-hours — but the five questions of incentive compatibility, participation, efficiency, budget and robustness did not change at all.** What changed is that we must always ask one more: is the bidder a person or an algorithm?
`,

  demo: "llm-auction-lab",

  analogy: `
Picture a one-kitchen restaurant that suddenly becomes popular. In week one the owner seats people by who he knows, who paid a deposit and who lined up earliest — the GPU market of 2023. In week two he puts up a sign: “Tonight, 100 per seat.” If the last hour was full he raises it 5%; if half the tables sat empty he lowers it 5%; anyone in a hurry can slip the host 20 to skip the line. The sign price does not go into his pocket (he donates it), so he has no reason to fake a full house. Nobody bids, and the line dissolves. That is EIP-1559, and it is what your inference queue should look like.

In week three he hires a charming waiter who orders for guests. Suppliers ask: “Could he recommend my wine more often?” The owner sets a rule: each supplier names a price; the higher your price, the larger your wine's “share” of the recommendations. But you do not pay your price — you pay the area under your own share curve up to your bid. Bid above what you truly value and the extra share is not worth the extra payment. Suppliers quickly find that naming their true value pays best. That is the token auction with Myerson payments.

The owner adds one clause: suppliers' total share may not exceed forty percent, and the waiter must say “this one is sponsored.” Once more than half the recommendations are paid for, guests stop coming back, however much wine sells this week. That is the trust repeated game.

In week four the guests' phone agents order instead. They do not understand “true value pays best”; they only try things. Under “pay what you offered” for the best tables, several phones learn together to offer less; under “pay the second-highest offer,” they behave. The restaurant did not change — only whether a person or an algorithm sat at the table. And the owner's question never changed: **under these rules, who is best off telling the truth, and when?**
`,

  misconceptions: [
    "**“Compute should simply be auctioned — highest bidder wins is most efficient.”** — Single-item efficiency results do not transfer to multi-unit settings. Uniform-price multi-unit auctions suffer demand reduction (a large buyer asks for slightly less and crashes the clearing price, Stages 6.4 and 6.6), and training clusters bring the exposure problem of complements. For most inference queues, a utilization-tracking base price plus priority tips (EIP-1559 style) is simpler and more transparent than repeated auctions; combinatorial formats earn their complexity only for genuinely complementary jobs.",
    "**“LLM ads are just search ads moved into a chat box — GSP works fine.”** — GSP auctions discrete positions; a generated answer's allocation object is a distribution over text with no “first position.” Duetting and co-authors' 2023 token auction uses Myerson's payment formula only because influence share is monotone in the bid — nothing to do with GSP's position structure. And it carries a binding constraint search ads never had: the user's trust in the entire answer.",
    "**“Second-price makes truth-telling dominant, so switching to algorithmic bidders changes nothing.”** — Dominance presumes bidders who know their values and can reason. Learning bidders only experiment: in second-price auctions they usually learn something near truthful (Banchio–Skrzypacz 2022), but value-maximizing autobidders can leave welfare at only about half the optimum even under VCG (Aggarwal et al. 2019). The ranking of formats must be recomputed under the premise “the bidder is an algorithm.”",
    "**“The collapse in API prices is pure technological progress; strategy has nothing to do with it.”** — Falling costs are part of it, but structurally it is differentiated Bertrand competition (Stage 11.1) plus an open-weight competitive fringe (Stage 11.2). The ladder example shows an open model that only matches the medium tier compressing the top tier's margin through the incentive chain — because the enterprise's alternative is not open source but stepping down a tier.",
    "**“EIP-1559 is a crypto thing; it has nothing to do with my product.”** — It solves a general problem: in a fixed-capacity queue with fluctuating demand, how to steer price toward a target utilization without bidding wars. Any inference service, API rate limiter or shared-cluster scheduler faces the same problem, and its core design — base price tracking utilization, capped adjustment, base price not paid to the operator — transfers clause by clause.",
  ],

  quiz: [
    {
      q: "Four GPUs are sold in a uniform-price auction (all winners pay the highest rejected bid). A big buyer wants 3 at a value of 10 each; two small buyers want 1 each at values 8 and 7. What does the big buyer pay if it asks honestly for 3? And if it asks for 2?",
      options: [
        "24 for 3; 16 for 2",
        "21 for 3; 0 for 2",
        "30 for 3; 20 for 2",
        "21 in both cases",
      ],
      answer: 1,
      explain: "Asking for 3: winners are 10, 10, 10, 8; the highest rejected bid is 7; the big buyer pays 3 × 7 = **21**. Asking for 2: winners are 10, 10, 8, 7; nobody is rejected; price 0; it pays **0**. Forgoing one unit worth 10 saves 21 — that is **demand reduction**, and a GPU ends up with someone who values it at 7, a welfare loss of 3.",
    },
    {
      q: "In this lesson's toy token auction, advertiser A's influence share is x_A(t) = t/(3.5 + t). Which property lets Myerson's payment rule make truthful bidding optimal?",
      options: [
        "Influence share is monotone increasing in the bid",
        "The relevance weights sum to 2.5",
        "Advertiser B's bid is fixed at 1",
        "The output distribution is uniform",
      ],
      answer: 0,
      explain: "Myerson's lemma (Stage 6.3) requires the **allocation to be monotone in the report**. x_A(t) is strictly increasing, so payment = b·x(b) − ∫₀ᵇ x(t)dt makes utility peak at the true value (about 0.42 when bidding truthfully at value 2, versus about 0.27 when bidding 4). The other options are numbers from the example, not conditions of the theorem.",
    },
    {
      q: "An inference cluster runs an EIP-1559-style queue: capacity 100, target utilization 80%, maximum adjustment 12.5%, base price 1.00. Utilization is 100% for two consecutive periods. Roughly what is the base price at the start of period 3?",
      options: [
        "1.25",
        "1.125",
        "1.063",
        "1.031",
      ],
      answer: 2,
      explain: "Each period's adjustment = 12.5% × (100 − 80)/80 = 3.125%. After two periods the base price is 1.03125² ≈ **1.063**. The adjustment scales with the proportional deviation from target — a full block does not automatically mean the full 12.5% — and it takes ten full periods to reach roughly 1.36.",
    },
    {
      q: "A three-tier API ladder: small/medium/large models of quality 1/2/3.5; startups value each unit of quality at 3 and enterprises at 8. Ignoring the open-weight fringe, with p₁ = 1, what are the incentive-compatible p₂ and p₃?",
      options: [
        "p₂ = 6, p₃ = 28",
        "p₂ = 4, p₃ = 16",
        "p₂ = 4, p₃ = 28",
        "p₂ = 3, p₃ = 12",
      ],
      answer: 1,
      explain: "The incentive chain: p₂ = p₁ + θ₂(q₂ − q₁) = 1 + 3 × 1 = **4**; p₃ = p₂ + θ₃(q₃ − q₂) = 4 + 8 × 1.5 = **16**. The prices 6 and 28 are the first-degree-discrimination prices you could charge if you could see each type; since you cannot, you leave information rents of 2 and 12.",
    },
    {
      q: "Banchio and Skrzypacz (2022) ran Q-learning bidders through repeated auctions. What was the main finding?",
      options: [
        "The algorithms learned truthful bidding in both formats",
        "In first-price auctions they learned competitive bids; in second-price they colluded",
        "The algorithms never converged in any format",
        "In second-price auctions they learned near-truthful bids; in first-price auctions they learned to shade together",
      ],
      answer: 3,
      explain: "In **second-price** auctions the Q-learners converged near truthful bidding; in **first-price** auctions they learned to bid far below their values together — tacit collusion without communication, structurally the same as Calvano and co-authors' pricing result in Stage 17.2. Revenue equivalence (Stage 6.1) fails with algorithmic bidders, so a platform's format choice must be recomputed.",
    },
  ],

  further: [
    { label: "Duetting, Mirrokni, Paes Leme, Xu & Zuo (2023/2024), “Mechanism Design for Large Language Models” (the original token-auction paper, WWW 2024)", url: "https://arxiv.org/abs/2310.10826" },
    { label: "Soumalias, Curry & Seuken (2024), “Truthful Aggregation of LLMs with an Application to Online Advertising”", url: "https://arxiv.org/abs/2405.05905" },
    { label: "Roughgarden (2021), “Transaction Fee Mechanism Design” (the economic analysis of EIP-1559)", url: "https://arxiv.org/abs/2106.01340" },
    { label: "Banchio & Skrzypacz (2022), “Artificial Intelligence and Auction Design” (Q-learning bidders in first- vs second-price auctions)", url: "https://arxiv.org/abs/2202.05947" },
    { label: "Agmon Ben-Yehuda, Ben-Yehuda, Schuster & Tsafrir (2013), “Deconstructing Amazon EC2 Spot Instance Pricing”, ACM TEAC", url: "https://dl.acm.org/doi/10.1145/2509413.2509416" },
  ],
};
