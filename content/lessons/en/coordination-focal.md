---
id: coordination-focal
prereqs: nash-equilibrium
demo: focal-point-lab
---

# Coordination Games & Schelling's Focal Points: Where Tacit Agreement Comes From

## @hook
Two people have to meet in a big city with no agreed place, no agreed time and no way to contact each other — and most of them manage it anyway. Which side of the road to drive on, how to split 100 dollars, which connector standard two firms should adopt: in all of these **everyone wants to make the same choice as everyone else**. There is no conflict of interest, only a conflict of expectations. Several equilibria exist, theory cannot say which one to pick, and yet people converge on the same one through salience, precedent and habit. Schelling called it a **focal point** in 1960. Understand it and you understand how standards are born, how conventions flip, why launching a platform is manufacturing a focal point — and why one sentence is enough here when no promise was worth anything in the prisoner's dilemma.

## @intuition
Around 1960 Thomas Schelling ran a small experiment on his students. “You have to meet someone in New York City tomorrow. You have not agreed on a place or a time, and you cannot communicate. Where do you go, and when?” A majority wrote down the same answer: **Grand Central Terminal, at noon.** Nobody had talked to anyone, and they would have found each other.

An even simpler one: write “heads” or “tails” — not to predict a coin, but to match what the other person writes. If you both write the same word, you both win. Roughly 86% wrote “heads.”

These situations are the mirror image of the prisoner's dilemma in [[prisoners-dilemma|Stage 2.1]]. There, interests **collide**: the gain I get from defecting is exactly the loss you suffer. In “meet me in New York,” interests are **perfectly aligned**: if we meet we are both happy, if we miss we have both wasted an afternoon. The only difficulty is this — **there are several perfectly good ways to meet, so how do we make sure we pick the same one?** Game theory calls this a coordination game.

Run the definition from [[nash-equilibrium|Stage 1.3]] and you get an awkward result: New York has a thousand places, so there are a thousand Nash equilibria — any place both of us pick is one, since neither wants to switch alone. That is where the theory stops. It can tell you “meeting is an equilibrium.” It cannot tell you *where*. To the mathematics, the thousand equilibria look identical.

People are not the mathematics. People think: “Where would he expect me to go? Where would he expect me to expect him to go?” And some place jumps out — because it is **salient enough, has enough precedent, looks enough like the default answer**. Schelling called it a **focal point** (today also “Schelling point”). It is not computed from the payoff matrix; it grows out of shared culture, habit and imagination.

This matters far beyond meeting someone. Left or right on the road, which keyboard layout, which charging port, what time a company holds its stand-up, how two people split 100 dollars — each is a coordination game, and each answer is a focal point. **Most of what we call the tacit “common sense” of a society is a set of selected equilibria.**

For a founder this lesson has two direct uses. First, **wars over platforms, standards and protocols are wars over who becomes the focal point** — not who has the better technology, but who makes everyone believe that everyone else is coming. The cold-start problem of [[platforms-as-designers|Stage 7.5]] is precisely the problem of a focal point that has not formed yet. Second, in these games **talking works**: one public announcement can collapse a thousand equilibria into one. That is the opposite of the prisoner's dilemma, where oaths were cheap talk because interests were opposed; here interests are aligned, so a sentence suffices ([[cheap-talk|Stage 4.4]] draws that line formally).

Focal points also cast shadows: the selected equilibrium need not be the best one (the QWERTY debate), what is “obvious” differs across cultures, and two equally salient candidates make the focal point fail. The last part of this lesson writes those limits out.

**In this lesson we break it into six pieces:**

- **① Pure coordination: no conflict of interest, only a conflict of expectations**
- **② Schelling's focal points: theory cannot choose, people can**
- **③ Coordination with conflict: the battle of the sexes and a good-versus-bad pair of equilibria**
- **④ Conventions and standards: QWERTY, path dependence and how a standard flips**
- **⑤ The founder's toolkit: manufacturing focal points, using defaults, making words count**
- **⑥ Limits: several candidates, focal is not efficient, and culture**

## @mechanics
### ① Pure coordination: no conflict of interest, only a conflict of expectations

Start by writing “which side of the road” as a payoff matrix, the way [[normal-form|Stage 1.1]] taught. Two cars approach each other; each picks left or right; if they pass cleanly each gets 1, if they collide each gets 0:

<table class="pm"><tr><th></th><th>B: Left</th><th>B: Right</th></tr><tr><th>A: Left</th><td class="hl"><span class="p1">1</span>, <span class="p2">1</span></td><td><span class="p1">0</span>, <span class="p2">0</span></td></tr><tr><th>A: Right</th><td><span class="p1">0</span>, <span class="p2">0</span></td><td class="hl"><span class="p1">1</span>, <span class="p2">1</span></td></tr></table>

Find the equilibria with the method of [[nash-equilibrium|Stage 1.3]]. Fix B on Left: A gets 1 for Left and 0 for Right, so A's best response is Left. Fix B on Right: A's best response is Right. B reasons the same way. So **both diagonal cells are Nash equilibria** — (Left, Left) and (Right, Right). There is no dominant strategy; the tool from [[dominance|Stage 1.2]] does not apply, because whether Left is good depends entirely on the other driver.

Set this table beside the prisoner's dilemma and the contrast is stark:

- Prisoner's dilemma: one equilibrium, and it is bad. The problem is a **conflict of interest** — everyone is tempted to defect.
- Pure coordination: several equilibria, and every one is good. The problem is a **conflict of expectations** — I don't know which one you will pick, and you don't know which one I will.

The second problem looks easier and is in fact more common. [[mixed-strategies|Stage 1.4]] taught that this table has a third equilibrium: a mixed strategy. If each driver goes left with probability 50%, that too is a Nash equilibrium (when you randomize, I am indifferent). But it performs terribly: the chance of passing cleanly is \(0.5 \times 0.5 + 0.5 \times 0.5 = 50\%\), and the expected payoff is 0.5 — half of what either pure equilibrium delivers. **The mixed equilibrium is the mathematical portrait of coordination failure.** No road runs on “everybody flips a coin.” Roads run on convention.

Now write out New York. Suppose the city has 5 plausible meeting places; each person picks one; matching pays 1, missing pays 0. That is a \(5 \times 5\) matrix with 5 equilibria down the diagonal. If both people pick uniformly at random, they meet with probability \(1/5 = 20\%\). If both pick according to some shared tendency — say 60% of people think of Grand Central and the other four places get 10% each — then two strangers meet with probability \(0.6^{2} + 4 \times 0.1^{2} = 0.36 + 0.04 = \mathbf{40\%}\), double the random rate. And if you *know* this distribution and simply go to Grand Central, your chance of meeting a random stranger is **60%**. Those three numbers — 20%, 40%, 60% — are what the first part of this lesson's demo lets you produce by hand, and they show that **the probability of coordinating comes from a shared tendency, not from the payoff matrix** — the matrix is identical in all three cases.

### ② Schelling's focal points: theory cannot choose, people can

In The Strategy of Conflict (1960) Schelling pointed out something embarrassing for theorists. In a pure coordination game the equilibria are mathematically **symmetric**: swap the labels “Left” and “Right” and the game is unchanged. If theory cannot see any difference between left and right, it cannot derive “choose left.” Whatever picks one equilibrium must come from **outside** the game: the meaning of the labels, history, culture, what stands out.

Schelling backed this with a string of informal questionnaires (he was candid that they were classroom surveys, not controlled experiments):

- Write heads or tails: about 86% wrote “heads” — it is the one named first, the “main” one.
- Split 100 dollars: each side writes a claim, and you are paid only if the claims sum to no more than 100. The overwhelming majority wrote **50**.
- Meet in New York: Grand Central, noon.
- Two people each mark a point on a map showing a river, one bridge and a few houses: most chose **the bridge** — the only one on the map.

In 1994 Judith Mehta, Chris Starmer and Robert Sugden published the first rigorous experiments in the American Economic Review. The design was elegant: ask the same question to two groups. A “picking” group writes any answer. A “coordinating” group writes the answer they think a randomly paired stranger will write, and is paid only for a match. If focal points did not exist, the two distributions should look alike. They did not. Asked to “write any positive number,” only a minority of pickers wrote 1, but roughly four in ten coordinators wrote **1**. Asked for a year, coordinators piled onto the current one; asked for a flower, nearly all wrote “rose.” When people need to coordinate they **actively hunt for the most salient answer**, not their favorite one.

So where does salience come from? Pulling together Schelling and the literature after him, focal points have roughly four sources:

- **Prominence**: the only bridge, the smallest positive integer, the center of the map. Being different is itself a signal.
- **Precedent**: we met here last time, so we meet here again. A convention is a frozen precedent.
- **Culture and common knowledge**: Grand Central is salient to New Yorkers and invisible to someone who has never been there. A focal point must be something **everyone knows that everyone knows** ([[bayesian-games|Stage 4.1]] defines common knowledge).
- **Round numbers and symmetry**: 50/50, 100 dollars, on the hour. A symmetric proposal needs no explanation of “why you get more than me.”

The last source is the star of [[bargaining|Stage 2.5]] on bargaining. Nash's demand game — each side claims a number, and the deal goes through only if the claims sum to at most 100 — has infinitely many equilibria: (1, 99), (37, 63), (50, 50)… In each, nobody wants to change their claim alone. Theory cannot rank them, but real people land on **50/50** almost every time — not because it is more “rational,” but because it is the one split that needs no reason. “Let's just go halves” is an **appeal to a focal point**.

### ③ Coordination with conflict: the battle of the sexes and a good-versus-bad pair of equilibria

In pure coordination nobody cares which equilibrium wins. Far more often, **everyone wants to coordinate but each prefers a different equilibrium.** The classic example is the battle of the sexes: a couple, one wanting the match and the other the play — but both caring more about being together.

<table class="pm"><tr><th></th><th>B: Match</th><th>B: Play</th></tr><tr><th>A: Match</th><td class="hl"><span class="p1">2</span>, <span class="p2">1</span></td><td><span class="p1">0</span>, <span class="p2">0</span></td></tr><tr><th>A: Play</th><td><span class="p1">0</span>, <span class="p2">0</span></td><td class="hl"><span class="p1">1</span>, <span class="p2">2</span></td></tr></table>

Two pure equilibria: (Match, Match) pays A 2 and B 1; (Play, Play) pays A 1 and B 2. Coordinating is still good for both, but **they disagree about which equilibrium**. The mixed equilibrium is worth computing because it prices the disagreement. A goes to the match with probability 2/3 and B with probability 1/3 (each makes the other indifferent, by the method of [[mixed-strategies|Stage 1.4]]). Now they end up together with probability \(2/3 \times 1/3 + 1/3 \times 2/3 = 4/9 \approx 44\%\), and each has an expected payoff of only **2/3** — worse than the yielding partner (who gets 1) in either pure equilibrium. **Dig in over who gives way, and both of you usually get nothing.** Whoever moves or commits first (“I've already bought the tickets”) pushes the game to their preferred equilibrium — the subject of [[chicken-commitment|Stage 2.3]] on chicken and commitment. Standards wars between firms and co-founders arguing over a tech stack are both battles of the sexes.

A subtler conflict: the two equilibria are **ranked**, everyone agrees which is better — and the group can still land on the worse one. This is a preview of the stag hunt in [[stag-hunt-trust|Stage 2.4]]:

<table class="pm"><tr><th></th><th>B: Stag</th><th>B: Hare</th></tr><tr><th>A: Stag</th><td class="hl"><span class="p1">4</span>, <span class="p2">4</span></td><td><span class="p1">0</span>, <span class="p2">3</span></td></tr><tr><th>A: Hare</th><td><span class="p1">3</span>, <span class="p2">0</span></td><td class="hl"><span class="p1">3</span>, <span class="p2">3</span></td></tr></table>

(Stag, Stag) pays 4, (Hare, Hare) pays 3, and both players know it. But hunting stag is risky: if the other hunter goes for hare at the last minute I am left with 0, whereas hare pays a safe 3 no matter what. Let \(p\) be my belief that the other hunts stag. Stag pays \(4p\) in expectation; hare pays 3. Stag is worth it only when \(p > 3/4\). In words: **I need to be at least 75% sure of you** before I dare pick the better equilibrium. Harsanyi and Selten (1988) named the two criteria: **payoff dominance** (the equilibrium better for everyone — stag) and **risk dominance** (the one safer when you are unsure of the other — hare), and showed they often point at different equilibria. In the “minimum-effort” experiments of Van Huyck, Battalio and Beil (1990), the more players, the more reliably groups slid to the risk-dominant bad equilibrium. This is the most important empirical lesson about coordination: **“everyone knows which outcome is better” is not enough to get there; you also need confidence in each other — and confidence can be designed.**

### ④ Conventions and standards: QWERTY, path dependence and how a standard flips

Play a coordination game over and over among thousands of people and the selected equilibrium hardens into a **convention**. The philosopher David Lewis (1969) defined a convention as exactly that: an equilibrium of a coordination problem which everyone follows and everyone expects everyone to follow. Driving on the right, shaking hands, metric units, the working week — none was computed, but each, once in place, maintains itself: breaking it hurts only you. [[institutions-equilibria|Stage 12.5]] pushes the idea to its limit: institutions themselves are equilibria.

Technical standards are the modern form of convention, with one new feature: **the more people use one, the more it is worth to each user** ([[platform-competition|Stage 11.4]] treats network effects formally). That gives “which one?” a time dimension, where an early lead snowballs. Paul David told the story with the QWERTY keyboard in 1985: the layout was designed around the mechanics of early typewriters; a faster layout (Dvorak) came later, but typists had learned QWERTY and firms had bought QWERTY machines, so nobody would switch alone — the market was **locked in** to an inferior equilibrium. Brian Arthur (1989) gave the formal model: under increasing returns, small early accidents can decide which technology wins, and the winner need not be the best. This is **path dependence**: history is not just background; history selects the equilibrium.

That conclusion has a strong opposing case, and it must be stated fairly. In “The Fable of the Keys” (1990), Stan Liebowitz and Stephen Margolis argued that the evidence for Dvorak's clear superiority came mainly from a 1940s Navy study in which Dvorak himself was involved, and that later, more neutral tests found the advantage small or nonexistent. More generally, if a genuinely superior standard existed, firms would have a strong incentive to bear the switching costs (retraining staff, say) to capture the market. Their broader claim: **textbook cases of “lock-in to a bad equilibrium” are surprisingly hard to find**. The two camps have never fully reconciled. A balanced reading: path dependence is real (conventions have inertia, precedent has power), but **lock-in to a clearly worse equilibrium needs two conditions at once — high switching costs and relatively small gains**. When the gains are big, both markets and governments have flipped standards.

How does a flip happen? Consider a clean case. Sweden drove on the left while its neighbors drove on the right. In the early hours of 3 September 1967 the whole country switched sides at the same moment. Three things made it work: **a public moment everyone knew about** (the new coordination problem, “when do we switch?”, solved by a focal point); **critical mass** (the law moved everyone at once, so nobody risked being the only one who switched); and **rewritten expectations** (after the switch, nobody expected anyone else to still drive on the left). Public announcement, critical mass, rewritten expectations — those are the core variables of every standards war. USB-C displacing proprietary charging ports followed the same route: critical mass on the Android side, then the European Union's public legislation in 2022. TCP/IP beat the OSI seven-layer model because it was already running on enough machines — **the people already using it are the strongest focal point of all.**

Let's put numbers on a flip. Two firms each choose connector standard A or B. Both on A: 3 each. Both on B: 4 each (B is the better technology). Mismatch: 0 each. Add network value: let \(s\) be the share of the existing user base already on A; choosing A earns an extra \(6s\), choosing B an extra \(6(1 - s)\). The condition “I should choose A even if the other firm chooses B” is \(0 + 6s > 4 + 6(1 - s)\), which solves to **\(s > 5/6 \approx 0.83\)**. The condition “I should choose B even if the other firm chooses A” is \(3 + 6s < 0 + 6(1 - s)\), which solves to **\(s < 0.25\)**. So the installed base cuts the game into three regions:

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowCFen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange-ink)"/></marker></defs><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The installed base s splits the standards war into three regions</text><rect x="90" y="45" width="125" height="205" fill="var(--red-soft)"/><rect x="215" y="45" width="292" height="205" fill="var(--orange-soft)"/><rect x="507" y="45" width="83" height="205" fill="var(--green-soft)"/><line x1="90" y1="250" x2="590" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="90" y1="45" x2="90" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="90" y1="145" x2="590" y2="145" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4"/><text x="82" y="149" text-anchor="end" font-size="10.5" fill="var(--muted)">Δ = 0</text><text x="82" y="54" text-anchor="end" font-size="10.5" fill="var(--muted)">+9</text><text x="82" y="253" text-anchor="end" font-size="10.5" fill="var(--muted)">−10</text><text x="152" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="var(--red)">B dominant</text><text x="152" y="77" text-anchor="middle" font-size="10.5" fill="var(--red)">(A is hopeless)</text><text x="361" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">Both equilibria exist</text><text x="361" y="77" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">expectations decide</text><text x="548" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="var(--green)">A dominant</text><text x="548" y="77" text-anchor="middle" font-size="10.5" fill="var(--green)">(B is hopeless)</text><line x1="90" y1="176" x2="590" y2="50" stroke="var(--orange)" stroke-width="2"/><line x1="90" y1="250" x2="590" y2="124" stroke="var(--blue)" stroke-width="2"/><text x="585" y="44" text-anchor="end" font-size="10.5" fill="var(--orange-ink)">If the other firm picks A: Δ = 12s − 3</text><text x="585" y="122" text-anchor="end" font-size="10.5" fill="var(--blue)">If the other firm picks B: Δ = 12s − 10</text><circle cx="215" cy="145" r="5" fill="var(--orange)" stroke="var(--surface-2)" stroke-width="1.5"/><circle cx="507" cy="145" r="5" fill="var(--blue)" stroke="var(--surface-2)" stroke-width="1.5"/><path d="M290 163 L290 135" stroke="var(--orange-ink)" stroke-width="2" marker-end="url(#arrowCFen)"/><text x="298" y="152" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">Announcement: q 0.5 → 0.9</text><text x="90" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">0</text><text x="215" y="266" text-anchor="middle" font-size="10.5" fill="var(--ink)">s = 0.25</text><text x="290" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">0.4</text><text x="507" y="266" text-anchor="middle" font-size="10.5" fill="var(--ink)">s = 0.83</text><text x="590" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">1</text><text x="340" y="288" text-anchor="middle" font-size="11" fill="var(--muted)">Share of existing users on A, s → (vertical axis Δ = how much more A pays than B)</text></svg><figcaption>Each line shows how much more choosing A pays than choosing B as the installed base s grows: the teal line assumes the other firm picks A, the blue line assumes it picks B. When both lines sit above zero, A is dominant (s above 0.83); when both sit below, B is dominant (s below 0.25). In between, both equilibria exist and whoever rewrites expectations wins — the arrow at s = 0.4 is one public announcement pushing Δ from negative to positive.</figcaption></figure>

The middle region is the one that matters. With the installed base between 25% and 83%, **both equilibria exist, and which one you land on depends entirely on expectations.** Take \(s = 0.4\) and let \(q\) be my belief that the other firm picks A. Choosing A pays \(3q + 6 \times 0.4 = 3q + 2.4\) in expectation; choosing B pays \(4(1 - q) + 6 \times 0.6 = 7.6 - 4q\). At \(q = 0.5\), A pays 3.9 and B pays 5.6 — I pick B. Now the other firm announces “we are moving everything to A,” and my \(q\) rises to 0.9: A pays 5.1, B pays 4.0 — I flip to A. **The installed base did not move; one sentence rewrote the equilibrium.** That is the game-theoretic function of announcements, roadmaps and press releases saying “500 partners have already signed on.”

### ⑤ The founder's toolkit: manufacturing focal points, using defaults, making words count

**Launching a platform is manufacturing a focal point.** A two-sided platform ([[platforms-as-designers|Stage 7.5]], [[platform-competition|Stage 11.4]]) is worth more to buyers when there are more sellers, and vice versa — a giant coordination game in which “everyone shows up” and “nobody shows up” are both equilibria. An early platform cannot persuade anyone with payoffs, because the network is still empty. It can only make people **believe that others are coming**: build a focal point small enough to be self-sustaining (Facebook started at one university, Uber in one city), manufacture critical mass with subsidies, and rewrite expectations with public numbers (“1,000 new restaurants this week”). The three variables from part ④ map one-to-one onto cold-start tactics.

**A default is a designed focal point.** When users face a pile of near-identical options, “the default” is the salient one. [[nudges|Stage 9.4]] shows how the default on organ-donation forms moves participation between roughly one in ten and nine in ten; [[behavioral-pricing|Stage 17.5]] shows what the default tier does in subscription pricing. The same logic explains **round-number pricing**: why two convenience stores independently price bottled water at 2.00 rather than 1.90 or 2.10. When firms cannot talk, a round number is the one price that needs no justification — and the natural resting place for the tacit understanding “let's not start a price war” ([[collusion-cartels|Stage 3.4]] covers the limits of tacit collusion; [[dynamic-pricing|Stage 17.2]] shows how pricing algorithms find it on their own).

**Internal conventions are self-made focal points.** The Monday meeting, quarterly OKRs, “two-week sprints” — the value of such rituals often lies not in their content but in **aligning everyone's expectations about what everyone else will do**. Changing a meeting cadence is Sweden changing sides of the road in miniature: you need a public switching moment and critical mass.

**Here, words count.** This is the sharpest dividing line between this lesson and [[prisoners-dilemma|Stage 2.1]]. In the prisoner's dilemma, a mutual vow to cooperate is cheap talk: the temptation to defect is untouched, so the vow changes nothing. In a coordination game, interests are aligned; once I say “I'll be at Grand Central,” you have no reason not to go. Joseph Farrell's theory (1987) and the experiments of Cooper, DeJong, Forsythe and Ross (1992) both show that a single one-way message lifts the coordination rate in a battle of the sexes from under one half to around nine in ten. [[cheap-talk|Stage 4.4]] gives the exact condition: **cheap talk works to the extent that the speaker's and listener's interests coincide.** The founder's operating rule: when the disagreement is “which one?”, state your choice publicly and early; when it is “who yields?”, talk alone is useless — you need commitment ([[chicken-commitment|Stage 2.3]]) or a mechanism ([[what-is-mechanism-design|Stage 5.1]]).

**Schelling points in crypto and AI.** A blockchain oracle must bring an off-chain fact (today's ETH price, who won the match) on-chain with no trusted referee. The SchellingCoin idea proposed in 2014: let many people submit answers independently and reward those who agree with the median. Since nobody can confer, **the truth becomes the only focal point** — everyone guesses that everyone else will report honestly, so everyone does. [[token-governance|Stage 18.2]] covers how that design gets attacked (when a lie becomes a rival focal point). On the AI side, Ashery, Aiello and Baronchelli (2025) let populations of large-language-model agents play a naming coordination game repeatedly; with no central coordinator they spontaneously formed shared conventions, and collective biases appeared that no individual agent had. When [[ai-agents-players|Stage 19.1]] treats AI agents as players, one question will be: are their focal points the same as ours?

### ⑥ Limits: several candidates, focal is not efficient, and culture

Focal points explain a great deal, but they have three clear limits, and you have not learned the idea until you can state them.

**First, several candidates break the focal point.** New York has Grand Central, but also Times Square and the Empire State Building. In Mehta and co-authors' experiments, the more salient answers a question offered, the lower the coordination rate. Schelling stressed that a focal point draws its power from **uniqueness**: one bridge works, two do not. The product-design translation: two equally prominent buttons is the same as no default.

**Second, the focal equilibrium need not be the good one.** Salience and efficiency are different things. That is the whole QWERTY debate, and the stag hunt of part ③ shows the same: the risk-dominant bad equilibrium is often *more* focal than the payoff-dominant good one, because it is safer. Peyton Young's evolutionary model (1993) goes further: in long-run evolution with noise, conventions drift toward the risk-dominant equilibrium, not the highest-paying one ([[evolutionary-games|Stage 3.5]]). So “everyone does it this way” is not evidence that it is right.

**Third, salience is a function of culture.** Grand Central is salient to a New Yorker; to someone from Shanghai it is People's Square. “1” is salient to British students, “7” to another group. 50/50 is salient between strangers, but between a master and an apprentice 70/30 may be the obvious split. Many failures of cross-cultural teams are not failures of rationality but **non-overlapping focal points**. It is also why the “pick a number” distribution in the demo is labeled illustrative: it depends on whom you ask.

Finally, keep Schelling's own framing in mind. A focal point is not a theorem but an **empirical finding** — it concedes the limit of pure theory (which cannot select an equilibrium) while refusing to treat “cannot select” as the end of the story. That attitude is what [[read-schelling|Stage 14.2]] reads The Strategy of Conflict for: it turned game theory from mathematics into social science.

## @analogy
Imagine you and a friend get separated at a huge music festival. Both phones are dead. You never agreed on a meeting spot. Where do you go?

Not to a random food stall — those are lottery odds. You think: “Where would she go? Where would she think I'd go?” And you both, most likely, walk toward the tallest stage, the one visible across the crowd, or the giant inflatable sign at the entrance. Nobody computed a payoff, but you were both looking for **the same conspicuous thing**. That is a focal point.

Now replace the festival with a market. A thousand companies must choose a charging connector; every one wants to match the others, and every one is afraid of choosing wrong. The firm that plants the biggest flag in the square first — and makes sure everyone can see how many people already stand under it — becomes the inflatable sign. Its technology need not be the best; it is conspicuous enough, has enough precedent, and enough people already use it. But if two flags of equal size go up at once, the crowd splits — exactly when focal points fail, and exactly when commitment, subsidies and public announcements earn their keep.

The prisoner's dilemma taught you to recognize the structure where everyone hurts everyone. This lesson teaches you to recognize the structure that is only one shared expectation away from working. The first needs its payoffs rewritten. The second just needs a flag tall enough to see.

## @misconceptions
- **“In a coordination game interests are aligned, so people just talk it over — nothing to see here.”** — Talking does help, but in many situations it is impossible (strangers, thousands of users, competitors forbidden to collude) or too costly. Focal points are about **where tacit agreement comes from when nobody can talk**. And once coordination carries conflict (battle of the sexes), talk becomes a race to speak first — words alone do not settle the distributional question.
- **“The focal point is the equilibrium with the highest payoff.”** — No. Focal points come from salience, precedent and culture, which can be unrelated to payoffs. In the stag hunt the safer (Hare, Hare) is often more focal than the better (Stag, Stag); the whole QWERTY debate is about a selected equilibrium not being the best one.
- **“In a standards war the better technology wins in the end.”** — Technology is one variable among several. Installed base, expectations and public commitment routinely outweigh a technical gap: in this lesson's numbers B is the better technology and is still hopeless once \(s\) exceeds 0.83. But do not swing to the opposite extreme either: Liebowitz and Margolis showed that when the gains are large enough, markets have in fact flipped standards.
- **“The mixed-strategy equilibrium is the ‘fair’ solution of a coordination game.”** — It exists mathematically, and it performs worst. In the left/right game it puts the collision probability at 50%; in the battle of the sexes it gives each partner an expected 2/3, below what the yielding partner gets in either pure equilibrium. Real coordination runs on convention, not on coin flips.
- **“Focal points are universal.”** — Salience is a function of culture and common knowledge. The same question has different focal answers in different populations; cross-cultural and cross-department coordination failures usually come from **non-overlapping focal points**, not from anyone being irrational. When you design a product or a rule for a group that is not yours, first ask what is obvious to *them*.

## @quiz
1. Which of these is a pure coordination game (interests fully aligned, only expectations in conflict)?
   - [ ] Two firms each deciding whether to cut prices to win share
   - [x] Two pedestrians deciding whether to step left or right to avoid each other
   - [ ] A couple choosing between the match and the play, each with a different preference
   - [ ] Two countries each deciding whether to build more weapons
   > The pedestrians only want to avoid a collision and are indifferent about which side — **a pure conflict of expectations**. Price cuts and arms races are prisoner's dilemmas (conflict of interest); the couple is a battle of the sexes (coordination plus a distributional conflict).

2. A city has 5 candidate meeting spots. 60% of people think of Grand Central and the other four spots get 10% each. Two strangers who each pick according to this tendency meet with what probability?
   - [x] 40%
   - [ ] 20%
   - [ ] 60%
   - [ ] 36%
   > The probability of a match is the sum of squared probabilities: \(0.6^{2} + 4 \times 0.1^{2} = 0.36 + 0.04 = \mathbf{40\%}\). 20% is the uniform-random rate, 60% is *your* chance if you know the distribution and go straight to Grand Central, and 36% forgets the other four spots.

3. In the battle of the sexes with (Match, Match) = (2, 1), (Play, Play) = (1, 2) and mismatch = (0, 0), what is each player's expected payoff in the mixed-strategy equilibrium?
   - [ ] 1
   - [ ] 4/9
   - [ ] 3/2
   - [x] 2/3
   > A goes to the match with probability 2/3 and B with probability 1/3, each making the other indifferent. A's expected payoff from Match is \(2 \times 1/3 = \mathbf{2/3}\), from Play is \(1 \times 2/3 = 2/3\) — equal, as required. 4/9 is the probability of ending up together, not a payoff. Note that 2/3 is below the 1 the yielding partner gets in either pure equilibrium — the price of a standoff.

4. Two firms choose standard A or B: both on A pays 3 each, both on B pays 4 each, mismatch 0; choosing A adds \(6s\) and choosing B adds \(6(1 - s)\), where \(s\) is the share of existing users on A. Above what \(s\) is A better no matter what the other firm does (so that B is hopeless)?
   - [ ] 0.25
   - [ ] 0.5
   - [x] About 0.83
   - [ ] 1 (never)
   > The worst case for A is the other firm choosing B: then A pays \(0 + 6s\) and B pays \(4 + 6(1 - s)\). A wins when \(6s > 10 - 6s\), i.e. \(s > 10/12 = \mathbf{5/6 \approx 0.83}\). 0.25 is the other threshold — below it, A is the hopeless one.

5. In which of these situations does a costless, unenforceable sentence do the most to change the outcome?
   - [ ] Two suspects in a prisoner's dilemma swearing beforehand that neither will confess
   - [ ] A couple in the battle of the sexes arguing about whose turn it is to yield
   - [x] One person in a pure coordination game announcing “I'll be at Grand Central”
   - [ ] A cartel member promising never to cut prices secretly
   > Cheap talk works to the extent that interests coincide. In pure coordination they coincide completely, so one sentence collapses many equilibria into one. In the prisoner's dilemma and the cartel the temptation to defect is untouched, so vows change no payoffs; in the battle of the sexes, “who yields” is a distributional fight and talk becomes a race to commit first. [[cheap-talk|Stage 4.4]] formalizes the line.

## @further
- [Nobel Prize: Thomas C. Schelling (Economic Sciences 2005) — official biography and the case for focal points](https://www.nobelprize.org/prizes/economic-sciences/2005/schelling/facts/)
- [Thomas Schelling, The Strategy of Conflict (1960) — the original source on focal points, Harvard University Press page](https://www.hup.harvard.edu/books/9780674840317)
- [Mehta, Starmer & Sugden (1994), “The Nature of Salience: An Experimental Investigation of Pure Coordination Games,” AER — the first rigorous focal-point experiments](https://econpapers.repec.org/RePEc:aea:aecrev:v:84:y:1994:i:3:p:658-73)
- [Liebowitz & Margolis (1990), “The Fable of the Keys,” Journal of Law & Economics — the classic rebuttal of the QWERTY lock-in story (full text on the author's page)](https://personal.utdallas.edu/~liebowit/keys1.html)
- [Stanford Encyclopedia of Philosophy: Convention — Lewis's theory of conventions and the philosophy of coordination games](https://plato.stanford.edu/entries/convention/)
