---
id: school-choice
prereqs: gale-shapley
demo: school-choice-mechanisms
---

# Residency Matching & School Choice: How Roth Fixed a Market

## @hook
[[gale-shapley|Stage 7.1]] gave you a beautiful theorem; this lesson shows how it became a **market that actually runs**. The American market for medical residents spent half a century unraveling — offers made ever earlier, deadlines ever shorter — until a 1952 clearinghouse stabilized it; in 1984 Alvin Roth discovered the clearinghouse was running Gale–Shapley without knowing it. Forty years later the same ideas moved into public-school choice in Boston, New York, New Orleans, Amsterdam and Chile. The central lesson fits in one sentence: **a good mechanism must not only compute a stable outcome, it must make “rank the schools honestly” the best strategy for every ordinary family** — strategy-proofness is not mathematical tidiness, it is a form of fairness.

## @intuition
In the early twentieth century, American medical graduates needed a first hospital job. Hospitals wanted the best students, so they moved their offers earlier: months before graduation, then a year, and by the 1940s **many hospitals were hiring students two full years before they graduated** — before anyone knew who they were hiring. This is **unraveling**: each hospital's move is individually rational (“if I wait, someone else grabs them”), and the sum of those moves is an equilibrium worse for everyone. It is the prisoner's dilemma of [[prisoners-dilemma|Stage 2.1]] in a white coat.

In 1945 the medical schools agreed to withhold transcripts until a fixed date, pulling the timeline back. The market promptly failed a new way: **exploding offers**. A hospital would offer with ten days to reply; students wanted to wait for better hospitals, so windows shrank to three days, then 24 hours, then 12. From 1945 to 1951 the market churned in a panic of “accept or wait.” This is **congestion**: more offers than anyone has time to evaluate.

In 1952 hospitals and students built a central clearinghouse (the NIMP, later the NRMP): both sides submit ranked lists and an algorithm makes the match. It still runs today. Three decades later Alvin Roth opened its rulebook and found **it was running the hospital-proposing deferred-acceptance algorithm Gale and Shapley would publish in 1962**. Then he looked at Britain, where regions had built their own clearinghouses, some producing stable matchings and some not. **The stable ones survived; the unstable ones collapsed.** Stability is the line between a market that lives and one that dies.

By the 1990s the NRMP was in trouble: married couples needed jobs in the same city and the algorithm could not handle them, and students suspected that “the match favors hospitals.” Roth's redesign went live in 1998 — applicant-proposing, with a heuristic for couples. Outcomes barely moved (about one applicant in a thousand was affected), but **trust moved a great deal**. The product of market design is not just an allocation; it is people's confidence in it.

The second story is **school choice**. In 2003 Atila Abdulkadiroğlu and Tayfun Sönmez pointed out that assigning children to public schools is the same matching problem — except that schools have no “preferences,” only **priorities** written into law: siblings, walking distance, a lottery. They analyzed America's most common assignment rule, the “Boston mechanism,” and found a fatal flaw: **rank your favorite school first and miss it, and your second choice is probably gone too**. Savvy parents ranked conservatively; naive parents ranked honestly and lost. They proposed two alternatives: student-proposing deferred acceptance (stable and strategy-proof, but possibly leaving improvements on the table) and Top Trading Cycles (efficient and strategy-proof, but willing to violate priorities). New York switched in 2003, Boston in 2005; New Orleans, Amsterdam and Chile followed. Roth and Shapley shared the 2012 Nobel Prize.

The question for this lesson: **when the rules govern hundreds of thousands of ordinary families, what makes a rule “good”?** The answer uses the incentive compatibility of [[revelation-principle|Stage 5.2]], hits a “you can't have everything” trade-off in the spirit of [[impossibility|Stage 5.4]], and points ahead to Roth's three principles in [[market-design-principles|Stage 7.4]] and to the [[mechanism-design-for-ai|Stage 19.2]] problem of AI agents filling in families' lists.

**In this lesson we break it into six pieces:**

- **① A market's medical chart: unraveling, exploding offers and the 1952 clearinghouse**
- **② School choice as mechanism design: three algorithms, one worked example**
- **③ The reforms and the evidence: Boston, New York and “strategy-proofness as fairness”**
- **④ Details that decide everything: lotteries, list caps and reserved seats**
- **⑤ The founder's allocation problem: seats, transfers and AI agents filling in lists**
- **⑥ Honest limits: stability versus efficiency, and what matching cannot do**

## @mechanics
### ① A market's medical chart: unraveling, exploding offers and the 1952 clearinghouse

Roth's 1984 paper reads a century of one market as a medical chart: three periods, three diseases.

**1900–1945: unraveling.** Competing for students is a dynamic game: if rivals offer at time \(T\), I pick first by offering at \(T - 1\). The equilibrium kept moving earlier until appointments were made about two years before graduation, when a transcript tells you almost nothing. No hospital was a villain — every step was a best response. **Structural problems need structural cures.** The 1945 transcript agreement was a collective commitment in the sense of [[chicken-commitment|Stage 2.3]]: it deleted “offer early” from the strategy set.

**1945–1951: exploding offers.** Deadlines shrank from ten days to twelve hours. A student holding a second-best offer had to accept and possibly forgo something better, or decline and possibly get nothing. This is congestion ([[market-design-principles|Stage 7.4]]): a thick market with no time to evaluate it.

**1952 onward: the clearinghouse.** The NIMP collected complete rankings and ran one algorithm. Roth showed in 1984 that it is **equivalent to hospital-proposing deferred acceptance** — by the theorem of [[gale-shapley|Stage 7.1]], it produces the hospital-optimal stable matching. The market stabilized immediately.

**Why did it survive?** Roth's 1991 study of Britain is close to a natural experiment. In the 1960s and 70s British regions built their own clearinghouses: Edinburgh and Cardiff used algorithms that produce stable matchings; Newcastle, Birmingham and Sheffield used “priority matrices” and other rules that do not. **The stable ones are still in use; the unstable ones were abandoned** — a hospital and student who both preferred each other (a blocking pair, [[gale-shapley|Stage 7.1]]) simply contracted around the clearinghouse. An unstable matching is an invitation to bypass it.

**1995–1998: the redesign.** Two pressures forced change. **Couples** must submit joint lists (“I go to A and my partner to B”), and Roth had shown in 1984 that with couples a stable matching may not exist. And **trust**: student organizations argued the hospital-proposing version favored hospitals — theoretically correct by [[gale-shapley|Stage 7.1]] — and students wondered whether to game their lists. Roth and Elliott Peranson's redesign, live in 1998, **switched to applicant-proposing** and handled couples with a heuristic (match singles first, then insert couples one at a time). Their 1999 evaluation found the two versions differed for **roughly one applicant in a thousand**: with short, correlated lists the set of stable matchings is tiny. But applicant-proposing made honest ranking a dominant strategy. **Small change in outcomes, large change in trust** — the key to the school reforms.

Roth distilled the history into three conditions a market needs ([[market-design-principles|Stage 7.4]]): **thick**, **uncongested**, and **safe** (participating honestly does not hurt you). The 1952 clearinghouse solved the first two; the 1998 redesign solved the third.

### ② School choice as mechanism design: three algorithms, one worked example

Abdulkadiroğlu and Sönmez (2003) swapped “hospital” for “school” and pointed at the crucial difference: **schools are not players**. A school's ranking is a **priority order** fixed by policy — walk zone, siblings, lottery. Schools cannot lie and have no welfare, so we care about students only:

- **Stability** becomes **elimination of justified envy** (Balinski–Sönmez 1999): no student \(i\) prefers school \(s\) to her assignment while \(s\) admitted someone with lower priority than \(i\); plus non-wastefulness — nobody is turned away from a school with an empty seat.
- **Pareto efficiency**: no other assignment makes every student weakly better off and someone strictly better off.
- **Strategy-proofness**: honest ranking is a dominant strategy — the dominant-strategy incentive compatibility of [[revelation-principle|Stage 5.2]].

Run all three mechanisms on one example: four students, three schools; Elm has 1 seat, Oak 1, Pine 2.

<table class="pm"><tr><th>Student</th><th>True preferences</th><th>School</th><th>Priority (high → low)</th></tr><tr><th>Ann</th><td>Oak &gt; Elm &gt; Pine</td><th>Elm (1 seat)</th><td>Ann &gt; Cai &gt; Ben &gt; Dee</td></tr><tr><th>Ben</th><td>Elm &gt; Oak &gt; Pine</td><th>Oak (1 seat)</th><td>Ben &gt; Ann &gt; Dee &gt; Cai</td></tr><tr><th>Cai</th><td>Elm &gt; Oak &gt; Pine</td><th>Pine (2 seats)</th><td>Cai &gt; Dee &gt; Ann &gt; Ben</td></tr><tr><th>Dee</th><td>Oak &gt; Pine &gt; Elm</td><th></th><td></td></tr></table>

**Mechanism 1: the Boston mechanism (immediate acceptance).** Round 1 looks only at first choices; each school admits in priority order, **immediately and permanently**, until full. Round 2 sends rejected students' second choices to schools that **still have seats**, again permanently. And so on.

- Round 1: Ben and Cai both rank Elm first; Cai outranks Ben, so Cai gets Elm. Ann and Dee both rank Oak first; Ann outranks Dee, so Ann gets Oak.
- Round 2: Ben's second choice, Oak, is **already full** — Ben is skipped. Dee's second choice, Pine, has room — Dee gets Pine.
- Round 3: Ben's third choice, Pine, has one seat left. Ben gets Pine.

Result: Ann→Oak, Ben→Pine, Cai→Elm, Dee→Pine. Now suppose Ben **lies** and ranks Oak first: in round 1 he has top priority at Oak and gets it; Ann is out, finds Elm full and takes Pine. Ben jumps from third choice to second. **Ranking your true first choice costs you your second** — while you gambled on your favorite, other people's first choices filled your fallback. Ergin and Sönmez (2006) showed that the Nash equilibria of the Boston game are exactly the stable matchings under true preferences — so what fully informed experts game their way to is never better than what deferred acceptance simply hands you.

**Mechanism 2: student-proposing deferred acceptance.** [[gale-shapley|Stage 7.1]], with admissions **tentative** until the end:

- Round 1: Ann→Oak, Ben→Elm, Cai→Elm, Dee→Oak. Elm holds Cai (\(\text{Cai} > \text{Ben}\)); Oak holds Ann (\(\text{Ann} > \text{Dee}\)).
- Round 2: Ben→Oak; \(\text{Ben} > \text{Ann}\), so Oak **swaps**: holds Ben, rejects Ann. Dee→Pine, held.
- Round 3: Ann→Elm; \(\text{Ann} > \text{Cai}\), so Elm holds Ann and rejects Cai.
- Round 4: Cai→Oak; \(\text{Ben} > \text{Cai}\), rejected.
- Round 5: Cai→Pine, held alongside Dee. Done.

Result: Ann→Elm, Ben→Oak, Cai→Pine, Dee→Pine. Stability check: Ben wants Elm, but \(\text{Ann} > \text{Ben}\) there; Cai wants Elm and Oak, but Ann and Ben outrank Cai; Dee wants Oak, but \(\text{Ben} > \text{Dee}\). No justified envy: **stable**. By Dubins–Freedman (1981) and Roth (1982) it is strategy-proof for students — no list gets Ben into Elm. But Ann and Ben each got a second choice, and **if they swapped, both would get their first choice** with nobody else touched. The outcome is **not Pareto efficient**. Why no swap? Because afterwards Cai would have justified envy at Elm (Cai outranks Ben there). Stability blocked the improvement. Ergin (2002) proved deferred acceptance is always Pareto efficient if and only if priorities are “acyclic” — and real priorities almost never are.

**Mechanism 3: Top Trading Cycles (TTC).** A generalization of the Shapley–Scarf (1974) housing algorithm, credited to David Gale. Each round: every school with seats **points** to its highest-priority unassigned student (handing her a ticket); every student points to her favorite school with seats left. There is always a cycle; everyone on it gets the school she points to, and leaves.

- Round 1: Elm→Ann, Oak→Ben, Pine→Cai; Ann→Oak, Ben→Elm, Cai→Elm, Dee→Oak. Cycle Ann→Oak→Ben→Elm→Ann: **Ann and Ben trade tickets**. Ann gets Oak, Ben gets Elm.
- Round 2: Pine→Cai, Cai→Pine. Cai gets Pine; then Dee→Pine.

Result: Ann→Oak, Ben→Elm, Cai→Pine, Dee→Pine. Ranks 1, 1, 3, 2, average 1.75 — better than deferred acceptance's 2, 2, 3, 2 (average 2.25). **Pareto efficient and strategy-proof** (Abdulkadiroğlu–Sönmez 2003). But not stable: Cai outranks Ben at Elm and watches Ben walk in. A district must be able to tell Cai's parents, “Elm gave its ticket to Ann, and Ann traded it to Ben” — a sentence that may not survive a school-board meeting.

<figure><svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arSCen" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker><marker id="arSCenR" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--red)"/></marker><g id="colSCen" font-size="10.5" fill="var(--ink)"><g fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.5"><circle cx="38" cy="70" r="12"/><circle cx="38" cy="115" r="12"/><circle cx="38" cy="160" r="12"/><circle cx="38" cy="205" r="12"/></g><g fill="var(--surface-2)" stroke="var(--line)"><rect x="150" y="70" width="76" height="24" rx="6"/><rect x="150" y="125" width="76" height="24" rx="6"/><rect x="150" y="180" width="76" height="24" rx="6"/></g><text x="38" y="74" text-anchor="middle">Ann</text><text x="38" y="119" text-anchor="middle">Ben</text><text x="38" y="164" text-anchor="middle">Cai</text><text x="38" y="209" text-anchor="middle">Dee</text><text x="188" y="86" text-anchor="middle">Elm · 1 seat</text><text x="188" y="141" text-anchor="middle">Oak · 1 seat</text><text x="188" y="196" text-anchor="middle">Pine · 2 seats</text></g></defs><use href="#colSCen"/><use href="#colSCen" x="240"/><use href="#colSCen" x="480"/><g font-size="12.5" font-weight="700" fill="var(--ink)" text-anchor="middle"><text x="120" y="20">Boston (honest lists)</text><text x="360" y="20">Deferred acceptance</text><text x="600" y="20">Top Trading Cycles</text></g><g font-size="10" fill="var(--muted)" text-anchor="middle"><text x="120" y="36">stable ✗ · Pareto ✓ · manipulable ✓</text><text x="360" y="36">stable ✓ · Pareto ✗ · manipulable ✗</text><text x="600" y="36">stable ✗ · Pareto ✓ · manipulable ✗</text></g><g stroke="var(--orange)" stroke-width="1.8" fill="none" marker-end="url(#arSCen)"><line x1="53" y1="70" x2="146" y2="135"/><line x1="53" y1="160" x2="146" y2="84"/><line x1="53" y1="205" x2="146" y2="194"/><line x1="293" y1="70" x2="386" y2="80"/><line x1="293" y1="115" x2="386" y2="135"/><line x1="293" y1="160" x2="386" y2="190"/><line x1="293" y1="205" x2="386" y2="196"/><line x1="533" y1="70" x2="626" y2="135"/><line x1="533" y1="115" x2="626" y2="84"/><line x1="533" y1="160" x2="626" y2="190"/><line x1="533" y1="205" x2="626" y2="196"/></g><line x1="53" y1="115" x2="146" y2="190" stroke="var(--red)" stroke-width="2.2" marker-end="url(#arSCenR)"/><path d="M262 70 C 248 82, 248 103, 262 115" stroke="var(--green)" stroke-width="1.5" fill="none" stroke-dasharray="4 3"/><line x1="533" y1="156" x2="626" y2="90" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="4 3"/><g font-size="10" text-anchor="middle"><text x="120" y="250" fill="var(--red)">Ben ranks Elm first → Oak fills up → Pine</text><text x="120" y="266" fill="var(--muted)">Ranking Oak first would get him Oak (2nd)</text><text x="360" y="250" fill="var(--green)">No justified envy; Ann↔Ben swap helps both</text><text x="360" y="266" fill="var(--muted)">but the swap gives Cai justified envy at Elm</text><text x="600" y="250" fill="var(--red)">Cai outranks Ben at Elm yet Ben gets in</text><text x="600" y="266" fill="var(--muted)">average rank 1.75 — the best of the three</text></g></svg><figcaption>One instance, three mechanisms. Boston punishes Ben's honesty; deferred acceptance is stable but leaves the Ann–Ben win-win swap on the table; TTC takes the efficiency and gives Cai justified envy. When priorities contain cycles, stability, efficiency and strategy-proofness cannot all be had.</figcaption></figure>

The three lines under the panel titles — stable / Pareto / manipulable — are the thing to remember. And it is not a failure of ingenuity: Roth (1982) proved that no stable mechanism is strategy-proof for both sides, and in the school setting stability and Pareto efficiency are generally incompatible too. It is the echo, in matching markets, of the impossibility results of [[impossibility|Stage 5.4]]: **you must choose what to give up.**

### ③ The reforms and the evidence: Boston, New York and “strategy-proofness as fairness”

**New York City high schools (2003).** Before the reform, roughly 90,000 eighth-graders applied each year: five schools per list, schools making offers independently, students sitting on several offers at once. After several rounds **roughly 30,000 students** had no offer and were assigned administratively — a textbook congested market. Abdulkadiroğlu, Pathak and Roth helped the city switch to student-proposing deferred acceptance with lists of up to twelve schools, first used for fall 2003; administrative assignments fell to **roughly 3,000** (all figures approximate). Many New York schools are selective and have genuine preferences, so the case is closer to the residency market; [[case-matching-reforms|Stage 15.5]] opens it in full.

**Boston (2005).** The “Boston mechanism” is named for this city. A 2005 analysis found that many parents ranked two over-demanded schools in their top two — schools that would fill in round one — so they were **effectively using one choice**. A local parents' group had written a guide: pick a first choice you have a realistic shot at, and a safe second. In July 2005 the School Committee adopted student-proposing deferred acceptance, with a rationale worth copying: the new mechanism would let families “focus all their energy on figuring out what they really want.”

**Pathak and Sönmez (2008): making fairness precise.** “Leveling the Playing Field” splits parents into **sophisticated** (they rank strategically) and **sincere** (they rank honestly). Under Boston, they prove, sophisticated parents' equilibrium outcomes are **weakly better** than under any stable matching — the sophisticated gain systematically at the sincere's expense. Under deferred acceptance the sincere strategy is the optimal one, so both groups start level. **This is the argument that strategy-proofness is a fairness property**: not that it is more efficient (deferred acceptance can be less efficient), but that **your outcome no longer depends on how much game theory you know**. For a public institution that is close to non-negotiable. It is also a central specimen for the behavioral mechanism design of [[behavioral-mechanism-design|Stage 13.2]]: real populations mix the sophisticated and the naive ([[level-k|Stage 9.3]]'s level-k thinking), and mechanisms must be designed for the mix.

**New Orleans (2012–13), Amsterdam (2015), Chile (2016 onward).** New Orleans's OneApp became the first large-scale adopter of TTC in 2012 and switched to deferred acceptance a year later — one reason was exactly Cai's story: parents would not accept “a lower-priority child got the school I wanted.” Amsterdam moved to deferred acceptance in 2015 with a separate lottery at every school, drew heavy complaints, and switched to a single lottery in 2016 (next section explains why). Chile has been phasing in a nationwide deferred-acceptance system since 2016, one of the largest anywhere.

**What does the evidence say?** Keep three layers apart. (a) **Process**: after reforms, the numbers unassigned, administratively placed or appealing fall sharply — the firmest evidence. (b) **Outcomes**: old lists were not truthful, so researchers back out true preferences by structural estimation; for New York the estimates show clear welfare gains (Abdulkadiroğlu, Agarwal and Pathak 2017). (c) **School quality**: the evidence is **mixed**. Credit the mechanism with (a) and (b), not (c).

### ④ Details that decide everything: lotteries, list caps and reserved seats

Deferred acceptance is a skeleton; three implementation details each move thousands of children.

**One lottery or many?** Priorities are coarse (siblings, walk zone, everyone else) and ties are broken by lottery: a **single tie-breaker** (one number per student, used everywhere) or **multiple tie-breakers** (each school draws separately). Intuition says multiple is fairer — an unlucky child should not be last everywhere. But Abdulkadiroğlu, Pathak and Roth (2009) proved, and confirmed with New York data, that **the single lottery is better**. With a single tie-breaker the deferred-acceptance outcome is not Pareto dominated by any other stable matching; with multiple tie-breakers it can be, because separate lotteries manufacture artificial cycles in the priority structure — exactly the kind that produced the blocked Ann–Ben swap in ②. In New York simulations the single lottery gave thousands more students a higher-ranked school. Amsterdam learned this in 2015 and switched in 2016.

**List caps: why truncating the list destroys strategy-proofness.** Many cities let families rank only \(k\) schools (Boston once five, New York twelve). Haeringer and Klijn (2009) proved that once \(k\) is below the number of schools, deferred acceptance is **no longer strategy-proof**. If your true top \(k\) are all popular, ranking honestly may leave you in administrative assignment; the rational move is to trade one popular choice for a “safety school.” Cap the lists in ② at two: Cai honestly lists Elm, Oak — both taken by higher-priority students — and **ends up unassigned**; listing Elm, Pine gets Cai into Pine. Calsamiglia, Haeringer and Klijn (2010) confirmed it in the laboratory: truth-telling falls sharply and both stability and efficiency suffer. **If you want to tell parents “rank honestly,” do not impose a binding cap.** New York's twelve follows this logic.

**Reserved seats and processing order.** Boston used to reserve 50% of each school's seats for its walk zone. Dur, Kominers, Pathak and Sönmez (2018) found that **whether reserved seats are processed before or after open seats changes the outcome dramatically**. Boston filled walk-zone seats first, then open seats, with one lottery number for both. Walk-zone students with good numbers used up the reserved seats — even though they would also have won open seats — and then competed for open seats with everyone else. The share walk-zone children actually received depended on the processing order, not on the “50%” in the policy. **The goal is written on paper; the processing order decides the allocation.** Boston abolished walk-zone priority in 2013. The same issue appears in India's caste reservations and Chicago's income-tier admissions.

**Communication: “rank honestly” has to be earned.** Districts tell parents to list schools in true order. That is honest only when the mechanism deserves it — no binding cap, single lottery, student-proposing. Let any detail slip and the advice becomes a trap for sincere families. **Explainability is a design constraint**: a rule that cannot be explained to a parent in one true sentence probably should not be adopted.

### ⑤ The founder's allocation problem: seats, transfers and AI agents filling in lists

Replace “school” with any setting with **limited seats, preferences on both sides and no prices**, and the same three-way choice appears.

**An internal transfer market.** A 400-person company opens transfers each quarter: four engineers apply for openings on three teams (1, 1 and 2 seats), and teams rank candidates. The default is **first come, first served, or “managers pick”** — structurally the Boston mechanism: apply to the hot team, lose, and your second choice is filled. The result is Ben's story: sophisticated employees sound out their odds first, sincere employees apply honestly and get nothing. **The symptoms are easy to spot**: lobbying before applications open, resentment after rejections, a stream of “why didn't I get it?” to HR. Switch to student-proposing deferred acceptance and one kind of complaint survives: “I was ranked below someone with higher priority.” That one can be explained.

**Beta seats.** A product opening a beta in waves — three feature groups with limited slots, a priority order over users (paid tier, activity) — run “first pick, first served” shows Boston's fingerprints: users submitting at midnight and listing their real favorite as a “safe” second. This may be a good case for TTC: each group hands tickets to its high-priority users and lets them trade; nothing says “priority must not be violated,” so efficiency can win. **Before choosing a mechanism, ask: are the priorities an obligation or a suggestion?** Obligation points to deferred acceptance; suggestion permits TTC.

**The transparency dividend.** A rough, hypothetical quantification: in a 2,000-user, five-group beta run “first pick, first served,” on the order of 10–15% of users file a complaint; under a strategy-proof rule the complaint changes from “I didn't know how to play this” to “those are the rules,” and volume tends to fall to a few percent. **Support stops explaining why you were outplayed and starts explaining the rules.** A general principle of platform design ([[platforms-as-designers|Stage 7.5]]): the less a rule requires users to be clever, the lower the support cost and the higher the trust.

**Exploding offers are a symptom.** If your hiring process says “reply within 48 hours or the offer lapses,” you are living in the 1945–51 residency market. One company cannot build a clearinghouse, but it can align decision windows and replace exploding deadlines with a credible waitlist ([[market-design-principles|Stage 7.4]]).

**The AI era: agents filling in lists for families.** Imagine every family has an LLM agent that reads the priority rules, scrapes past cutoffs and simulates every round of the Boston mechanism. Optimistic version: everybody becomes sophisticated and the gap closes — but the Boston equilibrium requires each player to **predict everyone else's strategy accurately**, and tens of thousands of agents optimizing against each other more likely land in a churning non-equilibrium. Pessimistic version: agent quality stratifies (the paid agent is better) and the gap gets a new name. Either way: **manipulable mechanisms get gamed at scale; strategy-proof mechanisms are immune to how clever the agents are** — under deferred acceptance, the strongest agent can only tell you “rank honestly.” [[mechanism-design-for-ai|Stage 19.2]] generalizes this to mechanisms for AI agents; [[ai-agents-players|Stage 19.1]] asks how equilibrium itself changes when agents play agents.

### ⑥ Honest limits: stability versus efficiency, and what matching cannot do

**“Deferred acceptance leaves win-win trades on the table.”** Entirely correct — the Ann–Ben swap in ② is right there. Kesten's (2010) “efficiency-adjusted deferred acceptance” lets students waive priorities that do not help them but block others, recovering part of the loss. But every recovery costs one of two things: someone's priority (a political and legal cost) or strategy-proofness (Kesten's mechanism is manipulable under complete information). **The trade-off is real, not designer laziness.**

**“Priorities themselves are politics.”** Also true. Who should come first — the nearby child, the sibling, the low-income family? — is not a question an algorithm can answer. Mechanism design takes priorities as input and executes them fairly; it cannot decide what they should be. Treating “the algorithm is fair” as proof that “the priorities are fair” is a sleight of hand.

**“Did choice make schools better?”** The evidence is mixed: some studies find competitive pressure improving schools, others find deepening stratification. Credit the mechanism with “a cleaner process, more trust, fewer administrative assignments” — but **matching allocates; it does not create**. If a city has good schools for only 30% of its children, the best algorithm only decides who gets the 30%. Market design fixes how a market **runs**; it cannot conjure supply.

**“The algorithm launders inequality.”** The criticism to take most seriously. Strategy-proofness levels the “knows game theory” dimension but does nothing about where you can afford to live or which networks you belong to — and by legitimizing the allocation it can quiet questions about what happens upstream. The right response is the “necessary, not sufficient” stance of [[entrepreneur-as-designer|Stage 13.5]]: first stop punishing honesty, then go after priorities and supply.

Roth calls market design **economic engineering**: an engineer neither refuses to build a bridge because it cannot cure traffic, nor pretends it can. Next ([[kidney-exchange|Stage 7.3]]): a market with no priorities at all, only lives at stake — kidney exchange.

## @analogy
Picture a bakery that puts out three limited items every morning — one croissant, one bagel, two slices of toast — for four regulars with their own favorites. The owner has house rules about who is served first: longest-standing customers, then neighbors, then straws.

**Rule one (shout and be served, Boston):** everyone shouts a favorite and the owner hands it over on the spot by the house rules; those who missed shout a second choice — but it was usually handed out in the first round. So the clever regular doesn't shout “croissant,” which she might lose; she shouts “bagel,” which she is sure of. The honest regular shouts “croissant,” loses it, and ends up with toast. The owner spends every morning explaining why.

**Rule two (hold it, don't own it yet, deferred acceptance):** everyone shouts a favorite and the owner **sets it in front of you without it being yours**; if someone with a better claim asks, it moves to them and you ask for your second choice; everything is finalized at the end. Nobody needs to be clever. Occasionally two regulars end up holding each other's favorite; a swap would make both happier — but the owner refuses, because a third regular could then say, “I had a better claim to that croissant.”

**Rule three (tickets, then trade, TTC):** the owner hands out one claim ticket per item by the house rules, then lets ticket-holders trade until everyone is as happy as they can be. Everyone is satisfied — except the regular with the stronger claim to the croissant, who watched someone else trade a ticket to get it.

Three rules, each with one indefensible thing. This lesson is about which one to accept — and why almost every public-school system chose the second.

## @misconceptions
- **“Deferred acceptance is student-optimal, so it is the most efficient allocation.”** — It is optimal for students **among stable matchings**, not among all allocations. In ②, swapping Ann and Ben would give both their first choice; deferred acceptance refuses, because the swap creates justified envy for Cai. When priorities contain cycles, stability and Pareto efficiency are generally incompatible (Ergin 2002; Abdulkadiroğlu–Sönmez 2003).
- **“The problem with the Boston mechanism is that it is random and unfair.”** — The problem is not randomness but **manipulability**: ranking a popular school first can cost you your second choice as well. That turns list-filling into a game of information and calculation in which sophisticated parents systematically gain at sincere parents' expense (Pathak–Sönmez 2008). Under deferred acceptance, honest ranking is optimal and both groups start level.
- **“Once you use deferred acceptance, you can safely tell parents to rank honestly.”** — Only if the details cooperate. Cap the list at \(k\) schools with \(k\) below the number of schools and deferred acceptance stops being strategy-proof (Haeringer–Klijn 2009): a family whose true top \(k\) are all popular should insert a safety school. Multiple lotteries and the processing order of reserved seats also change outcomes. “Rank honestly” is honest advice only when the mechanism has earned it.
- **“The 1998 switch to applicant-proposing greatly improved students' matches.”** — Roth and Peranson's 1999 evaluation found the two versions produced nearly identical outcomes on real data, affecting roughly one applicant in a thousand, because short and correlated rank lists make the set of stable matchings tiny. What changed was **trust**: honest ranking became a dominant strategy and students stopped suspecting the match favored hospitals.
- **“TTC is efficient and strategy-proof, so it is obviously better than deferred acceptance.”** — TTC violates priorities: a higher-priority student can watch a lower-priority one enter her school by trading tickets. New Orleans adopted TTC in 2012 and switched to deferred acceptance a year later largely for this reason. When priorities carry legal or moral weight, stability usually outranks efficiency; when priorities are only suggestions, TTC is the better tool.

## @quiz
1. When Roth studied the American residency clearinghouse (NIMP/NRMP, founded 1952) in 1984, what did he find?
   - [x] Its algorithm was equivalent to hospital-proposing deferred acceptance, discovered a decade before Gale and Shapley's 1962 paper
   - [ ] Its algorithm was equivalent to Top Trading Cycles
   - [ ] It did not produce stable matchings and was quickly abandoned
   - [ ] It was the student-proposing deferred-acceptance algorithm
   > Roth found the 1952 algorithm **equivalent to hospital-proposing deferred acceptance** — practitioners had found it ten years before the theorem was published. It produced stable matchings, which is why it survived (Roth's 1991 comparison of British regional markets confirmed the link between stability and survival). The switch to applicant-proposing came only in 1998.

2. In this lesson's 4-student, 3-school example, Ben's true preferences are \(\text{Elm} > \text{Oak} > \text{Pine}\). Under the Boston mechanism, what does Ben get if he ranks honestly, and what if he ranks Oak first?
   - [ ] Honest: Elm; Oak-first: Oak
   - [ ] Honest: Oak; Oak-first: Oak
   - [x] Honest: Pine; Oak-first: Oak
   - [ ] Honest: Pine; Oak-first: Pine
   > Honest: in round 1 Ben loses Elm to higher-priority Cai; in round 2 his second choice Oak was already filled by Ann in round 1; he gets Pine in round 3. Oak-first: in round 1 Ben has top priority at Oak and gets it. **Ranking your true first choice costs you your second** — the manipulability of the Boston mechanism.

3. What is Pathak and Sönmez's (2008) argument in “Leveling the Playing Field” that strategy-proofness is a fairness property?
   - [ ] Strategy-proof mechanisms always produce Pareto-efficient allocations
   - [x] Under the Boston mechanism, sophisticated parents' equilibrium outcomes are weakly better than under any stable matching, at sincere parents' expense; under deferred acceptance honest ranking is optimal, so both groups start level
   - [ ] Strategy-proofness prevents schools from manipulating priorities
   - [ ] Strategy-proofness lowers administrative costs, which is fairer
   > The argument is not about efficiency (deferred acceptance can be less efficient) but about **outcomes no longer depending on how much game theory you know**. Under Boston the sophisticated gain systematically from the sincere; under deferred acceptance the sincere strategy is already the best one.

4. Why does capping deferred-acceptance rank lists at \(k\) schools (\(k\) below the number of schools) destroy strategy-proofness?
   - [ ] Because schools can then alter their priorities
   - [ ] Because there are too few rounds for the algorithm to converge to a stable matching
   - [x] Because a student whose true top \(k\) are all popular may get none of them, so the rational move is to swap one popular choice for a safety school — honesty is no longer dominant
   - [ ] Because capping lists turns the lottery into multiple tie-breaking
   > Haeringer–Klijn (2009): under a truncated list an honest student can end up unassigned (in the example Cai's honest “Elm, Oak” yields nothing while “Elm, Pine” yields Pine), so there is an incentive to insert a safety school. Calsamiglia et al. (2010) confirmed the drop in truth-telling experimentally. If you want to tell parents to rank honestly, do not impose a binding cap.

5. A company must assign four engineers who requested transfers to three teams (1, 1 and 2 seats). Team rankings of candidates are only advisory — no legal or moral entitlement — and the company cares most about allocative efficiency. By this lesson's analysis, which mechanism fits best?
   - [ ] First come, first served (structurally the Boston mechanism), because it is simplest
   - [ ] Hospital-proposing deferred acceptance, because it is optimal for the teams
   - [x] Top Trading Cycles: Pareto-efficient and strategy-proof, and violating advisory priorities carries no political cost here
   - [ ] Student-proposing deferred acceptance, because it is always Pareto-efficient
   > First ask whether priorities are obligations or suggestions. When they are suggestions, TTC's instability costs nothing, while its Pareto efficiency and strategy-proofness are exactly what you want. First come, first served gets gamed by sophisticated employees; deferred acceptance is stable but **not** always Pareto-efficient (so option D's reasoning is wrong).

## @further
- [Nobel Prize in Economic Sciences 2012 (Roth and Shapley) — official summary: the theory of stable allocations and the practice of market design](https://www.nobelprize.org/prizes/economic-sciences/2012/summary/)
- [Abdulkadiroğlu & Sönmez (2003), “School Choice: A Mechanism Design Approach”, AER — the founding paper; Boston vs deferred acceptance vs TTC](https://www.aeaweb.org/articles?id=10.1257/000282803322157061)
- [Roth & Peranson (1999), “The Redesign of the Matching Market for American Physicians”, AER — the full record of the 1995–98 NRMP redesign](https://www.aeaweb.org/articles?id=10.1257/aer.89.4.748)
- [Pathak & Sönmez (2008), “Leveling the Playing Field: Sincere and Sophisticated Players in the Boston Mechanism”, AER — strategy-proofness as fairness](https://www.aeaweb.org/articles?id=10.1257/aer.98.4.1636)
- [Abdulkadiroğlu, Pathak & Roth (2009), “Strategy-proofness versus Efficiency in Matching with Indifferences: Redesigning the NYC High School Match”, AER — single vs multiple tie-breaking and the efficiency cost of stability](https://www.aeaweb.org/articles?id=10.1257/aer.99.5.1954)
