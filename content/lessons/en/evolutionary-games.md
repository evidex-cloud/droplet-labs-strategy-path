---
id: evolutionary-games
prereqs: tit-for-tat, mixed-strategies
demo: replicator-dynamics
---

# Evolutionary Games: Equilibrium without Rationality

## @hook
Every equilibrium so far has leaned on one assumption: the players reason. This lesson removes it. Replace the players with a **population**, let strategies be inherited or imitated like genes, and let payoffs become fitness — how fast a strategy copies itself. Nash equilibria still appear, but only some of them can hold their ground (**evolutionarily stable strategies**), and for the first time we can say *which* equilibrium a population reaches and *how long* it takes. In hawk–dove the hawk share settles at \(V/C = 2/3\); in the stag hunt 3/4 is the threshold cooperation must clear; rock–paper–scissors never settles at all. From lizards cycling through three colours to pricing rules spreading through an industry, miners choosing forks, and AI pricing agents learning against each other, “equilibrium without rationality” is the most honest bridge between game theory and the world as it is.

## @intuition
In 1973 two biologists, John Maynard Smith and George Price, published a short paper in Nature called “The Logic of Animal Conflict.” They were after a question that had bothered Darwin: **why are animal fights so restrained?** Stags lock antlers instead of going for the throat; rattlesnakes wrestle rather than bite. The old answer — “for the good of the species” — had been demolished in the 1960s by George Williams: selection works on individuals (more precisely, genes), so one that holds back “for the species” is simply outcompeted by one that doesn't.

Maynard Smith's answer was to write the fight as a **game**. Animals meet over a resource; each is either a “hawk” (fights until someone is hurt) or a “dove” (displays, then retreats if the other is serious). Hawk meets dove: hawk wins. Dove meets dove: someone wins, nobody bleeds. Hawk meets hawk: a coin flip for the prize, and the loser is badly injured. The crucial point is that **none of these animals calculates**. They don't compare payoffs or model their opponent; they act on their genes, and the winners leave more offspring.

Then something remarkable happens. In a population of doves, a single hawk mutant does spectacularly well and its genes spread fast. But as hawks become common, a hawk increasingly meets other hawks, injuries pile up, and the hawk's edge disappears. The population comes to rest at a **mixture of hawks and doves** — exactly the **mixed-strategy Nash equilibrium** of [[mixed-strategies|Stage 1.4]]. Nobody computed anything, yet the equilibrium grew on its own.

That is the heart of this lesson: **equilibrium does not require rationality.** Nash had said as much in his 1950 thesis (the “mass action” interpretation), but almost everyone forgot. Only when biologists built it did economists notice: the standing objection “does anyone really play Nash?” ([[does-anyone-play-nash|Stage 13.1]] takes it head-on) has an answer that sidesteps the question — **nobody needs to play Nash, as long as successful strategies get copied more often than failing ones; the population drifts toward equilibrium by itself.**

For a founder this lens pays off three times. First, the market is a selection machine: surviving firms may never have “solved” for optimal pricing, but their rules of thumb were filtered by the market (Alchian 1950). Second, it answers *which* equilibrium: the stag hunt has two, and cooperation only takes off once cooperators pass a threshold (3/4 here) — the mathematics under platform cold starts, standards adoption and blockchain forks. Third, it is the key to AI agents: pricing algorithms learning from each other *are* an evolutionary dynamic, which may converge or cycle forever like rock–paper–scissors ([[ai-agents-players|Stage 19.1]]).

**In this lesson we break it into six pieces:**

- **① From rational players to populations: strategies are phenotypes, payoffs are fitness**
- **② Evolutionarily stable strategies (ESS): the hawk–dove game worked to the end**
- **③ Replicator dynamics: above average grows, below average shrinks — the stag-hunt threshold and the rock–paper–scissors cycle**
- **④ The evolution of cooperation beyond tit for tat: Nowak's five rules and one honest controversy**
- **⑤ Applications with numbers: markets as selection environments, strategy diffusion, mining and AI pricing agents**
- **⑥ What evolutionary game theory buys, and what it costs**

## @mechanics
### ① From rational players to populations: strategies are phenotypes, payoffs are fitness

Start with a translation. Classical game theory ([[normal-form|Stages 1.1]] to 1.5) runs on **players** who reason, **strategies** that are chosen and **payoffs** that are maximized. Evolutionary game theory swaps out each one:

- **Players → a population.** Not two people across a table but a crowd matched at random in pairs. Each individual is “born” with a strategy — biologists call it a **phenotype**: hawk or dove, strike first or wait.
- **Choosing a strategy → inheritance or imitation.** Individuals don't choose; the strategy is part of them. The variable is each strategy's **share** of the population.
- **Payoff → fitness.** Payoff no longer means “how satisfied I am” but “how many offspring I leave” or “how many people copy me.” Higher payoff, larger share next period.

The swap changes the whole epistemology. Classical theory asks “what should a clever person do?”; evolutionary theory asks “what **survives**?” The first needs common knowledge and unlimited reasoning ([[level-k|Stage 9.3]] shows how far real people fall short); the second needs only a **selection mechanism** — the successful get copied more often.

Maynard Smith and Price's 1973 paper and Maynard Smith's 1982 book *Evolution and the Theory of Games* built the framework. Why should economists care? Because **the translated parts are everywhere in economic life**, and fit reality better than the rational agent does:

- Nash's 1950 thesis contains a passage, cut from the published 1951 paper, offering a “**mass action**” interpretation: participants need not know the game's full structure or reason at all; if they accumulate experience about the relative merits of their pure strategies, the population's average behaviour tends toward equilibrium. Nash himself had given equilibrium a reading that needs no rationality.
- Milton Friedman's argument in “The Methodology of Positive Economics” (1953): firms behave **as if** they maximize profit — not because they compute marginal cost, but because firms that don't are eliminated. A selection argument through and through, made earlier and more explicitly in Armen Alchian's “Uncertainty, Evolution, and Economic Theory” (1950).
- Axelrod's “ecological tournament” in [[tit-for-tat|Stage 3.2]] was already an evolutionary game: each generation's mix of strategies is set by the previous generation's scores. Tit for tat didn't so much win as **survive**.

So evolutionary game theory is the second road to “where does equilibrium come from?”: reasoning carried us from [[nash-equilibrium|Stage 1.3]] to here; selection starts now.

### ② Evolutionarily stable strategies (ESS): the hawk–dove game worked to the end

**Definition.** A strategy \(S\) is an **evolutionarily stable strategy** (ESS) if, once almost the whole population plays \(S\), no **rare mutant strategy** \(M\) can invade — mutants' average fitness is strictly below incumbents'. Write \(E(A, B)\) for the payoff to an A-player meeting a B-player. \(S\) is an ESS if and only if, for every \(M \ne S\):

$$
\begin{aligned}
&\text{Condition 1: } && E(S, S) \ge E(M, S)\\
&\text{Condition 2: } && \text{if } E(S, S) = E(M, S), \text{ then } E(S, M) > E(M, M)
\end{aligned}
$$

Condition 1 says \(S\) is **a best response to itself** — exactly the definition of a symmetric Nash equilibrium. Condition 2 is new. When a mutant *ties* the incumbent (as any pure strategy in the support of a mixed equilibrium does), the tiebreaker is **who does better against the mutant**: if \(S\) against \(M\) beats \(M\) against \(M\), the mutants drag each other down inside their cluster and die out anyway. Hence **every ESS is a symmetric Nash equilibrium, but not conversely.** ESS is a stricter sieve.

**Hawk–dove, worked to the end.** Let the resource be worth \(V = 4\) and an injury cost \(C = 6\). Hawk meets hawk: a 50% chance of winning 4, a 50% chance of paying 6, expected \((V - C)/2 = -1\). Hawk meets dove: 4 and 0. Dove meets dove: \(V/2 = 2\) each. As a symmetric table (row player's payoff only):

<table class="pm"><tr><th></th><th>vs Hawk</th><th>vs Dove</th></tr><tr><th>I play Hawk</th><td><span class="p1">−1</span></td><td><span class="p1">4</span></td></tr><tr><th>I play Dove</th><td><span class="p1">0</span></td><td class="hl"><span class="p1">2</span></td></tr></table>

Pure strategies first. **All-hawk**: \(E(H, H) = -1 < E(D, H) = 0\), so doves invade — not an ESS. **All-dove**: \(E(D, D) = 2 < E(H, D) = 4\), so hawks invade — not an ESS either.

So look for a mixture; let \(x\) be the hawk share. A hawk's expected payoff is \(f_H(x) = -1\cdot x + 4\cdot(1 - x) = 4 - 5x\); a dove's is \(f_D(x) = 2\cdot(1 - x) = 2 - 2x\). The population stops changing where they are equal:

$$
\begin{aligned}
&4 - 5x = 2 - 2x \;\Longrightarrow\; x^{*} = \tfrac{2}{3}\\
&\text{In general: } x^{*} = V/C
\end{aligned}
$$

**\(x^{*} = V/C\)** is the formula to remember: the more the prize is worth and the cheaper the fight, the more hawks. When \(V \ge C\) it gives \(x^{*} \ge 1\) and all-hawk becomes the ESS — for things worth fighting over, everyone really does fight.

Now check that the mixture \(p = (\tfrac{2}{3}\ \text{hawk}, \tfrac{1}{3}\ \text{dove})\) is an ESS. Condition 1 holds automatically: at \(x^{*}\) hawk and dove earn the same (2/3 each), so any mixture \(M\) ties against \(p\). Everything rests on condition 2. Let the mutant \(M\) play hawk with probability \(q\):

$$
E(p, q) - E(q, q) = 3\cdot\left(q - \tfrac{2}{3}\right)^{2}
$$

(Derivation: \(E(p, q) - E(q, q) = (p - q)\cdot[f_H(q) - f_D(q)] = (p - q)(2 - 3q)\).) For every \(q \ne 2/3\) this is strictly positive — **any mutant that deviates from \(V/C\) is beaten by the incumbents.** So \((2/3, 1/3)\) is the unique ESS of the game.

It is also a Nash equilibrium ([[mixed-strategies|Stage 1.4]]'s method): at \(x = 2/3\) every mixture is a best response, including \(p\) itself — **ESS \(\subset\) symmetric NE** in one line.

**A Nash equilibrium that is not an ESS.** Change the table: A earns 1 against A and 0 against B; B earns 1 against either. “All-A” is a Nash equilibrium (\(E(A, A) = 1 \ge E(B, A) = 1\)) but not an ESS: condition 1 ties, and condition 2 demands \(E(A, B) > E(B, B)\), yet \(0 < 1\). A small cluster of B-mutants earn 1 among themselves while A earns 0 against them, so B slowly eats A. **Nash asks only “does anyone want to leave unilaterally?”; ESS also asks “are you still standing after a handful of outsiders arrive?”**

The most famous NE-but-not-ESS is rock–paper–scissors: the unique Nash equilibrium \((1/3, 1/3, 1/3)\) ties against every mutant and does no better against it than the mutant does against itself (the difference is identically 0), so condition 2 fails. Part ③ shows what that looks like in motion.

### ③ Replicator dynamics: above average grows, below average shrinks — the stag-hunt threshold and the rock–paper–scissors cycle

ESS is static: it says where a population can *stand*, not how it gets there or how long it takes. In 1978 Peter Taylor and Leo Jonker wrote the dynamic version, later named the **replicator dynamics**:

$$
\begin{aligned}
&\dot{x}_i = x_i \cdot \big( f_i(x) - \bar{f}(x) \big)\\
&\text{where } \bar{f}(x) = \textstyle\sum_j x_j f_j(x) \text{ is the population's average fitness}
\end{aligned}
$$

Read it as: the growth rate of strategy \(i\)'s share equals its fitness minus the population average. **Above average it grows, below average it shrinks, at a speed proportional to its share** (a strategy with zero share never appears from nothing — that is what separates this from *mutation*). With two strategies it collapses to motion on a line:

$$
\dot{x} = x(1 - x)\cdot\big[ f_1(x) - f_2(x) \big]
$$

Rest points are where \(\dot{x} = 0\): \(x = 0\), \(x = 1\), and any interior point where \(f_1 = f_2\). A rest point is **stable** if nearby populations return to it, **unstable** if they leave; check the sign of \(f_1 - f_2\) on either side.

**Hawk–dove: back to \(V/C\) from anywhere.** \(\dot{x} = x(1 - x)(2 - 3x)\). Below 2/3 hawks grow, above 2/3 they shrink, so 2/3 is stable and both 0 and 1 are unstable. **The evolutionary path agrees with the ESS** — for two-strategy games that is a theorem.

**The stag hunt: two stable points and one threshold.** Take a stag hunt of the kind in [[stag-hunt-trust|Stage 2.4]]: stag together pays 4 each; stag against hare pays the stag hunter 0 and the hare hunter 3; hare together pays 3 each. With a stag-hunter share \(x\), \(f_{\text{Stag}} = 4x\) and \(f_{\text{Hare}} = 3\), so:

$$
\dot{x} = x(1 - x)(4x - 3)
$$

Rest points: 0, 1 and \(x^{*} = 3/4\). Above 3/4 stag hunters grow all the way to 1; below it they shrink to 0. **Both pure strategies are ESSs** (each is a strict Nash equilibrium); the 3/4 in the middle is an **unstable** watershed splitting the interval into two **basins of attraction**: all-stag's basin is only \((3/4, 1]\), all-hare's is \([0, 3/4)\). Cooperation needs a 75% seed to sustain itself. That is risk dominance in motion: hare is risk-dominant (larger basin); stag is merely payoff-dominant.

<figure><svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowEGen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Two phase lines: where the replicator dynamics push a population</text><text x="80" y="62" text-anchor="start" font-size="11.5" font-weight="600" fill="var(--ink)">Hawk–dove (V = 4, C = 6): axis = hawk share x</text><line x1="80" y1="95" x2="580" y2="95" stroke="var(--line)" stroke-width="2"/><path d="M110 95 L385 95" stroke="var(--orange)" stroke-width="2.5" marker-end="url(#arrowEGen)"/><path d="M550 95 L442 95" stroke="var(--orange)" stroke-width="2.5" marker-end="url(#arrowEGen)"/><circle cx="80" cy="95" r="7" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><circle cx="580" cy="95" r="7" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><circle cx="413" cy="95" r="9" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2.5"/><text x="413" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="var(--green)">x* = 2/3 = V/C (stable, ESS)</text><text x="80" y="125" text-anchor="start" font-size="10.5" fill="var(--red)">all dove, x = 0 (unstable)</text><text x="580" y="125" text-anchor="end" font-size="10.5" fill="var(--red)">all hawk, x = 1 (unstable)</text><text x="80" y="172" text-anchor="start" font-size="11.5" font-weight="600" fill="var(--ink)">Stag hunt (4, 0 / 3, 3): axis = stag-hunter share x</text><line x1="80" y1="205" x2="580" y2="205" stroke="var(--line)" stroke-width="2"/><path d="M428 205 L112 205" stroke="var(--orange)" stroke-width="2.5" marker-end="url(#arrowEGen)"/><path d="M482 205 L548 205" stroke="var(--orange)" stroke-width="2.5" marker-end="url(#arrowEGen)"/><circle cx="80" cy="205" r="9" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2.5"/><circle cx="580" cy="205" r="9" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2.5"/><circle cx="455" cy="205" r="7" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="455" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="var(--red)">threshold x* = 3/4 (unstable)</text><text x="80" y="235" text-anchor="start" font-size="10.5" fill="var(--green)">all hare, x = 0 (stable, risk-dominant)</text><text x="580" y="235" text-anchor="end" font-size="10.5" fill="var(--green)">all stag, x = 1 (stable, payoff-dominant)</text><text x="320" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">arrows = ẋ; green = stable (ESS); red = unstable</text></svg><figcaption>Top: hawk–dove has one interior rest point and the flow on both sides points at it — the mixed ESS is reached from any start. Bottom: the stag hunt has an ESS at each end and a watershed at 3/4; below 75% cooperators the population slides back to all-hare.</figcaption></figure>

**Rock–paper–scissors: cycling forever.** With three strategies the replicator dynamics move inside a triangle (the simplex). The unique Nash equilibrium is the centre \((1/3, 1/3, 1/3)\), but it is not an ESS, and the dynamics show it: from any other start the population travels a **closed orbit** forever — more rock breeds more paper, more paper more scissors, more scissors more rock, at constant amplitude. In 1996 Barry Sinervo and Curt Lively reported in Nature that male side-blotched lizards in California come in three throat colours: orange (big territories, many mates) beats blue (small territory, one mate), blue sees through yellow (female mimics that sneak copulations), and yellow slips into the oversized territories orange cannot guard. The colours peaked in turn year after year, a full cycle taking roughly five years — **a textbook rock–paper–scissors game living in a wild population.**

The demo's three-strategy tab adds a perturbation \(\varepsilon\) (a win pays \(1 + \varepsilon\)): for \(\varepsilon > 0\) the orbit spirals inward (the centre becomes an ESS), for \(\varepsilon < 0\) outward. **Existence of an equilibrium and reachability of an equilibrium are different things** — the most important thing the replicator dynamics add to Nash.

**Stochastic evolution: why risk dominance wins.** Under the replicator dynamics a strategy with zero share never appears — there is no mutation. In 1993 Michihiro Kandori, George Mailath and Rafael Rob, and independently Peyton Young, added rare **mutations** (each period each individual switches to a random strategy with probability \(\varepsilon\)) and asked: as \(\varepsilon \to 0\) and time \(\to \infty\), where does the population spend most of its time? Not at the payoff-dominant equilibrium but at the **risk-dominant** one — the larger basin. In a stag-hunt population of 20, flipping from all-hare into the stag basin needs at least 15 simultaneous mutants (more than 75%); falling from all-stag back needs only 5: probabilities of order \(\varepsilon^{15}\) versus \(\varepsilon^{5}\). The rarer mutations are, the more lopsided the odds, and in the long run the population is almost always at all-hare. **The “good” convention need not win** — it demands too large a seed, while the “safe” one is restored by a handful of accidents. Schelling's focal points ([[coordination-focal|Stage 2.2]]) and institutional inertia ([[institutions-equilibria|Stage 12.5]]) can both be re-read through this logic.

### ④ The evolution of cooperation beyond tit for tat: Nowak's five rules and one honest controversy

The prisoner's dilemma of [[prisoners-dilemma|Stage 2.1]] holds no suspense under the replicator dynamics. With cooperator share \(x\), \(f_C = 3x\) and \(f_D = 1 + 4x\); the difference \(-(1 + x)\) is always negative, so **cooperators go extinct from any start.** [[tit-for-tat|Stage 3.2]] rescued cooperation with repetition and tit for tat, but that is one of five roads. Martin Nowak collected them in Science in 2006 as the “**five rules for the evolution of cooperation**,” each with a computable threshold:

**Rule one: kin selection (Hamilton 1964).** Helping a relative (relatedness \(r\)) who gains \(b\) while you pay \(c\) spreads whenever **\(r\cdot b > c\)**. Siblings have \(r = 1/2\): giving up one of your own offspring (\(c = 1\)) so a brother can raise two more (\(b = 2\)) sits exactly on the boundary, \(0.5 \times 2 = 1 = c\).

**Rule two: direct reciprocity (Trivers 1971; Axelrod–Hamilton 1981).** If the probability of meeting again is \(w\), tit for tat is stable when \(w > c/b\) — the discount-factor condition of [[folk-theorem|Stage 3.1]] in different clothes: with \(b = 3\) and \(c = 1\), \(w\) need only exceed \(1/3\). Axelrod and Hamilton's 1981 Science paper placed the tournament in the evolutionary frame: tit for tat is “collectively stable” — once common, no single mutant can invade it.

**Rule three: indirect reciprocity (Nowak–Sigmund 1998).** You help me, others see it, later others help you. The condition is \(q > c/b\), where \(q\) is the probability your reputation is known to the person you meet. Their “image scoring” simulations showed that if reputational information flows well enough, cooperation evolves even between people who meet only once. This underpins reputation in [[reputation|Stage 3.3]] and platform ratings in [[reputation-systems|Stage 17.1]] — a rating system pushes \(q\) from near 0 to near 1.

**Rule four: network reciprocity (Nowak–May 1992).** When individuals interact only with neighbours (a grid, a social network, an industrial cluster), cooperators can cluster: inside they benefit each other, and only the edge is exploited. Nowak and May's simulations showed spatial structure lets cooperators survive a prisoner's dilemma, roughly when \(b/c > k\) (\(k\) the number of neighbours). Fewer neighbours, easier cooperation — Ostrom's “clear boundaries, small scale” of [[commons-ostrom|Stage 12.2]].

**Rule five: group selection.** Split the population into many small groups; groups with more cooperators prosper and divide, groups with more defectors decline. The condition is roughly \(b/c > 1 + n/m\) (\(n\) the group size, \(m\) the number of groups). This rule needs its own paragraph, because it is the most contested topic in evolutionary biology:

> **One honest controversy.** In 1962 Wynne-Edwards argued that animals limit their breeding “for the good of the species.” In 1966 George Williams — and Maynard Smith himself, with his 1964 “haystack model” — showed the arithmetic barely works: selfish individuals spread within a group far faster than selection between groups can remove them, and “group selection” became a dirty word. In 1970 George Price wrote the **Price equation**, splitting selection into within-group and between-group terms; David Sloan Wilson and Elliott Sober used it to revive the idea as “multilevel selection.” In 2010 Nowak, Corina Tarnita and E. O. Wilson declared in Nature that kin-selection theory does not hold up; 137 biologists signed a rebuttal (2011). Most theorists now hold that **kin selection and multilevel selection are usually two bookkeeping systems for the same arithmetic**; the fight is over which is more illuminating and which more easily abused. The lesson: “group selection” is not a spell cast by saying “it's good for everyone.” It needs enough variation between groups and slow enough invasion within them — conditions that can be written down and tested.

The five rules share a structure: **each rewrites the prisoner's dilemma into a different game** — cooperators meet cooperators more often (kin, networks), defection's future cost becomes credible (both reciprocities), or group success feeds back to individuals (group selection). It is the biological edition of [[prisoners-dilemma|Stage 2.1]]'s “five exits from the dilemma.”

### ⑤ Applications with numbers: markets as selection environments, strategy diffusion, mining and AI pricing agents

**The market as a selection environment (Alchian 1950).** A café owner may never have heard of marginal revenue, but she has a rule of thumb: “cost plus fifty percent.” The shop next door “matches the competition.” The market does not ask whether they understand economics; it asks which rule **survived**. The survivor looks **as if** it were optimal — Friedman's “as if” is the replicator dynamics in disguise. The founder's takeaway: **your competitors are not rational agents, but the market will be rational on their behalf.** A playbook that has lasted ten years deserves to be treated as an equilibrium even if nobody can explain why it is right.

**Strategy diffusion in an industry: imitate the best.** An industry has 1,000 startups and two growth playbooks, A (product-led) and B (sales-led); A firms “survive and get copied” at 1.5 times B's rate each year. Under the discrete replicator dynamics (\(\text{next share} \propto \text{this share} \times \text{relative fitness}\)), A's **odds** (\(\text{A share} \div \text{B share}\)) multiply by 1.5 a year. From 20% (odds 0.25) to 90% (odds 9): \(1.5^{t} = 36\), \(t \approx 8.8\) — **about 9 years**. With only a 1.1× edge, \(\ln 36 / \ln 1.1 \approx 38\) years. That is why industry conventions turn over in decades, and why “this playbook is clearly better” and “it will become the standard” are separated by a time variable investors forget. (This course treats investment only as frameworks and history, never as advice.)

**Feature arms races and app-store ecosystems: hawk–dove in another costume.** Social apps copy each other's features: copying costs \(C\), poaching the rival's users is worth \(V\). All hawk: nobody gains, only the cost remains. All dove: profits are highest but unstable — the first copier makes a killing. The outcome is **a \(V/C\) fraction of firms on the attack at any moment.** The free/paid split in an app store is likewise frequency-dependent: the more free apps, the thinner attention and ad revenue are spread, \(f_{\text{Free}} = 5 - 4x\) (\(x\) the free share), while paid apps earn a steady \(f_{\text{Paid}} = 2\). Equal at \(x^{*} = 3/4\) — **three quarters free, one quarter paid** is a mixed ESS, not a ratio any platform designed.

**Crypto: mining strategies and fork choice are evolutionary games ([[consensus-as-game|Stage 18.1]]).** Bitcoin's “longest chain rule” is a convention; test it as an ESS. If nearly all hash power follows the longest chain, a lone miner extending a shorter fork has its blocks orphaned and earns nothing — the mutant is strictly worse off, so the longest chain is an ESS. “Honest mining” against a *large* mutant is another matter: Ittay Eyal and Emin Gün Sirer's 2014 “selfish mining” analysis showed that a pool with more than about a third of the hash power (less under favourable network conditions) earns more than its share by withholding blocks and releasing them strategically. **ESS guarantees stability only against rare mutants**, not against a coalition that is already large — which is why pool concentration is a central variable in protocol design.

**AI: multi-agent reinforcement learning is an evolutionary dynamic ([[ai-agents-players|Stage 19.1]]).** In 1997 Tilman Börgers and Rajiv Sarin proved that the simplest reinforcement learning rule (“cross learning”) converges, in the continuous-time limit, to **exactly the replicator dynamics**. So pricing agents learning against each other trace paths you can predict with this lesson's phase lines and triangles: they may converge to an ESS, cycle forever between price levels like rock–paper–scissors, or (as Calvano and co-authors showed in 2020) settle into tacit collusion at high prices. Sergiu Hart and Andreu Mas-Colell proved in 2003 a sharper result: no “uncoupled” learning dynamic — each agent adjusting on its own payoffs alone — can converge to Nash in every game. For a founder deploying pricing agents: **don't count on “equilibrium,” expect “dynamics”** — run the sandbox first, then go live.

### ⑥ What evolutionary game theory buys, and what it costs

**It buys three things.** First, **an account of equilibrium that needs no rationality.** [[does-anyone-play-nash|Stage 13.1]] will show that people rarely play Nash the first time they meet a game. The evolutionary reply: Nash need not be played the first time; it is the **end point** of repeated selection — people learn from the successful, markets eliminate the unsuccessful. Richer than “as if they maximize,” because it names the mechanism.

Second, **equilibrium selection.** Multiple equilibria are game theory's oldest embarrassment ([[coordination-focal|Stages 2.2]], 2.4): “any of these,” not which. Replicator dynamics answer “from here, which one?” with basins; stochastic evolution answers “in the long run, which one?” with mutation probabilities — risk dominance. Game theory moves from describing possibilities to predicting.

Third, **speed.** Part ⑤ computed that going from 20% to 90% takes 9 years or 38, depending on relative fitness. Rational-agent equilibrium is instantaneous; evolutionary equilibrium carries a timestamp — and for a founder the timestamp often matters more than the destination.

**It costs two things.** First, **it needs a selection mechanism, fast and clean enough.** Genes have reproduction; firms have bankruptcy, imitation, acquisition, staff turnover — all real, all far noisier. A firm can survive on luck, or outlast a better-run rival because it raised more money ([[case-2008-incentives|Stage 15.3]]'s rating agencies, for one). The noisier the selection, the less reliable “what survived must be optimal” becomes — the criticism Friedman's “as if” has faced from the beginning.

Second, **people and firms innovate; they don't merely replicate.** This is the strongest objection and deserves its strongest form. Evolutionary game theory takes the strategy set as **given** (hawk, dove, stag, hare); the dynamics only redistribute shares among existing strategies. What an entrepreneur does is precisely to **invent new strategies** — to change the strategy set itself, as the Hayekian critique of [[hayek-critique|Stage 13.3]] insists: knowledge is not selected, it is created. The evolutionary reply models innovation as “mutation,” but model mutation is random, rare and directionless, while real innovation is deliberate and sometimes enormous (one ChatGPT rewrote an entire industry's strategy set). The honest verdict: **evolutionary game theory explains competition among existing playbooks very well, and the origin of new playbooks very badly.** The first is its home turf; the second belongs to the theory of entrepreneurship.

Keep both costs in mind and the lens sits firmly: **rational reasoning to find the equilibria ([[normal-form|Stages 1–2]]), evolutionary dynamics to judge which one wins and how fast (this lesson), mechanism design to rewrite payoffs so the equilibrium you want wins ([[what-is-mechanism-design|Stage 5]] onward), behavioural economics to correct for the rest ([[bounded-rationality|Stages 8–9]]).**

## @analogy
Picture a night-market street with a hundred stalls selling just two things: grilled skewers and bubble tea. Nobody has done market research; each owner copies whichever neighbour did best last month. In month one there are 20 tea stalls, they can't keep up with demand, and each earns more than a skewer stall — so next month several skewer stalls switch to tea. The more tea stalls, the fewer customers each gets; when tea reaches two thirds of the street the two kinds earn the same and the switching stops. **The street settles at 2/3 tea, 1/3 skewers.** No owner computed that ratio, yet it is the \(V/C\) of hawk–dove: tea (the “hawk”) earns less as its own kind multiplies, and stops where it ties with skewers (the “dove”).

Now a second street, where what is sold is **needed together**: a “light show” that can only be staged if at least 75 owners chip in. If it happens everyone earns 4; if not, contributors are out of pocket (0) while non-contributors earn their usual 3. Start with 60 willing owners: the show fails, contributors lose, fewer are willing next month — the street slides to nobody contributing. Start with 80: the show happens, contributors earn more, more join — the street climbs to everyone contributing. **A 20-person difference at the start, a different world at the end.** That is the stag-hunt threshold, and why a platform's cold start must “subsidize to the tipping point” rather than sprinkle money evenly.

A third street: three snacks, where A steals B's customers, B steals C's, and C steals A's. This street never has a mainstream; every few years the fashion rotates, like the lizards' colours. Ask “what is the equilibrium?”: one third each. Ask “what will it look like next month?”: “depends where on the loop it is now.” **The equilibrium exists, but the street is never at it** — the most useful gap between Nash equilibrium and evolutionary dynamics.

## @misconceptions
- **“Evolutionary game theory is for biology; people in the economy think.”** — All the theory needs is a mechanism by which successful strategies get copied more often, whether the copying is genetic, imitative or a matter of market survival. Nash's 1950 thesis already gave equilibrium a “mass action” reading; Friedman (1953) and Alchian (1950) made the selection argument for firms; Börgers and Sarin (1997) proved that basic reinforcement learning is the replicator dynamics in the limit. Thinking people also imitate — that is precisely how industry conventions spread.
- **“ESS is just another name for Nash equilibrium.”** — Every ESS is a symmetric Nash equilibrium, but not conversely. ESS adds a second condition: when a mutant ties the incumbent, the incumbent must do strictly better against the mutant than the mutant does against itself. Rock–paper–scissors' \((1/3, 1/3, 1/3)\) is Nash but not ESS and cycles forever; the stag hunt's 3/4 mixture is Nash but unstable and collapses at a touch. ESS is a stricter sieve, built around robustness.
- **“Evolution selects the equilibrium that is best for the population.”** — The opposite, often. In the prisoner's dilemma cooperators go extinct from any start; in the stag hunt, the stochastic-evolution results of Kandori–Mailath–Rob and Young (1993) show the long-run winner is the risk-dominant hare (3 each), not the payoff-dominant stag (4 each). Evolution selects what is hard to invade and has a large basin, not what is good for everyone — which is exactly why “group selection” has been controversial for sixty years.
- **“Given enough time, a population always converges to some equilibrium.”** — The replicator dynamics can fail to converge forever: rock–paper–scissors populations travel closed orbits (side-blotched lizards cycle over roughly five years), and an unfavourable perturbation makes them spiral outward. Hart and Mas-Colell (2003) proved that no learning rule in which each player uses only their own payoffs can converge to Nash in every game. Existence and reachability are different questions.
- **“The hawk–dove result means every animal plays hawk with probability 2/3.”** — A mixed ESS has two readings: each individual randomizes (hawk 2/3 of the time), or 2/3 of the population are pure hawks and 1/3 pure doves. In symmetric two-strategy games both give the same shares and the same stability, but they are not the same thing — real lizards and real firms are usually the latter (a polymorphic population), which is why mixed strategies sit more comfortably in the evolutionary frame than in the rational one of [[mixed-strategies|Stage 1.4]].

## @quiz
1. In a hawk–dove game the resource is worth \(V = 6\) and the cost of injury is \(C = 10\). What hawk share is evolutionarily stable?
   - [ ] 0.4
   - [x] 0.6
   - [ ] 0.5
   - [ ] 1 (all hawk)
   > The mixed ESS has hawk share **\(x^{*} = V/C = 6/10 = 0.6\)**. Check: \(f_H = (V - C)/2\cdot x + V(1 - x) = -2x + 6(1 - x)\) and \(f_D = (V/2)(1 - x) = 3(1 - x)\); setting them equal gives \(-2x + 6 - 6x = 3 - 3x\), so \(3 = 5x\) and \(x = 0.6\). All-hawk is an ESS only when \(V \ge C\).

2. In a symmetric game “everyone plays A” is a Nash equilibrium and \(E(B, A) = E(A, A)\). The extra condition for it to be an ESS is:
   - [ ] \(E(A, A) > E(B, B)\)
   - [ ] \(E(B, A) > E(A, B)\)
   - [x] \(E(A, B) > E(B, B)\)
   - [ ] None — a Nash equilibrium is automatically an ESS
   > When the mutant ties, the second condition decides: the incumbent A must do **strictly** better against the mutant B than B does against itself, i.e. **\(E(A, B) > E(B, B)\)**. Otherwise a small cluster of B-players lose nothing when they meet each other and slowly spread. That is the sieve ESS adds on top of Nash.

3. Stag hunt: hunting stag together pays 4 each, stag against hare pays 0, hare always pays 3. The stag-hunter share starts at 0.70. Where do the replicator dynamics take it?
   - [x] To 0 (all hare), because 0.70 is below the 3/4 threshold
   - [ ] To 1 (all stag), because stag's payoff of 4 beats hare's 3
   - [ ] It stays at 0.70, because that is already an equilibrium
   - [ ] To 3/4, because that is the mixed Nash equilibrium
   > \(f_{\text{Stag}} = 4x\) and \(f_{\text{Hare}} = 3\), so the threshold is \(x^{*} = 3/4\). At \(x = 0.70\), \(f_{\text{Stag}} = 2.8 < 3\): stag hunters are below average, their share falls, and it keeps falling to 0. **Basins decide the destination, not the size of the payoff**; 3/4 is an unstable rest point, and a population stays there only if it starts exactly on it.

4. Why does stochastic evolution (Kandori–Mailath–Rob 1993; Young 1993) select the risk-dominant rather than the payoff-dominant equilibrium in the long run?
   - [ ] Because the risk-dominant equilibrium has the higher long-run payoff
   - [x] Because escaping the risk-dominant equilibrium requires more simultaneous mutants, so the escape probability is a higher power of \(\varepsilon\)
   - [ ] Because the payoff-dominant equilibrium is not a Nash equilibrium
   - [ ] Because mutations are biased toward the safe strategy
   > Mutations are random and directionless. What matters is the **size of the basins**: in the 20-person stag hunt, flipping from all-hare into the stag basin needs 15 simultaneous mutants (probability of order \(\varepsilon^{15}\)), while falling from all-stag back needs only 5 (\(\varepsilon^{5}\)). As \(\varepsilon\) shrinks, the second becomes relatively far more likely, so the population spends almost all its time at the risk-dominant equilibrium with the bigger basin.

5. A founder is about to deploy an AI pricing agent, knowing competitors will too. What is evolutionary game theory's most direct warning?
   - [ ] The agents will converge to Nash equilibrium, so price at the equilibrium
   - [ ] The agents reason like rational players, so classical game theory suffices
   - [x] Multi-agent learning is itself an evolutionary dynamic that may converge, cycle or tacitly collude; run the dynamics in a sandbox before going live
   - [ ] With enough data the agents will find the price that is best for consumers
   > Börgers–Sarin (1997) showed basic reinforcement learning is the replicator dynamics in the limit; Hart–Mas-Colell (2003) showed uncoupled learning cannot converge to Nash in every game; Calvano et al. (2020) showed pricing algorithms learning tacit collusion. So **don't assume equilibrium, expect dynamics** — [[ai-agents-players|Stage 19.1]] develops this.

## @further
- [Maynard Smith & Price (1973), “The Logic of Animal Conflict”, Nature — the original ESS and hawk–dove paper](https://www.nature.com/articles/246015a0)
- [Stanford Encyclopedia of Philosophy: Evolutionary Game Theory — authoritative survey of ESS, replicator dynamics and economic applications](https://plato.stanford.edu/entries/game-evolutionary/)
- [Nowak (2006), “Five Rules for the Evolution of Cooperation”, Science — kin, direct and indirect reciprocity, networks and groups under one set of thresholds](https://www.science.org/doi/10.1126/science.1133755)
- [Sinervo & Lively (1996), “The rock–paper–scissors game and the evolution of alternative male strategies”, Nature — the side-blotched lizard cycle](https://www.nature.com/articles/380240a0)
- [Alchian (1950), “Uncertainty, Evolution, and Economic Theory”, Journal of Political Economy — the market as a selection environment](https://www.journals.uchicago.edu/doi/10.1086/256940)
