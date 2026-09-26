---
id: market-design-principles
prereqs: school-choice, kidney-exchange
demo: marketplace-health
---

# Thickness, Congestion & Safety: Roth's Three Principles of Market Design

## @hook
After repairing the residency match, school choice in New York and Boston, and kidney exchange, Alvin Roth stepped back and wrote down what he had learned: markets are human artifacts, and they fail in three **diagnosable** ways. A market can be too **thin** (not enough people on both sides at the same time), too **congested** (plenty of people, but no time to evaluate the options before you have to act), or **unsafe** (telling the truth or staying inside the rules gets you burned, so people lie, jump the gun, or deal on the side). These are not a recipe; they are a diagnostic sheet. Every “liquidity metric” a two-sided platform watches — candidates per search, time to match, share of deals leaking off-platform — is one of Roth's principles wearing a different name. This lesson takes the three apart, shows the game underneath each (unraveling is a prisoner's dilemma among employers), lays out the toolbox for repairing each, and turns the whole thing into a check-up a founder can run on their own marketplace.

## @intuition
Roth's 2012 Nobel citation (shared with Lloyd Shapley) was for “the theory of stable allocations and the practice of market design.” Ask him what market design has actually *learned*, and his 2008 answer in the Economic Journal fits in three words: markets must be **thick, uncongested, and safe**.

The plainest question: what does a market need in order to work?

First, **it needs people, on both sides, at the same time**. If you want a plumber on a Tuesday night and the first one comes online tomorrow at noon, the platform is empty for you. Roth calls this **thickness**. Early kidney exchange ([[kidney-exchange|Stage 7.3]]) is the textbook thin market: one hospital's pool of incompatible pairs holds a dozen or two, and swaps almost never line up; only pooling many hospitals made chains possible.

Second, **people need time to choose**. Past a point nobody can evaluate all the options, and people decide hastily, spray offers, or give up. Roth calls this **congestion**. New York City's high school admissions before 2003 is the classic case: roughly 90,000 eighth-graders each listed up to five schools, every school reviewed and mailed offers on its own, the process ran in rounds over months, and roughly 30,000 students ended up rejected by all five choices and assigned administratively. There were enough schools. The process could not work through that many options.

Third, **participation has to be safe**, in two senses. **Safe to tell the truth** — [[school-choice|Stage 7.2]] showed that under Boston's old mechanism, ranking your favorite school first was dangerous, so the mechanism became an information war. **Safe to stay inside the market** — if signing privately before the official date pays, people jump the gun and the date becomes fiction. Federal judges once hired law clerks in their first year, by telephone, offers expiring when the call ended.

The three pull against each other: thin attracts no one; thick congests; congested invites jumping the gun and side deals, so it becomes unsafe; unsafe drives people away and thins again. **The designer's job is to find a stable spot inside that triangle.**

This is the most founder-facing lesson in [[gale-shapley|Stage 7]]. The numbers every marketplace operator watches — supply density, response rate, time to transaction, dispute rate, off-platform leakage — **map one-for-one onto Roth's principles**. Airbnb's Craigslist cross-posting bought thickness; Uber's surge pricing redistributes it ([[dynamic-pricing|Stage 17.2]]); application caps treat congestion; eBay's and Airbnb's guarantees buy safety. [[platforms-as-designers|Stage 7.5]] is about cold starts, and every move there has a name here.

One more thing: the principles are a **diagnosis**, not a **prescription**. Some markets should not be thick; “safe” is bounded by fairness and repugnance ([[kidney-exchange|Stage 7.3]]); Hayekians say no designer can anticipate what participants will invent ([[hayek-critique|Stage 13.3]]). And AI agents can make a market instantly thicker — or bury it in spam ([[ai-agents-players|Stage 19.1]]).

**In this lesson we break it into six pieces:**

- **① Three principles, three failure stories: how markets break**
- **② Unraveling: why offers move earlier and earlier — a prisoner's dilemma among employers**
- **③ Congestion and the value of time: why thick markets clog, and five ways to unclog them**
- **④ Safety and trust: safe to tell the truth, safe to stay in, and never safe to bypass**
- **⑤ The founder's diagnostic: translating liquidity metrics into the three principles**
- **⑥ Honest limits: not a recipe, Hayek's objection, and AI participants**

## @mechanics
### ① Three principles, three failure stories: how markets break

Roth's starting point: **markets do not grow wild; someone wrote their rules** — who may participate, when you may act, whether an offer can be withdrawn, how information flows. The rules might come from Congress, a professional association, a product manager, or nobody at all, in which case “whoever grabs first wins” takes over. Because a market is an artifact, its failures can be classified. In “What Have We Learned from Market Design?” (Economic Journal, 2008) he sorted them into three, and his 2015 book *Who Gets What — and Why* is built on the same three:

- **Thickness**: enough buyers and sellers present **at the same time** that each side has real choices.
- **Lack of congestion**: enough time to evaluate options, make offers, wait for replies, and — if rejected — still try the next option.
- **Safety**: safe to express preferences honestly, and safe to transact inside the rules — nobody grabs the best options outside the market before it opens.

Each has a failure story.

**Thin: early kidney exchange.** When Roth, Sönmez and Ünver proposed kidney exchange (QJE, 2004), the binding constraint was that each hospital's pool was tiny. A hospital with 20 incompatible pairs a year needs A's donor to fit B's patient *and* B's to fit A's; it might complete two or three swaps a year. Pool fourteen hospitals into a few hundred pairs and feasible swaps grow faster than linearly — the heart of [[kidney-exchange|Stage 7.3]]. **First lesson of thickness: merging pools is almost always step one.**

**Congested: New York City high schools before 2003.** About 90,000 students, up to five schools each, every school reviewing and mailing offers on its own. A popular school with 5,000 applications at 3 minutes each faces 250 hours of reading. Several rounds ran over months. Roughly 30,000 struck out on all five choices and were placed wherever seats remained. After the switch to deferred acceptance in 2003 ([[gale-shapley|Stages 7.1]] and 7.2) that fell to roughly 3,000. **Schools and students did not change. The time cost of each evaluate–offer–respond cycle did.**

**Unsafe: the Boston mechanism and the law-clerk market.** Under Boston's old “immediate acceptance” rule, if your first choice rejected you, your second choice's seats were likely already filled by people who listed it first; truth had a price, and the mechanism tilted toward families who could calculate ([[school-choice|Stage 7.2]]). Law clerks show the other unsafety: in 2001 Avery, Jolls, Posner and Roth documented in the University of Chicago Law Review that judges raced to make offers to second-year, even first-year students, by telephone, with minutes to answer. Waiting for grades meant leftovers. **When the rules cannot restrain jumping the gun, staying inside the rules is unsafe.**

<figure><svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The triangle with feedback: thick → congested → unraveling → unsafe → thin again</text><defs><marker id="arrowMDPen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><rect x="20" y="55" width="160" height="80" rx="8" fill="var(--orange-soft)" stroke="var(--orange-line)" stroke-width="1.5"/><text x="100" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">① Thick</text><text x="100" y="99" text-anchor="middle" font-size="10.5" fill="var(--muted)">both sides, at the same time</text><text x="100" y="118" text-anchor="middle" font-size="10.5" fill="var(--red)">fail: one hospital, 20 pairs</text><rect x="240" y="55" width="160" height="80" rx="8" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.5"/><text x="320" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">② Uncongested</text><text x="320" y="99" text-anchor="middle" font-size="10.5" fill="var(--muted)">time to evaluate and respond</text><text x="320" y="118" text-anchor="middle" font-size="10.5" fill="var(--red)">fail: NYC, ~30,000 unassigned</text><rect x="460" y="55" width="160" height="80" rx="8" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.5"/><text x="540" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">③ Safe</text><text x="540" y="99" text-anchor="middle" font-size="10.5" fill="var(--muted)">safe to be honest and stay in</text><text x="540" y="118" text-anchor="middle" font-size="10.5" fill="var(--red)">fail: clerks hired in year one</text><path d="M182 95 L232 95" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowMDPen)"/><text x="210" y="48" text-anchor="middle" font-size="10" fill="var(--orange-ink)">more → clog</text><path d="M402 95 L452 95" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowMDPen)"/><text x="430" y="48" text-anchor="middle" font-size="10" fill="var(--orange-ink)">clog → grab</text><path d="M540 137 L540 160 L100 160 L100 141" fill="none" stroke="var(--red)" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#arrowMDPen)"/><text x="320" y="176" text-anchor="middle" font-size="10.5" fill="var(--red)">unsafe → people leave or deal on the side → the market thins again</text><text x="100" y="205" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Tools: merge pools</text><text x="100" y="222" text-anchor="middle" font-size="10.5" fill="var(--muted)">centralize across hospitals</text><text x="100" y="239" text-anchor="middle" font-size="10.5" fill="var(--muted)">subsidize one side (cold start)</text><text x="320" y="205" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Tools: batch the matching</text><text x="320" y="222" text-anchor="middle" font-size="10.5" fill="var(--muted)">let an algorithm evaluate (DA)</text><text x="320" y="239" text-anchor="middle" font-size="10.5" fill="var(--muted)">application caps, scarce signals</text><text x="540" y="205" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Tools: strategy-proofness</text><text x="540" y="222" text-anchor="middle" font-size="10.5" fill="var(--muted)">escrow, identity, guarantees</text><text x="540" y="239" text-anchor="middle" font-size="10.5" fill="var(--muted)">ban exploding offers</text></svg><figcaption>The three principles are not three parallel scores but a triangle with feedback: thickness creates congestion, congestion invites unraveling and side deals, and unsafety drives people away, thinning the market. Under each corner are the designer's usual tools.</figcaption></figure>

### ② Unraveling: why offers move earlier and earlier — a prisoner's dilemma among employers

**Unraveling** is the most game-theoretic failure: transaction dates creep earlier and earlier, ahead of the moment the relevant information arrives. Law clerks are not an isolated case:

- **Medical internships.** By the 1940s U.S. hospitals made offers two years before graduation. In 1945 medical schools agreed not to release transcripts before a set date; hospitals answered with twelve-hour exploding offers. The clearinghouse that became the NRMP was born in 1952 — the history of Roth's 1984 paper ([[school-choice|Stage 7.2]]).
- **College football bowls.** Fréchette, Roth and Ünver (RAND Journal of Economics, 2007) showed that bowls signed teams before the season ended, routinely producing matchups that turned out not to be the strongest — and lower TV ratings. Pushing selection to season's end improved both.
- **Venture capital's “pre-emptive round.”** A 24-hour term sheet before the startup has opened a round — giving up due diligence to avoid a bidding contest.

Why? Write it as the table from [[prisoners-dilemma|Stage 2.1]]. Two employers, each able to “wait for the information” or “hire early”:

<table class="pm"><tr><th></th><th>B: Wait</th><th>B: Jump</th></tr><tr><th>A: Wait</th><td><span class="p1">10</span>, <span class="p2">10</span></td><td><span class="p1">4</span>, <span class="p2">12</span></td></tr><tr><th>A: Jump</th><td><span class="p1">12</span>, <span class="p2">4</span></td><td class="hl"><span class="p1">6</span>, <span class="p2">6</span></td></tr></table>

Both wait: 10 each. One jumps: the jumper grabs whoever looks best on partial information, 12; the waiter gets leftovers, 4. Both jump: half-blind hiring, 6 each. \(12 > 10 > 6 > 4\) — \(T > R > P > S\) — **a prisoner's dilemma**. Jumping is dominant; the equilibrium (6, 6) is worse than (10, 10). Not because employers are foolish, but because of the structure. And it **accelerates itself**: if my rival jumps in March, I jump in February; knowing that, he jumps in January. Roth and Xing's “Jumping the Gun” (American Economic Review, 1994) catalogued dozens of unraveled markets, from football coaches to Japanese graduate hiring.

[[prisoners-dilemma|Stage 2.1]] listed the exits from a dilemma; all apply:

**Exit one: a clearinghouse with a common deadline.** The NRMP made “when may you sign” a rule for everyone: nobody signs before match day, when an algorithm clears the whole market at once. That deletes “jump” from the matrix.

**Exit two: ban exploding offers.** Niederle and Roth's 2009 experiments (“Market Culture”) compared offers expiring in minutes with offers that must stay open for a set period; the latter sharply reduced early hiring and mismatches: **if you can hold my offer while waiting for a better one, jumping early gains me nothing.**

**Exit three: scarce signals.** Since 2006 the American Economic Association has given every economics PhD on the job market two “signals” to send to departments meaning “I really want this one.” Why only two? [[cheap-talk|Stage 4.4]] showed that cheap talk carries no information when interests conflict — if everyone says “you are my first choice,” nobody has said anything. Once signals are **rationed**, sending one to you means not sending it to someone else; the signal has an opportunity cost, so it carries information. Coles and co-authors (Journal of Economic Perspectives, 2010) found that signaled departments were markedly more likely to interview the candidate — especially in matches they would otherwise have skipped as “they won't come anyway.” U.S. residency applications added similar “program signals” from 2022. **Signals treat congestion, and congestion is a root of unraveling: when you can't evaluate everyone, you grab.**

### ③ Congestion and the value of time: why thick markets clog, and five ways to unclog them

**Everything that thickens a market also feeds congestion.** You can look at ten sellers, not a thousand. Sellers can each answer ten inquiries, not three hundred, so they stop answering — and buyers experience “nobody replies.” A thick market becomes, in the user's eyes, a thin one.

The essence of congestion: **evaluation takes time and time is finite**. Roth and Xing's 1997 study of clinical psychology internships (Journal of Political Economy) is an exquisite example. That market already had a single market day: all offers by telephone the same morning, all expiring that afternoon. But an applicant holding an offer from program A, hoping for a better one from B, does not answer; A cannot pass the slot to its next candidate, who is holding someone else's offer and waiting too. **One person's waiting blocks a whole chain.** At day's end many slots and applicants remained unmatched though both were present and willing. That is congestion: not an absence of people, but an offer–response cycle whose throughput cannot keep up.

Numbers: a posting gets 300 résumés; at 2 minutes each the recruiter needs 10 hours. With 2 hours, she reads the first 60 — the other 240 **might as well not have been sent**. The lower each application's chance of being read, the more each candidate sends, lowering it further: another prisoner's dilemma. Online dating has the same shape: past what a popular user can read, every extra message is **a cost to the sender and noise to the receiver**.

Five families of tools, each rooted elsewhere in this course:

1. **Batching.** Gather offers into fixed windows and process them together: the NRMP once a year, B2B procurement weekly, some dating apps a handful of matches at noon. Batching turns “fastest wins” into “everyone gets computed together,” removing the motive to jump. The cost is waiting — batch frequency is a design variable the demo lets you turn.
2. **Let an algorithm evaluate.** Deferred acceptance ([[gale-shapley|Stage 7.1]]) fixed New York not only because it is stable but because it **performed hundreds of thousands of offer–reject–re-offer steps on behalf of schools and students**, each of which took weeks on paper. Wherever evaluation can be delegated to an algorithm, congestion disappears.
3. **Application caps and scarce signals.** New York lets students rank up to 12 schools; freelance platforms close postings after a set number of applications. Caps force **self-screening**: a scarce shot goes only to genuinely good matches — [[screening|Stage 4.3]]'s screening logic.
4. **Price the offer.** LinkedIn's InMail needs paid credits, refunded only on reply — spam vanishes. Auction logic applied to attention: senders bid to get through the door ([[attention-auctions|Stage 17.3]]).
5. **Reputation as a pre-screen.** Ratings, verification and transaction history let the receiver **check a score before deciding whether to read**, cutting evaluation to “what clears the bar.” [[reputation-systems|Stage 17.1]] covers reputation systems — as much a congestion tool as a safety tool.

A counterintuitive corollary: **limiting applications can increase matches.** When each buyer can send 3 instead of 30, each application a seller receives is more likely to be read seriously and to be sincere; reply rates rise, and so does the match rate. The demo shows the curve: as the cap tightens, matches first rise, then fall — an interior optimum.

### ④ Safety and trust: safe to tell the truth, safe to stay in, and never safe to bypass

Roth's “safety” has at least three layers, each corresponding to something you can design.

**Layer one: safe to tell the truth.** This is the incentive compatibility of [[revelation-principle|Stage 5.2]], called **strategy-proofness** in matching markets: however others fill in their rankings, reporting mine honestly never hurts me. Student-proposing deferred acceptance is strategy-proof for students ([[school-choice|Stage 7.2]]); Boston's old mechanism was not. Why call this *safety* rather than *efficiency*? Because **a mechanism that is not strategy-proof punishes the people who don't know how to game it**. Boston parent forums coached each other — “don't list the popular school first” — turning school assignment into a contest the well-connected win. After the switch, the district could tell every family, truthfully: “List schools in the order you actually prefer; it cannot hurt you.” That sentence is itself the product.

**Layer two: safe to stay inside.** In 1991 Roth published (American Economic Review) a natural experiment from Britain's regional markets for new doctors. Edinburgh and Cardiff adopted algorithms producing stable matchings, and still use them; Newcastle, Birmingham and others adopted algorithms producing unstable ones — there existed a doctor and a hospital who would both rather abandon their assignments and pair off privately. Those mechanisms were hollowed out by side agreements and abandoned. **Stability here is safety: if the result of staying in the system can be overturned by one handshake outside it, the system will not last.** This is what “stable” from [[gale-shapley|Stage 7.1]] means in the field.

**Layer three: safe from bad actors.** The layer platform operators know best: escrow, identity verification, insurance and guarantees. Airbnb launched its host guarantee in 2011 after a widely reported trashed apartment (initially around 50,000 dollars, later raised substantially); eBay's money-back guarantee covers items that never arrive or don't match. These are **the price of transacting with strangers**. The trust game of [[reciprocity-trust|Stage 9.2]] says that without protection the rational first move is not to trust; a guarantee changes the payoff to the second move so the first can be made.

But safety has a mirror image that platform founders live with daily: **when bypassing the platform becomes safe, the platform is in danger.** A customer finds a cleaner through a home-services marketplace and pays a 15% commission; the second time, the two have exchanged numbers and the platform sees nothing. This is **disintermediation**. For the parties, off-platform is cheaper; for the platform it means thinning (active supply vanishes) and unsafety (no escrow, no arbitration). Every countermeasure changes that payoff table: hide contact details until booking; tie guarantees and reviews to on-platform transactions only (off-platform, nobody covers you and a happy customer cannot rate you — [[reputation-systems|Stage 17.1]]); lower the commission as a relationship's cumulative volume grows; or build services — payments, scheduling, insurance — that **exist only inside**. **You cannot forbid disintermediation. You can only make staying inside worth more than leaving.**

Finally, Roth and Xing (1994) flag an easily overlooked design variable: **market timing**. Open too early (before information arrives) and you get mismatches; too late (after people have left), thinness; too scattered (everyone on their own schedule), unraveling. A mature design almost always contains a timing rule: when the market opens, how long an offer must stay open, how often the batch runs.

### ⑤ The founder's diagnostic: translating liquidity metrics into the three principles

Now turn the principles into a check-up sheet. The “liquidity” metrics every two-sided platform tracks are measurable versions of the same three ideas:

- **Thickness = supply-and-demand density per segment per time window.** Not “100,000 sellers on the platform,” but “someone searching for a cleaner in one district on a Tuesday at 8 p.m. sees how many providers who can accept within two hours?” — *candidates visible per search*. Its relationship to conversion is **steep, then flat**: a hypothetical home-services platform might convert 8% when a search returns 1 candidate, 22% at 3, 35% at 5, 37% at 10. So the target is “at least 5 per segment × time window,” not “as many as possible.” Segments below the line need supply (subsidies, merging adjacent districts); segments far above it are manufacturing congestion.
- **Congestion = time to match and response rate.** Median time from request to confirmed match? Share of providers replying within 24 hours? If each provider receives 12 inquiries a day but can answer 6 seriously, half expire; if buyers who hear nothing for 24 hours abandon at roughly 60%, multiply the two and you learn how much **apparent** thickness becomes **experienced** thinness. The fixes are the five tools of part ③.
- **Safety = dispute rate, off-platform leakage, and coverage of trust signals.** A 4% and a 0.5% dispute rate are different products. Leakage shows up as a “repeat cliff”: users who never search the category again, yet say in surveys they still use the same provider. The arithmetic: average job 800 yuan, 15% take rate, 120 yuan of commission per job; a customer repeats 3 times a year; if 30% of repeats leak, the platform loses 108 yuan per customer per year — and with a 200-yuan acquisition cost, payback stretches from about 7 months to about 10.

Case sketches:

- **Early Airbnb (thickness).** By widely repeated accounts, around 2010 Airbnb cross-posted listings to Craigslist, borrowing its buyer traffic — borrow a thick market, then pull the people back. [[platforms-as-designers|Stage 7.5]] covers this cold start.
- **Uber (redistributing thickness).** Surge pricing's point is not extra revenue but moving drivers from where it is thick to where it is thin on a rainy Friday night — buying thickness with price ([[dynamic-pricing|Stage 17.2]]).
- **B2B procurement platforms (congestion plus safety).** Weekly bid batches; escrow and platform-guaranteed payment terms — otherwise the big buyer takes the bids and squeezes suppliers off-platform.

**The cold-start sequencing question** combines all three: which side do you thicken first? In how small a segment? When do you switch from continuous to batched matching? [[platforms-as-designers|Stage 7.5]] gives a framework; here, one principle: **achieve all three in a segment small enough to manage, then replicate**, rather than getting each to 60% market-wide. A platform covering three neighborhoods where every search returns 5 candidates, every request gets a reply within 2 hours and every dispute has a human on it beats a city-wide platform slightly short on every metric — because the triangle has feedback: when one corner slips, the other two follow.

### ⑥ Honest limits: not a recipe, Hayek's objection, and AI participants

**They diagnose; they do not prescribe.** The three tell you *where* a market is broken, not *how* to fix it, and the fixes conflict: adding thickness adds congestion; cutting congestion (caps, batching) cuts thickness and speed; adding safety (escrow, verification) adds friction and pushes marginal participants out. Design is a trade-off inside the triangle. Roth sometimes adds a fourth requirement — **simplicity**: participants must understand the rules, or no property of the mechanism will be believed ([[behavioral-mechanism-design|Stage 13.2]]'s behavioral mechanism design is about exactly this).

**Some markets should not be thick.** Highly specialized matching, privacy-sensitive transactions, relationships that must last (co-founders) — here one big pool destroys value. Thickness is a means, not an end.

**The boundary of “safe” is drawn by fairness and repugnance.** [[kidney-exchange|Stage 7.3]] explained that some things society will not let money buy: a price-clearing kidney market might score perfectly on all three principles and still not be permitted. And a school-choice mechanism safe for families who can calculate and unsafe for those who cannot is manufacturing unfairness — it is no accident that Roth presents strategy-proofness as a fairness issue.

Now the strongest objection. **Hayek's knowledge problem** ([[hayek-critique|Stage 13.3]]): markets are useful precisely because they aggregate dispersed knowledge no designer could hold; the moment a designer decides what counts as a “good match” or which failures need fixing, she has substituted her judgment for the participants' — who keep inventing workarounds she never imagined. Roth's reply concedes half and rejects half. He concedes that the designer's knowledge is limited, which is why market design is *engineering* rather than *theorem* — it lives on experiments, pilots and revision ([[experiments-ab|Stage 16.4]]). He rejects the idea that “no design” is an option: **every market is already the product of some set of rules.** The undesigned law-clerk market was governed by “whoever answers the phone first” — not spontaneous order but a bad design. The question was never “design or not,” but “by whom, on what principles, and can it be corrected.”

Last, the AI era. When AI agents become participants ([[ai-agents-players|Stage 19.1]]), each principle is stretched:

- **Thickness** jumps — one AI buyer can be present in a hundred markets, 24 hours a day. For thin markets, a gift.
- **Congestion** becomes the main battlefield — the same AI can send a hundred thousand tailored résumés overnight. Evaluation costs are unchanged while the cost of an offer falls to nearly zero, so part ③'s imbalance is amplified a hundredfold. The demo's “swamped by bots” preset is this scenario: buyers ×10, 80% low quality; the thickness gauge looks wonderful and matches fall. The remedies are new versions of old tools: **re-price the offer** (pay or stake something to get through the door), identity and scarce signals, and AI doing the evaluating — throwing congestion back at the machines.
- **Safety** is redefined — AI agents probe a mechanism's weaknesses at scale, so anything not strategy-proof is broken immediately (strategy-proofness goes from nice property to necessity); and side deals get cheaper, since two AI agents can negotiate among themselves. [[founder-strategy-ai|Stage 19.6]] asks what advantage a founder retains once information asymmetry collapses. Roth's answer would be: the rules.

**In one sentence:** a market is a machine that needs maintenance, and Roth handed you three gauges. They don't tell you how to repair it; they tell you where to look first.

## @analogy
Picture a **weekend matchmaking corner** in a city park, where parents compare sheets of paper describing their adult children.

**Too thin**: only three families show up. You find nobody suitable, don't come back next week, and the corner gets thinner. The organizer can invite families from the park across town (merge the pools), or fix a time everyone knows — “Saturdays at ten” — so people show up **at the same moment** (a common time window).

**Too congested**: three hundred families show up. You hold three hundred sheets and cannot finish one. Some grab the first plausible number; others are left hanging by “let me think about it” while everyone runs out of time. By noon many go home empty-handed — though there were plenty of people. What the organizer can do: five sheets per family (a cap); sort sheets by age and city before anyone reads (a pre-screen); or switch to forms the organizer matches in one pass, with meetings afterwards (an algorithm evaluating, in batches).

**Unsafe**: if someone intercepts the best families at the gate before ten, rule-followers find only leftovers — so next week everyone comes at nine, then eight, and the ten o'clock corner is fiction (unraveling). If writing your true requirements gets you labeled “difficult,” everyone writes false ones and the matching runs on fake data (unsafe to tell the truth). If two families agree on a match and simply stop coming, the organizer never learns which matches worked (disintermediation). What the organizer can do: the gate opens at ten; a match doesn't count until registered; registered matches get priority next week — every rule makes **staying inside worth more than going around**.

The three lock together: thick makes congested, congested makes people jump the gun, jumping the gun drives away the rule-followers, and the corner thins again. A good organizer chases no perfect score but watches three numbers: how many readable sheets each person holds, how many matches were made and how many fell through before noon, and how many were made privately at the gate. Those are Roth's three gauges.

## @misconceptions
- **“Thicker is always better — get people in the door and the rest follows.”** — Thickness is the principle most often over-pursued. Every added seller adds evaluation burden for buyers; every added buyer adds inquiries for sellers. Beyond roughly 5 viable candidates per search, conversion barely rises while congestion starts to. The right thickness target is “enough per segment × time window,” not maximum headcount.
- **“Congestion means slow servers and laggy pages — a technical problem.”** — Roth's congestion is **human evaluation time** failing to keep pace with the number of options; servers are irrelevant. New York's paper process before 2003 ran for months and still left about 30,000 students unassigned, not because anything computed slowly but because every offer–reject–re-offer step was done by people and took weeks. The fixes are batching, algorithmic evaluation, caps and signals — not bandwidth.
- **“Unraveling happens because some employers are greedy and won't follow the rules.”** — Unraveling is the equilibrium of a prisoner's dilemma: wait/wait pays 10 each, jump/wait pays 12 versus 4, jump/jump pays 6 each. Whatever the rival does, jumping is better, so rule-followers lose and then start jumping too. Moral censure does not change the matrix; a clearinghouse with a common deadline, a ban on exploding offers and scarce signals do — by deleting “jump” or making it unprofitable.
- **“Strategy-proofness is an academic nicety; parents don't know game theory anyway.”** — It matters precisely because most parents don't. Under Boston's old mechanism, families who understood the game knew not to list the popular school first; families who didn't listed honestly and struck out. A mechanism that is not strategy-proof ties outcomes to a family's informational advantage — a fairness problem. Strategy-proofness lets the district say honestly, “rank them as you truly prefer,” and that promise is itself safety.
- **“The three principles are the recipe: get thick, uncongested and safe and your market succeeds.”** — They are a diagnostic sheet, not a recipe, and they conflict: adding thickness adds congestion, adding caps cuts thickness, adding verification adds friction. Some markets should not be thick (privacy, specialized matching), and “safe” is bounded by repugnance and fairness. Roth himself stresses that market design is engineering that needs pilots and iteration, not a theorem you get right once.

## @quiz
1. Two employers can each “wait for full information” or “hire early.” Wait/wait pays 10 each; jump/wait pays 12 to the jumper and 4 to the waiter; jump/jump pays 6 each. Which statement is correct?
   - [ ] It is a coordination game: if the two just talk, they will both wait
   - [x] It is a prisoner's dilemma: jumping is dominant and the equilibrium (6, 6) is worse than (10, 10)
   - [ ] It is a game of chicken: whoever commits to jumping first wins
   - [ ] The equilibrium is (wait, wait) because it is best for both
   > \(12 > 10 > 6 > 4\) satisfies \(T > R > P > S\). Whether the rival waits or jumps, jumping is better for you (\(12 > 10\), \(6 > 4\)), so it is dominant and the unique equilibrium is \((\text{jump}, \text{jump}) = (6, 6)\), inferior to (wait, wait). Talking does not change the matrix (cheap talk); rules do — a clearinghouse with a common deadline, a ban on exploding offers.

2. The clinical-psychology internship market Roth and Xing studied in 1997 already made all offers by telephone on a single day. Why was it still congested?
   - [ ] There were not enough phone lines, so many offers never went out
   - [ ] There were too few applicants, so many programs went unfilled
   - [x] Applicants held one offer while waiting for a better one, so programs could not pass slots to the next candidate — one person's waiting blocked a chain
   - [ ] Programs colluded to hold down stipends
   > Congestion means the offer–response cycle's throughput cannot keep up: an applicant who waits for a better offer sits on a slot, the program cannot offer it to anyone else, and everyone down the chain is waiting on someone. The people were there and the day was common; what clogged was the response step — exactly what deferred acceptance solves by performing hundreds of thousands of offers and rejections on people's behalf.

3. The American Economic Association gives each job-market candidate two “signals” to send to preferred departments. Why must the signals be rationed to carry information?
   - [x] Because rationing gives a signal an opportunity cost — sending it to you means not sending it to someone else — so it separates genuine interest from politeness: cheap talk plus scarcity is no longer cheap
   - [ ] Because departments have no time to read more than two
   - [ ] Because rationing prevents candidates from forging signals
   - [ ] Because two signals correspond to two interview rounds
   > Cheap talk carries no information when interests conflict: everyone saying “you are my first choice” says nothing. Rationing attaches an opportunity cost, so only candidates who truly prefer a department spend a scarce signal on it, and the signal becomes credible. It also eases congestion: departments can evaluate signaled candidates first.

4. A home-services platform finds that after a first booking, about 30% of repeat jobs move to private messaging off the platform. In the language of the three principles, what is this, and which response fits?
   - [ ] A thickness problem — recruit more cleaners
   - [ ] A congestion problem — match faster
   - [ ] Unrelated to the principles — a loyalty problem, so build a points program
   - [x] Disintermediation, caused by bypassing becoming safe; it thins the platform and makes it unsafe. The response is to make staying inside worth more: tie guarantees and reviews to on-platform transactions, lower commissions with cumulative volume, and build payments, scheduling and insurance that exist only inside
   > Off-platform is cheaper for both parties; for the platform it means active supply disappearing (thinning) and losing escrow and arbitration (unsafety). Forbidding it fails; changing the payoff table works: no coverage off-platform, no ratings for off-platform work, lower take rates for long relationships, more inside-only services. This is the mirror image of Roth's “safety.”

5. A freelance platform changes each posting from unlimited applications to a maximum of 20, and the number of completed matches rises. Which explanation fits this lesson's logic?
   - [ ] The cap reduced supply, and scarcity raised prices
   - [x] The cap forces applicants to self-select into genuinely suitable postings, so each application an employer receives is more likely to be read seriously; reply rates and match rates rise — limiting congestion can increase matches
   - [ ] The cap made the platform look more exclusive and attracted more employers
   - [ ] Coincidence — a cap on applications cannot raise the number of matches
   > With 300 applications an employer reads 60 and the rest might as well not exist; everyone responds by applying more — another prisoner's dilemma. A cap makes each application more likely to be read and more likely to be sincere, so replies and matches rise. The demo shows the rise-then-fall curve of matches against the application cap.

## @further
- [Alvin E. Roth's Nobel Lecture (2012), “The Theory and Practice of Market Design” — the three principles in his own words](https://www.nobelprize.org/prizes/economic-sciences/2012/roth/lecture/)
- [Roth's homepage at Stanford — full-text papers, market design resources and information on Who Gets What — and Why](https://web.stanford.edu/~alroth/)
- [Roth & Xing (1994), “Jumping the Gun: Imperfections and Institutions Related to the Timing of Market Transactions,” AER — the classic survey of unraveling](https://www.jstor.org/stable/2118033)
- [Coles, Cawley, Levine, Niederle, Roth & Siegfried (2010), “The Job Market for New Economists: A Market Design Perspective,” JEP — the AEA signaling mechanism](https://www.aeaweb.org/articles?id=10.1257/jep.24.4.187)
- [Market Design — Roth's own blog, with daily cases of unraveling, congestion and repugnance](https://marketdesigner.blogspot.com/)
