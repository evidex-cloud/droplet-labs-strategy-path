---
id: public-goods
prereqs: prisoners-dilemma, vcg
demo: public-goods-game
---

# Public Goods & Free Riding: Olson's Logic of Collective Action

## @hook
Streetlights, national defense, open-source software, clean air, a well-written team wiki — once these exist, everyone can use them and nobody can be kept out. So everyone reasons the same way: **if I don't pay, it's there anyway; if I do pay, everyone else uses it anyway.** When everyone reasons like that, the thing never gets built. This is not a morality problem; it is a payoff-structure problem: in a group of four, a dollar I contribute returns 40 cents to me, so contributing nothing is dominant — even though everyone is richer when everyone contributes. Mancur Olson pushed the logic to its end in 1965: **the larger the group, the harder it is to act; small, concentrated interests beat large, diffuse ones.** Understand it and you understand lobbying, the open-source funding crisis, the silence of platform reviews, why nobody writes documentation — and the reverse designs (quadratic funding, lotteries, selective incentives) that turn free riders into funders.

## @intuition
Picture a building with four households and a dark stairwell. Installing a light costs 100; each household values it at 40. Together the four value it at 160 — clearly worth doing. Nobody installs it. Why?

Because every household runs the same arithmetic: **if I install it alone, I pay 100 for something worth 40 to me — a loss. If I don't, and someone else does, I get 40 for free; if nobody does, I've lost nothing.** Whatever the others do, not installing is at least as good. Four households each do the rational thing, and the stairwell stays dark.

You met this structure in [[prisoners-dilemma|Stage 2.1]]. With two players it is called the prisoner's dilemma; with four, or four million, it is called the **public-goods problem**. The only difference is that the more people there are, the more true it becomes that “I don't matter” — and the deeper the dilemma gets.

Economists have a name for things like the stairwell light: **public goods**. Two properties define them. **Non-rival**: my use doesn't reduce yours (the light doesn't dim because I looked at it). **Non-excludable**: once it exists, nobody can be kept from using it (you can't light the stairs only for those who paid). Defense, lighthouses, basic research, clean air, Wikipedia, open source — all of them. And it is exactly the “can't be kept out” part that breaks the market: sellers can't collect, so nobody produces; buyers can use without paying, so nobody pays.

Paul Samuelson gave the test in three pages in 1954: **a public good is provided at the right level when the sum of everyone's marginal valuations equals its marginal cost.** The stairwell light sums to 160 against a cost of 100 — install it. But a voluntary funder never does that sum. She compares her *own* 40 against the *whole* 100 and declines. “Should it exist?” and “Will it exist?” are two different questions.

In 1965 a young economist named Mancur Olson carried the logic into politics and sociology. Until then, social science had assumed that people with a common interest would act on it — workers would unionize, consumers would organize, taxpayers would fight waste. Olson said: the opposite. **The larger the group, the smaller each member's share of the collective gain, the less her own contribution seems to matter, the more attractive free riding becomes, and the less anyone acts.** Large groups are paralyzed by default. The groups that act are either small, or held together by **selective incentives** — private benefits that go only to those who contribute. That is how a few thousand sugar growers can make three hundred million consumers pay more: a few thousand can organize; three hundred million cannot.

The point of this lesson is not pessimism about human nature. It is to teach you **two skills**. First, recognizing the public-goods structure: when something in your product, team, community or industry is “obviously needed and nobody does it” — documentation, code review, reviews, open-source maintenance, industry standards, safety research — don't blame the people first; compute the MPCR (for each dollar contributed, how much comes back to the contributor). Second, changing the structure: taxes, Clarke taxes, Lindahl prices, Kickstarter-style assurance contracts, matching grants, quadratic funding, lotteries, donor lists — each rewrites “contribute nothing is dominant” into something else. By [[token-governance|Stage 18.2]] and [[dao-sybil|Stage 18.4]] you'll watch the crypto world re-run these experiments in code, and discover that they all hang on a single word: identity.

**In this lesson we break it into six pieces:**

- **① What a public good is: non-rival, non-excludable, and Samuelson's summation condition**
- **② The \(n\)-player prisoner's dilemma: the linear public-goods game and the lab's decay curve**
- **③ Olson's logic: why large groups lose to small ones**
- **④ Seven mechanisms for providing public goods: from taxation to quadratic funding**
- **⑤ Founders and products: open source, reviews, teams, and the AI-era data commons**
- **⑥ Honest limits: pure public goods are rare, and Olson is often wrong**

## @mechanics
### ① What a public good is: non-rival, non-excludable, and Samuelson's summation condition

Sort every good by two questions: **if one person uses it, can others still use it (rivalry)?** and **can non-payers be kept out (excludability)?**

<table class="pm"><tr><th></th><th>Excludable</th><th>Non-excludable</th></tr><tr><th>Rival</th><td>Private goods<br/>bread, cars, compute</td><td>Common-pool resources<br/>fisheries, groundwater, bandwidth</td></tr><tr><th>Non-rival</th><td>Club goods<br/>gyms, paid software, Netflix</td><td class="hl">Public goods<br/>defense, streetlights, open source</td></tr></table>

The bottom-right cell, **public goods**, is this lesson's subject. The top-right cell, **common-pool resources**, is its sibling — equally impossible to fence, but depletable, which makes it the battlefield of [[commons-ostrom|Stage 12.2]]'s tragedy of the commons. The bottom-left cell, **club goods**, matters: non-rival but excludable, so markets can supply them — a gym collects dues at the turnstile, software at the license key. You will notice that many “solutions” to public-goods problems amount to **converting the public good into a club good**: adding a door.

Samuelson's 1954 paper, “The Pure Theory of Public Expenditure,” answered how much of a public good there should be. For a private good, each person buys until “my marginal value = price.” For a public good, one unit serves everyone at once, so you must **add up everyone's marginal values**:

$$
\begin{aligned}
&\text{Samuelson condition:} && \mathrm{MRS}_1 + \mathrm{MRS}_2 + \dots + \mathrm{MRS}_n = \mathrm{MC}\\
&\text{Private-good condition:} && \mathrm{MRS}_i = \mathrm{MC}\ \text{(for each person separately)}
\end{aligned}
$$

The stairwell light: four households at 40 each sum to 160, cost 100, \(160 > 100\) — install. A second light? Suppose each household values it at only 20 more: the sum is \(80 < 100\) — don't. The social optimum is one light.

But **voluntary funders don't do this sum**. Each household compares *its own* 40 against *the whole* 100. This is why public goods are “under-provided” rather than “absent”: if one household cares a lot (values it at 120), she installs it herself and the other three ride free — that is what Olson will later call a “privileged group.” In the ordinary case, everyone waits for someone else to go first, and the stairwell stays dark.

### ② The \(n\)-player prisoner's dilemma: the linear public-goods game and the lab's decay curve

Experimental economists compressed all of this into the simplest possible game, the **linear public-goods game** — the \(n\)-player version of [[prisoners-dilemma|Stage 2.1]]'s prisoner's dilemma. The rules:

- \(n\) players, each with an endowment \(E = 20\) tokens.
- Each decides how many tokens \(x\) (0 to 20) to put into a public pool, keeping the rest.
- The pool is multiplied by \(m = 1.6\) and **split equally** among the \(n\) players.

Every token you contribute becomes 1.6 tokens, shared among \(n\) people, so you personally get back **\(1.6/n\)**. This number is the **MPCR** (marginal per-capita return). With \(n = 4\), \(\text{MPCR} = 0.4\): **put in 1, get back 0.4, net loss 0.6.** Whatever the others contribute, your payoff falls linearly in your own contribution — contributing nothing is a **strictly dominant strategy**. Four players contribute nothing and keep 20 each.

But what if all four contribute the full 20? The pool is \(80 \times 1.6 = 128\), and each receives 32. **From 20 to 32, everyone is better off.** That is the dilemma: the Nash equilibrium is (0, 0, 0, 0), the social optimum is (20, 20, 20, 20). The mixed cases are even more telling. Three players contribute fully and you contribute 0: the pool is \(60 \times 1.6 = 96\), 24 each, so you get \(20 + 24 =\) **44**; the three contributors get \(0 + 24 = 24\) each. If instead you contribute fully and the other three contribute nothing, you get \(32/4 =\) **8**. 44 is the temptation, 8 is the sucker's payoff — exactly \(T > R > P > S\).

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The linear public-goods game (n = 4, E = 20, m = 1.6): my payoff vs everyone's payoff</text><line x1="80" y1="250" x2="600" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="80" y1="250" x2="80" y2="40" stroke="var(--line)" stroke-width="1.5"/><text x="340" y="278" text-anchor="middle" font-size="11" fill="var(--muted)">My contribution x (tokens, 0 → 20)</text><text x="72" y="254" text-anchor="end" font-size="10" fill="var(--muted)">0</text><text x="72" y="170" text-anchor="end" font-size="10" fill="var(--muted)">20</text><text x="72" y="119" text-anchor="end" font-size="10" fill="var(--muted)">32</text><text x="72" y="69" text-anchor="end" font-size="10" fill="var(--muted)">44</text><line x1="80" y1="166" x2="600" y2="166" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 3"/><line x1="80" y1="65.2" x2="600" y2="115.6" stroke="var(--red)" stroke-width="2.5"/><line x1="80" y1="166" x2="600" y2="216.4" stroke="var(--red)" stroke-width="2" stroke-dasharray="6 4"/><line x1="80" y1="166" x2="600" y2="115.6" stroke="var(--green)" stroke-width="2.5"/><text x="300" y="74" text-anchor="middle" font-size="10.5" fill="var(--red)">Others contribute fully — my payoff: 44 → 32 (slope −0.6)</text><text x="300" y="228" text-anchor="middle" font-size="10.5" fill="var(--red)">Others contribute nothing — my payoff: 20 → 8 (slope −0.6)</text><text x="215" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--green)">Everyone contributes x — payoff each: 20 → 32 (slope +0.6)</text><circle cx="80" cy="65.2" r="6" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><circle cx="80" cy="166" r="6" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="94" y="50" text-anchor="start" font-size="10.5" font-weight="700" fill="var(--red)">Dominant strategy: x = 0 (Nash)</text><circle cx="600" cy="115.6" r="7" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2.5"/><text x="592" y="100" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--green)">Social optimum: everyone x = 20</text><rect x="420" y="142" width="170" height="46" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><text x="505" y="159" text-anchor="middle" font-size="10.5" fill="var(--ink)">MPCR = m / n = 1.6 / 4 = 0.4</text><text x="505" y="176" text-anchor="middle" font-size="10.5" fill="var(--muted)">Per token: I get 0.4, the group gets 1.6</text></svg><figcaption>The two red lines show how my payoff changes with my own contribution — whatever the others do, the slope is MPCR − 1 = −0.6, so contributing 0 is dominant. The green line is the payoff each person gets when everyone contributes together, slope m − 1 = +0.6. The individual best response points left; the collective optimum points right. That is the entire geometry of the public-goods problem.</figcaption></figure>

**What does the lab say?** John Ledyard's 1995 survey of well over a hundred public-goods experiments found results that are stable enough to be both unsettling and reassuring:

- In round one, people contribute on average **40–60% of their endowment** — far above the Nash prediction of zero, far below the optimum of 100%.
- Over ten repetitions, average contributions **decay round by round**, often to 10–20% by the last rounds.
- Higher MPCR and smaller groups raise contributions (Isaac and Walker 1988); **pre-play communication** raises them substantially, even though nothing said is binding.

Why the decay? In 2001 Fischbacher, Gächter and Fehr used a clever design that asked each subject “if the others contribute \(x\) on average, how much will you contribute?” and found distinct types: **roughly half are conditional cooperators** (they match what others give, usually a bit less), **roughly a third are free riders** (zero regardless), and the rest are mixtures. Put both types in a room: conditional cooperators see the average pulled down by the free riders and adjust downward; the next round's average is lower still, so they adjust again. The decay is not people turning selfish — it is **conditional cooperators converging on the free riders.**

Fehr and Gächter added one option in 2000: after each round, you may pay 1 token to make another player lose 3. In theory nobody would — punishment is a “second-order public good” that benefits the whole group at the punisher's private expense. In the lab, people punished low contributors eagerly, and contributions **climbed to 80–90%**. This is the same phenomenon as the social preferences of [[fairness|Stage 9.1]]: real people care about fairness as well as money, and will pay for it. This lesson's demo turns the three types, punishment and communication into switches so you can watch the curve turn.

### ③ Olson's logic: why large groups lose to small ones

Mancur Olson's *The Logic of Collective Action* (1965) translated the game above into sociology and political science. Its core is three propositions.

**Proposition one: the larger the group, the harder it is to provide the public good.** For three reasons. (a) Share: the group's total gain from the collective good is fixed, so the more members, the smaller each one's slice, while each one's cost stays the same — that is \(\text{MPCR} = m/n\) falling in \(n\). (b) Visibility: among four people everyone can see who didn't pitch in; among forty thousand nobody knows or cares. (c) Organizing cost: assembling people is itself a public good, and it gets more expensive with size.

**Proposition two: a “privileged group” provides the public good spontaneously — paid for by its largest beneficiary.** If one member's private value exceeds the entire cost, she pays for it herself and the rest ride free. In the stairwell example, the household that values the light at 120 installs it. Olson and Zeckhauser used this in 1966 to explain NATO: the United States shoulders most of the alliance's defense burden because, to the United States, the security of Western Europe is worth buying alone; smaller allies, knowing the US will buy it, rationally spend less. Olson called it **“the exploitation of the great by the small.”** US defense spending runs at roughly 3%-plus of GDP while most allies have long sat below 2%, and decades of complaint have barely moved it — because it is an equilibrium, not an oversight.

**Proposition three: large groups can be mobilized only by “selective incentives” — private benefits bundled with the public good and given only to contributors.** What keeps members in a union is often not wage bargaining (a public good non-members enjoy too) but members-only legal aid, insurance and job services; AAA sells roadside assistance and lobbies on the side; AARP sells discounts and insurance and lobbies on the side. Olson called this the **by-product theory**: lobbying is a by-product of member services. In game terms: a selective incentive raises the private return per token from MPCR to \(\text{MPCR} + b\), and as soon as \(\text{MPCR} + b > 1\), contributing becomes dominant — **it doesn't persuade people, it flips the game.** The demo's “selective incentive” button does exactly this, and you'll see that the same bonus flips the game at \(n = 4\) but fails to at \(n = 20\).

**The political corollary: concentrated interests beat diffuse ones.** US sugar import quotas keep the domestic price well above the world price, costing consumers and food manufacturers an estimated two to four billion dollars a year. Three hundred million consumers each pay roughly ten dollars more per year — nobody lobbies over ten dollars. The beneficiaries are a few thousand growers, each gaining on the order of hundreds of thousands of dollars a year — of course they lobby. **Every party acts rationally, and the result is that the interest of a few gets written into law.** This is the sociological foundation of [[rent-seeking|Stage 12.4]]'s rent-seeking: policy is not decided by what the majority wants but by who can solve their own collective-action problem.

**Now the strongest version of the critics.** Olson's logic has three real weaknesses, each backed by strong evidence. First, Elinor Ostrom ([[commons-ostrom|Stage 12.2]]) documented dozens of fisheries, irrigation systems and forests where medium-sized communities solved their public-goods problems **themselves** — through clear boundaries, graduated sanctions and local monitoring — without a state and without selective incentives. Second, the social preferences of [[fairness|Stage 9.1]] and the Fehr–Gächter results above show that real populations contain a large share of conditional cooperators, and that once free riders can be punished, even large groups sustain cooperation. Third, large-scale collective action plainly happens: Dennis Chong's 1991 study of the US civil rights movement found participants driven not by MPCRs but by reputation, community pressure and the expressive payoff of being part of history; Marwell and Oliver's *The Critical Mass in Collective Action* (1993) noted that many public goods have **accelerating** rather than linear production functions — once a small, resource-rich, highly motivated vanguard reaches critical mass, later contributions pay off, and a *larger* group is more likely to contain that vanguard. **Olson's contribution is not the claim that large groups must fail; it is the erasure of the lazy equals sign between “common interest” and “collective action,” which forces us to ask: through what mechanism did this group solve free riding?**

### ④ Seven mechanisms for providing public goods: from taxation to quadratic funding

Since the trouble is that “the private return per token is below 1,” every remedy either changes that number or changes who decides. Ordered by how much information they require, from least to most:

**Mechanism one: taxation and the state.** The bluntest and most common: coercion collects the money, government provides the good. It bypasses free riding, but imports new problems — governments are made of people with their own games (officials and lobbyists, [[rent-seeking|Stage 12.4]]), and the state does not know how much you actually want that light (the knowledge problem of [[hayek-critique|Stage 13.3]]).

**Mechanism two: Lindahl prices — the “if only we knew valuations” benchmark.** Erik Lindahl proposed in 1919 that each person face a **personalized price** equal to her marginal valuation, with all prices summing to marginal cost. If the four households value the light at 60, 40, 30 and 30 (sum 160), Lindahl prices split the 100 in the ratio 60:40:30:30 — everyone pays less than her valuation, so everyone agrees. Beautiful, but it assumes valuations are known — and once payments track stated valuations, everyone has a reason to **understate**. The Lindahl equilibrium is a benchmark for “if only everyone told the truth.”

**Mechanism three: Clarke taxes and VCG.** The VCG mechanism of [[vcg|Stage 5.3]] exists precisely to make truth-telling optimal: each person pays not her own valuation but the externality her presence imposes on others. Applied to public goods it is the Clarke tax (1971): the decision to install is made by summing reported values, and only the “pivotal” people whose reports changed the decision pay a tax. Truth-telling becomes dominant, but two practical flaws are fatal: **budget imbalance** (the tax revenue cannot be returned to participants without wrecking the incentives) and **complexity**, which is why almost no government uses it.

**Mechanism four: assurance contracts and Kickstarter.** Remove the risk of “I pay and the others don't”: each person pledges “if the total reaches 100, I pay 25; if not, I'm refunded.” If the target is missed, nobody loses; if it is hit, the good is built. This turns the prisoner's dilemma into the stag hunt of [[stag-hunt-trust|Stage 2.4]]: “everyone contributes” becomes an equilibrium (though “nobody contributes” remains another). Kickstarter's all-or-nothing rule is an assurance contract; Alex Tabarrok's **dominant assurance contract** (2000) adds a layer: the organizer promises each pledger a small payment if the campaign fails, which makes pledging a dominant strategy.

**Mechanism five: matching, lotteries and social recognition.** A matching grant (“give 1 and the foundation gives 1”) doubles the MPCR directly. Lotteries are cleverer: John Morgan proved in 2000 that **funding a public good by selling lottery tickets raises more than voluntary contributions**, because ticket buyers receive a private good (a chance to win) that partly offsets the free-riding incentive — the mathematical form of a selective incentive. Donor lists sell a different private good: status. William Harbaugh showed in 1998 that when donations are published in tiers (“Gold donors: 10,000 and above”), gifts **bunch at the bottom of each tier** — people are buying the title, not the public good.

**Mechanism six: quadratic funding — matching by headcount, not by dollars.** Buterin, Hitzig and Weyl proposed in 2019 that a project's total funding should equal **the square of the sum of the square roots of individual contributions**, with the matching pool topping up the difference. Work it through:

$$
\begin{aligned}
&\text{Total funding} = \bigl(\sqrt{c_1} + \sqrt{c_2} + \dots + \sqrt{c_k}\bigr)^{2}\\
&\text{One donor gives } 10{,}000\text{:}\ (\sqrt{10000})^{2} = 10{,}000\text{, match} = 0\\
&\text{100 donors give } 100 \text{ each:}\ (100 \times \sqrt{100})^{2} = (100 \times 10)^{2} = 1{,}000{,}000\text{,}\\
&\qquad \text{match} = 990{,}000
\end{aligned}
$$

The same 10,000 earns no match from one donor and unlocks 990,000 from a hundred — **the more people benefit, the bigger the match**, which is Samuelson's summation condition turned into a mechanism: a public good's value is how many people care, not who is richest. It is the twin of [[voting-social-choice|Stage 12.3]]'s quadratic voting, and Gitcoin and others have distributed hundreds of millions of dollars with it ([[token-governance|Stage 18.2]]). The weak point is equally obvious: split the 10,000 into 20 fake identities giving 500 each, and \((20 \times \sqrt{500})^{2} = 200{,}000\) — a match of 190,000 conjured out of nothing. That is a **Sybil attack** ([[dao-sybil|Stage 18.4]]). Without a reliable “one person, one identity,” quadratic funding is a money printer for cheaters. The demo's second tab lets you split the whale yourself.

**Mechanism seven: convert it into a club good.** Add a door: a paywall, a membership, a license. It trades some efficiency (a non-rival good ideally excludes no one) for sustainable supply: open core, Netflix, paid newsletters.

### ⑤ Founders and products: open source, reviews, teams, and the AI-era data commons

**Open-source software is a textbook public good, and textbook under-provision.** When the Heartbleed bug surfaced in 2014, OpenSSL — relied on by roughly two-thirds of the world's websites — had about one full-time developer and roughly two thousand dollars a year in donations. When Log4Shell hit in late 2021, a logging library used by countless Fortune 500 companies was maintained by a handful of volunteers in their spare time. The 2024 xz backdoor was more extreme still: an attacker spent two years “helping” an exhausted solo maintainer until handed the keys to a critical library. All three share one structure: **tens of thousands of companies ride the same bus, the MPCR is close to zero, and everyone assumes someone else is maintaining it.** The remedies map onto the list above. Google's Go, Meta's React and PyTorch are **privileged-group provision** — one company uses the thing enough to justify feeding it alone. GitHub Sponsors and Open Collective are **donor lists plus matching**. Germany's Sovereign Tech Fund, founded in 2022, is **taxation**. Tidelift and its peers, which package maintainer support for enterprises, are **club-good conversion**. If your startup stands on open-source dependencies, treat “how much we pay upstream” as a risk metric, not charity.

**Reviews are a public good, so platforms have a silence problem.** A carefully written review helps hundreds or thousands of later buyers; the writer gets a few seconds of satisfaction — \(\text{MPCR} \approx 0\). So the great majority of buyers never write one (roughly low single-digit percentages on most platforms), and those who do are either delighted or furious, which skews the sample. [[reputation-systems|Stage 17.1]] covers the selective incentives platforms design in response: Amazon Vine's free products, Yelp's elite badges, Airbnb's double-blind mutual reviews. Each is Olson's by-product theory rebuilt inside a product.

**Public goods inside the team: documentation, code review, on-call, recruiting.** Everyone benefits; the doer gets nothing on their KPIs. Holmström proved a discouraging theorem in 1982 ([[optimal-contracts|Stage 10.1]]): in a team whose output can only be shared among its members with a balanced budget, **no** sharing rule makes everyone exert efficient effort — someone always free-rides. The way out is a “budget breaker” (a boss who can withhold the whole output as punishment) or converting the public good into a visible, attributable private one: bylines on docs, code review counted in performance reviews, on-call stipends, referral bonuses. **A large part of what mature companies call “culture” is a collection of mechanisms for privatizing team public goods.**

**Standards and consortia.** USB, Bluetooth, Wi‑Fi — a standard is a public good, and setting one is collective action. [[coordination-focal|Stage 2.2]] covered the coordination half; Olson's half is that standards bodies are almost always started and funded by **a few large firms** (a privileged group), with smaller firms riding along — which is why standards so often carry the big firms' patents.

**The AI-era commons.** The training data behind large models is an enormous public good — Wikipedia, open-source code, decades of the open web — contributed freely by millions and scraped freely by a few companies. Since 2023, more and more publishers and sites have blocked crawlers; the data commons is being fenced off, a live case of **a public good depleted by free riding**. Conversely, open-weight models (Llama, Mistral and others) are public goods provided by a few firms as a privileged group, for the same reason Google feeds Go: the bigger the ecosystem, the more they gain. The hardest case is **AI safety research**: its beneficiaries are everyone, its costs fall on a few labs, and competitive pressure tempts each of them to “let someone else do safety while we race on capabilities” — a real, very high-stakes \(n\)-player prisoner's dilemma. [[mechanism-design-for-ai|Stage 19.2]] takes up how data markets and mechanisms for AI might pay for these public goods.

### ⑥ Honest limits: pure public goods are rare, and Olson is often wrong

Three self-criticisms, none optional.

**First, pure public goods are rare.** Strictly non-rival *and* strictly non-excludable goods can be counted on one hand — defense, lighthouses, basic research. Most “public goods” are impure: streetlights get crowded (rivalry rises), broadcast signals can be encrypted (excludable), open-source software can be open core. James Buchanan's 1965 theory of clubs was written for this middle ground, and the middle ground has far more remedies than the pure case. Faced with an under-provided good, ask “can we add a door?” before “should the government step in?”

**Second, the lab's decay is not all selfishness.** Later work — James Andreoni's 1988 restart experiments, for instance — found that when the same subjects start the game over, contributions jump back up to first-round levels. If decay were “learning to be selfish,” a restart should change nothing. Part of the decay is **learning** (many subjects don't understand the rules in round one) and part is **conditional cooperators' disappointment** with free riders.

**Third, Olson's pessimism is contradicted by a great deal of successful collective action.** The civil rights movement, the open-source movement, Wikipedia, countless volunteer organizations — all are counterexamples to “large groups can't provide public goods.” But the counterexamples don't retire Olson; they sharpen the question: **not “can large groups act?” but “which institution made this one act?”** — Ostrom-style graduated sanctions and local monitoring ([[commons-ostrom|Stage 12.2]]), reputation and recognition ([[reputation-systems|Stage 17.1]]), a critical mass of first movers, or slicing the public good into attributable private pieces. Institutions are equilibria ([[institutions-equilibria|Stage 12.5]]); the designer's job is to find the one in which contributing is the equilibrium. Olson hands you the diagnosis; design comes after.

## @analogy
Picture an old six-unit building whose stairwell bulb has burned out. Each household values a new bulb at 30; bulb plus labor costs 60. Six households together value it at 180 — obviously worth doing. A month later the stairs are still dark.

Every household has done the arithmetic: if I replace it, I pay 60 for 30 of value — down 30. If I don't, and someone else does, I get 30 for free. **Replacing the bulb is a six-player prisoner's dilemma.** What happened next in that building is the interesting part. A young woman who comes home late moved into the second floor. She hates the dark; to her the bulb is worth 100. She replaced it the next day, and the other five used it for free. That is Olson's “privileged group”: when one person's benefit exceeds the entire cost, the public good simply appears, and everyone else rides along with a clear conscience.

Six months later the bulb died again, and she had moved out. The building rep put all six households in a group chat: “10 each; when we reach 60, I'll buy the bulb; if we don't, everyone gets refunded.” That is an assurance contract — nobody fears “I pay and the others don't,” so all six paid. Later the rep simply posted a table in the chat: “Paid so far: units 1, 3, 5…” The two holdouts paid the next morning. That is a donor list; what it sells is face.

This building never called the government, yet it used three of this lesson's mechanisms. Olson tells you why the dark stairwell is an equilibrium; what he doesn't say is that the equilibrium moves as soon as someone changes the rules. **When you see a dark stairwell, don't start by blaming the neighbors. Ask: whose valuation is highest? Can we write a “pay only if we reach the target” contract? Can we make the payers visible?**

## @misconceptions
- **“A public good is whatever the government provides.”** — A public good is defined by **the properties of the good** (non-rival, non-excludable), not by who provides it. Open-source software, Wikipedia and lighthouses (historically often private) are public goods; postal services and public hospitals are private or club goods that happen to be state-run. Conversely, government is only one mechanism for beating free riding, alongside assurance contracts, matching, quadratic funding and club conversion.
- **“People don't pay for public goods, which proves people are selfish.”** — In the lab, first-round contributions average 40–60%, far above the selfish prediction of zero; the later decay comes mostly from conditional cooperators reacting to free riders, and restarting the game sends contributions back up. Free riding is induced by **structure** (MPCR < 1), not character. Give the same people the ability to punish free riders and contributions climb above 80%.
- **“The bigger the group, the more powerful it is, so the easier it is to get what it wants.”** — Olson's central counterintuitive result is the reverse: the bigger the group, the smaller each member's share, the lower the visibility, the higher the organizing cost, and the harder it is to act. A few thousand sugar growers can make three hundred million consumers pay precisely because the large group cannot solve its own collective-action problem. Large groups act only with selective incentives, a critical-mass vanguard, or Ostrom-style institutions.
- **“Quadratic funding fairly allocates money to the most popular public goods.”** — Only if “one wallet = one person” holds. Split 10,000 into 20 fake identities giving 500 each and the match jumps from 0 to about 190,000. Without Sybil resistance (reliable proof of identity), quadratic funding rewards whoever is best at forging identities. The mathematics is elegant; the precondition is the entire difficulty.
- **“Clarke taxes / VCG have solved the truth-telling problem for public goods; what's left is adoption.”** — VCG makes truth-telling dominant in theory, but it runs a budget imbalance (surplus tax cannot be returned without breaking incentives), is fragile to collusion, and is too complex for ordinary participants to trust — which is why almost no government has used it for public-goods decisions. The gap between “works in theory” and “usable as an institution” is the subject of [[hayek-critique|Stage 13.3]] and [[mechanism-checklist|Stage 16.3]].

## @quiz
1. Linear public-goods game: \(n = 5\), endowment 20 each, multiplier \(m = 2\). For each token contributed, how much does the contributor get back? And what does each person receive when nobody contributes versus when everyone contributes fully?
   - [ ] 2 back; 20 each if nobody contributes, 40 each if everyone does
   - [ ] 0.2 back; 20 each if nobody contributes, 20 each if everyone does
   - [x] 0.4 back; 20 each if nobody contributes, 40 each if everyone does
   - [ ] 0.4 back; 0 each if nobody contributes, 40 each if everyone does
   > \(\text{MPCR} = m/n = 2/5 =\) **0.4**: put in 1, get 0.4 back, so contributing nothing is dominant. Nobody contributes: each keeps 20. Everyone contributes fully: the pool is \(100 \times 2 = 200\), split five ways = **40** each. Nash gives 20, the optimum gives 40 — the gap is the price of free riding.

2. Olson spoke of “the exploitation of the great by the small” inside NATO. In this lesson's language, the most accurate explanation is:
   - [x] The US is a member of a “privileged group”: its own value from Western European security exceeds the whole cost, so it provides the good alone and smaller allies rationally free-ride
   - [ ] Small countries are better negotiators and force the US to pay more
   - [ ] Small countries have fewer people, so their per-capita spending is naturally lower
   - [ ] The US is bound by a selective incentive that forces it to spend more
   > Olson and Zeckhauser 1966: when one member's private benefit exceeds the entire cost of the public good, it **provides it alone**; the other members, knowing this, best-respond by contributing less. It is not about bargaining skill or population — it is an equilibrium, which is why decades of complaints have not changed it.

3. Under quadratic funding, project A has one donor giving 400 and project B has 16 donors giving 25 each (also 400 in total). What is each project's total funding (own contributions plus match)?
   - [ ] A 400, B 400 — same money, same match
   - [ ] A 400, B 1,600 — B's match is four times A's
   - [ ] A 800, B 800
   - [x] A 400, B 6,400 — B receives a 6,000 match
   > Total funding \(= \bigl(\sum \sqrt{c}\bigr)^{2}\). A: \((\sqrt{400})^{2} = 400\), match 0. B: \((16 \times \sqrt{25})^{2} = (16 \times 5)^{2} = 80^{2} =\) **6,400**, match 6,000. The same 400 unlocks fifteen times its value in matching when it comes from 16 people — headcount is the measure of a public good's value. And that is exactly why splitting A into 16 fake identities would steal the same match.

4. Fehr and Gächter's 2000 public-goods experiment added the option to “pay 1 token to make someone lose 3.” Which statement is correct?
   - [ ] The rational model predicts heavy punishment, and the experiment confirmed it
   - [x] Punishment is itself a second-order public good, so the rational model predicts nobody pays to punish; in the lab people punished eagerly and contributions climbed to 80–90%
   - [ ] Punishment drove contributions further down because people feared being punished by mistake
   - [ ] Punishment only works in two-person groups and fails as soon as groups grow
   > Punishing costs the punisher's own tokens while the benefit (higher contributions) is shared by the whole group — it is a public good in its own right, and a selfish model predicts none of it. The lab showed the opposite: people pay for fairness (the social preferences of [[fairness|Stage 9.1]]), free riders fall into line after being punished, and the contribution curve turns from decay into climb.

5. A SaaS startup's stack depends on more than 200 open-source libraries, several of which are critical and maintained by one or two volunteers. Using this lesson's framework, which judgment is most accurate?
   - [ ] Open source is a free public good; not paying is rational and poses no risk
   - [ ] The company should wait for governments or foundations to fund it; a single firm can do nothing
   - [x] This is classic public-goods under-provision: tens of thousands of firms ride the same bus and the MPCR is near zero; the firm can convert its contribution into an attributable private investment through sponsorship, hiring maintainers or buying support (club conversion), and should treat upstream funding as risk management
   - [ ] As long as the code is open, any bug will be caught quickly by “many eyes,” so payment is unnecessary
   > Heartbleed, Log4Shell and xz share one structure: everyone benefits, nobody pays, the maintainer burns out. “Many eyes” is itself a public good and equally under-provided. For a firm, sponsoring critical dependencies is not charity — it is **buying the reliability of its own share of the public good**, converting an \(\text{MPCR} \approx 0\) contribution into a private investment with a clear return.

## @further
- [Paul Samuelson (1954), “The Pure Theory of Public Expenditure”, Review of Economics and Statistics — the three-page paper that founded public-goods theory](https://www.jstor.org/stable/1925895)
- [Mancur Olson (1965), The Logic of Collective Action (Harvard University Press) — the original](https://www.hup.harvard.edu/books/9780674537514)
- [Ernst Fehr & Simon Gächter (2000), “Cooperation and Punishment in Public Goods Experiments”, AER — the classic experiment where costly punishment makes contributions climb](https://www.aeaweb.org/articles?id=10.1257/aer.90.4.980)
- [Vitalik Buterin, Zoë Hitzig & E. Glen Weyl (2019), “A Flexible Design for Funding Public Goods” — the quadratic-funding paper](https://arxiv.org/abs/1809.06421)
- [Stanford Encyclopedia of Philosophy: The Free Rider Problem — a survey of the philosophy and economics of free riding](https://plato.stanford.edu/entries/free-rider/)
