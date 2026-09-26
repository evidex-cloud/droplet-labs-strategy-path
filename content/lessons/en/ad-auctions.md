---
id: ad-auctions
prereqs: four-auctions, vcg
demo: gsp-vs-vcg
---

# Ad Auctions: GSP, VCG & the Trillion-Dollar Keyword Market

## @hook
In the tenth of a second after you type “flights to Tokyo,” a few dozen advertisers have already finished an auction for your single click. The rule is called the **generalized second-price auction (GSP)**: rank by bid, and everyone pays the bid of the person one slot below. Unlike the Vickrey auction it does not make honesty a dominant strategy — **bidding your true value can make you pay twice as much for a slot that is only slightly better** — yet it has an equilibrium whose payments are exactly VCG's. Understand that, and you understand why Google never had to replace its most important rule in twenty-odd years, why Facebook chose VCG instead, why display advertising collectively retreated to first price in 2019, and how to bid when you are the advertiser.

## @intuition
In 1998 a company called GoTo.com (later renamed Overture) did something that looks obvious today and looked almost shameful then: **it sold search results to the highest bidder**. The rule was as simple as it gets. For each keyword, whoever bid the most per click ranked first, and the winner paid its own bid. That is the **first-price sealed-bid auction** from [[four-auctions|Stage 6.1]] — except that several “positions” were being sold at once.

It broke almost immediately. When Edelman and Ostrovsky later went through Overture's bid logs, they found prices bouncing like a sawtooth: two advertisers outbid each other by a cent at a time, climbing to some level, until one of them suddenly slashed its bid to the floor — fighting for first place was no longer worth it, and second place was much cheaper — and the other instantly cut to one cent above. Then it started again. Nobody was misbehaving. Under a first-price rule, the **best responses** simply have no resting point: your best bid is always “one cent above the rival,” and so is the rival's, so the two chase each other to the top and fall together. Advertisers built software robots (“bid jammers”) to do nothing else, and engineers spent their days spying on competitors.

In 2002 Google introduced what came to be called the **generalized second-price auction (GSP)**: still rank by bid, but **you do not pay your own bid; you pay the bid of the advertiser ranked just below you** (plus a cent). Internally Google saw it as the natural extension of the Vickrey auction from [[four-auctions|Stage 6.1]] — first place pays the second-highest bid, second place pays the third-highest, and so on. The sawtooth vanished almost at once: your bid no longer affected what you paid, only where you ranked, so nobody needed to watch rivals hourly.

But there was one thing Google's engineers did not know, until three economists — Edelman, Ostrovsky and Schwarz (EOS) — and, independently, Hal Varian proved it in 2007: **GSP is not the Vickrey auction generalized.** Vickrey sells one item, and “pay the second price” makes truth-telling dominant. With two or more slots, and a second slot that gets nearly as many clicks as the first, honesty can lose you money: you may prefer to bid a little lower, fall one slot, and pay far less. GSP is not incentive compatible. It has no dominant-strategy equilibrium the way VCG ([[vcg|Stage 5.3]]) does; what it has is many Nash equilibria.

EOS's elegant result: among those equilibria there is a “lowest-revenue” one in which **everyone pays exactly what VCG would have charged them**, and every other equilibrium in the natural class yields at least as much revenue. In other words, Google used a “dishonest” rule and collected no less than the “honest” rule would have — while sparing itself the chore of explaining VCG to millions of advertisers. That is the heart of this lesson: **a mechanism is judged not by whether its surface rule resembles the textbook, but by where its equilibria land.**

The threads of this course meet here. The revelation principle of [[revelation-principle|Stage 5.2]] says any mechanism's equilibrium outcome can be replicated by a truthful direct mechanism. GSP is the mirror image: a non-truthful mechanism replicating the outcome of VCG, a truthful one. And the market this mechanism feeds is staggering. Global digital ad spending runs to hundreds of billions of dollars a year; the overwhelming majority of Google's and Meta's revenue comes from it; Amazon earns tens of billions a year from the same position auction sold as “sponsored products.” Add a few years together and **a trillion-dollar keyword market** is not hyperbole.

For a founder this lesson pays off three ways. You will almost certainly stand in this auction as an **advertiser** and need to know what to bid. You may run a **platform** that sells its own ad slots or sponsored rankings and need to choose a rule and a reserve. And by [[attention-auctions|Stage 17.3]] and [[compute-llm-auctions|Stage 19.3]] you will see that recommendation feeds and AI-assistant answers are becoming the next auctioned inventory — and the designer of those rules might be you.

**In this lesson we break it into six pieces:**

- **① From Overture to Google: why first price sawtoothed and why a second-price-style rule is stable**
- **② One example you can compute: GSP is not truthful, VCG is, and the EOS equilibrium makes them meet**
- **③ Quality scores and the real objective: the auction becomes “machine learning + mechanism”**
- **④ Programmatic display: why the industry went back to first price in 2019, and the antitrust backdrop**
- **⑤ The founder's and marketer's playbook: how to bid, how to set floors, attention auctions and the AI era**
- **⑥ Honest limits: equilibria learned by algorithms, collusion, the welfare debate and privacy**

## @mechanics
### ① From Overture to Google: why first price sawtoothed and why a second-price-style rule is stable

Start by writing the ad-slot auction as a game in the sense of [[normal-form|Stage 1.1]]. The **position auction model** (EOS 2007; Varian 2007):

- A keyword has \(k\) ad slots with click volumes \(\alpha_1 > \alpha_2 > \dots > \alpha_k\) from top to bottom (clicks per thousand searches, or simply click-through rates).
- There are \(n > k\) advertisers; advertiser \(i\) earns \(v_i\) per click (the private-values assumption of [[four-auctions|Stage 6.1]]).
- Each submits a per-click bid \(b_i\). Bids are ranked from high to low; the advertiser in slot \(j\) pays \(p_j\) per click.

The three rules differ only in \(p_j\):

- **Generalized first price (GFP, Overture 1998)**: \(p_j = b_j\) — pay your own bid.
- **Generalized second price (GSP, Google 2002)**: \(p_j = b_{j+1}\) — pay the next bid down.
- **VCG ([[vcg|Stage 5.3]])**: pay “the value others lose because I am here,” computed below.

**Why first price sawtooths.** Two advertisers A and B compete for two slots with \(\alpha_1 = 200\) and \(\alpha_2 = 100\); B is worth 4 per click and the reserve is 1. In slot 2, B pays only the reserve and earns \(100 \times (4 - 1) = 300\). Should B raise its bid to take slot 1? As long as A's bid \(b\) satisfies \(200 \times (4 - b) > 300\), that is \(b < 2.5\), B profits by bidding just above A. A does the same in return. The price climbs toward 2.5; then B finds slot 1 no longer worth fighting for and drops back to the reserve of 1. A is now paying 2.5 when it only needs to beat 1, so it cuts to 1.01. B starts climbing again… The sawtooth Edelman and Ostrovsky (2007) found in Overture's data is exactly this loop — **under a first-price rule there is no pure-strategy equilibrium, only a perpetual chase.** The “first price” mode of the demo lets you reproduce it.

**Why GSP is stable.** Your bid no longer sets your price, only your rank. Given the others' bids you face a **menu of positions and prices**: slot 1 costs \(b_2\), slot 2 costs \(b_3\), and so on. You pick the slot with the highest profit and bid anything that lands you there. The menu does not move when your bid moves, so there is no reason to re-bid every hour. **Stable is not the same as truthful** — as we are about to see, the slot you pick is not necessarily the one a truthful bid would give you.

### ② One example you can compute: GSP is not truthful, VCG is, and the EOS equilibrium makes them meet

Use the numbers from the EOS paper (with click volumes tweaked to make the deviation vivid): three advertisers A, B, C worth **10, 4, 2** per click; two slots with **\(\alpha_1 = 200\) and \(\alpha_2 = 180\)** clicks.

**GSP with everyone bidding truthfully:** bids 10, 4, 2. A ranks first and pays B's bid of 4 per click, \(200 \times 4 = 800\) in total, for a profit of \(200 \times (10 - 4) = \mathbf{1{,}200}\). B ranks second and pays C's 2 per click, 360 in total, profit \(180 \times (4 - 2) = 360\). C is out. Platform revenue: \(800 + 360 = \mathbf{1{,}160}\).

**Does A want to deviate?** Let A bid anything between 2 and 4 — say 3. It drops to slot 2, pays C's 2 per click, and earns \(180 \times (10 - 2) = \mathbf{1{,}440 > 1{,}200}\). Slot 1 delivers only 20 more clicks than slot 2 yet costs 2 more on every one of them — not worth it. So **truthful bidding is not an equilibrium of GSP**; GSP is not incentive compatible. Note that this depends on the shape of \(\alpha\): with \(\alpha_2 = 100\) the drop would earn only \(100 \times 8 = 800 < 1{,}200\) and honesty would be fine. The closer the slots are in clicks, the more honesty costs.

**What would VCG charge?** VCG's principle ([[vcg|Stage 5.3]]): each bidder pays the loss its presence imposes on everyone else.

$$
\begin{aligned}
\text{A's VCG payment} &= (\alpha_1 - \alpha_2)\cdot v_B + (\alpha_2 - 0)\cdot v_C\\
&= 20 \times 4 + 180 \times 2 = 440 \quad (2.2 \text{ per click})\\
\text{B's VCG payment} &= (\alpha_2 - 0)\cdot v_C\\
&= 180 \times 2 = 360 \quad (2 \text{ per click})
\end{aligned}
$$

Check A: without A, B rises to slot 1 and earns \(200 \times 4 = 800\), C takes slot 2 and earns \(180 \times 2 = 360\), total 1,160. With A present, B earns \(180 \times 4 = 720\) and C earns 0. Others lose \(1{,}160 - 720 = 440\). ✓ VCG revenue is \(440 + 360 = \mathbf{800}\), which is 360 less than “truthful GSP” — but truthful GSP is an outcome that will never happen.

**The EOS equilibrium: making GSP charge VCG prices.** EOS and Varian each asked: which Nash equilibria of GSP deserve attention? They added a natural stability requirement — **local envy-freeness** (Varian's “symmetric Nash equilibrium”): the bidder in slot \(j\) must not prefer slot \(j-1\) at slot \(j-1\)'s price. Among such equilibria, the one with the lowest revenue can be computed by recursion from the bottom slot up. The losing bidder (C) bids its true value; each bidder above bids exactly the amount that makes the bidder one slot up indifferent between staying put and swapping down at that bid:

$$
\begin{aligned}
b_{k+1} &= v_{k+1}\\
b_j &= v_j - \frac{\alpha_j}{\alpha_{j-1}}\cdot(v_j - b_{j+1}), \qquad j = k, k-1, \dots, 2
\end{aligned}
$$

Plugging in: \(b_C = 2\); \(b_B = 4 - (180/200) \times (4 - 2) = 4 - 1.8 = \mathbf{2.2}\); \(b_A\) is anything above 2.2 (say 10 — the top bid never affects the top bidder's own price). A now pays \(2.2 \times 200 = \mathbf{440}\), B pays \(2 \times 180 = \mathbf{360}\) — **identical to VCG, to the cent.** Check that nobody wants to move: A earns \(200 \times (10 - 2.2) = 1{,}560\) in slot 1 versus 1,440 in slot 2; B earns 360 in slot 2 and would earn \(200 \times (4 - 2.2) = 360\) in slot 1 at price 2.2 — exactly indifferent; C would have to pay \(2.2 > 2\) to get in — a loss. This is the **EOS theorem**: GSP's lowest-revenue locally envy-free equilibrium coincides with VCG's dominant-strategy equilibrium in allocation and payments, and every other locally envy-free equilibrium of GSP yields at least that revenue.

<figure><svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Same advertisers (v = 10, 4, 2), same two slots (α = 200, 180): truthful GSP vs VCG / EOS equilibrium</text><line x1="320" y1="40" x2="320" y2="318" stroke="var(--line)" stroke-width="1" stroke-dasharray="4 4"/><text x="165" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="var(--red)">GSP · everyone bids truthfully (not an equilibrium)</text><rect x="30" y="64" width="150" height="24" rx="4" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="1.5"/><text x="36" y="80" font-size="11" fill="var(--orange-ink)">Slot 1 · 200 clicks · A</text><text x="30" y="106" font-size="11" fill="var(--ink)">A bids 10, pays B's 4/click = 800, profit 1,200</text><rect x="30" y="122" width="135" height="24" rx="4" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.5"/><text x="36" y="138" font-size="11" fill="var(--blue)">Slot 2 · 180 clicks · B</text><text x="30" y="164" font-size="11" fill="var(--ink)">B bids 4, pays C's 2/click = 360, profit 360</text><text x="30" y="188" font-size="11" fill="var(--muted)">C bids 2, gets no slot (but sets B's price)</text><rect x="30" y="204" width="270" height="22" rx="4" fill="var(--surface-2)" stroke="var(--line)"/><text x="165" y="219" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Platform revenue 800 + 360 = 1,160</text><defs><marker id="arrowGSPen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--red)"/></marker></defs><path d="M60 246 L60 268" stroke="var(--red)" stroke-width="2" marker-end="url(#arrowGSPen)"/><text x="72" y="254" font-size="11" fill="var(--red)">A cuts its bid to between 2 and 4 → drops to slot 2</text><text x="72" y="270" font-size="11" fill="var(--red)">pays 2/click: 180 × (10 − 2) = 1,440 &gt; 1,200</text><text x="30" y="296" font-size="11.5" font-weight="700" fill="var(--red)">Honesty cost A 240: GSP is not incentive compatible</text><text x="475" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="var(--green)">VCG (= the EOS equilibrium of GSP)</text><rect x="340" y="64" width="150" height="24" rx="4" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="1.5"/><text x="346" y="80" font-size="11" fill="var(--orange-ink)">Slot 1 · 200 clicks · A</text><text x="340" y="106" font-size="11" fill="var(--ink)">A pays 20×4 + 180×2 = 440 (2.2/click), profit 1,560</text><rect x="340" y="122" width="135" height="24" rx="4" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.5"/><text x="346" y="138" font-size="11" fill="var(--blue)">Slot 2 · 180 clicks · B</text><text x="340" y="164" font-size="11" fill="var(--ink)">B pays 180×2 = 360 (2/click), profit 360</text><text x="340" y="188" font-size="11" fill="var(--muted)">C gets no slot, pays 0</text><rect x="340" y="204" width="270" height="22" rx="4" fill="var(--green-soft)" stroke="var(--green)"/><text x="475" y="219" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Platform revenue 440 + 360 = 800</text><text x="340" y="254" font-size="11" fill="var(--green)">EOS bids: b_C = 2, b_B = 4 − 0.9×(4 − 2) = 2.2, b_A &gt; 2.2</text><text x="340" y="270" font-size="11" fill="var(--green)">Under GSP: A pays 2.2/click = 440, B pays 2/click = 360 → same as VCG</text><text x="340" y="296" font-size="11.5" font-weight="700" fill="var(--green)">Nobody wants to change its bid: an equilibrium</text></svg><figcaption>Left: under truthful GSP the platform appears to collect 1,160, but A would cut its bid and fall to slot 2 — it is not an equilibrium. Right: VCG's payments (440, 360) are exactly what GSP charges at the EOS equilibrium bids (2, 2.2); the platform collects 800. Google never had to switch to VCG — in equilibrium it already collects VCG's money.</figcaption></figure>

**So why did Google keep GSP while Facebook chose VCG?** Steelman GSP first: the rule fits in one sentence (“you pay the next bid down”) and advertisers trust it; equilibrium revenue is no lower than VCG's; and by 2002 the path was locked in — millions of advertisers' habits and tools were built around it. Varian and Harris (2014) laid out the other side in a short paper: VCG makes “bid your true value” a dominant strategy, so advertisers need not guess at rivals' bids, which is especially valuable for **new advertisers, many slots, and mixed ad formats** — exactly the situation of Facebook's feed, and the reason Google's contextual network (AdSense) later moved to VCG (around 2012, by their account). **Both choices were right.** Mechanism design is not about picking “the correct mechanism”; it is a trade-off between equilibria, simplicity, explainability and history. [[case-google-ads|Stage 15.4]] walks through the Google case in full.

### ③ Quality scores and the real objective: the auction becomes “machine learning + mechanism”

The model above assumes click volume depends only on the slot. In reality, different ads in the same slot get wildly different click-through rates — a relevant ad in slot 2 can draw more clicks than an irrelevant one in slot 1. From 2002 Google ranked not by bid but by **bid × predicted click-through rate (pCTR)**, a multiplier that later grew into the “quality score” (adding landing-page experience, relevance and more).

This is not a tweak; it changes the auction's objective. Let \(q_i\) be advertiser \(i\)'s quality (relative click-through). Its expected clicks in slot \(j\) are \(\alpha_j \times q_i\) and its **expected value is \(\alpha_j \times q_i \times v_i\)**. Ranking by \(q_i \times b_i\) means ranking, in equilibrium, by \(q_i \times v_i\) — which is exactly the **welfare-maximizing** order (highest total advertiser value) and, at the EOS equilibrium, the revenue-maximizing one too. GSP's payment adjusts accordingly: the bidder in slot \(j\) pays the next score divided by its own quality, \(p_j = q_{j+1} b_{j+1} / q_j\). Higher-quality advertisers pay less for the same rank. **Yahoo did not introduce quality weighting until 2007 (its “Panama” project)**; ranking by raw bid until then was one reason it lost this market.

From here on, the ad auction is a compound **machine-learning + mechanism-design** system: the mechanism supplies the incentives, the models estimate \(\alpha\) and \(q\). Three consequences are worth remembering:

**Reserve prices.** [[optimal-auctions|Stage 6.3]] gave Myerson's result: the seller should set a reserve above its own cost. Ostrovsky and Schwarz ran a large field experiment at Yahoo (the experiment in 2008; the paper circulated for years before appearing in the JPE in 2023): setting keyword-by-keyword reserves from Myerson's formula across hundreds of thousands of keywords raised revenue significantly — one of the rare direct, revenue-level tests of optimal auction theory. Today every query carries its own model-estimated floor.

**Incentives in prediction.** Who estimates pCTR? The platform. And the platform is also the seller — a model that overestimates one ad's click rate ranks it higher and charges others by its score. Athey and Nekipelov (2010) and others showed that uncertainty in quality scores itself changes advertisers' bidding equilibrium. The platform has an incentive to make the model serve revenue, not just accuracy — the machine version of the principal–agent problem of [[moral-hazard|Stage 4.5]].

**Budgets and pacing.** An advertiser with 1,000 a day faces millions of auctions. It is not playing one auction but the **repeated game** of [[folk-theorem|Stage 3.1]]: how to spread the budget and avoid exhausting it by 9 a.m. The platform does “budget pacing” on its behalf, equivalent to multiplying its bid by a factor below 1 — and the GSP equilibrium with budget constraints (Balseiro–Gur 2019 and others) is no longer EOS's world. One step further is **autobidding**: the advertiser says only “get me the most conversions within 5,000,” and the platform's algorithm bids for it. Most bids today are **algorithm against algorithm** — the “AI agents as players” of [[ai-agents-players|Stage 19.1]] have been reality in ad auctions for years.

### ④ Programmatic display: why the industry went back to first price in 2019, and the antitrust backdrop

Beyond search there is a larger and messier market: display ads on web pages and apps, auctioned by **real-time bidding (RTB)** exchanges in roughly 100 milliseconds. How its rules evolved is a lesson running in the opposite direction.

In the early 2010s exchanges generally used second-price auctions, for the same reason as GSP: simple bidding, no guessing. But the display supply chain is not a single platform like search. One ad slot may be auctioned in five or six exchanges at once, each running its own “second-price” auction and then passing its winning price to the publisher's ad server for a final comparison — **and that final layer is first price**. Worse, exchanges set “soft floors” invisible to buyers, so the “second price” was often quietly lifted toward the first. The dominant-strategy logic of the second-price auction ([[four-auctions|Stage 6.1]]) rests on two premises — **you are in only this auction, and the second price is honest.** Simultaneous auctions broke the first; hidden floors broke the second. Buyers found themselves “telling the truth” and paying like first price, and stopped trusting the rule.

Around 2015 **header bidding** took off: publishers offered a slot to all exchanges simultaneously and compared prices in the browser. Under that competitive pressure, transparency became a selling point. In 2019 Google Ad Manager announced it would move its exchange to a **unified first-price auction** (completed that September), and the industry followed. The reasons were exactly the three above: in a multi-exchange world, first price is more transparent, “what you bid is what you pay,” and it requires no trust that the seller reports the second price honestly.

**What first price did to bidding.** It handed the guessing back to buyers. Under second price you bid your value; under first price you must **shade**: [[four-auctions|Stage 6.1]] derived the equilibrium bid \(v \times (n - 1)/n\) for \(n\) buyers with uniformly distributed private values. Every demand-side platform (DSP) today runs a “bid landscape” model estimating win probability at each price and solving \(\max\,(v - b) \times \Pr(\text{win} \mid b)\). The guessing cost the second-price auction saved has turned into machine-learning compute cost. And that confirms the theme of this lesson: **the choice of rule depends on the information and trust structure; there is no permanently correct auction format.**

**The antitrust backdrop.** In January 2023 the US Department of Justice and a group of states sued Google in the Eastern District of Virginia for monopolizing ad technology; trial began in September 2024; in April 2025 Judge Brinkema ruled that Google had unlawfully maintained monopolies in two markets — publisher ad servers and ad exchanges — while rejecting the claim about a market for advertiser ad networks, and the case moved to a remedies phase. In the same period the European Commission fined Google roughly 2.95 billion euros over ad tech. Take the public record as authoritative; this lesson cares only about the mechanism point: **when one firm is simultaneously the buyer's tool, the seller's tool and the exchange, the “transparency” of the auction rule is itself a strategic variable** — the platform competition of [[platform-competition|Stage 11.4]] showing its teeth.

### ⑤ The founder's and marketer's playbook: how to bid, how to set floors, attention auctions and the AI era

**As an advertiser: first compute what a click is worth.** A startup selling an online course finds that 3% of ad clicks convert and each sale carries 400 in gross margin, so a click is worth \(v = 0.03 \times 400 = \mathbf{12}\). That is your “true value.” The only remaining question is which rule you are bidding under:

- **GSP (Google Search, Amazon Sponsored Products)**: the equilibrium bid is a little below 12, shaded along the EOS recursion. If the next bid down is 6 and your slot gets 0.6 times the clicks of the one above, \(b = 12 - 0.6 \times (12 - 6) = \mathbf{8.4}\). In practice nobody knows rivals' bids, so the working rule is: **start near 12, use the platform's position reports to see how many extra clicks another unit of bid buys, and stop where the marginal click costs 12.**
- **VCG (Meta)**: bid 12. The system asks what a conversion is worth to you; answering honestly is dominant, so do not outsmart yourself by shading.
- **First price (programmatic display)**: shade. If you usually face about 4 comparable rivals, \(12 \times 3/4 = \mathbf{9}\) is a starting point; better, use the platform's win-rate curve to find the maximum of \((12 - b) \times \Pr(\text{win})\).
- **Every rule**: a budget constraint discounts your effective bid further — spread the daily budget and do not get bid up in the most contested hour.

**As a platform: selling your own sponsored slots.** If your marketplace — a B2B directory, a job board, an e-commerce site — sells “promoted” rankings, you face exactly the three choices of this lesson. Default recommendation: **GSP + quality weighting + per-category reserves**. Quality weighting protects the user experience (otherwise the highest bidder is often the least relevant); the reserve follows [[optimal-auctions|Stage 6.3]]: if advertisers in a category have per-click values roughly uniform on 0 to 20, the optimal reserve is 10; in practice start low and A/B-test upward ([[experiments-ab|Stage 16.4]]). Amazon's Sponsored Products is exactly this recipe — ranked by bid × predicted conversion, charged GSP-style, floored by category — and generated roughly 56 billion dollars of ad revenue in 2024.

**Attention auctions.** A recommendation feed has no “keyword,” but every screen is a set of slots for sale: a post, an ad, a post… The ad's “bid” is money; the post's “bid” is the platform's estimate of its value to the user; both compete in one ranking. That is the attention auction of [[attention-auctions|Stage 17.3]] — the position model of GSP/VCG with a new commodity, the formulas nearly unchanged, and the hard problems shifted to “how do you give content a comparable ‘bid’” and “how much ad load is right.”

**The AI-assistant era.** When a user asks an AI assistant how to buy a flight to Tokyo and gets a paragraph instead of ten blue links, both premises of the keyword auction — **there are clicks, and there are positions** — wobble. Fewer clicks mean the advertiser's \(v\) must be redefined (what is a “mention” worth?); the position becomes a sentence inside generated text, a recommendation. The “LLM auctions” proposed by Duetting, Mirrokni and co-authors in 2024 let advertisers bid to **shift the probability distribution over generated content**, with a mechanism that keeps truthful reporting an equilibrium. [[compute-llm-auctions|Stage 19.3]] develops this: it is the position auction's next twenty years.

All of this is a thinking framework and historical case material, not investment or business advice.

### ⑥ Honest limits: equilibria learned by algorithms, collusion, the welfare debate and privacy

**Equilibria are learned, not computed.** The EOS equilibrium is beautiful, but no advertiser sits down and runs the recursion. Nekipelov, Syrgkanis and Tardos (2015) offered a different reading: assume advertisers adjust bids with **no-regret learning** algorithms (each bid a best response to history), and one can back out each advertiser's value range from Bing's bidding data — without assuming anyone reached a Nash equilibrium. This is the question of [[does-anyone-play-nash|Stage 13.1]], “does anyone actually play Nash?”, and in ad markets the answer is “machines approach it on their behalf.” It also reminds you that every equilibrium result in this lesson is an approximation of **limiting behavior**, not any given day's prices.

**Collusion and shading tools.** The cartel logic of [[collusion-cartels|Stage 3.4]] applies here too: advertisers can (tacitly) divide keywords or take turns yielding; bidding agencies can shade bids in concert for a whole roster of clients. The algorithmic-collusion results of Calvano and co-authors (2020; [[ai-agents-players|Stage 19.1]]) show up in auction simulations as well — two learning bidders can jointly learn to bid low. The platform's interest is ambivalent: it earns from competition but keeps advertisers with those very algorithms.

**The welfare debate.** An “efficient” auction gives slots to the **highest-value advertisers** — not to the information most useful to the user. Quality scores narrow the gap, but as long as \(v\) contains no user utility, the mechanism's objective is total advertiser value and platform revenue, not social welfare. Steelman the platform: ad revenue funds free search, mail and maps, and ads are often information. The critics: ad load, the crowding-out of organic results, and small advertisers penalized by quality scores are externalities of this mechanism. It is another version of the Hayekian problem of [[hayek-critique|Stage 13.3]] — **a mechanism can only compute the values it is told.**

**Privacy changes the information structure.** Apple's App Tracking Transparency (2021) made app tracking opt-in; Google planned to remove third-party cookies from Chrome and then, in 2024, withdrew the plan. Each step changed what pCTR models can see, and hence how precisely \(\alpha\) and \(q\) can be estimated. Less information pushes the auction toward the common-value world of [[winners-curse|Stage 6.2]] — everyone's estimate of the same user gets coarser, and the winner's curse returns. The next round of position-auction design will likely revolve around keeping efficiency and competition with less information, one of the open problems of [[open-problems|Stage ∞.1]].

## @analogy
Picture a shopping street with just two storefronts: the corner unit sees 200 passers-by a day, the one next to it 180. The landlord allocates them by auction. Each shop states what it would pay per passer-by; the higher statement gets the corner; and rent is charged at **the next shop's statement**.

Three shops show up: a bubble-tea stand makes 10 per customer, a bookshop 4, a stationery shop 2. If all three report their true margins, the bubble-tea stand takes the corner and pays the bookshop's 4, that is 800 a day, keeping 1,200; the bookshop takes the inner unit at the stationery shop's 2, keeping 360. But the bubble-tea owner does the arithmetic: the inner unit loses only 20 customers and costs half the rent. Report 3, step back to the inner unit, pay 2, keep \(180 \times 8 = 1{,}440\). **An extra 240 a day for one small lie.** That is GSP: the rule sounds fair, and honesty is not optimal.

The interesting part is what happens once everyone has sized each other up. Prices settle: the bookshop reports 2.2 (exactly the number that makes it indifferent between staying inside and moving to the corner at 2.2); the bubble-tea stand reports anything above 2.2 and pays 2.2; the stationery shop reports its true 2. Now bubble tea pays 440 a day and the bookshop 360 — **precisely** what a more “principled” landlord would have charged under VCG, computing how much each tenant's presence costs the others. The landlord collects VCG's rent without changing the rule. And had the landlord charged “what you stated,” you would watch two shops add ten cents to each other's bids every morning until, at some number, both crash back to the floor and begin again — Overture, 1998.

## @misconceptions
- **“GSP is just the Vickrey auction for several slots, so honesty is dominant.”** — Only with a single item does “pay the second-highest bid” equal VCG. With several slots, GSP charges the bidder in slot \(j\) the bid of slot \(j+1\), while VCG charges \(\sum (\alpha_l - \alpha_{l+1})\cdot v_{l+1}\); the two agree only in the last slot. In the example, A pays 4 per click if honest and gains 240 by dropping to slot 2 at 2 per click. GSP has Nash equilibria, not a dominant-strategy equilibrium.
- **“Google avoids VCG because VCG earns less.”** — The EOS theorem says GSP's lowest-revenue locally envy-free equilibrium earns **exactly** VCG's revenue, and the others earn more, so “more revenue” is at most a weak reason. The stronger reasons are simplicity, explainability and path dependence since 2002. Varian and Harris report that Google's contextual network moved to VCG around 2012, and Facebook has always used VCG — revenue is not the only criterion; advertisers' cognitive cost is a mechanism cost too.
- **“First-price auctions are obsolete; second price is the modern approach.”** — The display industry went collectively from second price back to first price in 2019. When one slot is auctioned in several exchanges at once and intermediaries can set hidden floors, the dominant-strategy logic of second price fails and the “honest second price” cannot be verified. First price is more transparent, at the cost of buyers doing their own shading. Which rule is better depends on the information and trust structure, not on the calendar.
- **“Quality score is a black box the platform uses to give big advertisers a discount.”** — Ranking by bid × predicted click-through means ranking by \(q\cdot v\) in equilibrium, which maximizes total value: a relevant ad placed higher earns more clicks, benefiting users, advertisers and the platform alike. High-quality advertisers pay less for the same slot because each of their impressions is worth more. The real thing to watch is different: the prediction model is trained by a platform that is both referee and seller, and its objective need not be accuracy.
- **“Advertisers compute the EOS equilibrium and bid accordingly.”** — Nobody does. Real bids are driven by budget pacing, autobidding and no-regret learning algorithms; the equilibrium is a limit that algorithms approach, not any day's price (Nekipelov–Syrgkanis–Tardos 2015 infer values from data using no-regret learning precisely instead of Nash equilibrium). The equilibrium analysis in this lesson tells you the direction of the forces, not tomorrow's CPC.

## @quiz
1. Two slots with 200 and 180 clicks; three advertisers worth 10, 4 and 2 per click. Under GSP with everyone bidding truthfully, why does the advertiser worth 10 want to lower its bid?
   - [x] Because dropping to slot 2 loses only 20 clicks but saves 2 per click: \(180 \times 8 = 1{,}440 > 200 \times 6 = 1{,}200\)
   - [ ] Because a lower bid lets it stay in slot 1 at a lower price
   - [ ] Because GSP makes the top bidder pay its own bid
   - [ ] Because it fears the winner's curse
   > Under GSP your bid sets only your rank, not your own price: slot 1 costs 4 per click (B's bid), slot 2 costs 2 (C's bid). The slots differ little in clicks and a lot in price, so **dropping is more profitable** — truthful bidding is not an equilibrium and GSP is not incentive compatible. With private values there is no winner's curse.

2. In the same example, how much would VCG charge the advertiser worth 10?
   - [ ] 800 (200 clicks × 4)
   - [ ] 360
   - [x] 440: \((200 - 180) \times 4 + 180 \times 2\)
   - [ ] 0, because it has the highest value
   > VCG charges “the value others lose because I am here”: without A, B moves up and gains \(20 \times 4 = 80\), and C gets slot 2 worth \(180 \times 2 = 360\), for a total of **440**, or 2.2 per click. That is exactly what B's EOS-equilibrium bid of 2.2 makes A pay under GSP.

3. What does the EOS (2007) theorem about GSP and VCG say?
   - [ ] Every Nash equilibrium of GSP yields the same revenue as VCG
   - [x] GSP's lowest-revenue locally envy-free equilibrium has the same allocation and payments as VCG; other locally envy-free equilibria yield at least that revenue
   - [ ] GSP always yields less revenue than VCG in equilibrium, so Google should switch
   - [ ] GSP makes truthful bidding a dominant strategy
   > EOS and Varian showed independently that within the set of “locally envy-free” equilibria (Varian's symmetric Nash equilibria), the lowest-revenue one replicates VCG's outcome and payments, and the rest earn at least as much. So Google collects no less than VCG without changing the rule. GSP was never incentive compatible.

4. In 2019 Google Ad Manager switched its display exchange from second price to first price. The most accurate economic reason is:
   - [ ] By revenue equivalence, first price always yields more revenue
   - [ ] First price makes truthful bidding dominant
   - [ ] Second-price auctions were too expensive to compute
   - [x] With one slot auctioned in several exchanges at once and intermediaries setting hidden floors, the “second price” was neither trustworthy nor dominant-strategy anymore; first price is more transparent
   > The dominant-strategy logic of second price requires “only this auction” and “an honest second price.” Header bidding put one slot in several exchanges at once, with the winners compared first-price style one layer up; soft floors quietly lifted the second price. Buyers stopped trusting the rule, and the industry retreated to “what you bid is what you pay,” at the cost of buyers building their own shading models.

5. A startup's ad clicks convert at 3% with 400 in margin per sale. How should it bid on Meta (VCG) and on programmatic display (first price, about 4 comparable rivals)?
   - [ ] Bid 12 on both
   - [x] Bid 12 on Meta (truthful bidding is dominant); on first price start shading around 9 and adjust along the win-rate curve
   - [ ] Bid 9 on both to keep a margin
   - [ ] Bid 9 on Meta and 12 on the first-price platform
   > A click is worth \(v = 0.03 \times 400 = 12\). Under VCG truthful bidding is dominant, and shading only loses impressions you should have won. Under first price you must shade: with \(n\) symmetric buyers the equilibrium bid is about \(v(n - 1)/n = 12 \times 3/4 = 9\), then refine with the platform's win-rate curve to maximize \((12 - b) \times \Pr(\text{win})\).

## @further
- [Edelman, Ostrovsky & Schwarz (2007), “Internet Advertising and the Generalized Second-Price Auction”, AER — the founding paper on GSP](https://www.aeaweb.org/articles?id=10.1257/aer.97.1.242)
- [Varian (2007), “Position Auctions”, International Journal of Industrial Organization — the independent position-auction model and symmetric Nash equilibria](https://doi.org/10.1016/j.ijindorg.2006.10.002)
- [Varian & Harris (2014), “The VCG Auction in Theory and Practice”, AER Papers & Proceedings — why Google and Facebook use VCG](https://www.aeaweb.org/articles?id=10.1257/aer.104.5.442)
- [Edelman & Ostrovsky (2007), “Strategic Bidder Behavior in Sponsored Search Auctions”, Decision Support Systems — the sawtooth bids in Overture's data](https://doi.org/10.1016/j.dss.2006.08.008)
- [Nekipelov, Syrgkanis & Tardos (2015), “Econometrics for Learning Agents”, ACM EC — inferring values from bids under no-regret learning](https://doi.org/10.1145/2764468.2764522)
