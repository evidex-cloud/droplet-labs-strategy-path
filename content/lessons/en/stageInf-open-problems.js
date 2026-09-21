export default {
  id: "open-problems",
  stage: "∞",
  order: 1,
  title: "Open Problems & Frontiers: Robust Mechanisms, Behavioral Design & AI–AI Equilibria",
  difficulty: "infinity",
  prereqs: ["entrepreneur-as-designer", "behavioral-mechanism-design", "ai-agents-players", "replication-limits"],

  oneLiner:
    "After nineteen stages you hold a set of theorems, a design craft and a catalogue of biases. This lesson turns them over and looks at the back: **which questions these three disciplines still cannot answer**. Which equilibrium gets played when there are several; what the optimal auction for two items looks like; whether there is one theory behind the list of biases; what “equilibrium” even means between two learning algorithms. None of these is a homework exercise. Each is an unwritten paper, or a product nobody has built. The lesson is written honestly: what is known, to what precision, and who proved it; what is unknown, and which assumption it is stuck on; and which “open problems” are really impossibility theorems in disguise. You leave with a map of the frontier and the entrance to Stage ∞.2: **every open problem is a tool that does not exist yet.**",

  intuition: `
A course usually ends with a review. This one does the opposite: **it turns every piece of the course over and looks at the unfinished edge on the back.**

Start with an example you can verify by hand. Stage 6.3 taught Myerson's 1981 optimal auction: one item, a known distribution, write the virtual value ψ(v) = v − (1 − F(v))/f(v), set a reserve, done. Now sell **two** items. The buyer has a value for each, independent and uniform on [0, 1]. Separately, at 0.5 each: expected revenue 0.25 + 0.25 = 0.500. As a bundle, at one price of about 0.816: about 0.544. Cleverer still, a menu — either item alone at 0.667, or both together at 0.862: about 0.549. But **the optimal two-item auction in general** — correlated values, other distributions, several buyers — has no formula after forty years. In 2017 Daskalakis, Deckelbaum and Tzamos proved the optimal mechanism can require **infinitely many menu entries** and randomized allocations, and that revenue can jump when the distribution moves a hair.

This is not an isolated case. This lesson lists a couple of dozen problems like it:

- **The back of game theory**: no accepted theory of **which** equilibrium gets played (Stage 2.2, Stage 13.1); descriptive fits for how deeply people reason, not a theory (Stage 9.3); no settled meaning of “equilibrium” between two learning algorithms (Stage 19.1).
- **The back of mechanism design**: no general optimal auction for several items; no mechanism robust to distributions, beliefs and rationality at once (Stage 13.2); no way to stop Sybils without identity (Stage 18.4); and when participants **learn your mechanism**, no clarity on whether you designed a mechanism or entered a game between two learning systems (Stage 19.3).
- **The back of behavioral economics**: whether a hundred “biases” fit one theory; which effects survive at scale (Stage 9.5); and what “better for the user” means when preferences are constructed by the frame (Stage 9.4).

Why should a founder read a list of unsolved problems? Because **every open problem is a tool that does not exist yet**: a robust multi-product pricing engine, Sybil-resistant public-goods funding, a behavioral welfare metric a product team could use, a collusion audit for pricing bots. Scholars see problems to own, founders see unbuilt products, investors see who is solving what and when. Stage ∞.2 turns the list into entry points; Stage ∞.3 has you build one.

First, the discipline. Frontier surveys fail by overstating what is known or mystifying what is not. This lesson follows Stage 0.4: **for each problem, state the strongest known result and who proved it; name the assumption it is stuck on; then judge whether it is unsolved, partly solved, being solved now, or an impossibility theorem in costume.** The last category matters most: Arrow, Gibbard–Satterthwaite and Myerson–Satterthwaite (Stages 5.4 and 5.5) were all once treated as hard problems, until someone proved there was nothing to solve. Against an impossibility theorem the right move is to **design around it**.

**In this lesson we break it into five pieces:**

- **① Six open problems in game theory: from “which equilibrium” to games played in language**
- **② Seven open problems in mechanism design: many items, robustness, dynamics, no identity, computation, learners and privacy**
- **③ Six open problems in behavioral economics: one theory, replication, welfare, high stakes, market aggregation and machine biases**
- **④ Five frontiers that cut across the lenses: AI–AI equilibria, cheap identity, civilization-scale markets, design ethics and the knowledge problem**
- **⑤ How open problems become opportunities: a missing tool, a problem you can own, an impossibility theorem**
`,

  mechanics: `
### ① Six open problems in game theory: from “which equilibrium” to games played in language

**Problem 1: equilibrium selection.** Nash (1950) proved an equilibrium exists, not which one gets played. The stag hunt of Stage 2.4 is the smallest example: both hunt stag, 4 each; both hunt hare, 3 each; one of each, the stag hunter gets 0 and the hare hunter 3. (Stag, Stag) is payoff dominant, (Hare, Hare) safer. Harsanyi and Selten (1988) proposed **risk dominance**: compare the products of the losses from deviating unilaterally out of each equilibrium. Leaving (Stag, Stag) costs each 4 − 3 = 1, product 1; leaving (Hare, Hare) costs each 3 − 0 = 3, product 9. The larger product holds players more tightly: hare is risk dominant. Stochastic stability (Stage 3.5; Kandori, Mailath and Rob 1993; Young 1993) proves that noisy evolutionary dynamics spend almost all of the long run at the risk-dominant equilibrium. Experiments (Stage 13.1) roughly agree: subjects start with stag and drift toward hare. **Unknown**: an accepted selection theory for general games. **Blocking assumption**: selection depends on how players form beliefs about each other — the step game theory deliberately does not model.

**Problem 2: epistemic foundations and the depth of reasoning.** Level-k and quantal response (Stage 9.3) fit beauty-contest data well — people stop at one to two steps. But they are **descriptive fits, not a theory**: k is estimated, not derived from costs, time or the game's structure. Costa-Gomes, Crawford and Broseta (2001) tracked which payoff cells subjects looked at, trying to anchor k in a cognitive process; it is still descriptive. **Unknown**: a theory predicting “how many steps will people think in this game.” Stage 19.1 makes this urgent: an algorithm can reason to the bottom, the human facing it will not, and “how many steps does my opponent take” becomes a parameter with no theory to fill it in.

**Problem 3: learning in general-sum games.** In zero-sum games no-regret learning (Hannan 1957; Freund and Schapire 1997) converges to the minimax value — why Libratus and Pluribus work. In **general-sum** games it does not: Daskalakis, Goldberg and Papadimitriou (2009) proved computing a Nash equilibrium is PPAD-complete (Stage 13.1), so no natural learning process can be expected to reach one. Weaker targets are known: no-regret dynamics converge to **coarse correlated equilibria** (CCE), and Hart and Mas-Colell's (2000) no-internal-regret dynamics to **correlated equilibria** (CE), both Aumann's 1974 concepts. **Unknown**: the set of correlated equilibria is usually large, and **which one** they land on depends on algorithm details, learning rates and initialization — the academic root of Stage 19.1's finding that algorithmic collusion is version-sensitive. Nor is it settled what “equilibrium” means for learning agents: the limit of the trajectory, its time average, or a cycle.

**Problem 4: dynamic games with private monitoring.** The folk theorem of Stage 3.1 assumes everyone sees what everyone did. In real cartels (Stage 3.4) and employment (Stage 4.5) you see only a noisy private signal: did my rival cut price, or did demand fall? Kandori (2002) and Mailath–Samuelson (2006) call this **private monitoring**. Sugaya (2022, Econometrica) proved a rather general folk theorem for it, but the construction is so intricate that no firm could execute the strategies. **Blocking assumption**: public monitoring. A platform's trust system (Stage 17.1) tries to manufacture it — unsolved in theory, brute-forced in engineering.

**Problem 5: games with language.** Crawford and Sobel's 1982 cheap talk (Stage 4.4) proves that the greater the conflict of interest, the coarser the information that can be transmitted — equilibria are finitely many intervals. Real negotiation, hiring and diplomacy use **rich natural language**, and theory has almost no tools for a message space that is the whole language — exactly where LLM agents live (Cicero in Stage 19.1, hypernudges in Stage 19.5). **Unknown**: does richness enlarge or shrink credible communication? Finer signals, but cheaper lies.

**Problem 6: unifying cooperative and non-cooperative theory.** Nash's 1953 “Nash program” (Stage 14.1) hoped to implement every cooperative solution concept — the core, the Shapley value — as the equilibrium of a non-cooperative game. Rubinstein did it for bargaining in 1982 (Stage 2.5); Pérez-Castrillo and Wettstein (2001) did it for the Shapley value. **Unfinished**: coalitions with **externalities**, where a coalition's worth depends on how outsiders coalesce — exactly the situation of OPEC and mining pools (Stage 15.6). Neither an agreed solution concept nor an implementation exists.

### ② Seven open problems in mechanism design: many items, robustness, dynamics, no identity, computation, learners and privacy

**Problem 7: optimal multi-item auctions.** Recall: two independent uniform [0, 1] items sell separately for 0.500, bundled for about 0.544, and through the menu “either alone at 0.667 or both at 0.862” for about 0.549. Two lessons: **the optimal mechanism is a menu, not a price** (the screening idea of Stage 4.3), and **simple mechanisms lose little** — separate selling is only about 9% below optimal. The “simple versus optimal” program made the second a theorem. Hart and Nisan (2012 conference, 2017 journal) showed that for two independent items, separate selling earns at least half the optimum. Babaioff, Immorlica, Lucier and Weinberg (2014) showed that for any number of independent items and one additive buyer, “the better of separate selling and the grand bundle” guarantees at least 1/6 of the optimum, regardless of the number of items. With **correlated** values Hart and Nisan proved the gap can be infinite, and Daskalakis et al. (2017) proved the optimum may need infinitely many menu entries and randomization. **Blocking assumption**: one-dimensional types. Myerson's technique — virtual values, incentive compatibility as monotonicity — needs the type to be one number. With two or more, the incentive constraints become partial differential equations with only scattered solved cases.

**Problem 8: robustness to distributions, beliefs and rationality at once.** Wilson (1987) criticized the field's reliance on common knowledge of the distribution (the **Wilson doctrine**, Stage 5.2). Three frontiers relax one thing each:

- Robust to the **distribution**: Bulow and Klemperer (1996) proved that with one item and n symmetric bidders, a second-price auction **with no reserve but one extra bidder** beats the optimal auction with n bidders. Hartline and Roughgarden's prior-independent design (2009; Stage 6.3) made this systematic; Dhangwatnotai, Roughgarden and Yan (2015) showed that one bidder's value used as the reserve for the others guarantees half of optimal revenue.
- Robust to **beliefs**: Bergemann and Morris (2005; Stage 13.2) proved that implementing under **all** higher-order beliefs often forces ex post incentive compatibility, paid for in efficiency or revenue.
- Robust to **rationality**: the behavioral mechanism design of Stage 13.2 asks that the mechanism survive level-k reasoning, loss aversion, or plain noise.

**Unknown**: what is achievable when all three are demanded **simultaneously**. Only one direction is known: the more you demand, the more the survivors look like a simple posted price. A “robust revelation principle” may arrive before 2030.

<figure><svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif" font-size="10.5"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The robustness ladder: the less the designer assumes, the weaker the known guarantee</text><g stroke="var(--line)" stroke-width="1.5"><line x1="150" y1="290" x2="150" y2="45"/><line x1="150" y1="290" x2="610" y2="290"/></g><g stroke="var(--line)" stroke-dasharray="3 3"><line x1="150" y1="80" x2="610" y2="80"/><line x1="150" y1="164" x2="610" y2="164"/></g><g fill="var(--muted)"><text x="610" y="310" text-anchor="end">Knowledge the designer assumes → (from most to least)</text><text x="30" y="60">Guaranteed share</text><text x="30" y="74">of optimal revenue</text><text x="140" y="84" text-anchor="end">100%</text><text x="140" y="168" text-anchor="end">50%</text><text x="140" y="252" text-anchor="end">≈0%</text><text x="160" y="48" font-size="9.5">* one item, symmetric bidders; fails with several items</text></g><g fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.5"><rect x="170" y="80" width="70" height="210"/><rect x="270" y="80" width="70" height="210"/></g><g fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="1.5"><rect x="370" y="164" width="70" height="126"/><rect x="470" y="200" width="70" height="90" stroke-dasharray="4 3"/></g><rect x="570" y="80" width="34" height="210" fill="var(--red-soft)" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="4 3"/><g text-anchor="middle" font-weight="700"><text x="205" y="70" fill="var(--green)">100%</text><text x="305" y="70" fill="var(--green)">100%*</text><text x="405" y="154" fill="var(--orange-ink)">≥ 50%</text><text x="505" y="190" fill="var(--orange-ink)">≥ 1/6</text><text x="587" y="70" fill="var(--red)">?</text></g><g text-anchor="middle" font-size="9.5"><text x="205" y="180" fill="var(--green)">Myerson 1981</text><text x="305" y="180" fill="var(--green)">Bulow–Klemperer 1996</text><text x="405" y="230" fill="var(--orange-ink)">Prior-independent 2015</text><text x="505" y="250" fill="var(--orange-ink)">Simple vs optimal 2014</text><text x="587" y="185" fill="var(--red)" transform="rotate(-90 587 185)">dist. + beliefs + rationality</text></g><g text-anchor="middle" fill="var(--ink)" font-size="10"><text x="205" y="305">Known distribution</text><text x="305" y="305">One extra bidder</text><text x="405" y="305">A single sample</text><text x="505" y="305">Several items</text><text x="587" y="305">All three</text></g></svg><figcaption>The robustness ladder. Left to right the designer assumes less: a known distribution (Myerson, 100%) → one extra bidder instead (Bulow–Klemperer, still 100%) → a single sample (≥ 50%) → several items through a simple menu (≥ 1/6, one additive buyer) → robust to distribution, beliefs and rationality at once (?). Green: theorems; teal: constant guarantees; red dashed: open.</figcaption></figure>

**Problem 9: dynamic mechanism design.** The contracts of Stage 10.1 are one-shot, but in real employment, subscriptions and cloud contracts information **arrives over time**: the employee learns her ability, the customer his usage. Pavan, Segal and Toikka (2014) characterized dynamic incentive compatibility in general and showed that optimal distortions typically shrink over time. **Unknown**: **simple, interpretable dynamic mechanisms that fit in a contract**. The known optima condition on the entire history; no company could run one.

**Problem 10: mechanism design without identity.** VCG, quadratic voting and quadratic funding all assume one person, one vote, one type (Stage 18.4). Yokoo, Sakurai and Matsubara (2004) proved that in combinatorial auctions **no** mechanism is both efficient and false-name-proof — an impossibility theorem. Quadratic funding degrades to linear funding under Sybils. **Blocking assumption**: free identity. Designing around it means making identity expensive or giving up efficiency (Stage 18.2's pairwise-bounded quadratic funding); nobody has priced the trade-off.

**Problem 11: the limits of computation and communication.** Hurwicz (1960, 1972; Stage 13.3) asked how much information must flow to implement an allocation; Mount and Reiter (1974) proved the competitive equilibrium's message space is minimal. Today's version: a combinatorial auction (Stage 6.4) with 30 items has about a billion bundles, and Nisan and Segal (2006) proved any efficient mechanism needs exponential communication in the worst case. **Roughgarden's 2015 “price of anarchy” program** changed the question: how much of the optimum can a simple mechanism guarantee in its worst equilibrium? In simultaneous first-price auctions with unit-demand-like bidders, every coarse correlated equilibrium achieves at least about 63% (1 − 1/e) of optimal welfare (Syrgkanis and Tardos 2013). **Unknown**: the joint frontier of communication, computation and incentives.

**Problem 12: mechanisms for participants who learn the mechanism.** Ad-auction bidders (Stage 19.3) are autobidders adjusting round by round with no-regret algorithms. Braverman, Mao, Schneider and Weinberg (2018) asked how to sell to a no-regret buyer; the answer is unsettling. If the buyer runs the most common “mean-based” no-regret algorithms — multiplicative weights and its relatives, which lean toward historically good bids and so leave an exploitable pattern — the seller can extract the **entire surplus**. There also exist no-regret algorithms that leave no such pattern, against which the seller can do no better than Myerson revenue. **This is no longer mechanism design but a game between two learning systems** — the platform learns reserves, the buyer learns bids, and each learning rate is a strategy. **Unknown**: the equilibrium concept for such games (Problem 3 again) and what “incentive compatible for a learner” even means. Stage 19.1 and Stage 19.3 meet here.

**Problem 13: privacy as a design constraint.** The revelation principle (Stage 5.2) asks participants to **report** their types, and a report leaks: your value for a drug reveals your illness. McSherry and Talwar (2007) proved that differentially private mechanisms — insensitive to any one report — are automatically approximately incentive compatible, because lying barely changes the outcome. Pai and Roth (2013) noted the flip side: **it barely responds to your truth either**, and efficiency falls. **Unknown**: the three-way frontier between privacy, efficiency and incentives. Data-market pricing (Stage 19.2) is stuck exactly here.

### ③ Six open problems in behavioral economics: one theory, replication, welfare, high stakes, market aggregation and machine biases

**Problem 14: one theory, or a list.** Stage 8 taught a dozen biases; Stage 9.5 admitted they form a list, not a theory. Four candidates compete to unify them:

- **Rational inattention** (Sims 2003; Gabaix 2014, and his 2019 handbook chapter on “behavioral inattention”): attention is costly, so each variable gets an attention weight m ∈ [0, 1]; anchoring and tax salience both become m < 1.
- **Endogenous reference points** (Kőszegi and Rabin 2006): the reference point is not the status quo but the **expectation**, and loss aversion wraps around expectations.
- **Efficient coding and perceptual models** (Woodford 2020): the brain represents magnitudes with limited precision, as in vision, so probability weighting is a by-product of optimal coding under limited bandwidth.
- **Cognitive noise** (Enke and Graeber 2023): people's uncertainty about their own judgments is measurable and many biases vary with it — biases as predictable outputs of **noisy Bayesian computation**, the Griffiths–Tenenbaum line.

**Known**: each explains a patch. **Unknown**: four theories, four faces of one, or not to be unified at all. This is the most serious answer to the Chicago critique (Stage 13.4) that a list is not a science.

**Problem 15: replication and effect sizes at scale.** DellaVigna and Linos (2022) compared 126 RCTs run by two U.S. government “nudge units” with nudge studies published in academic journals: **the academic papers averaged about 8.7 percentage points; the government implementations averaged about 1.4** — publication bias, sample selection and what List (2022) calls the voltage drop. **Unknown**: a science of which effects survive scaling — defaults (Stage 9.4) usually do, social-norm messages sometimes, loss framing often not. This decides which A/B results from Stage 16.4 to trust.

**Problem 16: the welfare standard.** Critics of nudging (Stage 9.4) ask whose preferences define “better for the user” when the frame constructs them. Bernheim and Rangel (2009) proposed **behavioral welfare economics**: respect only choices consistent across **all** frames and suspend judgment on the rest — a partial order, not an answer. **Unknown**: a behavioral welfare metric a product team could actually compute — one that separates “the user wants this” from “the user was designed to want this.” It sits at the center of Stage 13.5 and the hypernudge debate of Stage 19.5.

**Problem 17: behavioral game theory outside the lab.** Level-k and social preferences were measured with stakes of a few dollars. Do they survive **high-stakes, experienced, repeated** field settings — FCC spectrum auctions (Stage 15.2), M&A, executive pay? List found the endowment effect fades with trading experience; but ultimatum rejections persisted at stakes of three months' wages. **Unknown**: a map of which biases decay with experience and stakes and which do not.

**Problem 18: behavioral market equilibrium.** Does the market compete a bias away, as Chicago argued (Stage 13.4)? **One of the few theorems**: Gabaix and Laibson (2006) showed that when some consumers do not notice “shrouded attributes” — the hotel minibar, the printer cartridge — competition does **not** reveal them. Sophisticated consumers dodge the add-ons, naive ones subsidize them, and no firm has an incentive to educate the market. **Unknown**: the general theory. Which biases do markets eliminate and which amplify? It is the central question of Stage 17.5's behavioral pricing.

**Problem 19: the behavioral economics of machines.** Stage 19.4 showed that LLMs reproduce anchoring and framing effects. But **are these “biases” stable objects?** Change one line of the prompt and an effect may vanish; the next version may flip it. **Unknown**: whether there is an “AI behavioral economics” — reproducible, version-stable regularities of machine decision-making. If not, using LLMs as experimental subjects (the “silicon samples” of Stage 19.4) must be rethought.

### ④ Five frontiers that cut across the lenses: AI–AI equilibria, cheap identity, civilization-scale markets, design ethics and the knowledge problem

**Frontier A: AI–AI equilibria and automated mechanism design.** First, when humans and agents share a market (Stage 19.1), there is no theory of how level-k and deep reasoning adapt to each other. Second, **machines designing mechanisms**: Conitzer and Sandholm (2002) posed mechanism design as an optimization problem and proved its complexity; the RegretNet of Dütting, Feng, Narasimhan, Parkes and Ravindranath (2019) searched for multi-item auctions with neural networks, **rediscovered** revenue near 0.549 for two uniform items, and gave numerical answers where theory has none. Two new problems follow: can a neural network's mechanism **be interpreted** (could you write it into terms of service?) and is it **robust to distribution shift**? Third, Stage 19.2 frames alignment as principal–agent — but when the agent can rewrite its own objective, does the revelation principle still hold?

**Frontier B: institutions for cheap identity and cheap talk.** The Sybil attacks of Stage 18.4 and the synthetic content of Stage 19.5 point at one fact: when a “person” and a plausible message both cost nearly nothing, every mechanism built on one-person-one-vote or on costly talk fails at once. **Three replacements**: move the cost elsewhere (stake, compute), verify relationships instead of individuals (social graphs — Ostrom's “clear boundaries,” Stage 12.2), or abandon identity and price behavior directly. No theory yet ranks the three on cost, efficiency and inclusion.

**Frontier C: market design at civilizational scale.** Roth's principles — thickness, congestion, safety (Stage 7.4) — remain undelivered in several places: who enforces a carbon market (Stage 12.2); no country had a pandemic supply-chain mechanism of “options in advance, priority in the crisis” in 2020; how spectrum and orbit rights (Stage 15.2) extend into space; how a compute market (Stage 19.3) stays thick when a few firms' long-term contracts slice it up. **The common blocker**: no enforcer, while every theorem assumes one.

**Frontier D: design ethics as a research program.** Stage 13.5 drew the line between help and manipulation; Susser, Roessler and Nissenbaum (2019) defined online manipulation as **hidden influence that exploits decision-making vulnerabilities and bypasses a person's rational capacities** — an operational definition. The EU's Digital Services Act (2022) banning dark patterns and the U.S. FTC's 2022 report provide **natural experiments**: after a ban, how much does conversion fall and user welfare (Problem 16) rise?

**Frontier E: the knowledge problem in the AI era.** Hayek (1945; Stage 13.3) argued that dispersed, tacit, local knowledge cannot be centralized, so prices beat plans; mechanism design replied with the revelation principle — pay people to say what they know. Now **the cost of elicitation has collapsed**: an LLM can interview a million people, read every contract, estimate every type. Does this change the conclusion? One side says the knowledge does not exist before it is used — the entrepreneur creates it in the act of discovery — so no elicitation can pull it out; the other says most “tacit knowledge” is simply knowledge nobody asked for. It is **a question you could run an experiment on**, and nobody has.

### ⑤ How open problems become opportunities: a missing tool, a problem you can own, an impossibility theorem

Lay the problems out as a table and every row can be read three ways.

**Reading one: a tool that does not exist.** Problem 7 is “a robust pricing engine for several products” — today's SaaS pricing tools are crude one-dimensional screening (Stage 4.3). Problem 10 is “Sybil-resistant public-goods funding” — Gitcoin runs on heuristic patches. Problem 12 is “a collusion audit for pricing bots.” Problem 16 is “a usable behavioral welfare metric,” Problem 19's other face “a calibrated-trust interface” (Stage 19.4). **They do not exist because a piece of theory is missing, not because nobody thought of them** — so whoever builds one does some research along the way, and the result has a moat for the same reason.

**Reading two: a research problem you can own.** A problem is “ownable” when it has a strongest known result, an identified blocking assumption, and a minimal example you can construct. Problems 3, 14 and 15 all qualify. The method is the five-step modeling of Stage 16.1, then the question “which assumption did the known result use, and what happens without it?”

**Reading three: an impossibility theorem in disguise.** False-name-proofness versus efficiency in Problem 10, privacy versus efficiency in Problem 13, “robust to everything” versus “revenue-optimal” in Problem 8 — very likely three impossibility theorems not yet proved. The right move is to **design around**: accept one constraint and maximize the rest. Arrow did not stop voting systems improving (Stage 12.3); Myerson–Satterthwaite did not stop trading platforms flourishing (Stage 5.5). They only say where not to dig.

A founder's worked example combining all three. You are building a three-module SaaS product; customers value the modules differently, and the values are probably correlated. Theory (Problem 7) says the optimal menu may be complicated, but “the better of separate and bundled” guarantees a substantial share of optimal revenue — at least 1/6 for one additive buyer, usually far more. A RegretNet-style tool (Frontier A) could find a better menu in your data, but you could not explain it or trust it under distribution shift (Problem 8); decoy-pricing effects often shrink at scale (Problem 15). So: **ship a three-entry menu (two singles and a bundle), leave randomization and infinite menus to the papers, and run your own experiment (Stage 16.4) to measure your own voltage drop.** That is building on the frontier.

The assignment, and the bridge to Stage ∞.2: **pick one problem from the demo's map, write it as a game or a mechanism (Stage 16.1), find the strongest existing result, and name the assumption that blocks progress.** An honest forecast: some of these will be solved before 2030 (Problems 3 and 12 and Frontier A are moving fast), some will be proved impossible, and some will stop mattering because the world changed. The method of Stage 0.4 is how you tell the three fates apart. This lesson offers frameworks and cases, not investment or legal advice.
`,

  demo: "frontier-map",

  analogy: `
Picture a world map from 1600. The European coastline is drawn precisely — Myerson's single item, Vickrey's four auctions, Gale–Shapley's stable matching, every inch surveyed. To the west lies the Americas: the outline is there but the interior is blank, marked “rivers here” — that is the constant guarantees of simple-versus-optimal, the 50% of prior-independent design, Gabaix and Laibson's shrouded attributes. Beyond is open ocean marked “here be dragons” — equilibria between learning agents, games in language, the behavioral economics of machines.

Three kinds of cartographer. The first draws the coastline ever finer: the textbook. The second walks inland with instruments and surveys one stretch at a time: the scholar, each paper a length of river. The third builds boats. Seeing “rivers here,” she builds a boat that can run on that river without waiting for the map to be finished: the founder. She knows it will hit rocks nobody drew — distribution shift, Sybils, the voltage drop — so she builds it to be repaired and to turn back.

The map carries one more kind of mark, drawn in heavy lines: **“no passage.”** Arrow, Gibbard–Satterthwaite, Myerson–Satterthwaite, the false-name impossibility — those are not unexplored seas but ridges someone crossed and proved impassable. The scholar's waste is tunneling into a ridge; the founder's is steering the boat at one. This lesson's map keeps the marks apart. Your job is not to finish the map — nobody can — but to pick a river and decide whether to survey it or to build a boat.
`,

  misconceptions: [
    "**“Mechanism design has solved auctions; what remains is application.”** — True only for **one item**. There is no general formula for optimal auctions of two or more items; Daskalakis et al. (2017) proved the optimal mechanism may need infinitely many menu entries and randomized allocations. Multi-item pricing in practice rests on the constant guarantees of the simple-versus-optimal program and on numerical search, not on closed forms. Treating “one dimension solved” as “solved” is among the most common mistakes catalogued in Stage 16.5.",
    "**“Nash equilibrium is intractable (PPAD), so game theory is useless for AI.”** — PPAD-completeness concerns **Nash** equilibrium in the worst case. No-regret learning provably converges to coarse correlated and correlated equilibria (Hart and Mas-Colell 2000), and in zero-sum games to the minimax value — which is exactly why poker AIs work. The real open problem is not whether learning reaches an equilibrium but **which** correlated equilibrium it lands on.",
    "**“Behavioral economics has a hundred biases, which shows it has no theory, only anecdotes.”** — This is the strong form of the Chicago critique in Stage 13.4 and deserves to be taken seriously, but it is half out of date. Rational inattention, endogenous reference points, efficient coding and cognitive noise are four competing unified theories, each of which derives a batch of “biases” rather than listing them. What is open is whether they merge, not whether a theory exists.",
    "**“An open problem is just a problem nobody smart enough has attacked yet.”** — Some are **impossibility theorems** in disguise: false-name-proofness and efficiency cannot coexist (Yokoo et al. 2004); robustness to all beliefs often leaves only ex post incentive compatibility (Bergemann and Morris 2005). Against these, attacking is waste. Designing around them — accept one constraint, maximize the rest — is the road voting theory took after Arrow.",
    "**“Nudges show large effects in academic papers, so they will work in my product.”** — DellaVigna and Linos (2022) found academic studies averaging about 8.7 percentage points against about 1.4 in large-scale government implementation. The gap comes from publication bias, sample selection and the voltage drop of scaling. Run your own experiment before scaling (Stage 16.4), and assume the effect will shrink several-fold.",
  ],

  quiz: [
    {
      q: "Two items, buyer's values independent and uniform on [0, 1]. The expected revenues from selling separately, selling as a bundle, and the menu “either alone at 0.667 / both at 0.862” are approximately:",
      options: [
        "0.500, 0.544, 0.549",
        "0.250, 0.500, 1.000",
        "0.544, 0.500, 0.549",
        "0.500, 0.500, 0.500",
      ],
      answer: 0,
      explain: "Separately, price each at 0.5 for 2 × 0.25 = **0.500**. A bundle at price p earns p(1 − p²/2), maximized near p ≈ 0.816 at about **0.544**. The optimal menu (Manelli and Vincent 2006) earns about **0.549**. The three differ by under 10% — the intuition behind the simple-versus-optimal program: simple mechanisms lose little. With correlated values, though, the gap can be infinite.",
    },
    {
      q: "Which of the following is a **proved impossibility theorem**, not an open problem?",
      options: [
        "A general formula for optimal multi-item auctions",
        "Efficiency together with false-name-proofness in combinatorial auctions",
        "Which correlated equilibrium learning dynamics converge to",
        "A unified theory of behavioral biases",
      ],
      answer: 1,
      explain: "Yokoo, Sakurai and Matsubara (2004) proved that **no** combinatorial-auction mechanism is both efficient and false-name-proof — an impossibility theorem, so the right move is to design around it (make identity expensive or give up some efficiency). The other three are genuine open problems: partial results, no general answer.",
    },
    {
      q: "DellaVigna and Linos (2022) compared published academic nudge studies with large-scale RCTs run by government nudge units. Their main finding was:",
      options: [
        "Government implementations had larger effects because of larger samples",
        "Both averaged roughly the same effect, about 8 percentage points",
        "Academic studies averaged about 8.7 percentage points; large-scale implementations about 1.4",
        "Nudges had zero effect at scale",
      ],
      answer: 2,
      explain: "Academic papers averaged about **8.7 percentage points**; the nudge units' 126 RCTs averaged about **1.4**. The effect did not vanish, but it shrank several-fold — from publication bias, sample selection and what List calls the voltage drop. That is Problem 15: we need a science that predicts which effects survive scaling.",
    },
    {
      q: "The most accurate statement of Braverman, Mao, Schneider and Weinberg's (2018) “selling to a no-regret buyer” result is:",
      options: [
        "A no-regret buyer can always push the seller to zero profit",
        "The seller can only earn Myerson's optimal revenue, whatever algorithm the buyer uses",
        "Against common “mean-based” no-regret algorithms the seller can extract the full surplus; there exist no-regret algorithms that leave no exploitable pattern, against which the seller earns only Myerson revenue",
        "Such interactions have no equilibrium at all",
      ],
      answer: 2,
      explain: "The outcome depends on **the kind of learning algorithm the buyer runs**. Common mean-based no-regret algorithms (like multiplicative weights) lean toward historically good bids and leave an exploitable pattern, so the seller extracts the whole surplus; carefully designed algorithms leave no pattern, and the seller is held to Myerson revenue. The lesson: this is no longer mechanism design but **a game between two learning systems**, where the learning algorithm is itself a strategy — happening daily in the ad auctions of Stage 19.3.",
    },
    {
      q: "You are the founder of a SaaS product with three modules; customers value them differently and the values may be correlated. Given this lesson's frontier knowledge, the most sensible pricing move is:",
      options: [
        "Wait for the general theory of optimal multi-item auctions before pricing",
        "Have a neural network search for the optimal randomized menu and ship it directly",
        "Ship a simple menu (singles plus a bundle), measure the effect with your own experiment, and leave randomization and infinite menus to the papers",
        "Price only per module, because bundling has no theoretical guarantee",
      ],
      answer: 2,
      explain: "The simple-versus-optimal program guarantees that **the better of separate and bundled selling** captures a substantial share of optimal revenue; a neural-network mechanism cannot be explained and is not robust to distribution shift (Problem 8, Frontier A); behavioral evidence says effects shrink at scale (Problem 15). So: a simple menu plus your own experiment (Stage 16.4). That is building on the frontier, not avoiding it.",
    },
  ],

  further: [
    { label: "Daskalakis, Deckelbaum & Tzamos (2017), “Strong Duality for a Multiple-Good Monopolist,” Econometrica — why optimal multi-item mechanisms can be bizarre", url: "https://onlinelibrary.wiley.com/doi/10.3982/ECTA12618" },
    { label: "Hart & Nisan (2017), “Approximate Revenue Maximization with Multiple Items,” JET — the founding paper of the simple-versus-optimal program", url: "https://www.sciencedirect.com/science/article/pii/S0022053117300753" },
    { label: "Bergemann & Morris (2005), “Robust Mechanism Design,” Econometrica — mechanism design robust to beliefs", url: "https://onlinelibrary.wiley.com/doi/10.1111/j.1468-0262.2005.00638.x" },
    { label: "DellaVigna & Linos (2022), “RCTs to Scale: Comprehensive Evidence from Two Nudge Units,” Econometrica — academic vs at-scale nudge effect sizes", url: "https://onlinelibrary.wiley.com/doi/10.3982/ECTA18709" },
    { label: "Dütting, Feng, Narasimhan, Parkes & Ravindranath (2019), “Optimal Auctions through Deep Learning,” ICML — searching for mechanisms with neural networks", url: "https://proceedings.mlr.press/v97/duetting19a.html" },
  ],
};
