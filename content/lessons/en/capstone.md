---
id: capstone
prereqs: five-step-modeling, mechanism-checklist, experiments-ab, your-opportunities
demo: capstone-workbench
---

# Capstone: Analyze a Situation & Design a Mechanism by Hand

## @hook
The last lesson of the course teaches nothing new. It asks you to do one thing: **write a two-page strategy memo by hand** about a situation you actually face — model it as a game, solve the equilibrium, correct it for real human behavior, design a rule change that produces the outcome you want, attach an experiment with a power calculation, and list the assumptions that would change your mind. This lesson gives you a complete worked example (should a B2B SaaS add usage-based pricing?), a rubric, three alternative prompts, and a procedure for getting your memo torn apart. It is an analytical exercise, not legal or financial advice. **Write the game before you argue about the answer** — that is the one habit this course wants to leave you with.

## @intuition
After twenty stages you own three lenses: game theory gives structure, mechanism design gives levers, behavioral economics gives corrections. Lenses in a drawer see nothing. This lesson is the capstone — not an exam, a **real rehearsal**: pick a situation you genuinely face or genuinely care about right now, and write a two-page strategy memo about it.

Why *write* rather than *think*? Because the discipline from [[first-principles|Stage 0.4]] matters most here: **a model you haven't written down is a model you don't have.** Meetings go in circles not because people disagree but because they hold different games in their heads — one thinks zero-sum, another thinks coordination, a third never considered that the rival will respond. Put players, actions, information, payoffs and timing on paper (the five-step method of [[five-step-modeling|Stage 16.1]]) and half the argument evaporates. The other half is the part worth having.

The memo has six parts, each mapped to a tool you already own:

1. **The game**: who plays, what they can do, what they know, what they want, who moves first.
2. **The equilibrium**: what happens under the current rules and why — solved by hand ([[solving-by-hand|Stage 16.2]]), with the solution concept named.
3. **The behavioral correction**: how real players will deviate — depth of reasoning, experience, fairness, present bias, obviousness ([[does-anyone-play-nash|Stage 13.1]], [[behavioral-mechanism-design|Stage 13.2]]).
4. **The mechanism**: the rule you propose to change and why it produces the outcome you want — run through the five-item checklist of [[mechanism-checklist|Stage 16.3]].
5. **The test**: an experiment or pilot with a primary metric, a minimum detectable effect, a sample size and a stopping rule ([[experiments-ab|Stage 16.4]]).
6. **The assumption ledger**: the five assumptions that matter most, ranked by sensitivity, with the two that would flip your decision and the data that would settle them ([[common-mistakes|Stage 16.5]]).

Two pages? Yes. **The page limit is part of the assignment.** An analysis that cannot fit on two pages is usually not finished.

The body of this lesson is a complete worked example: a B2B SaaS company deciding whether to add usage-based pricing alongside seats. It is not “the right answer.” It is **what a passing memo looks like** — a number in every step, and every number consistent with every other. Then the rubric, three alternative prompts, a procedure for getting feedback, and the closing of the course. The demo for this lesson, “capstone-workbench,” is your bench: six steps, one button to assemble the memo, a self-scored rubric, and a draft saved in your browser.

**In this lesson we break it into six pieces:**

- **① The assignment: six parts of a two-page memo**
- **② The worked example: should a B2B SaaS add usage-based pricing, and how**
- **③ The rubric: excellent, adequate, missing — and three instant fails**
- **④ Three alternative prompts: a referral program, a negotiation, an AI feature**
- **⑤ Feedback and iteration: red team, demos, pre-mortem and a small pilot**
- **⑥ Closing the course: four sentences, what the lenses cannot give you, and five books**

## @mechanics
### ① The assignment: six parts of a two-page memo

**Pick the situation first.** One condition: it must be something you **actually** face or actually care about — a pricing decision, a negotiation, a marketplace rule, a team incentive, a governance vote, an AI product feature. Don't pick a geopolitical drama you have no data on and cannot change; pick something where you can get numbers, change a rule, and run a pilot.

**The six parts and what each must deliver:**

- **(1) The game.** Use the five steps of [[five-step-modeling|Stage 16.1]]: players (including complementors and the regulator, not just “us and the rival”), actions (two or three real options per player), information (who knows what, what is private, how many types — [[bayesian-games|Stage 4.1]]), payoffs (ordinal is fine, but defend the ordering), timing (who moves first, how fast the other side can respond, how many times the situation repeats). Deliverable: one paragraph plus a 2×2 or 3×3 payoff table.
- **(2) The equilibrium.** What happens under current rules. Solve by hand: circle best responses, find the pure Nash equilibria, use backward induction if the game is sequential, compute the discount-factor threshold if it repeats ([[solving-by-hand|Stage 16.2]]). **Name the concept you used** — Nash, subgame perfect, Bayesian Nash, evolutionarily stable — and say whether there are multiple equilibria. Deliverable: a paragraph of reasoning plus marks on the table.
- **(3) The behavioral correction.** Where real people will deviate from the equilibrium you just computed: limited depth of reasoning (level-k, [[level-k|Stage 9.3]]), lack of experience (the evidence in [[does-anyone-play-nash|Stage 13.1]]), fairness ([[fairness|Stage 9.1]]), present bias ([[present-bias|Stage 8.5]]), reference points and losses ([[prospect-theory|Stage 8.2]]), whether the rule is “obvious” to its users ([[behavioral-mechanism-design|Stage 13.2]]). Each correction gets a **direction** (does it push the predicted outcome up or down?) and a source. At least two.
- **(4) The mechanism.** The rule you will change, in the spirit of [[what-is-mechanism-design|Stage 5.1]]: fix the goal, then build the rule. Candidate levers: commitment, repetition, information, menu screening, auction, matching, defaults, identity. Then run the five-item checklist of [[mechanism-checklist|Stage 16.3]] — incentive compatibility, participation, efficiency, budget, robustness — **with a calculation or at least a number for each item**.
- **(5) The test.** An experiment or pilot that could falsify you: the unit of randomization (user / market / time-switchback) and why (the interference problem of [[experiments-ab|Stage 16.4]]), the primary metric, its baseline, the minimum detectable effect, \(\alpha\), power, n per arm, duration, and **a stopping rule written down in advance**.
- **(6) The assumption ledger.** Five assumptions ranked by “how much the conclusion moves if this is wrong,” with the two that would flip your decision flagged, and the data that would test each ([[first-principles|Stage 0.4]], [[common-mistakes|Stage 16.5]]).

One sentence must appear in the memo: **this document is an analytical framework and a reasoning exercise; it is not legal, financial or investment advice.** It reminds you that the memo's value lies in checkable reasoning, not in an authoritative conclusion.

### ② The worked example: should a B2B SaaS add usage-based pricing, and how

A complete answer. The numbers are invented but internally consistent; check every one.

**The question.** We sell a B2B collaborative data tool, priced per seat: $30 per seat per month on annual contracts. Annual recurring revenue (ARR) is roughly $8.14M. Should we introduce usage-based pricing alongside seats — and if so, how?

**(1) The game.**
- **Players**: us; two rivals — a seat-based incumbent ($28 per seat) and a pure usage-based entrant ($6 per usage unit, no seat fee); three customer segments — small teams (about 5 seats), scale-ups (about 40 seats), and enterprises (about 300 seats, with a procurement department); and our own sales team.
- **Actions**: us — keep the status quo or launch a hybrid; the incumbent — hold or copy; customers — renew, switch vendors, choose a plan from the menu; sales reps — which plan to push.
- **Information**: each customer's usage intensity \(\theta\) (units per seat per month) and willingness to pay are private (types, in the sense of [[bayesian-games|Stage 4.1]]); telemetry tells us the distribution of usage but not any customer's willingness to pay. Rivals' cost structures are roughly known.
- **Payoffs**: we care about revenue and retention; customers care about value minus price, and enterprises additionally care about **bill predictability**; reps care about commission.
- **Timing**: we move first; rivals respond within a quarter; customers renew annually — **the relationship with customers is a repeated game** ([[folk-theorem|Stage 3.1]]), and that single fact will later decide an entire lever.

The three customer types and the status quo (per seat per month):

- Small teams: \(\theta = 1\), willingness to pay about $25, currently paying $30 — **paying more than the value they get**, annual churn about 30%. \(1{,}000 \text{ accounts} \times 5 \text{ seats} \times \$30 \times 12 = \$1.80\text{M}\).
- Scale-ups: \(\theta = 3\), willingness to pay about $60, paying $30 — **a large surplus left unpriced**. \(200 \times 40 \times \$30 \times 12 = \$2.88\text{M}\).
- Enterprises: \(\theta = 1.5\), willingness to pay about $40, on a 20% discount so paying $24; procurement applies a risk premium of about 15% to any unpredictable bill. \(40 \times 300 \times \$24 \times 12 = \$3.456\text{M}\).

**(2) The equilibrium.** Solve it in three layers.

*As a menu problem* ([[screening|Stage 4.3]], [[price-discrimination|Stage 11.3]]): a single $30 price pushes small teams out (\(30 > 25\)) while leaving the scale-ups' surplus on the table (\(60 - 30 = 30\)). The textbook symptom of a failed screen: one price for three types.

*As a rival game* (differentiated Bertrand, [[oligopoly-models|Stage 11.1]], compressed into a table of two-year ΔARR in millions):

<table class="pm"><tr><th></th><th>Incumbent: Hold</th><th>Incumbent: Copy hybrid</th></tr><tr><th>Us: Status quo</th><td><span class="p1">0</span>, <span class="p2">0</span></td><td><span class="p1">−1.2</span>, <span class="p2">+0.6</span></td></tr><tr><th>Us: Launch hybrid</th><td><span class="p1">+0.9</span>, <span class="p2">−0.5</span></td><td class="hl"><span class="p1">+0.2</span>, <span class="p2">−0.2</span></td></tr></table>

We move first, the incumbent second, so use backward induction ([[sequential-games|Stage 1.5]]). If we keep the status quo, the incumbent copies (\(0.6 > 0\)) and takes the scale-ups; we get −1.2. If we launch the hybrid, the incumbent still copies (\(-0.2 > -0.5\)); we get +0.2. **Copying is the incumbent's dominant strategy** — the entrant is already pulling scale-ups toward usage pricing, so the industry moves regardless; the only question is who moves first. The subgame perfect equilibrium is (Launch, Copy) and our payoff is +0.2, not +0.9. **That number sets the tone of the memo: the bet is not on stealing share, it is on retention and usage growth.**

*As a repeated game with customers* ([[folk-theorem|Stage 3.1]], [[reputation|Stage 3.3]]): if we reprice existing customers immediately, the “dual entitlement” findings of Kahneman, Knetsch and Thaler (1986; [[fairness|Stage 9.1]]) predict that customers will read a price increase without a cost justification as unfair. Estimate: repricing now earns an extra \(G = 200 \times 40 \times \$4 \times 12 \approx \$0.384\text{M}\) in year one; the trust damage adds about 5 points of churn on the $6.336M scale-up-plus-enterprise base, so \(L \approx \$0.32\text{M}\) **per year, every year after**. Is breaking the implicit deal worth it? Only if \(\delta \ge G/(G + L) = 0.384/0.704 \approx 0.55\). With annual renewals and long relationships, \(\delta\) is about 0.9 — **far above the threshold, so don't**. This is where “existing customers keep their price for 12 months” comes from.

**(3) The behavioral correction.** Three, each with a direction.
- **Flat-rate bias** (Lambrecht & Skiera 2006) and the **pain of paying / taxi-meter effect** (Prelec & Loewenstein 1998; [[framing-mental-accounting|Stage 8.3]], [[behavioral-pricing|Stage 17.5]]): customers systematically overpay for bill certainty. Direction: **lowers** the uptake of the usage plan relative to the rational prediction, especially in the mid-market. Response: cap the usage plan.
- **Loss framing** ([[prospect-theory|Stage 8.2]]): “changing” a $30 plan into usage pricing is encoded as a loss by existing customers. Direction: **raises** churn. Response: launch the usage plan as a **new product** and grandfather existing customers.
- **The multitask distortion in sales** (Holmström–Milgrom 1991; [[optimal-contracts|Stage 10.1]]): commission is paid on booked annual contract value at signing, and a usage plan books only its seat base. Direction: reps **under-push** the usage plan even where it fits the customer. Response below.

**(4) The mechanism.** Goal: let price track value without losing enterprises or trust. Levers: **menu screening + commitment + contract**.

- **Plan F (seats)**: $30 per seat per month, unchanged, including 2 usage units per seat (pooled across the account); overage at $10 per unit.
- **Plan U (usage)**: $10 per seat per month + $8 per unit, **capped at $40 per seat per month** — the cap is the insurance element for loss-averse customers.
- **Commitment**: existing customers keep their current price for 12 months (a commitment device in the sense of [[chicken-commitment|Stage 2.3]], written into the contract).
- **Rep-compensation rule**: commission is based on “forecast annual value” = seat base + usage fees projected from trial-period telemetry, with a true-up at month six and a clawback if actual usage falls below 70% of the forecast.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Menu screening: monthly cost per seat under each plan as usage θ varies, and where each type lands</text><line x1="70" y1="250" x2="600" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="70" y1="250" x2="70" y2="36" stroke="var(--line)" stroke-width="1.5"/><text x="600" y="270" text-anchor="end" font-size="11" fill="var(--muted)">usage θ (units per seat per month) →</text><text x="52" y="44" text-anchor="end" font-size="11" fill="var(--muted)">$/seat</text><text x="202" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">1</text><text x="335" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">2</text><text x="467" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">3</text><text x="600" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">4</text><text x="62" y="128" text-anchor="end" font-size="10.5" fill="var(--muted)">30</text><text x="62" y="86" text-anchor="end" font-size="10.5" fill="var(--muted)">40</text><text x="62" y="212" text-anchor="end" font-size="10.5" fill="var(--muted)">10</text><polyline points="70,124 335,124 600,40" fill="none" stroke="var(--blue)" stroke-width="2.5"/><text x="150" y="112" font-size="11" fill="var(--blue)">Plan F: $30 incl. 2 units, then $10/unit</text><line x1="70" y1="149" x2="335" y2="149" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="76" y="163" font-size="10.5" fill="var(--blue)">F at 20% enterprise discount = 24</text><polyline points="70,208 567,82 600,82" fill="none" stroke="var(--orange)" stroke-width="2.5"/><text x="390" y="176" font-size="11" fill="var(--orange-ink)">Plan U: 10 + 8θ, capped at 40</text><circle cx="202" cy="174" r="6" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/><text x="202" y="196" text-anchor="middle" font-size="10.5" fill="var(--green)">Small team θ=1 → U at 18</text><circle cx="467" cy="107" r="6" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/><text x="480" y="98" text-anchor="start" font-size="10.5" fill="var(--green)">Scale-up θ=3 → U at 34</text><circle cx="269" cy="149" r="6" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="280" y="140" text-anchor="start" font-size="10.5" fill="var(--red)">Enterprise θ=1.5 → F at 24; U perceived 22×1.15 = 25.3</text></svg><figcaption>Usage intensity θ on the horizontal axis, monthly cost per seat on the vertical. Blue is the seat plan F, teal is the usage plan U with its cap. Small teams and scale-ups self-select into U; enterprises, applying a 15% risk premium, perceive U's $22 as $25.3 and stay on F at the discounted $24 — an incentive-compatibility margin of only $1.30.</figcaption></figure>

**Run the checklist** ([[mechanism-checklist|Stage 16.3]]):

- **Incentive compatibility — does each type choose the plan we intend?** Small teams: \(U = 10 + 8 = 18 < F = 30\), choose U. Scale-ups: \(U = 10 + 24 = 34\) (below the cap); \(F = 30 + 10 \times 1 = 40\); choose U — **up from 30 to 34**. Enterprises: U nominal 22, times a 1.15 risk premium, perceived 25.3; F at the 20% discount, 24. They choose F and revenue is unchanged. It holds, but by $1.30: **if the risk premium is below 9.1% (\(22 \times 1.091 = 24\)), enterprises move to U**, and enterprise revenue drops 8%, about −$0.28M per year.
- **Participation — does any type leave?** Small teams: \(18 < 25\), so the segment we used to price out now stays. Scale-ups: \(34 < 60\). Enterprises: \(24 < 40\). Now the **outside option**: the entrant charges a \(\theta = 3\) scale-up only $18, cheaper than our $34. But with differentiated products the comparison is surplus: with us, \(60 - 34 = 26\); with the entrant (product value estimated around $35), \(35 - 18 = 17\). They stay. **If the entrant's product value rises above about $44, scale-ups leave** — into the ledger.
- **Efficiency.** Price tracks usage: small teams who were priced out at \(30 > 25\) return (less deadweight loss), and scale-ups pay closer to the value they receive.
- **Budget.** No external subsidy, so not applicable — but grandfathering forgoes about $0.384M in year one and needs an internal budget line.
- **Robustness.** Rivals undercut: already in the matrix; the equilibrium gain is +0.2, not +0.9. Seat sharing (one login, many users — a cousin of the Sybil problem of [[dao-sybil|Stage 18.4]]): usage pricing makes it pointless, since shared seats do not change usage. Sales gaming: inflated usage forecasts are clawed back at the six-month true-up. Customers moving heavy workloads elsewhere to save money: a real risk, tracked as a monitoring metric.

**The revenue impact, honestly**: in steady state, small teams \(\$1.80\text{M} \to \$1.08\text{M}\) (\(-\$0.72\text{M}\)); scale-ups \(\$2.88\text{M} \to \$3.264\text{M}\) (\(+\$0.384\text{M}\)); enterprises unchanged. **Year-one ARR is roughly −4%.** The whole case rests on two things: small-team churn falling from 30% to under 15% (lifetime value per account \(1{,}800/0.30 = \$6{,}000 \to 1{,}080/0.12 = \$9{,}000\), \(+50\%\)), and scale-up usage growing at 15% a year or more (Plan U revenue grows with it; Plan F would not). **So the primary metric of the test must be net revenue retention (NRR), not bookings.**

**(5) The test.** Unit of randomization: **the market** (clusters of sales territories) — because sales activity, word of mouth and rival responses all happen at the market level, and user-level randomization would suffer severe interference ([[experiments-ab|Stage 16.4]]). Markets available: 80. Primary metric: NRR, baseline about 98%, standard deviation across markets about 6 points, minimum detectable effect 4 points (because +4 is the threshold that turns a −4% first year positive). \(\alpha = 0.05\) two-sided, power 0.8:

$$
\begin{aligned}
n &= 2 \times (1.96 + 0.84)^{2} \times \sigma^{2} / \text{MDE}^{2}\\
&= 2 \times 7.84 \times 36 / 16 \approx 35.3\\
&\;\rightarrow\; \text{36 markets per arm, 72 in total}
\end{aligned}
$$

Horizon: two quarters (customers renew annually, so six-month NRR is a proxy — an assumption that goes into the ledger). **Stopping rule, fixed in advance**: one look, at the end of quarter two; stop for harm if treatment churn exceeds control churn by more than 3 points at the end of quarter one; no extending or cutting short because it “looks nearly significant.”

**(6) The assumption ledger**, ranked by sensitivity:

1. **Enterprise risk premium \(\ge 9.1\%\)** — drives incentive compatibility. If wrong, enterprises move to U: −$0.28M per year. Test: a discrete-choice survey with procurement; pilot with five enterprises first. **Would flip the decision.**
2. **Small-team churn falls to \(\le 15\%\) at $18** — drives the sign of the whole case. If wrong, we gave up $0.72M for nothing. Test: the experiment's NRR itself. **Would flip the decision.**
3. **Scale-up usage grows \(\ge 15\%\) a year.** Test: eight quarters of telemetry trend. If wrong, the case weakens but does not reverse.
4. **The incumbent copies within two quarters.** Test: watch their pricing page. If wrong, our upside is higher.
5. **The entrant's product value to scale-ups stays below \(\$44\).** Test: win/loss interviews. If wrong, the outside option tightens.

Last line: this document is an analytical framework, not legal or investment advice. — **That is a complete answer.** Nowhere does it say “I think”; everywhere it says “if X then Y, because Z.”

### ③ The rubric: excellent, adequate, missing — and three instant fails

<table class="pm"><tr><th>Part</th><th>Excellent</th><th>Adequate</th><th>Missing</th></tr><tr><th>Game</th><td>Players include complementors and the regulator; payoffs are ordinal with the ordering defended; timing and repetition stated</td><td>Two focal players, actions and a payoff table</td><td>Only “us” and “them,” no information structure</td></tr><tr><th>Equilibrium</th><td>Concept named; best responses marked cell by cell; multiplicity noted with a selection argument</td><td>Equilibrium found and explained</td><td>Jumps straight to “what we should do”</td></tr><tr><th>Behavioral</th><td>≥ 2 corrections, each with a citation and a direction, and their implication for the mechanism</td><td>One or two biases mentioned</td><td>Everyone assumed rational</td></tr><tr><th>Mechanism</th><td>All five checklist items with a computation; lever matched to goal</td><td>All five mentioned, some with numbers</td><td>No participation check, or no argument for why the equilibrium changes</td></tr><tr><th>Test</th><td>Unit of randomization justified against interference; power calculation; stopping rule pre-registered</td><td>Metric and sample size present</td><td>“Ship it and see”</td></tr><tr><th>Ledger</th><td>Five assumptions ranked by sensitivity; the two flippers flagged with the data that would settle them</td><td>Assumptions listed</td><td>No ledger</td></tr></table>

The rubric grades **checkability**, not prose: every “excellent” criterion can be verified by another person.

**Three instant fails** (the three common mistakes of [[common-mistakes|Stage 16.5]]):

- **Framing a non-zero-sum situation as zero-sum.** Pricing, negotiation and platform rules nearly always contain a shared interest (in the bargaining of [[bargaining|Stage 2.5]] the pie can be grown). Write it as zero-sum and you miss every cooperative lever.
- **A mechanism with no participation check.** A mechanism nobody is willing to enter is worthless however elegant it is on paper — Myerson–Satterthwaite ([[myerson-satterthwaite|Stage 5.5]]) is the reminder that participation is often the binding constraint.
- **A test with no power calculation.** An experiment without an n is not an experiment, it is a ritual ([[experiments-ab|Stage 16.4]]). “800 users for a week, nothing significant” is noise, not evidence.

### ④ Three alternative prompts: a referral program, a negotiation, an AI feature

You need not do SaaS pricing. Three prompts, each with the stages to reread and the trap to avoid:

**(A) Design a referral or points program that is Sybil-resistant and honest.** You are designing “invite a friend” rewards or a points economy. The game: referrers, the referred, fraud farms, the platform. The binding constraint: **the moment the reward exceeds the cost of creating a fake identity, you are paying for a Sybil attack** ([[dao-sybil|Stage 18.4]]); and the framing of the reward decides whether it reads as a gift or a bribe ([[behavioral-pricing|Stage 17.5]]; the nudge ethics of [[nudges|Stage 9.4]]). Candidate levers: delayed vesting, triggers on the referred user's real behavior rather than sign-up, identity costs ([[dao-sybil|Stage 18.4]]). **The trap**: computing average acquisition cost without computing the worst-case return to a fraud farm — the first line of your ledger must be “the cost of creating one fake account.”

**(B) Write a live negotiation as a bargaining game, and write the play.** A fundraise, an acquisition, a key hire's offer. The game: each side's outside option (the Nash solution and Rubinstein's alternating offers of [[bargaining|Stage 2.5]]), who is more impatient (discounting), what can be committed to ([[chicken-commitment|Stage 2.3]]), what is private, and what counts as a credible signal ([[signaling-lemons|Stage 4.2]]). The mechanism part becomes the commitment and disclosure rules you design for yourself: anchoring the valuation on a verifiable external number, or earn-out terms that turn the two sides' private beliefs into a contract both can bet on. **The trap**: writing the negotiation as zero-sum (an instant fail), forgetting that the other side is also doing backward induction, and mistaking tough talk for commitment — the cheap talk of [[cheap-talk|Stage 4.4]].

**(C) Audit an AI feature for calibrated trust and manipulation risk, and propose the interface mechanism.** Your product has an AI recommendation or automation feature. The game: users, the model, the product team, and a potential regulator. The behavioral correction is the protagonist: automation bias and anchoring on the AI ([[human-ai-behavior|Stage 19.4]]), the manipulation risk of hypernudges ([[ai-debias-hypernudge|Stage 19.5]]). The mechanism becomes interface rules: when to show confidence, when to force a human confirmation, which side the default sits on, and how to make users' trust **calibrate** to the model's actual accuracy rather than drift with its fluency. The test: a calibration experiment (users' trust versus the model's measured accuracy). **The trap**: making “user satisfaction” the primary metric — the satisfied user may be exactly the one being harmed by over-trust; the primary metric should be calibration error and the rate of wrong decisions.

### ⑤ Feedback and iteration: red team, demos, pre-mortem and a small pilot

When the memo is written it is not finished — it has merely become attackable. Four passes:

1. **Red team.** Give someone the counterparty's role ([[common-mistakes|Stage 16.5]]) — the rival, the procurement department, the fraud farm, the regulator — with one instruction: **find a deviation inside your mechanism that pays them.** In the SaaS example a red team asks: “Can a scale-up move its heavy workloads into its own scripts and leave you only the light traffic to bill?” That is where the “workload leakage” line in the robustness item came from.
2. **Run it through the demos.** Put the situation into the modeler of [[five-step-modeling|Stage 16.1]] (is the structure right?), the checker of [[mechanism-checklist|Stage 16.3]] (is any of the five items missing?), and the experiment designer of [[experiments-ab|Stage 16.4]] (is n what you thought it was?). This lesson's workbench chains the three, but running each alone is stricter.
3. **Pre-mortem** ([[overconfidence|Stage 8.4]]). Assume the mechanism has failed one year from now and write down the three most likely reasons. Each should already be in your ledger. Any that isn't goes in.
4. **A small pilot.** If this is a real decision: run it at the smallest credible scale (five enterprises, two markets), measure, and **come back and edit the ledger** — turning “assumption” into “confirmed” or “refuted.” The memo is a living document, not a deliverable.

The habit this course wants to leave: **write the game, then argue about the answer.**

### ⑥ Closing the course: four sentences, what the lenses cannot give you, and five books

[[three-lenses|Stage 0.2]] gave you four sentences. Now that you have done the work, they mean something different:

1. **Any situation can be written as a game.** Now it means: before the meeting starts you quietly write players and timing on a page — and discover that the people at the table are discussing three different games.
2. **An equilibrium is a self-consistent expectation.** Now it means: when you see a stable bad outcome, your first reaction is no longer “why don't they change?” but “who loses by changing alone — so nobody does.”
3. **Rules can be designed in reverse.** Now it means: for every rule you ask “what does it make people do in equilibrium?” rather than “what was it meant to do?” — the entrepreneur as mechanism designer, from [[entrepreneur-as-designer|Stage 13.5]].
4. **Real people deviate systematically from the rational agent.** Now it means: next to every equilibrium you write the direction of the deviation, and you label the strength of the evidence honestly ([[replication-limits|Stage 9.5]]).

Three things the lenses cannot give you ([[entrepreneur-as-designer|Stage 13.5]]): **judgment** — which model fits this situation, which only experience teaches; **discovery** — the new product, market or rule, which no model invents for you (the Hayekian problem of [[hayek-critique|Stage 13.3]] is unsolved); and **values** — which goals are worth designing for, on which mechanism design is silent. The course gives you discipline, not answers.

The open problems are in [[open-problems|Stage ∞.1]]: robust mechanisms, a theory of behavioral design, equilibria among AI agents. Your points of entry are in [[your-opportunities|Stage ∞.2]]. And your first memo is waiting in the demo below.

The further reading is **five books to reread in five years**: Schelling teaches you to see a situation, Milgrom to build a rule, Thaler to see real people, Roth to fix a market, Ostrom to trust that a community can solve its own problem. In five years you will read things in them you cannot read today.

## @analogy
Picture a structural engineer and an architect arguing about whether to build a bridge. The architect says “it will be beautiful; it will change the city.” The engineer says “I don't disagree — but show me the structural calculations first.” The calculation sheet is not a rendering. It has no color, only loads, spans, material strengths and safety factors — and every number on it can be independently rechecked by another engineer.

Your strategy memo is that calculation sheet. **The game** is the load diagram: where the forces come from and where they go. **The equilibrium** is the static analysis: what shape the structure settles into under the current design. **The behavioral correction** is the true material behavior: steel is not an ideal elastic body and people are not rational agents, and both deviations have measurable directions. **The mechanism** is your design change: add a cable, move a bearing, make the forces travel the path you want. **The test** is the load trial: drive actual trucks onto the deck and measure the deflection, instead of standing on the bank saying “looks solid.” **The assumption ledger** is where the safety factor comes from: which parameters, if they move, force you to recalculate the whole bridge.

A bridge without a calculation sheet may stand — but you will not know why, or when it will fall. This course teaches you to write the sheet before every argument about whether to build. And as you write it you notice: half the argument was people drawing different load diagrams.

## @misconceptions
- **“The capstone is where I prove my plan is right.”** — The opposite. The memo's value is that it **can be falsified**: every step reads “if X then Y, because Z,” and the ledger names the two assumptions that would flip your decision. A memo written to prove you right collapses at the first red-team question; a memo that admits what it is betting on survives a pilot.
- **“Two pages is too short; real situations are far more complex.”** — The page limit is part of the assignment. A complex situation calls for **harsher choices** (which two players are focal, which assumption is most sensitive), not more pages. [[five-step-modeling|Stage 16.1]] said it: a model exists to answer a specific question, not to replicate the world. If it won't fit on two pages, the question is usually not yet defined.
- **“Once the equilibrium is solved, the mechanism is designed.”** — The equilibrium is only part (2). Real deviations (part 3) shift it; your rule (part 4) must still hold in the shifted equilibrium; and all of it must pass the five-item checklist, participation above all — a mechanism nobody will enter counts for nothing however elegant it looks ([[myerson-satterthwaite|Stage 5.5]], [[mechanism-checklist|Stage 16.3]]).
- **“The example's usage pricing cuts year-one ARR by 4%, so it's a memo against launching.”** — It is a **conditionally supportive** memo: the conclusion rests on small-team churn falling and scale-up usage growing, which is why the primary metric is net revenue retention rather than bookings and why it specifies a 72-market, two-quarter experiment. A memo's conclusion is not “do it” or “don't”; it is “do it under this evidence.”
- **“After one capstone I can rely on intuition from here on.”** — Intuition will improve, but the three things [[entrepreneur-as-designer|Stage 13.5]] names — judgment, discovery, values — are not what models give, and the discipline of writing the game is most useful exactly when intuition feels most confident. The habit this course wants to leave is not “I've got it now,” but **write the game every time, then argue about the answer.**

## @quiz
1. In the worked example, why do enterprises stay on the seat plan F (discounted to $24) rather than switching to the usage plan U (nominally $22)?
   - [ ] U's nominal price is higher than F's
   - [x] Enterprises apply a risk premium of about 15% to unpredictable bills, so they perceive U as $25.30
   - [ ] Enterprise usage exceeds U's cap
   - [ ] We forbid enterprises from choosing U
   > U's nominal price \(10 + 8 \times 1.5 = \$22\) is below $24, but procurement multiplies a variable bill by 1.15, so the **perceived cost is \(25.3 > 24\)** and enterprises self-select into F. That is the source of incentive compatibility and the ledger's first assumption: if the premium falls below 9.1%, enterprises move.

2. In the rival matrix, why does the memo use +0.2 rather than +0.9 as the expected gain from launching the hybrid?
   - [ ] Because +0.9 is a two-year figure and +0.2 a one-year figure
   - [x] Because backward induction shows the incumbent copies (copying is its dominant strategy), so the subgame perfect equilibrium is (Launch, Copy)
   - [ ] Because the behavioral correction lowers the payoff by 0.7
   - [ ] Because the sample is too small, so the estimate is made conservative
   > We move first, the incumbent second. Whatever we do, copying is better for the incumbent (\(0.6 > 0\); \(-0.2 > -0.5\)), so **copying is dominant** and the equilibrium is \((+0.2, -0.2)\). +0.9 is the cell where the rival does not respond — a cell that will not happen. That is why the case rests on retention rather than share.

3. Which of the following is one of the rubric's “instant fails”?
   - [ ] The memo lists only two behavioral corrections
   - [ ] The payoff matrix uses ordinal payoffs rather than dollar figures
   - [x] The test section states a metric and a duration but no sample size or power calculation
   - [ ] The ledger has only four assumptions
   > The three instant fails: framing a non-zero-sum situation as zero-sum; a mechanism with no participation check; **a test with no power calculation**. An experiment without an n is not an experiment ([[experiments-ab|Stage 16.4]]). Ordinal payoffs, two corrections and four assumptions are merely “adequate,” not failing.

4. If the example's “customers renew annually — a repeated game” were changed to a one-shot transaction, which lever would the mechanism lose, and why?
   - [ ] The cap — because one-shot customers don't care about bill volatility
   - [ ] Menu screening — because one-shot customers have no types
   - [ ] The commission true-up — because there is no six months to wait
   - [x] Grandfathering — because its justification is \(\delta \ge G/(G+L) \approx 0.55\), and in a one-shot deal \(L = 0\): there is no future to protect
   > Grandfathering is a commitment device whose value comes from the **shadow of the future**: breaking the implicit deal earns \(G = \$0.384\text{M}\) once but costs \(L = \$0.32\text{M}\) of trust revenue every year, and \(\delta \approx 0.9 \ge 0.55\), so don't break it. In a one-shot deal there is no future loss and the commitment loses its point. Menu screening and the cap rest on types and loss aversion, not on repetition.

5. Why does the example randomize by market rather than by user, and what does it cost?
   - [x] Because sales, word of mouth and rival responses happen at the market level, so user-level randomization suffers interference; the cost is only 36 units per arm, so with a 6-point SD the MDE is 4 points
   - [ ] Because market-level randomization is cheaper; the cost is that power cannot be computed
   - [ ] Because there are too few users; the cost is waiting a year
   - [ ] Because regulation requires it; there is no cost
   > The interference problem of [[experiments-ab|Stage 16.4]]: treated users in a market affect control users through reps and word of mouth, so user-level randomization dilutes or inflates the true effect. Clustering by market avoids that but **shrinks the number of randomization units**: \(n = 2 \times 7.84 \times 36 / 16 \approx 36\) markets per arm, which can only detect effects of 4 points or more.

## @further
- [Thomas Schelling, The Strategy of Conflict (1960) — reread in five years to see situations, commitment and focal points at the source (Harvard University Press)](https://www.hup.harvard.edu/books/9780674840317)
- [Paul Milgrom, Putting Auction Theory to Work (2004) — reread in five years: the textbook of building rules (Cambridge University Press)](https://doi.org/10.1017/CBO9780511813825)
- [Richard Thaler, Misbehaving (2015), and his Nobel lecture “From Cashews to Nudges” — reread in five years to see real people](https://www.nobelprize.org/prizes/economic-sciences/2017/thaler/lecture/)
- [Alvin Roth, Who Gets What — and Why (2015), and Roth's Stanford homepage — reread in five years to fix markets](https://web.stanford.edu/~alroth/)
- [Elinor Ostrom, Governing the Commons (1990), and her Nobel lecture — reread in five years to trust that communities can solve their own problems](https://www.nobelprize.org/prizes/economic-sciences/2009/ostrom/lecture/)
