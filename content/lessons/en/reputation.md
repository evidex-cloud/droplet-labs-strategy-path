---
id: reputation
prereqs: folk-theorem, sequential-games
demo: chain-store-reputation
---

# Reputation: Why the Chain Store Fights Price Wars

## @hook
A chain store has a branch in each of 20 towns, and in each town, one after another, a challenger considers moving in. Backward induction says: a price war only loses money and deters nobody, so the chain should quietly share every market. Yet real incumbents fight, and fight hard. Selten called this the **chain-store paradox** in 1978; four years later Kreps, Wilson, Milgrom and Roberts dissolved it with one absurdly small assumption — **if challengers hold even a 5% doubt about whether the store is “crazy,”** a perfectly rational incumbent is better off acting crazy, and the earlier the better. Reputation is not a virtue; it is an asset: built by costly actions, priced by the future rents it protects, subject to depreciation, liable to expire, and capable of being manufactured by design. This lesson does the accounting.

## @intuition
Start with something from [[sequential-games|Stage 1.5]]: **a threat only counts if it is credible**. A big incumbent tells a small would-be entrant, “come in and I'll start a price war.” Backward induction asks one question: when that day comes, will the price war actually pay for you? If not, the threat is empty, and the entrant will ignore it.

In 1978 Reinhard Selten — the inventor of subgame-perfect equilibrium, and a 1994 Nobel laureate — pushed that logic all the way and arrived at a conclusion he did not like. Picture a chain with a store in each of 20 towns. In each town, in sequence, a potential entrant decides whether to enter. If it stays out, the incumbent keeps the local monopoly and earns 5. If it enters, the incumbent can accommodate (they share the market, 2 each) or fight a price war (the entrant loses 1, the incumbent earns 0).

Work backward from the last town. In town 20, fighting earns the incumbent 0 and accommodating earns 2; there are no further towns to frighten, so it accommodates. Entrant 20 knows this and enters with confidence. Now town 19: can a price war there scare entrant 20? No — entrant 20 has already worked out that you will accommodate, and nothing you do in town 19 changes that reasoning. So you accommodate in town 19 too. The argument rolls back all the way: **20 towns, 20 accommodations**. The “chain” in chain store carries no deterrent value at all.

Selten wrote that the argument was logically airtight and that he did not believe it. He was sure a real incumbent would fight hard in the first few towns, and that later entrants really would back off. That is the **chain-store paradox**: correct in theory, absurd in practice.

The resolution arrived in 1982 from four people who would all go on to win major prizes: David Kreps and Robert Wilson (Nobel 2020) in “Reputation and Imperfect Information,” and Paul Milgrom (Nobel the same year) and John Roberts in “Predation, Reputation, and Entry Deterrence.” They changed exactly one thing. Entrants are **not quite sure** what kind of incumbent they face. Probably it is a normal company that does its sums. But perhaps — with only a 5% chance — it is a “tough” type for whom fighting is an instinct, not a cost. That 5% of doubt transforms the game.

The rational incumbent now has a new option: **pretend to be tough**. Fight in the first few towns, and entrants cannot tell whether they are watching a genuine hothead or an impostor. Unable to tell, each entrant has to weigh the expected loss from walking into a fight against the expected profit from being accommodated. If the doubt is large enough, it stays out. For the incumbent, the money lost in a few early fights buys a monopoly in a dozen later towns — a spectacular trade. **Reputation is what others believe about your type; building a reputation means doing something only that type would do.**

The idea reaches far beyond chain stores. It explains why a startup refuses to discount even at the cost of a big customer, why top-tier investors almost never tear up a signed term sheet, why Amazon would accept months of lost sales in a standoff with a publisher, why a few hundred positive ratings let strangers on eBay pay an anonymous seller with confidence — and why a company on the brink of closing suddenly cannot be trusted. It also tells you, in reverse, when a reputation is **not** worth building: there is no reputation in a one-shot game, none where there is no future, and none where a name can be discarded for free. That last condition is exactly the problem that crypto ([[dao-sybil|Stage 18.4]]) and AI agents ([[ai-agents-players|Stage 19.1]]) have to confront all over again.

**In this lesson we break it into six pieces:**

- **① Selten's chain-store paradox: how backward induction strips deterrence bare**
- **② Kreps–Wilson and Milgrom–Roberts: a little doubt dissolves the paradox**
- **③ Reputation as an asset: how it is built, what it is worth, how it depreciates**
- **④ Reputation systems as institutions: extending the shadow of the future to strangers**
- **⑤ The founder's and investor's ledger: when to fight a war at a loss**
- **⑥ Limits and critiques: where reputation models are weakest**

## @mechanics
### ① Selten's chain-store paradox: how backward induction strips deterrence bare

First write out the game in a single town. The entrant moves first (enter or stay out); the incumbent moves second (fight or accommodate). Per-town payoffs, entrant first, incumbent second:

<table class="pm"><tr><th></th><th>Entrant, Incumbent</th></tr><tr><th>Stay out</th><td><span class="p1">0</span>, <span class="p2">5</span></td></tr><tr><th>Enter · incumbent accommodates</th><td class="hl"><span class="p1">2</span>, <span class="p2">2</span></td></tr><tr><th>Enter · incumbent fights</th><td><span class="p1">−1</span>, <span class="p2">0</span></td></tr></table>

Three numbers to remember: the incumbent earns 5 as a monopolist, 2 when it accommodates, 0 when it fights. **Fighting once costs 2** (from 2 down to 0); **deterring one entrant is worth 3** (from 2 up to 5). So if one fight scares off even a single future entrant, it pays. Intuitively this looks like a sure thing.

But Selten's 1978 paper “The Chain Store Paradox” showed that **as long as the game has a known end, backward induction dismantles that intuition completely**. Let there be \(N = 20\) towns, played in order, with everyone able to see what happened in earlier towns.

- **Town 20**: fighting earns 0, accommodating earns 2, and there is nobody left to frighten. Accommodate. The entrant foresees this: entering earns \(2 > 0\) from staying out. Enter.
- **Town 19**: does fighting here change what happens in town 20? No — entrant 20 reasons only about town 20 itself. So fighting in town 19 is a pure loss of 2. Accommodate; the entrant enters anyway.
- **… Town 1**: the same.

Conclusion: in all 20 towns the entrant enters and the incumbent accommodates, for a total of \(20 \times 2 = 40\). Had the incumbent been able to *credibly* commit to fighting every entrant, nobody would enter and it would earn \(20 \times 5 = 100\). Backward induction says you get none of that 60.

This is the collapse of finitely repeated games from [[folk-theorem|Stage 3.1]]: in a prisoner's dilemma known to last exactly 10 rounds, cooperation unravels from the last round backward. The difference is that most people can live with the collapse of cooperation in the dilemma, while Selten himself could not live with the collapse of the chain store. He wrote that, as the incumbent, he would fight in the early towns and expect it to work. **When a logically airtight conclusion is rejected by everyone's intuition, the model is missing something.**

### ② Kreps–Wilson and Milgrom–Roberts: a little doubt dissolves the paradox

What was missing is **uncertainty about type** — the first real deployment of Harsanyi's framework from [[bayesian-games|Stage 4.1]]. In 1982 Kreps–Wilson and Milgrom–Roberts, almost simultaneously, proposed the same amendment: entrants are unsure what kind of incumbent they face. With probability \(\varepsilon\) it is a “tough” type for whom fighting is not a cost but an instinct (perhaps the owner simply enjoys a fight; perhaps its cost structure makes price wars genuinely profitable). With probability \(1 - \varepsilon\) it is the “weak” type — Selten's calculating incumbent. Entrants know \(\varepsilon\) but not the truth.

The weak incumbent now has a new idea: **imitate the tough type**. Everything hinges on the entrant's decision rule. Its expected payoff from entering is:

$$
\begin{aligned}
E[\text{enter}] &= P(\text{fight}) \times (-1) + (1 - P(\text{fight})) \times 2\\
\text{Stay out} &\iff P(\text{fight}) \ge 2/3
\end{aligned}
$$

Call \(2/3\) the entrant's threshold \(b\). \(P(\text{fight})\) has two parts: the tough type always fights, the weak type fights with some probability. Write \(P(\text{fight}) = p + (1 - p) \times q\), where \(p\) is the entrant's current belief that the incumbent is tough and \(q\) its guess about how often a weak type fights.

**Bayesian updating is the engine of reputation.** Suppose entrants guess a weak type fights with probability \(q = 0.5\), and the prior is \(p = \varepsilon = 0.05\). The first entrant computes \(P(\text{fight}) = 0.05 + 0.95 \times 0.5 = 0.525 < 2/3\) and enters. The weak incumbent grits its teeth and fights. Every later entrant watches, and updates by Bayes' rule:

$$
p' = \frac{p}{p + (1 - p) \times q} = \frac{0.05}{0.05 + 0.95 \times 0.5} \approx 0.095
$$

Entrant 2: \(P(\text{fight}) = 0.095 + 0.905 \times 0.5 \approx 0.55\), still enters, gets fought; \(p\) rises to about 0.17. Entrant 3: \(P(\text{fight}) \approx 0.59\), enters, gets fought; \(p \approx 0.30\). Entrant 4: \(P(\text{fight}) \approx 0.65\), enters, gets fought; \(p \approx 0.46\). Entrant 5 computes \(P(\text{fight}) = 0.46 + 0.54 \times 0.5 \approx 0.73 > 2/3\) — **and stays out**. Every subsequent entrant faces the same belief and stays out, until the very last town (where everyone knows a weak type will not fight, so \(P(\text{fight}) = p = 0.46 < 2/3\), the entrant enters, and the weak type accommodates).

Total it up: four fights cost \(4 \times 2 = 8\); fifteen towns of monopoly instead of duopoly earn an extra \(15 \times 3 = 45\). The weak incumbent's total rises from 40 to 77. **A 5% doubt, leveraged by four price wars, locks up fifteen markets.** Cut \(\varepsilon\) to 1% and it takes six fights, but they still deter thirteen towns for a total of 67 — far above 40. This is exactly what you will see in the demo.

The true equilibrium is more elegant than this simplified algorithm. Kreps and Wilson proved a beautiful structure: **with \(n\) towns remaining, the entrant stays out whenever \(p \ge b^{n}\)**. The intuition: the more towns remain, the stronger the weak type's incentive to act tough (one act of toughness protects more future towns), so the less evidence an entrant needs. With \(b = 2/3\), \(b^{8} \approx 0.039\) and \(b^{7} \approx 0.059\). A prior of \(\varepsilon = 0.05\) is therefore enough that **nobody enters while 8 or more towns remain**: of 20 towns, the first 12 or 13 are quiet, and no actual fighting is needed. Only in the last 7 or so does the “endgame” begin — the weak type starts randomizing between fighting and accommodating (a mixed strategy, [[mixed-strategies|Stage 1.4]]), entrants start probing at random, the first accommodation reveals the weak type, and every remaining entrant walks in.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Kreps–Wilson threshold: with n towns left, entrants stay out iff p ≥ bⁿ (b = 2/3, ε = 0.05)</text><rect x="80" y="45" width="343" height="205" fill="var(--green-soft)"/><rect x="423" y="45" width="177" height="205" fill="var(--red-soft)"/><line x1="80" y1="250" x2="600" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="80" y1="250" x2="80" y2="45" stroke="var(--line)" stroke-width="1.5"/><text x="340" y="282" text-anchor="middle" font-size="11" fill="var(--muted)">Town t (towns remaining n = 21 − t) →</text><text x="74" y="254" text-anchor="end" font-size="10" fill="var(--muted)">0</text><text x="74" y="196" text-anchor="end" font-size="10" fill="var(--muted)">0.2</text><text x="74" y="139" text-anchor="end" font-size="10" fill="var(--muted)">0.4</text><text x="74" y="63" text-anchor="end" font-size="10" fill="var(--muted)">b = 0.67</text><text x="80" y="266" text-anchor="middle" font-size="10" fill="var(--muted)">1</text><text x="244" y="266" text-anchor="middle" font-size="10" fill="var(--muted)">7</text><text x="408" y="266" text-anchor="middle" font-size="10" fill="var(--muted)">13</text><text x="600" y="266" text-anchor="middle" font-size="10" fill="var(--muted)">20</text><line x1="80" y1="59.5" x2="600" y2="59.5" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 3"/><polyline points="80,249.9 107.4,249.9 134.7,249.8 162.1,249.7 189.5,249.6 216.8,249.3 244.2,249 271.6,248.5 298.9,247.8 326.3,246.7 353.7,245.1 381.1,242.6 408.4,238.9 435.8,233.3 463.2,224.9 490.5,212.4 517.9,193.6 545.3,165.3 572.6,123 600,59.5" fill="none" stroke="var(--red)" stroke-width="2.5"/><line x1="80" y1="235.7" x2="600" y2="235.7" stroke="var(--blue)" stroke-width="2" stroke-dasharray="6 4"/><circle cx="423.5" cy="235.7" r="6" fill="var(--orange)" stroke="var(--surface)" stroke-width="2"/><text x="90" y="226" text-anchor="start" font-size="11" font-weight="700" fill="var(--blue)">Prior ε = 0.05 (the entrants' doubt)</text><text x="540" y="120" text-anchor="end" font-size="11" font-weight="700" fill="var(--red)">Threshold bⁿ: fewer towns left, more proof required</text><text x="250" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="var(--green)">Quiet zone: ε ≥ bⁿ, nobody enters</text><text x="250" y="97" text-anchor="middle" font-size="10.5" fill="var(--muted)">the weak type never has to fight; reputation comes free</text><text x="512" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="var(--red)">Endgame: war of nerves</text><text x="512" y="97" text-anchor="middle" font-size="10.5" fill="var(--muted)">both sides mix; the first accommodation reveals all</text><text x="415" y="222" text-anchor="end" font-size="10.5" fill="var(--orange-ink)">boundary: around town 13</text></svg><figcaption>The red curve is the minimum belief bⁿ an entrant needs in order to stay out with n towns remaining; it rises exponentially as the towns run out. The blue dashed line is the prior doubt ε. Wherever blue sits above red (green zone) nobody enters; after they cross, the endgame begins (red zone). A doubt of just 0.05 turns the first 12–13 of 20 towns into a no-go area.</figcaption></figure>

In the same year Kreps, Milgrom, Roberts and Wilson jointly wrote “Rational Cooperation in the Finitely Repeated Prisoners' Dilemma,” using the same key to open the other door [[folk-theorem|Stage 3.1]] left shut. In a prisoner's dilemma known to last exactly 100 rounds, if each player holds even a sliver of doubt about whether the other might be a stubborn tit-for-tat type, rational players cooperate through most of the game and defect only in the final few rounds. **The unraveling of finitely repeated games holds only under the fragile assumption of complete information.** It is also why the “simple to the point of naive” tit-for-tat of [[tit-for-tat|Stage 3.2]] thrives in the real world: it makes others willing to believe you really are that type.

### ③ Reputation as an asset: how it is built, what it is worth, how it depreciates

Step back from the two papers and reputation acquires a precise definition: **reputation = what others believe about your type**. It has three properties of an asset.

**First, it is built by costly actions.** The weak type's price war raises \(p\) only because entrants know fighting is expensive — a weak type with no stake in the future would never throw away 2. This is Spence's signaling logic from [[signaling-lemons|Stage 4.2]], exactly: a signal conveys information if and only if it is more expensive for the “bad” type. Saying “we are tough” costs nothing, so it is cheap talk ([[cheap-talk|Stage 4.4]]); actually fighting costs 2, so it is a signal. The difference is that Spence's signal is one-shot (you earn one degree), whereas reputation is a **cumulative, Bayesian-updated** signal — every action edits a belief that persists.

**Second, it is worth the present value of the future rents it protects.** In the example, reputation was worth \(77 - 40 = 37\) across 20 towns. In general, if monopoly beats accommodation by \(\Delta = 3\) per town, the discount factor is \(\delta\), and \(m\) towns are protected, reputation is worth about \(\Delta \times (\delta + \delta^{2} + \dots + \delta^{m})\). With \(\delta = 0.9\) and \(m = 15\) that is roughly \(3 \times 7.9 \approx 24\); with \(\delta = 0.6\) it shrinks to about \(3 \times 1.5 = 4.5\). **The impatient cannot afford a reputation.** This is the other face of [[folk-theorem|Stage 3.1]]'s folk theorem: the discount factor decides not only whether cooperation can be sustained but whether a reputation is worth buying.

**Third, it depreciates — and it goes to zero at the end.** Bayesian updating runs both ways: a single accommodation drops \(p\) to 0 (in the pure-type model). Worse is the **end-game problem**: in the last town the weak type surely accommodates, so the entrant surely enters. Anyone can see when they “no longer need a reputation” — the executive about to retire, the restaurant about to close, the startup about to be acquired, the contractor in the final month of a contract — and at that moment reputation stops binding. Kreps's 1990 essay “Corporate Culture and Economic Theory” gives the answer: **hang the reputation on a name that never retires**. A company's name, a brand, a legal entity can outlive any individual, so attaching “we never cheat a customer” to the name rather than to a manager pushes the end game off to infinity. The brand thereby becomes a **hostage**: the name a firm spent decades building is precisely the collateral that makes its word good today. Tadelis (1999) went further and showed names can even be traded — which is why an old established name is worth money, and why acquiring a company is often a purchase of its reputational capital.

One more distinction that is often blurred: **a reputation for toughness versus a reputation for honesty**. The chain store builds “I will retaliate,” which works by making people afraid. A SaaS company builds “we do what we say,” which works by making people trust. The mechanism is identical (costly action plus Bayesian updating) but the purposes are opposite — one repels rivals, the other attracts trades. Confusing them causes accidents: a platform famous for punishing suppliers finds it hard to make those same suppliers believe its promises.

### ④ Reputation systems as institutions: extending the shadow of the future to strangers

The chain-store model has a hidden precondition: **later entrants can see what happened earlier**. In a small town where everyone knows everyone, that holds automatically. Between two strangers on the internet it does not — unless someone records the history and publishes it. That is what a reputation system does. It is an **institution** in the sense of [[institutions-equilibria|Stage 12.5]]: it replaces memory with records, casting [[folk-theorem|Stage 3.1]]'s shadow of the future between two people who would otherwise never meet again.

Resnick and Zeckhauser's 2002 study of early eBay data produced a surprising picture. The feedback system really did make trade among strangers possible, but its data were wildly skewed positive — praise was overwhelming, negatives rare — because a negative rating invited a retaliatory negative (buyers and sellers rated each other). The system worked, in other words, less because ratings were informative than because **the act of rating gave both parties a cheap channel for retaliation**. Cabral and Hortaçsu (2010) added that a seller's sales growth slows markedly after the first negative rating and further negatives arrive faster afterwards: once a reputation asset starts to depreciate, the depreciation accelerates.

The same institution shows up everywhere in different dress. A credit score compresses your past repayment behavior into a number and sells it to the next lender. A Michelin star lets people who have never visited a restaurant anticipate the kitchen's standard. Academic citation outsources “is this person's work reliable?” to the accumulated judgment of peers. [[reputation-systems|Stage 17.1]] covers how platforms design these systems; here we look at their shared failure modes, because each maps onto a hole in the theory:

- **Fake reviews**: the signal becomes cheap. Buying praise costs far less than making a good product, the signal loses its “more expensive for the bad type” property, and the separating equilibrium degrades into pooling ([[signaling-lemons|Stage 4.2]]).
- **Rating inflation**: eBay-style “99% positive” destroys the resolution of \(p\). When everyone is 4.9 stars, 4.9 stars carries no information.
- **The last-transaction problem**: the platform version of the end game. A seller about to close can cheat on the last few orders; an account about to be abandoned has no tomorrow. Nosko and Tadelis (2015) found that a large share of bad experiences on eBay leave no feedback at all — the “silent dissatisfaction” the system cannot see is its biggest hole.
- **Retaliatory rating**: as above, the rating itself becomes a game.

Mechanism design responds by changing the rules so that signals become expensive again and retaliation becomes impossible. The best-known example is Airbnb's 2014 switch to **simultaneous two-sided reveal**: host and guest reviews are published only after both have submitted (or the window expires), so neither can read the other's review before deciding whether to retaliate. Field experiments by Fradkin, Grewal and Holtz showed that this did raise the honesty of reviews, though by less than many expected. **A reputation system is a mechanism, and the problem it solves is still incentive compatibility: how to make telling the truth each reviewer's best option.**

### ⑤ The founder's and investor's ledger: when to fight a war at a loss

Relabel the model with founders' names and do four sums. (These are frameworks and historical cases, not investment or legal advice.)

**Sum one: the net present value of “we never discount.”** A SaaS company has 100 customers paying 100,000 a year, and every one of them probes for a discount at renewal. Today a large customer says: 20% off or we walk — a 500,000 deal. Grant it and you gain 400,000 now (instead of 0); refuse and you lose the deal. But if “they gave X 20% off” gets around — salespeople and customers talk — every customer will demand 20%, costing \(100 \times 100{,}000 \times 20\% = 2\text{ million}\) a year. At \(\delta = 0.9\) the present value of that loss is about \(2 / (1 - 0.9) = 20\text{ million}\). So as long as the probability that the discount “spreads” exceeds \(500{,}000 / 20\text{ million} = 2.5\%\), **refusing the deal is correct** — even though it looks like turning away money. This is why so many companies bend by throwing in services or extra months rather than touching the list price: a list price is an observable, transmissible signal, and a freebie is not.

**Sum two: why investors almost never retrade a term sheet.** A venture fund signs a term sheet, then finds minor issues in diligence and could, in principle, cut the price 20% and save 2 million once. But the fund's business is a dozen deals a year for decades, and the best founders get to choose their investors. Once “that fund reprices after signing” becomes common knowledge, the best companies route around it — the loss is not one deal but the quality of all future deal flow. This is the mirror image of the chain store: here the “chain store” is the fund, the “entrants” are founders, and the reputation being built is not “I will retaliate” but “my word is good.” It is why term sheets, mostly non-binding in law, are treated as near-sacred in practice — their force comes from reputation, not from the contract. [[startup-equity|Stage 10.5]] returns to designs like this inside a startup.

**Sum three: Amazon and “don't mess with us.”** Brad Stone's 2013 book *The Everything Store* recounts Amazon's early negotiating strategy toward small publishers, likened internally to a cheetah pursuing a sickly gazelle; in the 2014 standoff with Hachette, Amazon removed pre-order buttons and slowed delivery on Hachette titles — at the cost of months of sales. In this lesson's language it was a deliberate reputational investment: **toughness toward one supplier is a performance staged for thousands of others**. You may dislike it, but structurally it is the chain-store model exactly: one real cost, traded for concessions in many later negotiations.

**Sum four: when to fight a copycat at a loss.** A well-funded rival clones your product and undercuts you. Fighting — matching prices, doubling marketing — loses 3 million over a year; not fighting lets it in and permanently lowers your share and margins. Backward induction says: fighting cannot change its cost structure, so don't. The reputation model says: compute the **break-even number of deterred entrants**. If your market will see several more potential entrants over the next five years, and each one deterred protects roughly 5 million of profit in present value, then the war pays as long as it changes the mind of at least \(3 / 5 = 0.6\) — that is, **one** — future entrant. You do not need to believe you can scare everyone; you need to believe you can scare one. Conversely, if no further entrants will ever come (or if they cannot see your history), do not fight — that is Selten's world, not Kreps and Wilson's. The most important curve in the demo makes the point: **fighting one or two and then stopping is worse than never fighting at all**. Half-hearted deterrence is the most expensive kind.

Two extensions into the new economy. **Crypto** ([[dao-sybil|Stage 18.4]]): an on-chain address can be created at will, and a name that can be discarded for free cannot carry any reputation — Friedman and Resnick (2001) called this “the social cost of cheap pseudonyms.” So reputation in decentralized systems must be tied to something expensive: staked tokens, non-transferable credentials, or an unforgeable transaction history. **AI agents** ([[ai-agents-players|Stage 19.1]]): an agent that starts from zero every session, has no persistent identity and can be copied freely lives permanently in “the last town” — a player without a tomorrow has no reputation. Conversely, an agent whose every action is permanently logged and retrievable by other agents could carry a more precise reputation than any human. Where the theory still has to grow: when a “type” can be retrained, and when the cost of a reset approaches zero, does Kreps–Wilson Bayesian updating survive at all? That is one of the open problems of [[open-problems|Stage ∞.1]].

### ⑥ Limits and critiques: where reputation models are weakest

State the skeptic's strongest case first.

**First, the results are extremely sensitive to the assumed “types.”** Kreps–Wilson depends on the existence of a tough type and on entrants believing in it. Change the type — say a 5% chance the incumbent is a pushover who always accommodates — and the conclusions change completely. Fudenberg and Levine (1989) showed that a sufficiently patient player can obtain the payoff of almost any commitment type by imitating it, which means the model can “explain” almost any outcome — and that weakens its predictive bite. Subtler still is Ely and Välimäki's (2003) “bad reputation”: an honest mechanic, afraid of being mistaken for the kind who replaces parts needlessly, may refuse to do necessary major repairs — reputational pressure can push a good type into bad behavior.

**Second, multiple audiences.** A real incumbent does not face only entrants: its toughness toward entrants is watched by suppliers, regulators, employees and courts. In several American airline predation cases of the 1990s, price wars against new entrants failed to create durable deterrence and instead drew antitrust suits. A reputation built for one audience can become a liability with another.

**Third, reputation can be “claimed” cheaply.** In the model the signal must carry a real cost; in practice much of what passes for reputation is narrative — press releases, founder interviews, “our values.” That is cheap talk, not reputation. There is one test: **has this company ever actually given something up for it?**

**Fourth, how much does reputation really deter, empirically?** McGee's 1958 reexamination of the Standard Oil case, from the Chicago school, argued that predatory pricing was never rational and had hardly ever happened — the very challenge the reputation models set out to answer. Yet even after the theoretical repair, Cripps, Mailath and Samuelson (2004) proved that under imperfect monitoring (when others cannot see exactly what you did) reputation **must** die out in the long run: every bit of noise erodes belief, and the weak type always has an incentive to shirk. In the data, large firms do respond aggressively to entry, but separating “fighting for reputation” from “fighting because it pays anyway” is hard to identify.

The honest conclusion: reputation models are not a prediction machine but a **pair of glasses for seeing structure**. They tell you the conditions under which a threat is credible (a future, an audience, a doubt, a cost) and the conditions under which it is worthless (one-shot, anonymous, free renaming, an approaching end). Use them to ask the right question, not to compute the unique answer.

## @analogy
Picture a new primary-school teacher on her first day with a class known for tormenting new teachers. She has two roads. Come down hard on the very first disruption, at the cost of an unpleasant scene and maybe a complaint from a parent; or let it slide and keep the peace. Backward induction advises her: the term is only 20 weeks, and in the last week you are leaving anyway, so there is no point being strict then; nor in the second-to-last week; … so keep the peace from week one. Every experienced teacher knows this reasoning is wrong.

The reason is that the pupils are not sure what kind of teacher she is. She might be one of those “naturally strict, never yields” teachers — they have met the type. Even at a 5% chance, watching the first troublemaker get dealt with severely leaves them uneasy: is she really strict, or acting? Unable to tell, they find it safer to behave. A little unpleasantness in week one buys a dozen quiet weeks. And if she cracks down once and goes soft the second time, the pupils know at once that it was an act — the first crackdown is wasted, and she is worse off than if she had never been strict at all.

Come the last week of term, the pupils start testing again, because everyone knows she “no longer needs a reputation.” This is why well-run schools hang discipline on **the school's name** rather than on any teacher — “the rules of this school” do not retire at the end of term. That is what Kreps meant by corporate culture, and it is the whole point of the chain store's price wars: **reputation is a small doubt, ignited by one real cost, and amplified by a recorded future.**

## @misconceptions
- **“Reputation just means fame, or just means morality.”** — In game theory reputation is something precise: others' **belief** about your type, updated by costly actions. Fame is merely being known by more people; morality is your own preferences. A company can be famous with no reputation (everyone knows it breaks its word) and utterly amoral with an excellent one (it keeps its word purely because keeping it pays).
- **“The chain-store paradox proves backward induction is wrong.”** — Backward induction is fine; the assumption of **complete information** is too strong. In a world where everyone knows for certain the incumbent does its sums, accommodating in every town really is the unique subgame-perfect equilibrium. Kreps and Wilson did not overturn backward induction; they added a Nature move that draws a type first, then solved the game with the same sequential rationality.
- **“Fight one or two price wars and rivals will fear you.”** — Bayesian updating runs both ways. Fight once and then accommodate, and entrants immediately file you as the weak type; the earlier war is wasted — that is why \(V(k)\) in the demo sits below \(V(0)\) at \(k = 1, 2, 3\). Either don't build a reputation, or build it all the way past the other side's threshold; half-hearted toughness is the most expensive choice.
- **“An old reputation only grows in value and never expires.”** — Reputation is an asset priced by future rents, and it goes to zero when the future disappears: executives about to leave, shops about to close, companies about to be acquired all suddenly become untrustworthy. That is the end-game problem, and it is why brands, legal entities and institutionalized records (rating systems) matter — they push the end toward infinity.
- **“A 4.9-star rating means this seller is reliable.”** — Resnick–Zeckhauser and later studies found that in mutual-rating systems praise is heavily inflated, negatives are suppressed by retaliation, and much dissatisfaction leaves no review at all. How much 4.9 stars tells you depends on the mechanism: can parties retaliate, are reviews revealed simultaneously, how many customers stay silent? Read the rules before you read the score.

## @quiz
1. In Selten's chain-store paradox (20 towns, complete information, payoffs: stay out 0/5, enter and accommodate 2/2, enter and fight −1/0), what does backward induction conclude?
   - [ ] The incumbent fights in the first few towns and then accommodates
   - [x] The incumbent accommodates in every town and every entrant enters
   - [ ] The incumbent fights in every town and no entrant enters
   - [ ] It depends on the incumbent's patience (discount factor)
   > Work back from town 20: fighting earns 0, accommodating earns 2, and nobody is left to frighten, so accommodate. Fighting in town 19 cannot change entrant 20's reasoning, so accommodate there too — all the way back to town 1. **Under complete information, backward induction strips out all deterrence**, and patience cannot help.

2. What was the key change Kreps–Wilson and Milgrom–Roberts made in 1982 to resolve the paradox?
   - [ ] They made the game infinitely repeated
   - [ ] They assumed the incumbent is more patient than the entrants
   - [x] They gave entrants a little uncertainty about the incumbent's type (a small chance of a “tough” type)
   - [ ] They let the incumbent sign an irrevocable commitment contract in advance
   > They kept the finite horizon and backward induction and added only **type uncertainty**: with probability \(\varepsilon\) the incumbent is a tough type for whom fighting is costless (or instinctive). The weak type then has a reason to imitate the tough type, entrants cannot tell them apart, and reputation is born. Infinite repetition is [[folk-theorem|Stage 3.1]]'s route and commitment contracts are [[chicken-commitment|Stage 2.3]]'s — neither is what these papers did.

3. An entrant believes the incumbent is tough with probability \(p\) and guesses a weak type fights with probability \(q = 0.5\). Entering and being fought pays −1, entering and being accommodated pays 2, staying out pays 0. How large must \(p\) be for the entrant to stay out?
   - [x] \(p \ge 1/3\)
   - [ ] \(p \ge 1/2\)
   - [ ] \(p \ge 2/3\)
   - [ ] Any \(p > 0\) keeps the entrant out
   > The entrant stays out when \(P(\text{fight}) \ge 2/3\), and \(P(\text{fight}) = p + (1 - p) \times 0.5 = 0.5 + 0.5p\). Setting \(0.5 + 0.5p \ge 2/3\) gives **\(p \ge 1/3\)**. This is why, in the demo, a prior of 0.05 needs four fights (\(p\) rising to about 0.10, 0.17, 0.30, 0.46) before it crosses the threshold.

4. A SaaS company has 100 customers paying 100,000 a year. A large customer demands 20% off or it walks (a 500,000 deal). If the discount “spreads” to every customer the company loses 2 million a year; the discount factor is 0.9. Above what probability of spreading should the company refuse?
   - [ ] About 25%
   - [x] About 2.5%
   - [ ] About 50%
   - [ ] It should never refuse
   > The present value of the spreading loss is about \(2 / (1 - 0.9) = 20\text{ million}\); refusing costs 500,000. Refusal is right whenever \(\text{probability} \times 20\text{ million} > 500{,}000\), i.e. \(\text{probability} >\) **\(2.5\%\)**. That is the net present value of a “we never discount” reputation — it protects an entire stream of future rents, not just this deal.

5. In which of these situations does the reputation model predict that “fighting for reputation” is least worthwhile?
   - [ ] A chain store with 15 towns still to defend, where entrants can see what happened in earlier towns
   - [ ] A venture fund planning to do business for the next twenty years, in a community where founders compare notes
   - [ ] A platform seller account with years of transaction history that cannot be renamed
   - [x] A restaurant closing next month that has just received a bad review
   > Reputation is worth the **present value of the future rents it protects**. A restaurant closing next month has no future — this is the end-game problem; it is standing in “the last town,” and no costly action buys anything back. The other three all combine a future, an audience and a record, which is exactly when reputation is worth the most.

## @further
- [Kreps & Wilson (1982), “Reputation and Imperfect Information”, Journal of Economic Theory — one of the two original resolutions of the paradox](https://doi.org/10.1016/0022-0531(82)90030-8)
- [Milgrom & Roberts (1982), “Predation, Reputation, and Entry Deterrence”, Journal of Economic Theory — the independent companion paper](https://doi.org/10.1016/0022-0531(82)90031-X)
- [Kreps, Milgrom, Roberts & Wilson (1982), “Rational Cooperation in the Finitely Repeated Prisoners' Dilemma” — the same key applied to the finitely repeated dilemma](https://doi.org/10.1016/0022-0531(82)90029-1)
- [Selten (1978), “The Chain Store Paradox”, Theory and Decision — the original statement of the paradox](https://doi.org/10.1007/BF00131770)
- [Resnick & Zeckhauser (2002), “Trust Among Strangers in Internet Transactions: Empirical Analysis of eBay's Reputation System” — the classic empirical study of a reputation system](https://doi.org/10.1016/S0278-0984(02)11030-3)
