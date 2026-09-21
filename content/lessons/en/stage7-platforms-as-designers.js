export default {
  id: "platforms-as-designers",
  stage: 7,
  order: 5,
  title: "Platforms as Market Designers: Uber, Airbnb & the Cold Start",
  difficulty: "core",
  prereqs: ["market-design-principles"],

  oneLiner:
    "Uber owns no cars, Airbnb owns no rooms, eBay owns no inventory. What they sell is **rules**: who may enter, what information is shown, how matches are made, how prices form, and who settles a dispute. Every platform is a market designer, whether or not it knows it — and every platform must first survive the same trap: no buyers without sellers, no sellers without buyers. This lesson writes the cold start as a coordination game with numbers, locates the **tipping point**, shows why density rather than headcount gets you across it and which side to subsidize with how much, then translates Uber's surge pricing, Airbnb's double-blind reviews and Amazon's Buy Box into design choices — and ends with a design sheet a founder can actually compute.",

  intuition: `
San Francisco, 2009. Two people cannot get a taxi on a snowy night and decide to build an app where “you press a button and a car comes.” A decade later the company completes roughly twenty million trips a day worldwide without owning a single car or employing a single driver. What, exactly, does it produce?

It produces **a market**. Who may drive (background checks, vehicle age); what a rider sees (estimated arrival, price, driver rating); who is matched with whom (an algorithm dispatches — drivers cannot pick riders); how the price is set (by the platform, rising at peak, no haggling); who settles a dispute (support staff, not a court). Each of those five questions is one of the market-design questions of Stage 7.4 — thickness, congestion, safety. Uber simply happened to hard-code the answers in software. Airbnb, eBay, Taobao, Amazon Marketplace, the App Store, LinkedIn, DoorDash: all the same. **A platform is not a middleman. A platform is a market's legislature.**

That puts a founder in a strange position. You think you are building a product; you are actually designing a game whose players are tens of thousands of self-interested people, and every rule you write will be *played*. Ratings get gamed, rankings get bought, prices get renegotiated in private chats, subsidies get farmed. Stage 5.1 defined mechanism design as “fix the goal first, then build rules so that self-interested people, in equilibrium, deliver the goal as a by-product.” Platforms are that sentence practised at the largest commercial scale in history.

Before any of that, though, a platform must clear a hurdle that every market faces and that platforms face with unusual cruelty: the **cold start**. Buyers stay away because there are no sellers; sellers stay away because there are no buyers. That is not a proverb — it is the two-sided version of the coordination games of Stage 2.2 and Stage 2.4. There are two equilibria, a ghost town and a boomtown, separated by a tipping point nobody wants to cross first. Here we **compute** it: given what one extra seller is worth to a buyer, what one extra buyer is worth to a seller, and each side's cost of participating, we can say how many of each must be present before anyone shows up. The answer contains a counter-intuitive fact: **what decides success is density, not headcount**. A hundred drivers spread across ten cities is zero markets; a hundred drivers in one city is a market. That is why Uber went city by city, Facebook campus by campus, and Amazon started with books.

Once across the tipping point, the design work truly begins. Surge pricing uses price as a thickness tool and gets punished for being unfair (the framing effects of Stage 8.3). Dispatch versus grab-an-order is the old centralized-versus-decentralized matching question. Rating systems look objective and are systematically biased: the satisfied say nothing and the dissatisfied simply leave. Sellers, given the chance, will say “let's take this off the platform,” and the platform must plug that leak with escrow, communication gating and price. Each gets a whole lesson in Stage 17; here we put them on one map.

Finally, honesty. A platform's design power is a power that can be abused (self-preferencing, opaque ranking); the “supply side” of gig markets is made of people (Stage 17.4); and we must take seriously an objection that undercuts the whole lesson — **perhaps the winners were never designed at all, and are simply the lucky tickets in a network-effect lottery.** We will state that objection as strongly as we can before answering it.

**In this lesson we break it into six pieces:**

- **① Every platform is a market designer: Uber, Airbnb, eBay and Amazon as five design choices**
- **② The cold start is a coordination game: the threshold model, the tipping point, and six ways across**
- **③ Pricing and matching as design: surge, take rates, dispatch and ranking**
- **④ Engineering trust and safety: review biases, dispute courts and disintermediation**
- **⑤ The founder's design sheet: the arithmetic of a local-services marketplace, and what survives AI**
- **⑥ Honest limits: platform power, gig labor, and the “winners are lottery tickets” objection**
`,

  mechanics: `
### ① Every platform is a market designer: Uber, Airbnb, eBay and Amazon as five design choices

Any market — a bazaar, a stock exchange, a ride-hailing app — must answer five questions. Keep them as a form and fill it in for every platform you meet:

- **Entry**: who may sell, who may buy? (background checks, deposits, verified identity, invitations)
- **Information**: what does each side see before committing? (price, ratings, location, who the counterparty is)
- **Matching**: who trades with whom, and who decides? (search, algorithmic dispatch, auction, ranking)
- **Pricing**: how does the price form? (platform-set, seller-set, bidding, negotiation)
- **Enforcement**: what happens when things go wrong? (escrow, insurance, arbitration, expulsion)

Fill it in for **Uber**. Entry: drivers are screened, cars must qualify; riders need only a card. Information: riders see an ETA and an upfront price; historically drivers accepting a request **could not see the destination** — a rule against cherry-picking that Uber only began relaxing in parts of the United States in 2022. Matching: **centralized algorithmic dispatch** — like deferred acceptance in Stage 7.1, it takes “who gets whom” out of participants' hands. Pricing: the platform sets it, **surge pricing** raises it when demand spikes, and riders cannot bargain — the no-haggling rule is itself **congestion control**, since Stage 7.4 taught that congestion arises when each transaction eats too much time, and bargaining is the slowest step of all. Enforcement: two-way ratings, with drivers below a threshold deactivated — the reputation mechanism of Stage 3.3 compiled into code.

Now **Airbnb**. Entry: hosts upload identity documents and photos; guests verify identity. Information: search ranking determines which listings are seen at all — and ranking *is* allocation (Andrey Fradkin's 2017 study showed that a large share of Airbnb inquiries fail because hosts decline or the listing is already booked, and that better ranking plus instant booking materially raises the match rate). Matching: originally request-and-approve, a two-sided consent rule; later **Instant Book**, trading some of the host's right to choose for speed. Pricing: hosts set prices, the platform suggests them. Enforcement: since July 2014 reviews are **submitted simultaneously and revealed simultaneously**; before that a host could read what the guest wrote before writing, and mutual praise became the norm. This is a mechanism patch aimed squarely at **reciprocity** (Stage 9.2).

**eBay** began with auctions (the English auction of Stage 6.1 plus proxy bidding) and by the 2010s had shifted most trade to posted prices. Einav, Farronato, Levin and Sundaresan documented the shift in 2018: as goods standardized and buyers' time grew dearer, the auction's price-discovery service stopped being worth the wait. **Amazon Marketplace**: dozens of sellers offer the same item, and an algorithm picks which one sits beside the “Add to Cart” button — the **Buy Box**. That is an allocation mechanism, like the ad slot of Stage 6.5, except it takes no bids and looks at price, delivery and ratings instead. **The App Store**: strict entry (review), strong enforcement (removal), allocation by charts and search. **LinkedIn**: a résumé tool first, a network second.

See the pattern: **each platform has filled the five cells, and every entry is the choice of an equilibrium** that determines how tens of thousands of participants will play. Now to the earliest and deadliest question.

### ② The cold start is a coordination game: the threshold model, the tipping point, and six ways across

Write the game. Two kinds of players: buyers (riders, guests) and sellers (drivers, hosts). Each chooses to join or not. The value of joining depends on how many are on the **other** side:

$$ Buyer's net utility from joining: U_b = a_b · S − c_b
$$ Seller's net utility from joining: U_s = a_s · B · (1 − t) − c_s

S is the number of sellers, B the number of buyers, a is “what one more person on the other side is worth to me,” c is the cost of participating (learning, deposits, time), and t is the platform's take rate. Put numbers in. A rider gets roughly 0.15 yuan per week of expected value from each available driver (more drivers, shorter waits) and finds the app worth 2 yuan a week of hassle; then **S ≥ 2 / 0.15 ≈ 14** — a city needs at least 14 active drivers before riders bother to install. A driver expects 0.5 yuan per week of gross revenue from each active rider; the platform takes 15%, leaving 0.425; being online costs 60 yuan a week (fuel, idle time); then **B ≥ 60 / 0.425 ≈ 142** — at least 142 active riders before drivers log on.

That is the **threshold model**, and it has two stable equilibria: S = 0 and B = 0 (nobody comes, because nobody is there), and both sides joining in large numbers. Between them sits a **tipping point**. Once sellers exceed 14 and buyers exceed 142, positive feedback ignites — more sellers draw more buyers, more buyers draw more sellers. Below it, every week someone leaves because “there's nobody on the other side,” and the market slides back to the ghost town. This is exactly the stag hunt of Stage 2.4: joining together is best for everyone, but you only dare join if you believe the others will. Caillaud and Jullien formalized it in 2003 in “Chicken & Egg: Competition among Intermediation Service Providers”; Rochet and Tirole, in “Platform Competition in Two-Sided Markets” the same year, added that a platform chooses not just a price **level** but a price **structure** — which side pays and which side is paid (Stage 11.4 goes deep on both papers).

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowPADen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--muted)"/></marker></defs><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Two best-response curves of a two-sided market: three crossings, one tipping point</text><line x1="70" y1="250" x2="610" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="70" y1="250" x2="70" y2="40" stroke="var(--line)" stroke-width="1.5"/><text x="610" y="270" text-anchor="end" font-size="11" fill="var(--muted)">Sellers S →</text><text x="40" y="50" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 40 50)">Buyers B →</text><path d="M70,248 C160,246 200,215 230,170 C260,125 330,68 560,65" fill="none" stroke="var(--blue)" stroke-width="2.5"/><path d="M72,250 C72,205 90,185 230,170 C420,150 560,140 560,60" fill="none" stroke="var(--orange)" stroke-width="2.5"/><line x1="230" y1="170" x2="230" y2="250" stroke="var(--line)" stroke-width="1" stroke-dasharray="4 3"/><line x1="70" y1="170" x2="230" y2="170" stroke="var(--line)" stroke-width="1" stroke-dasharray="4 3"/><text x="230" y="264" text-anchor="middle" font-size="10.5" fill="var(--muted)">S*</text><text x="60" y="174" text-anchor="end" font-size="10.5" fill="var(--muted)">B*</text><path d="M175,205 L120,232" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowPADen)"/><path d="M290,138 L400,96" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowPADen)"/><text x="112" y="215" text-anchor="middle" font-size="10" fill="var(--muted)">slides back</text><text x="352" y="128" text-anchor="middle" font-size="10" fill="var(--muted)">feedback takes off</text><circle cx="70" cy="250" r="8" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="84" y="240" text-anchor="start" font-size="11" font-weight="700" fill="var(--red)">Ghost town (stable)</text><circle cx="230" cy="170" r="8" fill="var(--surface-2)" stroke="var(--orange-ink)" stroke-width="2.5" stroke-dasharray="3 2"/><text x="244" y="186" text-anchor="start" font-size="11" font-weight="700" fill="var(--orange-ink)">Tipping point (unstable)</text><circle cx="560" cy="65" r="9" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/><text x="546" y="52" text-anchor="end" font-size="11" font-weight="700" fill="var(--green)">Boomtown (stable)</text><rect x="380" y="200" width="220" height="42" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><line x1="390" y1="214" x2="412" y2="214" stroke="var(--blue)" stroke-width="2.5"/><text x="418" y="218" font-size="10.5" fill="var(--ink)">Buyers' best response B(S)</text><line x1="390" y1="232" x2="412" y2="232" stroke="var(--orange)" stroke-width="2.5"/><text x="418" y="236" font-size="10.5" fill="var(--ink)">Sellers' best response S(B)</text></svg><figcaption>Sellers on the horizontal axis, buyers on the vertical. Blue: given S sellers, how many buyers are willing to join. Teal: given B buyers, how many sellers are willing to join. The two S-shaped curves cross three times: the ghost town and the boomtown are stable, the tipping point (S*, B*) between them is unstable — a little short and you slide back, a little past and you take off. A cold start is the job of pushing the market past that point with the least money.</figcaption></figure>

**Why density, not headcount.** Suppose your budget buys 100 drivers. Spread across ten cities, that is 10 per city — every city below the threshold of 14. No city's riders install the app, all 100 drivers sit idle every week, and they churn. Concentrate them in one city and 100 is far above 14: riders come, drivers get trips, the market sustains itself, and next year you copy it. **Same total spend: zero markets in one case, one market in the other.** The threshold counts the other side *at the same time, place and category*, which is why Uber opened one city at a time (only San Francisco in 2010), Facebook one campus at a time (only Harvard in 2004), and Amazon sold only books in 1995.

Now the ways across, each a change to the payoff matrix:

- **Subsidize the harder side.** In the example the sellers' threshold (142 buyers) is far more distant than the buyers' (14 sellers): sellers are the hard side. Guarantee each new driver 60 yuan a week for 8 weeks and you have temporarily pushed c_s to zero, so U_s ≥ 0 even at B = 0. This is Caillaud and Jullien's “**divide and conquer**”: subsidize one side to bring it in, then earn it back from the other (the “subsidy side” and “money side” of Stage 11.4).
- **Constrain geography or category.** As above — squeeze a limited headcount into a cell small enough that local density clears the line.
- **Single-player mode, or the tool first.** Give buyers a standalone value u0 that does not depend on sellers: U_b = u0 + a_b · S − c_b. If u0 > c_b, buyers arrive with zero sellers, and sellers follow the buyers. Chris Dixon's 2015 phrase was “**come for the tool, stay for the network**”: Instagram was a filter app first, LinkedIn a résumé, Delicious a bookmarking tool.
- **Fake supply (all as reported, stated plainly).** Early Reddit's front page was filled by the founders posting under fake accounts, as Steve Huffman later acknowledged. Airbnb was reported to have cross-posted listings to Craigslist and emailed Craigslist hosts to recruit them. PayPal reportedly built a bot that bought items on eBay and insisted on paying with PayPal, forcing sellers to open accounts. All three **artificially lift S above S* until the real feedback loop catches**. This road has ethical and legal edges; we state only its game logic.
- **Attack a focal point first.** Pick a place where everyone already is — a campus, a trade show, a forum — so “everyone will be there” becomes the shared expectation of Stage 2.2; expectation itself is fuel.
- **Borrow someone else's network.** Live inside an existing platform (a WeChat mini-program, the Shopify app store) and rent the other side, ceding some control.

### ③ Pricing and matching as design: surge, take rates, dispatch and ranking

Past the tipping point, a platform faces the two standing problems of Stage 7.4 daily: is the market **thick** enough, and is it **congested**? Price and matching rules are its two hands.

**Surge pricing is a thickness tool.** A concert lets out, a thousand people request rides at once, a hundred drivers are nearby. Without a price change, waits stretch to half an hour and many get no car at all. At 1.8× some riders take the subway (demand is filtered) and drivers from adjacent neighborhoods are pulled in (supply is thickened). Hall, Kendrick and Nosko's 2015 Uber case study gives a natural pair: when a New York concert ended in March 2015, surge rose and the completion rate stayed high; on New Year's Eve 2014 the surge system failed for roughly half an hour, and without the price signal completion collapsed and waits soared. Chen and Sheldon (2016), using driver data, found that during surge drivers **drive more rather than quitting early** — the opposite of the “hit the daily target and go home” story from early taxi studies — so price really pulls supply. From the standpoint of Stage 7.4, then, surge is right. But it walks straight into the framing effect of Stage 8.3: “1.8× the base fare” and “tonight's price is X” describe the same thing and feel completely different, and a price increase during a blizzard reads as profiteering. Stage 17.2 is devoted to this collision of efficiency and perceived fairness.

**The take rate is a choice of price structure.** How much the platform takes from which side sets each side's net utility, and therefore which side churns first. In the model above, raising t from 15% to 25% cuts a driver's net from 0.425 to 0.375 per rider and lifts the seller threshold from 142 to 160 buyers — the higher the take, the harder to stay above the thickness line. This is why so many platforms charge the hard side almost nothing (Stage 11.4).

**Dispatch or grab: centralized matching versus decentralized choice.** Around 2013 the early Chinese ride-hailing apps mostly used “grab an order”: a request was broadcast to nearby drivers and whoever tapped first got it. It felt fair, and it manufactured the congestion of Stage 7.4 — drivers watched their screens while driving, and long or short trips went unclaimed. DiDi and Uber both moved to **centralized dispatch**: the algorithm assigns by distance, direction and history, the driver's freedom shrinks to accept-or-decline, and decline rates feed back into future assignments. It is the residents-and-hospitals lesson of Stage 7.1 again: decentralized choice congests at scale; a central algorithm buys speed with a slice of choice. Lyft, DiDi and Uber sit at different points on the same curve of how much information and refusal right to give drivers.

**Batching is another congestion tool.** Uber Pool puts riders headed the same way into one car; DoorDash hands several orders from one restaurant to one courier. The point is not fuel but to **bundle several matches into one decision**, raising completed trades per unit of driver time; the rider's wait and detour are compensated with a discount.

**Ranking is allocation.** Search Airbnb for “Tokyo, two nights, two guests” and thousands of listings return; you look at the first twenty. The ranking algorithm decided which twenty hosts “receive” this guest — and Fradkin's 2017 paper treats Airbnb search as exactly that, a matching mechanism, estimating how much a ranking that better predicts host acceptance would cut failed inquiries. Amazon's Buy Box, the App Store's charts, a short-video feed: all the same species, **allocation without an auction**; the ad auction of Stage 6.5 is a layer of bidding on the same slot. Stage 17.3 recasts attention allocation as an auction and asks who is bidding.

### ④ Engineering trust and safety: review biases, dispute courts and disintermediation

Roth's third principle is **safety**: do participants dare to bid, trade and review honestly? Trade between strangers is the lemons market of Stage 4.2 — the guest cannot tell whether the photos flatter, the host whether the guest will throw a party. The trust stack usually has five layers: **identity verification** (shrinking the type space), **escrow** (money sits with the platform until delivery — deleting the payoff to defecting in a one-shot game), **insurance** (Airbnb's host guarantee moves tail risk from individuals to the platform), **reviews** (the reputation of Stage 3.3), and **dispute resolution** (the platform as its own court).

Reviews look the most objective and are the most biased. Nosko and Tadelis, in “The Limits of Reputation in Platform Markets” (2015), studying eBay, named the phenomenon the “**sound of silence**”: buyers who have a bad experience mostly do not leave a negative — they leave **no review and quit the platform**. As a result nearly every seller shows 99%-plus positive feedback and the score stops discriminating. Their fix, “effective percent positive” = positives ÷ **all transactions** (not ÷ reviews), treats silence as a signal; a field experiment re-ranking search by it raised buyer retention. Airbnb's problem was **reciprocity**: each side could see what the other had written first, so praise was traded for praise. Fradkin, Grewal and Holtz (2021) studied the 2014 switch to simultaneous reveal experimentally: reciprocity fell, yet ratings stayed inflated — and users induced to review who otherwise would not have gave noticeably lower scores, showing that **the non-reviewers are precisely those with worse experiences**. A rating is a sample filtered by who chose to speak; read the gaps before the stars. Stage 17.1 designs the whole reputation system.

The last hole is **disintermediation**: host and guest exchange phone numbers — “next time book with me directly and skip the fee.” For the pair, colluding against the platform is a shared interest. The platform's three moves all change the payoffs. **Escrow and insurance apply only on-platform** (if an off-platform deal goes wrong nobody helps — the risk cost of leaking rises). **Gate communication until commitment** (Airbnb hides phone numbers and exact addresses until booking; Upwork charges a conversion fee for taking a client off the platform). **Cut the take on repeat business** (make staying cheaper than the gain from leaving). A rough calculation: on a 300-yuan job with a 15% take, leaking saves 45 yuan; as long as the protection and time saved by trading on-platform are worth more than 45 yuan to the pair, leaking is not an equilibrium. Designing a trust stack is designing that inequality.

### ⑤ The founder's design sheet: the arithmetic of a local-services marketplace, and what survives AI

Compress the four sections into one sheet. Before launch a founder fills six cells, each with a number (the figures are **illustrative**, not investment advice):

1. **The constrained launch market**: one city, ten categories (cleaning, repairs, moving...).
2. **Which side to subsidize, and the budget**: suppose your data says buyer conversion on a search only exceeds 20% once a category has about **15 providers able to take the job** (fewer, and results look too thin — buyers glance and leave). Ten categories × 15 = **150 providers**. Sales and onboarding cost about 600 yuan per provider: 90,000. Add a guaranteed floor of 400 yuan per week for 8 weeks (pushing c_s to zero): 150 × 400 × 8 = 480,000. **Seed budget roughly 570,000 yuan.**
3. **Matching rule**: search plus ranking (services are non-standard, so let buyers choose); reserve dispatch for high-frequency categories like rides and delivery.
4. **Pricing rule and take rate**: providers set prices, platform takes 15%. Average order 300 yuan, so 45 yuan of revenue per match.
5. **Trust stack**: verified identity + escrow + double-blind reviews + arbitration; effective percent positive, not percent positive, feeds the ranking.
6. **Metrics**: Roth's three from Stage 7.4 — thickness (available providers seen per search), congestion (time from search to booking), safety (dispute rate, disintermediation rate).

**Payback arithmetic**: 570,000 ÷ 45 per match ≈ 12,700 matches. If, past the tipping point, the city settles at 1,500 matches a week, payback takes about 8.5 weeks; at 300 a week it takes 42. Match density in the *first* city decides whether the company lives to see a second. The simulator lets you turn exactly these dials.

**What survives AI.** Two shifts are underway. First, **AI agents become participants**: a buyer's agent queries every seller in seconds; search costs collapse. One of a platform's most valuable levers — ranking, i.e. deciding who is seen — loses much of its power, because an agent does not look at the top twenty; it looks at everything (Stage 19.6 asks how first-principles founder strategy changes after the collapse of information asymmetry; Stage 17.3 asks what is auctioned when attention is no longer scarce). Second, **agent-to-agent markets**: compute, data and API calls trade between machines, cold starts can be seeded programmatically in an instant — and Sybil attacks (Stage 18.4) become nearly free, so “fake supply” goes from grey tactic to default threat. What remains of platform value concentrates in the parts of ② to ④ that **do not depend on search costs**: identity and escrow (who stands behind the trade), thickness (liquidity itself), standardization (contracts an agent can read), and dispute resolution. AI erodes the *information* intermediary, not the *trust* or *liquidity* intermediary.

### ⑥ Honest limits: platform power, gig labor, and the “winners are lottery tickets” objection

**Platform power gets abused.** Ranking is an allocation mechanism and a lever of power: Amazon is both the market and its largest seller; Google is both the search engine and a price-comparison service inside its own results. The European Commission fined Google roughly 2.4 billion euros in 2017 for self-preferencing in Google Shopping (upheld on final appeal in 2024), accepted Amazon's commitments in 2022 over the Buy Box and Prime eligibility, and the Digital Markets Act of 2022 flatly bans self-preferencing by “gatekeepers.” Opaque ranking means participants cannot verify how they are treated — while mechanism design (Stage 5.1) starts from rules known to those who play them.

**The supply side is people.** What Stage 7.4 calls thickness is, on a ride-hailing platform, “driver hours online,” and bonuses, leaderboards and algorithmic dispatch are tools for managing real human labor. Stage 17.4 analyzes this seriously with the contract and tournament theory of Stage 10.1 and Stage 10.2. One reminder: writing U_s as a number does not make the person behind it a number.

**Perhaps the winners were never designed.** State the objection at full strength. Network effects mean increasing returns; increasing returns mean **path dependence**. Brian Arthur's 1989 model shows that in such markets small early random shocks get amplified into permanent leads, and the eventual winner need not be the better product. Look at the record: Sidecar pioneered peer-to-peer ride-sharing in 2012 and lost to the better-funded Uber and Lyft; Friendster preceded MySpace, which preceded Facebook. Every winner has a retrospective story about design wisdom, but we never observe the counterfactual and we hear only from winners (survivorship bias). On this view platform markets are a lottery, and “design” is the winner's after-the-fact narrative.

Three replies. First, the objection **relies on** this lesson's model: path dependence exists because tipping points exist — and where the tipping point sits, and how much budget pushes a market past it, is designable and computable. The odds of a lottery ticket can be engineered. Second, many “winners” later lost through identifiable design failures: MySpace drowned in spam and congestion, early eBay survived a flood of counterfeits thanks to its feedback system, Friendster died of slow page loads — pure congestion. **Crossing the tipping point buys a ticket in; thickness, congestion and safety must be re-won every day.** Third, concede what the objection gets right: capital and timing may weigh more than any single rule. So the right use of this lesson is not “design guarantees victory” but “**given the same capital and timing, design decides whether you burn the money above the threshold or below it**.” That is all an honest market designer can promise.
`,

  demo: "cold-start-simulator",

  analogy: `
Imagine opening a weekend market in a new town. The first weekend, the stallholders ask, “Will anyone come to buy?” and the shoppers ask, “Is there anything to buy?” Both sides wait for the other, and the square stays empty. That is the world to the left of the tipping point.

You have two options. One: put two stalls in each of ten neighborhoods across town. Residents walk past, see two stalls, find nothing worth browsing, and move on; the stallholders sit all day without a sale and do not return next week. Two: pack all twenty stalls into a single street. People walking by see twenty stalls, stop, browse, buy; the stallholders make money, come back next week, and bring friends. The twenty stalls did not change. **The density did.** That is the whole reason Uber only did San Francisco and Facebook only did Harvard.

Once the first street is alive, your real job begins: who may set up a stall (entry), how the stalls are arranged (ranking is allocation), whether to raise stall fees on rainy days (surge pricing), whom a cheated shopper turns to (arbitration), what to do when a stallholder and a shopper swap numbers to trade privately next time (disintermediation). You are not “running a market” — you are writing rules for a few hundred self-interested people who will use every loophole. For each rule of that street, a platform in this lesson enforces it in software.
`,

  misconceptions: [
    "**“A cold start just means spending money on users until you have enough of them.”** — The threshold counts the other side *at the same time, in the same place, in the same category*, not in total. A hundred drivers spread over ten cities may start zero markets; the same hundred in one city is enough. The key variable of a cold start is **density**; budget is only one way to buy it.",
    "**“Subsidize both sides — it's fair and faster.”** — The two sides' thresholds are usually wildly different (14 sellers versus 142 buyers in the example). Concentrate the subsidy on the hard side, push its participation cost temporarily to zero, and let the other side follow on its own — Caillaud and Jullien's “divide and conquer.” Subsidizing both merely spreads the same budget thinner and invites farming.",
    "**“Surge pricing is just profiteering when demand is high.”** — The evidence in Hall–Kendrick–Nosko (2015) and Chen–Sheldon (2016) shows surge pulls drivers into high-demand zones and filters out non-urgent trips: it is first of all a **thickness tool**. But “efficient” and “perceived as fair” are different things (Stage 8.3), and platforms constantly compromise between them — the subject of Stage 17.2.",
    "**“A 99% positive rating means this seller has almost no problems.”** — Nosko and Tadelis's “sound of silence”: dissatisfied buyers mostly leave no review and quit, so nearly every eBay seller sits above 99% and the score stops discriminating. The better metric is positives ÷ all transactions — treating silence as a signal. Read the gaps before the stars.",
    "**“Platforms own no assets, so they're just asset-light middlemen.”** — What a platform owns is **the rules**: entry, information, matching, pricing, enforcement. Each of those five choices shifts the equilibrium for tens of thousands of people — that is a market designer's power, and it is why self-preferencing and opaque ranking are antitrust problems, and why the incentive design of gig work (Stage 17.4) is a labor question, not a technicality.",
  ],

  quiz: [
    {
      q: "A buyer's net utility from joining is U_b = a_b · S − c_b with a_b = 0.15 and c_b = 2; a seller's is U_s = a_s · B · (1 − t) − c_s with a_s = 0.5, t = 15%, c_s = 60. Roughly how many sellers and buyers does the market need to sustain itself?",
      options: [
        "About 14 sellers and about 142 buyers",
        "About 30 sellers and about 120 buyers",
        "About 14 sellers and about 120 buyers",
        "About 2 sellers and about 60 buyers",
      ],
      answer: 0,
      explain: "Buyer threshold: S ≥ c_b / a_b = 2 / 0.15 ≈ **13.3**, so about 14 sellers. Seller threshold: B ≥ c_s / (a_s · (1 − t)) = 60 / (0.5 × 0.85) = 60 / 0.425 ≈ **141.2**, so about 142 buyers. The higher the take rate t, the farther away the seller threshold.",
    },
    {
      q: "A platform can afford to recruit 100 providers. Buyers only join once a city has at least 14 providers able to take a job. Which plan is most likely to start at least one self-sustaining market?",
      options: [
        "Spread across 10 cities, 10 per city, all at once",
        "Spread across 8 cities, 12 or 13 per city, plus a small subsidy on both sides",
        "Put all 100 in one city",
        "Spread across 20 cities, 5 per city, backed by advertising",
      ],
      answer: 2,
      explain: "The threshold is a per-city density. Ten or five per city are below 14, so no city tips; 12 or 13 per city looks close but is still below the line — a little short is zero, which is exactly the cruelty of a tipping point. One city with 100 ≫ 14 takes off, and is then copied. **Density, not headcount.**",
    },
    {
      q: "In 2014 Airbnb switched to reviews that both parties submit and see simultaneously. Which bias was that change aimed at?",
      options: [
        "The sound of silence: dissatisfied users leave no review and quit",
        "Reciprocity: seeing the other side's praise first and returning it",
        "Anchoring: the first review fixes all later scores",
        "The winner's curse: the top-rated listings are actually overvalued",
      ],
      answer: 1,
      explain: "Under the old rule the second writer could read the first's review, and “praise for praise” became the norm — rating inflation from **reciprocity**. Simultaneous reveal cuts that causal link. Fradkin, Grewal and Holtz (2021) found reciprocity did fall but ratings stayed inflated — that residual is the sound of silence (option A), which needs different tools.",
    },
    {
      q: "How does Nosko and Tadelis's (2015) “effective percent positive” differ from the ordinary percent-positive score?",
      options: [
        "It counts only the last 90 days of reviews",
        "It weights negatives three times as heavily",
        "Its denominator is all transactions rather than all reviews, so silence counts as a negative signal",
        "Platform staff audit a sample before it is computed",
      ],
      answer: 2,
      explain: "Ordinary percent positive = positives ÷ reviews, and since unhappy buyers mostly do not review, almost everyone shows 99%. **Effective percent positive = positives ÷ all transactions**, so “said nothing” enters the score. Re-ranking search by this metric raised buyer retention in their field experiment.",
    },
    {
      q: "Which of the following is NOT a standard platform defense against disintermediation (the two sides taking the deal off-platform)?",
      options: [
        "Escrow and insurance that apply only to on-platform transactions",
        "Hiding phone numbers, emails and exact addresses until booking",
        "Lowering the take rate on repeat or long-term relationships",
        "Switching all matching to centralized dispatch so buyers cannot choose sellers",
      ],
      answer: 3,
      explain: "The first three all alter the leak-or-stay inequality: raise the risk cost of leaving, close the channel for leaving, shrink the gain from leaving. Centralized dispatch is a **congestion** tool (part ③) that addresses matching speed, not leakage — and non-standard service markets (cleaning, design) are precisely where buyers should be allowed to choose.",
    },
  ],

  further: [
    { label: "Caillaud & Jullien (2003), “Chicken & Egg: Competition among Intermediation Service Providers”, RAND Journal of Economics — the original model of the cold start and divide-and-conquer", url: "https://www.jstor.org/stable/1593720" },
    { label: "Rochet & Tirole (2003), “Platform Competition in Two-Sided Markets”, Journal of the European Economic Association — price structure in two-sided markets", url: "https://academic.oup.com/jeea/article/1/4/990/2280902" },
    { label: "Hall, Kendrick & Nosko (2015), “The Effects of Uber's Surge Pricing: A Case Study” — the concert and the New Year's Eve outage", url: "https://www.uber.com/newsroom/the-effects-of-ubers-surge-pricing-a-case-study/" },
    { label: "Nosko & Tadelis (2015), “The Limits of Reputation in Platform Markets”, NBER Working Paper 20830 — the sound of silence and effective percent positive", url: "https://www.nber.org/papers/w20830" },
    { label: "Alvin Roth (2015), Who Gets What — and Why — the accessible account of platforms as market designers underlying Stage 7.4 and this lesson", url: "https://www.hmhbooks.com/shop/books/Who-Gets-What-and-Why/9780544705289" },
  ],
};
