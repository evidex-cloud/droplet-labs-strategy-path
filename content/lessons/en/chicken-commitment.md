---
id: chicken-commitment
prereqs: sequential-games, coordination-focal
demo: commitment-sandbox
---

# Chicken & Commitment: Throwing the Steering Wheel Out the Window

## @hook
Two cars race toward each other. Whoever swerves first is the “chicken”; if neither swerves, both die. The game has two equilibria and each player wants the one where *they* go straight — so the real question becomes **how do you convince the other side you won't swerve?** Schelling's answer is famously backwards: rip out your steering wheel and throw it out the window where the other driver can see. **Having fewer options makes you stronger.** That is commitment. This lesson solves chicken properly (mixed strategy and crash probability included), sorts commitment devices into six types, explains why a threat that “leaves something to chance” beats a threat of certain retaliation, and applies the logic to term sheets, exploding offers, price-war announcements, smart contracts and AI agents — including the cases where commitment drives both players into the ditch.

## @intuition
In the 1950s American teenagers played a game with their lives: two cars speed toward each other on a night road, and the first driver to swerve is the “chicken” and loses face. If neither swerves, both cars crash. In 1959 Bertrand Russell used the game in *Common Sense and Nuclear Warfare* to describe the standoff between Washington and Moscow, and “chicken” became one of the most vivid names in game theory.

Start by feeling how it differs from the prisoner's dilemma of [[prisoners-dilemma|Stage 2.1]]. In the dilemma, defecting is your best move whatever the other player does; the outcome is certain and bad. Chicken is different: **if the other driver goes straight, you should swerve; if he swerves, you should go straight.** Your best choice depends entirely on what you think he will do. That produces two stable outcomes — “I go straight, you swerve” and “you go straight, I swerve” — and each of you wants the first one. The heart of the game is no longer “cooperate or not” but **“who can make the other believe he will not yield.”**

This is the most important turn in the lesson. If you were one of the drivers, how would you win for sure?

Thomas Schelling's answer in *The Strategy of Conflict* (1960) stopped everyone cold: **in full view of the other driver, unbolt your steering wheel and throw it out the window.** Now you genuinely cannot swerve. He saw it. His remaining choices are “swerve and lose face” or “go straight and die with you.” A rational opponent swerves. You won by **removing your own options**.

It feels backwards because everyday intuition says more options are always better — keep a way out, stay flexible. Schelling showed that in strategic interaction this intuition is often wrong: **your way out is the other side's leverage.** As long as you can still swerve, he will bet that you will; once you truly cannot, he has to. This is the course's second sentence at work (equilibrium is a self-confirming expectation): what you changed is not your own resolve but his expectation of you.

[[sequential-games|Stage 1.5]] already distinguished credible threats from empty ones. “Enter my market and I'll start a price war” is empty, because when the day comes a price war hurts you too. Commitment is the head-on answer: **delete the “don't fight” option in advance, and the threat no longer needs to be something you want to carry out — it carries itself out.** Reputation ([[reputation|Stage 3.3]]), sunk costs and entry deterrence ([[entry-deterrence|Stage 11.2]]), the Cuban missile crisis ([[case-cuban-missile|Stage 15.1]]) and smart contracts ([[consensus-as-game|Stage 18.1]]) all grow from this seed.

But commitment cuts both ways. If both drivers throw their wheels out the window, neither can win — they crash. How close Kennedy and Khrushchev came to that in October 1962 is the story of [[case-cuban-missile|Stage 15.1]]. So the second half of this lesson matters as much as the first: when commitment works, and when it locks you in.

**In this lesson we break it into six pieces:**

- **① The game of chicken: one table, two pure equilibria, one mixed equilibrium**
- **② Schelling's insight: tying your own hands is how you win**
- **③ Six kinds of commitment device, and what each one changes in the game tree**
- **④ Brinkmanship: the threat that leaves something to chance**
- **⑤ Founders and investors: from term sheets to smart contracts and AI agents**
- **⑥ The limits of commitment: hands you can't untie, mutual commitment and the overrated crash**

## @mechanics
### ① The game of chicken: one table, two pure equilibria, one mixed equilibrium

Write it as the payoff matrix of [[normal-form|Stage 1.1]]. Two drivers, A and B, each with two strategies: Swerve or Straight. A standard set of numbers:

<table class="pm"><tr><th></th><th>B: Swerve</th><th>B: Straight</th></tr><tr><th>A: Swerve</th><td><span class="p1">2</span>, <span class="p2">2</span></td><td class="hl"><span class="p1">1</span>, <span class="p2">3</span></td></tr><tr><th>A: Straight</th><td class="hl"><span class="p1">3</span>, <span class="p2">1</span></td><td><span class="p1">0</span>, <span class="p2">0</span></td></tr></table>

Both swerve: 2 each (nobody loses face, nobody wins). One swerves and one goes straight: 3 for the one who went straight, 1 for the one who swerved. Both go straight: crash, 0 each.

**First, best responses** (the [[nash-equilibrium|Stage 1.3]] method: fix the other player, compare your two rows). If B swerves, A gets 2 for swerving and 3 for going straight — **straight** is better. If B goes straight, A gets 1 for swerving and 0 for going straight — **swerve** is better. So A has no dominant strategy; his best response is the opposite of whatever B does. Same for B. The two pure-strategy Nash equilibria are the off-diagonal cells: **(A straight, B swerve) = (3, 1)** and **(A swerve, B straight) = (1, 3)**. Note that (Swerve, Swerve) = (2, 2), pleasant as it looks, is **not** an equilibrium: from there either player can go straight alone and jump from 2 to 3.

This is what separates chicken from the coordination games of [[coordination-focal|Stage 2.2]]. A coordination game's two equilibria lie on the diagonal — both players want the same place, and the problem is how to meet. Chicken's two equilibria lie on the anti-diagonal — **the players want different equilibria**, and the problem is who yields.

**Second, the mixed-strategy equilibrium** ([[mixed-strategies|Stage 1.4]]). Let A go straight with probability \(p\). B must be indifferent between swerving and going straight:

$$
\begin{aligned}
\text{B's expected payoff from Swerve} &= 2(1 - p) + 1 \cdot p = 2 - p\\
\text{B's expected payoff from Straight} &= 3(1 - p) + 0 \cdot p = 3 - 3p\\
\text{Set them equal: } 2 - p &= 3 - 3p \;\Longrightarrow\; p = 1/2
\end{aligned}
$$

By symmetry B also goes straight with probability 1/2. Each player's expected payoff is \(2 - 1/2 = \mathbf{1.5}\), below the 2 from both swerving; and the probability that both go straight is \(1/2 \times 1/2 = \mathbf{1/4}\) — one crash in four. That is the ugliness of the mixed equilibrium: it hands “who yields?” to a pair of dice, and sometimes the dice say “neither.”

Biologists John Maynard Smith and George Price gave the same structure a different name in 1973: the **hawk–dove game**. Two animals contest a resource worth \(V\); fighting costs \(C\). Hawk vs hawk: \((V - C)/2\) each; hawk vs dove: \(V\) and 0; dove vs dove: \(V/2\) each. Whenever \(C > V\) this is chicken, and [[evolutionary-games|Stage 3.5]] shows that its evolutionarily stable strategy is exactly the mixed equilibrium above — the share of hawks settles at \(V/C\).

Real versions are everywhere, each with the same skeleton — both want to be the one who goes straight, neither wants the crash:

- **The Cuban missile crisis (1962)**: withdraw the missiles or escalate the blockade; neither side wanted to yield or to fight a nuclear war. [[case-cuban-missile|Stage 15.1]] replays it day by day with this lesson's tools.
- **US debt-ceiling standoffs** (2011, 2013, 2023): each side demands the other give way; the “crash” is a default.
- **Strikes and lockouts**: each side bets the other breaks first.
- **Two co-founders who both want to be CEO**: if neither yields, the company dissolves before it is founded.

### ② Schelling's insight: tying your own hands is how you win

Thomas Schelling (Nobel 2005) laid down the core proposition of this lesson in *The Strategy of Conflict* (1960) and *Arms and Influence* (1966): **in chicken-type games, the power to bind yourself is the power to win.**

See how it works on the game tree. Commitment turns a **simultaneous** game into a **sequential** one: A moves first and deletes his own Swerve option; B observes this and then chooses. Solve it by the backward induction of [[sequential-games|Stage 1.5]]:

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">How commitment rewrites the tree: A throws the wheel first, then B chooses</text><line x1="74" y1="142" x2="250" y2="82" stroke="var(--orange)" stroke-width="2.5"/><line x1="74" y1="158" x2="250" y2="218" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 4"/><circle cx="60" cy="150" r="14" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="60" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="var(--orange-ink)">A</text><text x="140" y="126" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">Throw the wheel (delete Swerve)</text><text x="130" y="212" text-anchor="middle" font-size="10.5" fill="var(--muted)">Keep both options</text><circle cx="262" cy="80" r="14" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="262" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="var(--blue)">B</text><line x1="276" y1="74" x2="400" y2="50" stroke="var(--green)" stroke-width="2.5"/><line x1="276" y1="86" x2="400" y2="112" stroke="var(--line)" stroke-width="2"/><text x="335" y="52" text-anchor="middle" font-size="10.5" fill="var(--green)">Swerve</text><text x="335" y="112" text-anchor="middle" font-size="10.5" fill="var(--muted)">Straight</text><text x="410" y="54" text-anchor="start" font-size="12" font-weight="700" fill="var(--green)">(3, 1)  A wins</text><text x="410" y="116" text-anchor="start" font-size="12" font-weight="700" fill="var(--red)">(0, 0)  crash</text><text x="410" y="136" text-anchor="start" font-size="10.5" fill="var(--muted)">B reasons: 1 &gt; 0, so swerve</text><rect x="200" y="192" width="194" height="60" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="297" y="211" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Simultaneous chicken</text><text x="297" y="228" text-anchor="middle" font-size="10.5" fill="var(--muted)">Mixed: each straight w.p. 1/2</text><text x="297" y="244" text-anchor="middle" font-size="10.5" fill="var(--muted)">Expected (1.5, 1.5), crash 25%</text><rect x="446" y="170" width="188" height="96" rx="8" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="540" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">Backward induction</text><text x="540" y="208" text-anchor="middle" font-size="10.5" fill="var(--ink)">A: throw → 3, keep → 1.5</text><text x="540" y="224" text-anchor="middle" font-size="10.5" fill="var(--ink)">So A throws the wheel.</text><text x="540" y="243" text-anchor="middle" font-size="10.5" fill="var(--red)">Danger: B can throw too —</text><text x="540" y="258" text-anchor="middle" font-size="10.5" fill="var(--red)">both throw → (0, 0).</text></svg><figcaption>Commitment is an extra move bolted onto the front of the original game. A deletes his own Swerve; B is left choosing between “swerve, get 1” and “crash, get 0.” Backward induction says B swerves and A collects 3 — above the 1.5 of the mixed equilibrium A gets by keeping his options. But the same move is available to B, which is the danger parts ④ and ⑥ are about.</figcaption></figure>

Note the crucial sentence hidden in the picture: **A never has to *want* to go straight.** [[sequential-games|Stage 1.5]] said a threat is credible only if, when the moment comes, you would actually carry it out. Commitment sidesteps the requirement: carrying out the threat is no longer a choice at all. That is why Schelling defined commitment as **voluntarily and irreversibly giving up freedom of choice, and letting the other side know.** Three conditions, none optional:

1. **Irreversible**: the wheel really went out the window; it is not under the seat.
2. **Visible**: the other side must see it. What you are changing is *his expectation*, not your own resolve.
3. **Understood**: the other side must believe you are rational enough to compute that \(1 > 0\).

The second condition is the one people forget, and Stanley Kubrick turned it into black comedy in *Dr. Strangelove* (1964). The Soviets have built a “doomsday machine” that automatically destroys the world if their homeland is struck, and nobody can switch it off — a perfect commitment device. But they **haven't told the Americans**; they meant to announce it at next week's party congress. Strangelove explodes: the whole point of a doomsday machine is lost if you keep it a secret! A secret commitment is worth exactly zero. (By several accounts Schelling discussed the story with Kubrick.)

“Burning the boats” is the ancient version of the same device. Sun Tzu's *Art of War* (“The Nine Situations”) speaks of burning boats and smashing cooking pots, and of leading troops up a height and kicking away the ladder; the *Records of the Grand Historian* tells how Xiang Yu, crossing the river before the battle of Julu in 207 BC, sank his boats, broke his pots and carried three days of rations; and in 1519 Cortés scuttled his ships after landing in Mexico (much of the detail is legend, and historians say scuttled rather than burned). The logic is the same in all three: **delete “retreat” from the strategy set, and the only strategy left is to fight** — and the enemy knows it.

### ③ Six kinds of commitment device, and what each one changes in the game tree

Throwing the wheel away is only one device. The six types below are a strategy designer's toolbox. For each, we say what it changes in the tree and give a number you can check.

**(1) Irreversible sunk investment.** Avinash Dixit's classic 1980 paper ([[entry-deterrence|Stage 11.2]] in detail): the incumbent builds a factory in advance. Read “enter the market” as Straight and “stay out” as Swerve. Suppose the factory's cost is already netted into the Straight payoffs, but if A ends up swerving the factory is wasted — A's Swerve payoffs fall by the sunk cost \(c\). Take \(c = 1.5\): A's Swerve row goes from \((2, 1)\) to \((0.5, -0.5)\) while the Straight row stays \((3, 0)\). Now Straight is A's strictly dominant strategy (\(3 > 0.5\) and \(0 > -0.5\)). B sees the factory and swerves. **What changed: the payoffs on A's Swerve branch.** The smallest effective sunk cost? The worst case for Straight is the column where B goes straight: \(1 - 0 = 1\). So **\(c > 1\)** suffices — every dollar beyond that is waste, and finding that number by hand is what the demo asks of you. (This is not the sunk-cost fallacy: the fallacy is being swayed by sunk costs *after the fact*; commitment is *deliberately creating* them in advance to change the other side's expectations.)

**(2) Contracts and penalties.** A signs a contract with a third party: “If A does not enter the market this quarter, A pays 2.” B can see the contract; a court will enforce it. It does exactly what the sunk cost did — Swerve payoffs minus 2 — except that the enforcer changes from “physically impossible” to “legally expensive.” **What changed: again, the payoffs on the Swerve branch.** Note that the contract must be with *someone else*: a pledge you write to yourself, you can tear up.

**(3) Delegation to an agent with different preferences.** Hand the negotiation to an agent who is penalized for conceding. Kenneth Rogoff's 1985 independent central bank is the textbook case: entrust monetary policy to a governor who dislikes inflation more than society does, and society gets *lower* inflation, because unions and firms no longer expect the bank to accommodate them. Back to chicken: A hires an agent whose payoffs are A's plus “\(+d\) for going straight.” Take \(d = 1.5\): the agent's Straight row becomes \((4.5, 1.5)\) while Swerve stays \((2, 1)\), so Straight is the agent's dominant strategy. B faces the agent, not A, and has to swerve. **What changed: who sits at the decision node, and that person's payoffs.** A's own true payoffs did not change — which is exactly the danger: if B also hires such an agent, the two agents crash by the book, and neither principal can stop them.

**(4) Reputation.** [[reputation|Stage 3.3]] covers the chain-store paradox: the incumbent fights a price war in the first town so that entrants in the next nine believe it will fight. If A will play chicken ten more times, swerving today teaches every future opponent to expect it, costing \(10 \times (3 - 1) = 20\) — far more than today's crash. **What changed: the payoffs in every future subgame after the Swerve branch.** Reputation is the most common commitment device and the most fragile: it needs an audience, and one exception can destroy it.

**(5) Public announcements and audience costs.** James Fearon's 1994 theory of audience costs: a leader publicly declares “we will not back down”; if she later does, domestic audiences punish her — approval ratings, elections, standing in the party. With an audience cost of \(a = 1.5\), A's Swerve payoffs again become 0.5 and \(-0.5\), and Straight dominates. **What changed: the Swerve-branch payoffs — but the enforcer is a third-party audience, and the announcement must be public.** That is why tough talk in private is worthless and tough talk on television is not. The side effect: audience costs make it hard to turn around even after discovering you were wrong.

**(6) Cutting off communication.** If the other driver cannot send you any message, you cannot be *talked into* swerving, so he must swerve himself. A union negotiator tells management, “the membership already voted; I have no authority to accept less than X, and they cannot reconvene for two weeks” — the decision is pushed to a body that cannot be reached. Schelling called it **the last clear chance**: whoever can prove they no longer have a last chance to change course has handed that chance to the other side. **What changed: who occupies the last node of the tree.**

The six types share one feature: **none of them works by changing your own resolve.** They change the Swerve-branch payoffs, the decision-maker, the payoffs in future subgames, or the order of the nodes — they change **the tree the other player sees**. This is the first appearance of the course's third sentence (rules can be designed in reverse): commitment is mechanism design applied to your own game tree.

### ④ Brinkmanship: the threat that leaves something to chance

Now raise the stakes. Suppose the crash is no longer 0 but nuclear war: \(-100\) for both. A threatens B: “Withdraw, or I go to war.” Credible? By the backward induction of [[sequential-games|Stage 1.5]], when the moment comes A faces “war, \(-100\)” against “back down, \(-15\)” — and A backs down. B knows this and does not believe the threat. **The bigger the catastrophe, the less credible the promise to trigger it for certain.**

Schelling proposed an elegant substitute in 1960: **the threat that leaves something to chance.** A does not say “I will certainly start a war.” Instead A does something that makes war happen *automatically* with probability \(r = 10\%\) — a naval blockade where front-line commanders may fire and events can slip out of anyone's control. The arithmetic:

- **For B**: the expected loss from holding firm is \(10\% \times (-100) = \mathbf{-10}\); the loss from backing down is \(\mathbf{-5}\) (a bit of face). \(-10 < -5\), so B backs down.
- **For A**: the expected cost of creating the risk is also \(10\% \times (-100) = \mathbf{-10}\); but backing down outright would cost A \(\mathbf{-15}\). \(-10 > -15\), so A is *willing* to create the risk.

A threat of certain war is not credible (\(-100 < -15\)); a threat of a 10% chance of war is credible (\(-10 > -15\)) *and* effective (\(-10 < -5\)). That is **brinkmanship**: **not a threat to push the other side off the cliff, but a walk with him to the edge, where the loose gravel underfoot decides who falls** — while making sure he knows you can bear the risk better than he can. It works through an *asymmetry*: the risk hurts B more than B's concession would, but hurts A less than A's concession would. The 1962 blockade, the debt-ceiling deadlines since 2011 and the “final offer by midnight” of strike negotiations all have this structure ([[case-cuban-missile|Stage 15.1]] estimates the \(r\) of each day of the Cuban crisis).

Brinkmanship also answers a question left hanging in part ③: why are real commitments so rarely “100% irreversible”? Because **a partial, probabilistic commitment is already enough**, and it keeps room to turn around if you miscalculated. The demo's slider \(r\) is this idea: find the smallest risk \(r^{*}\) that makes the other side yield, then ask whether you could stomach it yourself.

Here, though, lies the most dangerous step in the lesson. If A can throw the wheel, so can B; if A can create a 10% risk, B can add another 10%. When both compete over who fears death less, the risk they jointly carry climbs — a **commitment race**. Back in the original matrix, if both throw their wheels the result is (0, 0), worse than either pure equilibrium and worse even than the 1.5 of the mixed one. **The value of commitment depends entirely on being the only one who can commit, or the first to do so.** The latter connects to the focal points of [[coordination-focal|Stage 2.2]]: who moves first, whose declaration is seen first, often turns on incidental details — time zones, which newspaper prints first, who speaks first in the room.

### ⑤ Founders and investors: from term sheets to smart contracts and AI agents

Startups contain more games of chicken than you'd think. The examples below describe frameworks and historical patterns; they are not investment or legal advice.

**The “take it or leave it” term sheet.** An investor sends a term sheet with a 72-hour deadline. Commitment device or cheap talk? It depends on whether **the deadline has a real mechanism behind it**: the investment committee really meets only on Thursdays, the partner really flies out on Friday, another company really is competing for the allocation — sunk structures that let “expires” execute itself. If none exists and the founder replies on day four, the investor will usually still talk — the deadline was the cheap talk of [[cheap-talk|Stage 4.4]]. Founders have devices too: “we've signed an exclusivity period with another fund” is a type-2 contractual commitment that genuinely deletes the option “negotiate with you at the same time.”

**Exploding offers.** “Accept within 48 hours or the offer is withdrawn” is brinkmanship in hiring, and it works only if credible — the company really has a backup candidate and really will withdraw. Some markets have **collectively banned** it (many law schools regulate how firms recruit their students), for a reason part ⑥ explains: when every employer uses exploding offers, candidates decide with the least information and matching quality across the market falls — the *unraveling* of [[market-design-principles|Stage 7.4]].

**Pre-announcing a price war.** A new entrant announces “we will match any competitor's price.” It sounds like a declaration of war. But industrial organization ([[oligopoly-models|Stage 11.1]]) reached the opposite conclusion long ago by following the credible-threat logic of [[sequential-games|Stage 1.5]] to its end: a price-matching clause **deletes the rival's gain from cutting** — he cuts by 1, you automatically follow, he gains no share — so the rival does not cut, and the market becomes *softer*, with higher prices. The same device can be the steering wheel of chicken or the enforcement mechanism of the cartels in [[collusion-cartels|Stage 3.4]]; what matters is *whose* option it deletes.

**Tranched investment.** The investor releases money against milestones instead of all at once. This is the investor's commitment to *himself*: it deletes the option “soften and top up when the company drifts off plan” and makes “miss the milestone and funding stops” execute automatically. It is also a credible threat toward the founder — the investor does not have to *want* to stop; the contract stops.

**Anti-dilution provisions.** An investor's anti-dilution right is a commitment written into the charter: if the next round prices lower, the investor automatically receives more shares. It rewrites the founder's tree for the next negotiation — the “raise at a low price” branch becomes more expensive, so the founder yields less easily. [[startup-equity|Stage 10.5]] prices this out.

**Open source as a commitment not to hold anyone up.** An infrastructure-software company that open-sources its core has publicly and irreversibly deleted the option “raise prices sharply once customers are locked in,” so customers dare to adopt. This is commitment used benignly: **delete your own option to behave badly, in exchange for the other side's entry** — the mirror image of the hold-up problem in [[incomplete-contracts|Stage 10.3]].

**The AI era: can an AI agent commit?** [[ai-agents-players|Stage 19.1]] answers this head-on; here is the skeleton. When two AI agents negotiate (or set prices) for two firms, their “steering wheel” is code. If an agent's policy is **public and unmodifiable** — deployed, weights frozen, logs auditable — it is a *public* doomsday machine: visible and irreversible, the perfect commitment. If its owner can re-prompt, retrain or switch it off at any time, it is a wheel under the seat, and the other side will not take it seriously. AI makes commitment **cheaper and more dangerous** at once: cheaper because code is easier to make irreversible than contracts, more dangerous because when two self-executing policies collide there is nobody behind either wheel. Smart contracts on a blockchain ([[consensus-as-game|Stage 18.1]]) are the end of this road: once deployed, not even the author can change them — the purest commitment device humans have built. And precisely because of that, after “The DAO” was exploited in 2016 the Ethereum community used a hard fork to undo an “irrevocable” commitment — a textbook case for part ⑥.

### ⑥ The limits of commitment: hands you can't untie, mutual commitment and the overrated crash

Commitment draws its power from irreversibility, and its danger from the same place. Three boundaries.

**First, the world changes; the commitment doesn't.** You threw the wheel away because you calculated that the other driver would swerve. If a third car appears, if the other car is self-driving with a broken sensor, if you misjudged his payoffs — there is no way back. The European mobilization timetables of 1914 are often cited as a “war by railway schedule” (historians dispute the interpretation, but as a metaphor for a commitment device running out of control it is powerful enough): once mobilization began, there was no pause button. The startup versions are the announced launch date, the promised price, the exclusivity clause — each becomes a shackle the moment you learn something new. **Before committing, ask: what am I most likely to have got wrong, and if I'm wrong, can this device be partly unwound?** That is a second reason why part ④'s probabilistic commitment beats a 100% commitment.

**Second, mutual commitment has no winner.** Commitment is a relative advantage, and relative advantages are zero-sum: if everyone can use the technology of commitment (every state has audience costs, every firm can sign contracts, every agent can freeze its code), it stops giving anyone an edge and only raises the probability of a crash. After 1962 the United States and the Soviet Union installed a hotline precisely to leave an exit — **deliberately keeping a channel open is deliberately keeping an option to swerve.** That is not a contradiction of part ③'s “cut off communication”: cutting communication is a weapon of *one-sided* commitment; keeping it is insurance against *two-sided* commitment. A strategy designer holds both tools.

**Third, and most important: the chicken model over-predicts the crash.** State the critique in its strongest form first. The great majority of historical “standoffs” did not end in a collision: every debt-ceiling standoff so far has ended in a last-minute deal, most strikes end in compromise, most co-founder disputes end with one CEO and one chairman or with equity split by contribution. The critics say this is because real situations are almost never binary swerve-or-straight games: there are countless “yield a little” options in between, there are side payments, there is a pie that can be divided. Once the pie is divisible, the game stops being chicken and becomes the **bargaining** of [[bargaining|Stage 2.5]] — and Nash's 1950 bargaining solution and Rubinstein's 1982 alternating-offers model both predict a *split*, not a crash. Commitment then becomes a lever on the *ratio* of the split (who can wait longer, whose outside option is better) rather than a switch between life and death. This critique is largely right, and it yields the most practical advice in the lesson: **when you find yourself in a game of chicken, your first move should not be to look for the steering wheel but to ask whether the pie can be cut.**

But the critique does not overturn the model; it draws its boundary. In three situations the pie genuinely cannot be cut: **an indivisible title or sovereignty** (one CEO chair; a territory belongs to one side), **time pressure with no room to bargain** (the 48 hours of an exploding offer), and **communication that is cut off or not trusted** (the cheap-talk problem of [[cheap-talk|Stage 4.4]]). There, chicken and commitment remain the sharpest lens. And even when “it always gets settled in the end,” **the ratio of the settlement is itself set by commitment** — which is why you learn this lesson before [[bargaining|Stage 2.5]].

## @analogy
Picture a country bridge wide enough for one vehicle. Two trucks arrive at opposite ends at the same moment, and neither driver wants to reverse three kilometers to the last turnout. They stare at each other. Then the first driver climbs down, walks to the middle of the bridge and — in full view of the other — tosses his keys into the river. He walks back to his cab and lights a cigarette. The second driver swears, and reverses.

That is the whole lesson: **the first driver wins not because he is braver but because he has made himself unable to yield.** Throwing the keys is a commitment device — irreversible, visible, and easy for the other side to compute: reversing three kilometers beats sitting on a bridge all day.

Now rewind the scene by one minute. If the second driver had thrown his keys first, the first driver would be the one reversing. If both had thrown their keys at almost the same moment, the two trucks would sit on the bridge until dark — the crash of mutual commitment. And if neither dares throw the keys, but each rests a hand on them and pretends he is about to, that is brinkmanship: a contest over who can better tolerate the risk that a hand slips.

Rewind one more minute. If there is a turnout at the bridgehead, one truck could cross first and the other wait five minutes — then this was never chicken, just an easy bargain. **When you see a standoff, look first for the turnout. If there is none, look for the keys. Before you throw them, look at where the other driver's hand is.**

## @misconceptions
- **“Commitment means keeping your word and having strong willpower.”** — The opposite. Commitment does not rely on willpower; it relies on **deleting options**: once the wheel is gone you cannot swerve even if you want to. A willpower “commitment” keeps the option alive, and the opponent will bet that you waver — at that point it is just the cheap talk of [[cheap-talk|Stage 4.4]]. To judge whether a commitment is real, ask whether it changed the game tree, not how determined the speaker sounds.
- **“The bigger the threat, the scarier and more effective it is.”** — The bigger the threat, the less credible. “Withdraw or I launch a nuclear war” costs you too much to carry out, and the other side knows you won't. Schelling's brinkmanship goes the other way: a 10% chance of catastrophe that fires *automatically* costs you \(-10\) in expectation, less than the \(-15\) of backing down, so you are willing to create it — and it costs the opponent more than his concession, so it works. **A credible small threat beats an incredible large one.**
- **“Throwing away the steering wheel always wins.”** — Only under three conditions: you threw first, the other side saw it, and the other side still has a wheel. If the other driver also throws (or already threw), the result is (0, 0) — worse than the 1.5 of the mixed equilibrium. Commitment is a relative advantage; when everyone can use it, it only raises the probability of a crash. The US–Soviet hotline after 1962 was a back door built for exactly that case.
- **“(Swerve, Swerve) = (2, 2) is good for both, so it's an equilibrium of chicken.”** — It is not. From (Swerve, Swerve), either player can switch to Straight alone and jump from 2 to 3. The two pure equilibria are the off-diagonal cells (3, 1) and (1, 3), plus a mixed equilibrium where each goes straight with probability 1/2 and expects only 1.5. “Good for everyone” has never been the definition of an equilibrium — [[prisoners-dilemma|Stage 2.1]] made the same point.
- **“Announcing ‘we'll match any competitor's price’ is a declaration of war.”** — It is closer to a peace offer. A price-matching clause deletes **the rival's gain from cutting**: he cuts by 1, you automatically follow by 1, he wins no share, so he doesn't cut. Industrial organization ([[oligopoly-models|Stage 11.1]]) treats such clauses as devices that soften competition and sustain high prices. The same commitment is a weapon or a treaty depending on whose option it deletes.

## @quiz
1. Change the crash payoff in chicken from 0 to \(-2\) (everything else unchanged: Swerve/Swerve 2,2; Swerve/Straight 1,3; Straight/Swerve 3,1). In the mixed-strategy equilibrium, with what probability does each player go straight?
   - [ ] 1/2
   - [x] 1/4
   - [ ] 1/3
   - [ ] 3/4
   > Let A go straight with probability \(p\). B's expected payoff from Swerve \(= 2(1 - p) + p = 2 - p\); from Straight \(= 3(1 - p) - 2p = 3 - 5p\). Setting them equal: \(2 - p = 3 - 5p \Longrightarrow 4p = 1 \Longrightarrow\) **\(p = 1/4\)**. The worse the crash, the less anyone dares to go straight — the crash probability falls from 1/4 to 1/16.

2. In Dr. Strangelove, the Soviet doomsday machine is a perfect commitment device and yet completely useless. Why?
   - [x] It was never disclosed — commitment works by changing the other side's expectations, and an unseen commitment changes nothing
   - [ ] It was not irreversible enough — someone could always switch it off
   - [ ] Its punishment was too mild to deter
   - [ ] It was automatic and lacked human judgment
   > The three conditions are irreversible, **visible**, and understood. The doomsday machine satisfies the first and third but, being secret, fails the second. What does the work in a game is never your own resolve but **the other side's expectation of you** — an invisible commitment does not move expectations, so it is worth zero.

3. With the default matrix (Swerve/Swerve 2,2; Swerve/Straight 1,3; Straight/Swerve 3,1; Straight/Straight 0,0), A makes a sunk investment in advance that is wasted if A ends up swerving (Swerve payoffs fall by \(c\)). What is the smallest \(c\) that makes Straight A's strictly dominant strategy?
   - [ ] \(c > 0.5\)
   - [ ] \(c > 3\)
   - [x] \(c > 1\)
   - [ ] \(c > 2\)
   > Look at the worst case for Straight: when B goes straight, A gets 1 from swerving and 0 from going straight, a gap of 1; when B swerves, A already prefers Straight (\(3 > 2\)). So as long as **\(c > 1\)**, Swerve is strictly worse than Straight in every column, Straight dominates, and B swerves once he sees it. Any investment beyond that is pure waste — the number the demo asks you to find by hand.

4. Brinkmanship: disaster costs both sides \(-100\). B's concession costs B \(-5\); if B holds firm and no disaster occurs, B gets 0. A creates an automatic disaster risk of probability \(r\). Roughly what is the smallest \(r\) that makes B concede?
   - [x] About 5%
   - [ ] About 50%
   - [ ] About 95%
   - [ ] It must be 100%
   > B's expected payoff from holding firm \(= r \times (-100) + (1 - r) \times 0 = -100r\); from conceding, \(-5\). B concedes iff \(-100r < -5\), i.e. **\(r > 5\%\)**. The larger the disaster, the smaller the risk required — exactly why a threat that leaves something to chance is both more credible and cheaper than a promise of certain retaliation.

5. Two co-founders both want to be CEO. Which of the following is closest to a genuine commitment device rather than cheap talk?
   - [ ] A solemnly tells B over dinner, “being CEO is all I've ever wanted”
   - [ ] A sends B a long email arguing that A is the better fit
   - [ ] A announces on social media that A will be CEO
   - [x] A agrees with the lead investor that the term sheet closes only on the condition that A is CEO — otherwise the investor walks
   > The fourth option hands the decision to a third-party contract (types 2 and 3 combined): if A yields, the deal itself collapses — the Swerve branch's payoff is genuinely cut, and B can see it. The first two do not change the game tree; they are the cheap talk of [[cheap-talk|Stage 4.4]]. The third carries a small audience cost, but social-media “audiences” can impose only a weak penalty. Note the danger, too: if B does the same thing, the two of them crash the company together — check first whether the pie can be cut.

## @further
- [Thomas C. Schelling, The Strategy of Conflict (1960) — the original source on commitment, credible threats and “leaving something to chance”](https://www.hup.harvard.edu/books/9780674840317)
- [Thomas C. Schelling, Arms and Influence (1966) — the systematic treatment of brinkmanship and the diplomacy of violence](https://yalebooks.yale.edu/book/9780300143379/arms-and-influence/)
- [Nobel Prize in Economic Sciences 2005: Thomas Schelling — prize motivation and biography](https://www.nobelprize.org/prizes/economic-sciences/2005/schelling/facts/)
- [James D. Fearon (1994), “Domestic Political Audiences and the Escalation of International Disputes”, APSR — the audience-costs paper](https://www.jstor.org/stable/2944796)
- [Stanford Encyclopedia of Philosophy: Game Theory (covers chicken, mixed strategies and commitment)](https://plato.stanford.edu/entries/game-theory/)
