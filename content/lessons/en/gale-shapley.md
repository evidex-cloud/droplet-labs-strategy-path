---
id: gale-shapley
prereqs: what-is-mechanism-design, impossibility
demo: deferred-acceptance
---

# Stable Matching: The Gale–Shapley Deferred-Acceptance Algorithm

## @hook
Some markets have no prices: who gets which internship, which child goes to which school, which kidney goes to which patient, which driver picks up which rider. Money is absent, capped, or “repugnant.” Without prices, how do you pair up two sides? In 1962 David Gale and Lloyd Shapley wrote down an algorithm a few lines long — **one side proposes, the other holds its best offer so far and rejects the rest, round after round until nobody proposes** — and proved it always yields a **stable** matching: no pair would rather ditch their assigned partners and pair off together. This lesson runs the algorithm by hand, proves why it is stable, why it favors the proposing side, and why *who proposes* is the single most consequential design choice — then shows how founders can use it to assign leads, mentors, tasks and drivers.

## @intuition
Start with a situation that has no prices. You are the CTO of a 30-person startup with 5 new projects and 5 engineers. Each engineer has preferences over projects (some want infrastructure, some want user-facing features); each project lead has preferences over engineers (who knows this code, who can carry it alone). You cannot “auction” the projects — there is no such currency inside a company, and there shouldn't be. You can only **assign**.

You sketch an assignment. Next morning two people are at your desk: Lin says “I'd rather be on project B,” and project B's lead says “honestly, I'd rather have Lin.” Those two are now in agreement with each other and against your plan — they will swap informally, grumble, coast, or simply route around you. A pair like this, who **both prefer each other to what they were given**, is called a **blocking pair**. An assignment with no blocking pair is a **stable matching**.

“Stability” sounds academic. It is really Nash equilibrium from [[nash-equilibrium|Stage 1.3]] transplanted into a matching market: equilibrium means “nobody wants to change alone,” stability means “no pair wants to change together.” An unstable assignment, like a non-equilibrium outcome, **cannot hold** — people go around it.

In 1962 the mathematicians David Gale and Lloyd Shapley published a seven-page paper in the American Mathematical Monthly, “College Admissions and the Stability of Marriage.” They asked: given each participant's ranking of the other side, does a stable matching always exist? Their answer: **yes, always — and here is an algorithm that finds one.** They called it “deferred acceptance,” and the rules fit on a napkin:

- One side (say, job seekers) each propose to the highest-ranked name on their list who has not yet rejected them.
- The other side (say, firms) look at every proposal in hand and **tentatively hold the best one**, rejecting the rest. “Tentatively” is the whole point: a hold is not a hire; if someone better shows up next round, the firm switches.
- Anyone rejected crosses that name off and proposes to the next one down.
- When a round passes with no rejections, every tentative hold becomes final.

Gale and Shapley proved three things: the algorithm always terminates; the result is always stable; and it is the **best stable matching for the proposing side** — every proposer gets the best partner they could have in *any* stable matching — and the worst one for the receiving side. **Whoever proposes, wins.** That one sentence later decided how tens of thousands of American medical graduates are assigned to hospitals every year ([[school-choice|Stage 7.2]]).

The paper slept for twenty years. In 1984 Alvin Roth discovered that the algorithm the National Resident Matching Program (NRMP) had used since 1952 was, in substance, Gale–Shapley — the hospital-proposing version. Over the next three decades Roth and his collaborators turned theory into engineering: redesigning the NRMP, building school-choice systems for New York and Boston, creating kidney-exchange chains. In 2012 Roth and Shapley shared the Nobel Prize in economics “for the theory of stable allocations and the practice of market design.” (Gale had died in 2008 and could not share it.)

This lesson sits on the mechanism-design line that [[what-is-mechanism-design|Stage 5.1]] opened: fix the goal (stability), then build the rules (deferred acceptance). It also echoes the impossibility results of [[impossibility|Stage 5.4]]: no stable mechanism can make *both* sides truthful. But this impossibility leaves a door ajar — one side can be made truthful, and choosing which side is the designer's biggest lever.

**In this lesson we break it into six pieces:**

- **① Markets without prices: from residents to kidneys, what the two-sided matching problem is**
- **② Stability: a 3×3 example of a blocking pair, and why unstable markets collapse**
- **③ Deferred acceptance: run it round by round, then prove it stops, is stable, and is proposer-optimal**
- **④ Strategy: proposers should tell the truth, receivers can gain by truncating — so who proposes is the core design decision**
- **⑤ Many-to-one, priorities and one-sided matching: quotas, school choice, couples and top trading cycles**
- **⑥ The founder's matching problems: leads, mentors, tasks, drivers, dating apps and AI-inferred preferences**

## @mechanics
### ① Markets without prices: from residents to kidneys, what the two-sided matching problem is

[[what-is-mechanism-design|Stage 5.1]] defined mechanism design as “fix the goal, then build the rules.” Nearly every rule so far allocates through **prices**: an auction ([[four-auctions|Stage 6.1]]) hands the object to the highest bidder, VCG ([[vcg|Stage 5.3]]) charges each person the cost they impose on others. But a large class of markets has no usable price. Sometimes prices **do not exist** (tasks inside a company, seats in a school district). Sometimes they are **capped** (resident salaries are nearly uniform). Sometimes using them is **repugnant** — Roth's 2007 term for transactions most societies forbid, like selling a kidney or a school place. With prices off the table, these markets still have to **pair up two sides**.

Hence the **two-sided matching problem** in standard form:

- Two sets: side A (job seekers a1, a2, a3) and side B (firms b1, b2, b3).
- Each participant has a strict ranking over the members of the **other** side (and may declare some of them unacceptable).
- A **matching** pairs each A with at most one B and each B with at most one A (the one-to-one version; many-to-one comes in part ⑤).
- Goal: a matching that **nobody wants to overturn**.

This differs from the bilateral trade of [[myerson-satterthwaite|Stage 5.5]], where buyer and seller fight over a price; here the fight is over **who ends up with whom**. It also differs from auctions: objects and kidneys have no preferences, but hospitals rank doctors and schools have priorities over students. **Both sides having preferences** is the entire difficulty, and the charm.

Gale and Shapley's paper used “college admissions” and “marriage” as its examples — the latter a one-to-one special case chosen for clean mathematics, and the source of the “men propose / women propose” vocabulary in older texts. This lesson uses neutral labels, **side A / side B**. Two headline results: **a stable matching always exists** (not obvious — part ⑤ shows how a small change destroys it), and **a polynomial-time algorithm finds one**.

### ② Stability: a 3×3 example of a blocking pair, and why unstable markets collapse

One example serves the whole lesson: candidates a1, a2, a3 and firms b1, b2, b3, ranked from most to least preferred:

<table class="pm"><tr><th>Side A</th><th>1st choice</th><th>2nd</th><th>3rd</th></tr><tr><th>a1</th><td>b1</td><td>b2</td><td>b3</td></tr><tr><th>a2</th><td>b2</td><td>b1</td><td>b3</td></tr><tr><th>a3</th><td>b1</td><td>b2</td><td>b3</td></tr></table>

<table class="pm"><tr><th>Side B</th><th>1st choice</th><th>2nd</th><th>3rd</th></tr><tr><th>b1</th><td>a2</td><td>a1</td><td>a3</td></tr><tr><th>b2</th><td>a1</td><td>a2</td><td>a3</td></tr><tr><th>b3</th><td>a1</td><td>a2</td><td>a3</td></tr></table>

**Definition.** In a matching \(\mu\), a pair \((a, b)\) who are **not** matched to each other, but where \(a\) prefers \(b\) to \(a\)'s current partner *and* \(b\) prefers \(a\) to \(b\)'s current partner, is a **blocking pair** — the two of them would tear \(\mu\) up and pair off. A matching with no blocking pair (and in which nobody is matched to someone they declared unacceptable) is a **stable matching**.

**An unstable matching.** Suppose HR assigns \(\mu_0 = \{\text{a1–b2}, \text{a2–b3}, \text{a3–b1}\}\) by hand. Check (a1, b1): a1's partner is b2, but his first choice is b1; b1's partner is a3, but it ranks a1 above a3. **Both want to switch** — (a1, b1) is a blocking pair. The moment \(\mu_0\) is announced, a1 quietly calls b1, and b1 looks for a way to drop a3. \(\mu_0\) cannot hold.

**A stable matching.** Try \(\mu_A = \{\text{a1–b1}, \text{a2–b2}, \text{a3–b3}\}\). Check all six pairs that are not matched to each other. a1 and a2 both have their first choices, so they will not switch — that rules out four pairs. (a3, b1)? a3 would like it, but b1 ranks a3 last and its current partner a1 higher — **one-sided desire is not a block**. (a3, b2)? a3 would like it, but b2 ranks its current partner a2 above a3. No blocking pair: \(\mu_A\) is stable. a3 ended up with his last choice and still has nobody to elope with — that is what stability means: **not that everyone is happy, but that nobody can gain by going around the rules**.

**Why does stability matter so much in practice?** In 1991 Roth published a “natural experiment”: from the late 1960s, regional markets for new doctors across the United Kingdom set up centralized clearinghouses, but with different algorithms. Edinburgh and Cardiff used algorithms that produce stable matchings (in substance, deferred acceptance); they are still running. Newcastle, Birmingham and others used algorithms that produce unstable matchings; **within a few years hospitals and doctors had bypassed them**. The reason is exactly \(\mu_0\): wherever a blocking pair exists, two people share a motive to deal outside the system, and participation leaks away. Stability is not fastidiousness; it is the condition for a centralized market to **survive** — what [[market-design-principles|Stage 7.4]] files under “safety” in Roth's three principles.

### ③ Deferred acceptance: run it round by round, then prove it stops, is stable, and is proposer-optimal

Let side A propose. Each round, every A who is not currently held proposes to the highest name on his list that has not yet rejected him; each B compares everything in hand (including anyone held from last round), **holds the best one and rejects the rest**; repeat until a round produces no rejections.

**Round 1.** a1 → b1, a2 → b2, a3 → b1. b1 receives a1 and a3; its ranking is \(\text{a2} > \text{a1} > \text{a3}\), so it **holds a1 and rejects a3**. b2 receives only a2 and holds. b3 receives nobody.
**Round 2.** Only a3 is free. He crosses off b1 and proposes to b2. b2 now has a2 (held) and a3; its ranking is \(\text{a1} > \text{a2} > \text{a3}\), so it **holds a2 and rejects a3**.
**Round 3.** a3 proposes to b3, which holds him. No rejections — **stop**.

The result is \(\mu_A = \{\text{a1–b1}, \text{a2–b2}, \text{a3–b3}\}\), exactly the stable matching we verified in part ②. Three rounds, five proposals.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowGSokEn" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--green)"/></marker><marker id="arrowGSnoEn" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--red)"/></marker><g id="gsNodesEn" font-size="11" font-weight="700" text-anchor="middle" stroke-width="1.5"><g fill="var(--orange-soft)" stroke="var(--orange)"><circle cx="40" cy="90" r="13"/><circle cx="40" cy="150" r="13"/><circle cx="40" cy="210" r="13"/></g><g fill="var(--blue-soft)" stroke="var(--blue)"><circle cx="170" cy="90" r="13"/><circle cx="170" cy="150" r="13"/><circle cx="170" cy="210" r="13"/></g><g fill="var(--orange-ink)"><text x="40" y="94">a1</text><text x="40" y="154">a2</text><text x="40" y="214">a3</text></g><g fill="var(--blue)"><text x="170" y="94">b1</text><text x="170" y="154">b2</text><text x="170" y="214">b3</text></g></g></defs><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Deferred acceptance with side A proposing: three rounds</text><g font-size="11.5" font-weight="600" fill="var(--muted)" text-anchor="middle"><text x="105" y="48">Round 1</text><text x="320" y="48">Round 2</text><text x="535" y="48">Round 3 · no rejections, stop</text></g><g stroke="var(--line)" stroke-dasharray="3 3"><line x1="212" y1="40" x2="212" y2="250"/><line x1="428" y1="40" x2="428" y2="250"/></g><use href="#gsNodesEn"/><use href="#gsNodesEn" x="215"/><use href="#gsNodesEn" x="430"/><line x1="55" y1="90" x2="153" y2="90" stroke="var(--green)" stroke-width="2" marker-end="url(#arrowGSokEn)"/><line x1="55" y1="150" x2="153" y2="150" stroke="var(--green)" stroke-width="2" marker-end="url(#arrowGSokEn)"/><line x1="55" y1="204" x2="155" y2="100" stroke="var(--red)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arrowGSnoEn)"/><line x1="270" y1="90" x2="370" y2="90" stroke="var(--green)" stroke-width="1.5" stroke-opacity="0.5"/><line x1="270" y1="150" x2="370" y2="150" stroke="var(--green)" stroke-width="1.5" stroke-opacity="0.5"/><line x1="270" y1="204" x2="370" y2="158" stroke="var(--red)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arrowGSnoEn)"/><line x1="485" y1="90" x2="585" y2="90" stroke="var(--green)" stroke-width="2.5"/><line x1="485" y1="150" x2="585" y2="150" stroke="var(--green)" stroke-width="2.5"/><line x1="485" y1="210" x2="583" y2="210" stroke="var(--green)" stroke-width="2" marker-end="url(#arrowGSokEn)"/><g font-size="10" fill="var(--muted)" text-anchor="middle"><text x="105" y="240">b1 holds a1, rejects a3</text><text x="320" y="240">a3 → b2; b2 holds a2, rejects a3</text><text x="535" y="240">a3 → b3; all holds become final</text></g><text x="320" y="276" text-anchor="middle" font-size="10.5" fill="var(--muted)">solid green = proposal held · dashed red = proposal rejected · result μ_A: a1–b1, a2–b2, a3–b3</text></svg><figcaption>A-proposing deferred acceptance on the 3×3 example. Teal circles propose, blue circles receive. A hold is tentative: b1 keeps a1 in round 1 but would switch if its favorite a2 ever proposed — here a2 never does.</figcaption></figure>

Three theorems, a paragraph each.

**Theorem 1: the algorithm terminates.** Every rejection crosses one B permanently off one A's list. The lists hold \(n \times n\) entries, so there are at most \(n^2\) rejections and rounds (the 3×3 example needed 3).

**Theorem 2: the result is stable.** Suppose, for contradiction, that \((a, b)\) is a blocking pair at the end: \(a\) prefers \(b\) to his partner \(b'\), and \(b\) prefers \(a\) to its partner \(a'\). Since \(a\) proposes down his list in order and ended up with \(b'\), who is ranked below \(b\), \(a\) **must have proposed to \(b\) and been rejected**. \(b\) only rejects someone when it holds someone better, and from then on \(b\) only ever trades up. So \(b\)'s final partner \(a'\) must rank above \(a\) — contradicting “\(b\) prefers \(a\).” The key word is **deferred**: because B never locks a seat, it ends up with the best of everyone who ever proposed to it.

**Theorem 3: the result is proposer-optimal and receiver-pessimal.** Call \(b\) **achievable** for \(a\) if some stable matching pairs them. Gale and Shapley proved that **in A-proposing deferred acceptance, no A is ever rejected by an achievable B** (by induction: suppose some round contained the first such rejection, and derive a contradiction). So every A ends with the highest-ranked of all his achievable partners — the **A-optimal stable matching**, \(\mu_A\). Remarkably, this same matching is the *worst* stable matching for every B (McVitie–Wilson 1971; Knuth 1976). One side's paradise is the other's worst case — not because the algorithm is unfair, but because the set of stable matchings has this structure built in.

**The stable matchings form a lattice (Conway).** Take any two stable matchings and let every A pick the partner he prefers between them: the result is again stable. Let every A pick the worse one: also stable. So the set has a top, best for side A (\(\mu_A\)), and a bottom, best for side B (\(\mu_B\), what B-proposing produces), with possibly others between. In our example, B proposing yields \(\mu_B = \{\text{a1–b2}, \text{a2–b1}, \text{a3–b3}\}\): b1 and b2 each get their first choice, a1 and a2 drop to their second; a3 and b3 are unchanged. Side A's average rank slips from 1.67 to 2.33; side B's improves from 2.33 to 1.67. **Same preferences, two stable outcomes, and each side prefers the one where it proposes.**

**The rural hospitals theorem (Roth 1986).** With many stable matchings available, could a designer pick one that fills the remote hospitals? **No.** Across all stable matchings the same people are matched, each hospital fills the same number of positions, and **any hospital that does not fill up gets exactly the same doctors in every stable matching**. Insist on stability and “who is unmatched, which hospitals are short” is fixed; the algorithm changes who goes where, not the shortfall. Matching solves allocation, not scarcity.

### ④ Strategy: proposers should tell the truth, receivers can gain by truncating — so who proposes is the core design decision

Everything so far assumed honest rankings. [[revelation-principle|Stage 5.2]] taught that the first question in mechanism design is **is truth-telling optimal?** Deferred acceptance gives a beautiful, asymmetric answer.

**For proposers, truth-telling is a dominant strategy.** Dubins and Freedman (1981, in a paper wonderfully titled “Machiavelli and the Gale–Shapley Algorithm”) and Roth (1982) proved independently that in A-proposing deferred acceptance, **no A — and no coalition of As acting together — can misreport preferences and make every member of the coalition better off**. Intuition: you already receive the best of your achievable partners; lying can only remove options, never add a better one. In the vocabulary of [[revelation-principle|Stage 5.2]], truthful reporting is **strategy-proof** for the proposing side.

**For receivers, truth-telling is not optimal.** Back to the example. Under honest reports with A proposing, b1 gets a1, its second choice. Now let b1 tell the simplest possible lie — **truncate its list**: report only “a2,” declaring a1 and a3 unacceptable. Rerun:

- Round 1: a1 → b1, a3 → b1, a2 → b2. b1 finds a1 and a3 unacceptable and **rejects both**; b2 holds a2.
- Round 2: a1 → b2, a3 → b2. b2 now has a2, a1 and a3; its ranking is \(\text{a1} > \text{a2} > \text{a3}\), so it **holds a1 and rejects a2 and a3**.
- Round 3: a2, rejected, proposes to his second choice b1, which holds him (he is the only name on its list); a3 → b3, held. Stop.

Result: {a1–b2, a2–b1, a3–b3} — which is \(\mu_B\). **b1 climbed from its second choice to its first by shortening its list.** It bounced a1 out, a1 took b2's seat, and a2 was squeezed down toward b1. This is the classic receiver manipulation: not forging a ranking, but **pretending to be pickier than you are**.

**Truncation is risky, though.** Suppose instead that a2's true ranking is \(\text{b2} > \text{b3} > \text{b1}\). The same lie now sends a2 to b3 in round 3; b3 holds a2 and rejects a3; a3 runs out of names, and **both b1 and a3 end up unmatched**. Truncation is a bet that the people you reject will push the person you want toward you. The larger the market, the harder that bet is to place — the source of the large-market results below.

**Roth's 1982 impossibility theorem: no stable matching mechanism is strategy-proof for everyone.** The proof generalizes this very example: whenever two distinct stable matchings exist, someone on the side that loses in one of them can truncate to push the outcome toward the other. This is a sibling of the Gibbard–Satterthwaite theorem in [[impossibility|Stage 5.4]]: there, every non-dictatorial voting rule over three or more alternatives can be manipulated; here, any mechanism that insists on stability can be manipulated by at least one side. The difference is that **this door is only half shut**: not “everyone can manipulate,” but “at least one side can.” The designer chooses which side is immune.

**So “who proposes” becomes the central design decision.** In 1995 American medical students began to question the NRMP: it ran the **hospital-proposing** version, making hospitals the immune side and students the side that might be pushed into strategic lying. Roth and Elliott Peranson were hired to redesign it, and from 1998 the match has been **applicant-proposing** — tens of thousands of young doctors became the side for whom honesty is optimal, leaving whatever manipulation remains with the more sophisticated hospitals ([[school-choice|Stage 7.2]] and [[case-matching-reforms|Stage 15.5]] tell the story). Strikingly, on real data the two versions produced almost identical results: each year only roughly 0.1% of applicants would have been placed differently.

Why so small a difference? **The large-market results.** Kojima and Pathak (2009) proved that as a market grows, with list lengths bounded relative to its size, the fraction of receivers who can profitably manipulate goes to zero. Chain reactions like “bounce a1 so that a2 gets squeezed back to me” need precise information and a lucky structure, and in a large market they almost never line up. The practical rule: **be careful in small markets; in large ones, treat deferred acceptance as approximately truthful for both sides.** For founders this matters — internal matching systems are small markets, exactly where manipulation can succeed. One more correction: Roth (1984) showed that if side A is truthful, every Nash equilibrium ([[nash-equilibrium|Stage 1.3]]) of side B's reporting game still yields **some stable matching under the true preferences** — manipulation slides along the lattice, never off it.

### ⑤ Many-to-one, priorities and one-sided matching: quotas, school choice, couples and top trading cycles

**Many-to-one with quotas.** Colleges have many seats; hospitals have many positions. Gale and Shapley's “college admissions” version is exactly **many-to-one**: each B has a quota \(q_b\) and each round holds its best \(q_b\) proposals, rejecting the rest. As long as a B's preferences over groups of students are **responsive** — swapping one student for a preferred one always helps, with no “I only want these two together” complementarities — every one-to-one theorem carries over: existence, stability, proposer-optimality, rural hospitals. The demo's many-to-one switch simply gives every B two seats.

**Priorities, not preferences.** Public school choice ([[school-choice|Stage 7.2]]) makes a subtle change: schools rank students not by *preference* but by **legally mandated priority** — distance, siblings, lottery number. The school side **has no welfare at stake** and no need to be truthful; it is part of the rules. That settles “who proposes”: **students propose**, truth-telling is dominant for them, and they receive the student-optimal stable matching. This is the mechanism Abdulkadiroğlu and Sönmez proposed in 2003, adopted by New York (2003) and Boston (2005). What it replaced, the “Boston mechanism” (fill schools with first choices first, then second choices), punishes honest parents: list a popular school first, miss it, and your second choice has already been filled by others' first choices.

**Couples: a stable matching may not exist.** Roth (1984) showed that once couples demand “we both go to the same city,” preferences become complementary and a stable matching **may not exist at all** — deferred acceptance can cycle forever. The existence theorem rests on “no complementarities” and breaks with it. The Roth–Peranson algorithm (1999) handles couples heuristically: run everyone as singles, pull couples out and reinsert them, use a stable matching if one exists and an almost-stable one otherwise. The NRMP handles roughly a thousand couples a year and nearly always finds a stable matching — theory says “may not exist,” engineering says “in a large market it almost always does.”

**One-sided matching and top trading cycles.** Some markets have preferences on one side only: dorm rooms, desks, swapping houses. In Shapley and Scarf's 1974 **housing market**, each person owns one house and ranks all houses; they wrote down an algorithm credited to Gale, **Top Trading Cycles** (TTC): everyone points to the owner of the house they most want, at least one cycle must form, those on it trade along the cycle and leave, and the rest repeat. TTC's outcome is in the **core** (no group can improve all its members by trading among themselves), efficient, and truth-telling is dominant — a one-sided market has no “both sides truthful” conflict, so all three come at once. Abdulkadiroğlu and Sönmez (1999) extended it to markets with vacant houses; in [[kidney-exchange|Stage 7.3]] you will see that the **kidney exchange** of Roth, Sönmez and Ünver (2004) is essentially TTC plus chains and compatibility constraints, applied to patient–donor pairs — a market that may not use money clears through cycles.

### ⑥ The founder's matching problems: leads, mentors, tasks, drivers, dating apps and AI-inferred preferences

A startup is full of two-sided markets without prices. Take them one at a time, with numbers.

**Sales leads to reps.** Six leads, six reps. Reps have preferences over leads (industry familiarity, deal size); management has priorities over who gets which (close rates, territory). Most companies use round-robin or a first-come grab: the former ignores preferences, the latter rewards speed over fit. Run deferred acceptance instead, reps proposing, management's priorities receiving: honesty is dominant for reps and the result is stable — **nobody swaps leads with ops on the side**. In simulations with random 6×6 preferences, reps' average rank of their assigned lead is roughly 1.9 under deferred acceptance versus 3.5 under round-robin.

**Mentor pairing and task assignment.** Twenty new hires, ten mentors, two each — many-to-one with quota 2. Let the new hires propose (honesty is optimal for them, and they need the protection more), and have mentors “hold tentatively” instead of “first come, first served,” whose disease is exactly instability. The opening CTO example works the same way, and the crux is **who proposes**: letting engineers propose is a promise that “writing down what you actually want will never hurt you” — a cheap, valuable organizational commitment. Letting project leads propose protects the projects. There is no right answer, but there is a question you must answer.

**Riders and drivers.** [[platforms-as-designers|Stage 7.5]] shows that Uber's dispatch is a **matching mechanism running under time pressure**: every few seconds it batch-matches requests to drivers, with an objective that includes wait times and “don't make drivers feel cheated” (or they cancel — dealing outside the system). “Preferences” are computed from distance, ratings and price rather than reported, so the strategic problem is weak and the computational one strong.

**Dating apps.** According to press reports, Hinge said in 2018 that its “Most Compatible” feature uses a Gale–Shapley-style algorithm — the most literal modern application of two-sided matching, and the one that best exposes its limits: real preferences are not a fixed list but shift with whom people see.

**Hiring pipelines that unravel.** [[market-design-principles|Stage 7.4]] covers markets that “unravel” — law firms making offers to first-year students, banks giving interns 48-hour “exploding offers.” **An exploding offer is a symptom of an unstable market**: afraid the candidate you want will be grabbed, you jump early; the more firms jump, the earlier the market opens, the less anyone knows, the worse the matches. It is the prisoner's dilemma of [[prisoners-dilemma|Stage 2.1]] along the time axis: each firm gains by going early, everyone loses when all do. The cure is the NRMP's — a centralized market where results appear at one moment via a stable algorithm, so jumping early no longer pays. The same logic drives companies' internal “job marketplaces,” where rotation requests clear through deferred acceptance and stability buys **retention**.

**A new AI-era risk: matching on inferred preferences.** Increasingly, nobody writes a list; a large language model **infers** a preference table from résumés, chat logs and past behavior and feeds it to deferred acceptance. Every theorem assumes the input is the true preference. If the LLM hallucinates “this candidate prefers remote work” or “this mentor won't take cross-team hires,” the algorithm will **faithfully produce a matching that is stable for the hallucination and unstable for the humans** — and it will look flawless. [[mechanism-design-for-ai|Stage 19.2]] puts this inside “mechanism design for AI”: when the reporter is a model, for whom must incentive compatibility hold? A pragmatic practice: treat LLM-inferred lists as **defaults** people can edit, and use the edit rate as a hallucination detector.

One honest boundary to close on: deferred acceptance guarantees **stability**, not efficiency or fairness. It can leave receivers broadly unhappy, an unstable matching with better total ranks can exist, and the weakest participant (a3 here) can be left with his last choice. It is a very good knife in the designer's hand — but the goal ([[what-is-mechanism-design|Stage 5.1]]) is still yours to set.

## @analogy
Picture a village dance with an odd but effective rule. The men line up and bow to the woman they most want to dance with. Each woman looks at everyone bowing to her and **takes the hand of the one she likes best** — promising nothing, just “holding for now” — and says “sorry” to the rest. A rejected man may not linger; he bows to the next name on his list. A woman already holding a hand may see a man she likes better bowing; she lets go of the old hand and takes the new one, and the released man moves on. The band waits until a whole round passes with no “sorry” — only then do the joined hands count as partners.

When the music starts, you will never find a pair who wanted each other yet are holding other people's hands. If he preferred her, he must have bowed to her; if she did not take his hand, she was holding someone better, and from then on she only traded up — so her partner now beats him. **That is stability.**

One more detail. The side that bows gets “the partner I like best among all pairings that could stably hold”; the side being bowed to gets its worst such partner. If tomorrow the women bow instead, the partner list changes — every woman finds tomorrow better, every man finds today better. The host's real power is not deciding who dances with whom, but deciding **who lines up to bow**.

As for lying: whoever bows should simply queue by true preference; scheming gains nothing. Whoever is bowed to can try a trick — “nobody but him” — betting that the men she turns away will push her favorite toward her. In a small hall the trick sometimes works. In a hall of a thousand, you cannot trace the chain reaction, and you will most likely lose the bet and stand alone.

## @misconceptions
- **“A stable matching is one that makes everyone happy.”** — Stability only requires that **no pair can both gain by pairing off privately**. In the example a3 gets his last choice and the matching is still stable, because no B prefers him to its current partner. Stability means “nobody can profit by going around the rules,” not “everyone is content.” Efficiency and fairness are separate goals, and the set of stable matchings may contain nothing that satisfies them.
- **“Deferred acceptance is just a fancy first-come, first-served queue.”** — The opposite. First-come, first-served locks a seat the moment it is offered, so a better-fitting latecomer never gets a chance — and that creates blocking pairs. The entire point of deferred acceptance is the word *deferred*: a receiver's seat can **always be upgraded** until the whole market produces no rejections. That one word is the difference between stable and unstable.
- **“The algorithm is neutral; it doesn't matter who proposes.”** — Proposers receive the best stable matching for their side, receivers the worst; and only proposers have truth-telling as a dominant strategy. The NRMP switched from hospital-proposing to applicant-proposing in 1998 precisely because this is a distributional decision, not a technical detail. On real data the two versions differ very little (large markets) — but that is a finding, not a premise.
- **“A stable matching always exists, so Gale–Shapley solves every matching market.”** — Existence depends on preferences having no complementarities. Once couples insist on the same city, or a firm wants two positions filled together, a stable matching may not exist (Roth 1984). The NRMP handles couples with a heuristic that nearly always finds a stable outcome thanks to market size — the theoretical guarantee is gone, the engineering still works, and those are two different statements.
- **“Since receivers can manipulate, deferred acceptance can't be trusted in practice.”** — Two corrections. First, manipulation can only slide the outcome along the lattice of stable matchings; it still produces some stable matching under the true preferences, never an absurd one. Second, Kojima and Pathak (2009) show that in large markets the chance of profitable manipulation vanishes. The real caution is for **small markets** — a 6-on-6 assignment inside a company — where a well-aimed truncation genuinely can succeed.

## @quiz
1. In a matching \(\mu\), when does \((a, b)\) form a blocking pair?
   - [ ] \(a\) prefers \(b\) to \(a\)'s current partner
   - [x] \(a\) and \(b\) each prefer the other to their current partners, and are not currently matched to each other
   - [ ] \(b\) is ranked first on \(a\)'s list
   - [ ] Both \(a\) and \(b\) are unmatched
   > A blocking pair requires **both** to want the switch. One-sided desire (option A) is not enough — in the example a3 wants b1, but b1 does not want him, and \(\mu_A\) stays stable. Being ranked first and being unmatched are not part of the definition; two unmatched agents who find each other acceptable would block, but option D does not say they are mutually acceptable.

2. Why is the outcome of deferred acceptance always stable? Which statement is the heart of the proof?
   - [ ] Because everyone ends up with their first choice
   - [ ] Because the algorithm halts within \(n^2\) rounds
   - [x] Because receivers never lock a seat and only ever trade up, so any \(b\) that once rejected \(a\) ends with a partner it prefers to \(a\)
   - [ ] Because truth-telling is dominant for proposers
   > If \((a, b)\) blocked, \(a\) must have proposed to \(b\) and been rejected; \(b\) rejected him only while holding someone better, and “hold the best” means \(b\) only upgrades afterward — so \(b\)'s final partner beats \(a\), a contradiction. Option B proves termination, D is a strategic property, and A is simply false.

3. With the same preferences, A-proposing yields \(\mu_A\) and B-proposing yields \(\mu_B\). Which statement about their relationship is correct?
   - [ ] \(\mu_A\) and \(\mu_B\) must coincide, because the stable matching is unique
   - [x] \(\mu_A\) is at least as good as \(\mu_B\) for every A and no better than \(\mu_B\) for every B
   - [ ] \(\mu_A\) has better total ranks, because proposers are more active
   - [ ] More people are matched in \(\mu_A\) than in \(\mu_B\)
   > This is the proposer-optimal / receiver-pessimal theorem: \(\mu_A\) is side A's best point among all stable matchings and simultaneously side B's worst. Stable matchings need not be unique (the example has two); total ranks can go either way; and the rural hospitals theorem says **the same set of people is matched in every stable matching**, so D is wrong.

4. In A-proposing deferred acceptance, receiver b1's true ranking is \(\text{a2} > \text{a1} > \text{a3}\), and it gets a1 when honest. It truncates its list to just a2, and after rerunning it gets a2. What does this example show?
   - [x] Deferred acceptance is not strategy-proof for receivers; a receiver can gain by pretending to be pickier than it is
   - [ ] The outcome of deferred acceptance is unstable
   - [ ] Proposers should truncate their lists too
   - [ ] Truncation always pays
   > This is exactly the example behind Roth's 1982 impossibility theorem: no stable mechanism is truthful for both sides. The outcome is still stable (it is \(\mu_B\)); proposers already have truth-telling as a dominant strategy and truncation would only cost them options; and truncation does not always pay — with a2's ranking slightly changed, b1 would end up unmatched.

5. A startup must assign 20 new hires to 10 mentors (2 each), wants new hires to report preferences honestly, and wants no one swapping groups afterward. Which design follows from this lesson?
   - [ ] Mentors claim new hires on a first-come, first-served basis
   - [x] Deferred acceptance with new hires proposing and mentors holding 2 seats each
   - [ ] Deferred acceptance with mentors proposing, since mentors are more senior
   - [ ] Random assignment, so nobody can manipulate
   > Many-to-one deferred acceptance (quota 2, responsive preferences) yields a stable matching and removes the motive for side swaps; letting **new hires propose** makes truth-telling their dominant strategy, which is precisely the stated goal. First-come is unstable; mentor-proposing gives new hires a reason to lie; random assignment throws away all preference information.

## @further
- [Gale & Shapley (1962), “College Admissions and the Stability of Marriage,” American Mathematical Monthly — the seven-page original](https://www.jstor.org/stable/2312726)
- [Nobel Prize in Economic Sciences 2012: Roth and Shapley, “for the theory of stable allocations and the practice of market design”](https://www.nobelprize.org/prizes/economic-sciences/2012/summary/)
- [Roth & Peranson (1999), “The Redesign of the Matching Market for American Physicians,” AER — the design report behind the 1998 switch to applicant-proposing](https://www.aeaweb.org/articles?id=10.1257/aer.89.4.748)
- [Kojima & Pathak (2009), “Incentives and Stability in Large Two-Sided Matching Markets,” AER — why manipulation vanishes in large markets](https://www.aeaweb.org/articles?id=10.1257/aer.99.3.608)
- [NRMP: How the matching algorithm works (official explanation with an animated applicant-proposing walkthrough)](https://www.nrmp.org/intro-to-the-match/how-matching-algorithm-works/)
