---
id: bayesian-games
prereqs: nash-equilibrium, mixed-strategies
demo: bayesian-type-game
---

# Not Knowing Who You Face: Bayesian Games & Harsanyi's Types

## @hook
In every game so far you knew your opponent's payoff table. In real life you almost never do: you don't know a rival's costs, a buyer's willingness to pay, or whether a partner is reliable. In 1967–68 John Harsanyi found an elegant way to turn “I don't know who they are” into a solvable problem: **let Nature move first and draw each player's “type,”** with each player knowing only their own type plus a prior distribution everyone shares. A strategy becomes “if I am this type, I do this,” and an equilibrium becomes a best response that holds for every type — the Bayesian Nash equilibrium. In this lesson you will learn how to decide whether to enter a market or how much to bid when you don't know who is on the other side, how Bayes' rule turns observed clues into updated beliefs, and why uncertainty about the other side is the source of most real strategic tension.

## @intuition
Imagine you are deciding whether to enter a market that already has an incumbent. [[sequential-games|Stage 1.5]] taught you the procedure: draw the game tree, ask whether the incumbent would start a price war after you enter, and reason backward. But that tree hides a deep assumption — **you know the incumbent's payoffs**. In reality you don't. Its costs might be low (a price war doesn't hurt, so it fights) or high (it can't afford one, so it accommodates). You are not facing one opponent; you are facing a cloud of probability: 60% wolf, 40% sheep.

Before 1967, game theory had almost nothing to say about this. The difficulty was not just “I don't know his payoffs.” It was an infinite regress: he doesn't know whether I know; I don't know whether he knows that I don't know … the modeling never ends. In a three-part paper published in Management Science in 1967–68, “Games with Incomplete Information Played by ‘Bayesian’ Players,” John Harsanyi cut through the regress with a single move — one that earned him the 1994 Nobel Prize alongside Nash and Selten:

**Let Nature move first.** Before the game begins, a fictitious player called Nature rolls dice and draws each player's **type** — a bundle of everything about that player you don't know: costs, valuation, preferences, even beliefs. Each player learns their own type, not the others', but everyone knows the distribution of the dice (the prior). A game of *incomplete* information becomes a game of *imperfect* information with a known structure — the game-tree toolkit of [[sequential-games|Stage 1.5]] works again, with one extra node, Nature, at the root.

Three intuitions follow.

First, **a strategy becomes a conditional plan.** A strategy used to be “I enter.” Now it is “if I am the low-cost type I fight; if I am the high-cost type I accommodate.” You must prepare an action for every type you might be — even though you know which one you are — because your opponent doesn't, and has to respond to all of them.

Second, **payoffs become expectations.** The entrant doesn't know whether it faces the wolf or the sheep, so it compares the expected payoff of entering — \(60\% \times (\text{payoff against the wolf}) + 40\% \times (\text{payoff against the sheep})\) — with the sure payoff of staying out. This extends the arithmetic of [[mixed-strategies|Stage 1.4]] from “my opponent is randomizing” to “I don't know who my opponent is.”

Third, **beliefs update on clues.** If, before deciding, you see the incumbent's recent prices or read its financials, your 60% becomes some other number. The updating rule is Bayes' rule, and it is the engine of all of Stage 4: signaling ([[signaling-lemons|Stage 4.2]]), screening ([[screening|Stage 4.3]]) and cheap talk ([[cheap-talk|Stage 4.4]]) are all about one side doing something to move the other side's beliefs.

For a founder, this may be the most personal lesson in the course. You set a price without knowing what the customer will pay; you negotiate with an acquirer without knowing its walk-away number; you interview a candidate without knowing how good they are; you take on a large competitor without knowing its true costs. **You almost never play against a known opponent. You always play against a distribution of types.** And in [[ai-agents-players|Stage 19.1]] you will meet something new: when two LLM agents negotiate for their principals, each one's system prompt and objective are hidden from the other — typed players in the most literal sense, and Harsanyi's framework is the language for analyzing them.

**In this lesson we break it into six pieces:**

- **① From complete to incomplete information: Harsanyi turns “I don't know” into “Nature draws first”**
- **② Bayesian Nash equilibrium: a strategy maps types to actions — an entry game and a public-good game worked out**
- **③ Bayes' rule as the engine: prior, likelihood, posterior — and how beliefs get rewritten by other people's actions**
- **④ Auctions are Bayesian games: why two bidders in a first-price auction bid half their value**
- **⑤ Type games for founders and investors: pricing, acquisitions, hiring, competition and AI agents**
- **⑥ What incomplete information does to the earlier lessons: threats, reputation, cooperation and “almost common knowledge”**

## @mechanics
### ① From complete to incomplete information: Harsanyi turns “I don't know” into “Nature draws first”

Two easily confused terms first. **Complete information** means the structure of the game — who plays, what they can do, what each outcome pays — is common knowledge. Every game in [[normal-form|Stages 1]] to 3 satisfied this, even when players did not know what opponents *would choose* (strategic uncertainty, which Nash equilibrium handles). **Incomplete information** means someone does not fully know the structure itself — most typically, an opponent's payoff function.

Why is that hard? Harsanyi named the problem on the first pages of his paper: the **infinite regress**. A doesn't know B's cost; B doesn't know what A believes about B's cost; A doesn't know what B believes about what A believes … each layer adds a fresh uncertainty, and the game cannot be written down as a finite object.

Harsanyi's transformation has three steps:

- **Step one: bundle all private information into a “type.”** B's type is not merely “high cost or low cost”; it labels everything B knows and others don't — costs, preferences, intelligence, even B's beliefs about other players' types.
- **Step two: let Nature move first.** Before play, Nature draws everyone's type from a joint distribution and privately tells each player their own.
- **Step three: assume that distribution is common knowledge.** This is the **common prior** assumption, also called the **Harsanyi doctrine**.

Now the regress disappears: every layer of belief is computed from the same prior. In 1985 Mertens and Zamir proved that nothing is lost — any hierarchy of beliefs can be represented by some “type space.” Harsanyi's types are not a simplification; they are a change of coordinates.

**The common prior deserves its defense first.** The strongest argument comes from Aumann's four-page 1976 paper “Agreeing to Disagree”: if two people share a prior and their posteriors are common knowledge, the posteriors must be equal — rational people cannot “publicly” assign different probabilities to the same event. Under a common prior, disagreement can **only** come from different information. That gives economics a discipline: you may not explain behavior by saying “that's just what he believes”; you must say what he learned. Otherwise any absurd behavior can be “explained” by an absurd belief, and the theory has no content.

**Now the critique.** Stephen Morris's 1995 paper “The Common Prior Assumption in Economic Theory” asks the plain question: why should two people's priors be the same? A common prior says “people born with identical information would hold identical beliefs” — a substantive assumption about human beings, not a logical truth. Drop it, and several phenomena become easier to explain: the enormous volume of trading in financial markets, the persistent gap between a founder's and an investor's valuation of the same company, negotiations in which both sides believe they won. A second critique is more practical: even if players share a prior, the **designer of a mechanism** usually doesn't know it. You will meet this problem repeatedly from [[what-is-mechanism-design|Stage 5.1]] onward; it has a name — the Wilson doctrine: good mechanisms should not lean heavily on common knowledge of the prior. Robust mechanism design, in [[open-problems|Stage ∞.1]], grows out of exactly this crack.

The conclusion: the common prior **is a modeling choice**. Whenever you analyze a situation, ask — “do I actually know what my opponent believes about who *I* am?”

### ② Bayesian Nash equilibrium: a strategy maps types to actions — an entry game and a public-good game worked out

In a Bayesian game a player's **strategy** is a function: for every type the player might be, an action. A **Bayesian Nash equilibrium** is a profile of such strategies in which, given the others' type-to-action functions and one's beliefs about their types, every type of every player chooses the action that maximizes expected payoff. It is Nash equilibrium ([[nash-equilibrium|Stage 1.3]]) with “players” replaced by “types” and “payoffs” replaced by “expectations over the others' types.”

**Example one: an entry game with an incumbent of unknown cost.** An entrant decides whether to enter. The incumbent is low-cost with probability \(p\) and high-cost with probability \(1 - p\); only it knows which. After entry, the incumbent fights (price war) or accommodates. Payoffs for the two types (first number the entrant's, second the incumbent's; the blue dot marks the incumbent's best response):

<table class="pm"><tr><th>Incumbent: low-cost (prob. p)</th><th>Fight</th><th>Accommodate</th></tr><tr><th>Enter</th><td class="hl br"><span class="p1">−4</span>, <span class="p2">5</span></td><td><span class="p1">2</span>, <span class="p2">3</span></td></tr><tr><th>Stay out</th><td><span class="p1">0</span>, <span class="p2">10</span></td><td><span class="p1">0</span>, <span class="p2">10</span></td></tr></table>

<table class="pm"><tr><th>Incumbent: high-cost (prob. 1 − p)</th><th>Fight</th><th>Accommodate</th></tr><tr><th>Enter</th><td><span class="p1">−2</span>, <span class="p2">1</span></td><td class="hl br"><span class="p1">6</span>, <span class="p2">4</span></td></tr><tr><th>Stay out</th><td><span class="p1">0</span>, <span class="p2">8</span></td><td><span class="p1">0</span>, <span class="p2">8</span></td></tr></table>

Solve the incumbent first. It knows its own type, so its problem is as simple as in [[sequential-games|Stage 1.5]]. The low-cost type facing entry gets 5 from fighting and 3 from accommodating — **fight**. The high-cost type gets 1 and 4 — **accommodate**. Its equilibrium strategy is the function low-cost → fight, high-cost → accommodate.

Now the entrant, who knows only \(p\). Entering yields −4 against the low-cost type (who fights) and 6 against the high-cost type (who accommodates). So

$$
\begin{aligned}
\text{Expected payoff of entering} &= p \times (-4) + (1 - p) \times 6 = 6 - 10p\\
\text{Staying out} &= 0\\
\text{Enter} &\iff 6 - 10p > 0 \iff p < p^{*} = 0.6
\end{aligned}
$$

**\(p^{*} = 0.6\) is the threshold of this game.** At \(p = 0.5\) the expected payoff is +1: enter. At \(p = 0.7\) it is −1: stay out. **The same action is right or wrong depending entirely on what you believe about who you face.** The Bayesian Nash equilibrium is: entrant “enter iff \(p < 0.6\)”; incumbent “fight if low-cost, accommodate if high-cost.” The entrant's strategy carries no type (it has only one) while the incumbent's does — the standard shape of one-sided private information.

<figure><svg viewBox="0 0 640 318" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif" font-size="10.5"><text x="320" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Harsanyi's move: Nature draws the type; the entrant cannot tell the two nodes apart</text><line x1="320" y1="38" x2="160" y2="100" stroke="var(--muted)" stroke-width="1.5"/><line x1="320" y1="38" x2="480" y2="100" stroke="var(--muted)" stroke-width="1.5"/><circle cx="320" cy="38" r="7" fill="var(--surface-2)" stroke="var(--muted)" stroke-width="2"/><text x="332" y="42" fill="var(--muted)">Nature draws the type</text><text x="232" y="64" text-anchor="end" fill="var(--ink)">low-cost, prob. p</text><text x="408" y="64" fill="var(--ink)">high-cost, prob. 1 − p</text><line x1="167" y1="100" x2="473" y2="100" stroke="var(--orange)" stroke-width="1.5" stroke-dasharray="6 4"/><text x="320" y="118" text-anchor="middle" fill="var(--orange-ink)">Entrant's information set</text><line x1="160" y1="100" x2="80" y2="180" stroke="var(--ink)" stroke-width="1.5"/><line x1="160" y1="100" x2="240" y2="180" stroke="var(--ink)" stroke-width="1.5"/><text x="108" y="136" text-anchor="end" fill="var(--ink)">Stay out</text><text x="212" y="136" fill="var(--ink)">Enter</text><text x="80" y="196" text-anchor="middle" font-size="11" fill="var(--ink)">(0, 10)</text><line x1="240" y1="180" x2="200" y2="260" stroke="var(--blue)" stroke-width="3"/><line x1="240" y1="180" x2="280" y2="260" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 3"/><text x="212" y="226" text-anchor="end" fill="var(--blue)">Fight</text><text x="268" y="226" fill="var(--muted)">Accom.</text><text x="200" y="278" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">(−4, 5)</text><text x="280" y="278" text-anchor="middle" font-size="11" fill="var(--muted)">(2, 3)</text><line x1="480" y1="100" x2="400" y2="180" stroke="var(--ink)" stroke-width="1.5"/><line x1="480" y1="100" x2="560" y2="180" stroke="var(--ink)" stroke-width="1.5"/><text x="428" y="136" text-anchor="end" fill="var(--ink)">Stay out</text><text x="532" y="136" fill="var(--ink)">Enter</text><text x="400" y="196" text-anchor="middle" font-size="11" fill="var(--ink)">(0, 8)</text><line x1="560" y1="180" x2="520" y2="260" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="560" y1="180" x2="600" y2="260" stroke="var(--blue)" stroke-width="3"/><text x="532" y="226" text-anchor="end" fill="var(--muted)">Fight</text><text x="588" y="226" fill="var(--blue)">Accom.</text><text x="520" y="278" text-anchor="middle" font-size="11" fill="var(--muted)">(−2, 1)</text><text x="600" y="278" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">(6, 4)</text><circle cx="160" cy="100" r="7" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><circle cx="480" cy="100" r="7" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><circle cx="240" cy="180" r="7" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><circle cx="560" cy="180" r="7" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="320" y="308" text-anchor="middle" fill="var(--muted)">teal = entrant · blue = incumbent · thick blue edge = best response · payoffs (entrant, incumbent)</text></svg><figcaption>A new root node, Nature, draws the incumbent's type with probability p. The entrant's two decision nodes are joined by a dashed line into one information set — it stands on one of them without knowing which, so it must pick a single action for the whole set. Reading each type's best response along the thick blue edges gives the entrant an expected payoff of \(6 - 10p\) and a threshold \(p^{*} = 0.6\).</figcaption></figure>

**Example two: a public good with private costs — deriving a cutoff strategy.** Two co-founders can each do a task the company needs but nobody enjoys (say, 200 cold calls). If at least one does it, both receive a benefit of 1. Doing it costs \(c\), which is private: each founder's cost is drawn independently from a uniform distribution on \([0, 1]\) (for some people cold calls are nothing; for others, torture).

Guess a symmetric **cutoff strategy**: do the task if your cost is below a threshold \(c^{*}\), otherwise don't. A founder whose cost is exactly \(c^{*}\) must be indifferent:

$$
\begin{aligned}
&\text{Do it: } 1 - c^{*}\\
&\text{Don't: the other does it with probability } c^{*}\\
&\qquad \text{(under the uniform, } P(c_{\text{other}} \le c^{*}) = c^{*}\text{),}\\
&\qquad \text{so the expected payoff is } c^{*} \times 1 + (1 - c^{*}) \times 0 = c^{*}\\
&\text{Indifference: } 1 - c^{*} = c^{*} \;\Longrightarrow\; c^{*} = 1/2
\end{aligned}
$$

The equilibrium is: **do it if your cost is below 0.5; otherwise gamble that the other one will.** Consequence: the probability that neither does it is \((1/2)^{2} = 1/4\). A task that is always worth doing (its value, 2, exceeds anyone's cost) goes undone 25% of the time — not because anyone is lazy, but because “maybe he'll do it” is rational in equilibrium. Were costs common knowledge, the founders would assign the task to whoever's cost is lower, every time. **That 25% is the price of incomplete information itself.** More people make it worse: with three founders the cutoff drops to roughly 0.38. [[public-goods|Stage 12.1]] calls this free riding; this is its cleanest form under private information.

### ③ Bayes' rule as the engine: prior, likelihood, posterior — and how beliefs get rewritten by other people's actions

Beliefs are not fixed: when a clue appears, they update. There is one rule:

$$
\begin{aligned}
&P(\text{type} \mid \text{signal}) = P(\text{signal} \mid \text{type}) \times P(\text{type}) \,/\, P(\text{signal})\\
&\text{posterior} = \text{likelihood} \times \text{prior} \,/\, \text{total probability of the signal}
\end{aligned}
$$

**An investor's example.** In a given sector 10% of startups are “great” and 90% “mediocre” (the prior). A great startup gets a warm introduction from a credible person 80% of the time; a mediocre one manages it 30% of the time (the likelihoods). A founder shows up with a warm intro. What is the probability the startup is great?

$$
P(\text{great} \mid \text{intro}) = \frac{0.8 \times 0.1}{0.8 \times 0.1 + 0.3 \times 0.9} = \frac{0.08}{0.35} \approx 22.9\%
$$

A strong-looking signal moved the belief only from 10% to about 23%. The reason is the **base rate**: mediocre startups are so numerous that even a modest fraction of them with intros outnumbers the great ones. [[bounded-rationality|Stage 8.1]] shows that human minds systematically ignore this (the representativeness heuristic) — one of the most expensive biases an investor can have.

**Plug it back into the entry game.** The entrant's prior is \(p = 0.5\) (expected payoff +1: enter). Now it notices the incumbent has been running low prices. Suppose a low-cost incumbent prices low 70% of the time and a high-cost one 20% of the time. After seeing low prices:

$$
P(\text{low-cost} \mid \text{low price}) = \frac{0.7 \times 0.5}{0.7 \times 0.5 + 0.2 \times 0.5} = \frac{0.35}{0.45} \approx 0.778
$$

Since \(0.778 > p^{*} = 0.6\): **stay out**. Had the entrant seen high prices instead, \(P(\text{low-cost} \mid \text{high price}) = 0.15 / 0.55 \approx 0.273 < 0.6\): **enter**. Same prior, same payoff tables, one clue — and the decision flips. The “Bayes update” panel in this lesson's demo lets you drag these numbers.

Now the pivot of all of Stage 4: **if the “signal” is an action the other player chooses, it is not weather — it is strategy.** The high-cost incumbent knows you are watching prices and that a low price pushes your posterior past 0.6, so it too has a motive to price low — even at a loss. That is the limit pricing of [[entry-deterrence|Stage 11.2]]. And you, knowing it might be bluffing, discount how informative “low price” really is. In equilibrium the likelihood \(P(\text{low price} \mid \text{high-cost})\) is no longer an exogenous 0.2; it is the probability with which the high-cost type chooses to price low. **Beliefs determine actions, and actions determine what beliefs ought to be.** A costly action taken to move a belief is signaling ([[signaling-lemons|Stage 4.2]]); a menu designed so the other side reveals its type by choosing is screening ([[screening|Stage 4.3]]); when costless words can still move beliefs is the question of [[cheap-talk|Stage 4.4]].

**Perfect Bayesian equilibrium** is the equilibrium concept for these dynamic games. It is a pair — strategies plus beliefs — such that (i) at every information set, given the beliefs and the others' strategies, the action is optimal; and (ii) at information sets reached on the equilibrium path, beliefs are derived from the strategies via Bayes' rule. The trouble is (iii): **at information sets never reached, Bayes' rule is undefined (the denominator is zero), so beliefs can be anything.** That freedom props up many strange equilibria — for instance one sustained by the off-path belief “if you dare send that signal, I will conclude you are the worst type.” Hence refinements: Cho and Kreps's 1987 “intuitive criterion” exists to delete equilibria held together by unreasonable off-path beliefs. You will see it at work in [[signaling-lemons|Stage 4.2]].

### ④ Auctions are Bayesian games: why two bidders in a first-price auction bid half their value

Auctions are the cleanest proving ground for Bayesian games: **each bidder's valuation is their type** — known to them, unknown to the others, drawn from a known distribution. Vickrey's 1961 paper analyzed auctions this way, six years before Harsanyi's general framework. [[four-auctions|Stage 6.1]] covers the four standard formats; here we solve the smallest example.

**Setup.** One object, two bidders, each with a valuation \(v\) drawn independently from a uniform distribution on \([0, 100]\). First-price sealed bid: each writes down a bid; the higher bid wins and pays its own bid. The winner earns \(v - b\); the loser earns 0.

**Guess a symmetric equilibrium** in which each bidder bids a fixed fraction of value, \(b(v) = k\cdot v\). If your rival does this and your value is \(v\), how much should you bid?

$$
\begin{aligned}
&\text{Bidding } b \text{ wins} \iff k \times v_{\text{rival}} < b \iff v_{\text{rival}} < b / k,\\
&\qquad \text{which has probability } b / (100k)\\
&\text{Expected payoff} = (v - b) \times b / (100k)\\
&\text{Maximize over } b\text{: } \tfrac{d}{db}\big[(v - b)\, b\big] = v - 2b = 0 \;\Longrightarrow\; b = v / 2
\end{aligned}
$$

Your optimal bid is \(v/2\) regardless of the rival's \(k\). So if the rival bids half, your best response is also to bid half — \(k = 1/2\) confirms itself, and **\(b(v) = v/2\) is the Bayesian Nash equilibrium.** A bidder with value 80 bids 40, wins with probability \(40/50 = 0.8\), and earns \((80 - 40) \times 0.8 = 32\) in expectation; in general the expected surplus is \(v^{2}/200\).

Three readings. First, **bid shading is not timidity; it is a best response.** Bidding your full value \(v\) wins more often, but every win earns 0 — the expected surplus is exactly zero, far below the 32 from bidding half. Second, how much to shade depends on the rivals: with \(n\) bidders the same derivation gives \(b(v) = (n - 1)v/n\) — more rivals, less shading, because the best of them is more likely to be close to you. Third, compare with the Vickrey (second-price) auction of [[four-auctions|Stage 6.1]], where truthful bidding is dominant. Two rules, two bidding behaviors — and the seller's expected revenue is roughly 33.3 in both: a first glimpse of the revenue equivalence theorem. [[winners-curse|Stage 6.2]] adds a frightening correction for the case where values are common rather than private: the winner's curse.

### ⑤ Type games for founders and investors: pricing, acquisitions, hiring, competition and AI agents

Each scenario below is a game of “I don't know which type is across the table.” Disclaimer: these are analytical frameworks and illustrative numbers, not investment or legal advice.

**Pricing when you don't know willingness to pay.** Forty percent of your customers are “high-value,” willing to pay up to 120; sixty percent are “low-value,” willing to pay up to 40. With one price: charging 120 sells only to the high-value type, for expected revenue \(0.4 \times 120 = 48\); charging 40 sells to everyone, for revenue 40. A single price is a bet on the prior. But a menu — a Basic tier at 40 and a Pro tier at 120 with features only high-value customers care about — lets the types sort themselves. That is the screening of [[screening|Stage 4.3]] and the versioning of [[price-discrimination|Stage 11.3]]: a guess about types replaced by a mechanism in which types self-select.

**Negotiating with an acquirer whose walk-away value you don't know.** The acquirer's maximum price (its type) is either 50 million or 80 million, each with probability 0.5. You get one take-it-or-leave-it ask, and your standalone value is 30 million. Ask 80: half the time it closes for 80, half the time it collapses and you keep 30 — expected value 55. Ask 50: a sure 50. **The high ask is better — but only by 5 million, and only because your fallback is worth 30.** With three months of cash and a standalone value of 10 million, asking 80 is worth \(0.5 \times 80 + 0.5 \times 10 = 45\), less than 50: ask low. [[bargaining|Stage 2.5]] showed that your outside option sets your bargaining power; add types, and **it also sets how much “wrong-type” risk you can afford.** That is why acquirers keep probing your cash position: they are estimating your type.

**Hiring, where the candidate's ability is the type.** Say 20% of applicants are strong. A demanding take-home exercise is passed by 90% of strong candidates and 30% of weak ones. A candidate passes; the probability they are strong is \(0.18 / (0.18 + 0.24) \approx 43\%\). **One “pass” moves 20% only to 43%.** Add a second, independent round of equal power, also passed: \(0.43 \times 0.9 / (0.43 \times 0.9 + 0.57 \times 0.3) \approx 69\%\). A good hiring process stacks several independent signals rather than trusting one “good feeling.” [[screening|Stage 4.3]] shows how to design the exercise so that weak candidates drop out on their own — far cheaper than updating beliefs afterward.

**Competitive strategy when the rival's cost is its type.** Relax the Cournot model of [[oligopoly-models|Stage 11.1]] so that you know only the distribution of your rival's cost: your output becomes a function of your own cost, averaged over the rival's types. **Knowing a rival's cost is valuable** (hence competitive intelligence), and **hiding your own is valuable too**; [[entry-deterrence|Stage 11.2]] turns this into the strategy of entry deterrence.

**AI agents are typed players in the literal sense.** When two LLM agents negotiate a procurement contract for their companies, each agent's system prompt holds its reservation price, priorities and concession rules — invisible to the other. The prompt is the type; the prior comes from “how companies like this usually configure their agents”; every round of offers is a chance for a Bayesian update. [[ai-agents-players|Stage 19.1]] takes up the new problems: agents can be induced to leak their type (prompt injection) or trained to disguise it. [[founder-strategy-ai|Stage 19.6]] asks what happens when AI drives down the cost of inferring types — which business models built on information asymmetry collapse?

### ⑥ What incomplete information does to the earlier lessons: threats, reputation, cooperation and “almost common knowledge”

Once you have types, many earlier conclusions need rewriting — usually toward something that looks more like reality.

**Threats.** [[sequential-games|Stage 1.5]] said a threat that is unprofitable to carry out is empty. Add types: if the incumbent is, with probability \(\varepsilon\), a “tough” type for whom a price war pays, the threat has credibility \(\varepsilon\). More importantly, **the soft type now has a motive to impersonate the tough one.** The Kreps–Wilson and Milgrom–Roberts models of 1982, which [[reputation|Stage 3.3]] built on, are Harsanyi's types bolted onto Selten's chain store: even at \(\varepsilon = 5\%\), keeping alive the belief “this one might be crazy” is worth losing money in several markets. **Reputation is other people's posterior about your type.**

**Cooperation.** [[folk-theorem|Stage 3.1]] showed that a prisoner's dilemma repeated a known number of times unravels from the last round back to the first. Kreps, Milgrom, Roberts and Wilson proved in 1982 that if the opponent is, with small probability, a “born tit-for-tat” type, rational players cooperate for most rounds — imitating that type is too valuable to pass up. A little type uncertainty dissolves the paradox.

**Mixed strategies.** In [[mixed-strategies|Stage 1.4]] you may have found “flip a coin to pick the side of the penalty kick” unsatisfying. Harsanyi's 1973 **purification** result offers a more comfortable reading: if each player's payoffs carry a small perturbation known only to them, every type plays a definite pure strategy, yet to the opponent you look exactly as if you were mixing. A mixed strategy is the limiting case of incomplete information.

**Bargaining.** In the Rubinstein model of [[bargaining|Stage 2.5]], complete information produces immediate agreement. Add private valuations and delay and breakdown become equilibrium phenomena — patience itself becomes a signal of type. The Myerson–Satterthwaite theorem of [[myerson-satterthwaite|Stage 5.5]] pushes this to the end: **when both sides' valuations are private, no voluntary, budget-balanced mechanism can achieve all efficient trades.** Incomplete information does not merely complicate the analysis; it destroys value.

**A final warning: “almost common knowledge” is not common knowledge.** Harsanyi's framework rests on the prior being common knowledge. Rubinstein's 1989 “Electronic Mail Game” gives an unsettling example. Two players must coordinate, and only one knows the current state. Their computers automatically exchange confirmation emails; each email is lost with a tiny probability, and each player sees only how many emails their own machine sent and received. Even after a hundred confirmations — “I know that you know that I know …” a hundred layers deep — the equilibrium has both players acting as if there had been no communication at all. A hundred layers is not infinitely many, and coordination needs **common knowledge**. Two lessons. First, making something *publicly known* is far harder, and far more important, than making it *known to everyone* — the deep reason behind [[coordination-focal|Stage 2.2]]'s focal points, and why a blockchain that puts its state **publicly** on-chain ([[consensus-as-game|Stage 18.1]]) solves coordination problems that private notifications cannot. Second, analysis that leans on high-order beliefs is fragile; [[common-mistakes|Stage 16.5]] lists “pretending the information structure is common knowledge” among the classic modeling mistakes.

## @analogy
Anyone who has played Texas hold'em has already played a Bayesian game. The dealer is Nature: he deals each player's hole cards — their type — face down. You see your own cards, not your opponents', but you know the deck has 52 cards and the odds of every hand. That is the common prior.

Everything that follows is this lesson. Your opponent raises; you ask: what kind of hand raises here? If a strong hand raises 70% of the time and a weak hand only 20%, that raise pushes your belief in “he has a strong hand” up from the prior — a Bayesian update. How far is far enough? You carry a threshold: above it you fold, below it you call — that is \(p^{*}\). But your opponent knows you are computing, so he sometimes raises with weak hands (a bluff) to push you over the threshold; you know he might be bluffing, so you discount his raise. In equilibrium the bluffing frequency is exactly what makes your discount right — beliefs and actions lock together.

A founder's table simply has no chips and no dealer. A competitor's low-price promotion is a raise; an acquirer's “we have other targets” is a raise; a candidate's university is a face-up card. You will never see the other side's hole cards, but you can do three things: **know the distribution of hands, judge how far each raise is something only a strong hand would do, and act on your threshold.** Losing a hand does not mean you miscalculated — against a distribution of types, correct decisions lose with exactly the right frequency.

## @misconceptions
- **“Incomplete information just means not knowing what the other player will do.”** — No. Not knowing what an opponent *will choose* is strategic uncertainty, which Nash equilibrium ([[nash-equilibrium|Stage 1.3]]) and mixed strategies ([[mixed-strategies|Stage 1.4]]) already handle under complete information. Incomplete information means you don't know the opponent's **payoff table** — wolf or sheep. Harsanyi's contribution is exactly to convert the latter into the former: add a Nature node and turn uncertainty about payoffs into uncertainty about a random variable called “type.”
- **“A type is just a number like a cost or a valuation.”** — A type bundles everything the other player knows and you don't: payoffs, preferences, private intelligence, even their beliefs about your type. Precisely because beliefs can be folded into types, the infinite regress can be encoded in one prior (Mertens and Zamir proved in 1985 that such a representation always exists). Read “type” too narrowly and you miss the most important layer — what they think of you.
- **“In a Bayesian Nash equilibrium each player must guess the other's type correctly.”** — Not required. Equilibrium only demands that **every type** of every player, given the prior and the others' type-to-action functions, chooses the action with the highest expected payoff. Entering at \(p = 0.5\) is equilibrium behavior even if the incumbent turns out to be low-cost and you lose 4. **Against a distribution of types, correct decisions lose with the correct frequency** — losing is not the same as being wrong.
- **“A strong signal appeared, so I should more or less believe it.”** — Check the base rate. Great startups get warm intros 80% of the time and mediocre ones 30% — sounds highly discriminating — yet when only 10% of startups are great, the posterior that a warmly introduced founder is great is only about 22.9%. Ignoring the prior and staring at the likelihood is the representativeness heuristic of [[bounded-rationality|Stage 8.1]], and one of the most expensive systematic errors in investing and hiring.
- **“Bidding half your value in a first-price auction is conservative or cowardly.”** — The opposite: it is the best response to uncertainty about the rival's value. Bidding your full value \(v\) wins more often but earns 0 on every win, so its expected surplus is exactly zero; with two uniform bidders, bidding \(v/2\) yields \(v^{2}/200\) — 32 when your value is 80. The shading also depends on how many rivals you face: with \(n\) bidders the equilibrium bid is \((n - 1)v/n\), so more rivals mean less shading.

## @quiz
1. An entrant faces an incumbent who is low-cost with probability \(p\) (it will fight; the entrant gets −6) and high-cost with probability \(1 - p\) (it will accommodate; the entrant gets 4). Staying out pays 0. Below what threshold \(p^{*}\) should the entrant enter?
   - [ ] \(p^{*} = 0.6\)
   - [ ] \(p^{*} = 0.5\)
   - [ ] \(p^{*} = 0.3\)
   - [x] \(p^{*} = 0.4\)
   > The expected payoff of entering is \(p \times (-6) + (1 - p) \times 4 = 4 - 10p\). Setting it to zero gives **\(p^{*} = 0.4\)**: enter only if you believe the low-cost type is less than 40% likely. In the lesson's own example the payoffs were −4 and 6 and the threshold was 0.6 — the threshold is determined entirely by the payoffs against the two types.

2. In a sector, 10% of startups are great. Great startups get a warm intro with probability 80%; mediocre ones with probability 30%. A founder arrives with a warm intro. The probability the startup is great is roughly:
   - [x] about 22.9%
   - [ ] 80%
   - [ ] 8%
   - [ ] 40%
   > Bayes' rule: \(P(\text{great} \mid \text{intro}) = 0.8 \times 0.1 / (0.8 \times 0.1 + 0.3 \times 0.9) = 0.08 / 0.35 \approx\) **22.9%**. 80% is the likelihood (the chance a great startup gets an intro), not the posterior; 8% is the numerator (the joint probability of being great and having an intro) before dividing. With a low base rate, even a strong signal only lifts the posterior to the low twenties.

3. Two bidders with values drawn independently from a uniform distribution on \([0, 100]\) compete in a first-price sealed-bid auction. Your value is 60. In the symmetric Bayesian Nash equilibrium you should bid:
   - [ ] 60
   - [ ] 45
   - [x] 30
   - [ ] 20
   > The equilibrium bid function is \(b(v) = v/2\), so bid **30**. Derivation: if the rival bids \(k\) times value, bidding \(b\) wins with probability \(b/(100k)\), so your expected payoff is \((60 - b) \times b/(100k)\); differentiating gives \(b = 30\) regardless of \(k\) — which is why “everyone bids half” confirms itself. Bidding 60 has an expected payoff of zero.

4. Two co-founders can each do a necessary task; if either does it, both receive 1. The cost of doing it is private, drawn independently from a uniform distribution on \([0, 1]\). In the symmetric cutoff equilibrium, who does the task?
   - [ ] Anyone with cost below 1 (always)
   - [x] Anyone with cost below 1/2
   - [ ] Anyone with cost below 1/3
   - [ ] Nobody
   > Let the cutoff be \(c^{*}\). A founder with cost exactly \(c^{*}\) earns \(1 - c^{*}\) by doing the task and, by not doing it, relies on the other, who does it with probability \(c^{*}\), for an expected \(c^{*}\). The indifference condition \(1 - c^{*} = c^{*}\) gives **\(c^{*} = 1/2\)**. The probability that neither does it is then 1/4 — a task always worth doing goes undone a quarter of the time, which is the cost of incomplete information.

5. Which statement best describes Harsanyi's 1967–68 transformation?
   - [ ] It assumes everyone knows everyone else's payoffs, reducing the problem to a complete-information game
   - [ ] It replaces the opponent's unknown payoffs with a mixed strategy
   - [x] It introduces Nature, who first draws each player's type; each player knows their own type and a common prior, turning incomplete information into a game of imperfect information with a known structure
   - [ ] It proves that no Nash equilibrium exists under incomplete information
   > Harsanyi's move is to **add a Nature node**: draw the types from a common prior, then privately inform each player. This compresses “I don't know his payoffs” and the resulting infinite regress of beliefs into a game tree with Nature at the root, so the tools of [[sequential-games|Stage 1.5]] apply again. It does not assume payoffs are known (option one), nor does it substitute a mixed strategy (option two); if anything, Harsanyi's 1973 purification result runs the other way, interpreting mixed strategies as pure strategies of slightly perturbed types.

## @further
- [Harsanyi (1967), “Games with Incomplete Information Played by ‘Bayesian’ Players, Part I,” Management Science — the original paper (first of three parts)](https://pubsonline.informs.org/doi/10.1287/mnsc.14.3.159)
- [Nobel Prize in Economic Sciences 1994 (Harsanyi, Nash, Selten) — official summary](https://www.nobelprize.org/prizes/economic-sciences/1994/summary/)
- [Stanford Encyclopedia of Philosophy: Common Knowledge — the authoritative survey of common knowledge, common priors (Aumann) and the electronic mail game](https://plato.stanford.edu/entries/common-knowledge/)
- [Aumann (1976), “Agreeing to Disagree,” Annals of Statistics — under a common prior, rational agents cannot publicly disagree](https://doi.org/10.1214/aos/1176343654)
- [Rubinstein (1989), “The Electronic Mail Game: Strategic Behavior under ‘Almost Common Knowledge’,” American Economic Review](https://www.jstor.org/stable/1804785)
