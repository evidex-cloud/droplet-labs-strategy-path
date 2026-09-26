---
id: commons-ostrom
prereqs: public-goods, folk-theorem
demo: commons-simulator
---

# The Tragedy of the Commons & Ostrom: How Communities Govern Themselves

## @hook
A pasture open to everyone: each herder gains by adding one more animal, everyone adds, and the pasture is destroyed. Hardin called this the **tragedy of the commons** in 1968 and declared there were only two exits — privatize, or regulate. Elinor Ostrom spent thirty years visiting Swiss alpine meadows, Japanese village forests, Spanish irrigation canals and Maine lobster grounds, and found that **a third road had been there all along**: users write their own rules, watch each other, punish in graduated steps, and keep the resource alive for centuries. From hundreds of cases she distilled eight design principles, and in 2009 became the first woman to win the economics Nobel. This lesson computes the tragedy as an n-player prisoner's dilemma, translates the eight principles into the language of repeated games, and uses them to design communities, open-source projects, shared infrastructure inside companies and DAOs — while being honest about where they fail.

## @intuition
In 1968 the biologist Garrett Hardin published a parable in Science. Picture a pasture open to all. Every herder does the same arithmetic: if I add one more animal, the money from selling it is entirely mine; the extra wear on the pasture is shared by everyone. The gain is 1, my share of the loss is 1/n. So every rational herder keeps adding animals until the pasture is ruined. Hardin named it the **tragedy of the commons**: freedom in a commons brings ruin to all.

You know this structure from [[prisoners-dilemma|Stage 2.1]]: it is the prisoner's dilemma with \(n\) players instead of two. [[public-goods|Stage 12.1]] introduced its twin — Olson's public goods and free riding. A public good is something nobody wants to pay to build; a commons is something everybody rushes to use; the mathematics is the same. Hardin's prescription was as bleak as Olson's: divide the pasture into private plots, or bring in a policeman — “mutual coercion, mutually agreed upon.”

Then a political scientist said: none of you has looked at a real pasture.

Elinor Ostrom began with groundwater basins in Los Angeles in the 1960s and spent three decades collecting cases of shared resources worldwide. The Swiss village of Törbel has had written rules for its alpine meadow since 1517, including one that says you may send up in summer only as many cows as you can feed through the winter. Thousands of Japanese villages have managed common forests (iriai) for centuries. The Water Tribunal of Valencia has met every Thursday outside the cathedral for roughly a thousand years to settle irrigation disputes. Philippine zanjera irrigation societies, Turkish fishermen at Alanya drawing lots for fishing spots, Maine's “lobster gangs” guarding their coast. No privatization, no state police, and the resource survives for centuries. Her 1990 book Governing the Commons asked: **what do the successes have in common, and what do the failures lack?** The answer was eight design principles. In 2009 they earned her the Nobel Prize.

This lesson does three things. First, it **computes** Hardin's parable: with an explicit yield function, we find how far the n-herder Nash equilibrium sits from the optimum and why more players means more waste. Second, it **explains why Ostrom was right** with the tools of this course: a commons is an n-player repeated prisoner's dilemma with observable actions, and each of the eight principles supplies a condition the folk theorem ([[folk-theorem|Stage 3.1]]) quietly assumes — boundaries make the players countable, monitoring makes defection visible, graduated sanctions make punishers willing to punish, communication coordinates everyone on the cooperative equilibrium. Third, it **applies** the framework today: Wikipedia and open source are knowledge commons, the atmosphere is the hardest commons, a company's shared GPU cluster is a small one, Reddit's subreddits are nested enterprises, and DAOs try to write the eight principles into code. And we stay honest: Ostrom's cases are small and homogeneous, nobody has solved a 190-player commons like the climate, and privatization and regulation genuinely work in many settings.

For founders and community builders, the eight principles are a checklist: what cannot be missing from a community, a shared resource or an open platform — and which missing piece will make it collapse.

**In this lesson we break it into six pieces:**

- **① Hardin's parable, computed: \(n\) herders, one yield curve, and rent dissipation**
- **② Ostrom's eight design principles: a case and a game-theoretic sentence for each**
- **③ Why self-governance works: the commons as an observable n-player repeated game**
- **④ Today's commons: knowledge, spectrum, the atmosphere and the commons inside platforms**
- **⑤ The founder's checklist: communities, shared clusters, open-source governance and DAOs**
- **⑥ Honest limits: scale, correlation, the cases where privatization wins, and the word “tragedy” itself**

## @mechanics
### ① Hardin's parable, computed: \(n\) herders, one yield curve, and rent dissipation

Write the parable as a game in the sense of [[normal-form|Stage 1.1]]. The players are \(n\) herders; each chooses how many animals \(g_i\) to graze; the pasture carries \(G = g_1 + \dots + g_n\). With few animals each eats well; with many they compete and each grows thin. The simplest yield function that captures this:

$$
\begin{aligned}
&Y(G) = 100G - G^{2}\\
&\text{Average output per animal} = Y/G = 100 - G
\end{aligned}
$$

Each herder's payoff is “my animals × the average output per animal”: \(\pi_i = g_i \cdot (100 - G)\).

**If all the herders were one person** (or could sign an enforceable contract), they would maximize total output: \(100 - 2G = 0\), so \(G^{*} = 50\) and **\(Y = 2500\)**. That is the collective optimum.

**If each herder acts alone**, herder \(i\) takes the others' total \(G_{-i}\) as given and maximizes \(g_i \cdot (100 - g_i - G_{-i})\), giving the best response \(g_i = (100 - G_{-i})/2\). In the symmetric Nash equilibrium \(g = (100 - (n-1)g)/2\), which solves to:

$$
g = \dfrac{100}{n+1}, \qquad G = \dfrac{100n}{n+1}
$$

A few values of \(n\):

- \(n = 1\): \(G = 50\), output 2500 (the optimum — one person does not cheat himself).
- \(n = 2\): \(G = 66.7\), output 2222.
- **\(n = 10\): \(G = 90.9\), output 827 — one third of the optimum.**
- \(n = 100\): \(G = 99\), output 98. The pasture is essentially gone.

Why? Adding an animal gives herder \(i\) a private marginal benefit of \(100 - G - g_i\) (the new animal's output, minus the weight his own animals lose); the marginal benefit to the whole pasture is \(100 - 2G\). The difference, \(-(G - g_i)\), is **everyone else's animals getting thinner** — a bill he never receives. The larger \(n\), the smaller his share \(g_i/G\), the less he cares. As \(n \to \infty\), \(G \to 100\) and output \(\to 0\).

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The yield curve Y = 100G − G²: collective optimum, n-player Nash, open access</text><line x1="70" y1="250" x2="610" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="70" y1="250" x2="70" y2="45" stroke="var(--line)" stroke-width="1.5"/><text x="610" y="270" text-anchor="end" font-size="11" fill="var(--muted)">Total animals G →</text><text x="40" y="50" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 40 50)">Total output Y →</text><text x="335" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">50</text><text x="494" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">80</text><text x="600" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">100</text><polyline points="70.0,250.0 91.2,220.5 112.4,193.4 133.6,168.8 154.8,146.6 176.0,126.9 197.2,109.7 218.4,94.9 239.6,82.6 260.8,72.8 282.0,65.4 303.2,60.5 324.4,58.0 345.6,58.0 366.8,60.5 388.0,65.4 409.2,72.8 430.4,82.6 451.6,94.9 472.8,109.7 494.0,126.9 515.2,146.6 536.4,168.8 557.6,193.4 578.8,220.5 600.0,250.0" fill="none" stroke="var(--orange)" stroke-width="2.5"/><line x1="70" y1="250" x2="600" y2="96.2" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="560" y="88" text-anchor="end" font-size="10.5" fill="var(--blue)">Total cost 20G (Gordon)</text><line x1="335" y1="250" x2="335" y2="57.7" stroke="var(--line)" stroke-width="1" stroke-dasharray="2 3"/><circle cx="335" cy="57.7" r="8" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/><text x="322" y="48" text-anchor="end" font-size="11" font-weight="700" fill="var(--green)">Optimum G* = 50, Y = 2500</text><circle cx="423.5" cy="79.1" r="7" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="437" y="76" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">n = 2 Nash: G = 66.7</text><circle cx="551.8" cy="186.4" r="8" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2.5"/><text x="540" y="210" text-anchor="end" font-size="11" font-weight="700" fill="var(--red)">n = 10 Nash: G = 90.9, Y = 827</text><circle cx="494" cy="126.9" r="7" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="482" y="150" text-anchor="end" font-size="10.5" fill="var(--blue)">Open access: G = 80, rent = 0</text></svg><figcaption>Four points on one yield curve: one owner stops at the peak; two herders overshoot it; ten eat two thirds of the output; and with a cost and open entry, entry continues until output meets the cost line — the rent is fully dissipated.</figcaption></figure>

Fourteen years before Hardin, the fisheries economist H. Scott Gordon (1954) had worked out a harsher version: not only do existing users over-graze, **as long as there is profit to be made, new users keep arriving.** Suppose each animal costs 20. The collective optimum maximizes \((100 - 20)G - G^{2}\), giving \(G = 40\) and a net rent of \(80 \cdot 40 - 1600 =\) **1600**. Under open access, as long as average output \(100 - G\) exceeds the cost 20, someone brings another animal, until \(100 - G = 20\), i.e. \(G = 80\). Total revenue is then \(80 \times 20 = 1600\) and total cost \(20 \times 80 = 1600\): **net rent is exactly zero.** The resource still exists, but every unit of value it could create has been eaten by the fact that too many people use it. This is **rent dissipation** — the skeleton of the 1992 Newfoundland cod collapse, the disappearance of the Aral Sea, and countless exhausted aquifers.

Hardin's two remedies follow. **Privatize**: cut the pasture into \(n\) plots; \(n\) becomes 1 and each owner stops at his own peak. **Regulate**: an outside authority sets quotas and sends enforcers — “mutual coercion, mutually agreed upon.” Both work where they fit. What Hardin missed was the third road, the one with the longest track record: **the users govern themselves.**

### ② Ostrom's eight design principles: a case and a game-theoretic sentence for each

Governing the Commons (1990) compared dozens of long-lived successes and failures and extracted eight “design principles” — not a recipe, Ostrom insisted, but features almost all successes share and almost all failures lack. Each with a case, then in the language of this course.

**1. Clearly defined boundaries.** Who may use the resource, and where it ends, must be explicit. Törbel's meadow is open only to villagers; Maine lobstermen cut the buoy lines of outsiders' traps. **Game theory: define the players first.** [[normal-form|Stage 1.1]] says every game begins by listing the players; a commons without boundaries has no fixed player set, Gordon's stream of entrants cannot be stopped, and rent dissipation is guaranteed.

**2. Congruence between rules and local conditions.** Appropriation rules must match the resource's regeneration and the local seasons and technology. Törbel's wintering rule ties summer grazing to the village's own hay; Valencia's rotations are designed around canal length and soil. **Game theory: the quota must sit near the peak of the yield curve, not at a number an outsider guessed.** This local knowledge is what a central planner cannot obtain — Hayek's knowledge problem, [[hayek-critique|Stage 13.3]].

**3. Collective-choice arrangements.** Most people affected by the rules can take part in changing them. Japanese village assemblies set the forest rules; the Valencia tribunal is staffed by síndics elected by the irrigators. **Game theory: legitimacy lowers enforcement costs.** People obey rules they helped write and report violators more readily; an imposed rule turns monitoring into “us against them.” The voting rules of [[voting-social-choice|Stage 12.3]] matter here.

**4. Monitoring.** Someone actively checks the resource and the users, and the monitors are the users themselves or accountable to them. At Alanya, once fishing spots are allotted by lot, each fisherman watches whether his turn at a good spot has been taken — monitoring is a free by-product. **Game theory: make defection visible.** The folk theorem ([[folk-theorem|Stage 3.1]]) quietly assumes defection can be detected; part ③ computes how much patience is needed when detection is only probabilistic.

**5. Graduated sanctions.** Penalties escalate: a warning or small fine the first time, heavier for repeats, exclusion only at the end. Ostrom found this in almost every success and was puzzled at first — would harsh punishment not deter better? **Game theory: punishment must pay for the punishers too, and it must tolerate mistakes.** Expelling a member costs the community as well; nobody will pay that price over a minor violation, so “always punish harshly” degrades into “never punish” — the threat is not credible ([[sequential-games|Stage 1.5]]). Add that monitoring is never error-free — recall tit for tat destroying itself under noise in [[tit-for-tat|Stage 3.2]] — and graduated sanctions give mistakes a cheap place to be corrected.

**6. Conflict-resolution mechanisms.** Users have rapid, low-cost access to a forum for disputes. The Valencia tribunal meets weekly, hears cases orally, and rules on the spot. **Game theory: rules are always ambiguous, and ambiguity gets read as “he defected first.”** Without cheap adjudication, every misunderstanding can trigger a punishment spiral.

**7. Minimal recognition of the right to organize.** External governments accept the users' right to devise their own rules and do not casually override them. Many Nepalese irrigation systems failed precisely after governments “took over and modernized” them: local rules were voided and nobody monitored the new ones. **Game theory: an institution is an equilibrium ([[institutions-equilibria|Stage 12.5]]), and equilibria need stable expectations.** If the rules may be cancelled from above at any moment, nobody invests in following them.

**8. Nested enterprises.** In larger systems, appropriation, monitoring, enforcement and conflict resolution are organized in nested layers: Spanish irrigation runs from farmer groups on one canal, to canal committees, to the basin-level tribunal. **Game theory: repeated games are real only in small groups, so large systems are built by nesting small groups.** Ostrom later called this polycentricity — it returns in part ④ with the climate.

In one sentence: **the eight principles are a construction plan for turning an n-player prisoner's dilemma into a repeated game that can sustain cooperation.**

### ③ Why self-governance works: the commons as an observable n-player repeated game

Run the pasture of part ① as a repeated game with the tools of [[folk-theorem|Stage 3.1]]. \(n = 10\); cooperation means 5 animals each (total 50, payoff 250 each); Nash is 9.09 each (payoff 82.6).

**How much does a unilateral defection earn?** With the other nine grazing 45, my best response is \((100 - 45)/2 = 27.5\) animals, paying \(27.5 \times (100 - 72.5) =\) **756** — 506 more than the 250 from keeping the agreement. One defection is worth three periods of cooperation.

**Can grim trigger hold?** After a defection everyone reverts to Nash forever and I earn 82.6 per period. Today's extra 506 must not exceed the present value of losing \((250 - 82.6) = 167.4\) every future period:

$$
506 \le \dfrac{\delta}{1-\delta} \times 167.4 \;\Longrightarrow\; \delta \ge 0.75
$$

Compare \(n = 2\): cooperation gives 1250 each, the best defection (37.5 animals) 1406, Nash 1111, so \(\delta \ge (1406 - 1250)/(1406 - 1111) =\) **0.53**. More players means a smaller share of the cooperative pie, a larger relative temptation, and more patience required — Olson's “small groups cooperate more easily” ([[public-goods|Stage 12.1]]) in repeated-game form.

Now add **imperfect monitoring**: a defection is detected only with probability \(p\). The expected future loss becomes \(p \cdot \delta/(1-\delta) \cdot 167.4\), and the condition becomes \(\delta/(1-\delta) \ge 3.02/p\):

- \(p = 1\): \(\delta \ge 0.75\)
- \(p = 0.5\): \(\delta \ge 0.86\)
- \(p = 0.2\): \(\delta \ge 0.94\)

Each halving of the detection probability pushes the required discount factor toward 1 — and in the real world \(\delta\) measures “how long you plan to keep living in this village,” which has a ceiling. So principle 4 is not optional: **without monitoring, the folk theorem simply does not operate.** Principles 1 (boundaries) and 7 (right to organize) work on the other side of the inequality, raising \(\delta\): only rules you cannot exit from, and that will not be voided from above, are worth sacrificing today's payoff for.

**Why are graduated sanctions more stable than harsh ones?** Grim trigger is the most deterrent strategy on paper, but it has two problems. First, the punishers' incentives: reverting to Nash forever means the punishers themselves drop from 250 to 82.6, for life; over one small violation nobody will do it, and the threat is not credible. Second, errors: with a 4% false-positive rate, ten herders generate roughly 0.4 wrongful accusations per period, and under grim trigger the whole community is in permanent punishment within a few periods. Graduated sanctions — small fine, large fine, temporary exclusion — keep each punishment cheap for the punishers and survivable for the wrongly accused, while repeat offenders face a steepening cost. In the demo, switch off “graduated” and watch errors turn rule-followers into defectors.

**Why does communication help?** [[cheap-talk|Stage 4.4]] showed that cheap talk carries nothing when interests conflict — but in a commons interests are **partly aligned**: everyone wants the pasture to survive, each just wants a little more of it. Then talk can coordinate everyone on one cooperative equilibrium (who grazes how many), make public pledges that turn violation into shame, and let each person see that the others intend to comply. Ostrom, Walker and Gardner's 1992 experiment “Covenants With and Without a Sword” tested this: subjects who could not communicate roughly reproduced rent dissipation; face-to-face communication raised efficiency sharply; and **communication plus the option to pay to punish others came close to the optimum.** Even talk without a sword beat nothing by a wide margin — face-to-face promises are sticky (the reciprocity of [[reciprocity-trust|Stage 9.2]]).

Read the failures the same way and each names its missing principle. Newfoundland cod: government quotas, but wrong stock estimates (2), no voice for fishermen (3), unmonitorable trawler catches (4); collapsed in 1992, still not recovered. The Aral Sea: irrigation dictated from Moscow — no boundaries, no local rules, no right to organize (1, 2, 7). Groundwater: invisible and unmeasured, the archetypal “no monitoring” commons.

### ④ Today's commons: knowledge, spectrum, the atmosphere and the commons inside platforms

A commons is not just grass and fish: any shared resource that is **subtractable** (my use leaves less for you) or **congestible** (more users make it worse for all) is one.

**Knowledge commons.** Late in her career Ostrom co-edited Understanding Knowledge as a Commons (2007) with Charlotte Hess, treating Wikipedia and open-source software as a new kind of commons — not subtractable (my reading leaves the page intact), but vulnerable to **pollution** (vandalism) and **free riding** ([[public-goods|Stage 12.1]]). In Wikipedia's governance all eight principles are visible: editing privileges and page protection (boundaries), the three-revert rule (congruence), community votes on policy (collective choice), every edit logged (monitoring), a ladder from warning to block (graduated sanctions), an Arbitration Committee (conflict resolution), projects nested by language (nesting). Open source has the same structure — maintainers, codes of conduct, foundations.

**Spectrum and orbits.** Radio spectrum is a congestible commons, and the FCC auctions of [[combinatorial-auctions|Stage 6.4]] are Hardin's first remedy — carving it into property rights. Low Earth orbit is heading toward tragedy: every satellite has a reason to launch, the debris is everyone's problem, and there is no boundary and no enforcement.

**The atmosphere: the hardest commons.** Climate is a game with \(n \approx 190\), weak monitoring (countries self-report emissions), no higher enforcer, free exit, and a low discount factor (four-year political terms). It fails almost every principle. Two camps deserve their strongest statement. **The global-treaty camp**: a tonne of carbon does the same damage wherever it is emitted, so only a global price or quota can prevent leakage (one country cuts, factories move to another); local action is eaten by free riders. **The polycentric camp** (Ostrom 2010): waiting for a treaty that 190 parties sign and enforce is waiting for something that has never happened; meanwhile cities, states, firms and industry coalitions can build real monitoring and reputation at their own scale and nest upward. Ostrom did not deny the need for global coordination; her claim was: **when there is no global enforcer, get small-scale repeated games running first.** Honestly, both camps' predictions are still being tested.

**Data and AI training corpora.** The internet's public text and code are a knowledge commons, and model training is large-scale appropriation: it does not subtract from the originals, but it can subtract from the **incentive to supply** (contributors stop when their work is absorbed for free) and from **quality** (generated content polluting the corpus). [[mechanism-design-for-ai|Stage 19.2]] discusses designing this into a data market.

**The commons inside platforms.** A platform's attention, trust and order are commons too: spam and harassment are “one more animal.” Reddit is a textbook nested enterprise: the site sets baseline rules, each subreddit has its own moderators, rules and sanction ladder, and disputes escalate to the site — principle 8 exactly. The reputation systems of [[reputation-systems|Stage 17.1]] are the platform automating principle 4.

### ⑤ The founder's checklist: communities, shared clusters, open-source governance and DAOs

**Designing a community.** Boundaries: invite-only or open registration? Invite-only satisfies principle 1 by construction but grows slowly; an open community must substitute something — identity verification, a paid tier, a privilege ladder for newcomers. Monitoring: public edit histories, inspectable reputation scores ([[reputation-systems|Stage 17.1]]). Graduated sanctions: warning → 24-hour mute → 7-day mute → ban, each step published; Stack Overflow's privilege ladder is a classic implementation. Conflict resolution: an appeals channel, even if only an inbox. Collective choice: let veteran users help revise the rules and watch reporting rates rise — the rules have become “ours.”

**Shared resources inside a company.** On-call rotations, shared test environments, cloud budgets and GPU clusters are all small commons. A numerical example: a 10-person team shares 60 GPU-hours per day, and each person's value from \(h\) hours is \(v(h) = 20h - h^{2}\). **Open queue**: everyone wants to run until marginal value is zero, i.e. 10 hours each; total demand \(100 > 60\), the queue congests, jobs get preempted, and throughput actually falls — the tragedy. **Quotas**: 6 hours each, total value \(10 \times (120 - 36) = 840\), optimal — as long as everyone's needs are identical. They are not: someone has a paper deadline and her value is \(32h - h^{2}\). Under quotas she gets 6 hours (value 156) and the total is \(156 + 9 \times 84 = 912\). **Internal pricing**: set a price \(p\) per GPU-hour and let each person run until marginal value equals \(p\). Solving \(9 \times (10 - p/2) + (16 - p/2) = 60\) gives \(p = 9.2\); the others use 5.4 hours each, the deadline person 11.4, total value roughly 944 — about 3.5% above quotas, with no approvals. **Ostrom-style**: quotas as the default, plus a public swap board for allotments (collective choice), a usage dashboard everyone sees (monitoring), and automatic deprioritization of over-quota jobs (graduated sanctions). It approximates pricing without an internal currency, and the team feels the rules are its own. Pricing needs an “internal market” culture, quotas are rigid, self-governance needs the team to stay small.

**Open-source governance and API limits.** A BDFL (benevolent dictator for life, as in early Python or Linux) is one person acting as the “higher authority” of principle 7 — efficient but fragile; a foundation (Apache, CNCF) hands decisions to committees, formalizing principles 3 and 8; a DAO writes the rules into code ([[dao-sybil|Stage 18.4]]). Real projects are hybrids: merge rights are the boundary, code review is monitoring, the code of conduct is the sanction ladder. And API rate limits are enclosure: API capacity is a congestible commons, a rate limit is a quota, usage-based pricing is privatization. When users ask why you throttle, the answer is the yield curve of part ①.

**DAOs: the eight principles in code, and which ones were left out.** [[consensus-as-game|Stages 18.1]] and 18.4 go deep; here is the mapping. Token ownership = boundary (1); a public ledger = free monitoring (4); staking and slashing = sanctions (5); token voting = collective choice (3). Three structural gaps remain. First, slashing is usually **all-or-nothing**, not graduated — one mistake forfeits the whole stake, exactly the non-enforcement-or-collateral-damage problem Ostrom warned about. Second, **exit is free**: sell the token and you are gone, which crushes \(\delta\); a Törbel herder cannot sell his village membership. Third, the boundary is a token rather than an identity, and Sybil attacks (one person playing many roles) hollow out principle 1.

The investing and startup discussion here is a way of thinking and a set of historical cases, not investment or legal advice.

### ⑥ Honest limits: scale, correlation, the cases where privatization wins, and the word “tragedy” itself

Ostrom was more cautious than her admirers. Four limits:

**Scale is unsolved.** Her cases are almost all groups of tens to hundreds who live in one place, have known each other for generations and share a culture — conditions that make \(\delta\) high, monitoring cheap and communication credible. Scale up to thousands of anonymous members who can leave at any time and every condition fails: that is the climate commons, and the “governance break” every online community hits between a thousand members and a million. Nesting (principle 8) is her proposed direction, but the game between layers is itself a fresh commons problem. In the demo, push \(n\) from 10 to 20 and watch monitoring costs eat the gains.

**The principles are correlations, not a recipe.** They were induced from successful cases, not randomized experiments: a community with principle 5 may succeed because graduated sanctions work, or because a community able to build them had other advantages. Cox, Arnold and Villamayor Tomás's 2010 review of 91 studies broadly supports the principles but finds counterexamples to every one.

**Privatization and state regulation really do work.** Costello, Gaines and Lynham (2008) compared records from more than ten thousand fisheries in Science and found that those managed with **individual transferable quotas** (ITQs — the total catch cut into tradable shares, essentially privatization) were roughly half as likely to collapse. Iceland and New Zealand recovered their fisheries on ITQs. The ozone layer was saved by a global treaty, the Montreal Protocol. Ostrom's contribution was never “self-governance is always better.” It was “**the toolbox holds more than two tools**,” and “which tool works depends on the resource and the group” — the institutional version of the Hayekian knowledge problem of [[hayek-critique|Stage 13.3]].

**The word “tragedy” has itself been criticized.** Historians point out that the “commons open to all” was rare: English commons had defined membership and stinting rules, and they disappeared mostly through enclosure, not overgrazing. Hardin conceded in 1991 that the title should have read “the tragedy of the **unmanaged** commons.” The essay's real subject was population control, and Hardin's later politics — anti-immigration, eugenicist — are widely condemned. None of this touches the mathematics, but a model can be borrowed to dress up bad policy. As a strategy designer you want the yield curve, not the rhetoric.

Hardin gave the problem its mathematics, Gordon its limiting form, Ostrom the third exit and its conditions. **Next time you see a commons being eaten, ask four questions: where is the boundary? who monitors? are the sanctions graduated? who wrote the rules?** The answers are usually why the tragedy happened — and where the repair begins.

## @analogy
Picture the shared balcony of an old apartment block, used by twenty households. Anyone can hang laundry or leave things there. Every household thinks “one more flowerpot won't matter,” and six months later the balcony is so cluttered nobody can use it. That is Hardin's commons.

The building manager's first instincts are two: divide the balcony into twenty cages with partitions (privatization); or post a sign saying “no storage, violators fined” and never enforce it (regulation without monitoring). The first works, but partitions are expensive and the cages are too small to dry a duvet; the sign is ignored within a month.

Ostrom would send you to the buildings that manage it well. The residents' group chat agreed the rules first (residents only; laundry yes, long-term storage no), and because everyone helped write them, everyone remembers them. The balcony is by the stairwell, so who left what is obvious and no guard is needed. The first time you leave junk, someone @-mentions you; the second time your things are moved to your door; only the third time does anyone call the manager. Disputes go to the floor representative and are settled on the spot. The management company recognizes the arrangement and does not overrule it with a sudden notice. And if the block has five balconies, each floor manages its own and the representative handles only what crosses floors.

Structurally this is the Swiss meadow and the Valencia tribunal: **boundaries, congruence, collective choice, monitoring, graduated sanctions, conflict resolution, the right to organize, nesting.** It works because twenty households will live together for years (high \(\delta\)), can see the balcony by looking up (cheap monitoring), and an @-mention is enough (cheap sanctions). Swap in two thousand units with yearly turnover and the rules will not hold — you will need gates, cameras and a management contract: more privatization, more regulation. Ostrom never claimed the small building's method could govern the world. Her claim was: in a small building, do not reach for only those two tools.

## @misconceptions
- **“The tragedy of the commons proves shared resources are doomed and only privatization can save them.”** — Hardin's model proves that a commons with **open access, no rules and no monitoring** is doomed. Ostrom's hundreds of cases show that a commons with boundaries, monitoring and graduated sanctions can last for centuries. Privatization is one of three workable institutions; it works best when the resource is divisible and fenceable (pastures, fishing quotas) and is often impossible when it moves or cannot be divided (the atmosphere, groundwater, knowledge).
- **“Ostrom proved that community self-governance beats governments and markets.”** — She never said that. Her claim was that the toolbox holds more than two tools, and that which one works depends on the resource and the group. Her cases are small, homogeneous groups with long shared histories, and she acknowledged that scale is unsolved. Costello and co-authors (2008) found that transferable quotas — a form of privatization — markedly reduce the probability of fishery collapse.
- **“Harsher punishment deters better, so one violation should mean expulsion.”** — Harsh punishment carries two costs. The punishers themselves bear the loss of expelling a member, so over a minor violation the threat is not credible (nobody will carry it out). And monitoring always makes mistakes, so harsh punishment turns wrongly accused rule-followers into defectors. Ostrom found graduated sanctions in almost every success: light for a first offense, heavier for repeats. They are cheap, credible and error-tolerant.
- **“If people can just sit down and talk, the commons problem solves itself.”** — Talk helps, conditionally. Cheap talk carries no information when interests are fully opposed ([[cheap-talk|Stage 4.4]]); in a commons interests are partly aligned, so talk can coordinate expectations and build commitments. But Ostrom, Walker and Gardner (1992) found that only “covenants with a sword” (communication plus the ability to sanction) came close to the optimum — and communication presupposes a group small enough to meet face to face. The 190 parties to the climate negotiations talk constantly; what they lack is monitoring and enforcement.
- **“DAOs implement Ostrom's principles in code, so on-chain governance is more reliable than traditional communities.”** — Against the eight principles, a DAO satisfies boundaries (tokens), monitoring (the ledger) and part of collective choice (voting), but typically lacks three things: sanctions are all-or-nothing slashing rather than graduated; exit is free (sell the token and leave), so the shadow of the future is faint; and the boundary is a token rather than an identity, so Sybil attacks defeat it. Writing a principle into code is not the same as satisfying the game-theoretic condition behind it.

## @quiz
1. Total pasture output is \(Y = 100G - G^{2}\), and each herder's payoff is his own animals times the average output per animal. When 10 herders each best-respond, what are the total herd and total output?
   - [ ] \(G = 50\), \(Y = 2500\)
   - [x] \(G \approx 90.9\), \(Y \approx 827\)
   - [ ] \(G = 100\), \(Y = 0\)
   - [ ] \(G = 80\), \(Y = 1600\)
   > The symmetric Nash equilibrium is \(g = 100/(n+1)\), \(G = 100n/(n+1)\). With \(n = 10\), \(G = 90.9\) and \(Y = 90.9 \times 9.1 \approx\) **827**, one third of the collective optimum of 2500. \(G = 50\) is the optimum; \(G = 100\) is the \(n \to \infty\) limit; \(G = 80\) is the open-access rent-dissipation point when each animal costs 20.

2. What does Gordon's (1954) “rent dissipation” mean?
   - [ ] The resource is harvested to extinction and the stock falls to zero
   - [ ] The government captures all of the rent the resource generates
   - [x] Under open access, entry continues until average revenue equals cost, so the net value the resource creates falls to zero
   - [ ] The price of the resource collapses because supply is too large
   > Under open access, users keep entering as long as average output exceeds cost; equilibrium is where average output \(=\) cost (in the example, \(100 - G = 20\), so \(G = 80\)). Total revenue 1600 equals total cost 1600 and **net rent is zero**. The resource may still exist, but all the value it could create has been consumed by the fact that too many people are using it.

3. In the 10-herder pasture, grim trigger sustains cooperation if \(\delta \ge 0.75\). If a defection is detected only 50% of the time, roughly what discount factor is required?
   - [ ] 0.375 — half the monitoring, half the requirement
   - [ ] Still 0.75 — monitoring does not change the equilibrium condition
   - [x] About 0.86 — the expected loss is halved, so a heavier future is needed to compensate
   - [ ] 1.0 — cooperation is impossible under imperfect monitoring
   > The condition becomes \(p \cdot \delta/(1-\delta) \cdot 167.4 \ge 506\), i.e. \(\delta/(1-\delta) \ge 3.02/p\). With \(p = 0.5\), \(\delta/(1-\delta) \ge 6.05\), so \(\delta \ge\) **0.86**. Each halving of the detection probability pushes the required patience toward 1 (\(p = 0.2\) already needs 0.94). That is why Ostrom's principle 4, monitoring, is not optional.

4. Ostrom found that successful self-governing communities almost always use graduated sanctions rather than expulsion for a first offense. What is the core game-theoretic reason?
   - [x] Harsh sanctions cost the punishers too and monitoring makes mistakes, so harsh punishment is either non-credible or hits rule-followers; graduated sanctions are cheap, credible and error-tolerant
   - [ ] Community members know each other and are too embarrassed to punish harshly
   - [ ] Graduated sanctions let violators pay several fines, raising the community's income
   - [ ] Harsh sanctions are illegal and communities have no authority to impose them
   > Expelling a member is a loss for the community as well, so over a small violation nobody carries out the threat and it is not credible ([[sequential-games|Stage 1.5]]); add the false-positive rate of any monitoring and all-or-nothing punishment turns wrongly accused followers into defectors (the noisy retaliation spiral of [[tit-for-tat|Stage 3.2]]). **Graduated sanctions keep each punishment cheap for the punishers and survivable for the punished, while repeat offenders face a steepening cost.**

5. A 10-person team shares 60 GPU-hours per day; each person's value is \(v(h) = 20h - h^{2}\), except one person on a deadline whose value is \(32h - h^{2}\). Which statement is correct?
   - [ ] An open queue is most efficient, because the person with the highest need naturally uses the most
   - [ ] A fixed quota of 6 hours each is already optimal; no adjustment can raise total value
   - [x] Internal pricing (\(p \approx 9.2\)) gives the deadline person about 11.4 hours and the others about 5.4 each, for a higher total value than the fixed quota
   - [ ] Privatization (a fixed, transferable 6 hours each) produces the same outcome as an open queue
   > In an open queue total demand is \(100 > 60\) and congestion cuts throughput — the tragedy. Fixed quotas yield 912 but give identical amounts to people with different values. An internal price \(p = 9.2\) lets each person run until marginal value equals \(p\): 11.4 hours for the deadline person, 5.4 for the others, total roughly **944**, above the quota outcome. Transferable quotas would reach the same allocation — that is the logic of ITQs, and nothing like an open queue.

## @further
- [Garrett Hardin (1968), “The Tragedy of the Commons”, Science 162 — the original essay (note that its real subject is population)](https://www.science.org/doi/10.1126/science.162.3859.1243)
- [Nobel Prize: Elinor Ostrom 2009 — citation and biography](https://www.nobelprize.org/prizes/economic-sciences/2009/ostrom/facts/)
- [Elinor Ostrom's Nobel lecture, “Beyond Markets and States: Polycentric Governance of Complex Economic Systems” (2009)](https://www.nobelprize.org/prizes/economic-sciences/2009/ostrom/lecture/)
- [Ostrom, Walker & Gardner (1992), “Covenants With and Without a Sword: Self-Governance Is Possible”, American Political Science Review — the lab evidence on communication and sanctions](https://www.jstor.org/stable/1964229)
- [Costello, Gaines & Lynham (2008), “Can Catch Shares Prevent Fisheries Collapse?”, Science — the evidence that transferable quotas (privatization) work](https://www.science.org/doi/10.1126/science.1159478)
