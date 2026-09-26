---
id: impossibility
prereqs: revelation-principle
demo: voting-manipulator
---

# Impossibility: The Boundaries Drawn by Arrow and Gibbard–Satterthwaite

## @hook
[[revelation-principle|Stage 5.2]] said that anything a mechanism can achieve, a direct “just tell the truth” mechanism can achieve too; [[vcg|Stage 5.3]]'s VCG even made truth-telling a dominant strategy. So is a good enough designer always able to find a good rule? **Two theorems say no.** Arrow (1951) proved that with three or more options, no rule for turning individual rankings into a group ranking can satisfy four minimal-looking requirements at once; Gibbard (1973) and Satterthwaite (1975) proved that every non-dictatorial voting rule can be gamed — someone, somewhere, gains by lying. This is not “we haven't found it yet.” It is **mathematically nonexistent**. This lesson shows exactly where the boundary lies, why VCG slips past it, and what a designer does when facing an impossibility — **deciding what to give up is the first act of design.**

## @intuition
Three co-founders sit down for quarterly planning with three options on the table: **A** (pivot to enterprise), **B** (keep pushing consumer growth), **C** (raise a round first). Their rankings: founder 1 has \(A > B > C\), founder 2 has \(B > C > A\), founder 3 has \(C > A > B\).

The CEO says: “Majority rules, one pair at a time.” First A versus B: founders 1 and 3 prefer A, so **A wins 2:1**. Then the winner A versus C: founders 2 and 3 prefer C, so **C wins 2:1**. Decision: raise first.

After the meeting founder 2 does the arithmetic. Had they compared B and C first, B wins; B then loses to A — the decision would have been enterprise. Had they compared A and C first, C wins; C then loses to B — consumer growth. **Same three people, same preferences, three agendas, three different answers.** Whoever sets the agenda wins. Nobody was irrational; every step was an honest majority vote. The trouble is that “the majority” contradicts itself: a majority prefers A to B, a majority prefers B to C, and a majority prefers C to A. Condorcet wrote this circle down in 1785; we call it the **Condorcet paradox**.

Perhaps a smarter rule would help — give 2 points for first place and 1 for second and add them up (the Borda count), or just count first-place votes (plurality). Each produces an answer, and each has its own absurd moment: one changes the order of the top two because a **hopeless candidate did or did not enter**; one lets a group help its favorite by **ranking him lower**; one makes you **worse off for telling the truth**. So the real question is: is there any rule that turns “what each person privately ranks” into “what the group ranks” without embarrassing itself?

In 1951 Kenneth Arrow answered in his doctoral dissertation, Social Choice and Individual Values: **no.** With three or more options, no aggregation rule can simultaneously accept any pattern of rankings, respect unanimous agreement, keep the ranking of two options independent of how people feel about a third, and avoid handing the decision to one person. One of the four has to go. The result earned him the 1972 Nobel Prize and founded the field of social choice.

Two decades later the philosopher Allan Gibbard (1973) and the economist Mark Satterthwaite (1975) independently pushed the result into the heart of mechanism design: **any voting rule that is non-dictatorial and lets every option win sometimes can be manipulated** — there is always some person, in some situation, who does better by reporting a false ranking. This dovetails with the revelation principle of [[revelation-principle|Stage 5.2]]. The revelation principle says “anything a mechanism can do, truth-telling can do”; Gibbard–Satterthwaite adds “but with general preferences and no money, the only rules under which truth-telling is dominant are dictatorships.”

How, then, does [[vcg|Stage 5.3]]'s VCG make honesty dominant? It quietly changes two premises: **it adds money** (an outcome is not just “who is chosen” but “who pays what”) and **it assumes quasi-linear utility** (value minus payment). The theorem is not refuted; its premises are swapped. That is the essential point: **every impossibility theorem tells you which combinations of premises cannot hold together — not that you should quit.** This family of theorems draws the border of the mechanism-design map, and the border is the most useful thing on the map: stop searching for the perfect rule and decide which requirement you will sacrifice.

Feature prioritization by team vote, an investment committee picking a deal, a board choosing a CTO, a DAO allocating its treasury by token vote, a lab aggregating thousands of labelers' preferences into an AI reward function — every one is a social-choice problem governed by these two theorems. [[voting-social-choice|Stage 12.3]] develops voting rules; [[token-governance|Stages 18.2]] and 19.2 show them resurfacing in token governance and AI alignment.

**In this lesson we break it into six pieces:**

- **① Why adding up preferences is hard: Condorcet's circle and the agenda setter**
- **② Arrow's theorem: four axioms, and why only three can survive**
- **③ Gibbard–Satterthwaite: under every rule, someone can win by lying**
- **④ More boundaries in the same family: from Myerson–Satterthwaite to Sen's liberal paradox**
- **⑤ The designer's responses: restrict the domain, swap an axiom, use money, use chance, use complexity**
- **⑥ The honest limits of pessimism: why impossibility makes mechanism design a design discipline**

## @mechanics
### ① Why adding up preferences is hard: Condorcet's circle and the agenda setter

Scale the opening story up to 100 people ranking three candidates A, B, C:

- 35 people: \(A > B > C\)
- 33 people: \(B > C > A\)
- 32 people: \(C > A > B\)

Compare them in pairs (**pairwise majority**): A versus B — groups one and three back A, **67:33, A wins**. B versus C — groups one and two back B, **68:32, B wins**. C versus A — groups two and three back C, **65:35, C wins**.

Every individual ranking is transitive (A over B and B over C implies A over C). Yet the “majority” ranking goes round in a circle: \(A > B > C > A\). **Transitivity, which every individual has, is lost in the sum.** This is the Condorcet paradox, published in 1785.

The consequences are immediate. Under any “knockout” agenda — including the boardroom's standard “amendment first, then the motion” — **whoever enters last wins**: to make C win, let A and B fight first, then let C beat the survivor A; to make A win, let B and C fight first. The agenda setter needs no fraud, only an ordering. This is **agenda power**, and it is why a charter's clauses about who may table a motion and in what order votes are taken are real power, not procedural detail.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowImpEn" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The Condorcet cycle: majority contradicts itself, so the agenda setter decides</text><text x="150" y="46" text-anchor="middle" font-size="10.5" fill="var(--muted)">35: A&gt;B&gt;C · 33: B&gt;C&gt;A · 32: C&gt;A&gt;B</text><g stroke="var(--orange)" stroke-width="2.2" marker-end="url(#arrowImpEn)"><path d="M141.2 90.7 L69.8 217.6"/><path d="M80 235 L220 235"/><path d="M231.2 219.3 L159.8 92.4"/></g><g font-size="10.5" fill="var(--orange-ink)"><text x="90" y="150" text-anchor="end">A beats B 67:33</text><text x="150" y="264" text-anchor="middle">B beats C 68:32</text><text x="212" y="150">C beats A 65:35</text></g><g fill="var(--surface-2)" stroke="var(--ink)" stroke-width="1.5"><circle cx="150" cy="75" r="16"/><circle cx="60" cy="235" r="16"/><circle cx="240" cy="235" r="16"/></g><g font-size="13" font-weight="700" fill="var(--ink)" text-anchor="middle"><text x="150" y="80">A</text><text x="60" y="240">B</text><text x="240" y="240">C</text></g><text x="150" y="288" text-anchor="middle" font-size="10.5" fill="var(--muted)">No Condorcet winner: each candidate loses to another</text><line x1="305" y1="40" x2="305" y2="290" stroke="var(--line)"/><text x="475" y="46" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Same voters, three agendas, three champions</text><g fill="var(--surface-2)" stroke="var(--line)"><rect x="332" y="81" width="118" height="28" rx="6"/><rect x="466" y="81" width="118" height="28" rx="6"/><rect x="332" y="146" width="118" height="28" rx="6"/><rect x="466" y="146" width="118" height="28" rx="6"/><rect x="332" y="211" width="118" height="28" rx="6"/><rect x="466" y="211" width="118" height="28" rx="6"/></g><g font-size="10.5" fill="var(--ink)" text-anchor="middle"><text x="391" y="99">A vs B first → A</text><text x="525" y="99">then A vs C → C</text><text x="391" y="164">B vs C first → B</text><text x="525" y="164">then B vs A → A</text><text x="391" y="229">A vs C first → C</text><text x="525" y="229">then C vs B → B</text></g><circle cx="608" cy="95" r="14" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><circle cx="608" cy="160" r="14" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><circle cx="608" cy="225" r="14" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/><g font-size="12" font-weight="700" text-anchor="middle"><text x="608" y="100" fill="var(--orange-ink)">C</text><text x="608" y="165" fill="var(--blue)">A</text><text x="608" y="230" fill="var(--green)">B</text></g><text x="475" y="280" text-anchor="middle" font-size="11" font-weight="600" fill="var(--orange-ink)">Whoever you want to win, let them enter last</text></svg><figcaption>Left: the pairwise majorities of 100 voters form a circle — nobody beats everyone. Right: the same preferences under a knockout agenda produce three different champions depending on the order of contests. Individual preferences are transitive; majority preference is not.</figcaption></figure>

What about a different rule? The **Borda count** (2 points for first, 1 for second, 0 for third) gives A 102, B 101, C 97 in the example above — A squeaks through, and the cycle seems solved. But if the 33 voters in group two misreport their true \(B > C > A\) as **\(C > B > A\)**, A drops to \(102 - 33 = 69\) and C rises to \(97 + 33 = 130\), so C wins — and those 33 genuinely prefer C to A. By **lying** they traded their third choice for their second. **Plurality** (first places only)? The same 33 switch to C and C wins with 65. Every new rule opens a new hole. **Is there any rule without holes?** Arrow answers the first half (aggregating rankings: no); Gibbard–Satterthwaite answers the second (resisting manipulation: no).

### ② Arrow's theorem: four axioms, and why only three can survive

Arrow's object is the **social welfare function**: it takes everyone's complete ranking of all options and returns a complete “social” ranking. He asked for four properties:

- **Unrestricted domain**: any combination of individual rankings must be accepted; no “we don't handle that preference pattern.”
- **Pareto**: if everyone ranks \(X\) above \(Y\), society ranks \(X\) above \(Y\).
- **Independence of irrelevant alternatives (IIA)**: society's ranking of \(X\) versus \(Y\) depends only on how each person ranks \(X\) versus \(Y\) — whether a third option \(Z\) is present, or where it sits, must not affect \(X\) versus \(Y\).
- **Non-dictatorship**: there is no single person whose ranking society always copies.

**Arrow's impossibility theorem (1951): with three or more options, no social welfare function satisfies all four.**

A counterexample for each axiom shows what it actually forbids.

**A rule that violates IIA: Borda.** Five voters, three candidates: 3 rank \(A > B > C\), 2 rank \(B > C > A\). Borda scores: \(A = 3\times 2 = 6\), \(B = 3\times 1 + 2\times 2 = 7\), \(C = 2\). **Social ranking \(B > A > C\).** Now C withdraws — C was last anyway, the very definition of an irrelevant alternative. With A and B alone, Borda (1 point for first) gives \(A = 3\), \(B = 2\): **social ranking \(A > B\)**. Not one person changed their view of A versus B (still 3 for A, 2 for B), yet society's A-versus-B ranking flipped. That is an IIA violation — a hopeless candidate changed the order of the top two — and it is the mathematical core of the **spoiler effect**.

**A rule that violates Pareto: “always the status quo.”** Whatever people say, society ranks \(A > B > C\) — even if 100% think C is best. **A rule that violates non-dictatorship: the chairman decides.** One person's ranking is automatically transitive, looks only at \(X\) versus \(Y\), and respects unanimity — it satisfies the other three perfectly.

**A rule that violates unrestricted domain: majority rule.** Pairwise majority satisfies Pareto, IIA and non-dictatorship. Its only flaw is that under a Condorcet cycle it cannot produce a transitive ranking — that is, it **cannot handle some preference patterns**. This points to an escape route used later: if preferences can be guaranteed to lie in a restricted domain (say, all **single-peaked**), majority rule comes back to life.

**The idea of the proof**, in one paragraph. Call a coalition “decisive” over \((X, Y)\) if, whenever all its members rank \(X\) above \(Y\), society must too. Pareto says the whole population is decisive. IIA plus unrestricted domain yields a striking consequence — a coalition decisive over one pair is decisive over every pair (“decisiveness spreads,” a step that borrows a third option, which is why the theorem needs at least three). Split a decisive coalition in two, construct a profile where the halves disagree, and one half is still decisive. Keep splitting until **one person remains** — the dictator.

Three ways around Arrow, each dropping one axiom: **restrict the domain** (give up unrestricted domain: single-peaked preferences and the median, [[voting-social-choice|Stage 12.3]]); **drop IIA** (Borda, approval voting and ranked pairs all take this road, each paying a different price); **use cardinal information** (Arrow uses only rankings; once people may say how much they care, utilitarian sums and quadratic voting become possible — at the cost of having to stop people exaggerating how much they care, which brings us back to the money of [[vcg|Stage 5.3]] and the quadratic voting of [[voting-social-choice|Stage 12.3]]).

### ③ Gibbard–Satterthwaite: under every rule, someone can win by lying

Arrow is about aggregating **rankings**; mechanism design more often asks for **a single winner**, a **social choice function**. Gibbard (1973, “Manipulation of Voting Schemes”) and Satterthwaite (1975, “Strategy-proofness and Arrow's Conditions”) proved independently:

**Gibbard–Satterthwaite theorem: with three or more options, any social choice function that is onto (every option wins under some profile) and strategy-proof (for every voter, reporting the true ranking is always a dominant strategy) is dictatorial.** Equivalently, every non-dictatorial onto rule is **manipulable**: there exists some profile and some voter who, by reporting a false ranking, obtains an outcome they prefer.

Mind the wording: “there exists some situation,” not “every situation.” Here are the soft spots of the three most common rules, each computed.

**Plurality: abandon your favorite to block your worst.** 100 voters, candidates L (left), R (right), G (green): 47 have \(R > L > G\), 45 have \(L > G > R\), 8 have \(G > L > R\). Plurality: R wins with 47. If the 8 green voters vote sincerely they get their **least preferred** outcome; if they switch to L, L wins 53. Note that L is actually the **Condorcet winner** (L beats R 53:47 and G 92:8), and plurality failed to pick it — the spoiler. The 2000 U.S. presidential election in Florida, where Bush beat Gore by roughly 537 votes while Nader took roughly 97,000, is the textbook illustration (an illustration only — Nader voters' true second preferences cannot be known).

**Borda: bury the main rival.** 50 voters \(A > B > C\), 40 voters \(B > A > C\). Borda: \(A = 50\times 2 + 40\times 1 = 140\), \(B = 50\times 1 + 40\times 2 = 130\), \(C = 0\). A wins. Group two honestly thinks A is second best, but if it reports **\(B > C > A\)**, A falls to 100, B stays at 130, and B wins. **Ranking your main rival below a candidate you actually dislike** is called burying, and every scoring rule is vulnerable to it.

**Instant-runoff (IRV): rank your favorite lower and he wins.** IRV eliminates the candidate with the fewest first places each round and transfers those ballots to their next choice. 100 voters: 49 \(A > B > C\), 25 \(B > C > A\), 26 \(C > A > B\). Round one: A 49, C 26, B 25 — **B is eliminated**, B's 25 go to C: C 51 against A 49, **C wins**. Now suppose 10 of A's supporters falsely report \(B > A > C\). Round one: A 39, B 35, C 26 — **C is eliminated**, C's 26 go to A: A 65 against B 35, **A wins**. A's supporters made A win by **ranking A lower** — the famous failure of **monotonicity** in IRV: gaining support can cost you the election.

Three examples, three ways to lie (compromising, burying, push-over). The theorem guarantees that any fourth non-dictatorial onto rule admits a fourth way to lie.

**The link to the revelation principle.** [[revelation-principle|Stage 5.2]] says any outcome a mechanism implements in equilibrium can be implemented by a direct mechanism in which people report and truth-telling is an equilibrium. Combine the two: **with general ordinal preferences and no transfers, the only dominant-strategy incentive-compatible direct mechanisms are dictatorships; therefore no indirect mechanism can do better in dominant strategies either.**

**So how does VCG escape?** It changes two premises, **and only these two**:

- **Money enters the outcome space**: the outcome is no longer “who is chosen” but “who is chosen plus what each person pays.” Transfers are a new degree of freedom.
- **Preferences are restricted to quasi-linear**: \(\text{utility} = \text{value of the outcome} - \text{payment}\). This is both a **domain restriction** and an injection of **cardinal information**.

With those two, VCG aligns self-interest with total welfare by charging the externality you impose on others. Remove either — different marginal utilities of money, or settings where money is not allowed (school choice in [[school-choice|Stage 7.2]], kidney exchange in [[kidney-exchange|Stage 7.3]]) — and you are back inside Gibbard–Satterthwaite's jurisdiction. Roberts (1979) went further: on quasi-linear domains with unrestricted valuations, the **only** dominant-strategy incentive-compatible allocation rules are “weighted VCG” (affine maximizers). Even the quasi-linear world has its room to maneuver fenced off.

### ④ More boundaries in the same family: from Myerson–Satterthwaite to Sen's liberal paradox

Mechanism design has a whole family of impossibilities, each saying “these wishes cannot all be granted”:

- **Myerson–Satterthwaite (1983)**: one buyer, one seller, private values with overlapping supports — no mechanism is simultaneously **ex post efficient**, **incentive compatible**, **voluntary** and **free of outside subsidy**. [[myerson-satterthwaite|Stage 5.5]] is devoted to it: the theorem version of “why negotiations break down.”
- **Green–Laffont (1977, 1979)**: on general quasi-linear domains, no mechanism achieves **efficiency**, **dominant-strategy incentive compatibility** and **budget balance** together. VCG is efficient and incentive compatible, but the money it collects cannot be handed back without breaking incentives — VCG always “leaks.” **Holmström (1979)** closed the door: on sufficiently smooth domains, Groves mechanisms are the **only** efficient dominant-strategy mechanisms, so the leak cannot be avoided.
- **Holmström's team theorem (1982)**: \(n\) people produce jointly and only total output is observed; if the sharing rule must **exactly** divide the output, no Nash equilibrium yields efficient effort from everyone — you need a principal who does no work and only “breaks the budget.” [[optimal-contracts|Stage 10.1]] draws out what this says about why firms have bosses.
- **Sen's liberal paradox (1970)**: even asking only that each person be decisive over one pair concerning their own private affairs (minimal liberalism), plus Pareto, can produce a cycle. Sen's example: a banned book, three outcomes — the prude reads it (\(p\)), the lewd reads it (\(l\)), nobody reads it (\(n\)). Prude: \(n > p > l\); Lewd: \(p > l > n\). Liberalism: the prude decides \(n\) versus \(p\) \(\to n > p\); the lewd decides \(l\) versus \(n\) \(\to l > n\). Pareto: both prefer \(p\) to \(l\). Together: \(n > p > l > n\), **a cycle**.
- **Roth (1982)** found the same shadow in matching: no stable matching mechanism is strategy-proof for **both** sides; deferred acceptance ([[gale-shapley|Stage 7.1]]) is strategy-proof only for proposers, and the school-choice reforms of [[school-choice|Stage 7.2]] chose sides on exactly this basis.

The common moral: **every mechanism gives something up.** VCG gives up budget balance; majority rule gives up unrestricted domain; Borda gives up IIA; deferred acceptance gives up one side's strategy-proofness. **The designer's job is not to find a costless rule — none exists — but to decide which goal is worth which cost.** That is why the mechanism-design checklist of [[mechanism-checklist|Stage 16.3]] exists.

### ⑤ The designer's responses: restrict the domain, swap an axiom, use money, use chance, use complexity

Every practical escape is a **deliberate sacrifice of one item on the list**.

**Restrict the domain: single-peaked preferences and the median voter.** Black (1948) proved that if all options can be arranged on a line (budgets from small to large, products from simple to elaborate) and every voter's preference has a single peak along it, then **pairwise majority has no cycle** and the winner is the **median** voter's peak. Better still, “pick the median” is **strategy-proof**: misreporting your peak can never pull the median toward your true peak (Moulin 1980 showed that on this domain every strategy-proof, anonymous, efficient rule is a “generalized median”). Example: voters in four cities choose a state capital — 42 live at the west end, 26 in the center-west, 15 in the center-east, 17 at the east end, and everyone prefers cities closer to home. Plurality picks the west end (42 votes, opposed by a majority), IRV picks the east end, Borda and Condorcet methods pick the **center-west** — the median, and the only choice no majority opposes. [[voting-social-choice|Stage 12.3]] develops this.

**Swap an axiom: approval, score and Condorcet methods.** Brams and Fishburn's approval voting lets each voter tick any number of candidates; most ticks wins. It gives up ranking information for “no spoilers, very hard to bury.” Score voting allows 0–10 ratings (giving up the purely ordinal frame). Ranked pairs (Tideman 1987) and the Schulze method (1997) resolve cycles by locking in the strongest pairwise victories and discarding the weakest; they always pick the Condorcet winner when one exists, at the price of being too complex for voters to verify. **All remain under Gibbard–Satterthwaite's jurisdiction** — only the manner and difficulty of manipulation change.

**Use money: quadratic voting.** Lalley and Weyl's (2018) **quadratic voting** lets each person buy votes at a cost of \(n^{2}\) for \(n\) votes: 1 vote costs 1, 5 votes cost 25, 10 votes cost 100. The marginal cost rises linearly with votes, which makes the number of votes a person is willing to buy proportional to how much they care — bringing back the cardinal information Arrow excluded. Its weak point is **identity**: a person who can pose as ten people buys 1 vote each for 10 in total, obtaining the ten votes that should have cost 100. That is the Sybil attack of [[dao-sybil|Stage 18.4]] — every money-based escape from impossibility relocates the problem to “prove you are one person.”

**Use chance: random dictatorship.** Gibbard (1977) proved that if rules may be randomized, the only ones that are strategy-proof and Pareto efficient are of one kind: **draw one voter at random and enact their first choice.** It is fully manipulation-proof (your report matters only when you are drawn, and then honesty is best) and not dictatorial (everyone has a \(1/n\) chance), at the cost of possibly extreme outcomes — a 1% minority decides everything with probability 1%.

**Use complexity: make manipulation hard to compute.** Bartholdi, Tovey and Trick (1989) offered a pragmatic defense: even if a manipulation exists, if **finding the effective false report is NP-hard**, real manipulators may be unable to compute it. For some rules (second-order Copeland; STV, per Bartholdi and Orlin 1991) this holds. The limit: NP-hardness is a worst case, and later work (Procaccia and Rosenschein 2007) showed manipulation is often easy under “typical” preference distributions.

**Back to the founder's desk.** *Feature prioritization by vote.* Four teams rank four features: Sales (30) \(\text{SSO} > \text{API} > \text{Mobile} > \text{Dark mode}\); Engineering (25) \(\text{API} > \text{Dark mode} > \text{SSO} > \text{Mobile}\); Design (20) \(\text{Dark mode} > \text{Mobile} > \text{API} > \text{SSO}\); Support (25) \(\text{Mobile} > \text{SSO} > \text{Dark mode} > \text{API}\). Plurality: SSO wins with 30. Borda (3/2/1/0): SSO 165, API 155, Mobile 145, Dark mode 135 — SSO wins. Condorcet: SSO beats every rival 55:45, a Condorcet winner. Looks solid. But under plurality **Engineering** can vote for Dark mode (its second choice) and Dark mode beats SSO 45 to 30 — Engineering prefers its second choice to its third, so it has the incentive. Under Borda **Design** need only swap API and Mobile and API overtakes SSO 175 to 165. The lesson: **before you prioritize by team vote, ask which team can change the result by changing its ballot** — the “Find a manipulation” button in the demo asks exactly that. *DAO governance* ([[token-governance|Stage 18.2]]): token-weighted plurality is the easiest rule for spoilers and compromising to exploit, and with purchasable votes and forgeable identities, the merits of better rules are all discounted.

**The AI-era twist: aggregating human preferences into one reward function.** RLHF trains a language model by having thousands of labelers make **pairwise comparisons** of model answers, then fitting a reward model to them (the usual Bradley–Terry model is, in effect, a scoring rule). This is social choice through and through: when labelers disagree, whose preferences are aggregated, by what rule, and how minorities are treated — Arrow and Gibbard–Satterthwaite apply in full. Conitzer and co-authors' 2024 position paper, “Social Choice Should Guide AI Alignment,” makes it explicit: current pipelines implicitly choose an aggregation rule without saying which axiom they give up. Anthropic's Constitutional AI (2022) takes another path — a written set of principles instead of case-by-case aggregation — a “rule agreed in advance,” moving the dispute from every vote to the drafting of the constitution. [[mechanism-design-for-ai|Stage 19.2]] formalizes alignment as principal–agent plus social choice.

### ⑥ The honest limits of pessimism: why impossibility makes mechanism design a design discipline

State the pessimism at full strength: some read these theorems as “democracy is a mathematical illusion” or “every vote can be gamed, so rules don't matter.” That reading is wrong, for four reasons.

**First, impossibility theorems are worst-case statements.** Arrow speaks of “all possible preference profiles”; Gibbard–Satterthwaite of “there exists some profile.” Real preferences usually have structure — budgets, tax rates, product complexity — and many decisions fall in nearly single-peaked domains where majority rule is stable and the median is manipulation-proof.

**Second, the world with money is much wider.** VCG, auctions ([[four-auctions|Stage 6.1]]) and quadratic voting all show that when transfers are available and utility is roughly linear in money, “truth is dominant” is achievable. The theorems bite hardest exactly where **money cannot be used** — politics, school choice, organs, value judgments in AI alignment — which is why mechanism design is hardest there, and most needed.

**Third, manipulation needs information.** To gain by lying you must know roughly how others will vote; in large anonymous elections that is hard, so **sincere voting** is common in the lab and the field. The theorems prove the holes exist, not that they will be exploited. But honesty cuts the other way too: in **small groups** — boards, investment committees, interview panels — everyone knows everyone's preferences, and manipulation needs neither computing power nor polls. **Impossibility theorems are more dangerous in small rooms than in general elections.**

**Fourth and most important: because no perfect rule exists, choosing a rule is an act of design.** If a rule satisfying every axiom existed, mechanism design would be a lookup; with that road closed, every mechanism becomes a set of **deliberate trade-offs**: VCG trades budget balance for efficiency, deferred acceptance trades one side's strategy-proofness for stability, random dictatorship trades determinacy for manipulation-proofness, Constitutional AI trades case-by-case aggregation for consistency. The Wilson doctrine ([[behavioral-mechanism-design|Stage 13.2]]), the Hayekian critique ([[hayek-critique|Stage 13.3]]) and robust mechanism design ([[open-problems|Stage ∞.1]]) keep drawing along this border. **The mark of a mature mechanism designer is not the claim to have found a costless rule, but the ability to say what their rule gives up and why it is worth it.**

## @analogy
Picture three flatmates who take turns deciding the weekend plan: hiking, a movie, or staying in for games. Their tastes are perfectly staggered — \(\text{hiking} > \text{movie} > \text{games}\), \(\text{movie} > \text{games} > \text{hiking}\), \(\text{games} > \text{hiking} > \text{movie}\). They agree on “majority rules.”

The trouble is that the majority here runs in a circle: two prefer hiking to the movie, two prefer the movie to games, and two prefer games to hiking. So whoever “chairs” that week's discussion decides the outcome — just let the two options you like least knock each other out first. After a while the three notice that each week's winner tracks who chaired, and begin to suspect each other of playing games. Nobody is. Every step was an honest majority vote. **It is the concept of “the majority” that is spinning.**

They try a different rule: score every option and add up (Borda). Something odd happens again — one week nobody wants to stay in, yet whether “stay in” is on the ballot changes whether hiking or the movie comes first (independence of irrelevant alternatives, violated). They try “first choice only,” and someone votes against their real favorite to block their least favorite (compromising). Every rule has a trick.

Finally they do the grown-up thing: stop hunting for the perfect rule, pick one, and say what it sacrifices — “draw lots for the chair, the chair decides” (random dictatorship: nobody can manipulate, at the price of luck), or “line the three activities up by how tiring they are, each person reports only their preferred level, take the median” (the median voter on a single-peaked domain: manipulation-proof, at the price of handling only one dimension). Arrow and Gibbard–Satterthwaite did not tell them which to choose. They only said: **stop waiting for the perfect rule that does not exist, and pick one whose costs you can own.**

## @misconceptions
- **“Arrow's theorem proves democracy is impossible.”** — Arrow proves that no rule for aggregating **arbitrary** individual rankings into a group ranking satisfies four specific axioms at once. It does not say collective decisions are meaningless; it says every rule must drop one axiom — restrict the domain (single-peaked), allow cardinal information (scores, quadratic voting), or drop independence of irrelevant alternatives (Borda). The theorem's job is to make you **see what you gave up**, not to make you give up.
- **“Gibbard–Satterthwaite says every vote will be manipulated.”** — The theorem guarantees only that **some preference profile exists** in which someone gains by misreporting; in many concrete situations nobody can (try the Condorcet rule on the single-peaked preset in the demo). Manipulation also requires knowing how others will vote, which is hard in large anonymous elections. The theorem is far more dangerous in small rooms — boards, investment committees — than in national elections.
- **“The Borda count is more scientific than majority rule because it uses the whole ranking.”** — Using more information does not mean having no holes. Borda violates independence of irrelevant alternatives: whether a sure loser enters can flip the top two. It is also the easiest rule to bury under — ranking your main rival below a candidate you actually dislike. Every rule is a trade-off; Borda just pays a different price.
- **“VCG already makes truth-telling dominant, so Gibbard–Satterthwaite has been overturned.”** — VCG changes two of the theorem's premises: transfers (money) enter the outcome, and preferences are restricted to quasi-linear. The theorem stands in the world of general ordinal preferences without money. Where money cannot be used (school choice, organs, politics) or utility is not linear in money, you are back in the theorem's territory. Roberts' theorem adds that even in the quasi-linear world the only dominant-strategy rules are weighted VCG.
- **“The Condorcet paradox is a mathematical toy; real groups rarely cycle.”** — In large groups with structured (roughly single-peaked) preferences cycles are indeed rare, but in small committees — three candidates, five or six people — pairwise cycles are not unusual; and even the mere **possibility** of a cycle gives whoever controls the agenda a reason to design the order of votes. That is exactly why charter clauses on who may propose and in what order votes are taken are real power.

## @quiz
1. 100 voters: 35 have \(A > B > C\), 33 have \(B > C > A\), 32 have \(C > A > B\). Under a knockout agenda (two candidates first, the winner against the third), how should a chair who wants B to win order the contests?
   - [ ] A vs B first, winner vs C
   - [ ] B vs C first, winner vs A
   - [x] A vs C first, winner vs B
   - [ ] No ordering can make B win
   > Pairwise: A beats B (67:33), B beats C (68:32), C beats A (65:35) — a cycle. Whoever you want to win must **enter last**: A vs C first, C wins; then C vs B, B wins. That is agenda power.

2. Five voters rank A, B, C: 3 have \(A > B > C\), 2 have \(B > C > A\). Borda (2/1/0) gives \(B > A > C\); after C withdraws, Borda gives \(A > B\). Which of Arrow's axioms does this show Borda violating?
   - [ ] Pareto
   - [x] Independence of irrelevant alternatives (IIA)
   - [ ] Non-dictatorship
   - [ ] Unrestricted domain
   > Nobody's view of A versus B changed (still 3 for A, 2 for B), yet society's A-versus-B ranking flipped because C did or did not enter — exactly an **IIA** violation, and the mathematical core of the spoiler effect.

3. VCG makes truth-telling a dominant strategy without violating Gibbard–Satterthwaite. Which of the theorem's premises does it change?
   - [ ] It applies only to two options, while the theorem needs at least three
   - [ ] It lets a dictator decide the outcome
   - [ ] It makes some options impossible to win (not onto)
   - [x] It adds transfers to the outcome and restricts preferences to quasi-linear
   > VCG handles many outcomes, is not dictatorial, and any allocation can occur. It escapes by **changing premises**: money is in the outcome (allocation plus payments) and preferences are quasi-linear (value minus payment). Where money cannot be used or utility is not linear in money, the theorem applies again.

4. Plurality voting, 100 voters: 47 have \(R > L > G\), 45 have \(L > G > R\), 8 have \(G > L > R\). Which statement is correct?
   - [ ] R is the Condorcet winner, so plurality picked the right candidate
   - [x] G's supporters get their worst outcome by voting sincerely; switching to L makes L win with 53
   - [ ] L's supporters can make L win by switching to G
   - [ ] Nobody in this profile can gain by changing their vote
   > L is the Condorcet winner (L beats R 53:47 and G 92:8), yet plurality picks R. The 8 G supporters who switch to L give L 53 votes and the win — abandoning their favorite to block their worst, moving from their third choice to their second. That is the spoiler effect and compromising manipulation.

5. Which of the following escapes Arrow and Gibbard–Satterthwaite by restricting the preference domain?
   - [x] Arrange all options on a line, let each person report only their ideal point, and take the median
   - [ ] Let everyone rate candidates 0–10 and add the scores
   - [ ] Use quadratic voting so people buy votes with money
   - [ ] Draw one voter at random and enact their first choice
   > Option one is Black's **single-peaked preferences plus the median voter**: it gives up unrestricted domain in exchange for no cycles and strategy-proofness. Scores and quadratic voting introduce **cardinal information** (and relocate the problem to exaggeration and Sybils); random dictatorship introduces **randomness** (Gibbard 1977). All four are exits, but only the first takes the domain-restriction road.

## @further
- [Stanford Encyclopedia of Philosophy: Arrow's Theorem (the definitive survey of the statement, proof and escape routes)](https://plato.stanford.edu/entries/arrows-theorem/)
- [Nobel Prize 1972: Kenneth J. Arrow — social choice and general equilibrium theory](https://www.nobelprize.org/prizes/economic-sciences/1972/arrow/facts/)
- [Allan Gibbard (1973), “Manipulation of Voting Schemes: A General Result,” Econometrica 41(4) — the original theorem](https://www.jstor.org/stable/1914083)
- [Mark Satterthwaite (1975), “Strategy-proofness and Arrow's Conditions,” Journal of Economic Theory 10(2) — the independent proof and its link to Arrow](https://doi.org/10.1016/0022-0531(75)90050-2)
- [Conitzer et al. (2024), “Social Choice Should Guide AI Alignment in Dealing with Diverse Human Feedback” — RLHF preference aggregation as a social-choice problem](https://arxiv.org/abs/2404.10271)
