---
id: attention-auctions
prereqs: ad-auctions, case-google-ads, platform-competition, public-goods
demo: feed-auction-sim
---

# Attention Auctions: Recommendation as a Game of Who Is Bidding

## @hook
TikTok, YouTube, Instagram, X, Amazon search, the App Store charts — every ranked feed is, underneath, an **auction**: positions are the goods, attention is the scarce resource, and creators, sellers and advertisers are the bidders. Advertisers bid with money; creators bid with **whatever behavior the algorithm predicts it will reward** — effort, clickbait, format-chasing. Treat the ranking function as a mechanism and you can compute things that otherwise sound like opinions: why pure engagement ranking hands the top slots to clickbait, why a fixed creator fund is diluted by \(1/n\), and why harvesting attention with heavy ad load looks smart over ten quarters and loses over a lifetime. This lesson names the tools from [[what-is-mechanism-design|Stages 5]], 6 and 10 one by one and points them at the largest attention market that has ever existed.

## @intuition
In 1971 Herbert Simon wrote a sentence that has been quoted ever since: **a wealth of information creates a poverty of attention.** When content is nearly free and effectively infinite, the scarce thing is no longer content. It is the few seconds someone is willing to spend looking at it. Half a century later Tim Wu's The Attention Merchants (2016) traced the same thread from newspapers and radio to social media: the business model has always been **capture attention for free, then resell it**.

Now open any feed. Every position you see — the first item, the second, the tenth — was assigned by a rule. The rule is roughly: score every candidate, sort by score, show the highest first. Two things go into the score: **money** (what an advertiser paid) and **predicted engagement** (the algorithm's estimate of how likely you are to click, finish, like, share).

That should feel familiar. **Positions allocated by score, scores set by competitors' “bids,” higher positions worth more** — this is the position auction of [[ad-auctions|Stage 6.5]]. Google's keyword auction ([[case-google-ads|Stage 15.4]]) is its purest form: every bid is money. A feed is the hybrid: ad slots are bid for with money; organic slots are bid for with “behavior the algorithm likes.”

So what is a creator's bid, if it is not money? It is **cost**. To make the algorithm predict that your video will be watched to the end, you spend time making it — or spend ingenuity on a title nobody can resist clicking. Those costs are sunk the moment you publish, whether you land at position one or position one thousand. **The winners pay and the losers pay too.** That is not an ordinary auction. It is the **all-pay auction** you met in [[tournaments|Stage 10.2]] and the Tullock rent-seeking contest of [[rent-seeking|Stage 12.4]]: a crowd burns resources chasing a fixed prize, and the total burned grows with the size of the crowd.

One level deeper: the algorithm rewards what it **can measure** — clicks, watch time, interactions — not what it wants, which is a user who feels those minutes were worth it. Holmström and Milgrom warned about exactly this in [[optimal-contracts|Stage 10.1]]: when an agent can split effort between a measurable task and an unmeasurable one, paying only for the measurable task makes the unmeasurable one disappear. **Clickbait is not a moral failing. It is the best response to a multitask incentive contract.**

This lesson writes the game out in full — players, currencies, rules, equilibrium — and then turns it around: if you write the ranking function, which line should you change; if you live off someone else's feed, how do you calculate whether the contest is worth entering. (Frameworks and historical cases only — not investment or legal advice.)

**In this lesson we break it into six pieces:**

- **① The feed as an allocation mechanism: who bids, and with what**
- **② Organic ranking as an all-pay auction: dissipation, the long tail and the clickbait threshold**
- **③ The three-sided game of advertisers, creators and users: GSP, disclosure and the arithmetic of harvesting**
- **④ The algorithm as mechanism and as behavioral lever: hooks, outrage, filter bubbles and four design dials**
- **⑤ The founder's playbook: how the person writing the ranking function and the person being ranked should each do the math**
- **⑥ The AI era: a flood of content, ad slots inside answers, and agents that scroll on your behalf**

## @mechanics
### ① The feed as an allocation mechanism: who bids, and with what

[[what-is-mechanism-design|Stage 5.1]] gave a mechanism three parts: **messages, outcomes, payments**. Fit the feed into them:

- **Messages**: advertisers submit a bid and a creative; creators submit content, from which the algorithm reads a predicted engagement \(E\) (a weighted blend of click-through, completion and interaction rates) and — if the platform cares — a predicted satisfaction \(S\) (“was this worth it?” surveys, return visits, the inverse of report rates).
- **Outcome**: a sorted list. Attention at position \(p\) decays roughly geometrically; a common empirical shape is about 90% remaining per step down. If 1,000 users see position 1, roughly 390 see position 10 and roughly 47 see position 30.
- **Payments**: advertisers pay money. Creators pay **cost** — production time, content choices steered by the algorithm, and the things they wanted to make but shelved in order to produce “the format the algorithm liked last month.”

The simplest scoring function that captures all this, used throughout this lesson and in the demo:

$$
\begin{aligned}
\text{score} &= \sqrt{e}\cdot\left[\, w_e \cdot E + w_s \cdot S \,\right]\\
E &= q\cdot(1 - 0.5c) + 1.5\cdot b\cdot c\\
&\qquad \text{(engagement: clickbait share } c \text{ converts skill } b \text{ into clicks)}\\
S &= q\cdot(1 - c)\\
&\qquad \text{(satisfaction: clickbait is subtracted directly)}
\end{aligned}
$$

Here \(q\) is content quality, \(b\) is “clickbait skill,” \(c \in [0, 1]\) is the share of the piece that is clickbait, and \(e\) is effort. The weights \(w_e\) and \(w_s\) are chosen by the platform — and **those two weights decide what \(c\) each of 300 creators will choose.**

<figure><svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowAAen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--muted)"/></marker></defs><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The feed as a mechanism: two kinds of bidder, one ranking function, one retention loop</text><rect x="16" y="48" width="150" height="64" rx="8" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="91" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--orange-ink)">Creators × 300</text><text x="91" y="88" text-anchor="middle" font-size="9.5" fill="var(--ink)">Bid: effort e, clickbait c</text><text x="91" y="103" text-anchor="middle" font-size="9.5" fill="var(--muted)">Pay: sunk κe² (win or lose)</text><rect x="16" y="128" width="150" height="64" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="91" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--blue)">Advertisers × 12</text><text x="91" y="168" text-anchor="middle" font-size="9.5" fill="var(--ink)">Bid: value per impression v</text><text x="91" y="183" text-anchor="middle" font-size="9.5" fill="var(--muted)">Pay: GSP, the next bid down</text><path d="M166 80 L206 100" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowAAen)"/><path d="M166 160 L206 140" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowAAen)"/><rect x="210" y="60" width="220" height="120" rx="8" fill="var(--surface-2)" stroke="var(--ink)"/><text x="320" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Ranking function = mechanism</text><text x="320" y="102" text-anchor="middle" font-size="10.5" fill="var(--ink)">organic score = √e·[w_e·E + w_s·S]</text><text x="320" y="120" text-anchor="middle" font-size="9.5" fill="var(--muted)">E rises with clickbait, S falls with it</text><text x="320" y="140" text-anchor="middle" font-size="10" fill="var(--blue)">ad slots: GSP auction (Stage 6.5)</text><text x="320" y="162" text-anchor="middle" font-size="9.5" fill="var(--muted)">messages → positions → one sorted feed</text><path d="M430 120 L472 120" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowAAen)"/><text x="560" y="44" text-anchor="middle" font-size="10" fill="var(--muted)">position × attention share</text><text x="482" y="64" font-size="9.5" fill="var(--muted)">#1</text><rect x="500" y="52" width="108" height="16" rx="3" fill="var(--orange)"/><text x="612" y="64" font-size="9" fill="var(--muted)">100%</text><text x="482" y="90" font-size="9.5" fill="var(--muted)">#2</text><rect x="500" y="78" width="92" height="16" rx="3" fill="var(--orange)"/><text x="596" y="90" font-size="9" fill="var(--muted)">85%</text><text x="482" y="116" font-size="9.5" fill="var(--muted)">#3</text><rect x="500" y="104" width="78" height="16" rx="3" fill="var(--blue)"/><text x="539" y="116" text-anchor="middle" font-size="9" fill="var(--surface-2)">ad</text><text x="582" y="116" font-size="9" fill="var(--muted)">72%</text><text x="482" y="142" font-size="9.5" fill="var(--muted)">#4</text><rect x="500" y="130" width="66" height="16" rx="3" fill="var(--orange)"/><text x="570" y="142" font-size="9" fill="var(--muted)">61%</text><text x="482" y="168" font-size="9.5" fill="var(--muted)">#5</text><rect x="500" y="156" width="56" height="16" rx="3" fill="var(--orange)"/><text x="560" y="168" font-size="9" fill="var(--muted)">52%</text><text x="482" y="194" font-size="9.5" fill="var(--muted)">#6</text><rect x="500" y="182" width="48" height="16" rx="3" fill="var(--orange)"/><text x="552" y="194" font-size="9" fill="var(--muted)">44%</text><path d="M540 208 L540 260 L434 260" fill="none" stroke="var(--green)" stroke-width="1.5" marker-end="url(#arrowAAen)"/><text x="470" y="252" text-anchor="middle" font-size="9.5" fill="var(--green)">what is seen → satisfaction</text><rect x="210" y="228" width="220" height="64" rx="8" fill="var(--green-soft)" stroke="var(--green)"/><text x="320" y="250" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Users: attention is scarce</text><text x="320" y="268" text-anchor="middle" font-size="9.5" fill="var(--ink)">S → R(t+1) = R(t) + 0.2·[target − R(t)]</text><text x="320" y="284" text-anchor="middle" font-size="9.5" fill="var(--muted)">A(t) = 1000·R(t) = tomorrow's prize</text><path d="M208 260 L90 260 L90 198" fill="none" stroke="var(--green)" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#arrowAAen)"/><text x="152" y="252" text-anchor="middle" font-size="9.5" fill="var(--green)">retention sets the prize</text><text x="320" y="312" text-anchor="middle" font-size="9.5" fill="var(--muted)">messages = content + bids · outcome = positions · payments = money + effort + behavior · retention sets tomorrow's prize</text></svg><figcaption>The feed as a mechanism. Two kinds of bidder on the left pay in different currencies; the ranking function in the middle turns bids into positions; attention on the right decays geometrically with position. The green loop at the bottom is what other auctions lack: what users see today decides whether they return tomorrow, and therefore how big tomorrow's prize is.</figcaption></figure>

Two things to note immediately. First, the mechanism is **three-sided** ([[platform-competition|Stage 11.4]]'s two-sided market plus one more side), and the total quantity of attention is not exogenous — it is a function of last period's satisfaction. **The rules of this auction change the prize in the next one.** Second, the organic bid is behavior. Change one line of the rule and 300 creators change what they make. That is mechanism design's lever, and its responsibility.

### ② Organic ranking as an all-pay auction: dissipation, the long tail and the clickbait threshold

Start with a calculation from [[tournaments|Stage 10.2]]. Three hundred creators compete for 30 organic slots, and the total prize (the revenue share paid out across all slots in one period) is 90 units. If creators are symmetric and information is complete, the classic all-pay result (Baye, Kovenock and de Vries 1996) is that **total effort in equilibrium equals the total prize**: 300 creators burn 0.3 units each on average, expect 0.3 units back, and earn **zero expected profit** — while 270 of them receive nothing at all. The prize did not grow; the cost of chasing it caught up with it. That is “dissipation,” the core conclusion of the Tullock contest, transplanted to content production.

Real creators are asymmetric: some have high \(q\), some high \(b\). Asymmetry **reduces** total dissipation (weak entrants know they will lose and invest less), but it concentrates the prize in very few hands. That is the mechanism of Sherwin Rosen's “The Economics of Superstars” (1981): when one person's output can be copied to everyone at almost zero cost, **a small gap in quality buys an enormous gap in income**. Recommendation makes the curve steeper still. In the demo, the Gini coefficient of creator payouts across 300 creators sails past 0.85.

Now compute the **clickbait threshold**. Differentiate the scoring function with respect to \(c\):

$$
\frac{\partial\, \text{score}}{\partial c} = \sqrt{e}\cdot\left[\, w_e\cdot(1.5b - 0.5q) - w_s\cdot q \,\right]
$$

- **\(w_s = 0\) (pure engagement)**: clickbait pays if and only if \(b > q/3\). A creator of quality 0.9 should go clickbait as soon as their clickbait skill exceeds 0.3 — **almost everyone** clears the bar.
- **\(w_e = w_s = 0.5\)**: the threshold becomes \(b > q\). Only creators whose clickbait skill exceeds their own quality take that road; high-quality creators return to honest content.
- **\(w_s = 0.8\)**: the threshold is \(b > 3q\). Almost nobody qualifies.

That is the Holmström–Milgrom multitask problem ([[optimal-contracts|Stage 10.1]]) in one derivative: **you get what you pay for**. Goodhart's law — “when a measure becomes a target, it ceases to be a good measure” — is not an aphorism here but a first-order condition. Industry's own public narrative confirms it: YouTube switched its optimization target from clicks to watch time in 2012 because paying for clicks produced click-bait; it later added satisfaction surveys because paying for watch time produced padded videos.

The contest also induces three more explicitly strategic behaviors, each an old acquaintance:

- **Engagement pods**: dozens of creators agree to like and comment on each other's posts, inflating \(E\). That is the collusion of [[collusion-cartels|Stage 3.4]] — with the same cartel cheating problem (free riders who collect but never give) and the same enforcement by repeated interaction and expulsion.
- **Bought followers and bots**: purchased likes, robot comments — the Sybil attack of [[dao-sybil|Stage 18.4]] in its Web2 form. The platform's countermeasure is the same: make identity costly (verification, account age, behavioral consistency).
- **Format herding**: last month the algorithm rewarded the “three-second twist,” so this month everyone makes three-second twists. That is the herding of [[case-2008-incentives|Stage 15.3]] and the evolutionary dynamics of [[evolutionary-games|Stage 3.5]]: no one needs to understand the algorithm; successful formats are copied, failing ones die, and the ecosystem converges on the algorithm's current taste — until the algorithm changes and a generation of “species adapted to the old environment” goes extinct at once.

### ③ The three-sided game of advertisers, creators and users: GSP, disclosure and the arithmetic of harvesting

Ad slots are bid for with money, usually under the generalized second-price rule of [[ad-auctions|Stage 6.5]]. A small example: 3 ad slots with 1,000, 850 and 720 impressions; four advertisers bidding 30, 20, 12 and 8 per thousand impressions. Under GSP each slot pays the **next** bid down: slot 1 pays \(20 \times 1.0 = 20\), slot 2 pays \(12 \times 0.85 = 10.2\), slot 3 pays \(8 \times 0.72 = 5.76\), roughly 36 in total. [[case-google-ads|Stage 15.4]] already covered why GSP is not incentive compatible yet earns about what VCG would in its equilibrium. The point here is how ads and organic content **affect each other**.

**First interaction: ad slots crowd out organic slots.** Sell 9 of 30 positions and the organic contest has only 21 prizes — a harsher contest, more concentrated dissipation. The share of sponsored products in Amazon search results has risen year after year, and sellers have taken to calling their ad spend an “Amazon ad tax” (as reported): positions once earned through organic rank now have to be bought. In mechanism terms the platform swapped a behavioral currency for a monetary one. Platform revenue rises, seller costs rise, and the distance between the ranking and “most relevant” rises too.

**Second interaction: disclosure.** [[cheap-talk|Stage 4.4]] showed that a statement carries information only if the speaker would say something different in a different state. A “Sponsored” label is such a statement — and it is credible only if the platform **consistently** separates ads from organic results. Once the label shrinks and the placement looks ever more like an organic result, its information content approaches zero and trust in the entire feed declines with it. Regulators (the FTC's native-advertising guidance in the US, the Digital Services Act's transparency rules for recommender systems in the EU) step in precisely to keep that one sentence credible.

**Third interaction: the arithmetic of harvesting.** Ad load \(a\) is the platform's per-period harvesting intensity. Compare two policies and write the trade-off [[case-google-ads|Stage 15.4]] gestured at as a sum. Suppose revenue each period equals \(a \times\) current attention, and attention's retention rate falls with ad load: 0.95 per period at \(a = 10\%\), 0.80 per period at \(a = 30\%\).

$$
\begin{aligned}
&\text{Ten-period revenue at } a = 10\%\text{:} && 0.1\cdot(1 - 0.95^{10})/0.05 \approx 0.80\\
&\text{Ten-period revenue at } a = 30\%\text{:} && 0.3\cdot(1 - 0.80^{10})/0.20 \approx 1.34\\
&\text{Lifetime revenue:} && a = 10\% \;\rightarrow\; 0.1/0.05 = 2.00;\\
& && a = 30\% \;\rightarrow\; 0.3/0.20 = 1.50
\end{aligned}
$$

**Over a ten-quarter window, harvesting wins. Over the platform's lifetime, restraint wins.** “Trust is a stock” is not a soft phrase; it is a question about the discount factor ([[folk-theorem|Stage 3.1]]). A management team judged on ten quarters will rationally choose 30% — and hand a smaller platform to its successors. The only retaliation available to users is the slow, irreversible kind from [[reputation|Stage 3.3]]: not coming back.

### ④ The algorithm as mechanism and as behavioral lever: hooks, outrage, filter bubbles and four design dials

So far users have been rational: shown good content they stay, shown bad content they leave. The behavioral lens says: not quite.

**Steelman the critics first.** Engagement optimization stands squarely on two well-replicated biases. One is the present bias of [[present-bias|Stage 8.5]]: “one more scroll” has a small reward very close in time, “go to sleep” a large reward far away, and hyperbolic discounting picks the former over and over. The other is variable-ratio reinforcement — pulling to refresh without knowing what will appear is structurally the slot machine's schedule, and [[nudges|Stage 9.4]] explained why it holds people more tightly than fixed rewards. Nir Eyal's Hooked (2014) turned this into a product manager's manual (trigger, action, variable reward, investment); he later wrote a book about how to become “indistractable.” The critics' point is that this is not satisfying preferences but exploiting flaws in them. Someone who says in a survey “I regret scrolling for two hours” yet scrolls for two hours every night — which is their “true” preference? That question surfaced in the nudge debate of [[nudges|Stage 9.4]]; here it sits at the center of product design.

**Then look at outrage as an equilibrium.** Brady and colleagues (2017) found that each additional moral-emotional word in a political tweet raised its retweet count by roughly 20%. Put that fact into the contest of part ②: if outrage raises \(E\), creators best-respond by producing outrage. **The flood of outrage is not the algorithm's conspiracy; it is the contest's equilibrium.** Only changing \(w_e\) and \(w_s\) changes that equilibrium. Asking creators to stop does not.

**Filter bubbles: the evidence is more complicated than the slogan.** Bakshy, Messing and Adamic, publishing in Science in 2015, found that on Facebook the reduction in exposure to cross-cutting content came **more from users' own choices of friends and clicks** than from algorithmic ranking. A set of Meta collaboration studies published in Science and Nature in 2023 (Guess et al., Nyhan et al.) ran randomized experiments switching users to chronological feeds and removing reshares: chronological feeds clearly **reduced time spent**, but over a three-month window the effects on polarization and political knowledge were small or insignificant. The honest conclusion: algorithms do shape what you see, but the strong version of “algorithms build echo chambers” has not been clearly supported, and individual choice has been underrated.

**Four design dials**, each an application of a tool from earlier in the course:

1. **The objective function** ([[optimal-contracts|Stage 10.1]]): from clicks to watch time to satisfaction surveys to long-term retention. Netflix, YouTube and Spotify have all said publicly that they correct short-term engagement with surveys and return behavior. The \(w_s\) slider in the demo is this dial.
2. **Diversity constraints**: “no more than \(k\) consecutive items on one topic” is an allocation constraint added to the mechanism — a little current-period score sacrificed so that the market thickness of [[market-design-principles|Stage 7.4]] is not eaten by a single format.
3. **How creators are paid** ([[public-goods|Stage 12.1]]): the YouTube Partner Program (since 2007) shares roughly 55% of ad revenue with creators — your income tracks your views, and someone else joining does not directly dilute you. TikTok's Creator Fund, announced in 2020, was a **fixed pool**: the pool \(F\) is constant, so when eligible creators grow from \(n\) to \(10n\), each one's share falls from \(F/n\) to \(F/10n\). That is the \(1/n\) logic of [[public-goods|Stage 12.1]]'s public-goods game run in reverse — the more popular the fund, the less worth anyone's effort. Creators' complaints (a few cents per thousand views) were widely reported, and the platform later moved to performance-based programs.
4. **User controls** (the transparent nudges of [[nudges|Stage 9.4]]): a chronological option, “why am I seeing this?” explanations, a switch to turn off personalization. These do not change the contest, but they hand part of the bidding power back to users.

### ⑤ The founder's playbook: how the person writing the ranking function and the person being ranked should each do the math

**If you run a feed.**

First, write the objective as a **mechanism objective**, not a growth objective. Work through two creators from part ①: A (\(q = 0.9\), \(b = 0.3\)) and B (\(q = 0.3\), \(b = 0.9\)), both at full effort \(e = 1\).

<table class="pm"><tr><th></th><th>w_s = 0 (pure engagement)</th><th>w_s = 0.5 (satisfaction-weighted)</th></tr><tr><th>A's best score</th><td>c = 0 → 0.90</td><td class="hl">c = 0 → 0.90</td></tr><tr><th>B's best score</th><td class="hl">c = 1 → 0.15 + 1.35 = 1.50</td><td>c = 1 → 0.75 + 0 = 0.75</td></tr></table>

Under pure engagement, B takes the top slot with clickbait and the quality at the top of the feed is 0.3. With satisfaction weighted in, A takes the top slot, top quality is 0.9, and B discovers that clickbait is only worth 0.75 — his best response drifts back toward honest content. **What you rank on is what you get.** This table should be computed before the first version of the ranking model is written.

Second, pay creators a **revenue share**, not a **fixed pool**. A share ties each creator's income to the attention they bring — incentive compatible; a fixed pool makes every new entrant a negative externality on every incumbent.

Third, draw a **credible** line between ads and organic content ([[cheap-talk|Stage 4.4]]): a fixed label, a fixed placement, published rules. Credibility comes from consistency, not from font size.

Fourth, make long-run retention the **overall evaluation criterion** (the OEC of [[experiments-ab|Stage 16.4]]) rather than current-period time spent. The arithmetic of part ③ says any metric judged over ten quarters will push you toward harvesting.

**If you depend on someone else's feed (creator, seller, app).**

First, **model the contest** ([[tournaments|Stage 10.2]]): how many rivals, what the algorithm rewards, where your cost advantage lies. The all-pay lesson is **never compete where your marginal cost equals the prize** — if you and 300 identical rivals chase 30 slots, expected profit is roughly zero and you are paying with your own time. Find a corner where your \(q\) is high and rivals' \(b\) is low, or change arenas.

Second, **multi-home** ([[platform-competition|Stage 11.4]]): distribute on two or more platforms so that no single algorithm change is fatal. Multi-homing also raises your bargaining power — [[bargaining|Stage 2.5]]'s outside option: if you can leave, the platform's revenue share has to be better.

Third, treat algorithm changes as **rule changes in a repeated game** ([[folk-theorem|Stage 3.1]]). In January 2018 Facebook announced it would prioritize “meaningful social interactions” and reduce distribution for public pages; several publishers that depended on Facebook referrals reported steep traffic declines. The more you won under the old rules, the harder you should ask yourself whether your advantage is content or format.

**The investor's lens.** The platform's take rate on attention and creators' bargaining power are in a tug of war: the easier multi-homing gets (a short video can go to three platforms at once), the better creators' outside options and the harder it is for platforms to cut shares or raise ad load. Two questions to ask of any content platform: what fraction of top creators' income comes from outside the platform (brand deals, subscriptions, merchandise)? And when the platform last changed its payout rules, how many creators left? The first measures the outside option; the second measures how often it is exercised. (Again: a framework, not investment advice.)

### ⑥ The AI era: a flood of content, ad slots inside answers, and agents that scroll on your behalf

Every conclusion above gets amplified or rewritten by AI.

**Generative content pushes marginal cost toward zero.** In an all-pay auction the barrier to entry is production cost; when a video or an article can be generated for pennies, the field grows from 300 to 300,000, dissipation shifts from people burning time to machines burning compute, and the signal-to-noise ratio collapses. The platform's response must return to the question of [[reputation-systems|Stage 17.1]] — **verification**: who is human, who is telling the truth, which passage is original. Expect “verifiable source” to become a third weight in the ranking function alongside \(E\) and \(S\).

**The ad slot moves inside the answer.** When users read one LLM-generated answer instead of scanning ten results, the position auction loses its “position.” [[compute-llm-auctions|Stage 19.3]] takes up LLM ad auctions: the thing being bid for is no longer a box but **the chance to be mentioned in a paragraph** — how to bid, how to disclose, how to keep the answer from being bent by the bid are mechanism-design problems that have not yet converged.

**Personalized persuasion.** [[ai-debias-hypernudge|Stage 19.5]]'s “hypernudge”: a model that reads your state right now can generate, for you alone, the next item most likely to keep you scrolling. Every behavioral lever in part ④ is amplified, and the ethical and regulatory boundaries have to be redrawn to match.

**AI agents consuming the feed for you.** If your assistant reads the news, compares prices and filters content on your behalf, then the **buyer in the attention auction becomes an algorithm** — one that is not hooked by variable rewards, does not share out of outrage, and does not look at ads. To it, “engagement” means only “answered my principal's question.” That forces platforms to push \(w_s\) toward 1 — not out of virtue but because, against an algorithmic buyer, clickbait earns nothing. [[ai-agents-players|Stage 19.1]] models “AI agents as players” formally; for now, keep one conclusion: **when the buyer in an auction stops having behavioral biases, the auction's equilibrium returns to the textbook.**

**Honest limits.** First, writing the content ecosystem as a contest erases culture and creativity — much of the best work was never a best response to any scoring function. Second, many claims that “the attention economy destroyed X” rest on evidence far weaker than their popularity (the filter-bubble literature in part ④ is the example). Third, platforms' true objective functions are only partly public; what we analyzed here is a model, not any company's code. With those limits in view, the framework remains the best tool you have: it computes, and slogans do not.

## @analogy
Picture a night market with 30 stalls and 300 people who want one. The manager charges no rent. Instead, each evening he assigns stalls according to which ones drew the biggest crowds the night before. So everyone has to cook a full night's food and dress their stall before the manager announces the list — and those who miss out have cooked and spent anyway. That is the all-pay auction.

Soon people notice that the manager only counts heads; he never asks whether anyone left satisfied. The loudest barkers with the brightest lights and the most outrageous signs move to the front; the quiet stall with the best food is pushed to the back. Visitors drift toward the noise, take one bite, are disappointed, and come one time fewer next week. The manager, pleased with tonight's headcount, cannot see next week's smaller crowd.

Then the manager does two things. He sells 9 of the 30 stalls outright to the highest-bidding chains — rent set at the second-highest bid — and revenue jumps at once, while the fight for the remaining 21 stalls turns fiercer. And he sets up a fixed-size “good stall fund”: in year one it is split among 100 stallholders, one share each; by year three it is split among 1,000, a tenth of a share each, and nobody bothers cooking for it any more.

Until the day the manager adds a second column beside the headcount — “would you recommend this stall as you leave?” — and weights stalls by it. Barking stops paying, the good food returns to the front row, tonight's headcount dips a little, and next month more people come. **The market did not change. The single line of rules that assigns stalls did** — and that is what this whole lesson wants you to see.

## @misconceptions
- **“A recommendation algorithm just shows users what they want — where is the ‘auction’?”** — The algorithm scores and sorts content; the scores are set by creators' behavior (effort, clickbait, format) and advertisers' money; higher positions get more attention. That is exactly the structure of a position auction ([[ad-auctions|Stage 6.5]]). The only differences are that organic content bids with cost rather than cash, and that losers pay too — it is an all-pay auction, not an ordinary one.
- **“Clickbait is a sign of low-quality creators; the platform should just police it.”** — Clickbait is the best response to the scoring function: with \(w_s = 0\), any creator with \(b > q/3\) raises their score by going clickbait. It is the textbook case of [[optimal-contracts|Stage 10.1]]'s multitask problem — pay for the measurable metric and unmeasured quality is abandoned. Lecturing creators does not move the equilibrium; changing the weights does.
- **“It's settled: algorithms lock people in echo chambers.”** — The evidence is more complicated than the slogan. Bakshy et al. (2015) found that reduced exposure to cross-cutting content came more from users' own choices; the 2023 Meta randomized experiments found chronological feeds reduced time spent but had small short-run effects on polarization. Algorithms shape what you see, but the strong echo-chamber claim has not been clearly supported.
- **“A fixed creator fund is fairer than ad revenue sharing because it guarantees money is paid out.”** — A fixed pool \(F\) split among \(n\) eligible creators pays \(F/n\) each; more creators means less for everyone — [[public-goods|Stage 12.1]]'s \(1/n\) logic. Revenue sharing lets each creator's income track the attention they bring, undiluted by others joining. A fixed pool guarantees money gets paid; it does not guarantee anyone works for it.
- **“Selling more ad slots always earns more; at worst you lose a little user experience.”** — Ad load raises current revenue and lowers retention, and retention sets next period's total attention. With the lesson's numbers, \(a = 30\%\) earns 1.34 over ten periods against 0.80 for \(a = 10\%\), but only 1.50 against 2.00 over a lifetime. Harvesting is not “a bit more money for a bit less experience”; it is spending future revenue early (the discounting problem of [[folk-theorem|Stage 3.1]]).

## @quiz
1. Why is the competition for organic ranking an “all-pay auction” rather than an ordinary auction?
   - [ ] Because creators must post a deposit with the platform
   - [x] Because the cost of producing content is sunk at publication and is paid whatever the final rank
   - [ ] Because every creator's bid is publicly visible
   - [ ] Because the platform pays all ad revenue to creators
   > An all-pay auction is defined by **losers paying their bids too**. A creator's bid is the cost of producing content and catering to the algorithm; once published, it is unrecoverable whether the piece ranks first or thousandth. That is the same structure as [[tournaments|Stage 10.2]]'s tournaments and [[rent-seeking|Stage 12.4]]'s Tullock contest, which is why total effort tends toward the total prize.

2. The score is \(\sqrt{e}\cdot[w_e\cdot E + w_s\cdot S]\) with \(E = q(1 - 0.5c) + 1.5bc\) and \(S = q(1 - c)\). When \(w_e = w_s = 0.5\), raising the clickbait share \(c\) increases a creator's score if and only if:
   - [ ] \(b > q/3\)
   - [ ] \(b > 3q\)
   - [x] \(b > q\)
   - [ ] It increases for any \(b\)
   > Differentiate: \(\partial\,\text{score}/\partial c = \sqrt{e}\cdot[w_e(1.5b - 0.5q) - w_s\cdot q]\). With \(w_e = w_s = 0.5\) this is \(0.75b - 0.25q - 0.5q = 0.75(b - q)\), positive iff **\(b > q\)**. At \(w_s = 0\) the threshold is \(b > q/3\); at \(w_s = 0.8\) it is \(b > 3q\) — the weights are the clickbait switch.

3. Revenue per period \(=\) ad load \(a \times\) current attention; attention retention is 0.95 per period at \(a = 10\%\) and 0.80 at \(a = 30\%\). Which statement is correct?
   - [x] Lifetime revenue: \(a = 10\%\) gives 2.0, above \(a = 30\%\)'s 1.5; but over ten periods \(a = 30\%\) earns more
   - [ ] \(a = 30\%\) earns more over any time window
   - [ ] \(a = 10\%\) earns more over any time window
   - [ ] Both earn the same over a lifetime
   > Geometric series: \(0.1/(1 - 0.95) = 2.0\) versus \(0.3/(1 - 0.8) = 1.5\). Ten periods: \(0.1\cdot(1 - 0.95^{10})/0.05 \approx 0.80\) versus \(0.3\cdot(1 - 0.8^{10})/0.2 \approx 1.34\). **Harvesting wins the short window, restraint wins the long one** — the evaluation horizon decides which a management team picks ([[case-google-ads|Stage 15.4]]'s ad-load trade-off).

4. A creator fund pays a fixed 1,000,000 per month. Eligible creators grow from 10,000 to 100,000. Split by views, what happens to a typical creator's monthly payout?
   - [ ] Unchanged, because the fund's total is unchanged
   - [x] Falls from about 100 to about 10
   - [ ] Rises, because the platform is more popular
   - [ ] Rises tenfold, because total views rose
   > A fixed pool \(F\) split among \(n\): \(1{,}000{,}000/10{,}000 = 100\); \(1{,}000{,}000/100{,}000 = 10\). That is the **\(1/n\)** logic of [[public-goods|Stage 12.1]] — the more popular the fund, the less anyone should work for it. Revenue sharing avoids this because each creator's income tracks the attention they personally bring.

5. If users' feeds are increasingly browsed and filtered by AI agents on their behalf, what pressure does that most plausibly put on the platform's scoring weights?
   - [ ] \(w_e\) rises, because algorithmic buyers are more easily lured by clickbait
   - [ ] The weights stop mattering, because agents do not look at content
   - [x] \(w_s\) rises, because algorithmic buyers are not driven by variable rewards or outrage, so clickbait earns nothing from them
   - [ ] Ad load can rise without limit, because agents do not mind ads
   > An algorithmic buyer has no present bias, is not hooked by variable-ratio rewards and does not reshare out of outrage — **the entire path by which clickbait raises \(E\) fails against it**; it gives feedback only on whether its principal's question was answered. To keep such buyers, platforms must shift weight toward satisfaction. [[ai-agents-players|Stage 19.1]] models “AI agents as players” formally.

## @further
- [Nobel Prize 2016: Bengt Holmström — the official account of the multitask incentive problem (“you get what you pay for”)](https://www.nobelprize.org/prizes/economic-sciences/2016/holmstrom/facts/)
- [Bakshy, Messing & Adamic (2015), “Exposure to ideologically diverse news and opinion on Facebook”, Science — where the filter-bubble evidence starts](https://www.science.org/doi/10.1126/science.aaa1160)
- [Guess et al. (2023), “How do social media feed algorithms affect attitudes and behavior in an election campaign?”, Science — the randomized chronological-feed experiment](https://www.science.org/doi/10.1126/science.abp9364)
- [Brady et al. (2017), “Emotion shapes the diffusion of moralized content in social networks”, PNAS — moral-emotional words and retweets](https://www.pnas.org/doi/10.1073/pnas.1618923114)
- [Sherwin Rosen (1981), “The Economics of Superstars”, American Economic Review — why small gaps in quality produce huge gaps in income](https://www.jstor.org/stable/1803469)
