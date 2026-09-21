export default {
  id: "case-matching-reforms",
  stage: 15,
  order: 5,
  title: "Case: From the NRMP to New York School Choice — Market Design on the Ground",
  difficulty: "mastery",
  prereqs: ["school-choice", "market-design-principles", "gale-shapley"],

  oneLiner:
    "Stage 7.1 and 7.2 explained **why** deferred acceptance is the right rule. This lesson is about **how a right rule gets installed inside a real institution**: the 1995–98 redesign of the American residency match (NRMP), New York City's 2003 high-school match, Boston's 2005 public debate, and the successes, controversies and one outright failure that followed — New Orleans, Amsterdam, Chile, kidney exchange, and the federal law-clerk market. What carries a mechanism from a paper to a launch is not a theorem but **data diagnosis, simulation on real preferences, engineering compromises for constraints the theory ignores, a champion inside the institution, one behavioral instruction parents can understand, and the political honesty to treat priorities as values rather than parameters**. The same seven steps apply to any allocation system a founder runs: staffing, sales territories, cohort admissions, two-sided matching.",

  intuition: `
In 1995 the American Medical Student Association passed a resolution publicly questioning the National Resident Matching Program — the clearinghouse that since 1952 had paired some twenty thousand new doctors a year with residency programs. The complaint sounds like what users say about algorithmic platforms today: **“this algorithm was designed for the hospitals, not for us.”** Students suspected the hospital-proposing version favored hospitals, and they had heard a result from the game theorists: under it, a student can sometimes do better by **not** listing her true preferences.

A mechanism that had run for four decades and was credited with curing the market's unraveling faced a crisis of trust. The NRMP board did something bold: it hired an economist — Alvin Roth — to **redesign** the algorithm, and made the process public. The paper Roth and Elliott Peranson published in the *American Economic Review* in 1999 has a telling word in its title: **“engineering.”** That word is this lesson's theme.

Stage 7.1 covered why Gale–Shapley always produces a stable matching; Stage 7.2 covered Roth's 1984 discovery that the NRMP had stumbled onto it in 1952, and why school choice is the same problem. Those lessons answer “**which rule is right.**” This one asks: **how does a right rule get adopted, trusted, enforced — and still be running a decade later?** Three facts to start with:

- **Theory says truth-telling is dominant; only half the participants believe it.** Boston's 2005 data showed many families filling out forms by neighborhood folk wisdom; after the change, the district spent years persuading them that “you can now rank honestly.” A property has to be **explained** before it becomes behavior.
- **The theory's world has no married couples.** The real NRMP has over a thousand couples a year who want two positions in one city. Roth proved in 1984 that with couples **a stable matching may not exist at all**. Designers must use heuristics and test on data that they “almost always” work.
- **Mechanisms are not chosen in a vacuum; they are voted on in a committee room.** Boston's committee in 2005 was won over by a fairness argument: the new mechanism “levels the playing field” between sophisticated and naive families. New Orleans ran top trading cycles (TTC) for one year and switched to deferred acceptance because parents could not accept “someone with lower priority got the school I wanted.” **The mechanism that wins is rarely the most efficient; it is the one that can be explained and survive politics.**

For founders, the point is not school choice. Every company has “who gets what” problems: engineers to projects, reps to territories, applicants to cohorts, supply to demand on your platform. Stage 7.5 showed that platforms are market designers; this lesson is about **what happens after the design is done** — and why “simulate first, deploy second” should be an iron rule. Stage 16.3's checklist and the Stage ∞.3 capstone reuse the playbook built here.

**In this lesson we break it into six pieces:**

- **① NRMP 1995–98: how a crisis of trust became an engineering project**
- **② New York 2003: turning thirty thousand administrative assignments into three thousand**
- **③ Boston 2005: how the fairness argument won, and the second-order lesson of the walk zones**
- **④ Other fronts: successes, controversies, and one failure**
- **⑤ The implementation playbook: seven steps and a bootcamp-admissions mini-case**
- **⑥ Honest limits: allocating is not creating, and theory is not behavior**
`,

  mechanics: `
### ① NRMP 1995–98: how a crisis of trust became an engineering project

**The trigger.** After the 1995 resolution, the NRMP commissioned Roth to evaluate the match, then him and Peranson to design a new algorithm. The pressure was not only from students: in 2002 residents filed a class action, *Jung v. AAMC*, alleging that the match and the hospitals' associations suppressed wages in violation of antitrust law. As reported, Congress inserted a clause into a 2004 pension bill declaring that participation in a match is not in itself evidence of an antitrust violation, and the suit was dismissed. **Once an allocation mechanism becomes infrastructure, it faces game-theoretic, legal and political challenges at once**, and the designer cannot answer only the first.

**The constraints.** Textbook deferred acceptance (Stage 7.1) assumes independent applicants, independent positions and complete preferences. The real NRMP violates all three:

- **Couples.** A thousand or more couples a year rank **pairs** like (hospital A, hospital B), not two separate lists. Roth showed in 1984 that with couples a stable matching may not exist — one couple that only accepts a same-city pair plus one single competitor suffices to build an example where every matching has a blocking pair. The theorem does not guarantee existence; the designer still has to produce a result every March.
- **Positions that revert.** If a program's advanced tier under-fills, the empty seats revert to its preliminary tier: capacity depends on the outcome.
- **Supplemental rank lists.** Conditional lists: “if I match to program X, here is how I rank preliminary positions.”

**The design choices.** Three principles. First, **switch to applicant-proposing** — not to change the outcome (it barely changed) but to make truth-telling a dominant strategy for applicants (Stage 5.2's dominant-strategy incentive compatibility), answering the trust crisis head-on. Second, **handle couples with a heuristic**: match singles by deferred acceptance, add couples one at a time, let the displaced re-propose, iterate until stable — Roth and Vande Vate's (1990) “random paths to stability.” Convergence is not guaranteed, but on real data it almost always happens; Kojima, Pathak and Roth (2013) later proved that **in large markets with few couples a stable matching exists with probability approaching one and truth-telling is approximately optimal** — theory arriving afterward to underwrite an engineering compromise. Third, **leave everything else alone**: deadlines, systems, participation rules.

**Simulation on real data.** The step founders should study most. Instead of arguing about whether applicant-proposing would shift outcomes, the designers took the real rank lists from 1987 and 1993–96, ran both algorithms, and compared person by person. Result: **fewer than roughly 0.1% of applicants were affected** — about twenty people in twenty thousand — and the who-proposes difference was smaller than those caused by couples and reverting positions. The number is itself an argument: **the reform's purpose was not to change who goes where but to rest the outcome on a property participants can trust and understand (stability plus strategy-proofness for applicants).** In Stage 7.4's vocabulary, “safety” is exactly the feeling that honest ranking cannot hurt you.

**Communication.** Approved in 1997, first run in 1998. The NRMP spent a year telling schools, program directors and students that “the new algorithm is strategy-proof for applicants; rank truthfully” — credible not because the NRMP said it but because **the property had been proved by independent scholars and verified by public simulations**.

**The evidence since.** The match has run every year, growing to **roughly forty thousand-plus applicants** (approximate); unraveling has not returned. A new problem has: **congestion**. With electronic applications the average applicant sends well over 100 (approximate), more than directors can read, so in the early 2020s otolaryngology and then ERAS across many specialties introduced **preference signaling** — a few “I really want to come here” tokens per applicant. It is the mechanism Coles and coauthors designed for the economics job market in 2010 (Stage 7.4): **scarce signals to cure congestion caused by cheap applications**. A market design is never “done.”

### ② New York 2003: turning thirty thousand administrative assignments into three thousand

**The old system's chart.** About ninety thousand eighth-graders apply to New York high schools each year. Before 2003: up to five choices; schools **could see** where a student ranked them, and many admitted only those who ranked them first; after three rounds, **roughly thirty thousand** students (approximate) had been admitted nowhere on their list and were assigned administratively to schools they had never named. In Stage 7.4's terms, a **congested** market (too few rounds, no information flow) that was also **unsafe** (ranking your true first choice could cost you your second and third). Schools played too, under-reporting capacity to keep seats for hand-picking later.

**The redesign.** Abdulkadiroğlu, Pathak and Roth reported the reform in 2005 and published details in 2009. The core is **student-proposing deferred acceptance**: up to 12 choices; schools keep their **priorities** (some have genuine preferences — interviews, grades — which makes New York look more like the residency market than Boston; others use lotteries); the exam-based specialized high schools admit **outside** the match, first; ties are broken by lottery. The 2009 paper simulated on real data a **single lottery** (one number per student, used everywhere) against **multiple tie-breaking** (a lottery per school). Multiple lotteries produce more students who “lost at their first choice but won at their second,” leaving Pareto-improvable pairs; the single lottery was slightly more efficient with fewer appeals, and was adopted.

**The politics of getting it done.** First, **the Department of Education was willing**: new leadership was pushing a wave of reforms; the designers did not create the window, but they used it. Second, **there was a champion inside** — a Department official who had read about Roth's NRMP work and reached out; Roth has said repeatedly that without an internal champion, outside economists accomplish nothing. Third, **the behavioral instruction had to be sayable**: the parents' guide's core sentence was “**rank schools in your true order of preference**.” Under the old system it could not be said — saying it would have harmed people.

**The results.** In the first year, students needing administrative placement after the main round fell from roughly thirty thousand to **roughly three thousand** (approximate) and kept falling; the share receiving a top-three choice rose substantially. **The stronger evidence came a decade later.** Abdulkadiroğlu, Agarwal and Pathak (2017) used structural estimation to recover true preferences and compared the new mechanism with an “uncoordinated” old-style benchmark: the average welfare gain, in commuting distance, was **roughly equivalent to cutting each student's trip by several miles** (on the order of 8; treat it as a magnitude). They also found that **most of the gain comes from coordination itself** — one centralized match replacing multiple rounds, offers and administrative assignment — not from the fine choice among stable mechanisms. Same lesson as the NRMP's 0.1%: **big gains come from removing congestion and unsafety; the algorithmic details buy trust.**

<figure><svg viewBox="0 0 640 170" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Twenty years on the ground: NRMP (teal) and school choice (blue)</text><line x1="40" y1="95" x2="600" y2="95" stroke="var(--line)" stroke-width="1.5"/><text x="40" y="158" text-anchor="start" font-size="10" fill="var(--muted)">1995</text><text x="600" y="158" text-anchor="end" font-size="10" fill="var(--muted)">2016</text><text x="320" y="158" text-anchor="middle" font-size="10" fill="var(--muted)">Every correction came from data feedback</text><circle cx="40" cy="95" r="5" fill="var(--orange)"/><text x="40" y="60" text-anchor="start" font-size="10" fill="var(--orange-ink)">1995 AMSA resolution</text><text x="40" y="73" text-anchor="start" font-size="10" fill="var(--orange-ink)">students distrust the algorithm</text><circle cx="93" cy="95" r="5" fill="var(--orange)"/><text x="100" y="115" text-anchor="middle" font-size="10" fill="var(--orange-ink)">1997 design + real-data simulation</text><circle cx="120" cy="95" r="5" fill="var(--orange)"/><text x="160" y="60" text-anchor="start" font-size="10" fill="var(--orange-ink)">1998 applicant-proposing launch</text><line x1="120" y1="65" x2="120" y2="90" stroke="var(--orange-line)"/><circle cx="227" cy="95" r="5" fill="var(--orange)"/><text x="227" y="132" text-anchor="middle" font-size="10" fill="var(--orange-ink)">2002 Jung antitrust suit</text><line x1="227" y1="100" x2="227" y2="123" stroke="var(--orange-line)"/><circle cx="280" cy="95" r="5" fill="var(--orange)"/><text x="285" y="73" text-anchor="middle" font-size="10" fill="var(--orange-ink)">2004 exemption</text><circle cx="253" cy="95" r="5" fill="var(--blue)"/><text x="253" y="115" text-anchor="middle" font-size="10" fill="var(--blue)">2003 NYC DA</text><circle cx="307" cy="95" r="5" fill="var(--blue)"/><text x="375" y="132" text-anchor="middle" font-size="10" fill="var(--blue)">2005 Boston votes for DA</text><line x1="307" y1="100" x2="307" y2="123" stroke="var(--blue)"/><circle cx="493" cy="95" r="5" fill="var(--blue)"/><text x="493" y="60" text-anchor="middle" font-size="10" fill="var(--blue)">2012 New Orleans runs TTC</text><line x1="493" y1="65" x2="493" y2="90" stroke="var(--blue)"/><circle cx="520" cy="95" r="5" fill="var(--blue)"/><text x="520" y="115" text-anchor="middle" font-size="10" fill="var(--blue)">2013 back to DA; Boston ends walk zones</text><circle cx="573" cy="95" r="5" fill="var(--blue)"/><text x="573" y="73" text-anchor="middle" font-size="10" fill="var(--blue)">2015 Amsterdam</text><circle cx="600" cy="95" r="5" fill="var(--blue)"/><text x="600" y="132" text-anchor="end" font-size="10" fill="var(--blue)">2016 Chile, nationwide</text><line x1="600" y1="100" x2="600" y2="123" stroke="var(--blue)"/></svg><figcaption>From the 1995 crisis of trust to Chile's nationwide system in 2016. Note the two corrections: New Orleans switching from TTC back to deferred acceptance in 2013, and Boston abolishing walk-zone priority the same year once the processing-order problem was found.</figcaption></figure>

### ③ Boston 2005: how the fairness argument won, and the second-order lesson of the walk zones

**Seeing manipulation in the data.** Stage 7.2 explained why the Boston mechanism (immediate acceptance) is not strategy-proof: miss your first choice and you fall behind everyone who listed that school second. Abdulkadiroğlu, Pathak, Roth and Sönmez (2005) supplied the **evidence**: many families listed two over-demanded schools in their top two slots — the second would fill in round one, so they were effectively using one choice, and many ended up at schools they never listed. Meanwhile the West Zone Parents Group was, as reported, teaching: “**first choice, a school you have a realistic shot at; second choice, a safe school.**” A market that produces such advice has split its participants into those who calculate and those who do not.

**The public debate: stability vs efficiency.** Boston was unusual: the economists put **two** candidates before the committee — student-proposing deferred acceptance (stable, strategy-proof, possibly not Pareto efficient) and top trading cycles (Pareto efficient, strategy-proof, but unstable: a student may watch someone with lower priority take the school she wanted). In July 2005 the committee chose deferred acceptance for two reasons worth copying down. First, **stability can be explained**: “everyone who got in had higher priority than you” is a powerful sentence to say to an angry parent; “a trading cycle let someone else in first” is not. Second, **fairness**: the new mechanism lets parents “focus all their energy on figuring out what they really want.”

**Pathak and Sönmez (2008) formalized the fairness argument.** Their model has sophisticated families (who understand priorities and hedge) and sincere ones (who rank truthfully). In equilibrium under the Boston mechanism, **sophisticated families do weakly better than under any stable matching, and the gain comes systematically at the expense of sincere families.** Under deferred acceptance the sincere family's truthful list is also optimal, so both classes start from the same line. **Strategy-proofness is therefore a fairness property** — the outcome no longer depends on how much game theory you know — and it became the standard reason for adopting deferred acceptance worldwide. The demo's headline metric, “sophisticated − naive,” computes exactly this.

**Walk zones: a second-order design lesson.** Changing the algorithm did not end the design. Boston reserved half of each school's seats for students within walking distance, the other half open citywide (lottery only). Dur, Kominers, Pathak and Sönmez (2018) found that **the 50% reserve gave walk-zone students almost no advantage** — outcomes were nearly identical to having no walk-zone priority. The culprit was **processing order**: walk-zone seats were processed first, walk-zone students used their priority to fill them, and at the open seats the remaining walk-zone students had no priority left and competed in the citywide lottery. Process the **open seats first** and walk-zone students with lucky numbers take open seats while the unlucky fall back on reserved ones — their admission rate rises markedly. Same “50%,” two orders, two policies. Boston abolished walk-zone priority in 2013. **In a mechanism with priorities, reserves and lotteries, the “technical details” often are the policy.**

### ④ Other fronts: successes, controversies, and one failure

**More adoptions.** Denver launched a unified deferred-acceptance system in 2012. New Orleans's OneApp (2012) was the first large-scale use of TTC and switched to deferred acceptance a year later because parents would not accept justified envy. Chile phased in a nationwide system from 2016, among the largest national implementations. England's 2007 School Admissions Code **banned** “first preference first” (Boston-style) admissions — reform by regulation. Hungary's universities and Ghana's secondary schools have long used centralized matching too.

**A controversy.** Amsterdam switched to deferred acceptance in 2015 with per-school lotteries. Complaints poured in: students drew a good number at their second choice and a bad one at their first, leaving visibly improvable pairs. In 2016 the city moved to a single lottery. Same algorithm, different lottery detail, different public reception — consistent with New York's 2009 simulations.

**Kidney exchange and the participation problem.** After the exchanges of Stage 7.3 launched, a foreseen but unsolved problem surfaced: **hospitals kept easy-to-match pairs in-house and sent only hard ones to the national platform.** Ashlagi and Roth (2014) showed this is rational for each hospital yet sharply reduces total matches — Stage 12.1's free-riding, with hospitals as the riders. The fix is a rule incentive compatible for hospitals too: guarantee each at least as many matches as it could arrange alone. **Mechanism design's objects include intermediaries, not only end participants.**

**A failure.** The market for federal judicial law clerks has unraveled for decades: judges make ever-earlier offers to law students, “exploding” within hours. Avery, Jolls, Posner and Roth (2007) documented how the voluntary 2003 hiring plan (a common start date) collapsed within a few years: **with no central authority, any judge who jumped the gun grabbed the best students, and the rest had to follow** — Stage 2.1's prisoner's dilemma, with no clearinghouse to delete “go early” from the strategy set. The failure teaches more clearly than any success: **market design needs an institution that can enforce the rules; when the participants are the most powerful people in the room, nobody can bind them.**

**Roth's meta-lessons.** In “Marketplaces, Markets, and Market Design” (*AER*, 2018) Roth compressed decades of experience into lines that map well onto founders' experience: (a) **design is iterative** — the NRMP was fixed twice, Boston twice; (b) **you need a champion inside** — outsiders supply arguments, insiders supply will and a window; (c) **explain in the participants' language** — “rank in your true order” works, “dominant-strategy incentive compatible” does not; (d) designers change rules, not preferences, supply or politics.

### ⑤ The implementation playbook: seven steps and a bootcamp-admissions mini-case

The four cases compressed into a checklist — the pattern that recurs across implementations.

**(1) Diagnose with data.** Ask Stage 7.4's three questions. Thick, or unraveling through early grabbing? Congested — too many applications, too few rounds, too much administrative assignment? Safe — does honest ranking hurt? New York's administrative assignments, Boston's “two hot schools in the top two slots,” judges' exploding offers: all visible in data.

**(2) Simulate candidate mechanisms on real preference data before deploying.** The NRMP ran both algorithms on five years of real lists; New York compared two lotteries; Boston measured manipulation. **Simulate first, deploy second** — the demo is this step's sandbox.

**(3) When participants differ in sophistication, choose strategy-proofness.** Stage 13.2's lesson: in the rational model everyone calculates; among real people half do not, and strategy-proofness protects that half. Boston's fairness argument is this step.

**(4) Handle the constraints theory ignores, and test the heuristics on data.** Couples, reverting positions, quotas, reserves, lotteries: where theory guarantees neither existence nor optimality, use a heuristic and verify on real data that it “almost always” works.

**(5) Deliver the behavioral instruction and back it with the mechanism's properties.** Keep it short: “Rank in your true order; fill the list.” Make the backing hard: independent proofs plus public simulations. The demo's communication toggle: the same sentence makes the two groups converge under deferred acceptance and fails honest families under the Boston-style mechanism — **communication only works when the mechanism has your back.**

**(6) Build a feedback loop.** Review annually: unassigned rates, appeals, list lengths, new manipulation patterns. The NRMP's signaling and Amsterdam's lottery fix were feedback at work (Stage 16.4 makes this experimental).

**(7) Expect politics: priorities are values, not parameters.** Sibling priority, walk zones, low-income quotas are a community's value judgments (Stage 12.3's social-choice problem), not variables to optimize. The designer's job is to **compute the consequences of each value choice for the decision-makers** — walk-zone admission rates under both processing orders — not to choose for them.

**The founder mapping.** Engineers to projects, reps to territories, applicants to cohorts, supply to demand on a platform (Stage 7.5; Stage 17.4's gig dispatch) — the same seven steps. Let's work the numbers.

**Mini-case: a coding bootcamp's admissions.** Three tracks per cohort (front-end, back-end, data), 20 seats each; 90 applicants with true preferences over the tracks and an assessment score (0–100). The old rule is **first come, first served**: the first 60 to pay pick their track. Diagnosis (step 1) shows three symptoms: (a) **unraveling** — applicants pay before taking the assessment, which has become meaningless; (b) **unsafety** — the data track fills in 40 minutes and later arrivals “settle” or drop out; (c) **a sophistication premium** — alumni-referred applicants who know to refresh at midnight are 40% of applicants but take about 70% of data-track seats (hypothetical). The 60 admitted average 62, the same as the pool: first come, first served **does no screening at all.**

Simulation (step 2): run **student-proposing deferred acceptance** on the 90 applicants' true preferences and scores, with track priority = score (ties by lottery). Hypothetical result: the admitted are the top two-thirds by score, averaging about 71 instead of 62; every data-track seat goes to a high scorer who genuinely wants it; sophisticated and naive applicants reach their first choice at the same rate; nobody “settles.” Step 3: applicants differ in sophistication, so choose strategy-proofness. Step 4: some only enroll with a friend (couples in miniature) — an NRMP-style heuristic, tested. Step 5: one sentence on the page: “**Rank the three tracks in your true order. Listing more cannot hurt you; applying earlier does not help.**” Step 6: review unadmitted rate, drop-outs and track averages each cohort. Step 7: reserving seats for career-changers is a value judgment — simulate processing reserved seats first or last, then decide. The whole pipeline fits in a spreadsheet plus a few dozen lines of code. (A thinking framework with hypothetical numbers, not business advice.)

### ⑥ Honest limits: allocating is not creating, and theory is not behavior

**“Matching reforms reshuffle the seats; they build no new good schools.”** Correct. Deferred acceptance guarantees stability and strategy-proofness; it cannot raise any school's quality. Critics in Chile and New York note that quality gaps and segregation did not shrink automatically, and a transparent system may even help advantaged families concentrate in good schools. Designers should confine their claims to the **allocation process** (fewer unassigned students, administrative placements and appeals — the most solid evidence) and **allocation outcomes** (structurally estimated welfare gains), promising nothing about educational quality.

**“The stability–efficiency trade-off is real.”** Deferred acceptance may not be Pareto efficient; New Orleans traded efficiency for explainability. Kesten's (2010) “efficiency-adjusted” variants recover some efficiency but give up some strategy-proofness. No free lunch — Stage 5.4's impossibility results cast the same shadow over matching.

**“Strategy-proofness is theory; list caps and information gaps bring the gaming back.”** Haeringer and Klijn (2009) proved that with any cap on list length (12 in New York, 3–5 in many cities) deferred acceptance is no longer strategy-proof — students must guess which schools are “worth a slot,” and the safe-school strategy returns; Calsamiglia, Haeringer and Klijn's (2010) experiments confirmed that caps sharply reduce truthful reporting. Cap the demo's DA list at 3 and watch the gap creep back. And strategy-proofness only guarantees that honesty cannot hurt; it does not make families **know** their preferences — “which school is good for my child” is an information asymmetry no algorithm resolves.

**“Evaluation is hard because there is no counterfactual.”** We cannot observe “New York had it not reformed.” Process metrics are hard; welfare estimates rest on strong structural assumptions (old rank lists were equilibrium behavior; preferences are linear in distance and school traits). The 2017 “several miles” is a magnitude under those assumptions. Stage 16.4 covers substituting randomization for assumptions when you can.

**“Mechanism design ignores the knowledge problem.”** Stage 13.3's Hayekian critique has a concrete version here: centralized matching asks people to write preferences down and hand them in, while real preferences are dispersed, changing, and discovered in the process. The honest answer: matching fits markets where **preferences can reasonably be stated at a point in time and decentralized bargaining causes unraveling or congestion** (residencies, schools, organs), not markets where preferences must be discovered through interaction. Knowing the boundary is part of design skill.

One look ahead: when AI agents fill out school forms and send job applications (Stage 19.2), the sophisticated-vs-naive split returns as those with good agents versus those without. The value of strategy-proofness **rises** (agent quality stops mattering) while congestion **worsens** (an agent can send a thousand applications at zero cost). Stage ∞.1 lists it as an open problem.
`,

  demo: "reform-impact-simulator",

  analogy: `
Imagine replacing a fifty-year-old water system in an old city. The engineers tell you the new network's hydraulic model is correct — it saves 30% of the water, and the papers are published. Nothing you actually have to do is in those papers.

You have to pull the **real consumption data** from the old system to find where it leaks (diagnose). You run that data through the new model to see which blocks' pressure changes and whether any household loses water (simulate). You find things the model ignored — an old building with its own tank, two streets whose pipes are secretly joined (constraints) — and design detours that will not burst. You persuade city hall (politics), which cares not about hydraulics but about “who in my ward loses water,” so you compute every block's pressure under every option and let them make the value choice. You need someone inside the water department who wants this done, or the drawings stay in a drawer (a champion). On the day the water turns on, you need one sentence residents understand — “just open the tap; no need to stockpile” — believable only because your simulations prove the water will not stop (communication). And every year you look at the data again, because the city grows and new leaks appear (feedback).

What Roth and his collaborators did at the NRMP, in New York and Boston was this kind of engineering. Deferred acceptance is the hydraulic model — necessary, nowhere near sufficient. What matters more is the recurring sequence: **diagnose, simulate, deploy, review.** When a founder installs any “who gets what” system the sequence is the same; skipping the simulation is turning on the water without testing the pressure.
`,

  misconceptions: [
    "**“The NRMP switched to applicant-proposing in 1998 so that students would get better outcomes.”** — Simulation on real data showed the old and new algorithms differed for fewer than roughly 0.1% of applicants. The purpose was not to change who goes where but to rest the outcome on a property that could be explained and trusted (strategy-proofness for applicants plus stability), answering the 1995 crisis of trust. The payoff of design is often trust, not quantity.",
    "**“Boston chose deferred acceptance over TTC because it is more efficient.”** — The opposite: TTC is Pareto efficient and deferred acceptance may not be. Boston and New Orleans chose deferred acceptance for **stability** (no justified envy; the outcome can be explained to a parent) and **fairness** (strategy-proofness levels the field between sophisticated and naive families). It was a conscious political trade of efficiency for explainability.",
    "**“The mechanism is strategy-proof, so once it launches people will naturally rank truthfully.”** — Boston and New York spent years explaining that “you can now rank honestly”; a property becomes behavior only when it is explained and believed. And once list length is capped (Haeringer & Klijn 2009), deferred acceptance stops being strategy-proof and the safe-school strategy returns. Communication and cap design are part of the design.",
    "**“Priority rules like walk zones and sibling preference are set at the policy level; the algorithm just executes them.”** — Dur, Kominers, Pathak and Sönmez (2018) showed that the same “50% walk-zone reserve” produces radically different outcomes depending on whether reserved or open seats are processed first — Boston's version was nearly equivalent to no priority at all. In mechanisms with priorities, reserves and lotteries, processing order is itself policy and must be simulated and disclosed.",
    "**“Matching reforms improved education.”** — The solid evidence concerns the allocation process (fewer unassigned students, administrative placements, appeals), followed by structurally estimated allocation-welfare gains; on school quality, achievement and segregation the evidence is mixed. Matching allocates seats; it does not create them. Claiming credit only as far as the evidence reaches is the designer's honesty.",
  ],

  quiz: [
    {
      q: "When Roth and Peranson redesigned the NRMP in 1995–98, they ran the old and new algorithms on real rank lists and found that fewer than roughly 0.1% of applicants were affected. Which conclusion does this most directly support?",
      options: [
        "The reform's value lay in resting outcomes on a trusted, explainable property, not in changing who goes where",
        "Applicant-proposing produced significantly better outcomes for students",
        "The hospital-proposing algorithm had been wrong all along",
        "Couples do not matter in real data",
      ],
      answer: 0,
      explain: "Nearly unchanged outcomes mean the reform was not about “changing results” but about answering the 1995 crisis of trust — letting applicants rank truthfully without harm (strategy-proofness) with a stable result. The payoff of design was **trust**. Couples and reverting positions actually caused larger differences than who proposes, so the last option is wrong too.",
    },
    {
      q: "Boston's school committee chose deferred acceptance over TTC in 2005. Which of the following was NOT one of its reasons?",
      options: [
        "Stability makes rejections explainable: “everyone admitted had higher priority than you”",
        "Strategy-proofness levels the playing field between sophisticated and naive families",
        "Deferred acceptance is more Pareto efficient than TTC",
        "The new mechanism lets parents focus on figuring out what they really want",
      ],
      answer: 2,
      explain: "TTC is Pareto efficient and deferred acceptance may not be — that is exactly the trade-off. Boston traded efficiency for **stability (explainability)** and **fairness (strategy-proofness)**. New Orleans switched from TTC back to deferred acceptance in 2013 for the same reasons.",
    },
    {
      q: "What did Dur, Kominers, Pathak and Sönmez (2018) find about Boston's walk zones?",
      options: [
        "Walk-zone priority sharply raised walk-zone students' admission rates and worsened segregation",
        "Because the 50% reserved seats were processed first, they gave walk-zone students almost no advantage — processing order determined the policy's real effect",
        "Walk-zone students systematically manipulated their lists",
        "Lottery design (single vs multiple) matters more than processing order",
      ],
      answer: 1,
      explain: "The algorithm processed walk-zone seats first; walk-zone students used up their priority filling them; at the open seats they had no priority left and entered the citywide lottery. The result was nearly identical to having no walk-zone priority. Processing open seats first would have raised their admission rate markedly. **Processing order is policy** — Boston abolished walk-zone priority in 2013.",
    },
    {
      q: "The federal law-clerk market's voluntary 2003 hiring plan collapsed within a few years, while the NRMP has run successfully since 1952. What best explains the difference?",
      options: [
        "Judges' preferences are more complex than hospitals'",
        "Law students are more eager to sign early than medical students",
        "The clerk market lacked a central clearinghouse that could enforce rules; any judge who made early offers gained, and the rest had to follow",
        "The clerk market is too small to need matching",
      ],
      answer: 2,
      explain: "Avery, Jolls, Posner and Roth (2007) documented it: with no central authority, honoring the plan is collectively optimal and defecting is individually dominant — a prisoner's dilemma. The NRMP's clearinghouse deletes “go early” from the strategy set; judges, the most powerful participants, could not be bound by anyone. **Market design needs an institution that can enforce the rules.**",
    },
    {
      q: "A bootcamp wants to move admissions from first-come-first-served to a deferred-acceptance match with assessment-score priorities. According to this lesson's playbook, what is the most critical step before launch?",
      options: [
        "Announce “rank truthfully; listing more can't hurt” and watch what happens",
        "Cap the list at one choice to prevent manipulation",
        "Switch straight to TTC because it is the most efficient",
        "Simulate the candidate mechanism on real applicants' preferences and scores, checking unadmitted counts, track averages and the sophisticated–naive gap",
      ],
      answer: 3,
      explain: "Step 2 of the playbook: **simulate first, deploy second** — the NRMP, New York and Boston all did. Communication (step 5) comes after simulation results can back it; a list cap destroys strategy-proofness (Haeringer & Klijn 2009); TTC's instability creates the “someone with a lower score got my track” explanation problem.",
    },
  ],

  further: [
    { label: "Roth & Peranson (1999), “The Redesign of the Matching Market for American Physicians: Some Engineering Aspects of Economic Design”, AER — the original report on the NRMP redesign", url: "https://www.aeaweb.org/articles?id=10.1257/aer.89.4.748" },
    { label: "Abdulkadiroğlu, Pathak & Roth (2009), “Strategy-proofness versus Efficiency in Matching with Indifferences: Redesigning the NYC High School Match”, AER — the New York reform and the single vs multiple tie-breaking simulations", url: "https://www.aeaweb.org/articles?id=10.1257/aer.99.5.1954" },
    { label: "Pathak & Sönmez (2008), “Leveling the Playing Field: Sincere and Sophisticated Players in the Boston Mechanism”, AER — strategy-proofness as a fairness property", url: "https://www.aeaweb.org/articles?id=10.1257/aer.98.4.1636" },
    { label: "Abdulkadiroğlu, Agarwal & Pathak (2017), “The Welfare Effects of Coordinated Assignment: Evidence from the New York City High School Match”, AER — the welfare evaluation a decade later", url: "https://www.aeaweb.org/articles?id=10.1257/aer.20151425" },
    { label: "Roth (2018), “Marketplaces, Markets, and Market Design”, AER — Roth's synthesis of decades of implementation experience", url: "https://www.aeaweb.org/articles?id=10.1257/aer.108.7.1609" },
  ],
};
