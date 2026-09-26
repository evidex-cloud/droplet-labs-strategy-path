---
id: revelation-principle
prereqs: what-is-mechanism-design, screening
demo: truth-telling-checker
---

# The Revelation Principle & Incentive Compatibility: Making Honesty Optimal

## @hook
The moment you try to design a mechanism you hit an ocean: sealed bids, open outcry, menus, bargaining protocols, voting rules… which one is best? The revelation principle says: **don't try them one by one. Any equilibrium outcome of any mechanism can be reproduced by a direct mechanism in which everyone simply reports their type — and telling the truth is an equilibrium.** An unbounded search over rule-books collapses into a problem you can write on paper: choose an allocation rule and a payment rule subject to two families of constraints, “truth is optimal” (incentive compatibility) and “everyone is willing to show up” (participation). This lesson pins down the two strengths of incentive compatibility, the three-sentence proof of the principle, its honest limits — and works every step with numbers: second-price and first-price auctions, a single-buyer pricing problem, BDM elicitation and Google's GSP.

## @intuition
The previous lesson ([[what-is-mechanism-design|Stage 5.1]]) said mechanism design is “fix the goal, then build the rules.” The trouble starts the moment you sit down to build: **there are too many possible rules.** To sell one item you can run sealed bids, an ascending auction, a descending clock, a menu, one-on-one negotiations, a lottery… Under each rule the buyers work out their own best strategies, and each rule has its own equilibrium. Finding “the best rule” in that ocean looks like searching for a needle in the sea.

In the 1970s three groups of people found the same key almost simultaneously. Allan Gibbard (1973), working on voting; Roger Myerson (1979, 1981), working on bargaining and auctions; and Dasgupta, Hammond and Maskin (1979), in a general framework, proved what came to be called the **revelation principle**: **you do not need to study all the rules. Whatever any rule achieves in any equilibrium can be reproduced by one extremely simple kind of rule — ask everyone to report their “type” (valuation, cost, preference) directly, and under this rule, telling the truth is an equilibrium.**

Why should that be possible? Picture a first-price sealed-bid auction. Your value is 80 and, after some thought, you decide to bid 40 (shading). Now change the game: you don't bid. You tell the auctioneer “my value is 80,” and the auctioneer computes the 40 you would have bid and submits it for you. Would you lie to the auctioneer? If reporting 70 were better for you, that would mean bidding 35 was better for you in the original auction — but you already worked out that 40 was your best bid. Contradiction. So in this “we bid for you” rule, **telling the truth is your best move.** The designer has simply folded your equilibrium strategy into the rule.

The power of this key is that it turns “search over all rules” into “search over one family of rules.” A direct mechanism has only two parts: an **allocation rule** (who gets what) and a **payment rule** (who pays how much). Add two families of constraints: **incentive compatibility** (truth is optimal for everyone) and **participation** (everyone is willing to take part). From that moment on, mechanism design becomes an optimization problem you can write down and solve. Myerson's optimal auction ([[optimal-auctions|Stage 6.3]]), the VCG mechanism ([[vcg|Stage 5.3]]) and the revenue equivalence theorem ([[four-auctions|Stage 6.1]]) are all computed inside this framework.

But you also need to see its edges. The principle says these outcomes **can be reproduced**, not that direct mechanisms **should be used**: the direct version may be complicated, fragile, and require the designer to know the players' distribution exactly, when real auctioneers often don't know it themselves — that is the starting point of the Wilson doctrine in [[behavioral-mechanism-design|Stage 13.2]]. It assumes the designer can commit, that nobody colludes, and that players actually play the equilibrium in question. It is an **analytical tool**, not an implementation manual.

For a founder, the value of this lesson is concrete: **every time you want the truth out of somebody — what customers would really pay, how well an employee really performed, how confident a forecaster really is — you are designing a direct mechanism.** A survey is not a mechanism, because lying costs nothing. A BDM auction is, because your answer decides whether you trade at a random price. A Brier score is, because misreporting your probability costs points. The lesson ends with a checklist you can apply tomorrow.

**In this lesson we break it into six pieces:**

- **① Two strengths of incentive compatibility: dominant-strategy IC and Bayesian IC**
- **② The revelation principle: any equilibrium of any mechanism can be replicated by a truthful direct mechanism**
- **③ What it does not say: the honest limits of the principle**
- **④ Putting it to work: the monopolist's menu, single-buyer pricing and the engine of revenue equivalence**
- **⑤ Founder applications: BDM, self-assessments, proper scoring rules and GSP's tolerated dishonesty**
- **⑥ The design recipe: a six-step checklist, and where it fails**

## @mechanics
### ① Two strengths of incentive compatibility: dominant-strategy IC and Bayesian IC

First the vocabulary. Each player \(i\) has a **type** \(\theta_i\) known only to them — a valuation, a cost, a preference; Harsanyi's word from [[bayesian-games|Stage 4.1]]. A **direct mechanism** asks everyone to report a type \(\hat{\theta}_i\) and then applies two rules: an allocation rule \(x(\hat{\theta})\) that decides who gets what, and a payment rule \(t(\hat{\theta})\) that decides who pays how much. A buyer's utility is “\(\text{value} \times \text{probability of getting the item} - \text{payment}\).” **Incentive compatibility** (Hurwicz coined the term in 1972) means: **reporting the truth, \(\hat{\theta}_i = \theta_i\), is optimal for every player.** But “optimal” comes in two strengths, and the difference matters.

**Dominant-strategy incentive compatibility (DSIC)**: whatever the others report, telling the truth is at least as good as any lie. This is the dominant strategy of [[dominance|Stage 1.2]], with “which type to report” as the strategy.

Work it through in a second-price sealed-bid auction (Vickrey 1961). Two bidders with values 80 and 60; the higher bid wins and pays the second-highest bid. Suppose bidder 2 honestly bids 60; check every deviation for bidder 1 (value 80):

- Bid \(b > 60\) (including the truthful 80): win, pay 60, surplus \(80 - 60 =\) **20**.
- Bid \(b < 60\): lose, surplus **0**.
- Bid \(b = 60\): coin flip, expected 10.

No bid beats the truthful 20. But DSIC demands “whatever the rival does,” so treat the rival's bid \(r\) as unknown and redo it:

$$
\begin{aligned}
&\text{In a second-price auction, a bidder with value } v \text{ who bids } b\\
&\qquad \text{earns } (v - r) \times \mathbf{1}[b > r]\\
&\text{Truth, } b = v\text{:}\\
&\qquad \text{if } v > r\text{, win and earn } v - r > 0\text{; if } v < r\text{, lose and earn } 0\\
&\text{In both cases that is the most any bid can earn}
\end{aligned}
$$

If \(r = 90\), truth earns 0, and any \(b > 90\) pays 90 for something worth 80 — a loss of 10. **Truth is among the best responses to every possible rival behaviour** — it is a (weakly) dominant strategy. Remember the word “weakly”: many bids tie with the truth, but none beats it.

**Bayesian incentive compatibility (BIC)**: if the others tell the truth, then telling the truth is optimal for me *in expectation*. This is much weaker — it depends on my beliefs about the others' type distribution, and on the others actually telling the truth.

Now the first-price sealed-bid auction: the highest bid wins and pays **its own** bid. Nobody tells the truth here. A bidder with value 80 who bids 80 earns nothing even when winning; if the rival bids 60, bidding 61 earns 19. So this is not a truthful mechanism at all but an **indirect mechanism**: players report bids, not values. Its equilibrium has to be computed. Let both values be independent and uniform on \([0, 100]\), and let the rival play “bid half your value.” With value 80 and bid \(b\) (\(b \le 50\)), I win when the rival's value is below \(2b\), probability \(2b/100\), so my expected surplus is \((80 - b) \times 2b/100\). Differentiate: \(160 - 4b = 0\), so \(b =\) **40** — half my value. Expected surplus: \(40 \times 0.8 = 32\). Bidding 80 earns 0; bidding 50 earns 30.

Now turn it into a direct mechanism. You report a value \(\hat{v}\) and the auctioneer bids \(\hat{v}/2\) on your behalf. You win when \(\hat{v}\) exceeds the rival's value, probability \(\hat{v}/100\), and you pay \(\hat{v}/2\):

$$
\begin{aligned}
&\text{Expected surplus} = (80 - \hat{v}/2) \times \hat{v}/100\text{;}\\
&\qquad \text{the derivative } (80 - \hat{v})/100 = 0 \text{ gives } \hat{v} = 80
\end{aligned}
$$

Truth is optimal. But notice the conditions: it relies on “the rival also reports truthfully, and values really are uniform.” If the rival switched to reporting twice their value, your best report would change. So this direct mechanism is BIC, not DSIC. The second-price auction needs no such assumption. DSIC implies BIC; the converse fails — this is why the Vickrey auction stands out among the four auctions of [[four-auctions|Stage 6.1]], and why the Wilson doctrine later favours DSIC.

### ② The revelation principle: any equilibrium of any mechanism can be replicated by a truthful direct mechanism

**Theorem (revelation principle).** Take any mechanism \(M\) — any message space, any rule \(g\) — and any equilibrium \(s^{*}\) of it (dominant-strategy or Bayesian Nash). Then there is a direct mechanism \(\hat{g}\) in which truthful reporting is an equilibrium (of the same kind), and for every profile of types \(\hat{g}\) produces **exactly the outcome** that \(M\) produces under \(s^{*}\). The dominant-strategy version is due to Gibbard (1973); the Bayesian version to Myerson (1979, 1981) and Dasgupta, Hammond and Maskin (1979).

**The proof takes three sentences.** One: define \(\hat{g}(\hat{\theta}) = g(s^{*}(\hat{\theta}))\) — on receiving the reports, the designer computes for each player the message they would have sent under \(s^{*}\), then applies the original rule. Two: if some type \(\theta\) could do better in \(\hat{g}\) by reporting \(\theta'\), then in \(M\) that player could do equally better by playing \(s^{*}(\theta')\) instead of \(s^{*}(\theta)\), because \(\hat{g}(\theta', \cdot)\) is just \(g(s^{*}(\theta'), \cdot)\). Three: that contradicts \(s^{*}\) being an equilibrium of \(M\); so truth is an equilibrium of \(\hat{g}\), and the outcomes coincide point by point.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowRPen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--muted)"/></marker><marker id="arrowRPenO" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The revelation principle: fold the equilibrium strategy into the rule and truth becomes optimal</text><g font-size="10.5" fill="var(--muted)"><text x="60" y="44">Indirect mechanism (e.g. first-price auction: players must work out how much to shade)</text><text x="60" y="178">Direct mechanism (players only report a type)</text></g><rect x="150" y="50" width="360" height="56" rx="8" fill="none" stroke="var(--orange)" stroke-width="1.2" stroke-dasharray="5 4"/><g fill="var(--surface-2)" stroke="var(--line)"><rect x="60" y="58" width="80" height="40" rx="6"/><rect x="300" y="58" width="80" height="40" rx="6"/><rect x="400" y="58" width="100" height="40" rx="6"/><rect x="60" y="186" width="80" height="40" rx="6"/><rect x="160" y="186" width="120" height="40" rx="6"/></g><rect x="160" y="58" width="120" height="40" rx="6" fill="var(--blue-soft)" stroke="var(--blue)"/><g fill="var(--green-soft)" stroke="var(--green)"><rect x="520" y="58" width="100" height="40" rx="6"/><rect x="520" y="186" width="100" height="40" rx="6"/></g><rect x="300" y="186" width="200" height="40" rx="6" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="1.5"/><g font-size="11" fill="var(--ink)" text-anchor="middle"><text x="100" y="83">True type θ</text><text x="220" y="75">Player computes</text><text x="220" y="90">equilibrium s*(θ)</text><text x="340" y="75">Bid / message</text><text x="340" y="90">m = s*(θ)</text><text x="450" y="83">Rule g(m)</text><text x="570" y="83">Outcome (x, t)</text><text x="100" y="211">True type θ</text><text x="220" y="203">Report truthfully</text><text x="220" y="218">θ̂ = θ</text><text x="400" y="203">Designer plays s*(θ̂) for you,</text><text x="400" y="218">then applies g: ĝ = g∘s*</text><text x="570" y="211">Same outcome</text></g><g stroke="var(--muted)" stroke-width="1.5" marker-end="url(#arrowRPen)"><line x1="140" y1="78" x2="158" y2="78"/><line x1="280" y1="78" x2="298" y2="78"/><line x1="380" y1="78" x2="398" y2="78"/><line x1="500" y1="78" x2="518" y2="78"/><line x1="140" y1="206" x2="158" y2="206"/><line x1="280" y1="206" x2="298" y2="206"/><line x1="500" y1="206" x2="518" y2="206"/></g><path d="M330 106 V140 H400 V182" fill="none" stroke="var(--orange)" stroke-width="1.8" marker-end="url(#arrowRPenO)"/><g font-size="10.5" fill="var(--orange-ink)"><text x="410" y="132">Simulate: fold s* and g into</text><text x="410" y="146">one rule ĝ(θ̂) = g(s*(θ̂))</text><text x="410" y="160">— nobody solves for equilibrium</text></g><g font-size="10.5" fill="var(--muted)" text-anchor="middle"><text x="320" y="246">Why truth is an equilibrium: if misreporting θ′ paid off in the direct mechanism,</text><text x="320" y="262">then playing s*(θ′) would have paid off in the original — contradicting that s* is an equilibrium.</text><text x="320" y="278">Both rows give every type profile the same allocation and the same payment.</text></g></svg><figcaption>Top row: any indirect mechanism (say a first-price auction), where players must compute their own equilibrium strategy. Bottom row: its “direct” version — the designer folds \(s^{*}\) into the rule, players only report their type, truth becomes an equilibrium, and the outcome is identical point by point.</figcaption></figure>

**Why is this the most important theorem in mechanism design?** Because it turns an uncountable problem into a solvable one. Before it, “the optimal auction” meant comparing every conceivable rule-book, a space that cannot even be written down. After it, anything any mechanism can do, some direct mechanism can do, and a direct mechanism is just two functions \(x(\hat{\theta})\) and \(t(\hat{\theta})\). The designer's problem becomes:

$$
\begin{aligned}
&\text{Over all } (x, t)\text{, maximize the objective}\\
&\qquad \text{(efficiency, revenue, fairness…), subject to:}\\
&\text{IC: for every } i\text{, every true } \theta_i \text{ and every lie } \theta'_i\text{,}\\
&\qquad \theta_i\cdot x_i(\theta_i, \theta_{-i}) - t_i(\theta_i, \theta_{-i}) \ge \theta_i\cdot x_i(\theta'_i, \theta_{-i}) - t_i(\theta'_i, \theta_{-i})\\
&\text{IR: every type's utility from participating} \ge \text{its outside option (usually 0)}\\
&\text{(dominant-strategy version: IC holds for every } \theta_{-i}\text{;}\\
&\qquad \text{Bayesian version: take expectations over } \theta_{-i} \text{ on both sides)}
\end{aligned}
$$

With finitely many types this is a linear program you can solve by hand. **“Search over all rule-books” has become “pick two functions subject to a set of inequalities.”** Myerson's 1981 optimal auction, the Clarke (1971) and Groves (1973) mechanisms behind VCG, and the Myerson–Satterthwaite (1983) impossibility theorem are all derived from exactly this set of inequalities.

### ③ What it does not say: the honest limits of the principle

The principle is routinely misused as “so we only ever need direct mechanisms.” It says no such thing. First, the strongest version of what it does say: it is a theorem **about the feasible set** — it characterizes exactly which outcomes any mechanism can achieve, which is what makes impossibility theorems ([[impossibility|Stages 5.4]] and 5.5) possible at all: to prove “no mechanism can do X,” prove it for IC and IR direct mechanisms. Now the four things it does not promise.

**One: it does not say direct mechanisms are good in practice.** The direct version of a first-price auction requires the auctioneer to know the value distribution in order to compute \(s^{*}(\hat{\theta})\) for you. Get the distribution wrong and “tell the truth” is no longer optimal. Robert Wilson drew the conclusion in 1987 that became known as the **Wilson doctrine**: good mechanisms should depend as little as possible on the designer's common knowledge of distributions and beliefs — precisely the case for DSIC mechanisms (second-price, English, VCG), and the starting point of [[behavioral-mechanism-design|Stage 13.2]] and of the Hayekian critique in [[hayek-critique|Stage 13.3]]. Indirect mechanisms also often **aggregate information** in a way direct ones cannot: in an English auction bidders watch when others drop out and revise their estimates, softening the winner's curse of [[winners-curse|Stage 6.2]].

**Two: it assumes the designer can commit.** \(\hat{g}\) requires the designer to apply \(x\) and \(t\) exactly as announced once the reports are in. If a buyer reports a value of 80 and the seller promptly sets the price at 80, nobody will report truthfully next time. This is the **ratchet effect**, the mechanism-design version of the commitment problem in [[sequential-games|Stage 1.5]], and the founder's most common mistake: ask customers “what would you pay?”, then charge them exactly that. They only need to learn once.

**Three: it says nothing about which equilibrium gets played.** In the direct mechanism, truth is *an* equilibrium — usually not the only one. The second-price auction with values 80 and 60 has another: bidder 1 bids 100, bidder 2 bids 0. Any bid below 100 by bidder 2 loses and earns 0, any bid above 100 pays 100 for something worth 60; bidder 1 wins and pays 0. Nobody wants to deviate — the old multiplicity problem of [[nash-equilibrium|Stage 1.3]], on which the principle is silent. Laboratory bids in second-price auctions also depart systematically from truth, as [[does-anyone-play-nash|Stage 13.1]] discusses.

**Four: collusion and Sybils break it.** Incentive compatibility is a property about **one player's unilateral** deviation. The second-price auction is in fact unusually easy for a bidding ring to exploit: the ring member with the highest value bids truthfully, the rest bid 0, and the winner's price drops from 60 to 0 — and the arrangement is self-enforcing, because no ring member can gain by deviating alone (Robinson's 1985 observation; rings in first-price auctions, by contrast, are unstable). Now imagine one person entering under many identities — a Sybil attack: VCG and quadratic funding both fall apart; [[dao-sybil|Stage 18.4]] is about designing mechanisms when identity cannot be verified.

### ④ Putting it to work: the monopolist's menu, single-buyer pricing and the engine of revenue equivalence

**A menu is a direct mechanism.** The screening menu \(\{(q_L, p_L), (q_H, p_H)\}\) of [[screening|Stage 4.3]] can be restated as “report your type; high types receive \((q_H, p_H)\), low types receive \((q_L, p_L)\)” — a direct mechanism whose two self-selection constraints are exactly two IC constraints. Conversely, any single-agent direct mechanism can be rewritten as a menu (the **taxation principle**).

**The single-buyer problem: derive a price as a mechanism.** One buyer whose value \(v\) is uniform on \([0, 100]\); the seller's cost is 0. The seller may use any direct mechanism \((x(\hat{v}), t(\hat{v}))\): you report a value, I decide with what probability you get the item and what you pay. Start with the simplest candidate, a **posted price of 50**: a report of 50 or more trades at 50, anything less does not trade. \(\text{Revenue} = \text{price} \times \text{probability of sale} = p \times (1 - p/100)\); the derivative \(1 - p/50 = 0\) gives \(p = 50\) and expected revenue **25**.

Is it IC? The report affects one thing only: whether you trade at the fixed price 50. A buyer worth 70 earns 20 by telling the truth, 0 by claiming 40, and still 20 by claiming 90. A buyer worth 30 earns 0 by telling the truth and −20 by claiming 60. **Nobody can improve by lying** — and with one player, DSIC and BIC coincide. IR holds too.

Could a cleverer mechanism beat 25? That is where the principle's second gift comes in.

**The envelope formula: the engine of payoff equivalence.** Let \(U(v)\) be the expected utility a buyer of value \(v\) gets from telling the truth in some IC mechanism. IC means the buyer is already at an optimum at the truthful report, so when the type shifts slightly, the gain from changing the report is zero (first-order condition); what remains is “my value rose, and I get the item with probability \(x(v)\)”:

$$
\begin{aligned}
&U'(v) = x(v)\text{, hence } U(v) = U(0) + \int_0^v x(s)\,ds\\
&\text{Expected payment } t(v) = v\cdot x(v) - U(v)
\end{aligned}
$$

In words: **under IC, a type's expected utility is pinned down by the allocation rule, up to the constant \(U(0)\)** — fix the allocation and the payments have no freedom left. Check it on the posted price of 50: \(x(v)\) is 0 below 50 and 1 above, so \(U(v) = \max(0, v - 50)\) and \(t(v) = 50\) for \(v \ge 50\) — the formula hands back the price we chose. Go one step further: write revenue in terms of \(x\) and integrate by parts and you get \(\text{revenue} = E[\psi(v)\cdot x(v)]\), where \(\psi(v) = v - (1 - F(v))/f(v)\); for the uniform distribution \(\psi(v) = 2v - 100\). To maximize, give the item when \(\psi(v) > 0\), i.e. \(v > 50\), and withhold it otherwise — **that is exactly the posted price of 50, and 25 is the ceiling.** This \(\psi\) is the virtual value; Myerson's optimal auction in [[optimal-auctions|Stage 6.3]] is nothing but its generalization to many buyers.

Now use it with two buyers. Values independent and uniform on \([0, 100]\); in any IC mechanism that gives the item to the higher value, \(x(v) = P(\text{rival's value} < v) = v/100\). So \(U(v) = v^{2}/200\), a buyer with value 80 expects utility 32, and their expected payment is \(80 \times 0.8 - 32 =\) **32**. Verify: in the second-price auction they win with probability 0.8 and pay the rival's conditional expected value 40, so \(0.8 \times 40 = 32\); in the first-price auction they bid 40 and win with probability 0.8, again 32. **Type by type, the expected payment is the same in both auctions** — the revenue equivalence theorem of [[four-auctions|Stage 6.1]]; the seller expects \(100/3 \approx 33.3\) under either format. No coincidence: it is an immediate corollary of the envelope formula. Same allocation + same utility for the lowest type \(\Rightarrow\) same payments.

### ⑤ Founder applications: BDM, self-assessments, proper scoring rules and GSP's tolerated dishonesty

Every time you want someone to tell you the truth, you are designing a mechanism, and the first question is always the same: **does lying cost anything?** Five settings.

**Pricing research.** The common tool is Van Westendorp's price sensitivity meter (1976): ask users four prices — “so cheap you'd doubt the quality,” “a bargain,” “expensive,” “too expensive to buy.” Its virtues first: it is cheap, fast and draws an acceptable price range. But it is not incentive compatible: answers cost nothing, so users shade down (“maybe it'll be cheaper later”) or shade up to look generous. The **BDM mechanism** of Becker, DeGroot and Marschak (1964) is the incentive-compatible alternative. Give the user a real product, ask for a willingness to pay \(w\), then draw a random price \(p\) from a pre-announced range, say \([0, 60]\). If \(p \le w\) the user must buy at \(p\); otherwise there is no trade. Why is truth optimal? Your \(w\) determines only *at which prices you trade*, never *what you pay* — you always pay the random \(p\). A user worth 30 who states 20 misses good trades whenever \(p\) lands in \((20, 30]\): expected loss \((1/60) \times \int_{20}^{30} (30 - p)\,dp \approx 0.83\). Stating 40 forces a loss-making purchase whenever \(p\) lands in \((30, 40]\): expected loss again \(\approx 0.83\). Only \(w = 30\) loses on neither side; the demo's second tab lets you draw 2,000 prices yourself. Be honest about BDM's costs: it needs a real product and real transactions; the random price range is itself an anchor in the sense of [[prospect-theory|Stage 8.2]]; and many participants do not fully grasp the rule and understate. In practice, use Van Westendorp to draw the range and BDM to calibrate it.

**Self-assessments and peer review.** Why does “rate your own performance” produce a wall of “exceeds expectations”? Because reporting high costs nothing and may affect the raise — the cheap talk of [[cheap-talk|Stage 4.4]], not a mechanism. To make it incentive compatible, the report must be tied to a verifiable consequence. The classic design is the **menu of targets** (the Soviet-style scheme analysed by Weitzman in 1976): the employee names a target \(T\); the bonus is \(a\cdot T + b\cdot(\text{actual} - T)\) if the target is exceeded, or \(a\cdot T - c\cdot(T - \text{actual})\) if it is missed, with \(c > a > b\). Take \(a = 0.3\), \(b = 0.1\), \(c = 0.5\) and an employee who expects to deliver 100. Reporting 100 pays 30; reporting 120 pays \(36 - 0.5 \times 20 = 26\); reporting 80 pays \(24 + 0.1 \times 20 = 26\). **The truthful target is strictly optimal**: the penalty rate \(c\) for boasting exceeds the reward rate \(a\), and the compensation rate \(b\) for sandbagging is below \(a\). Peer review works the same way: pay reviewers for agreement with other reviewers (the “peer prediction” of Miller, Resnick and Zeckhauser, 2005), so that “everyone rates everyone highly” finally costs something — the problem platform rating systems face in [[reputation-systems|Stage 17.1]].

**Forecasts and proper scoring rules.** Ask the team “what is the probability this feature ships next quarter?” and you usually hear 90%. To make the reported probability equal the true belief, use a **proper scoring rule**, classically Brier's 1950 score: report \(q\), observe outcome 1 or 0, penalty \((q - \text{outcome})^{2}\). If you truly believe 0.7: reporting 0.7 has expected penalty \(0.7 \times 0.09 + 0.3 \times 0.49 = 0.21\); reporting 0.9 has \(0.7 \times 0.01 + 0.3 \times 0.81 = 0.25\); reporting 1.0 has 0.30. Differentiate and the optimum is exactly \(q = \text{belief}\). The counterexample is the “linear rule” (score \(q\) if the outcome is 1): it rewards extremes, so someone who believes 0.7 reports 1.0 — not IC. Prediction markets are the multi-person version ([[voting-social-choice|Stage 12.3]] compares them with voting rules, [[token-governance|Stage 18.2]] covers their on-chain form).

**Google's ad auction: a deliberately non-truthful mechanism.** GSP, the generalized second-price auction, charges each advertiser the next-highest bid. It is **not** incentive compatible. The example from Edelman, Ostrovsky and Schwarz (2007): three advertisers with values per click 10, 4 and 2, two slots with 200 and 199 clicks. Advertiser 1 bids truthfully at 10: first slot, pays 4 per click, surplus \((10 - 4) \times 200 = 1{,}200\). Bid 3 instead: second slot, pays 2, surplus \((10 - 2) \times 199 = 1{,}592\). Why does Google tolerate this? Because GSP has a “locally envy-free” equilibrium whose outcome coincides with VCG's and whose revenue is at least VCG's — in the language of the revelation principle, **the direct version of GSP at that equilibrium is VCG.** The rule is simple and advertisers bid through algorithms anyway, so there was no reason to switch; Facebook chose VCG directly. [[ad-auctions|Stage 6.5]] opens up this market.

**AI: honest reports from agents, and from the humans who rate them.** The heart of RLHF is an elicitation mechanism: show a person two answers and ask which is better. Raters are paid per task, with no score against a ground truth, so honesty pays no better than clicking fast — hence gold-standard questions and peer-prediction-style agreement rewards; otherwise you are training on “rater fatigue” rather than “human preference.” [[mechanism-design-for-ai|Stage 19.2]] writes alignment as a principal–agent problem. When the reporter is an AI agent bidding or negotiating on your behalf, the designer should prefer DSIC: you do not know the agent's beliefs, cannot assume it computes a Bayesian equilibrium, and several agents may be copies of one model that “collude” by construction — [[ai-agents-players|Stage 19.1]] discusses this new kind of player.

### ⑥ The design recipe: a six-step checklist, and where it fails

The whole lesson compressed into a whiteboard checklist:

- **Step one: write down the types.** Who holds private information, what is it — a value, a cost, an ability, a belief — and what do you know about its distribution? No types, no mechanism.
- **Step two: fix the goal and choose the allocation rule \(x(\hat{\theta})\).** Efficiency (to the highest value), revenue (to the highest virtual value), fairness (quotas)… The principle lets you think directly in allocation rules without imagining a rule-book.
- **Step three: compute the payments \(t(\hat{\theta})\) from the envelope formula, or prove none exist.** IC has a hard gate: **the allocation must be monotone in type** — a higher value cannot mean a lower probability of getting the item. If it is not monotone, no payment rule makes truth optimal: “give scarce slots preferentially to those who value them less” is unimplementable in any mechanism with money.
- **Step four: check participation and budget.** Is the lowest type willing to show up (IR)? Do the payments need an outside subsidy (budget balance)? [[myerson-satterthwaite|Stage 5.5]] proves that in bilateral trade, IC + IR + budget balance + efficiency cannot all hold at once.
- **Step five: ask whether a simpler indirect mechanism implements the same outcome.** The English auction for the second-price auction, the menu for the report — indirect versions are often more robust, easier to explain and aggregate information. Analyze with direct mechanisms; implement with indirect ones.
- **Step six: stress-test.** Wrong distribution (Wilson doctrine)? Two players colluding? One person with ten identities? Can you really commit not to change the rules? Other equilibria? [[mechanism-checklist|Stage 16.3]] expands this checklist into its full version.

Two forward pointers. The VCG mechanism of [[vcg|Stage 5.3]] is a complete solution to step three: **given the goal “efficient allocation,” the VCG payments are the ones that make it DSIC** — each player pays the external cost they impose on others. [[impossibility|Stages 5.4]] and 5.5 are where the recipe fails: without money, with three or more alternatives and unrestricted preferences, no non-dictatorial DSIC mechanism exists (Gibbard–Satterthwaite); when both buyer and seller hold private information, efficiency and budget balance cannot coexist (Myerson–Satterthwaite). Knowing where the recipe breaks matters as much as knowing the recipe.

## @analogy
Imagine you are buying a used car but you are bad at haggling, so you hire a broker who knows the market inside out: how much sellers inflate their asking price, when to pretend to walk away, how to squeeze the final offer. You have to tell the broker one thing only: **the most you would pay.**

Would you lie to the broker? Suppose your true ceiling is 80,000. Tell them “60,000” and the broker walks away from anything above it — a car you could have had for 70,000, and valued at 80,000, slips through your fingers. Tell them “100,000” and the broker closes at 90,000 — you overpaid by 10,000 for a car worth 80,000 to you. Only the truth makes every battle the broker fights exactly the one you would have fought yourself. **Haggling is an indirect mechanism; the broker turns it into a direct one — “state your ceiling” — in which truth is optimal.** That is the revelation principle.

The same picture draws the boundaries. The broker must actually know the market — if their read is wrong, the strategy they play for you is no longer your best one (the Wilson doctrine). They must keep your number secret — whisper your 80,000 to the seller and you will lie next time (the commitment problem). And they must not be working for the seller too (collusion). So the principle does not tell you to always hire a broker. It tells you that **when you analyze any negotiation, you may pretend there is a perfect broker and ask one question: under what rules would people tell that broker the truth?**

## @misconceptions
- **“The revelation principle shows that the best mechanism is always one where people report their types directly.”** — It says only that any equilibrium outcome **can be** replicated by a direct mechanism, not that direct mechanisms are **better**. The direct version of a first-price auction requires the designer to know the value distribution; an English auction aggregates information during bidding and softens the winner's curse, which a one-shot report cannot do. The principle is an analytical tool: compute the feasible frontier with direct mechanisms, then implement with simple, robust indirect ones (the Wilson doctrine, [[behavioral-mechanism-design|Stage 13.2]]).
- **“Incentive compatibility is just a property a mechanism has or lacks — there are no degrees.”** — There are at least two strengths. Dominant-strategy IC (the second-price auction) requires truth to be optimal whatever the others report. Bayesian IC (the direct version of the first-price auction) only requires truth to be optimal in expectation, assuming the others tell the truth and the distribution is what the designer believes. The first implies the second, not the reverse, and in practice it demands far less knowledge from the designer.
- **“Everyone shades their bids in a first-price auction, so it is a ‘bad,’ non-incentive-compatible mechanism.”** — The first-price auction is an indirect mechanism: players report bids, not values, so “truth” does not even apply to it. Make it direct via the revelation principle (report your value, the auctioneer bids half of it) and truth is a Bayesian Nash equilibrium, with expected payments identical type by type to the second-price auction — revenue equivalence ([[four-auctions|Stage 6.1]]). Shading is not a defect; it is the equilibrium strategy, and the seller's expected revenue is no lower for it.
- **“If a mechanism is incentive compatible, you don't need to worry about manipulation.”** — IC guards only against **one player's unilateral** deviation. The second-price auction is exactly the format a bidding ring exploits most easily (the highest-value member bids truthfully, the rest bid 0, and the arrangement enforces itself); VCG and quadratic funding are broken by one person with many identities (Sybil attacks, [[dao-sybil|Stage 18.4]]). Collusion and identity require extra design, and the revelation principle is silent about them.
- **“Ask enough people in a survey what they would pay and average the answers — that reveals true willingness to pay.”** — A costless answer is not incentive compatible: people understate to get a lower price later, or overstate to look generous, and averaging does not cancel a systematic bias. BDM elicits the truth because your stated price decides only *at which random prices you trade*, never *what you pay*, so a lie in either direction has a computable expected loss. Before asking for the truth, work out what lying costs.

## @quiz
1. In a second-price sealed-bid auction, bidder 1 has value 80 and bidder 2 bids 60. Which statement is correct?
   - [ ] Bidding 70 is better than bidding 80 for bidder 1 because the price paid is lower
   - [x] Any bid above 60 (including 80) earns bidder 1 a surplus of 20; no bid beats the truth
   - [ ] Bidding 100 wins and earns more, because higher bids win more often
   - [ ] Bidder 1 should bid 61, just enough to beat the rival
   > In a second-price auction the winner pays the **second-highest bid**, which does not depend on their own bid. Any \(b > 60\) wins and pays 60, surplus 20; any \(b < 60\) loses, surplus 0. Truth is a (weakly) dominant strategy: many bids tie with it, none beats it. Option A confuses the first-price and second-price formats.

2. The core of the revelation principle's proof is that the designer “plays the equilibrium strategy for you.” Why is truth an equilibrium of the resulting direct mechanism?
   - [ ] Because the designer punishes anyone who lies
   - [ ] Because a direct mechanism admits only one possible report
   - [x] Because if lying \(\theta'\) were better in the direct mechanism, playing \(s^{*}(\theta')\) would be better in the original — contradicting that \(s^{*}\) is an equilibrium
   - [ ] Because truth is always a dominant strategy
   > The direct mechanism is defined as \(\hat{g}(\hat{\theta}) = g(s^{*}(\hat{\theta}))\). The outcome from reporting \(\theta'\) is exactly the outcome from playing \(s^{*}(\theta')\) in the original mechanism, and \(s^{*}\) being an equilibrium means that switch cannot help. So truth cannot be worse in \(\hat{g}\). Note the conclusion is an equilibrium “of the same kind” — dominant in, dominant out; Bayesian in, Bayesian out — which is why option D overreaches.

3. A buyer's value is uniform on \([0, 100]\) and the seller's cost is 0. What optimal direct mechanism do the revelation principle and the envelope formula deliver?
   - [x] A posted price of 50 with expected revenue 25, which no IC mechanism can beat
   - [ ] Charge each buyer their reported value, expected revenue 50
   - [ ] A posted price of 25 with expected revenue 18.75
   - [ ] Random trade with report-dependent prices, expected revenue about 33
   > \(\text{Revenue} = E[\psi(v)\cdot x(v)]\), and for the uniform distribution the virtual value \(\psi(v) = 2v - 100\) is positive only when \(v > 50\). So the optimum is “sell if \(v \ge 50\),” i.e. a **posted price of 50**, revenue \(50 \times 0.5 = 25\). “Charge the reported value” is not IC (everyone reports 0). This is the single-buyer case of Myerson's optimal auction in [[optimal-auctions|Stage 6.3]].

4. You want to measure users' true willingness to pay for a new feature. Which of these methods is incentive compatible?
   - [ ] A survey question: “What is the most you would pay for it?”
   - [ ] Van Westendorp's four questions: too cheap / bargain / expensive / too expensive
   - [ ] Tell users “we will charge you the price you name,” then ask what they would pay
   - [x] BDM: the user states a willingness to pay \(w\), a price \(p\) is drawn from an announced range, and they buy at \(p\) if \(p \le w\)
   > In BDM your stated price decides only *at which random prices you trade*, never *what you pay*, so overstating forces loss-making purchases and understating forfeits profitable ones — **truth loses on neither side.** The survey and the four questions cost nothing to answer, so they are not IC; “we'll charge what you name” makes everyone understate (the mirror image of the commitment problem — the designer turns the report straight into the price).

5. Google's GSP ad auction is not incentive compatible (example: values 10, 4, 2; slots with 200 and 199 clicks; advertiser 1 earns 1,200 by bidding 10 truthfully but 1,592 by bidding 3). Why is this tolerated?
   - [ ] Because advertisers do not know how to shade their bids
   - [x] Because an equilibrium of GSP replicates VCG's outcome with revenue at least as high, and the rule is simpler — its “direct version” is VCG
   - [ ] Because incentive compatibility is impossible in multi-item auctions
   - [ ] Because Google later replaced it with an English auction
   > Edelman, Ostrovsky and Schwarz (2007) showed GSP has a “locally envy-free” equilibrium whose allocation and payments coincide with VCG's. In the language of the revelation principle, GSP is an indirect mechanism whose direct version at that equilibrium is VCG ([[vcg|Stages 5.3]] and 6.5). VCG itself is IC in multi-item settings, so C is wrong; D is not what happened.

## @further
- [Nobel Prize 2007 (Hurwicz, Maskin, Myerson) — scientific background: the authoritative survey of mechanism design theory and the revelation principle](https://www.nobelprize.org/prizes/economic-sciences/2007/advanced-information/)
- [Roger Myerson (1981), “Optimal Auction Design”, Mathematics of Operations Research — the original derivation of the optimal auction from the revelation principle and the envelope formula](https://pubsonline.informs.org/doi/10.1287/moor.6.1.58)
- [Becker, DeGroot & Marschak (1964), “Measuring Utility by a Single-Response Sequential Method”, Behavioral Science — the original BDM paper](https://onlinelibrary.wiley.com/doi/10.1002/bs.3830090304)
- [Edelman, Ostrovsky & Schwarz (2007), “Internet Advertising and the Generalized Second-Price Auction”, AER — why GSP is not IC yet equivalent to VCG](https://www.aeaweb.org/articles?id=10.1257/aer.97.1.242)
- [Tim Roughgarden, Twenty Lectures on Algorithmic Game Theory — lecture notes (lectures 2–5: Myerson's lemma, the revelation principle and VCG)](https://timroughgarden.org/f13/f13.html)
