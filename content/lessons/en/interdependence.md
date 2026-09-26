---
id: interdependence
prereqs: 
demo: decision-vs-game
---

# When Your Best Move Depends on Theirs: What Strategic Thinking Is

## @hook
Umbrella or no umbrella — you look at the sky. Price at 30 or at 40 — you look at your rival, who is looking right back at you. **The first is a decision; the second is a game.** The line between them is not difficulty but whether the thing across the table changes because of what you choose. Weather does not. Rivals do. As soon as the other side reacts, “my best move” stops being a number and becomes a function of their move — and their best move is a function of yours. Getting out of that loop takes a purpose-built toolkit called game theory. This lesson draws the line, names the five parts every game has, teaches the two basic reflexes of strategic thinking, and explains why founders need this more than anyone.

## @intuition
You step out in the morning and check the forecast: 60% chance of rain. Carrying an umbrella is a nuisance worth about 2 dollars; getting soaked costs about 20. Expected cost of carrying: 2. Expected cost of not carrying: \(0.6 \times 20 = 12\). You take the umbrella. That was a **decision**: the thing on the other side is the sky, and the sky does not decide to stay dry because you brought protection.

Now change the scene. Your company sells a collaboration tool. There is one rival with a comparable product, and you are wondering whether to cut price. A cut wins customers — as long as the rival doesn't follow. If they follow, you win nobody and simply collect less. So will they follow? That depends on what they think you'll do if they do. And what you'll do depends on... you see the problem. There is no forecast to consult. **The other side is not the sky. It is someone doing exactly the arithmetic you are doing.**

That is the line between a **decision** and a **game**. Decision theory studies one person choosing against nature — weather, a demand curve, the geology under a drill site. Game theory studies one person choosing against **other people who are also choosing**. What makes the second problem different is that your best choice depends on theirs, and theirs depends on yours. It is not a chain of cause and effect running one way; it is a **loop that closes on itself**.

Most people handle the loop by guessing: “I think they'll match.” “I don't think they have the nerve.” The slightly cleverer go one layer deeper: “They know that I know they'll match, so they...” — and by the third layer the thread is lost. In 1936 Keynes described this tangle in *The General Theory* with a newspaper beauty contest: readers must pick, from a hundred photographs, the faces *the other readers* will find prettiest. The clever reader therefore does not pick the face she likes but the face she thinks everyone else likes — and the still-cleverer reader picks the face everyone thinks everyone else likes, and so on. Keynes remarked that some people were already playing the fourth and fifth degrees. He was writing about the stock market, but the disease is common to every game: **guessing one layer higher than the other person has no end and produces no answer.**

Game theory is the discipline that gives the loop an exit. Its core move is a single one: stop guessing “what will they do,” and instead look for **a situation in which everyone's choice is the best reply to everyone else's, so that nobody wants to change unilaterally.** That situation is called a Nash equilibrium. It is a self-consistent expectation: you expect them to do X, and they really do X, because they expect you to do Y, and you really do Y. You will meet it formally in [[nash-equilibrium|Stage 1.3]]. This lesson lays the foundation underneath it: when you are actually in a game, which five parts every game is built from, what the two basic reflexes are, where intuition fails in predictable ways, and why a founder lives inside games from day one.

One thing to say up front: this course is not about outsmarting people. The first step of strategic thinking is the honest admission that **the other side is as smart as you and has goals of its own.** Most strategic failures come not from a cunning opponent but from treating the opponent as weather.

**In this lesson we break it into five pieces:**

- **① The line between decision and game: a curve on the other side, or a calculating person**
- **② The five parts of any game: players, strategies, payoffs, information, timing**
- **③ Two reflexes: stand in their shoes; look forward and reason backward**
- **④ Why intuition fails at strategy: three predictable mistakes**
- **⑤ Entrepreneurship as a web of games, and what this course will let you do**

## @mechanics
### ① The line between decision and game: a curve on the other side, or a calculating person

Let's take one pricing problem and work it both ways, side by side.

**Decision mode.** You are the only seller of a piece of software with unit cost 10. Demand is a fixed curve: at price \(P\) you sell \(Q = 100 - 2P\) units. Profit is \(\pi = (P - 10)(100 - 2P)\). This is a one-variable maximization:

$$
\begin{aligned}
\pi(P) &= (P - 10)(100 - 2P)\\
&= -2P^{2} + 120P - 1000\\
\frac{d\pi}{dP} &= -4P + 120 = 0\\
&\Rightarrow\; P^{*} = 30,\; Q^{*} = 40,\; \pi^{*} = 20 \times 40 = 800
\end{aligned}
$$

The answer is **a number**: charge 30. Nothing you think or plan reshapes the demand curve. This is the world of decision theory — the other side is “nature,” or in the economist's phrase, an environment that does not respond — and all you have to do is maximize your own objective.

**Game mode.** Now a rival appears, selling a differentiated but substitutable product, also at cost 10. Your sales depend on both prices: \(Q_i = 100 - 2P_i + P_j\). The higher they price, the more customers drift to you. Your profit is \(\pi_i = (P_i - 10)(100 - 2P_i + P_j)\). Differentiate with respect to \(P_i\):

$$
\begin{aligned}
\frac{d\pi_i}{dP_i} &= 100 - 2P_i + P_j - 2(P_i - 10)\\
&= 120 - 4P_i + P_j = 0\\
&\Rightarrow\; P_i = 30 + P_j / 4
\end{aligned}
$$

Notice that the answer has changed in kind. It is no longer a number but **a function**: your best price depends on the rival's price. That function is your best response. The rival's situation is symmetric, so their best response is \(P_j = 30 + P_i / 4\). Your choice depends on theirs, theirs on yours — the loop has closed.

So what do you do? First, watch what happens if you simply carry the decision-mode answer across. You charge 30. The rival's best response to 30 is \(30 + 30/4 = 37.5\). Your sales are \(100 - 60 + 37.5 = 77.5\) and your profit is \(20 \times 77.5 = 1550\). But against a rival at 37.5, your own best price is \(30 + 37.5/4 \approx 39.4\), not 30 — *you* want to move. You move to 39.4; they move to \(30 + 39.4/4 \approx 39.8\); you move to 39.96... and very quickly both of you come to rest at the same place:

$$
\begin{aligned}
P &= 30 + P / 4 \;\Rightarrow\; P^{*} = 40\\
Q^{*} &= 100 - 80 + 40 = 60\\
\pi^{*} &= 30 \times 60 = 1800
\end{aligned}
$$

At (40, 40) your best response to them is exactly 40 and their best response to you is exactly 40. **Nobody wants to change unilaterally.** That is a Nash equilibrium. It is not anyone's “computed optimal price”; it is the one point where two best responses lock into each other.

<figure><svg viewBox="0 0 640 310" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowIntdepEn" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 Z" fill="var(--red)"/></marker></defs><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Where the two best-response curves cross, nobody wants to move</text><line x1="90" y1="270" x2="590" y2="270" stroke="var(--line)" stroke-width="1.5"/><line x1="90" y1="270" x2="90" y2="45" stroke="var(--line)" stroke-width="1.5"/><text x="586" y="292" text-anchor="end" font-size="11" fill="var(--muted)">My price P₁ →</text><text x="62" y="160" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 62 160)">Rival's price P₂ →</text><line x1="378" y1="138" x2="378" y2="270" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 3"/><line x1="90" y1="138" x2="378" y2="138" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 3"/><text x="186" y="286" text-anchor="middle" font-size="10.5" fill="var(--muted)">30</text><text x="378" y="286" text-anchor="middle" font-size="10.5" fill="var(--muted)">40</text><text x="82" y="230" text-anchor="end" font-size="10.5" fill="var(--muted)">30</text><text x="82" y="142" text-anchor="end" font-size="10.5" fill="var(--muted)">40</text><line x1="90" y1="171" x2="570" y2="116" stroke="var(--orange)" stroke-width="2.5"/><text x="96" y="140" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">Rival's best response P₂ = 30 + P₁/4</text><line x1="306" y1="270" x2="426" y2="50" stroke="var(--blue)" stroke-width="2.5"/><text x="432" y="58" text-anchor="start" font-size="10.5" fill="var(--blue)">My best response P₁ = 30 + P₂/4</text><polyline points="186,226 186,160 366,160 366,139 377,139" fill="none" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#arrowIntdepEn)"/><text x="196" y="195" text-anchor="start" font-size="10.5" fill="var(--red)">① rival reacts to 37.5</text><text x="276" y="178" text-anchor="middle" font-size="10.5" fill="var(--red)">② I react to 39.4</text><circle cx="186" cy="226" r="6" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="186" y="246" text-anchor="middle" font-size="11" fill="var(--red)">“decision-mode” start (30, 30)</text><circle cx="378" cy="138" r="8" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2.5"/><text x="392" y="158" text-anchor="start" font-size="11.5" font-weight="700" fill="var(--ink)">Nash equilibrium (40, 40)</text></svg><figcaption>My price on the horizontal axis, the rival's on the vertical. The teal line is the rival's best response to each of my prices; the blue line is my best response to each of theirs. Starting from the “decision-mode” point (30, 30), the two sides take turns reacting and walk to the crossing at (40, 40) — where each player's choice is the best reply to the other's.</figcaption></figure>

One detail deserves a second look. In game mode the question “what is my best price?” is **not fully defined** until you say what rule the rival plays by. Rival frozen like nature → best price 30. Rival always matches whatever you charge → your sales become \(100 - 2P + P = 100 - P\), and the best price is 55 (profit \(45 \times 45 = 2025\)). Rival best-responds, and you can commit first to a price you will never revise → about 42.1. Rival best-responds and you cannot commit → 40. Same demand, same cost, four different “best prices.” **The best price is not a property of your product. It is a property of the game between you and your rival.** That is why [[oligopoly-models|Stage 11.1]] puts Cournot, Bertrand and Stackelberg side by side: the same market with a different order of moves or a different rule gives a different equilibrium.

### ② The five parts of any game: players, strategies, payoffs, information, timing

The pricing story already contains, hidden inside it, the five questions every game must answer. Written out, they form a modeling checklist — the five-step method of [[five-step-modeling|Stage 16.1]] is this checklist expanded.

**1. Players: who is choosing?** You and the rival. Note that nature is *not* a player: it has no objective and does not react to you. Telling players apart from nature is exactly telling games apart from decisions. Two common errors: counting something that shouldn't be a player (treating random market noise as an adversary) and missing one that should be (forgetting the regulator, or forgetting that your own employees are playing too).

**2. Strategies: what can each player do?** Here the distinction between an **action** and a **strategy** matters. An action is one move: “charge 30.” A strategy is a complete plan: “open at 30; if the rival drops below 25, match to 25; if they raise, hold.” In a one-shot simultaneous game the two coincide. In a game with sequence, a strategy is a full contingency plan covering every situation that could arise. [[normal-form|Stage 1.1]] writes strategies into a table (the payoff matrix); [[sequential-games|Stage 1.5]] draws them as a game tree.

**3. Payoffs: how much is each outcome worth to each player?** We used profit above, but payoffs need not be money. They only need to be **ordinal** — bigger means better — and that is enough. A founder may care about control, reputation, or sleeping at night; a user may care about minutes saved. Game theory passes no moral judgment on what people want; it only demands that you write down honestly what each person *actually* cares about. Many analyses die here: you substituted “they should care about profit” for “they actually care about next year's promotion.”

**4. Information: who knows what, and when?** In the pricing story we quietly assumed each side knows the other's cost and demand. That is a strong assumption. In reality the rival may not know your cost, investors do not know whether you can actually build the product, and you do not know how good that candidate really is. Information asymmetry transforms games completely — it occupies all five lessons of [[bayesian-games|Stage 4]]: Bayesian games, signaling, screening, cheap talk, moral hazard. One especially important special case of information structure is common knowledge: “I know, you know I know, I know you know I know...” all the way down. Many coordination failures happen not because information is missing but because it never became common knowledge.

**5. Timing: who moves first, who moves second, or do they move together?** The pricing story assumed simultaneous moves. If you can set your price first and the rival sees it before choosing, the game changes: if you can commit, you may collect 42.1 rather than 40. Same players, strategies and payoffs; different order of moves; different equilibrium. Simultaneous games are written as tables ([[normal-form|Stage 1.1]]); sequential games are drawn as trees and solved by backward induction ([[sequential-games|Stage 1.5]]).

These five parts are the five lessons of [[normal-form|Stage 1]]. For now, remember one sentence: **if you can answer these five questions clearly, any situation can be written as a game; if you cannot, you do not yet understand the situation.**

### ③ Two reflexes: stand in their shoes; look forward and reason backward

Avinash Dixit and Barry Nalebuff, in *Thinking Strategically* (1991) and *The Art of Strategy* (2008), compress strategic thinking into two reflexes. They are simple enough to sound like common sense. Under pressure, most people fail to do either.

**Reflex one: stand in their shoes.** Do not ask “what do I hope they'll do,” and do not ask “what would I do if I were them.” Ask “**given their goals, their information and the options they see, what is their best response?**” The three questions differ enormously. The first is a wish. The second smuggles your own preferences into their head. Only the third is strategic thinking.

Back to the pricing example. You charge 30. Ask: seeing 30, where is the rival's profit \((P_j - 10)(100 - 2P_j + 30)\) maximized? The answer is 37.5. So “they'll settle at 30 alongside me” is a wish; “they'll slash prices to hurt me” projects your own aggression onto them; “they'll charge 37.5” treats them as a rational actor with a ledger of their own.

**Reflex two: look forward, reason backward.** In a situation with sequence, work out how the last step will go first, then reason back to decide the first step. A fundraising example: you are negotiating valuation with an investor. You know that if this round collapses you have another fund willing to invest at an 80 million valuation — that is your outside option. The investor knows that if it collapses they have nothing better in the pipeline. Reasoning backward: collapse costs you little and costs them a lot, so at the last step they will concede, so at the first step you can ask for more. [[sequential-games|Stage 1.5]] formalizes this as backward induction; [[bargaining|Stage 2.5]] applies it to bargaining.

Why do you need these two *tools* rather than intuition? Because intuitive “\(n\)-th order reasoning” — I know that they know that I know — **has no natural stopping point**. Keynes's beauty contest is exactly that: level one picks the face you like, level two picks the face the crowd likes, level three picks the face the crowd thinks the crowd likes... The process can continue forever, each level may give a different answer, and nothing tells you which level to stop at.

Behavioral economists later turned this into a game you can play in a classroom, “guess 2/3 of the average”: each person picks a number from 0 to 100, and whoever is closest to two-thirds of the group's average wins. If everyone picked at random the average would be about 50, and two-thirds of that is 33 — so a “level-one” player picks 33. But if everyone thinks that far, the average is 33 and two-thirds is 22 — a “level-two” player picks 22. Then 15, 10... and the only self-consistent answer, at the bottom of the descent, is 0. That is the Nash equilibrium. Yet in Rosemarie Nagel's classic 1995 experiment, first-time winners typically landed somewhere around 20, because most people reason only one or two levels. **Theory tells you where the loop's exit is (0); experiment tells you where real people usually stop (a level or two down).** Both are useful: the first is the Nash equilibrium of [[nash-equilibrium|Stage 1.3]], the second is the level-k reasoning of [[level-k|Stage 9.3]]. Strategic thinking is not a choice between them; it is the ability to compute both.

### ④ Why intuition fails at strategy: three predictable mistakes

Strategic intuition does not fail randomly. It fails in patterns, and each pattern corresponds to getting one of the five parts wrong.

**Mistake one: treating the opponent as nature (assuming the other side is passive).** This is the most common error, and the pricing example is a case of it — carrying the decision-mode “30” straight into the game. Here is a real founder's version. A startup building a collaboration tool spent six months on a “killer feature,” a deep integration with a major platform, then built three years of financial projections on the script “feature ships → users grow → we raise.” Not one line of the model read “the platform ships the same feature itself.” Three months after launch, the platform released a native version — free, pre-installed. The founder felt it was unfair. But stand in the platform's shoes and do the arithmetic: copying the feature costs a couple of engineers for two months, and the benefit is closing off an entry point that might grow into a threat. It is an obvious best response. **Any plan that assumes the opponent stands still is not a strategy. It is a prayer.** [[entry-deterrence|Stage 11.2]], on entry deterrence, computes the incumbent's reaction explicitly.

**Mistake two: assuming the game is zero-sum.** A zero-sum game is one where one side's gain is exactly the other's loss — chess, poker. The vast majority of business situations are not zero-sum: negotiations can grow the pie, cooperation can turn a price war into a shared high price, a platform and its merchants can grow together. Playing a non-zero-sum situation as if it were zero-sum has a signature consequence: an outcome exists that is better for both sides, and you push it away because “I can't let them win.” The prisoner's dilemma of [[prisoners-dilemma|Stage 2.1]], the bargaining of [[bargaining|Stage 2.5]] and the co-opetition of [[strategy-frameworks|Stage 11.5]] are all about recognizing and capturing the non-zero-sum part.

**Mistake three: ignoring the information the other side has.** You want to buy a used car. The owner asks 80,000; you reckon the car is worth 100,000. Looks like a good deal. Now stand in the seller's shoes: **why are they willing to sell at 80,000?** They know the car's faults far better than you do. If it were really worth 100,000, why not ask for more? Their willingness to sell *is itself information*. That is Akerlof's market for lemons (1970): ignore the other side's private information and you will systematically buy bad cars, hire weak employees and fund doomed projects. [[signaling-lemons|Stage 4.2]] works out the arithmetic; the winner's curse of [[winners-curse|Stage 6.2]] is the auction version — winning is precisely the signal that everyone else thought it wasn't worth it.

The three mistakes share one root: **solving a game as if it were a decision.** Decision-theory tools — expected values, profit maximization — are superb for decisions, which is why people reach for them by habit. But once the other side reacts and has information of its own, those tools produce precise, confident, wrong answers. The first lesson of strategic thinking is to ask, before you compute anything: is the thing across the table a curve, or a person?

### ⑤ Entrepreneurship as a web of games, and what this course will let you do

Why does this course put founders first among its readers? Because founders almost never face pure decisions. From day one they live in a web of games, and on every strand there is another person doing arithmetic.

- **Hiring.** The candidate knows how good they are; you do not. Résumés, degrees, probation periods, equity in place of cash — all are mechanisms for getting the other side to reveal the truth under information asymmetry. Signaling ([[signaling-lemons|Stage 4.2]]) and screening ([[screening|Stage 4.3]]) are the theory of that craft.
- **Fundraising.** A valuation is not “what the company is worth”; it is a bargaining equilibrium, shaped by both sides' outside options, patience and who makes the first offer. [[bargaining|Stage 2.5]] gives the Nash bargaining solution and Rubinstein's alternating offers; [[startup-equity|Stage 10.5]] explains why terms — liquidation preference, vesting — matter more than the headline number.
- **Platform cold start.** Drivers wait for riders, riders wait for drivers, nobody comes first. This is a coordination problem, not a marketing problem — [[platforms-as-designers|Stages 7.5]] and 11.4 show why subsidizing one side is really about changing the other side's best response.
- **Pricing against rivals.** This lesson's example. [[oligopoly-models|Stage 11.1]] generalizes it to \(n\) rivals, capacity constraints and sequential moves.
- **Strategy in the AI era.** When your rivals, your customers and even your employees begin delegating decisions to AI agents, the parts of the game shift: information asymmetries collapse, reaction times shrink, and the “player” may not be human at all. [[ai-agents-players|Stage 19.1]] treats agents as players; [[founder-strategy-ai|Stage 19.6]] asks what first-principles strategy looks like for a founder in that environment.

Why do founders who reason from first principles about incentives outperform founders who copy playbooks? Because a playbook is an equilibrium someone else found in some other game. It works only if the players, strategies, payoffs, information and timing are the same as in the original — and those five parts are almost never the same. Your rival is not their rival; your users' payoffs are not their users' payoffs. The copier is solving a game that no longer exists. The reasoner is solving the one actually in front of them. **Playbooks go stale; reasoning does not.** [[first-principles|Stage 0.4]] is devoted to the discipline of that reasoning, and [[entrepreneur-as-designer|Stage 13.5]] synthesizes it as “the entrepreneur as game designer.”

Finally, let's be explicit about what this course will let you do. The whole course rests on four sentences, and each one is the spine of a dozen later lessons:

1. **Any situation can be written as a game** — players, strategies, information, payoffs, timing. Model first, then reason; without a model there is no clear thinking. That is the job of this lesson and of [[normal-form|Stage 1]].
2. **An equilibrium is a self-consistent expectation** — a stable outcome is one nobody wants to leave unilaterally. Before analyzing any situation, ask “is this an equilibrium, and why?” The job of [[nash-equilibrium|Stage 1.3]] through [[folk-theorem|Stage 3]].
3. **Rules can be designed in reverse** — fix the goal first, then build rules so that self-interested people, in equilibrium, play the goal into existence. A founder is, at bottom, a mechanism designer. The job of [[what-is-mechanism-design|Stages 5]] through 7.
4. **Real people deviate from the rational agent systematically** — and because the deviations are predictable, they are both a constraint on design and a lever for product and strategy; but the limits of the evidence must be faced honestly. The job of [[bounded-rationality|Stages 8]] and 9.

The four sentences map onto three lenses: game theory gives structure, mechanism design gives leverage, behavioral economics gives correction. They correct each other; none replaces another. The next lesson ([[three-lenses|Stage 0.2]]) explains how the three divide the work and where each one's weak spots lie. [[reputation-systems|Stages 17]] through 19 put all three on at once to look at platforms, crypto-economics and AI agents.

One reminder: where this course touches investing and founding decisions, it offers frameworks and historical cases, not investment or legal advice. Strategic thinking helps you see a situation clearly; what you choose once you see it remains your own judgment.

## @analogy
Think about learning to drive. The first thing an instructor teaches is not the accelerator but the mirrors — because you are not the only car on the road.

There are two kinds of driving. One is an empty parking lot: go wherever you like, and the only things that matter are the car's handling and the grip of the tarmac. That is a **decision**. The ground does not change its mind because you turned the wheel. The other is a ring road at rush hour: you want to change lanes, so you check whether the car beside you will let you in; whether they will depends on whether they think you'll force it; whether you'll force it depends on whether you think they'll yield... That is a **game**. In every car around you sits someone judging and calculating exactly as you are.

The mistakes a novice makes on the ring road are the same mistakes founders make in a market. The first kind of novice treats other cars as obstacles — “I signaled, so they have to let me in” — that is treating the opponent as nature. The second kind treats every lane change as a contest — “no way he's cutting in front of me” — that is treating a non-zero-sum situation as zero-sum, and two cars end up wedged at the junction together. The third kind can't read other drivers' signals — the indicator, the slight slowdown, the drift toward the line — that is ignoring the information the other side has.

An experienced driver does only two things: **watch the car next to you and think about where they want to go and what they can see**; and **watch the exit two hundred meters ahead and reason back to which lane you should be in now**. Those are the two reflexes of strategic thinking. And the reason the ring road is not a pile-up every morning is that everyone expects everyone else to drive a certain way, and everyone really does — that is an equilibrium. Traffic rules, signals and fines are the work of someone who designed the game in reverse, so that a crowd of people each in a hurry would, in equilibrium, happen not to collide. This course takes you from novice to experienced driver to the person who designs the traffic lights.

## @misconceptions
- **“Strategic thinking means outsmarting people — thinking one level deeper than they do.”** — The first step of strategic thinking is admitting that the other side is as smart as you, with goals and information of their own, and then looking for the self-consistent situation nobody wants to leave. Keynes's beauty contest shows that “one level deeper” never ends; game theory's contribution is precisely an exit from the infinite regress (equilibrium), not a way to climb a few more rungs of it.
- **“Game theory only applies to zero-sum contests like chess or war.”** — Von Neumann's earliest work (1928) was indeed zero-sum, but game theory since Nash (1950) is mostly about non-zero-sum situations: bargaining, cooperation, coordination, platforms, contracts. Almost every game in business is non-zero-sum, and “treating non-zero-sum as zero-sum” is one of this lesson's three predictable mistakes.
- **“Payoffs have to be money, or the analysis doesn't work.”** — Payoffs only need to be ordinal: bigger means more preferred. A founder's control, an employee's promotion, a user's time all work as payoffs. The real error is not using non-monetary payoffs; it is writing down what you think the other side *should* care about instead of what they *actually* care about — that is getting one part of the game wrong.
- **“With enough data and good enough forecasts, decision theory is all you need.”** — Decision theory assumes the environment does not respond to you. Against a best-responding rival, even a perfect demand forecast is systematically wrong: in this lesson's example the decision-mode optimum of 30 is not an equilibrium, and both sides walk to 40. The problem is not forecast precision; it is mistaking a function (the best response) for a number.
- **“A Nash equilibrium is the outcome that's best for everyone.”** — Equilibrium means “nobody wants to change unilaterally,” not “best for the group.” The pricing equilibrium (40, 40) earns each firm 1800; if both could hold at 55 each would earn \(45 \times 45 = 2025\) — better, but unstable, because against a rival at 55 your best response is \(30 + 55/4 \approx 43.75\) and you would cut. [[prisoners-dilemma|Stage 2.1]]'s prisoner's dilemma makes the split between “stable” and “good” fully explicit.

## @quiz
1. Which of the following is a game rather than a single-person decision?
   - [ ] A farmer deciding whether to irrigate today based on the weather forecast
   - [ ] An investor choosing a stock/bond split based on historical volatility
   - [x] Two food-delivery platforms each deciding whether to subsidize the same merchants, where each one's payoff depends on whether the other subsidizes too
   - [ ] An engineer deciding how many servers to add based on the load curve
   > The mark of a game is **another player on the other side who is also choosing and will react to you**. Weather, volatility and load curves are non-reacting nature — decision theory. Only in the third case does your best choice depend on the rival's choice, and theirs on yours.

2. In decision mode, with demand \(Q = 100 - 2P\) and cost 10, the optimal price is 30. A rival with the same cost enters and demand becomes \(Q_i = 100 - 2P_i + P_j\). If you keep charging 30, what is the rival's best response?
   - [ ] 30 — they match your price
   - [x] 37.5 — from \(P_j = 30 + P_i / 4\)
   - [ ] 25 — they undercut to steal your customers
   - [ ] 40 — they jump straight to the equilibrium price
   > The rival maximizes \((P_j - 10)(100 - 2P_j + 30)\); the first-order condition gives \(P_j = (120 + 30)/4 = \mathbf{37.5}\). “They'll match” is a wish, “they'll undercut me” projects your aggression onto them, and “they'll jump to 40” assumes they have already reasoned through the whole loop. Standing in their shoes and computing gives 37.5.

3. What do Keynes's 1936 beauty contest and the “guess 2/3 of the average” experiment most directly show?
   - [ ] People cannot tell who is prettiest, so markets are random
   - [x] Intuitive “I know that they know that I know” reasoning has no natural stopping point, so an equilibrium concept is needed for an exit — while real people usually stop after one or two levels
   - [ ] Everyone eventually picks 0, because that is the Nash equilibrium
   - [ ] Beauty contests and stock markets are zero-sum games
   > The beauty contest is an intuition pump: n-th order reasoning can go on forever. Game theory supplies a self-consistent exit — the **Nash equilibrium**, which in the guessing game is 0. Nagel's 1995 experiment shows first-time players usually stop after a level or two (winners around 20). The third option is wrong because the theoretical equilibrium is not the same as actual behavior — exactly the subject of [[level-k|Stage 9.3]].

4. A startup builds three years of financial projections on the premise that “after we ship the new feature, the big platform won't respond.” Which of this lesson's mistakes is that?
   - [x] Treating the opponent as nature (assuming the other side is passive)
   - [ ] Assuming the game is zero-sum
   - [ ] Ignoring the other side's private information
   - [ ] Confusing actions with strategies
   > A plan with no line for “the rival's reaction” treats a best-responding player as a demand curve that cannot move. Stand in the platform's shoes: copying the feature is cheap and closing the entry point is valuable, so responding is the obvious best response. **A plan that assumes the opponent stands still is not a strategy but a prayer.**

5. Why do founders who reason from first principles about incentives usually outperform founders who copy someone else's playbook?
   - [ ] Because first-principles reasoning does not need data
   - [x] Because a playbook is an equilibrium someone found in a different game, and the players, payoffs, information and timing are almost never the same; the reasoner is solving the game actually in front of them
   - [ ] Because copying playbooks violates antitrust law
   - [ ] Because playbooks are always zero-sum
   > A playbook works only if all five parts match the original game, which almost never happens. The copier solves a game that no longer exists; the person who models players, strategies, payoffs, information and timing solves the real one. **Playbooks go stale; reasoning does not.** [[first-principles|Stages 0.4]] and 13.5 develop this discipline.

## @further
- [Stanford Encyclopedia of Philosophy: Game Theory (the definitive survey, starting from the decision/game distinction)](https://plato.stanford.edu/entries/game-theory/)
- [Avinash Dixit & Barry Nalebuff, “Game Theory,” Concise Encyclopedia of Economics — an introduction by the authors of Thinking Strategically](https://www.econlib.org/library/Enc/GameTheory.html)
- [Keynes, The General Theory (1936), Chapter 12 — the beauty contest in the original](https://www.marxists.org/reference/subject/economics/keynes/general-theory/ch12.htm)
- [Nobel Prize 1994: Nash, Harsanyi, Selten — the official account of equilibrium analysis in non-cooperative games](https://www.nobelprize.org/prizes/economic-sciences/1994/summary/)
- [Colin Camerer, Behavioral Game Theory (2003) — the systematic treatment of guessing-game experiments and level-k reasoning](https://press.princeton.edu/books/hardcover/9780691090399/behavioral-game-theory)
