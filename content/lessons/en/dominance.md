---
id: dominance
prereqs: normal-form
demo: iterated-elimination
---

# Dominant Strategies & Iterated Elimination: Delete the Impossible First

## @hook
When you face a payoff table, the first move is not to hunt for the equilibrium. It is to **delete the options you should never choose no matter what the other side does** — the dominated strategies. Once you delete a round, the other player's table shrinks too, so another round becomes possible; keep going and many games collapse to a single cell. That is iterated elimination, and it rests on one assumption only: people are rational, and everyone knows everyone is. This lesson covers strict versus weak dominance, the steps and traps of iterated deletion, how it relates to Nash equilibrium, and one experiment that embarrasses the theory — guess 2/3 of the average. Real people manage about two or three rounds. That number is worth more to a founder than any theorem.

## @intuition
In [[normal-form|Stage 1.1]] you learned to write a situation as a table: who is playing, what each can choose, what each combination pays. The table is drawn. Now what? Most people's instinct is to look for “the best cell.” But a game has no freestanding best: my best depends on what you choose, and your best depends on what I choose. It looks like a loop with no way in.

The first key that breaks the loop is not to look for the best but for the **worst**: is there an option that, **whatever the other side does, is worse than another option I have**? If so, it is a dominated strategy. A rational player never chooses it — not because it is risky, not because it is immoral, but because in every possible world some other option beats it. So it can be crossed off the table outright.

Once it is crossed off, something interesting happens: the table gets smaller. The other player, looking at the smaller table, may discover that one of their own options has now become “worse no matter what” — so they cross one off too. The table shrinks again, and it is my turn… This is **iterated elimination**: peeling an onion, one layer of impossible options at a time. Some games peel down to a single cell, and that cell is the prediction. Others stop halfway, and what is left needs the Nash equilibrium of the next lesson.

The most attractive thing about this method is how little it assumes. Finding a Nash equilibrium requires that everyone correctly anticipates what everyone else will do. Dominance reasoning requires only: I am rational (round one); I know you are rational (round two); I know that you know I am rational (round three)… **Every additional round of deletion costs one more layer of “I know that you know.”** By the end of this lesson that observation turns into an awkward question: how many layers can real people manage? In 1995 Rosemarie Nagel asked groups of people to each pick a number from 0 to 100; whoever came closest to two-thirds of the group's average would win. Iterated elimination says the answer is 0. Real people averaged somewhere around 30 — about what you get after two or three rounds of deletion. The gap neither refutes the theory nor proves people foolish. It marks a boundary, and [[level-k|Stages 9.3]] and 13.1 come back to it.

For a founder, the payoff of this lesson is direct. The “obviously bad” plan on a pricing page, the terms your counterparty “could never accept” at the negotiating table, the hiring process in which lying “loses no matter what,” and the reason bidding your true value is dominant in a second-price auction — all of them are the same move: **delete the impossible first, then analyze what remains.** You will find that many situations that looked complicated become almost disappointingly simple once the deleting is done.

**In this lesson we break it into six pieces:**

- **① Strict and weak dominance: what “better no matter what they do” means**
- **② Iterated elimination: round by round, one more layer of “I know that you know” each time**
- **③ Rationalizability: the survivors are exactly the strategies with a story**
- **④ Guess 2/3 of the average: theory says 0, people say 30**
- **⑤ The founder's uses: pricing menus, negotiation, hiring and second-price auctions**
- **⑥ Limits: what to do when nothing more can be deleted**

## @mechanics
### ① Strict and weak dominance: what “better no matter what they do” means

Four terms first — they are routinely confused, and confusing them produces wrong answers.

- Strategy \(X\) **strictly dominates** strategy \(Y\) (for the same player) if, whatever the other player chooses, \(X\) pays **strictly more** than \(Y\). \(Y\) is then a **strictly dominated strategy**.
- \(X\) **weakly dominates** \(Y\) if, whatever the other player chooses, \(X\) pays **at least as much** as \(Y\), and for at least one choice of the other player it pays strictly more.
- If a strategy strictly dominates **every** other strategy I have, it is my **strictly dominant strategy** — “defect” in the prisoner's dilemma ([[prisoners-dilemma|Stage 2.1]]) is one.
- Mind the direction: being *dominated* is bad and calls for deletion; being *dominant* is good and calls for playing it.

Here is a 2×3 example. A has two strategies (Up, Down); B has three (Left, Center, Right). In each cell the first number is A's payoff and the second is B's:

<table class="pm"><tr><th></th><th>B: Left</th><th>B: Center</th><th>B: Right</th></tr><tr><th>A: Up</th><td><span class="p1">4</span>, <span class="p2">3</span></td><td><span class="p1">5</span>, <span class="p2">1</span></td><td><span class="p1">6</span>, <span class="p2">2</span></td></tr><tr><th>A: Down</th><td><span class="p1">2</span>, <span class="p2">1</span></td><td><span class="p1">8</span>, <span class="p2">4</span></td><td><span class="p1">3</span>, <span class="p2">6</span></td></tr></table>

Start with B. Compare Center and Right row by row: when A plays Up, Center pays 1 and Right pays 2; when A plays Down, Center pays 4 and Right pays 6. **Right is larger in both rows** (\(2 > 1\), \(6 > 4\)), so Right strictly dominates Center, and Center is a strictly dominated strategy for B. Now compare Left and Right: when A plays Up, \(\text{Left } 3 > \text{Right } 2\); when A plays Down, \(\text{Left } 1 < \text{Right } 6\) — a win each way, so neither dominates the other. B can delete Center and nothing else; Left and Right both survive.

Now A. Up versus Down: when B plays Left, \(4 > 2\); when B plays Center, \(5 < 8\); when B plays Right, \(6 > 3\). Again a split — A has **no** dominated strategy. This is typical: in most games most players have no dominant strategy, and the power of dominance reasoning only appears once we iterate (part ②).

What does weak dominance look like? Change one cell: suppose A gets 4 instead of 2 at (Down, Left). Up versus Down becomes \(4 = 4\), \(5 < 8\), \(6 > 3\) — still no dominance. Change one more: reduce A's payoff at (Down, Center) from 8 to 5. Now Up versus Down reads \(4 = 4\), \(5 = 5\), \(6 > 3\) — Up **weakly dominates** Down: never worse, sometimes better.

Why keep strict and weak apart? Because **deleting a strictly dominated strategy is always safe, and deleting a weakly dominated one is not.** That a rational player never chooses a strictly dominated strategy hardly needs defending. But a weakly dominated strategy is exactly as good as the best option against some of the other player's choices, and a rational player **may** choose it. Part ② gives a concrete example in which the order of deleting weakly dominated strategies changes the answer.

While we are here, let us pin down “rational,” since the whole lesson rests on it. In this course, calling a player **rational** means one thing only: **they best-respond to what they believe the other side will do.** They may believe anything — that the opponent is a saint, a lunatic, a random-number generator — so long as, given that belief, they pick the strategy that is best for them. The definition does not require the belief to be correct, does not require selfishness, and does not require unlimited computation. And a strictly dominated strategy is precisely one that is **not a best response to any belief** (Pearce showed in 1984 that the converse holds too: a strategy that is a best response to no belief is strictly dominated by something — possibly a mixed strategy). So “rational players don't play dominated strategies” is not an extra assumption. It is what rationality means.

One caution: the dominating strategy may be a **mixed** strategy. Suppose A has three strategies and, against B's two choices, they pay: Up (3, 0), Middle (0, 3), Down (1, 1). Down is not dominated by any pure strategy (Up is better when B plays Left, Middle when B plays Right), but it is strictly dominated by the mixture “Up with probability one half, Middle with probability one half,” which yields an expected 1.5 against either choice by B — more than 1. [[mixed-strategies|Stage 1.4]] treats mixed strategies properly; for now, just remember that a thorough iterated elimination must count mixtures among the candidate dominators.

### ② Iterated elimination: round by round, one more layer of “I know that you know” each time

Now use the knife repeatedly. The rule is simple:

1. Find **every player's** currently strictly dominated strategies and delete them all (that is one round).
2. In the smaller table, search and delete again.
3. Stop when nobody has a dominated strategy left.

This is **iterated elimination of strictly dominated strategies** (IESDS). Take a textbook 3×3: A chooses Up / Middle / Down, B chooses Left / Center / Right.

<table class="pm"><tr><th></th><th>B: Left</th><th>B: Center</th><th>B: Right</th></tr><tr><th>A: Up</th><td><span class="p1">3</span>, <span class="p2">2</span></td><td class="hl"><span class="p1">5</span>, <span class="p2">4</span></td><td><span class="p1">1</span>, <span class="p2">3</span></td></tr><tr><th>A: Middle</th><td><span class="p1">2</span>, <span class="p2">7</span></td><td><span class="p1">4</span>, <span class="p2">6</span></td><td><span class="p1">6</span>, <span class="p2">2</span></td></tr><tr><th>A: Down</th><td><span class="p1">1</span>, <span class="p2">3</span></td><td><span class="p1">3</span>, <span class="p2">1</span></td><td><span class="p1">2</span>, <span class="p2">5</span></td></tr></table>

**Round 1.** Check A first. Middle versus Down: \(2 > 1\), \(4 > 3\), \(6 > 2\) — Middle strictly dominates Down. Delete the Down row. (Up versus Middle: \(3 > 2\), \(5 > 4\), \(1 < 6\), no dominance; Up versus Down: \(3 > 1\), \(5 > 3\), \(1 < 2\), no dominance either.) Now B: Center versus Left is \(4 > 2\) in the Up row but \(6 < 7\) in the Middle row, no dominance; Center versus Right is \(1 < 5\) in the Down row, no dominance. B deletes nothing this round.

**Round 2.** Only the Up and Middle rows remain. B compares Center and Right again: when A plays Up, \(4 > 3\); when A plays Middle, \(6 > 2\) — **now** Center strictly dominates Right. It could not be deleted before because in the Down row Right paid 5 against Center's 1; once B believes A will not play Down, that worry disappears. Delete the Right column.

**Round 3.** Only Left and Center remain. A compares Up and Middle: against Left, \(3 > 2\); against Center, \(5 > 4\) — Up strictly dominates Middle. Delete the Middle row.

**Round 4.** Only the Up row remains. B compares Left and Center: \(2 < 4\). Delete Left.

One cell survives: **\((\text{Up}, \text{Center}) = (5, 4)\)**. Four rounds, one deletion each, converging to a point.

<figure><svg viewBox="0 0 640 290" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Four rounds, four layers of knowing: peeling the 3×3 onion</text><text x="101" y="54" text-anchor="middle" font-size="11" fill="var(--muted)">B: Left</text><text x="175" y="54" text-anchor="middle" font-size="11" fill="var(--muted)">B: Center</text><text x="249" y="54" text-anchor="middle" font-size="11" fill="var(--muted)">B: Right</text><text x="58" y="89" text-anchor="end" font-size="11" fill="var(--muted)">A: Up</text><text x="58" y="131" text-anchor="end" font-size="11" fill="var(--muted)">A: Middle</text><text x="58" y="173" text-anchor="end" font-size="11" fill="var(--muted)">A: Down</text><rect x="138" y="64" width="74" height="42" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><rect x="64" y="64" width="222" height="126" fill="none" stroke="var(--line)"/><line x1="138" y1="64" x2="138" y2="190" stroke="var(--line)"/><line x1="212" y1="64" x2="212" y2="190" stroke="var(--line)"/><line x1="64" y1="106" x2="286" y2="106" stroke="var(--line)"/><line x1="64" y1="148" x2="286" y2="148" stroke="var(--line)"/><text x="101" y="89" text-anchor="middle" font-size="11.5" fill="var(--ink)">3, 2</text><text x="175" y="89" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">5, 4</text><text x="249" y="89" text-anchor="middle" font-size="11.5" fill="var(--ink)">1, 3</text><text x="101" y="131" text-anchor="middle" font-size="11.5" fill="var(--ink)">2, 7</text><text x="175" y="131" text-anchor="middle" font-size="11.5" fill="var(--ink)">4, 6</text><text x="249" y="131" text-anchor="middle" font-size="11.5" fill="var(--ink)">6, 2</text><text x="101" y="173" text-anchor="middle" font-size="11.5" fill="var(--ink)">1, 3</text><text x="175" y="173" text-anchor="middle" font-size="11.5" fill="var(--ink)">3, 1</text><text x="249" y="173" text-anchor="middle" font-size="11.5" fill="var(--ink)">2, 5</text><line x1="66" y1="169" x2="284" y2="169" stroke="var(--red)" stroke-width="3" opacity="0.75"/><text x="294" y="173" font-size="10.5" fill="var(--red)">① A drops Down</text><line x1="249" y1="66" x2="249" y2="188" stroke="var(--red)" stroke-width="3" opacity="0.75"/><text x="249" y="210" text-anchor="middle" font-size="10.5" fill="var(--red)">② B drops Right</text><line x1="66" y1="127" x2="284" y2="127" stroke="var(--red)" stroke-width="3" opacity="0.75"/><text x="294" y="131" font-size="10.5" fill="var(--red)">③ A drops Middle</text><line x1="101" y1="66" x2="101" y2="188" stroke="var(--red)" stroke-width="3" opacity="0.75"/><text x="101" y="210" text-anchor="middle" font-size="10.5" fill="var(--red)">④ B drops Left</text><text x="175" y="240" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--orange-ink)">Survivor: (Up, Center) = (5, 4)</text><text x="175" y="258" text-anchor="middle" font-size="10.5" fill="var(--muted)">the unique survivor = the unique Nash equilibrium</text><rect x="384" y="50" width="244" height="38" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><text x="506" y="73" text-anchor="middle" font-size="10.5" fill="var(--ink)">Round 1 · A is rational</text><rect x="384" y="98" width="244" height="38" rx="6" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="506" y="121" text-anchor="middle" font-size="10.5" fill="var(--ink)">Round 2 · B knows A is rational</text><rect x="384" y="146" width="244" height="38" rx="6" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="506" y="169" text-anchor="middle" font-size="10.5" fill="var(--ink)">Round 3 · A knows B knows A is rational</text><rect x="384" y="194" width="244" height="38" rx="6" fill="var(--orange-soft)" stroke="var(--orange)"/><text x="506" y="217" text-anchor="middle" font-size="10.5" fill="var(--ink)">Round 4 · B knows A knows B knows…</text><text x="506" y="258" text-anchor="middle" font-size="10.5" fill="var(--muted)">each extra round costs one more layer of knowing</text></svg><figcaption>Left: the four red lines on the 3×3 matrix are the four deletions in order; only the teal cell (Up, Center) survives. Right: the layer of knowledge each round requires — round k needs k layers, and going all the way needs rationality to be common knowledge.</figcaption></figure>

Now count the assumption behind each round. Round 1: A avoids Down; this needs only that **A is rational**. Round 2: B deletes Right on the premise that A will not play Down — this needs **B to know that A is rational**. Round 3: A deletes Middle on the premise that B has already deleted Right, and B's deletion in turn rested on B believing A rational — so it needs **A to know that B knows that A is rational**. Round 4 adds one more layer. In general, **round \(k\) needs \(k\) layers of “knowing.”** To run an arbitrarily long iteration to the end, rationality must be **common knowledge**: everyone is rational, everyone knows everyone is rational, everyone knows that everyone knows… infinitely. The assumption is mathematically clean and psychologically very expensive — part ④ shows where it snaps.

**Not every game deletes down to one cell.** Consider a 4×4 in which A chooses T / M1 / M2 / B and B chooses L / C1 / C2 / R:

<table class="pm"><tr><th></th><th>B: L</th><th>B: C1</th><th>B: C2</th><th>B: R</th></tr><tr><th>A: T</th><td><span class="p1">4</span>, <span class="p2">4</span></td><td><span class="p1">0</span>, <span class="p2">3</span></td><td><span class="p1">5</span>, <span class="p2">2</span></td><td><span class="p1">1</span>, <span class="p2">1</span></td></tr><tr><th>A: M1</th><td><span class="p1">3</span>, <span class="p2">0</span></td><td><span class="p1">3</span>, <span class="p2">3</span></td><td><span class="p1">2</span>, <span class="p2">−1</span></td><td><span class="p1">2</span>, <span class="p2">2</span></td></tr><tr><th>A: M2</th><td><span class="p1">2</span>, <span class="p2">3</span></td><td><span class="p1">−1</span>, <span class="p2">1</span></td><td><span class="p1">4</span>, <span class="p2">2</span></td><td><span class="p1">6</span>, <span class="p2">0</span></td></tr><tr><th>A: B</th><td><span class="p1">1</span>, <span class="p2">0</span></td><td><span class="p1">1</span>, <span class="p2">2</span></td><td><span class="p1">0</span>, <span class="p2">5</span></td><td><span class="p1">0</span>, <span class="p2">1</span></td></tr></table>

Round 1: for A, M1 strictly dominates B (\(3 > 1\), \(3 > 1\), \(2 > 0\), \(2 > 0\)), so delete B; for B, C1 strictly dominates R (\(3 > 1\), \(3 > 2\), \(1 > 0\), \(2 > 1\)), so delete R. Round 2: with the B row and R column gone, T dominates M2 for A (\(4 > 2\), \(0 > -1\), \(5 > 4\)), delete M2; and L dominates C2 for B (\(4 > 2\), \(0 > -1\), \(3 > 2\)), delete C2. Round 3: only T, M1 × L, C1 remain; A's T versus M1 is \(4 > 3\) but \(0 < 3\), and B's L versus C1 is \(4 > 3\) but \(0 < 3\) — **nothing dominates anything, and the deleting stops.** What is left is a 2×2:

<table class="pm"><tr><th></th><th>B: L</th><th>B: C1</th></tr><tr><th>A: T</th><td class="hl"><span class="p1">4</span>, <span class="p2">4</span></td><td><span class="p1">0</span>, <span class="p2">3</span></td></tr><tr><th>A: M1</th><td><span class="p1">3</span>, <span class="p2">0</span></td><td class="hl"><span class="p1">3</span>, <span class="p2">3</span></td></tr></table>

This remainder has two pure-strategy Nash equilibria, (T, L) and (M1, C1) — it is the stag hunt of [[stag-hunt-trust|Stage 2.4]]. Dominance reasoning cut 16 cells down to 4 and then says nothing about which of the 4 will occur. That is its boundary; part ⑥ returns to it.

**Does the order of deletion matter?** For **strict** dominance, no: whichever strategy you delete first, and whether you delete one at a time or all at once, the final surviving set is identical. The reason is easy to see: a strictly dominated strategy stays dominated in any smaller table — removing other strategies only removes occasions on which it had to lose, and never rescues it. For **weak** dominance, the order **does** matter. Look at this 3×2:

<table class="pm"><tr><th></th><th>B: Left</th><th>B: Right</th></tr><tr><th>A: Up</th><td><span class="p1">2</span>, <span class="p2">1</span></td><td><span class="p1">2</span>, <span class="p2">1</span></td></tr><tr><th>A: Middle</th><td><span class="p1">2</span>, <span class="p2">2</span></td><td><span class="p1">1</span>, <span class="p2">0</span></td></tr><tr><th>A: Down</th><td><span class="p1">1</span>, <span class="p2">0</span></td><td><span class="p1">2</span>, <span class="p2">2</span></td></tr></table>

For A: Up versus Middle is \(2 = 2\), \(2 > 1\), so Up weakly dominates Middle; Up versus Down is \(2 > 1\), \(2 = 2\), so Up weakly dominates Down. Both Middle and Down are weakly dominated. Three paths:

- **Delete Middle first**: Up and Down remain, and now two things are deletable: B's Left (Right versus Left: \(1 = 1\) when A plays Up, \(2 > 0\) when A plays Down, so Right weakly dominates Left) and A's Down (Up versus Down is still \(2 > 1\), \(2 = 2\)). If you **delete Left first**, only the Right column remains, Up and Down both pay 2, Down is no longer dominated and the deleting stops — survivors: \((\text{Up}, \text{Right}) = (2, 1)\) and \((\text{Down}, \text{Right}) = (2, 2)\). If you delete Left and Down **together**, only (Up, Right) survives.
- **Delete Down first**: perfectly symmetric. For B, Left versus Right: \(1 = 1\), \(2 > 0\), so Left weakly dominates Right; and A's Up still weakly dominates Middle. Deleting Right first leaves \((\text{Up}, \text{Left}) = (2, 1)\) and \((\text{Middle}, \text{Left}) = (2, 2)\); deleting both together leaves only (Up, Left).
- **Delete Middle and Down together**: only Up remains; B gets 1 either way and nothing more goes. Survivors: (Up, Left) and (Up, Right).

Three main paths, each with its own fork — at least five different answers. Worse, the original game has four pure-strategy Nash equilibria — (Up, Left), (Up, Right), (Middle, Left), (Down, Right) — and every path throws some of them away. **Weak-dominance deletion can delete Nash equilibria; strict-dominance deletion never does.** That is why the textbook tool is the strict version, and the weak version is used only with care in particular settings — for instance “bidding your true value is weakly dominant” in auctions, [[four-auctions|Stage 6.1]].

### ③ Rationalizability: the survivors are exactly the strategies with a story

Iterated elimination removes the strategies that are best responses to no belief. Turn the question around: what do the survivors have in common? In 1984 B. Douglas Bernheim and David Pearce, independently and in the same issue of Econometrica, gave the answer and named it **rationalizability**.

The intuition: a strategy is rationalizable if I can tell a **coherent story** for it — “I play it because I believe you will play \(y\); you would play \(y\) because you believe I will play \(x'\); you believe I play \(x'\) because you think I believe you play \(y'\)…” — a chain of beliefs that can go on indefinitely, each link a best response to the previous one, and no link using a deleted strategy. For two-player games Bernheim and Pearce proved that **the set of rationalizable strategies equals the set that survives iterated elimination of strictly dominated strategies (with mixed strategies allowed as dominators).** Two apparently different concepts turn out to be one.

Back to the 3×3 of part ②. A's Up is rationalizable: I play Up because I believe you play Center; you play Center because you believe I play Up — a closed loop. A's Down is not: whatever story I tell, Middle beats it. In the 4×4 remainder, T, M1, L and C1 are all rationalizable: “I play T because I believe you play L, you play L because you believe I play T,” or “I play M1 because I believe you play C1, you play C1 because you believe I play M1” — both stories are self-consistent, so both survive.

How does this relate to Nash equilibrium ([[nash-equilibrium|Stage 1.3]])? **Every Nash-equilibrium strategy is rationalizable**: in equilibrium my \(x\) is a best response to your \(y\) and your \(y\) is a best response to my \(x\), the loop closes, so it survives every round of deletion. The converse fails: a rationalizable strategy need not be an equilibrium strategy — in the 4×4 remainder, the cell (T, C1) consists of two individually rationalizable strategies that together are not an equilibrium (against C1, A prefers M1). Hence:

$$
\begin{aligned}
&\text{Nash-equilibrium strategies}\\
&\quad\subseteq \text{rationalizable strategies}\\
&\quad= \text{survivors of iterated elimination}
\end{aligned}
$$

And if iterated elimination leaves a single cell, that cell is the **unique** Nash equilibrium, mixed strategies included — a genuinely useful theorem: in a game that deletes down to one cell, you never need to look for the equilibrium separately.

Rationalizability shows that dominance reasoning is a **weaker** but more **honest** prediction than equilibrium: it only asks that each person's behavior make sense, not that everyone's expectations happen to coincide. The price is that it often fails to give a unique answer. This trade-off — weak but honest versus strong but demanding — comes back in [[does-anyone-play-nash|Stage 13.1]], when we ask whether anyone actually plays Nash.

### ④ Guess 2/3 of the average: theory says 0, people say 30

Apply iterated elimination to a real experiment. The rules: everyone in a group picks a number from 0 to 100; whoever comes closest to **two-thirds of the group's average** wins.

The reasoning: the average is at most 100, so the target is at most 66.7. Any choice above 66.7 can never be closer to the target than 66.7 itself — such choices are dominated (weakly, strictly speaking, since the payoff is win-or-not) and go. **Round 1**: the surviving interval is \([0, 66.7]\). If nobody chooses above 66.7, the average is at most 66.7 and the target at most 44.4 — anything above 44.4 goes too. **Round 2**: \([0, 44.4]\). **Round 3**: \([0, 29.6]\). **Round 4**: \([0, 19.8]\)… Each round multiplies by 2/3, and after infinitely many rounds only **0** remains. Zero is also the unique Nash equilibrium: if everyone picks 0, the average is 0, the target is 0, and nobody wants to move. (The two-player version is more extreme still: with two players the target is one-third of the sum, so **the lower number always wins** and 0 weakly dominates everything. This lesson's demo builds that version as an 11×11 table, where you can watch strict elimination delete one number per round, ten rounds down to 0.)

In 1995 Rosemarie Nagel published this experiment in the American Economic Review (she ran three multipliers: 1/2, 2/3 and 4/3). In the 2/3 treatment, first-round guesses averaged roughly 37, with visible clusters near 33 and 22 — exactly the positions “assume the others are random (average 50) and choose \(50 \times 2/3 \approx 33\)” and “assume the others choose 33 and choose 22.” In other words, most people did **one or two** rounds of elimination and stopped. When Richard Thaler ran a public version in the Financial Times in 1997 (roughly 1,500 entrants), the average was roughly 19; a version run by Germany's Spiegel magazine averaged about 22. The people who lose, interestingly, are usually not those who cannot reason but those who reason **too deeply** — people who choose 0 almost never win, because nobody else got there.

State the theory's case at its strongest. First, the theory is not wrong: it says “if rationality is common knowledge, the only rationalizable choice is 0,” and that statement is true; the experiment does not refute it, it shows that the premise fails in the room. Second, the theory identifies the right **direction**: let the same group play repeatedly and the guesses fall toward 0 round after round, and after a few rounds most players are close to it — learning supplies some of the missing layers. Third, the theory hands us a **ruler** for measuring how deeply real people reason: 33 is one layer, 22 is two, 15 is three… Without the ruler we could not even say how far off people are.

Now the experiment's case at its strongest. First, for a founder, a negotiator or an investor the goal is to **predict real behavior**, and real people visibly do 1–3 rounds; if you play 0, you lose. Second, “rationality is common knowledge” is not an approximately true assumption but one that breaks **systematically** around the third layer — that is not noise, it is structure. The level-k and cognitive-hierarchy models of [[level-k|Stage 9.3]] treat “how many layers do people reason” as a parameter to be estimated; Camerer and co-authors' estimate across many games is that the population averages about 1.5 layers. Third, the experiment reveals that the winning strategy is not “reason all the way down” but “**reason one layer deeper than the others — and only one**” — a concrete operating rule for anyone pricing, bidding or predicting a competitor.

Both sides are right, because they answer different questions: the theory answers “what would fully rational people do,” the experiment answers “what will these people do.” [[does-anyone-play-nash|Stage 13.1]] sorts out when Nash predicts well (experienced players, repeated markets, high stakes) and when it does not (novices, one-shot play, many layers of reasoning required).

### ⑤ The founder's uses: pricing menus, negotiation, hiring and second-price auctions

**Use one: the dominated plan on the pricing page.** Dan Ariely, in Predictably Irrational (2008), described The Economist's subscription page: web-only for 59 dollars, print-only for 125 dollars, print plus web for 125 dollars. The second option is **dominated** by the third — same price, one thing less. On the game-theoretic or decision-theoretic reading it should not be on the table at all, and deleting it changes nothing for any rational chooser. Yet in the classroom experiment Ariely reported, with the dominated option present about 84% chose the 125-dollar bundle; with it removed, the bundle's share dropped to about 32% and most people switched to the 59-dollar web plan. **An option no rational person would choose changed what real people chose.** That is the decoy effect, and [[behavioral-pricing|Stage 17.5]] examines its use and its ethics in subscription and freemium pricing. The division of labor between two lenses is unusually clear here: game theory tells you a dominated option is irrelevant to a rational chooser; behavioral economics tells you it works on real ones. As a designer you must know **both** — neither fantasizing that a decoy will move a sharp corporate procurement team, nor leaving that lever unused on a consumer menu.

**Use two: before a negotiation, delete the other side's impossibilities.** A negotiation ([[bargaining|Stage 2.5]]) looks like an endless space of offers, but many of the other side's options are dominated: a fund will not accept terms below its internal return hurdle; a customer will not pay more for your product than for their next best alternative; a supplier will not accept a unit price below variable cost. Cross those out first and what remains is the real **bargaining zone**. Founders waste enormous time probing offers the other side could never accept precisely because they skipped this step. And the other side is deleting your options too: if your company runs out of cash in three months, “stall and don't sign” is dominated for you — and they know it. So the first task before a negotiation is often not to craft the proposal but to **fix your own dominated option** (raise earlier, line up an alternative) so that it cannot be deleted from under you.

**Use three: make lying a dominated strategy.** In a hiring process a candidate can “report honestly” or “exaggerate,” and the firm can “hire directly” or “run a paid trial project first.” Put numbers on the candidate's payoffs: if the firm hires directly, honesty pays 3 and exaggeration pays 5 (the exaggerator gets a bigger title and salary); if the firm runs a trial, honesty pays 3 and exaggeration pays −2 (the trial exposes the truth, wasting time and burning reputation). Exaggeration is not dominated — as long as a direct hire is possible, it has upside. But if the firm **commits** to a trial for every candidate, the candidate's table has only one column left, and exaggeration becomes strictly worse than honesty: \(-2 < 3\). You did not change the candidate's character; you changed their table. That is the strongest form of **incentive compatibility** — truth-telling as a dominant strategy — and the screening of [[screening|Stage 4.3]] and the revelation principle of [[revelation-principle|Stage 5.2]] turn this idea into a general method.

**Use four: in a second-price auction, bidding your true value is a (weakly) dominant strategy.** This is Vickrey's classic 1961 result ([[four-auctions|Stage 6.1]]). The rule: sealed bids, the highest bidder wins but pays the **second-highest** bid. Suppose your value for the item is 100 and consider three bids: 80, 100 and 120. Let \(b\) be the highest of the other bids:

- \(b < 80\): all three bids win, all pay \(b\), all yield \(100 - b\). Indifferent.
- \(80 \le b < 100\): bidding 80 loses and yields 0; bidding 100 or 120 wins, pays \(b\), yields \(100 - b > 0\). **Truthful beats underbidding.**
- \(100 \le b < 120\): bidding 80 or 100 loses and yields 0; bidding 120 wins but pays \(b \ge 100\), yielding \(100 - b \le 0\). **Truthful beats overbidding.**
- \(b \ge 120\): all lose, all yield 0. Indifferent.

Bidding 100 is never worse than the other two in any case, and strictly better in some — **weak dominance**. Note that it is weak, not strict, so in principle other equilibria exist; in practice “bid your value” is the only robust advice. For a founder the principle has two uses. As a bidder, in a second-price (or English) auction, simply bid your value and stop “playing games.” As a **designer** — pricing ad slots, capacity, domain names — use a rule under which truth is dominant, and you never need to guess how each buyer will scheme. [[ad-auctions|Stage 6.5]] shows that Google's GSP ad auction does **not** have this property, and what trouble that causes.

### ⑥ Limits: what to do when nothing more can be deleted

Dominance reasoning has three sharp limits.

**Limit one: most interesting games have no dominated strategies at all.** Matching pennies ([[mixed-strategies|Stage 1.4]]), coordination games and the battle of the sexes ([[coordination-focal|Stage 2.2]]), chicken ([[chicken-commitment|Stage 2.3]]), the stag hunt ([[stag-hunt-trust|Stage 2.4]]) — every strategy of every player is a best response to some choice by the other, and not one can be deleted. On these games dominance reasoning produces **nothing**. They need a stronger tool: Nash equilibrium ([[nash-equilibrium|Stage 1.3]]), which requires expectations to be mutually consistent and thereby filters the “all coherent” strategies once more.

**Limit two: when deletion stops with several cells left, it does not say which one happens.** The 4×4 remainder of part ② is a stag hunt: (T, L) is better for both, (M1, C1) is safer. Which occurs? Dominance reasoning does not know, and Nash equilibrium only says “both are equilibria”; the answer needs focal points ([[coordination-focal|Stage 2.2]]), risk dominance ([[stag-hunt-trust|Stage 2.4]]) or actual experimental data.

**Limit three: its assumption about how deeply real people reason breaks at two or three layers.** That is not a reason to abandon it but a reason to use it **with a scale**. A practical rule: in one-shot situations against unfamiliar opponents with modest stakes, assume the other side does one or two rounds of deletion; in repeated situations against professionals with high stakes (professional bidders, pricing algorithms, AI agents), assume they go all the way. When [[ai-agents-players|Stage 19.1]] treats AI agents as players, this scale gets recalibrated — whether a large language model or a reinforcement-learning agent can push the 2/3 game all the way to 0 is an empirical question, and its answer decides which theory we should use to predict games between machines.

One sentence to close: **dominance reasoning is the first step in analyzing any table, and almost never the last.** It is cheap, reliable and light on assumptions; what it deletes you can safely stop looking at; what it leaves, you hand to the next lesson.

## @analogy
Sherlock Holmes has a famous line: eliminate the impossible, and whatever remains, however improbable, must be the truth. Dominance reasoning is the game-theoretic version of that line, with one twist: **while you are eliminating, so is the other person, and what they eliminate depends on what you have already eliminated.**

Picture two people holding the same map, each choosing a route to the same meeting point. I take a pen and cross out the road I would never take — the one that is a detour for me whichever way you go. You see my mark, rethink, and notice that one of your roads only made sense if I took that detour; since I won't, you cross it out. I see your mark and cross out another… Two pens taking turns. Sometimes the map ends with a single road left and neither of us needs to say a word about where to meet. Sometimes two or three roads remain that neither pen can touch — and then the choice among them needs a convention, an agreement, or the “equilibrium” of the next lesson.

The picture also carries the lesson's most important warning. Each stroke of the pen requires thinking “the other person has seen my previous stroke.” The first stroke needs only that I am clear-headed; the second needs me to trust that you are; the third needs me to trust that you trust that I am… Real people's pens usually stop at the second or third stroke. So in the real world, do not rush to cross the map down to a single road. Ask first how many strokes the person across from you has actually made.

## @misconceptions
- **“A dominant strategy is the one with the highest payoff.”** — No. Dominance is a **column-by-column comparison**: holding the other player's choice fixed, my \(X\) beats my \(Y\), for every choice. A strategy can contain the single largest number in the whole table and still be dominated (in the 3×3 of part ②, the Middle row holds the largest 6 yet is dominated by Up once Right is gone). Conversely, a dominant strategy need not score the top number in any cell; it only has to beat the same rival in every column.
- **“If there is no dominant strategy, this whole method is useless.”** — Most players in most games have no dominant strategy, yet they may still have *dominated* strategies to delete; once those go, the other player's table shrinks and new dominated strategies may appear — that is the point of iterating. In the 3×3 example A starts with no dominant strategy and four rounds later a single cell remains. The method truly yields nothing only when nobody has any dominated strategy at all, and then it is Nash equilibrium's turn ([[nash-equilibrium|Stage 1.3]]).
- **“Weakly dominated strategies can be deleted freely — they are never better anyway.”** — Dangerous. The outcome of deleting weakly dominated strategies **depends on the order**, and it can delete Nash equilibria: the 3×2 example in part ② gives three different answers on three different paths, each discarding some of the four equilibria. Strictly dominated strategies can always be deleted safely, in any order. When you see the word “weak,” slow down.
- **“The guess-2/3 experiment proves game theory wrong.”** — It proves that the **premise** “rationality is common knowledge” fails among strangers in a one-shot game, not that the reasoning is faulty. The theory still gives the right direction (repeated play converges toward 0) and a ruler for reasoning depth (\(33 = \text{one layer}\), \(22 = \text{two}\)). The right response is to treat the number of layers as a parameter to estimate ([[level-k|Stage 9.3]]), not to discard the theory.
- **“A dominated option on a menu is pointless — removing it changes nothing.”** — True for rational choosers, false for real ones. The Economist's “print-only, 125 dollars” was dominated by “print plus web, 125 dollars” and in theory nobody would pick it, yet its presence raised the bundle's share from about 32% to about 84%. That is the decoy effect ([[behavioral-pricing|Stage 17.5]]). Game theory says it should not change choices; behavioral economics says it does — a designer must know both, and must think about whether using it is legitimate.

## @quiz
1. In the 2×3 matrix of part ① (A: Up/Down; B: Left/Center/Right), which strategy is strictly dominated?
   - [ ] A's Up
   - [ ] A's Down
   - [x] B's Center
   - [ ] B's Left
   > Compare B's Center and Right row by row: \(2 > 1\) when A plays Up, \(6 > 4\) when A plays Down — **Right is strictly better than Center in every row**, so Center is strictly dominated. A's Up versus Down is \(4 > 2\), \(5 < 8\), \(6 > 3\), a split; B's Left versus Right is also a split.

2. In round 3 of an iterated elimination, A deletes a strategy. What is the minimum assumption behind that step?
   - [ ] A is rational, nothing more
   - [x] A knows that B knows that A is rational
   - [ ] A and B have communicated beforehand
   - [ ] A knows that B's payoffs are higher than A's
   > Round 3 builds on B's round-2 deletions, and B's round-2 deletions rest on B believing that A was rational in round 1. So A must **know that B knows that A is rational** — three layers. Round \(k\) needs \(k\) layers of knowing; going all the way needs common knowledge of rationality. Communication and the size of payoffs are irrelevant.

3. Which statement about the order of deletion is correct?
   - [ ] Both strict and weak elimination are order-independent
   - [ ] Both strict and weak elimination are order-dependent
   - [ ] Strict elimination is order-dependent; weak elimination is not
   - [x] Strict elimination is order-independent; weak elimination is order-dependent
   > A **strictly** dominated strategy stays dominated in every smaller table, so the surviving set is the same regardless of the order or the batch size. **Weak** dominance lacks this property: the 3×2 example in part ② gives three different surviving sets on three paths, each losing different Nash equilibria.

4. In the “guess 2/3 of the average” game someone picks 33. In the language of iterated elimination, roughly how many rounds of reasoning did they do?
   - [ ] Zero: they are choosing at random
   - [x] One: they assume others are random (average 50) and take 2/3 of it
   - [ ] Two: they assume others have already taken 2/3 once
   - [ ] Infinitely many: they computed the Nash equilibrium
   > \(50 \times 2/3 \approx 33\) is exactly the position “others are random, I best-respond once” — **one round**. A two-round reasoner picks 22 (\(33 \times 2/3\)); an infinite-round reasoner picks 0. Nagel's 1995 data cluster near 33 and 22, i.e., one to two rounds — the starting point of level-k thinking in [[level-k|Stage 9.3]].

5. In a second-price sealed-bid auction your value is 100 and the highest rival bid is 90. Comparing “bid 100” with “bid 80,” what happens?
   - [x] Bid 100 wins, pays 90, nets 10; bid 80 loses, nets 0 — bidding your true value is better
   - [ ] Bid 100 wins, pays 100, nets 0; bid 80 loses, nets 0 — indifferent
   - [ ] Bid 80 wins, pays 80, nets 20; bid 100 wins, pays 90, nets 10 — underbidding is better
   - [ ] Both bids lose because the rival bid 90
   > In a second-price auction the winner pays the **second-highest bid**, not their own. Bidding \(100 > 90\) wins and pays 90, netting \(100 - 90 = 10\); bidding \(80 < 90\) loses and nets 0. Underbidding can only cost you profitable wins, overbidding can only make you win at a price above your value — so bidding your true value weakly dominates every other bid (Vickrey 1961, [[four-auctions|Stage 6.1]]).

## @further
- [Stanford Encyclopedia of Philosophy: Game Theory (systematic treatment of dominance, iterated elimination and rationalizability)](https://plato.stanford.edu/entries/game-theory/)
- [Rosemarie Nagel (1995), “Unraveling in Guessing Games: An Experimental Study,” American Economic Review — the original guess-2/3 experiment](https://www.jstor.org/stable/2118424)
- [B. Douglas Bernheim (1984), “Rationalizable Strategic Behavior,” Econometrica — one of the two founding papers on rationalizability](https://www.jstor.org/stable/1911196)
- [David G. Pearce (1984), “Rationalizable Strategic Behavior and the Problem of Perfection,” Econometrica — the other founding paper](https://www.jstor.org/stable/1911197)
- [William Vickrey (1961), “Counterspeculation, Auctions, and Competitive Sealed Tenders,” Journal of Finance — the source of truthful bidding as a dominant strategy in second-price auctions](https://onlinelibrary.wiley.com/doi/10.1111/j.1540-6261.1961.tb02789.x)
