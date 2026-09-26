---
id: stag-hunt-trust
prereqs: coordination-focal, prisoners-dilemma
demo: stag-hunt-threshold
---

# The Stag Hunt: Trust, Risk Dominance & the Threshold of Cooperation

## @hook
Two hunters can bring down a stag only together (4 each); either can catch a hare alone (3). But if you go for the stag while your partner chases a hare, you go home empty-handed (0). This is not a prisoner's dilemma: **hunting the stag together is itself an equilibrium** — nobody wants to leave it unilaterally. The trouble is that it isn't the only equilibrium. “Everyone hunts hare” is an equilibrium too, and a safer one. How much must you trust your partner before you dare to hunt stag? With these numbers, exactly **75%**. This lesson shows how to compute that threshold of trust, why real people keep sliding toward the safe equilibrium, why cooperation collapses as a team grows, and which levers a founder can pull to bring the threshold down.

## @intuition
In his 1755 Discourse on the Origin and Basis of Inequality Among Men, Rousseau sketched a small scene: a band of early hunters surrounding a stag. The stag can be taken only if everyone holds his position. But if a hare happens to run past one of them, he will very likely abandon his post to chase it — he gets his own dinner, and his companions lose the stag because he was not there.

Write the scene as the payoff matrix of [[normal-form|Stage 1.1]]. Two hunters each choose “stag” or “hare”:

- Both hunt stag: they take it, **4** each.
- I hunt stag, he chases a hare: the stag escapes, I get **0**; he catches his hare, **3**.
- Both chase hares: **3** each.

Now reason case by case, as in [[prisoners-dilemma|Stage 2.1]]:

- If my partner hunts stag: stag gives me 4, hare gives me 3 — **stag is better**.
- If my partner hunts hare: stag gives me 0, hare gives me 3 — **hare is better**.

Notice how different this is from the prisoner's dilemma. There, “defect” was better no matter what — a dominant strategy. Here **there is no dominant strategy**: my best choice depends on what my partner does. If he hunts stag, so do I; if he hunts hare, so do I. That gives two Nash equilibria: “both stag” (4, 4) and “both hare” (3, 3). The first is better for both of us. The second is safer.

That is why the stag hunt is a *different kind* of dilemma. In the prisoner's dilemma cooperation is not an equilibrium at all — whoever cooperates first gets burned — so the only cure is to change the payoffs (part ⑤ of [[prisoners-dilemma|Stage 2.1]]). In the stag hunt, cooperation **is** an equilibrium: if I were sure you would hunt stag, I would too, without hesitation. The problem is not incentives. The problem is **trust**: how sure am I, really, that you will hunt stag?

“How sure” can be computed. Suppose I believe my partner hunts stag with probability \(p\). My expected payoff from stag is \(4p + 0 \times (1 - p) = 4p\); from hare it is a guaranteed 3. Stag pays iff \(4p \ge 3\), that is, iff **\(p \ge 3/4\)**. Only when my confidence in my partner reaches 75% do I dare to hunt stag. At 74%? I chase the hare. That number is the **threshold of trust**, and the whole lesson revolves around it.

Why does this deserve a lesson of its own? Because most real-world “failures to cooperate” are stag hunts, not prisoner's dilemmas: co-founders each waiting for the other to quit first; a team where everyone waits to see whether the others will pull the extra hours; a new platform nobody wants to join first; depositors lining up outside a bank. In all of these, everyone is *willing* to cooperate provided they believe the others will — yet nobody dares move first. Misdiagnose the game and you prescribe the wrong medicine: treating a stag hunt like a prisoner's dilemma wastes money on incentives; the reverse wastes breath on “building trust.”

Worse, thirty years of experiments keep finding that when groups get large and people cannot see one another, they slide step by step toward “everyone hunts hare.” The good news is that the stag hunt has an exit the prisoner's dilemma lacks: **talking works**. When interests are aligned, “I will definitely hunt stag” carries weight.

**In this lesson we break it into six pieces:**

- **① Rousseau's hunters and one table: two pure equilibria, one mixed one, and the line that separates this from the prisoner's dilemma**
- **② Risk dominance: computing the threshold of trust, \(p^{*}\)**
- **③ Which equilibrium do people actually play? The slide in the lab and the verdict of evolution**
- **④ Trust as the lubricant: repetition, reputation, small groups, and the stag hunt in reverse (bank runs)**
- **⑤ The founder's stag hunt: going all-in, weakest-link teams, and critical mass**
- **⑥ Moving hare hunters to the stag: six levers that lower the threshold or raise belief — and how each can be gamed**

## @mechanics
### ① Rousseau's hunters and one table: two pure equilibria, one mixed one, and the line that separates this from the prisoner's dilemma

Start with the matrix. The first number in each cell is A's payoff, the second is B's:

<table class="pm"><tr><th></th><th>B: Stag</th><th>B: Hare</th></tr><tr><th>A: Stag</th><td class="hl"><span class="p1">4</span>, <span class="p2">4</span></td><td><span class="p1">0</span>, <span class="p2">3</span></td></tr><tr><th>A: Hare</th><td><span class="p1">3</span>, <span class="p2">0</span></td><td class="hl"><span class="p1">3</span>, <span class="p2">3</span></td></tr></table>

Apply the best-response method of [[nash-equilibrium|Stage 1.3]] cell by cell. When B hunts stag, A's best response is stag (\(4 > 3\)); when B hunts hare, A's best response is hare (\(3 > 0\)). By symmetry, B's rule is the same: do whatever the other does. The two best responses coincide in two cells: **(Stag, Stag) and (Hare, Hare) are both pure-strategy Nash equilibria.**

There is a third equilibrium, hiding in the mixed strategies of [[mixed-strategies|Stage 1.4]]. Let B hunt stag with probability \(q\). A's expected payoff from stag is \(4q\); from hare, 3. A is indifferent iff \(4q = 3\), i.e. \(q = 3/4\). Symmetrically, A must hunt stag with probability \(3/4\) to keep B indifferent. So **the mixed equilibrium has each player hunting stag with probability \(3/4\).** Its expected payoff is only 3 — no better than “both hare” — and it is a knife edge: if either player's confidence in the other rises a hair above \(3/4\), they go all-out for the stag and push the game toward (4, 4); a hair below, and it slides to (3, 3). The real meaning of the mixed equilibrium here is not “this is how people play.” It is that **it marks the boundary between two basins of attraction** — and part ② turns that boundary into a threshold.

Now set this beside the prisoner's dilemma of [[prisoners-dilemma|Stage 2.1]]. In the same notation, \(R\) is the payoff when both cooperate and \(T\) is what I get when I defect on a cooperator. The prisoner's dilemma requires \(T > R\) (\(5 > 3\)), so from “both cooperate” a unilateral defection pays and cooperation cannot stand. The stag hunt is the mirror image: \(R > T\) (\(4 > 3\)), so **from “both stag” nobody wants to leave.** A symmetric 2×2 game is a stag hunt if and only if

$$
\begin{aligned}
&a > c \text{ and } d > b \quad \text{(both diagonal cells are equilibria)}\\
&a > d \quad \text{(the stag equilibrium is better for both)}\\
&\text{where } a = \text{both stag},\\
&\quad b = \text{I hunt stag and you hunt hare (my payoff)},\\
&\quad c = \text{I hunt hare and you hunt stag},\\
&\quad d = \text{both hare}
\end{aligned}
$$

In the taxonomy of [[coordination-focal|Stage 2.2]] this is a coordination game: both players want to land in the same cell. But it carries one more tension than plain coordination: the two equilibria are not only ranked (4 beats 3) — **the better one is also the riskier one** (guess wrong and you get 0), while the worse one is safe whatever happens. That is why it is so much harder than “drive on the left or the right.” Left-versus-right has no safe side; it only needs a focal point. The stag hunt needs **confidence**.

Brian Skyrms argued in The Stag Hunt and the Evolution of Social Structure (2004) that the basic model of the social contract should be the stag hunt, not the prisoner's dilemma. Hume's two neighbors draining a meadow, Rousseau's hunters, even a state in which “everyone follows the rules” share the structure “I keep the bargain as long as I believe you will.” The prisoner's dilemma asks how selfish people could ever cooperate. The stag hunt asks the more down-to-earth question: **people who already want to cooperate — how do they dare to move first?**

### ② Risk dominance: computing the threshold of trust, \(p^{*}\)

Generalize the arithmetic from the intuition. I believe the other player hunts stag with probability \(p\). Then

$$
\begin{aligned}
&\text{Expected payoff from stag} = a \cdot p + b \cdot (1 - p)\\
&\text{Expected payoff from hare} = c \cdot p + d \cdot (1 - p)\\
&\text{Stag is a best response} \iff p \ge p^{*},\\
&\qquad p^{*} = \dfrac{d - b}{(a - c) + (d - b)}
\end{aligned}
$$

With \(a = 4, b = 0, c = 3, d = 3\): \(p^{*} = (3 - 0) / [(4 - 3) + (3 - 0)] = 3/4\). **You need 75% confidence.**

Read the numerator and denominator. \((d - b) = 3\) is “when the other hunts hare, how much worse off am I for having hunted stag” — **the cost of being stood up.** \((a - c) = 1\) is “when the other hunts stag, how much better off am I for hunting stag too” — **the bonus for hunting together.** The threshold is the cost's share of the sum. The bigger the cost and the smaller the bonus, the higher the threshold. The formula is an owner's manual; every lever in part ⑥ changes one of these four numbers:

- **Make the hare less comfortable.** Suppose hunting hare is worth only 1 no matter what (\(c = d = 1\)). Then \(p^{*} = (1 - 0) / [(4 - 1) + (1 - 0)] =\) **\(1/4\)** — 25% confidence is enough. If only the “both hare” cell drops to 1 while “he hunts stag, I hunt hare” stays at 3, \(p^{*} = (1 - 0) / [(4 - 3) + (1 - 0)] = 1/2\).
- **Cushion the sucker.** Raise \(b\) from 0 to 2 (a failed stag hunt still yields something). \(p^{*} = (3 - 2) / [(4 - 3) + (3 - 2)] =\) **\(1/2\)**.
- **Fatten the stag.** Raise \(a\) from 4 to 6. \(p^{*} = 3 / [(6 - 3) + 3] = 1/2\). Note that doubling the prize only cuts the threshold from \(3/4\) to \(1/2\), because the threshold cares about *relative* sizes — and a 2-point cushion for the sucker does exactly as much. That is an easily overlooked design fact: **shrinking the downside is often more efficient than growing the upside.**

Harsanyi and Selten gave this comparison a formal name in A General Theory of Equilibrium Selection in Games (1988): **risk dominance**. In a symmetric 2×2 game, compare the product of the two players' “deviation losses” at each equilibrium. At the stag equilibrium each player's loss from deviating is \((a - c)\), so the product is \((a - c)^{2}\); at the hare equilibrium it is \((d - b)^{2}\). The equilibrium with the larger product is **risk-dominant**. With our numbers, \(1^{2} = 1\) versus \(3^{2} = 9\): hare is risk-dominant. Equivalently, **stag is risk-dominant iff \(p^{*} \le 1/2\)** — iff someone who knows nothing about the other player and simply splits the odds 50/50 would still choose stag. “Both stag,” meanwhile, is the **payoff-dominant** equilibrium (better for both). All the drama of the stag hunt lies in these two kinds of dominance pointing at different cells.

An honest footnote. In their 1988 book Harsanyi and Selten ruled that payoff dominance takes priority — predicting that people hunt stag. Harsanyi himself changed his mind in 1995 and proposed risk dominance as the criterion. When the inventors cannot agree, you are looking at a genuine question, not a definitional game. The answer has to come from the laboratory and from evolutionary models — part ③.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Your expected payoff vs. your confidence p in your partner: the threshold is p* = 3/4</text><rect x="90" y="60" width="375" height="190" fill="var(--blue-soft)" opacity="0.55"/><rect x="465" y="60" width="125" height="190" fill="var(--orange-soft)" opacity="0.7"/><line x1="90" y1="250" x2="590" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="90" y1="250" x2="90" y2="60" stroke="var(--line)" stroke-width="1.5"/><text x="80" y="254" text-anchor="end" font-size="10.5" fill="var(--muted)">0</text><text x="80" y="206" text-anchor="end" font-size="10.5" fill="var(--muted)">1</text><text x="80" y="159" text-anchor="end" font-size="10.5" fill="var(--muted)">2</text><text x="80" y="111" text-anchor="end" font-size="10.5" fill="var(--muted)">3</text><text x="80" y="64" text-anchor="end" font-size="10.5" fill="var(--muted)">4</text><text x="90" y="268" text-anchor="middle" font-size="10.5" fill="var(--muted)">0</text><text x="215" y="268" text-anchor="middle" font-size="10.5" fill="var(--muted)">0.25</text><text x="340" y="268" text-anchor="middle" font-size="10.5" fill="var(--muted)">0.5</text><text x="465" y="268" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--orange-ink)">0.75</text><text x="590" y="268" text-anchor="middle" font-size="10.5" fill="var(--muted)">1</text><text x="340" y="290" text-anchor="middle" font-size="11" fill="var(--muted)">p = probability you assign to your partner hunting stag →</text><text x="52" y="155" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 52 155)">Expected payoff</text><line x1="465" y1="60" x2="465" y2="250" stroke="var(--orange)" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="90" y1="107.5" x2="590" y2="107.5" stroke="var(--blue)" stroke-width="2.5"/><line x1="90" y1="250" x2="590" y2="60" stroke="var(--orange)" stroke-width="2.5"/><text x="120" y="98" text-anchor="start" font-size="11" fill="var(--blue)">Hare: expected payoff = 3 (independent of p)</text><text x="300" y="205" text-anchor="middle" font-size="11" fill="var(--orange-ink)">Stag: expected payoff = 4p</text><text x="277" y="237" text-anchor="middle" font-size="11" font-weight="700" fill="var(--blue)">Hare is the best response (hare's basin)</text><text x="527" y="237" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">Stag is best</text><circle cx="465" cy="107.5" r="8" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="465" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="var(--red)">p* = 3/4 = mixed equilibrium (knife edge)</text><circle cx="90" cy="107.5" r="7" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="102" y="124" text-anchor="start" font-size="11" font-weight="700" fill="var(--ink)">All-hare equilibrium (3, 3)</text><circle cx="590" cy="60" r="7" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="578" y="88" text-anchor="end" font-size="11" font-weight="700" fill="var(--ink)">All-stag equilibrium (4, 4)</text></svg><figcaption>The horizontal axis is your confidence \(p\) that your partner hunts stag. Hare pays a flat 3 (blue line); stag's expected payoff \(4p\) (teal line) rises with confidence. The lines cross at \(p^{*} = 3/4\): the left three-quarters of the belief space belong to hare and only the right quarter to stag — the geometric meaning of “hare is risk-dominant.”</figcaption></figure>

### ③ Which equilibrium do people actually play? The slide in the lab and the verdict of evolution

Theory gives two equilibria and a dividing line. It does not say which side people stand on. Only experiments can.

**Cooper, DeJong, Forsythe and Ross (1990, AER)** had subjects play several coordination games repeatedly. In the stag-hunt-type games, the large majority chose the safe, risk-dominant row rather than the higher-payoff one — payoff dominance lost in the lab. But in their 1992 follow-up (QJE) they let players send a message before acting. **One-way announcements** (“I will choose the cooperative action”) raised stag play substantially, and **two-way announcements** all but eliminated coordination failure. This is the sharpest contrast with the prisoner's dilemma: there, talk barely moves outcomes, because “I will cooperate” is what you would say whether or not you meant it (the cheap talk of [[cheap-talk|Stage 4.4]]). In the stag hunt interests coincide: if I say “I'm hunting stag,” you have reason to believe me — because if I really am, what I most want is for you to join me.

One objection is worth remembering, from Aumann in 1990: even if I intend to hunt hare, I have nothing against your hunting stag, so in theory “I will hunt stag” conveys no information either. The logic is sound, yet real people keep taking the statement at face value — they respond to promises more strongly than theory permits, the starting point of the trust research in [[reciprocity-trust|Stage 9.2]].

**The minimum-effort game of Van Huyck, Battalio and Beil (1990, AER)** extends the stag hunt to n players, and the result is more alarming. Each subject picks an effort level from 1 to 7, and payoffs depend on the **lowest** effort in the group: roughly “\(0.20 \times \text{group minimum} - 0.10 \times \text{own effort} + 0.60\)” (in dollars). Any profile in which everyone picks the same number is an equilibrium: all-7 pays 1.30 each and is payoff-dominant; all-1 pays 0.70 and is safest. **In groups of 14 to 16, almost without exception, play slid to the minimum effort of 1 within a handful of rounds** — someone picks 7, sees a group minimum of 3, drops to 3, and so on down. **Pairs** playing repeatedly with a fixed partner mostly coordinated on 7. Same payoffs, same people; only **the number of players** changed.

Why is group size the killer? A simplified calculation. Suppose each teammate independently chooses high effort with probability \(q = 90\%\), and the team has \(n\) members. Your own high effort pays (4 instead of 0) only if **all** of the other \(n - 1\) members also choose high effort, which happens with probability \(q^{n-1}\):

- \(n = 2\): 0.9, expected payoff from high effort \(4 \times 0.9 = 3.6 > 3\) — **worth it**.
- \(n = 4\): \(0.9^{3} \approx 0.73\), expected payoff \(2.9 < 3\) — **not worth it**.
- \(n = 10\): \(0.9^{9} \approx 0.39\), expected payoff 1.5 — far worse than hare.
- \(n = 16\): \(0.9^{15} \approx 0.21\).

Turn it around: for an \(n\)-person team to sustain the stag hunt, each member's reliability \(q\) must satisfy \(q^{n-1} \ge 3/4\): 75% for \(n = 2\), roughly 93% for \(n = 5\), 97% for \(n = 10\), 98% for \(n = 16\). **Every individual can be “pretty reliable” and the team is still almost certain to fail** — not a character problem, a multiplication problem. In the demo you can drag \(n\) and watch the curve collapse.

**Battalio, Samuelson and Van Huyck (2001, Econometrica)** twisted the knife. They had subjects play three stag hunts with the same mixed equilibrium at \(p^{*} = 0.8\) but different gaps between the payoff of the right choice and the wrong one at any given belief — the **optimization premium**. The larger the premium, the faster and more decisively play converged on the risk-dominant hare. The location of the threshold is only half the story; **the pain of guessing wrong** also pushes people toward safety — and the loss aversion of [[prospect-theory|Stage 8.2]] gives the behavioral reason.

Evolutionary models agree with the lab. **Kandori, Mailath and Rob (1993)** and **Peyton Young (1993)** independently proved that in a population where people learn from each other and occasionally err (“mutate”), the equilibrium selected in the long run is the **risk-dominant** one. The intuition is exactly the \(p^{*}\) line: to push an all-hare population into stag's basin, more than 75% of players must err toward stag at once; to topple an all-stag population, only 25% must err toward hare. Among rare events, the one needing fewer coincidences happens more often, so the population spends the long run at hare. Skyrms's contribution was to note that this pessimism depends on *random* matching: if stag hunters can **preferentially interact with other stag hunters** — neighborhoods, communities, word of mouth — stag can take hold locally and spread. That is the “social structure” of his title, and the subject of [[evolutionary-games|Stage 3.5]].

### ④ Trust as the lubricant: repetition, reputation, small groups, and the stag hunt in reverse (bank runs)

In the formula of part ②, \(p\) is your belief about your partner. Anything that raises \(p\) lubricates the stag hunt. Several later stages of this course can be read as “how \(p\) gets manufactured”:

- **Repetition ([[folk-theorem|Stage 3.1]]).** If we hunt again tomorrow, whoever chased a hare today finds nobody willing to surround a stag with him. In the stag hunt, repetition works more directly than in the prisoner's dilemma: it needs no *punishment* to hold cooperation together, only to let people **see each other's history**, so \(p\) turns from a guess into a statistic.
- **Reputation ([[reputation|Stage 3.3]]).** Someone known to “never stand people up” has effectively posted a public \(p\) above 0.95. That is why experienced founders find co-founders more easily and established contractors win the jobs that need many parties to coordinate.
- **Small groups ([[commons-ostrom|Stage 12.2]]).** The self-governing fisheries and irrigation systems Ostrom studied were all small, with members who knew one another. The \(q^{n-1}\) arithmetic of part ③ says why: halve the group, and the reliability required of each member falls from “nearly perfect” to “pretty reliable.”
- **Social capital.** Putnam's 1993 comparison of northern and southern Italy found the north rich in civic trust and associations, with institutions that worked, and the south the reverse. In stag-hunt language, social capital is a region's **default \(p\) toward strangers**. Where it is high, stag-hunt-type cooperation — cooperatives, mutual credit — starts without any extra mechanism; where it is low, the same institutions transplanted sit at the hare equilibrium.

Now consider a **stag hunt in reverse**, which exposes the model's most dangerous face. In Diamond and Dybvig's 1983 model of bank runs ([[peg-games|Stage 18.5]] in detail), a bank has lent depositors' money long-term. If everyone leaves their deposit in place (“stag”), each gets principal plus interest at maturity — say 110 on a deposit of 100. If you stay while everyone else withdraws (“stood up”), the bank fire-sells its assets and nothing is left by the time your turn comes: 0. If you run too (“hare”), those near the front of the line get their 100 back. The threshold: \(p^{*} = (100 - 0) / [(110 - 100) + (100 - 0)] = 100/110 \approx\) **0.91**. As soon as your confidence that “others will not run” dips below 91%, the rational move is to join the line — and your joining lowers everyone else's confidence. **A run needs nothing to be wrong with the bank. It only needs \(p\) to fall below 0.91.** It is “in reverse” because here the risk-dominant equilibrium is not a comfortable 3 each but a catastrophe. Deposit insurance lifts the payoff to being stood up from 0 to 100: \(p^{*}\) becomes 0, staying put is weakly dominant, and the run equilibrium disappears. The 2022 collapse of Terra/UST was the same table replayed without insurance.

### ⑤ The founder's stag hunt: going all-in, weakest-link teams, and critical mass

**The co-founders' “all-in” problem.** Two people want to start a company. If both quit their jobs and commit fully, a year later the company is real: 4 each. If both keep their day jobs and “work on it at night,” progress is slow but nothing is lost: 3 each. If one quits and the other hedges, the one who quit burns a year of savings on a half-built company (0), while the hedger keeps the salary and the free option (3). A stag hunt with \(p^{*} = 3/4\): **you need 75% confidence that your partner will jump before you jump.** Two people who sincerely want to build the company can wait each other out for months in “you quit first, then I will.” The fixes are all in the formula: (a) **visible commitment** — hand in resignations together, start the same day, turn \(p\) from a guess into a fact ([[chicken-commitment|Stage 2.3]]); (b) **cushion the sucker** — a seed round that pays founders a minimum salary lifts \(b\) from 0 to 2 and cuts the threshold to \(1/2\); (c) **make hedging less comfortable** — equity that vests as in [[startup-equity|Stage 10.5]], so the hedger gets nothing, lowering \(c\) and \(d\) together.

**The weakest-link team.** Five people are shipping a product launch, and if any one module is late the launch slips — Van Huyck's minimum-effort game exactly. The payoff to your own crunch materializes only if the other four crunch too. Even at 90% reliability each, the chance that all four deliver on time is \(0.9^{4} \approx 0.66\), so the expected payoff from crunching is \(4 \times 0.66 \approx 2.6 < 3\) — **the rational choice is not to crunch**, and everyone does that arithmetic. Three structural fixes: **shrink the team** (the game-theoretic reason for Amazon's “two-pizza” teams); **make progress visible** (daily standups and public boards replace priors with observations); and the most fundamental — **change the production function**: break a “take the minimum” project into modular, “each does their part, then add it up” work, and the stag hunt degenerates into separate single-person decisions. Much engineering practice (interfaces first, independent deployment) is this one line of economics.

**Critical mass on a platform.** A new team-collaboration tool: if at least 60% of your colleagues use it, it is worth 4 to each of them; below 60%, 0; the old email workflow is worth 3. That is an n-player stag hunt in which “60%” is the critical mass — the core difficulty of platform cold starts and network effects in [[platforms-as-designers|Stages 7.5]] and 11.4: nobody moves first, because the first mover is guaranteed to be the sucker. The standard playbook — migrate one department at a time (shrink the group), have executives go first (visible commitment), subsidize the first three months (raise \(b\)) — maps line by line onto the letters in part ②'s formula.

**Open source and DAOs.** In an open-source project or a DAO ([[dao-sybil|Stage 18.4]]), a contributor's effort pays off only once the project reaches critical activity. Chronically low turnout in DAO governance votes is not necessarily members who don't want to participate (that would be prisoner's-dilemma free riding); more often it is everyone assuming “we won't reach quorum anyway” — the hare equilibrium of a stag hunt. One question separates the two: **if everyone else participated, would I want to?** Yes: stag hunt, fix beliefs. No: prisoner's dilemma, fix incentives.

### ⑥ Moving hare hunters to the stag: six levers that lower the threshold or raise belief — and how each can be gamed

Gather the threads into a checklist. Every lever either **lowers \(p^{*}\)** or **raises \(p\)**:

1. **Cushion the sucker (lowers \(p^{*}\)).** Insurance, guarantees, refunds. The most elegant example is the **assurance contract**: Bagnoli and Lipman (1989) showed that a rule of “full refund if the threshold isn't reached” lets private contributions provide public goods efficiently. Kickstarter is an assurance contract: if the project misses its goal, you pay nothing. In the formula, \(b\) rises from 0 to 3 (equal to hare's \(d\)), so \(p^{*} = (3 - 3) / [1 + 0] =\) **0** — pledging becomes weakly dominant and needs no trust at all. Tabarrok's “dominant assurance contract” goes further: pledgers get a small bonus if the project fails, making pledging strictly dominant.
2. **Make commitment visible (raises \(p\)).** Public pledges, money in third-party escrow, resignations handed in on the same day. A commitment others can see replaces their prior with a fact.
3. **Shrink the group (relaxes the requirement on \(q\)).** The \(q^{n-1}\) arithmetic: with the same people, cutting \(n\) from 16 to 4 lowers the reliability needed from each from 98% to 91%.
4. **Communicate (raises \(p\)).** In the stag hunt, talk works — the conclusion of Cooper et al.'s 1992 experiments in part ③, and the core difference from the prisoner's dilemma.
5. **Change the payoffs (lowers \(p^{*}\)).** Fatten the stag, starve the hare. Remember part ②'s arithmetic: a 2-point cushion for the sucker is worth as much as raising the stag from 4 to 6.
6. **Repetition and reputation (raise \(p\)).** Let people see each other's history.

Now steelman a serious objection: **every one of these levers can be gamed.** The critic says: insurance breeds moral hazard — if a failed stag hunt still pays 3, I hunt stag in name and shirk in fact (the principal–agent problem of [[moral-hazard|Stage 4.5]]); deposit insurance saved depositors but emboldened banks to take bigger risks, the lesson of 2008 ([[case-2008-incentives|Stage 15.3]]). Public commitments that cost nothing decay into cheap talk, and after enough of them nobody listens. Kickstarter creators set artificially low goals and have friends pledge first, **manufacturing the appearance of a high \(p\)**. Shrinking the group sacrifices scale. All of these criticisms are correct, and they point to one principle: **a lever works if and only if it genuinely changes payoffs or genuinely transmits information.** A lever that changes only the words works once (real people do believe it) and then decays with abuse. So mature designs pair every belief-raising lever with a verification lever: commitments must be costly (the signaling of [[signaling-lemons|Stage 4.2]]), cushions conditional on verifiable effort, talk accompanied by observable action.

Finally, compress the lesson into one diagnostic. When you see a group failing to cooperate, ask: **“If everyone else cooperated, would I want to?”** Yes: you are in a stag hunt — fix beliefs, with these six levers. No: you are in a prisoner's dilemma — fix payoffs, with the five roads of [[prisoners-dilemma|Stage 2.1]]. Most complaints of “the team can't execute,” “the market won't start,” “nobody participates” sort into two piles with this one question, and the piles need entirely different medicine. By [[ai-agents-players|Stage 19.1]] you will meet its newest version: when the players are AI agents, their “belief \(p\)” was trained in, and whether they hunt stag or hare may be decided before deployment.

## @analogy
A group of friends agrees to hike up a mountain at six on Saturday morning to watch the sunrise. If everyone shows, you get the sunrise, breakfast together, and a whole day of good spirits (4). If you get up at five and reach the trailhead only to watch the group chat fill up with “something came up,” you stand alone in the fog having sacrificed a night's sleep for nothing (0). If you simply sleep in, whatever the others do, you wake up rested — not bad either (3).

Nobody in the group is against the sunrise. But whether you get up at five depends on how sure you are the others will. With these numbers, you need three-in-four confidence before it is worth it. If the group has twenty people and each is 90% likely to come, the chance that all twenty show is barely one in ten — which is why the big-group hike usually dies in the chat, while the three-close-friends version usually happens.

The things that actually make the hike happen are things you have already used: **someone pays for the van in advance** (a visible, costly commitment), **someone posts an “on my way” photo at 5 a.m.** (information that raises everyone's \(p\)), **“whoever bails buys breakfast”** (a cushion for the sucker and a tax on the hare), or simply **inviting only the three most reliable people** (shrinking the group). That is the stag hunt: everyone's heart is in the same place; all that is missing is the bit of confidence that lets each person move first — and confidence can be designed.

## @misconceptions
- **“The stag hunt is just a milder version of the prisoner's dilemma.”** — The structures are entirely different. In the prisoner's dilemma defection is dominant and cooperation is not an equilibrium; in the stag hunt there is no dominant strategy, and “both stag” is itself a Nash equilibrium — the best one. The disease in the prisoner's dilemma is incentives; in the stag hunt it is beliefs. Misdiagnose it and the prescription is wrong: the first needs payoffs changed, the second needs confidence raised.
- **“Since both hunting stag is better for everyone, rational people will naturally choose it.”** — “Better” is not “selected.” Cooper et al. (1990) and the minimum-effort experiments of Van Huyck, Battalio and Beil (1990) both found that real people, especially in large groups, systematically slide to the safe hare equilibrium; the evolutionary models of Kandori–Mailath–Rob and Young (1993) prove that the long-run selection is the risk-dominant equilibrium, not the payoff-dominant one.
- **“Risk dominance means the equilibrium with the higher expected payoff.”** — No. Risk dominance compares the product of deviation losses at the two equilibria, which is equivalent to asking which action a player who knows nothing and splits the odds 50/50 would choose. With this lesson's numbers, hare is risk-dominant (\(3^{2} > 1^{2}\)) even though the stag payoff (4) is plainly higher. Risk dominance is about the size of basins of attraction, not the height of payoffs.
- **“Talk is as useless in the stag hunt as in the prisoner's dilemma.”** — The opposite. In the prisoner's dilemma “I'll cooperate” is cheap talk because you'd say it either way; in the stag hunt interests coincide, so a promise markedly raises coordination — in Cooper et al.'s 1992 experiments, two-way announcements almost eliminated coordination failure. Communication is the stag hunt's own, cheapest lever.
- **“As long as every team member is reliable, cooperation won't collapse.”** — The minimum-effort game is multiplicative: at 90% reliability each, the chance that all nine of your teammates deliver is \(0.9^{9} \approx 39\%\), so the expected payoff from high effort is \(4 \times 0.39 \approx 1.6\), far below the safe 3. The larger the team, the closer to 100% each member's reliability must be. It is a structural problem, not a character problem — the fixes are smaller teams, visible progress, or converting a “take the minimum” project into one whose parts add up.

## @quiz
1. The stag hunt payoffs are: both stag 4,4; I hunt stag and you hunt hare 0,3; I hunt hare and you hunt stag 3,0; both hare 3,3. How confident must I be that you will hunt stag for stag to be my best response?
   - [ ] 50%
   - [ ] 25%
   - [x] 75%
   - [ ] 100%
   > Stag's expected payoff is \(4p\); hare pays a sure 3. \(4p \ge 3 \iff p \ge\) **\(3/4\)**. By the general formula, \(p^{*} = (d - b)/[(a - c) + (d - b)] = (3 - 0)/[(4 - 3) + (3 - 0)] = 3/4\). It is also each player's stag probability in the mixed-strategy equilibrium.

2. Lower both “both hare” and “I hunt hare, you hunt stag” from 3 to 1 (a hare is worth only 1 no matter what). What is the new threshold \(p^{*}\)?
   - [x] \(1/4\)
   - [ ] \(1/2\)
   - [ ] \(3/4\)
   - [ ] Unchanged, because the stag payoff did not change
   > \(p^{*} = (d - b)/[(a - c) + (d - b)] = (1 - 0)/[(4 - 1) + (1 - 0)] =\) **\(1/4\)**. Making the fallback uncomfortable cuts the threshold sharply — that is the arithmetic behind burn-the-boats commitments ([[chicken-commitment|Stage 2.3]]).

3. Which of the following is the most fundamental difference between the stag hunt and the prisoner's dilemma?
   - [ ] The stag hunt has one Nash equilibrium and the prisoner's dilemma has two
   - [x] In the stag hunt “both cooperate” is itself a Nash equilibrium; in the prisoner's dilemma it is not
   - [ ] The stag hunt is zero-sum and the prisoner's dilemma is not
   - [ ] The stag hunt has a dominant strategy and the prisoner's dilemma does not
   > In the prisoner's dilemma defection is dominant and (Cooperate, Cooperate) cannot stand; in the stag hunt there is no dominant strategy and (Stag, Stag) is one of two pure equilibria — the payoff-dominant one. So the prisoner's dilemma is an incentive problem and the stag hunt is a trust problem.

4. Five people work on a project that fails if any one of them is late, and each independently delivers on time with probability 90%. For any one of them, the probability that the other four all deliver on time is roughly:
   - [ ] 90%
   - [ ] 72%
   - [ ] 50%
   - [x] 66%
   > The other four all deliver with probability \(0.9^{4} \approx\) **0.66**. The expected payoff from delivering is then \(4 \times 0.66 \approx 2.6 < 3\), so playing safe is each person's best response — exactly how Van Huyck et al.'s 1990 minimum-effort groups slid to the lowest effort in the lab.

5. Kickstarter's rule is “if the project misses its funding goal, backers pay nothing.” In stag-hunt language, what does this rule do?
   - [ ] It raises the payoff \(a\) to “both stag”
   - [ ] It shrinks the group size \(n\)
   - [x] It lifts the payoff \(b\) to being stood up to equal the hare payoff, driving the threshold \(p^{*}\) to 0
   - [ ] It lets backers communicate with each other
   > This is Bagnoli and Lipman's 1989 **assurance contract**: a refund when the goal is missed means “I pledge, others don't” no longer loses anything, so \(b = d\) and \(p^{*} = (d - b)/[(a - c) + (d - b)] =\) **0**. Pledging becomes weakly dominant and requires no confidence in anyone else.

## @further
- [Nobel Prize in Economic Sciences 1994: Nash, Harsanyi, Selten — the official account of Harsanyi and Selten's equilibrium-selection theory (risk dominance)](https://www.nobelprize.org/prizes/economic-sciences/1994/summary/)
- [Van Huyck, Battalio & Beil (1990), “Tacit Coordination Games, Strategic Uncertainty, and Coordination Failure,” AER — the original minimum-effort experiments](https://www.jstor.org/stable/2006745)
- [Cooper, DeJong, Forsythe & Ross (1992), “Communication in Coordination Games,” QJE — why talk works in the stag hunt](https://www.jstor.org/stable/2118488)
- [Kandori, Mailath & Rob (1993), “Learning, Mutation, and Long Run Equilibria in Games,” Econometrica — evolution selects the risk-dominant equilibrium](https://www.jstor.org/stable/2951777)
- [Stanford Encyclopedia of Philosophy: Evolutionary Game Theory — includes the stag hunt and Skyrms's The Stag Hunt and the Evolution of Social Structure](https://plato.stanford.edu/entries/game-evolutionary/)
