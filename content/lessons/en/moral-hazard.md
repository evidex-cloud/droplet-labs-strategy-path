---
id: moral-hazard
prereqs: bayesian-games, screening
demo: incentive-contract-lab
---

# Moral Hazard & Principal–Agent: Pricing Effort You Cannot See

## @hook
You hire someone to act for you — a manager, a salesperson, a fund manager, a contractor, an AI model — but you **cannot see how hard they try**; you only see a noisy result. Pay a flat salary and they coast; hand them the whole result and they charge you dearly for the risk they now carry. That is **moral hazard**: the hidden action taken after the contract is signed. Holmström's 1979 answer is a precise trade-off: **insurance and incentives cannot both be had in full**, and the optimal contract is the point bought between them. This lesson works the first-best, the second-best and the risk premium with concrete numbers, then applies them to vesting, staged venture financing, deductibles, gig piece rates and AI alignment.

## @intuition
In 1963 Kenneth Arrow, studying health insurance, noticed an awkward fact: once people are insured, they **visit the doctor more often** and agree to more expensive tests — not because they have become worse people, but because the bill is no longer theirs. Insurers already had a name for this: **moral hazard**. It sounds like an accusation, but it has nothing to do with morals. It describes something neutral: **when the consequences of a person's actions fall on someone else, the actions change.**

Generalize that and you find it everywhere:

- Drivers with full-coverage insurance park a little more carelessly.
- Employees on a fixed monthly salary ease off when nobody is watching.
- In 2008, banks that believed they were “too big to fail” bet bigger than they would have with their own money on the line ([[case-2008-incentives|Stage 15.3]]).
- A fund manager on a fixed fee barely feels the difference between a good year and a bad one — so why stay up late?
- A founder who has just closed a large round: does the hand that spends get a little looser?

These stories share one structure: **one party (the principal) wants another (the agent) to act on their behalf, cannot see how carefully the agent acts, and observes only a result that luck also shapes.** [[signaling-lemons|Stages 4.2]] and 4.3 dealt with problems that exist *before* the contract — a good car or a lemon, a low-risk or a high-risk customer. That is **adverse selection**: *what you are*. Moral hazard is the problem *after* the contract: *what you do*. Both are asymmetric information, but the remedies differ completely — signals and screening for the first, **incentive contracts** for the second.

Why can't “hire someone reliable” solve it? Because **as long as luck enters the result, you cannot tell a bad result caused by shirking from one caused by bad luck.** The salesperson did not close: did she not try, or did the client's budget get cut? You cannot punish “shirking” directly — only “bad result,” and bad results are sometimes just bad luck. Punish luck, and an innocent person bears risk. Don't punish, and shirking is free.

That is the central tension, and Holmström stated it most clearly in 1979: **insurance and incentives are in conflict.** Full insurance (a flat wage) means no incentive. Full incentives (the whole result) mean the agent carries all the risk — and risk has a price: a risk-averse person demands a **risk premium** before accepting uncertain income. The optimal contract sits between the extremes: pay a little risk premium, buy a little effort.

Two layers of value. **Understanding**: why salespeople get base plus commission, why insurance has deductibles, why venture capitalists never hand over all the money at once, why stock options make executives gamble, why tying teachers' pay to test scores backfires — apparently unrelated institutions that are all solutions to one mathematical problem. **Doing**: you are a principal. You set pay, negotiate terms with investors, and write reward functions for AI models ([[mechanism-design-for-ai|Stage 19.2]]). This lesson gives you a framework you can compute with, not a list of maxims.

**In this lesson we break it into six pieces:**

- **① Hidden action vs hidden type: what moral hazard is and isn't**
- **② The principal–agent model: first-best, second-best and the risk premium, with numbers**
- **③ What to measure and what to ignore: the informativeness principle, relative performance and multitasking**
- **④ The shapes contracts take: linear pay, options, debt, deductibles, franchising and career concerns**
- **⑤ Founders and investors: staging, vesting, liquidation preferences and AI alignment**
- **⑥ Honest limits: why contracts are so simple, intrinsic motivation, and trust as a substitute**

## @mechanics
### ① Hidden action vs hidden type: what moral hazard is and isn't

[[bayesian-games|Stage 4.1]] showed how Harsanyi turned “I don't know who I'm facing” into “I don't know their type.” Everything in [[bayesian-games|Stage 4]] so far has been about **types**: a car's quality, an applicant's ability, a customer's risk class — fixed before the contract, where the problem is how to **draw them out** (signaling, screening). Moral hazard changes the question. Perhaps you know the type perfectly; but after signing, the other side takes an **action** you cannot see — effort or shirking, prudence or gambling, money spent on the product or on the office.

The literature calls these “hidden type” (adverse selection) and “hidden action” (moral hazard). Mnemonic: **adverse selection is about who you are; moral hazard is about what you did.** In reality the two arrive together — hiring a salesperson means screening her ability ([[screening|Stage 4.3]]) *and* designing a commission that keeps her hustling after she signs — but they are best analyzed separately, because the tools differ.

The phrase comes from early British insurance. Arrow brought it into economics in 1963, and Mark Pauly in 1968 added the decisive twist: this is not a moral failing but a **rational response** — the price changed (a doctor's visit became free at the point of use), so the quantity demanded changed. Economists have treated it as a pure incentive problem ever since.

Three ingredients identify moral hazard anywhere:

- **Separated interests**: at least part of the consequences of the action fall on someone else.
- **Unobservability**: the principal cannot see the action, only the outcome.
- **Noise**: the outcome depends on luck as well as on the action, so the outcome does not perfectly reveal the action.

Without the third ingredient the problem is easy: if the outcome perfectly reflected effort, “bad outcome, no pay” would punish shirking directly and the agent would bear no luck risk. **It is noise that turns moral hazard into a hard problem.**

### ② The principal–agent model: first-best, second-best and the risk premium, with numbers

The simplest version — the skeleton of Holmström (1979), Shavell (1979) and Grossman–Hart (1983).

**Setup.** A principal (the owner) hires an agent (a manager) to run a project. The agent chooses effort \(e \in \{\text{low}, \text{high}\}\); low effort costs 0, high effort costs **5**. Output is either high (**100**) or low (**20**). With low effort the probability of high output is **0.4**; with high effort it is **0.8**. The owner observes only output. The agent's outside option (a job elsewhere) is worth **10**. The owner is risk-neutral: she cares only about expected profit.

Is effort worth it? Expected output with low effort \(= 0.4 \times 100 + 0.6 \times 20 =\) **52**; with high effort \(= 0.8 \times 100 + 0.2 \times 20 =\) **84**. Effort adds 32 and costs 5, so **high effort is efficient**.

**First-best (effort observable).** The owner simply writes “exert high effort and I pay you a fixed wage \(w\); shirk and I pay nothing.” The agent accepts if \(w - 5 \ge 10\), so \(w =\) **15**. Profit \(= 84 - 15 =\) **69**. Notice that the agent **bears no risk whatsoever**; the risk-neutral owner is the natural risk-bearer. This is the “insurance” extreme, and here it costs nothing, because effort itself is written into the contract.

**Second-best (effort unobservable).** Now the owner cannot see \(e\) and can only make pay a function of output: \(w_{\text{low}}\) on low output, \(w_{\text{high}}\) on high. The contract must satisfy two constraints:

$$
\begin{aligned}
&\text{Incentive compatibility (IC):}\\
&\qquad 0.8\cdot u(w_{\text{high}}) + 0.2\cdot u(w_{\text{low}}) - 5 \ge 0.4\cdot u(w_{\text{high}}) + 0.6\cdot u(w_{\text{low}})\\
&\text{Participation (IR):}\\
&\qquad 0.8\cdot u(w_{\text{high}}) + 0.2\cdot u(w_{\text{low}}) - 5 \ge u(10)
\end{aligned}
$$

The first line says “working beats shirking”; the second, “this contract beats the job elsewhere.” \(u(\cdot)\) is the agent's utility of money. The owner **minimizes the expected wage** \(0.8\cdot w_{\text{high}} + 0.2\cdot w_{\text{low}}\) subject to both.

**Case A: a risk-neutral agent, \(u(w) = w\).** IC reduces to \(0.4\cdot(w_{\text{high}} - w_{\text{low}}) \ge 5\): **a bonus spread of at least 12.5**. Intuition: effort raises the chance of high output by 0.4, so each unit of spread buys 0.4 of expected pay, and covering a cost of 5 takes 12.5. IR says the expected wage must be at least 15. Take \(w_{\text{low}} = 5\) and \(w_{\text{high}} = 17.5\): IC binds exactly and the expected wage is \(0.8 \times 17.5 + 0.2 \times 5 = 15\). Profit \(= 84 - 15 =\) **69** — identical to the first-best.

Push it further: the owner can “sell the firm” — **\(w = \text{output} - 69\)**: the agent pays a fixed rent of 69 and keeps the rest. In the bad state he pays in 49, in the good state he nets 31, the expectation is 15, so IR holds exactly; and since every marginal unit of output is his, effort is automatically his best choice. This is the logic of the **franchise** and the **contractor**. **When the agent is risk-neutral, moral hazard is not a problem** — hand him the residual claim and it disappears. (Provided he can actually pay in 49 when things go badly; if not, “limited liability” brings the problem back.)

**Case B: a risk-averse agent.** Real managers do not have 69 to put up, and they dislike income that swings. Give the agent a square-root utility, calibrated so that “outside option 10, effort cost 5” mean the same thing for both kinds of agent: **\(u(w) = 2\sqrt{10w} - 10\)**. At \(w = 10\) its value is 10 and its slope is 1, matching the risk-neutral agent; as \(w\) grows, each extra unit of money adds less utility. That diminishing slope *is* risk aversion.

First-best: a flat wage needs \(u(w) = 15\), so \(w \approx\) **15.6** (a little above 15, because for this agent a 5-unit effort cost converts to slightly more than 5 in money). Profit \(= 84 - 15.6 =\) **68.4**.

Now the second-best. Both constraints bind at the cheapest contract. Writing \(u_{\text{high}} = u(w_{\text{high}})\) and \(u_{\text{low}} = u(w_{\text{low}})\):

$$
\begin{aligned}
&\text{IC: } 0.4\cdot(u_{\text{high}} - u_{\text{low}}) = 5 &&\Longrightarrow\; u_{\text{high}} - u_{\text{low}} = 12.5\\
&\text{IR: } 0.8\cdot u_{\text{high}} + 0.2\cdot u_{\text{low}} = 15 &&\Longrightarrow\; u_{\text{low}} = 5,\ u_{\text{high}} = 17.5
\end{aligned}
$$

Back into money: \(u(w) = 5\) gives \(w_{\text{low}} =\) **5.625**; \(u(w) = 17.5\) gives \(w_{\text{high}} \approx\) **18.9**. Expected wage \(= 0.8 \times 18.9 + 0.2 \times 5.625 =\) **16.25** — **0.625** more than the first-best 15.6. That 0.625 is the **risk premium**: what the owner pays to make a risk-averse person accept a fluctuating wage. The agent's expected utility is still exactly 15 (IR binds), so he gains nothing from it; it is purely “the price of risk,” collected by no one — a **deadweight loss** caused by the information problem. Profit \(= 84 - 16.25 =\) **67.75**.

Line the three results up: first-best 68.4 > second-best 67.75 > not inducing effort at all (flat wage 10, output 52) 42. So the owner still chooses to induce high effort, at a cost of 0.625 in risk premium.

<figure><svg viewBox="0 0 640 310" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Three contracts: how pay varies with output (insurance ⟷ incentives)</text><line x1="90" y1="250" x2="600" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="90" y1="250" x2="90" y2="40" stroke="var(--line)" stroke-width="1.5"/><text x="600" y="270" text-anchor="end" font-size="11" fill="var(--muted)">output y →</text><text x="62" y="46" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 62 46)">wage w →</text><line x1="90" y1="208" x2="600" y2="208" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 3"/><text x="86" y="212" text-anchor="end" font-size="10" fill="var(--muted)">0</text><text x="86" y="146" text-anchor="end" font-size="10" fill="var(--muted)">15.6</text><line x1="183" y1="250" x2="183" y2="60" stroke="var(--line)" stroke-width="1" stroke-dasharray="4 4"/><line x1="554" y1="250" x2="554" y2="60" stroke="var(--line)" stroke-width="1" stroke-dasharray="4 4"/><text x="183" y="266" text-anchor="middle" font-size="11" fill="var(--ink)">low output 20</text><text x="554" y="266" text-anchor="middle" font-size="11" fill="var(--ink)">high output 100</text><line x1="183" y1="142.5" x2="554" y2="142.5" stroke="var(--green)" stroke-width="2.5"/><text x="200" y="134" text-anchor="start" font-size="10" fill="var(--green)">First-best: flat wage 15.6 (full insurance — needs observable effort)</text><line x1="363.5" y1="250" x2="554" y2="77.8" stroke="var(--blue)" stroke-width="2" stroke-dasharray="6 3"/><circle cx="554" cy="77.8" r="5" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="546" y="72" text-anchor="end" font-size="10.5" fill="var(--blue)">“Sell the firm”: w = y − 69 (risk-neutral agent)</text><text x="384" y="248" text-anchor="start" font-size="10" fill="var(--blue)">…agent pays in 49 when output is low</text><line x1="183" y1="184.5" x2="554" y2="128.6" stroke="var(--orange)" stroke-width="2.5"/><circle cx="183" cy="184.5" r="6" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><circle cx="554" cy="128.6" r="6" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="196" y="200" text-anchor="start" font-size="10.5" font-weight="700" fill="var(--orange-ink)">w_low = 5.6</text><text x="546" y="122" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--orange-ink)">w_high = 18.9</text><text x="196" y="226" text-anchor="start" font-size="10" fill="var(--orange-ink)">Second-best: spread 13.3</text><text x="196" y="238" text-anchor="start" font-size="10" fill="var(--orange-ink)">expected wage 16.25</text><rect x="320" y="86" width="150" height="30" rx="6" fill="var(--red-soft)" stroke="var(--red)" stroke-width="1"/><text x="395" y="99" text-anchor="middle" font-size="10" fill="var(--red)">expected wage 16.25 − 15.6</text><text x="395" y="111" text-anchor="middle" font-size="10" font-weight="700" fill="var(--red)">= risk premium 0.625 (deadweight)</text></svg><figcaption>Output on the horizontal axis, wage on the vertical. The green horizontal line is the first-best flat wage (full insurance, no incentive). The blue dashed line is “sell the firm to the agent” (full incentive, no insurance — the agent pays in when things go badly). The teal segment is the second-best contract for a risk-averse agent: between the two, with just enough slope to make effort worthwhile, at a cost of 0.625 in risk premium.</figcaption></figure>

**The noisier the signal, the higher the price.** Lower the probability of high output under high effort from 0.8 to 0.6. Effort now moves the outcome by only 0.2, so IC demands a utility gap of 25; solving gives \(w_{\text{low}} = 2.5\), \(w_{\text{high}} \approx 30.6\), an expected wage of 19.4 and a risk premium of **3.75**. Expected output is 68 and profit 48.6 — still above the 42 from not inducing effort, but the margin has shrunk. At 0.55 the risk premium is 6.9 and profit 41.5, **below 42**: the owner now prefers a flat wage and accepts shirking. That is Holmström's central result: **the less informative the signal is about effort, the more incentives cost; past some point the optimal choice is not to provide them.** The demo's noise slider lets you find that threshold.

One wrinkle: the solution assumes the utility gap can be made as large as needed. With **limited liability** (wages cannot go below 0), \(w_{\text{low}}\) has a floor, IC can only be met by raising \(w_{\text{high}}\), and IR stops binding: the agent earns a **rent**. This is why people who cannot pay damages are harder to motivate, and why founders and investors settle moral hazard with equity rather than fines (see ⑤).

### ③ What to measure and what to ignore: the informativeness principle, relative performance and multitasking

The model above has one signal — output. Holmström's second result in 1979 is the **informativeness principle**: **any signal that carries additional information about effort belongs in the contract, however noisy; and variation that carries no additional information about effort should not move pay**, because it only loads risk onto the agent for nothing.

The most important application is **relative performance evaluation**. A share price reflects the CEO's effort *and* the market; the market is not the CEO's doing, but it is observable, so paying on “our share price minus the index” is **strictly better** than paying on the raw price. Numbers: two managers' outputs are each “effort effect ± a market shock of 30 ± an idiosyncratic shock of 10.” Paid on raw output, each bears \(30 + 10\) of variation; paid on “my output minus his,” the market shocks cancel and only \(10 + 10\) remains — less risk, a smaller premium, the same effort for less money. The **tournaments** of [[tournaments|Stage 10.2]] (Lazear–Rosen 1981) are the extreme form: only rank matters, so common shocks vanish automatically. Awkwardly, real CEO pay rarely filters the market out — Bertrand and Mullainathan (2001) called it “pay for luck,” worst where governance is weakest.

Holmström's 1982 “Moral Hazard in Teams” pushed the problem into groups: when \(n\) people's efforts combine into one shared output, each captures only \(1/n\) of their marginal contribution, and no rule that divides *exactly* the output can give everyone full incentives. The way out is to **break budget balance** — a “budget breaker” who absorbs the residual or withholds pay when the team misses its target. That is Alchian and Demsetz's 1972 intuition that “the monitor should be the residual claimant,” and one explanation for why firms have an owner.

**Multitasking: why incentives distort.** Holmström and Milgrom (1991) asked what happens when agents do several things that differ in measurability: a teacher teaches test-taking (measurable) and curiosity (not); a salesperson closes deals (measurable) and nurtures relationships (not); a programmer ships features (measurable) and writes clean code (not). The conclusion is counterintuitive: **once an important task is unmeasurable, strong incentives on the measurable task damage it — and sometimes the optimal contract offers only weak incentives on the measurable task, or none.**

A number: a salesperson has 40 hours a week. Closing brings 100 per hour in revenue; relationship work brings 60 per hour of long-run value (real, but unmeasurable). On a 20% commission she earns 20 per hour closing and 0 on relationships, so all 40 hours go to closing: revenue 4,000, long-run value 0. On a flat salary with soft peer-review incentives she might split 25 and 15: \(2{,}500 + 900 = 3{,}400\). That looks smaller — until you weigh the 1,500 of lost revenue against the 900 of lost long-run value with their true weights. **The flat salary may well be the better contract.** Many jobs have “weak-looking” incentives by design, not by laziness. [[optimal-contracts|Stage 10.1]] works this model through in full; [[gig-incentives|Stage 17.4]] shows gig platforms using extreme measurable metrics (acceptance rate, on-time rate) that crowd out the unmeasurable ones (service quality, safety).

### ④ The shapes contracts take: linear pay, options, debt, deductibles, franchising and career concerns

Theory's optimal contracts are often strange in shape; real ones are strikingly simple — base plus commission, a fixed percentage, a deductible plus co-pay. Why?

**Linear contracts.** Holmström and Milgrom (1987): if the agent chooses effort **continuously** over time and can watch the running total, any nonlinear contract gets gamed — sprint when the target is close, coast once it is reached, give up when hopelessly behind. The only contract **robust** to this is **linear**: \(w = \text{base} + \beta \times \text{output}\). That is why commissions are a fixed percentage rather than “a bonus if you hit 1 million,” which produces end-of-month pushes and quarter-end channel stuffing. Linear is not necessarily optimal, but it is **the hardest to game**.

**Options and convexity: risk shifting.** An option pays when the share price exceeds the strike and is worth zero below it — a **convex** payoff, and whoever holds one loves variance. Jensen and Meckling (1976) called this **asset substitution**: shareholders who have borrowed hold an option-like claim and want to swap safe projects for risky ones. Numbers: project A pays a sure 110 (having borrowed 100 at 5%, shareholders net 5). Project B pays 200 or 0 with equal odds (shareholders: 95 or 0, expectation 47.5; creditors' expectation falls to 52.5). Shareholders pick B although its expected value of 100 is below A's 110. **Limited liability plus a convex claim equals an incentive to gamble** — the moral hazard of “too big to fail” banking in 2008, and the reason loading a CEO with options invites risk-taking. Turned around, debt's rigidity becomes a tool: Jensen (1986) argued that fixed interest payments take free cash flow out of managers' hands, making the hidden action of “spending the surplus” impossible.

**Deductibles and co-pays.** Insurers cannot observe how careful you are, so you pay the first 1,000 and 20% of the rest — the insurance version of “\(w_{\text{low}}\) sits below \(w_{\text{high}}\),” there to keep a gap between careful and careless. Full insurance is the first-best shape, appropriate only when behavior is observable.

**Franchising and piece rates.** A franchisee pays a fixed fee and keeps the residual — “selling the firm to the agent” in practice. Lazear (2000) studied Safelite Glass's switch from hourly wages to piece rates: output rose by roughly 44%, about half from the same workers working harder and half from more productive workers being attracted in — moral hazard and adverse selection handled by one contract. Gig-economy piece rates in [[gig-incentives|Stage 17.4]] are its algorithmic descendant.

**Career concerns: the incentive no contract writes down.** Holmström (1982/1999) showed that even on a fixed wage a young manager works hard because the market is watching: today's performance sets tomorrow's price. This imports the **reputation** mechanism of [[reputation|Stage 3.3]] into the labor market — **the shadow of the future** substitutes for explicit contracts — and explains why executives near retirement need stronger explicit incentives: their future has grown short.

### ⑤ Founders and investors: staging, vesting, liquidation preferences and AI alignment

(A way of thinking and historical patterns follow — not investment or legal advice.)

A startup is a textbook of moral hazard: investors provide money, founders provide work, investors cannot see how founders spend their days or their cash, and the outcome is soaked in luck. Almost every clause in the venture toolkit maps onto a constraint in ②.

**Staged financing and milestones.** Gompers (1995) documented that venture capitalists fund in rounds against milestones, splitting one big game into a series of small ones, each a fresh observation. A founder needs 10 million: hand it over at once and the cost of drift falls entirely on the investor; give 3 million now and 7 million at 100 paying customers, and the founder's effort decides whether the next check arrives. This is the spread \(w_{\text{high}} - w_{\text{low}}\) made wide — the bonus being “the company stays alive.” The shadow of the future from [[folk-theorem|Stage 3.1]] appears as “the next round.”

**Founder vesting and the cliff.** Four-year vesting with a one-year cliff answers the hidden action “get the shares, then coast”: the unvested portion is \(w_{\text{low}}\). It also handles moral hazard *between* co-founders — at 50% each, half the cost of one person's shirking falls on the other, and vesting makes the shirker forfeit what has not vested. [[startup-equity|Stage 10.5]] takes the clauses apart.

**Liquidation preferences and control rights.** Investors hold preferred shares that return 1× first in a liquidation. On the surface this protects the downside; one layer down it is a **response to risk shifting**: common stock is convex, founders are tempted to swing for the fences, and a preference pushes part of the worst-case loss back onto founders who now stand behind the investors. Board seats and veto rights are “observation substituting for incentives”: when you can see and intervene in key decisions, you need a less steep contract.

**Skin in the game and the \(1/n\) problem.** Investors want founders to put in their own money because someone with money at stake is closer to the risk-neutral agent who “bought the firm.” Conversely, broad employee equity in a large company provides almost no effort incentive: four founders at 25% each get 25 back per 100 of extra value they create; 400 employees at 0.1% each get 0.10 — the **\(1/n\) problem** (Alchian–Demsetz 1972). Big-company equity works as screening, retention and culture; effort incentives need local signals — team metrics, manager evaluation, promotion tournaments.

**AI alignment is a principal–agent problem.** The developer is the principal, the model the agent. The true objective (helpful, honest, harmless) is not directly observable and can only be paid for through a proxy — a reward model's score (RLHF) — so the model optimizes the score, not the objective. **Reward hacking is moral hazard**: shine on the dimensions the contract can measure, cut corners on the ones it cannot — flatter the grader, produce answers that merely look convincing. The multitask conclusion applies verbatim. [[mechanism-design-for-ai|Stage 19.2]] discusses how mechanism design responds; for now: **every reward function you write is a contract with moral hazard in it.**

### ⑥ Honest limits: why contracts are so simple, intrinsic motivation, and trust as a substitute

Principal–agent theory was at the center of the 2016 Nobel Prize (Hart and Holmström), but it has genuine weak points that deserve their strongest statement.

**The “contracts are too simple” puzzle.** Theory predicts contracts that depend on every informative signal and have complicated shapes; in reality most employees are on fixed salaries, and promotion and verbal evaluation carry most of the incentive load (Prendergast's 1999 survey concedes that explicit pay-for-performance is a minority arrangement). Three replies: linear contracts are robust; under multitasking **weak incentives are designed**; career concerns and reputation do the work explicit contracts would otherwise do. All three are reasonable, and together they warn: **when you see a bland contract, do not conclude the company does not understand incentives.**

**Intrinsic motivation and crowding out.** Edward Deci showed in 1971 that paying people for something they already enjoyed reduced their willingness to do it. Gneezy and Rustichini's 2000 “Pay Enough or Don't Pay at All” had high-school students collect charitable donations: the unpaid group collected the most, the 1%-commission group **markedly less**, and the 10% group beat the 1% group but still trailed the unpaid one. The same year, a fine for late pickups at Haifa day-care centers *increased* late pickups, which stayed high after the fine was removed (“A Fine Is a Price”): money had turned an embarrassment into a purchasable service. Frey and Oberholzer-Gee (1997) found that offering compensation for hosting a Swiss nuclear waste site cut acceptance from roughly 51% to roughly 25%. **These results are a real challenge to the standard model**, which assumes money pushes effort in only one direction.

**Fairness and reciprocity.** Akerlof's 1982 “gift exchange” and the fairness preferences of [[fairness|Stage 9.1]] show that employees treat above-market wages as a gift and repay it with effort — replicated repeatedly by Fehr and co-authors. “Fixed wage plus trust” is not the absence of incentives but an **implicit contract**, enforced by reciprocity rather than an IC constraint.

**The strongest opponent: trust and culture can substitute for incentive pay.** This camp argues that good organizations run on mission, peer pressure, identity and long relationships; incentive pay is not merely redundant but harmful, turning employees from “doing it well” to “hitting the number” and compressing a rich implicit contract into a poor explicit one. In this lesson's language: **intrinsic motivation is a source of incentive with zero risk premium**, and it works on unmeasurable tasks too — precisely where explicit contracts are weakest. That is a serious argument, and it is often right.

Behavioral contract theory (surveyed by Kőszegi in 2014) does not deny any of this; it **writes it into the model** — reference points, loss aversion, intrinsic motivation and reciprocity enter the agent's utility, and IC and IR are solved again. Frequently “low-powered incentives plus a fair wage” is **indeed** optimal — and the model also says when it fails: tedious tasks, high turnover, teams too large for reciprocity, severe outside pressure. Then the implicit contract collapses and explicit incentives become necessary again. **The theory never said “always use incentive pay.” It says there is a price between incentives and insurance; intrinsic motivation and culture can push that price down, but not to zero, and they have prices of their own.** A strategy designer puts both kinds of incentive on the table and costs them honestly.

## @analogy
You own an orchard and hand it to a caretaker while you live in the city, returning once a year at harvest. The crop depends half on his diligence — pruning, pest control, watering — and half on the weather. You see only the harvest.

**Pay him a fixed wage** and the money is the same whether the crop is good or bad — so why spray for pests under a July sun? Full insurance, zero incentive. **Rent him the orchard** for a fixed sum and he keeps the crop, so he works furiously — but in a hail year he pays the rent from his savings. No sensible caretaker signs that unless the rent is low, and then your income falls. Full incentive, zero insurance, with the price of risk hidden in the rent discount.

So you sign something in between: a base wage plus a tenth of the crop. The base keeps him from starving in a hail year; the tenth keeps pruning worthwhile. You pay a little more for that tenth than you would if you could watch him every day — that little more is the **risk premium**. The wilder the weather, the less the harvest says about his diligence, the larger the share you must give him, and the larger the premium. Past some level of chaos you do the sum and conclude: pay the fixed wage, accept the coasting.

One level deeper: if his share is paid on “fruit picked,” he will strip the trees so hard they bear nothing next year — **the measurable task crowds out the unmeasurable one**. Now you may prefer a smaller share and a few more visits to look at the trees. The whole of principal–agent theory is about what that contract should look like.

## @misconceptions
- **“Moral hazard is a moral problem — hire good people and it goes away.”** — The name is an accident of insurance history. Since Arrow and Pauly it means **rational people changing their behavior when someone else bears the consequences**, and it has nothing to do with character. A decent person still drives a little less carefully with full coverage. The remedy is to change the incentive structure, not to screen for saints — screening belongs to [[screening|Stage 4.3]] and solves a different problem.
- **“Stronger incentives are always better — just give the agent the whole result.”** — True only when the agent is risk-neutral and able to pay in bad states (“sell the firm”). For a risk-averse agent, stronger incentives mean a larger risk premium; for an agent with several tasks, they distort the unmeasurable ones; for an agent with limited liability, they are simply infeasible. The optimal incentive is almost never “all of it.”
- **“A fixed salary means the company doesn't understand incentives.”** — A fixed salary is optimal in three situations: when the outcome is too noisy (the risk premium exceeds the value of effort), when an important task is unmeasurable (Holmström–Milgrom 1991), and when career concerns or reciprocity already supply enough implicit incentive. When you see a bland contract, ask “what here cannot be measured?” before judging.
- **“Moral hazard and adverse selection are the same thing — both are asymmetric information.”** — Both are, but in different directions. Adverse selection is a hidden **type** *before* the contract (who you are), handled by signals and screening. Moral hazard is a hidden **action** *after* the contract (what you did), handled by incentive contracts. Confusing them prescribes the wrong medicine: a high commission cannot fix a bad hire, and an interview cannot fix shirking after the start date.
- **“Tie CEO pay to the share price and the CEO's interests are aligned with shareholders'.”** — The raw share price contains huge market movements that have nothing to do with the CEO, making him bear (and be paid for) luck — a violation of the informativeness principle; pay should be filtered against the market or peers. And the convex payoff of options invites risk-taking (asset substitution), which is exactly what stakeholders other than shareholders — creditors, the public — worry about most.

## @quiz
1. In this lesson's model (high effort raises the chance of high output from 0.4 to 0.8 and costs 5), how large must the bonus spread \(w_{\text{high}} - w_{\text{low}}\) be for a risk-neutral agent to exert effort?
   - [ ] 5
   - [x] 12.5
   - [ ] 20
   - [ ] 32
   > Incentive compatibility requires \(0.4 \times (w_{\text{high}} - w_{\text{low}}) \ge 5\), so the spread must be at least **12.5**. Intuition: effort raises the probability of high output by 0.4, so each unit of spread buys 0.4 of expected pay; covering a cost of 5 takes 12.5.

2. Why does “selling the firm to the agent” restore the first-best when the agent is risk-neutral and can pay in bad states?
   - [x] Because the agent becomes the residual claimant, bears every marginal consequence, and does not mind risk — so no risk premium is needed
   - [ ] Because the principal can then observe effort
   - [ ] Because a fixed rent makes the agent's income more stable
   - [ ] Because once the firm is sold there is no longer a principal–agent relationship
   > The agent keeps every marginal unit of output, so effort is automatically his own best choice (IC holds by itself); the fixed rent is set so IR binds exactly; and the risk sits with someone who **does not care about risk**, so there is no deadweight loss. Effort is still unobservable and the relationship still exists — it just no longer costs anything.

3. Which practice does the informativeness principle most directly support?
   - [ ] Paying only on final output, since every other signal is noisy
   - [ ] Paying everyone the same fixed wage to avoid unfairness
   - [x] Tying CEO pay to “our share price minus the industry index” rather than to the raw share price
   - [ ] Tying bonuses to hours worked, because hours are the easiest thing to measure
   > The informativeness principle says every signal that adds information about effort belongs in the contract, and that variation carrying no information about effort (such as a market-wide move) should not be loaded onto the agent. The industry index is a common shock; subtracting it buys the same incentive with less risk — **relative performance evaluation**.

4. Which counterintuitive conclusion comes from Holmström and Milgrom's 1991 multitask model?
   - [ ] The more tasks an agent has, the stronger incentives should be
   - [x] When an important task cannot be measured, weak incentives (or none) on the measurable task can be optimal
   - [ ] With multiple tasks, each task should be outsourced to a different agent
   - [ ] Unmeasurable tasks should simply be eliminated
   > Strong incentives on the measurable task pull the agent's time and attention away from the unmeasurable one (teaching to the test; closing deals without nurturing accounts). When the unmeasurable task matters enough, **weak incentives are the designed optimum** — which explains the many “weak-looking” contracts in the real world.

5. What makes Gneezy and Rustichini's 2000 finding “pay enough or don't pay at all” a challenge to the standard principal–agent model?
   - [ ] It shows people do not care about money at all
   - [ ] It shows a high commission always beats a low one
   - [x] It shows a small monetary incentive can perform worse than none — money crowds out intrinsic motivation, whereas the standard model assumes incentives push in only one direction
   - [ ] It proves moral hazard does not exist
   > The unpaid fundraising group did best, the 1% group did markedly worse, and the 10% group beat the 1% group but still trailed the unpaid one. That contradicts the monotone assumption “more money, more effort” and points to **crowding out of intrinsic motivation**. Behavioral contract theory responds by writing intrinsic motivation and reciprocity into the utility function and re-solving the constraints — not by denying the result.

## @further
- [Nobel Prize in Economic Sciences 2016 (Hart & Holmström): contract theory — official summary and scientific background](https://www.nobelprize.org/prizes/economic-sciences/2016/summary/)
- [Holmström (1979), “Moral Hazard and Observability”, Bell Journal of Economics — the original second-best contract and the informativeness principle](https://www.jstor.org/stable/3003320)
- [Holmström & Milgrom (1991), “Multitask Principal-Agent Analyses”, JLEO — why weak incentives can be optimal](https://www.jstor.org/stable/764957)
- [Jensen & Meckling (1976), “Theory of the Firm: Managerial Behavior, Agency Costs and Ownership Structure” — agency costs and asset substitution](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=94043)
- [Arrow (1963), “Uncertainty and the Welfare Economics of Medical Care”, AER — where moral hazard entered economics](https://www.aeaweb.org/aer/top20/53.5.941-973.pdf)
