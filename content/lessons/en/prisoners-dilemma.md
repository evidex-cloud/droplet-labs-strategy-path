---
id: prisoners-dilemma
prereqs: nash-equilibrium, dominance
demo: pd-matrix-solver
---

# The Prisoner's Dilemma: How Rationality Defeats Itself

## @hook
Two suspects are interrogated in separate rooms, each facing the same choice: stay silent or confess. **Whatever the other one does, confessing is better for you** — so both confess and each serves 5 years, when silence from both would have meant 1 year each. Everyone did the most rational thing for themselves, and the result is worse than if neither had. This is not a story about crime. It is the **same structure** as price wars, arms races, overfishing, and startups burning cash for growth. Once you can see the prisoner's dilemma, you can recognize the table behind any situation where “everyone is hurting everyone” — and start rewriting it.

## @intuition
In 1950 Albert Tucker, a Princeton mathematician, had to explain a game experiment from the RAND Corporation to an audience of psychologists. Pure numbers seemed dry, so he made up a story:

Two suspects are arrested and questioned separately. The evidence is thin — enough for 1 year each. The police tell each of them: **“If you confess and he stays silent, you walk free and he gets 10 years — and vice versa. If you both confess, 5 years each. If you both stay silent, 1 year each.”**

Now you are one of them. You don't know what the other will do, but you can reason case by case:

- If he stays silent: I get 1 year for silence, 0 for confessing — **confessing is better**.
- If he confesses: I get 10 years for silence, 5 for confessing — **confessing is still better**.

No matter what he does, confessing beats silence. That is a **dominant strategy**, from [[dominance|Stage 1.2]]. His reasoning is identical, so both confess and both serve 5 years.

And yet — if both had kept quiet, 1 year each! Two people each did the best thing for themselves and together walked into an outcome worse for both. That is the **dilemma**: individual rationality, summed up, equals collective irrationality.

The story became the most famous model in twentieth-century social science not because it is about crime but because its **structure** is everywhere. Two airlines fight a price war: each cut steals passengers, and both end up losing money. Two countries run an arms race: each new weapon makes one side safer, and both end up poorer. A fleet of fishermen each cast one more net because it pays, and the fishery collapses. Two startups subsidize users to win a market, and both end up handing out cash. **Whenever “each for themselves” leads to “worse for everyone,” you are looking at a prisoner's dilemma.**

Seeing the table clearly buys you two things. First, you stop naively asking “why don't they just cooperate?” — because you know that in this structure, cooperation is not an equilibrium, and whoever cooperates first gets burned. Second, you start asking a far more useful question: **how do I rewrite the table?** Make future retaliation credible (repeated games, [[folk-theorem|Stage 3.1]]); tie your own hands in advance (commitment, [[chicken-commitment|Stage 2.3]]); sign an enforceable contract (mechanism design, [[what-is-mechanism-design|Stage 5.1]]); or change who the players are (Ostrom, [[commons-ostrom|Stage 12.2]]). In a sense the whole discipline of mechanism design is an answer to “how do you turn a prisoner's dilemma into some other game?” And by [[ai-agents-players|Stage 19.1]] you'll see something stranger: AI pricing algorithms have learned to escape the dilemma on their own — good news for their owners, bad news for consumers.

**In this lesson we break it into five pieces:**

- **① Tucker's story and one table: writing the dilemma in normal form**
- **② Why defection is dominant: computing it cell by cell**
- **③ The heart of the dilemma: where Nash equilibrium and Pareto efficiency part ways**
- **④ Dilemmas everywhere: price wars, arms races, commons and startups**
- **⑤ Five exits: repetition, commitment, rewriting payoffs, enforcement, and changing the players**

## @mechanics
### ① Tucker's story and one table: writing the dilemma in normal form

Start by turning the story into the **payoff matrix** of [[normal-form|Stage 1.1]]. Instead of prison years (where smaller is better) we'll use **payoffs** (bigger is better), and we'll call staying silent “cooperate” (with your partner) and confessing “defect.” The most common textbook numbers are:

<table class="pm"><tr><th></th><th>B: Cooperate</th><th>B: Defect</th></tr><tr><th>A: Cooperate</th><td><span class="p1">3</span>, <span class="p2">3</span></td><td><span class="p1">0</span>, <span class="p2">5</span></td></tr><tr><th>A: Defect</th><td><span class="p1">5</span>, <span class="p2">0</span></td><td class="hl"><span class="p1">1</span>, <span class="p2">1</span></td></tr></table>

In each cell the first number is A's payoff, the second is B's. The four numbers have names — learn them, because every analysis that follows uses them:

- **\(T\)** (Temptation) \(= 5\): what I get when I defect and you cooperate.
- **\(R\)** (Reward) \(= 3\): what each of us gets when we both cooperate.
- **\(P\)** (Punishment) \(= 1\): what each of us gets when we both defect.
- **\(S\)** (Sucker) \(= 0\): what I get when I cooperate and you defect.

A game is a prisoner's dilemma if and only if:

$$
\begin{aligned}
&T > R > P > S\\
&\text{and (for the repeated version) } 2R > T + S
\end{aligned}
$$

The first line says “the temptation to defect beats the reward for cooperating, and mutual punishment beats being the sucker.” The second says “taking turns exploiting each other is worse than steady cooperation” — otherwise the two could agree to alternate defections, and there would be no dilemma. Tucker's original numbers (10, 5, 1, 0 years, with a minus sign) satisfy both.

### ② Why defection is dominant: computing it cell by cell

[[dominance|Stage 1.2]] taught the method: to find a dominant strategy, fix the other player's choice and compare your own two rows.

**Fix B on “Cooperate”** (first column): A gets 3 for cooperating, 5 for defecting. \(5 > 3\) — defect.
**Fix B on “Defect”** (second column): A gets 0 for cooperating, 1 for defecting. \(1 > 0\) — defect again.

So whatever B does, **defecting is strictly better for A than cooperating** — defection is A's strictly dominant strategy. The game is symmetric, so B reasons identically. Both play their dominant strategy and land in the bottom-right cell, (1, 1).

That cell is also the unique Nash equilibrium ([[nash-equilibrium|Stage 1.3]]). Check: at (Defect, Defect), if A unilaterally switches to Cooperate his payoff drops from 1 to 0; same for B. Nobody wants to move. Now check (Cooperate, Cooperate): if A unilaterally switches to Defect, his payoff jumps from 3 to 5 — he wants to move. So (Cooperate, Cooperate) is **not** an equilibrium. It is better, but it cannot stand.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The four outcomes in payoff space: why the top-right cannot hold</text><line x1="110" y1="250" x2="600" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="110" y1="250" x2="110" y2="45" stroke="var(--line)" stroke-width="1.5"/><text x="600" y="270" text-anchor="end" font-size="11" fill="var(--muted)">A's payoff →</text><text x="80" y="50" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 80 50)">B's payoff →</text><polyline points="130,70 370,142 530,250" fill="none" stroke="var(--green)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="330" y="62" text-anchor="start" font-size="10.5" fill="var(--green)">Pareto frontier (no way to improve both)</text><defs><marker id="pdArrowEn" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><path d="M370 142 L522 244" stroke="var(--orange)" stroke-width="2" marker-end="url(#pdArrowEn)"/><path d="M370 142 L140 74" stroke="var(--orange)" stroke-width="2" marker-end="url(#pdArrowEn)"/><text x="470" y="182" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">A wants to defect alone</text><text x="255" y="126" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">B wants to defect alone</text><circle cx="370" cy="142" r="9" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/><text x="382" y="146" text-anchor="start" font-size="11.5" font-weight="700" fill="var(--ink)">Both cooperate (3, 3)</text><circle cx="130" cy="70" r="8" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="145" y="74" text-anchor="start" font-size="11" fill="var(--muted)">B defects (0, 5)</text><circle cx="530" cy="250" r="8" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="518" y="238" text-anchor="end" font-size="11" fill="var(--muted)">A defects (5, 0)</text><circle cx="210" cy="214" r="10" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2.5"/><text x="226" y="234" text-anchor="start" font-size="11.5" font-weight="700" fill="var(--red)">Both defect (1, 1) = Nash equilibrium</text></svg><figcaption>The four outcomes plotted on the plane “A's payoff × B's payoff.” (3, 3) lies on the Pareto frontier, but the two teal arrows show each player wants to leave it unilaterally; (1, 1) is the point nobody wants to leave — and it sits below the frontier. Rationality locks both players inside.</figcaption></figure>

### ③ The heart of the dilemma: where Nash equilibrium and Pareto efficiency part ways

Two concepts must be kept apart:

- **Nash equilibrium** answers “which outcome is stable?”: nobody can gain by changing alone. It is about **individual incentives to deviate**.
- **Pareto efficiency** answers “which outcome wastes nothing?”: nobody can be made better off without making someone else worse off. It is about **collective welfare**.

In many games the two coincide — in the coordination games of [[coordination-focal|Stage 2.2]], for instance, the stable outcome is also a good one. What makes the prisoner's dilemma a *dilemma* is precisely that **its unique Nash equilibrium (1, 1) is the only one of the four outcomes that is not Pareto efficient**. (3, 3), (5, 0) and (0, 5) all lie on the frontier — from any of them, you cannot raise both payoffs. From (1, 1) you can: jumping to (3, 3) lifts both players from 1 to 3.

This splits the word “rational” in two. **Individual rationality**: given what others do, I choose what is best for me. **Collective rationality**: together we choose what is best for us. The prisoner's dilemma proves the two can be flatly opposed — and not because anyone is stupid, greedy or bad at communicating. Even if the two suspects shake hands before the interrogation and swear “neither of us talks,” once separated each does the arithmetic and confesses. Oaths do not change the payoff matrix, so oaths do not change the equilibrium. [[cheap-talk|Stage 4.4]] makes this formal: costless words (cheap talk) cannot carry commitment when interests conflict.

A common reaction is “then rationality is the problem — people should be more moral.” Half right. Moral feeling really does change payoffs: if defecting makes you feel guilt worth \(-3\), the matrix changes and the dilemma may vanish (that is exactly how the social preferences of [[fairness|Stage 9.1]] are modeled). But pinning your hopes on “everyone becoming more moral” is praying, not designing. A strategy designer's move is different: **accept that people act on their payoffs, then go change the payoffs.**

### ④ Dilemmas everywhere: price wars, arms races, commons and startups

The same table takes any names. Four examples, each with \(T, R, P, S\) labeled:

**Price wars.** Two airlines fly the same route. Both hold prices high: 3 million each (\(R\)). One cuts and the other doesn't: the cutter grabs the passengers and makes 5 million (\(T\)), the other is left with 0 (\(S\)). Both cut: 1 million each (\(P\)). \(5 > 3 > 1 > 0\) — a textbook dilemma. So “why does nobody raise prices when everyone is losing money?” — because whoever raises first is the \(S\). Bertrand competition in [[oligopoly-models|Stage 11.1]] is, at bottom, a prisoner's dilemma that pushes price all the way down to cost.

**The advertising arms race.** In 1971 the United States banned cigarette advertising on television. Tobacco companies' profits **rose**. Before the ban, each firm advertised only to steal share from rivals (\(T\)); rivals advertised back, nobody gained share, and everyone burned money (\(P\)). The ban did for them what they could not do for themselves: it deleted “defect” from the matrix. That is one of the exits in part ⑤ — imposed, in this case, by a regulator.

**The tragedy of the commons.** A fishery: each fisherman's extra net is a net gain for him, but when everyone casts one more, the fishery collapses. This is the \(n\)-player prisoner's dilemma — and the larger \(n\), the weaker the feeling that “my one net matters,” and the stronger the pull to defect. Olson in [[public-goods|Stage 12.1]] and Ostrom in [[commons-ostrom|Stage 12.2]] describe its two possible fates.

**The startup dilemma.** Two ride-hailing companies fight over one city. Neither subsidizes: both grow healthily (\(R\)). One subsidizes and the other doesn't: the subsidizer takes the drivers and riders (\(T\)), the other is hollowed out (\(S\)). Both subsidize: both are handing cash to users until the investors' money runs out (\(P\)). China's ride-hailing, food-delivery and bike-sharing markets around 2015 each walked this road to the end — until merger. **A merger turns two players into one, and the dilemma disappears automatically.** That is also why antitrust authorities watch such mergers: the companies escape the dilemma, and consumers lose the subsidies.

Here is a subtler dilemma inside a startup: two co-founders. Both work flat out, the company succeeds, 3 each. One works and one coasts: the coaster keeps energy for a side project and gets 5, the worker burns out and gets 0. Both coast: the company dies, 1 each. If equity was split once, at founding, and never changes with contribution, this is a dilemma. That is why equity **vests** over time — vesting converts a one-shot game into a four-year repeated game. [[startup-equity|Stage 10.5]] is devoted to this design.

### ⑤ Five exits: repetition, commitment, rewriting payoffs, enforcement, and changing the players

Since the dilemma comes from the structure of the payoff matrix, there is only one idea for escaping it: **change the structure**. There are five roads, and each leads to a later stage of this course.

**Road one: repetition.** If the game will be played again tomorrow, today's defection invites tomorrow's retaliation. [[folk-theorem|Stage 3.1]] proves it rigorously: as long as players are patient enough (a high enough discount factor \(\delta\)), the threat “defect once and I never cooperate again” sustains cooperation. The exact condition is \(\delta \ge (T - R)/(T - P)\). With our numbers: \(\delta \ge (5 - 3)/(5 - 1) = 0.5\). In words: if tomorrow's payoff is worth at least half of today's to you, cooperation holds. This is why shopkeepers in a small town are more honest than shops in an airport — airport customers never come back. Axelrod's tournaments in [[tit-for-tat|Stage 3.2]] show that the simplest such rule, tit for tat, is nearly unbeatable in this environment.

**Road two: commitment.** Tie your hands in advance so that defection becomes impossible or ruinously expensive. Penalty clauses, public pledges, handing the decision to a third party — [[chicken-commitment|Stage 2.3]] is about the art of commitment. The catch is that commitment must be **credible**: saying “I will never cut prices” means nothing; signing “if I cut prices I pay my rival 10 million” means something (and is usually illegal, because it is collusion — [[collusion-cartels|Stage 3.4]]).

**Road three: rewrite the payoffs.** Change the numbers in the matrix directly. Law subtracts from the payoff of defecting (fines); contracts add to the payoff of cooperating (bonuses); social norms make defection shameful. Mechanism design in [[what-is-mechanism-design|Stage 5.1]] is this craft made systematic: **given that people will act in their own interest, design rules so that the self-interested equilibrium is exactly the outcome you want.** The VCG mechanism ([[vcg|Stage 5.3]]) is its most beautiful example — it makes truth-telling a dominant strategy for everyone.

**Road four: communication plus enforcement.** Talk alone is useless (cheap talk), but talk plus an enforcing third party works. That is the economic function of states, courts and platform arbitration: they change the payoff to breaking a deal. Smart contracts on a blockchain ([[consensus-as-game|Stage 18.1]]) are a new kind of enforcer — code executes automatically, no trust required.

**Road five: change the players, or their number.** Ostrom ([[commons-ostrom|Stage 12.2]]) found that fisheries and irrigation systems that govern themselves successfully all have clear boundaries: few people, who know each other and can monitor each other. With few players, the repeated game is more real and reputation is worth more. Conversely, in an \(n\)-player dilemma the larger \(n\) is, the more each person feels “I alone don't matter,” and the more easily it collapses. So when you design a community, a DAO ([[dao-sybil|Stage 18.4]]) or a team, size itself is a strategic variable.

One last road deserves its own mention, because it belongs to the new economy: **let machines play for you.** In 2020 Calvano and co-authors showed in simulation that two independent pricing algorithms trained by reinforcement learning, with no communication whatsoever, learn to sustain high prices together and to punish each other's price cuts. The algorithms found road one by themselves. For the two firms that is an escape from the dilemma; for consumers it is a collusion nobody signed. [[dynamic-pricing|Stages 17.2]] and 19.1 take up what to do about it — one of the hardest antitrust questions of the AI era.

## @analogy
Picture two breakfast stalls at the gate of an apartment complex, Wang's and Li's, selling the same steamed buns. Both charge 2 yuan and each clears 300 a day. One day Wang thinks: if I charge 1.50, the whole complex buys from me, I make 500 and Li has to pack up. Li, of course, thinks the same. Next morning both charge 1.50, the customers still split half and half, and each clears 100 — down 200 from before.

Neither did anything wrong. Wang worked it out: if Li charges 2, I do better at 1.50; if Li charges 1.50, I have to match or sell nothing. **Whatever Li charges, cutting is Wang's best move.** That is a dominant strategy. Two dominant strategies meeting produce an outcome nobody wants and nobody will leave on their own.

What can they do? They could agree to both charge 2 — but whoever secretly cuts first makes 500, so the promise is worth nothing. Every fix that actually works changes the table: they will both be at this gate for the rest of their lives (a repeated game, where a sneaky cut buys a permanent price war), or the two stalls merge into one (change the players), or the neighborhood committee sets a single price (rewrite the payoffs). Each of those roads has its own stage later in this course. The prisoner's dilemma is not a story to make you despair; it is a blueprint that shows you exactly where to make the change.

## @misconceptions
- **“The prisoner's dilemma shows that people are selfish and rationality is bad.”** — The result does not depend on selfishness, only on each player acting on their own payoffs. Two pure altruists face the same dilemma if the matrix satisfies \(T > R > P > S\) (say, each cares only about their own family). It exposes a problem of **structure**, not character — which is why the fix is to change the structure, not to preach.
- **“They both confess because they cannot talk. If they could discuss it, they would cooperate.”** — Talking does not change the payoff matrix. They can swear an oath before the interrogation; once separated, each does the arithmetic and defection is still dominant. An agreement without enforcement is cheap talk ([[cheap-talk|Stage 4.4]]). What works is making the agreement enforceable, making defection punishable, or shrinking the payoff to defecting.
- **“The equilibrium of the prisoner's dilemma is (Cooperate, Cooperate), because that is best for everyone.”** — (3, 3) is Pareto efficient but not a Nash equilibrium: from there, either player's unilateral defection lifts them from 3 to 5. Equilibrium means “nobody wants to change alone,” not “best for the group.” Confusing the two is the most common beginner's error.
- **“Play it many times and the dilemma solves itself.”** — Only under conditions. First, repetition must be **indefinite or infinite**: with a known 10 rounds, backward induction unravels from round 10 all the way back and everyone defects every time ([[folk-theorem|Stage 3.1]]). Second, players must be patient enough: \(\delta \ge (T - R)/(T - P)\). Third, the folk theorem only says cooperation **can** be an equilibrium, not that it **will** happen — perpetual mutual defection is an equilibrium too.
- **“People cooperate all the time in real life, so the prisoner's dilemma is wrong.”** — Real-life ‘cooperation’ almost always happens because real life is not a one-shot anonymous game: people meet again, have reputations, face laws and norms, feel guilt. Those are exactly the five roads of part ⑤. In genuinely one-shot, anonymous laboratory dilemmas, cooperation runs roughly 40%–60% (above zero, which [[fairness|Stage 9.1]]'s social preferences must explain), and it falls markedly as a repeated game nears its known end.

## @quiz
1. Which set of payoffs (\(T, R, P, S\) = “I defect, you cooperate”; “both cooperate”; “both defect”; “I cooperate, you defect”) forms a prisoner's dilemma?
   - [ ] \(T=3, R=5, P=1, S=0\)
   - [x] \(T=5, R=3, P=1, S=0\)
   - [ ] \(T=5, R=1, P=3, S=0\)
   - [ ] \(T=2, R=3, P=1, S=0\)
   > A prisoner's dilemma requires **\(T > R > P > S\)**. Only the second set, \(5 > 3 > 1 > 0\), qualifies. In the first, \(R > T\) makes it a coordination-type game (cooperating is already best); in the third, \(P > R\) means mutual defection beats mutual cooperation, so there is no dilemma; in the fourth, \(R > T\) again — not a dilemma.

2. In the standard prisoner's dilemma, which statement about (Cooperate, Cooperate) is correct?
   - [ ] It is a Nash equilibrium but not Pareto efficient
   - [ ] It is both a Nash equilibrium and Pareto efficient
   - [x] It is Pareto efficient but not a Nash equilibrium
   - [ ] It is neither a Nash equilibrium nor Pareto efficient
   > From (3, 3), either player's unilateral defection raises their payoff to 5, so it is **not a Nash equilibrium**; but there is no way to make one player better off without hurting the other, so it **is Pareto efficient**. The dilemma is exactly this divergence.

3. Two firms meet in the same market every year forever, with payoffs \(T=5, R=3, P=1, S=0\). Using the strategy “defect once and I defect forever,” what is the lowest discount factor \(\delta\) that sustains cooperation?
   - [x] 0.5
   - [ ] 0.25
   - [ ] 0.75
   - [ ] Any \(\delta > 0\) works
   > The condition is \(\delta \ge (T - R)/(T - P) = (5 - 3)/(5 - 1) = \mathbf{0.5}\). Intuition: defecting today gains 2 (\(5 - 3\)), but every later period drops from 3 to 1, losing 2; as long as the future is worth at least half of the present, the deal doesn't pay. [[folk-theorem|Stage 3.1]] derives it.

4. After the U.S. banned cigarette advertising on television in 1971, tobacco companies' profits rose. In the language of the prisoner's dilemma, what did the ban do?
   - [ ] It turned a one-shot game into a repeated one
   - [ ] It allowed the companies to communicate
   - [x] It deleted the “defect” strategy (advertising) from the payoff matrix
   - [ ] It lowered the reward for cooperating, \(R\)
   > Each firm advertised only to steal share, and all of them burned money together (mutual defection, \(P\)). The ban removed “advertise on TV” as an option, forcing everyone to sit at “nobody advertises” (\(R\)) — **changing the strategy set** is one way to rewrite the game's structure, here done by a regulator on the firms' behalf.

5. Two co-founders can each “work flat out” or “coast,” and equity was split once at founding. Which design most directly turns this one-shot dilemma into a repeated game?
   - [ ] A gentlemen's agreement to “give it everything”
   - [ ] Cutting both founders' stakes by 10%
   - [ ] A weekly all-hands meeting
   - [x] Equity that vests over four years, with unvested shares forfeited if you leave or coast
   > Vesting makes “coast today” cost “shares tomorrow” — tying future payoffs to present behavior is exactly the **retaliation mechanism of a repeated game**. A gentlemen's agreement is cheap talk; smaller stakes and meetings do not change the relative payoff to defecting. [[startup-equity|Stage 10.5]] covers equity design in detail.

## @further
- [Stanford Encyclopedia of Philosophy: Prisoner's Dilemma (the definitive survey, with history and variants)](https://plato.stanford.edu/entries/prisoner-dilemma/)
- [William Poundstone, Prisoner's Dilemma (1992) — von Neumann, RAND and the birth of the dilemma](https://www.penguinrandomhouse.com/books/163137/prisoners-dilemma-by-william-poundstone/)
- [Robert Axelrod, The Evolution of Cooperation (1984) — the original account of the repeated-dilemma tournaments](https://www.basicbooks.com/titles/robert-axelrod/the-evolution-of-cooperation/9780465005642/)
- [Calvano, Calzolari, Denicolò & Pastorello (2020), “Artificial Intelligence, Algorithmic Pricing, and Collusion,” AER — algorithms learn to escape the dilemma](https://www.aeaweb.org/articles?id=10.1257/aer.20190623)
- [Econlib Encyclopedia: Prisoners' Dilemma (a short, clear introduction)](https://www.econlib.org/library/Enc/PrisonersDilemma.html)
