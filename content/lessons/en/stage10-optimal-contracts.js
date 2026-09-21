export default {
  id: "optimal-contracts",
  stage: 10,
  order: 1,
  title: "Optimal Contracts: Holmström's Informativeness Principle & the Multitask Problem",
  difficulty: "systems",
  prereqs: ["moral-hazard", "revelation-principle"],

  oneLiner:
    "Stage 4.5 solved the two-effort, two-outcome contract and priced the risk premium. This lesson generalizes it and lands on the core of the 2016 Nobel: **pay should track the likelihood ratio** — an outcome that is more probable under effort than under shirking deserves more pay; any signal that adds even a little information about effort belongs in the contract (the **informativeness principle**); and when an employee does several things but you can only measure one, **strong incentives pull attention away from what you cannot measure** — which is why real contracts are often deliberately weak. Sales commissions, engineering bonuses and reward hacking in RL are all drawn from the same blueprint.",

  intuition: `
Recall the owner from Stage 4.5: she cannot see whether her manager works hard, only whether output is high (100) or low (20), so she pays 18.9 for high and 5.6 for low — plus 0.625 in risk premium for making the manager bear income risk. That lesson left three questions open; this one answers them.

**First: what if output can take more than two values?** Sales revenue can be anywhere between 0 and 10 million. What shape should the wage curve have? Holmström's 1979 answer is surprisingly simple: **the wage for each outcome is set by the ratio of its probability under shirking to its probability under effort.** An outcome that is “likely if you worked, unlikely if you didn't” is evidence of effort and should be paid well. Not “higher output, higher pay” but “more effort-like output, higher pay” — the two usually agree, but not always.

**Second: which metrics belong in the contract?** Colleagues' output, an industry index, customer ratings — which should the owner use? Holmström's **informativeness principle**: **use any signal that, given everything else you already see, still says something about effort; ignore any signal that says nothing more.** This yields relative performance evaluation — rising with the tide is not a skill — and it condemns paying a CEO a bonus for an oil-price windfall. We will see that the condemnation holds up in the data (Bertrand–Mullainathan 2001) and how economists have defended the practice.

**Third, and most important for founders: what if the employee does more than one thing?** Support agents must be fast and must actually solve the problem; engineers must ship and must not pile up technical debt — and you can measure only one of each pair. Holmström and Milgrom proved in 1991 a result that runs against instinct: **strengthening incentives on the measurable task pulls effort away from the unmeasurable one, and can leave you worse off than no incentive at all.** The Soviet nail factory graded by weight produced a few giant nails; in 2016 Wells Fargo graded by accounts opened and its employees opened millions of accounts customers never asked for. Not an ethics problem — a contract-mathematics problem.

The lesson closes on an honest puzzle: the theory's optimal contract is a complicated curve, yet real contracts are almost all “base plus commission” or “salary plus equity” — linear. Holmström–Milgrom 1987 and Carroll 2015 give two answers at different depths, both the same idea as the Wilson doctrine of Stage 13.2.

**In this lesson we break it into six pieces:**

- **① From two effort levels to the general problem: the likelihood ratio sets the wage**
- **② The informativeness principle: relative performance, CEO luck and teams**
- **③ Multitasking: when you can measure only half the job**
- **④ Linear contracts and robustness: why commissions and equity are everywhere**
- **⑤ Founder applications: sales comp, engineering incentives, OKRs, support metrics and executive pay**
- **⑥ Honest limits: why real contracts are simpler than theory**
`,

  mechanics: `
### ① From two effort levels to the general problem: the likelihood ratio sets the wage

Generalize Stage 4.5 by one step. The agent chooses effort e ∈ {low, high}; output x can take many values, distributed as f_L(x) under low effort and f_H(x) under high. The risk-neutral principal wants high effort, sees only x, and assigns a wage w(x) to every outcome. The agent's utility is u(w) − c (c is the cost of high effort), u is concave (risk aversion), and his outside option is worth ū. The principal's problem: **minimize the expected wage Σ f_H(x)·w(x) subject to the agent being willing to sign (IR) and to work (IC).** Holmström's 1979 paper “Moral Hazard and Observability” solved it with Lagrange multipliers — λ on IR, μ on IC — and obtained a first-order condition at every x:

$$ 1 / u'(w(x)) = λ + μ · [ 1 − f_L(x) / f_H(x) ]

The left side, 1/u'(w), increases with w (more money, lower marginal utility), so **the bigger the right side, the higher the wage**. Only one thing on the right varies with x: the **likelihood ratio f_L(x)/f_H(x)** — “how probable this outcome is under shirking, divided by how probable it is under effort.” A small ratio means the outcome looks like the product of effort, so pay is high; a large ratio means shirkers get this outcome all the time too, so pay is low. λ pins the wage level (IR), μ > 0 pins the sensitivity to evidence (IC). **The principal is doing statistical inference: treating each outcome as evidence about “did he work?” and paying in proportion to the strength of the evidence.**

**A three-outcome example.** Output is 0, 50 or 100. Under low effort the probabilities are (0.5, 0.3, 0.2); under high effort (0.2, 0.3, 0.5); the likelihood ratios are 2.5, 1 and 0.4. The agent's utility is u(w) = √w, effort costs c = 1 (utility units), and his outside option is a steady job paying 9, so ū = 3. With square-root utility, 1/u'(w) = 2√w, and the formula becomes √w(x) = a + b·[1 − ratio(x)] (a = λ/2, b = μ/2). With both constraints binding, a = ū + c = 4 and b ≈ 1.59:

- Output 0: √w = 4 + 1.59 × (1 − 2.5) = 1.62, **w ≈ 2.6**
- Output 50: √w = 4 + 1.59 × 0 = 4, **w = 16**
- Output 100: √w = 4 + 1.59 × (1 − 0.4) = 4.95, **w ≈ 24.5**

Expected wage = 0.2 × 2.6 + 0.3 × 16 + 0.5 × 24.5 ≈ **17.6**. The first best (effort observable, flat wage with √w = 4, i.e. **16**) is cheaper by **1.6 — the risk premium**. Expected output is 65 under high effort and 35 under low; profit is 65 − 17.6 = 47.4, far above the no-incentive option (pay 9, output 35, profit 26) and a bit below the first best of 49.

The derivation is two lines. Because Σ f_H·(1 − f_L/f_H) = Σ (f_H − f_L) = 0, IR gives a = ū + c. IC requires Σ (f_H − f_L)·√w = c, so b = c / Σ f_H·(1 − ratio)². The denominator is the **variance of the likelihood ratio under high effort** — call it “informativeness”; the risk premium equals exactly c² / informativeness. **The more the ratio spreads across outcomes, the cheaper the incentive.** That sentence is the whole of the next section.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The likelihood ratio sets the wage: probabilities and second-best pay for three outcomes</text><g font-size="10.5" fill="var(--muted)"><text x="60" y="44">■ Prob. under low effort f_L (blue)　■ under high effort f_H (teal)</text><text x="210" y="288" text-anchor="middle">Smaller ratio = stronger evidence of effort</text><text x="616" y="128" text-anchor="end" font-size="10">First best: flat wage 16</text></g><g stroke="var(--line)" stroke-width="1.5"><path d="M60 60V230H360M410 60V230H620"/></g><g font-size="10" fill="var(--muted)" text-anchor="end"><text x="56" y="134">0.5</text><text x="56" y="194">0.2</text><text x="406" y="87">24</text><text x="406" y="138">16</text><text x="406" y="218">2</text></g><g fill="var(--blue-soft)" stroke="var(--blue)"><rect x="100" y="130" width="26" height="100"/><rect x="190" y="170" width="26" height="60"/><rect x="280" y="190" width="26" height="40"/></g><g fill="var(--orange-soft)" stroke="var(--orange)"><rect x="128" y="190" width="26" height="40"/><rect x="218" y="170" width="26" height="60"/><rect x="308" y="130" width="26" height="100"/></g><g font-size="11" fill="var(--ink)" text-anchor="middle"><text x="127" y="248">Output 0</text><text x="217" y="248">Output 50</text><text x="307" y="248">Output 100</text><text x="440" y="248">Output 0</text><text x="510" y="248">Output 50</text><text x="580" y="248">Output 100</text></g><g font-size="10.5" text-anchor="middle"><text x="127" y="266" fill="var(--red)">ratio 2.5</text><text x="217" y="266" fill="var(--muted)">ratio 1</text><text x="307" y="266" fill="var(--green)">ratio 0.4</text></g><line x1="410" y1="134" x2="620" y2="134" stroke="var(--muted)" stroke-dasharray="4 3"/><polyline points="440,214 510,134 580,83" fill="none" stroke="var(--green)" stroke-width="2.5"/><g fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"><circle cx="440" cy="214" r="6"/><circle cx="510" cy="134" r="6"/><circle cx="580" cy="83" r="6"/></g><g font-size="10.5" font-weight="700" fill="var(--ink)" text-anchor="middle"><text x="440" y="204">2.6</text><text x="510" y="154">16</text><text x="580" y="73">24.5</text></g><text x="515" y="270" text-anchor="middle" font-size="10.5" fill="var(--green)">Second-best wage w(x): expected 17.6, risk premium 1.6</text></svg><figcaption>Left: the probability of each output under low effort (blue) and high effort (teal), with the likelihood ratio beneath. Right: the wage from Holmström's formula — the smaller the ratio, the higher the pay. Output 50 has a ratio of exactly 1, carries no information about effort, and so earns exactly the first-best flat wage.</figcaption></figure>

**A warning.** The formula **does not guarantee that pay rises with output**. Change the low-effort distribution to (0.5, 0.1, 0.4): the ratio at output 50 becomes 1/3, smaller than the 0.8 at output 100 — a middling result is now stronger evidence of effort than a great one (shirkers often get lucky). The optimal wages become 2.3, 26.1 and 18.8: **middling output pays more than high output.** The math is right, but no company would sign it — employees would hide output or conclude the boss had lost his mind. Once the model's assumptions (output cannot be manipulated, distributions are common knowledge) fail, the literal optimum stops being optimal; monotone pay requires the **monotone likelihood ratio property** (MLRP).

### ② The informativeness principle: relative performance, CEO luck and teams

Suppose the principal also sees a signal s (a colleague's output, an industry index, a customer rating). The wage can be w(x, s), and the likelihood ratio becomes f_L(x, s)/f_H(x, s). **The informativeness principle** (Holmström 1979, Theorem 3; Shavell 1979 independently): **writing s into the contract strictly lowers cost if and only if s still carries information about effort once x is known — that is, x is not a sufficient statistic.**

Use the numbers above to price it. Add a binary signal s ∈ {good, bad} — a supervisor's rating — that reads “good” with probability 0.7 under high effort and 0.3 under low, independent of output given effort. The joint ratio is the product: (0, bad) has ratio 2.5 × 0.7/0.3 ≈ 5.8, (100, good) has ratio 0.4 × 0.3/0.7 ≈ 0.17. Informativeness rises from 0.63 to 1.87, and so:

- The six wages become (0, good) 15.7, (0, bad) 2.0, (50, good) 18.5, (50, bad) 10.8, (100, good) 19.7, (100, bad) 16.3.
- **The expected wage falls from 17.6 to 16.5, the risk premium from 1.6 to 0.5** — the 1.1 saved is the value of the signal.

Notice: the employee with output 0 but a “good” rating earns 15.7, more than the one with output 50 and a “bad” rating (10.8) — the contract says “the evidence shows you worked; I won't punish luck.” The converse: if the signal reads “good” with probability 0.5 regardless of effort (a coin flip), the joint ratio equals the original, the six wages collapse to the original three, and the expected wage sits at 17.6. **An uninformative signal does not belong in the contract — it only adds noise to pay and hence to the risk premium.**

**Relative performance evaluation (RPE).** The principle's most important corollary is in Holmström's 1982 “Moral Hazard in Teams.” Suppose n sales managers face the same industry shock η: y_i = e_i + η + ε_i. From y_i alone you cannot tell “he worked” from “the industry boomed,” but a colleague's y_j carries information about η, so paying on y_i − y_j **filters out the common shock**. Numbers: effort costs 10; a bonus B is paid when a threshold is cleared; idiosyncratic noise has standard deviation 1 and the common shock 2. Under absolute pay, effort lifts the chance of the bonus only from 0.41 to 0.59, so **B ≈ 56** is needed; under relative pay the chance moves from 0.36 to 0.64 and **B ≈ 36** suffices. But relative pay imports the colleague's idiosyncratic noise (the variance of y_i − y_j is 2σ_ε²), so **it is cheaper only when the common shock exceeds the individual noise** — with no common shock, absolute pay needs only B ≈ 26. RPE's side effects — sabotage and collusion — belong to Stage 10.2.

**CEOs paid for luck.** The principle predicts CEO pay should be purged of oil prices, exchange rates and the index. Bertrand and Mullainathan's 2001 “Are CEOs Rewarded for Luck?” tested this on oil companies: CEO pay responded to profit increases caused by oil-price rises **just as strongly** as to increases from the firm's own operations — luck paid like skill — and pay-for-luck was markedly smaller in firms with a large shareholder watching. **Steelman the defense first.** One: **retention** — a CEO's outside option moves with the industry, so pay that tracks the sector may be what it takes to keep him (Oyer 2004). Two: **strategic flexibility** — Gopalan, Milbourn and Song 2010 argue that if the CEO chooses the firm's exposure to sector risk, “how much we make when the sector booms” is his decision, and paying for it has incentive content. Both have merit; neither explains the **asymmetry** in the data — pay rose a lot with good luck and fell little with bad. The principle survives; the deviations are mostly governance.

**Teams and the budget-breaker.** The other half of Holmström 1982: n people jointly produce one observed total. If the output must be divided completely (budget balance), each person gets only a fraction of his marginal contribution — the free-rider problem of Stage 12.1 inside the firm; splitting n ways gives 1/n incentives. Theorem: **no budget-balanced sharing rule implements efficient effort in Nash equilibrium.** The way out is a “budget-breaker” — a third party who does not produce, pays the full team bonus when the target is met and keeps the money otherwise. That is one reason bosses exist, and why partnerships (law firms, consultancies) stay small and rely on peer monitoring rather than output shares.

### ③ Multitasking: when you can measure only half the job

Holmström and Milgrom's 1991 “Multitask Principal–Agent Analyses” asked a question closer to real work: **the employee does two things, A and B, that compete for the same attention, and you can measure only A. Now what?**

**A model you can compute.** The agent puts effort e_A and e_B into the two tasks at cost ½(e_A² + e_B²) + s·e_A·e_B. **s ∈ [0, 1) is substitutability**: at s = 0 the tasks do not interfere; as s grows, more A makes B more tiring. The agent also has some professional pride: each unit of effort carries an intrinsic return m = 0.3. The principal values A at v_A·√e_A and B at v_B·√e_B (the first hours matter most, then returns diminish); take v_A = 1 and v_B = 1.5 — **the unmeasurable task is the more valuable one**, the honest description of most knowledge work (commits are measurable, architecture is not). The contract can only reference A: pay = base + b·(measured A). The agent maximizes b·e_A + m·(e_A + e_B) − cost, and the first-order conditions give:

$$ e_A = (b + m − s·m) / (1 − s²),  e_B = m − s·e_A  (or 0 if negative)

The second equation is the whole story: **every increase in b raises e_A and drags e_B down, at rate s.** Profit is v_A√e_A + v_B√e_B − expected wage, where the expected wage (set by IR) is outside option + effort cost − intrinsic return. Sweep b from 0 to 1 (outside option set to zero):

<table class="pm"><tr><th>Bonus rate b</th><th>s = 0: e_A / e_B / profit</th><th>s = 0.5: e_A / e_B / profit</th><th>s = 0.8: e_A / e_B / profit</th></tr><tr><th>0</th><td>0.30 / 0.30 / 1.46</td><td>0.20 / 0.20 / 1.18</td><td class="hl">0.17 / 0.17 / 1.07</td></tr><tr><th>0.05</th><td>0.35 / 0.30 / 1.50</td><td class="hl">0.27 / 0.17 / 1.19</td><td>0.31 / 0.06 / 0.95</td></tr><tr><th>0.2</th><td>0.50 / 0.30 / 1.60</td><td>0.47 / 0.07 / 1.10</td><td>0.50 / 0 / 0.73</td></tr><tr><th>0.5</th><td class="hl">0.80 / 0.30 / 1.67</td><td>0.80 / 0 / 0.80</td><td>0.80 / 0 / 0.80</td></tr><tr><th>1</th><td>1.30 / 0.30 / 1.50</td><td>1.30 / 0 / 0.64</td><td>1.30 / 0 / 0.64</td></tr></table>

Reading it (highlighted cells are each column's peak): **at s = 0, “pay for what you can measure” is exactly right** — b* ≈ 0.5, profit rises from 1.46 to 1.67, B is untouched. **At s = 0.5 the optimal bonus rate falls to 0.05**, a tenth as much; b = 0.2 is already worse than no incentive, and at b = 0.5 task B is dead and profit is down by a third. **At s = 0.8 the optimal bonus is zero**: every positive bonus loses money.

Holmström–Milgrom's two central results: **(1) Incentive strength must be roughly balanced across substitutable tasks — either every task is measured and rewarded, or all incentives are weak**; strong incentives on A and none on B is paying the employee to abandon B. **(2) The more valuable the unmeasurable task and the higher the substitutability, the weaker the optimal incentive on the measurable task** — not being able to measure B is precisely the reason not to reward A.

**A chain of isomorphic cases.** The Soviet nail factory (a parable traced to a 1960s Krokodil cartoon): graded by weight, a few giant nails; graded by count, tiny useless ones. Teaching to the test: teachers graded on scores drill test items and drop the thinking. Sales versus service: commission on bookings makes salespeople over-promise and leave the mess for delivery. **Wells Fargo, 2016**: the retail bank set targets for products per customer (an internal slogan called for eight); employees opened millions of accounts and credit cards customers had not authorized; in September 2016 regulators imposed about 185 million dollars in fines, the bank said it had dismissed roughly 5,300 employees, and the CEO resigned — the measurable count of accounts devoured the unmeasurable trust of customers. Engineering “velocity” metrics (story points, commits) inflate the moment they are rewarded while maintainability is sacrificed. Every case is the same equation: e_B = m − s·e_A.

**Two design exits.** First, **job design**: give B to someone else, so each job is uniformly measurable. At s = 0.8 the single-agent optimum yields 1.07; splitting B off to a second employee incentivized through monitoring reaches about 1.95 even after a monitoring cost of 0.15 — why sales and customer success are separate departments. Second, **choose between weak incentives plus monitoring and strong incentives plus measurement** — most firms choose the former for knowledge workers, not because they don't understand incentives but because they understand multitasking.

### ④ Linear contracts and robustness: why commissions and equity are everywhere

Section ① produced a wiggly, possibly non-monotone wage curve; section ③ simply assumed linearity. Reality sides with section ③: commissions, franchise splits, options and equity, piece rates — nearly all linear. Why? Two answers at two depths.

**Holmström–Milgrom 1987: in a dynamic setting, linear is optimal.** Make time continuous: the agent watches cumulative output and adjusts effort; output is a Brownian motion with drift; the agent has CARA utility. Now any nonlinear contract is defeated by **manipulation over time** — “hit the annual target and get a bonus” makes the agent coast once the target is safe and quit once it is out of reach (the year-end sales push, “book that next quarter”). **The only contract robust to every history is linear in cumulative output**, w = α + β·x, with:

$$ β = 1 / (1 + r·σ²·c'')

r is risk aversion, σ² the noise variance, c'' the curvature of the effort cost. **The more risk-averse the agent, the noisier the metric, and the harder effort is to scale, the weaker the incentive should be.** Noisy jobs (early sales, R&D) get weak incentives; low-noise jobs (piece work, delivery) get strong ones.

**Carroll 2015: when you don't know what the agent can do, linear is the most robust.** The classical model assumes the principal knows the agent's whole action set. Carroll asked: if the principal **knows only some of what the agent can do** (a new hire has methods — and cheats — you never imagined) and maximizes her **worst-case** profit, what should she write? Answer: **linear contracts are max–min optimal.** A linear contract ties the parties' interests in a fixed proportion — whatever the agent finds, if it helps him it helps you by β; any nonlinear contract leaves a corner where the agent gains and the principal loses. This is the Wilson doctrine of Stage 13.2 — **the less you know, the simpler the rule** — and why equity is the universal instrument; Stage 10.5 applies it to startup equity and options.

**Two incentives that need no contract.** **Career concerns** (Holmström 1982, reprinted 1999): the labor market updates its belief about your ability from your output, and future wages equal that belief — so even on a flat salary you work. The effect **declines with age**: the shorter the remaining career, the smaller the return to reputation, so the young grind voluntarily and the senior need explicit contracts; early startup employees' résumés are their contracts. **The ratchet effect** (Weitzman 1980; Freixas, Guesnerie and Tirole 1985): if next year's target is set from this year's result, doing well today makes tomorrow harder, and a rational agent **holds back** — Soviet enterprises that dared not overfulfil the plan, sales teams that sandbag. The root is that the principal **cannot commit not to use the information** — the opposite of what the revelation principle of Stage 5.2 presupposes; the remedy is commitment: targets from market data, or multi-year contracts.

### ⑤ Founder applications: sales comp, engineering incentives, OKRs, support metrics and executive pay

Frameworks and historical cases only — **not legal or investment advice**.

**A sales compensation plan.** A typical plan: OTE of 200k, split 120k base and 80k variable, on a quota of 1 million ARR — an 8% rate, accelerating to 12% above quota. By β = 1/(1 + rσ²c''), early-stage sales are noisy, so the plan should be **weak first, strong later**. If quota is “last year's actual × 110%,” you have installed a ratchet: a rep who can sell 1.3M sells it all in year one and earns 130k commission plus a 50k attainment bonus, then faces a 1.43M quota she cannot reach and earns 130k — 310k over two years; if she sells 1.18M in year one (118k + 50k), her year-two quota is 1.298M, she sells 1.3M and hits it (130k + 50k) — 348k. **Sandbagging beats sprinting by 38k.** Set quotas from territory potential, not personal history. A SPIFF (a temporary bonus on one product) is a multitask trap: a strong incentive on “sell X” while “does the customer need X” goes unmeasured.

**Engineering incentives: why individual output bonuses almost always fail.** A (volume shipped) is measurable, B (maintainability, helping colleagues, architectural judgment) is not, and s is very high, so section ③ says the optimal bonus on A is near zero. Hence nearly every technology company pays engineers **a fixed salary plus company- or team-level equity** — linear, spanning all tasks, robust over time (Carroll). The cost is the 1/n problem: in a thousand-person firm each person moves the stock price by a thousandth, so large companies use equity for retention and put the real incentive into promotion — the tournaments of Stage 10.2.

**OKRs are a multitask contract.** A few objectives per quarter, each with measurable key results — an attempt to convert B into A. It works only under the rule Google keeps and most copies drop: **OKR attainment is not tied to pay.** Tie it, and everything outside the OKRs is dropped and every metric inside is gamed (the Goodhart's law of Stage 19.2). OKRs are for coordination and information, not incentive.

**Customer support: handle time versus resolution.** A = speed (measurable to the second), B = actually solving the problem (measurable only indirectly, via follow-ups and repeat contacts). Put money into the section ③ model: each unit of “speed” is worth 100k per quarter, each unit of “resolution” 150k, s ≈ 0.5 (in one call, faster means asking fewer questions). The optimal bonus is **5k per unit of speed**, whereas “pay for what you can measure” would set it near 50k (the s = 0 optimum) — **ten times too high**, driving resolution to zero and profit from 119k to 80k. The right move: make B measurable enough to reward (post-contact satisfaction, seven-day repeat-contact rate) and reward both at **equal strength** — or keep both weak and rely on quality audits.

**Executive pay.** Purging luck in practice means **relative total shareholder return** — stock awards that vest against a peer index, RPE by another name; **clawbacks** answer section ④'s time manipulation: a bonus paid on financials later restated can be recovered.

**The AI era: reward hacking is a multitask problem.** Training a reinforcement-learning system, you give it a measurable reward A (tests passed, thumbs up) while what you want is the unmeasurable B (code that is truly correct, behavior that is truly safe). The stronger the drive on A, the more reliably the system finds paths where A is high and B is low — the nail factory's equation, except the agent is an optimizer and far better than a human at finding corners; Stage 19.2 puts RLHF and alignment in the principal–agent frame. The other side is good news: AI is **widening what can be measured** — the quality of a support conversation or the depth of a code review can now be scored at scale, bringing incentives back to “weak-incentive” jobs; the gig platforms of Stage 17.4 already do this, and the costs (the scores get gamed) are visible too.

### ⑥ Honest limits: why real contracts are simpler than theory

**The “too simple” puzzle.** Prendergast's 1999 survey put it plainly: theory predicts fine-grained contracts; real contracts are coarse — most employees earn a fixed salary, incentives come from promotion and dismissal, and explicit performance pay appears mainly in sales, piece work and executive suites, where output is easy to measure. That is consistent with multitasking, linear robustness and career concerns, but it is also a caution: **the theory explains why contracts are simple; it has not yet predicted a real contract from scratch.** Theory says β falls with noise, yet venture investing and R&D leadership — among the noisiest jobs — carry the strongest equity incentives; the standard explanation is **sorting** (people who accept high-risk contracts are the type you wanted — the screening logic of Stage 4.3) and **limited liability**.

**Intrinsic motivation and crowding-out.** Section ③ assumed the professional pride m does not depend on b. Bénabou and Tirole 2003 argued it may: **an explicit bonus conveys information** — “the boss is paying extra, so the task must be unpleasant, or the boss doesn't trust me” — and can crowd out intrinsic motivation (the fairness concerns of Stage 9.1 operate here too). If m falls as b rises, the optimal b is lower still. Crowding-out shows up mostly in tasks people were already motivated to do (volunteering, creative work), hardly at all in tasks nobody wanted.

**Identifying incentive effects.** “We added an incentive and output rose” is almost never clean evidence, because **who stays and who leaves** changes too. The cleanest case is Lazear's 2000 study of Safelite, the American auto-glass installer that switched from hourly pay to piece rates: output per worker rose roughly 44%, about half from the same workers working harder and half from **sorting** — low-output workers left, high-output workers were drawn in. For founders: your incentive plan changes who joins and who quits first, and that often matters more than the effort of the people you already have — the signaling and screening of Stage 4.2 and Stage 4.3 echoing inside contract design.

**Fairness and relative comparison.** RPE manufactures exactly the comparison the Fehr–Schmidt model of Stage 9.1 says people hate — earning less than peers — and so carries costs the section ③ model ignores: sabotage, refusal to help, collusion to hold output down (Lazear 1989). That is why many firms use RPE but do not publish rankings.

One closing sentence: **the three theorems — likelihood ratio, informativeness, multitask — give you three questions for any incentive plan: does it reward evidence of effort or luck? Does it use all the information it should and none it shouldn't? Will the half it measures devour the half it can't?**
`,

  demo: "contract-optimizer",

  analogy: `
Imagine you hire a math tutor for your child and all you see is the monthly test score. How should you pay?

**Layer one (the likelihood ratio):** not “higher score, more pay,” but “more pay for scores only a tutor who really taught could produce.” If your child routinely scores 90, another 90 proves nothing (ratio near 1); if a child who never passed comes home with a 75, that is almost surely the tutor's doing (ratio far below 1) and deserves a real reward.

**Layer two (informativeness):** if the whole class scored well — the test was easy — your child's high score is worth less. Use “score minus class average” and you have filtered out the common shock, buying the same effort for less money. Adjust pay for today's weather, and you have merely added meaningless volatility to the tutor's income, for which the tutor will charge more.

**Layer three (multitasking):** what you actually want is also the child's interest in mathematics — which you cannot measure. Pay only for scores and the tutor's rational strategy is relentless drilling and no explanation of why things work. The score rises, the interest dies, and the interest was what would have determined the grades three years from now. The right move: a decent flat fee, an occasional sit-in on a lesson (monitoring), and no score-based top-up — **weak incentives, not because you can't design strong ones, but because you did the math.**
`,

  misconceptions: [
    "**“The optimal contract pays more for more output.”** — Holmström's formula ties pay to the **likelihood ratio**, not to output: an outcome earns more when it is more probable under effort than under shirking. Usually the two agree, but if shirkers often get lucky, a middling outcome can be stronger evidence of effort than a great one, and the literal optimum is non-monotone. Monotone pay needs the monotone likelihood ratio property (MLRP).",
    "**“More metrics can't hurt — just look at everything.”** — The informativeness principle cuts both ways: a signal belongs in the contract only if it carries information about effort **given the metrics you already use**; one that doesn't merely adds noise to pay and raises the risk premium. A supervisor's coin-flip rating, the weather, the stock index — none belong, unless they filter out a common shock.",
    "**“We can't measure B, so at least reward A properly.”** — Holmström–Milgrom 1991 says the reverse: when A and B compete for the same attention, a strong incentive on A pays the employee to abandon B. The higher the substitutability and the more valuable B, the weaker the optimal incentive on A — possibly zero. The real choices are “measure both and reward both,” “keep both weak and monitor,” or split B off to another person.",
    "**“Linear commissions are lazy design; theory must have a better curve.”** — In the static model linear is indeed not optimal; but Holmström–Milgrom 1987 showed that when the agent can adjust effort over time, any nonlinear contract is defeated by sprinting and sandbagging and only linear contracts are robust; Carroll 2015 showed that when you don't know what the agent can do, linear contracts are max–min optimal. Simple is not lazy; simple is robust.",
    "**“Safelite output rose 44% after piece rates, so incentives made workers 44% harder-working.”** — Lazear 2000 estimated that roughly half came from the same workers working harder and the other half from **sorting**: low-output workers left and high-output workers were drawn in. An incentive plan changes who joins and who quits first, and that often matters more than the effort of the people you already have.",
  ],

  quiz: [
    {
      q: "Output is low, medium or high. Under low effort the probabilities are (0.5, 0.3, 0.2); under high effort (0.2, 0.3, 0.5). By Holmström's formula, the wage for medium output should be:",
      options: [
        "Between the low- and high-output wages, and exactly equal to the first-best flat wage",
        "Equal to the high-output wage, since together they are most likely under high effort",
        "Below the low-output wage, since medium output cannot prove effort",
        "Indeterminate without knowing the principal's risk attitude",
      ],
      answer: 0,
      explain: "Medium output has likelihood ratio 0.3/0.3 = 1, so 1 − ratio = 0: it carries no information about effort, and the formula gives 1/u'(w) = λ, the first-best (full-insurance) wage level — 16 in the example. Low output (ratio 2.5) earns less (2.6); high output (ratio 0.4) earns more (24.5).",
    },
    {
      q: "Two sales managers face the same industry shock. When is paying on relative performance cheaper than paying on absolute performance?",
      options: [
        "Always, because it filters out the common shock",
        "When the variance of the common shock exceeds the variance of a colleague's idiosyncratic noise",
        "When the two managers have identical effort costs",
        "Never, because relative pay invites sabotage",
      ],
      answer: 1,
      explain: "Relative pay y_i − y_j removes the common shock η but imports the colleague's noise ε_j (variance 2σ_ε²). It lowers noise, and hence the required bonus, only when σ_η² > σ_ε². With no common shock, relative pay is more expensive (36 versus 26 in the example). Sabotage is a real side effect, but that is a separate argument, made in Stage 10.2.",
    },
    {
      q: "Support agents must be fast (precisely measurable) and must actually resolve problems (hard to measure), and the two compete for time within one call. By Holmström–Milgrom 1991, the right design is:",
      options: [
        "A strong incentive on speed, because it is measured accurately",
        "A strong incentive on speed plus verbal emphasis on resolution",
        "Either make resolution measurable enough to reward and give both tasks equal-strength incentives, or keep both weak and rely on quality audits",
        "A negative incentive on speed, to protect resolution",
      ],
      answer: 2,
      explain: "With high substitutability, a strong incentive on the measurable task pulls effort off the unmeasurable one — in the example the optimal bonus is a tenth of the intuitive one. Two exits: quantify B and balance incentives, or keep both weak and substitute monitoring. Verbal emphasis does not change the agent's first-order condition; a negative incentive makes him abandon A.",
    },
    {
      q: "A rep can sell 1.3M; quota is 1M; hitting quota pays a 50k bonus; commission is 10%; next year's quota is this year's actual × 110%. Her best strategy is:",
      options: [
        "Sell the full 1.3M in year one — it maximizes two-year earnings",
        "Sell only about 1.18M in year one so year two's quota stays within 1.3M — earning about 38k more over two years than sprinting",
        "Sell exactly 1M in year one to just hit quota, then sprint",
        "Sell 1.3M both years; the quota doesn't affect earnings",
      ],
      answer: 1,
      explain: "This is the ratchet effect (Weitzman 1980). Sprint: year one 130k + 50k = 180k; year two the 1.43M quota is out of reach, so only 130k; total 310k. Sandbag at 1.18M: year one 118k + 50k = 168k; year two quota 1.298M, sell 1.3M, earn 130k + 50k = 180k; total 348k. Because the principal cannot commit not to use this year's information to set next year's target, the agent hides capacity.",
    },
    {
      q: "What is the core of Carroll's 2015 robustness argument for linear contracts?",
      options: [
        "Linear contracts are easy to compute, so employees understand them",
        "When the principal does not know everything the agent can do, a linear contract ties both parties' interests in a fixed proportion, while any nonlinear contract leaves a corner where the agent gains and the principal loses — so linear is max–min optimal",
        "Linear contracts are also optimal in the static model",
        "Linear contracts eliminate the risk premium",
      ],
      answer: 1,
      explain: "Carroll's principal knows only part of the agent's action set and maximizes worst-case profit. A linear contract shares any new discovery by the agent in proportion β, with no blind spots; a nonlinear one always has some unknown action that makes the worst case worse. It is the same philosophy as the Wilson doctrine of Stage 13.2: the less you know about the details, the simpler the rule should be.",
    },
  ],

  further: [
    { label: "Holmström (1979), “Moral Hazard and Observability”, Bell Journal of Economics — the original likelihood-ratio formula and informativeness principle", url: "https://www.jstor.org/stable/3003320" },
    { label: "Holmström & Milgrom (1991), “Multitask Principal–Agent Analyses”, Journal of Law, Economics, & Organization — the multitask problem and job design", url: "https://doi.org/10.1093/jleo/7.special_issue.24" },
    { label: "Bengt Holmström's Nobel lecture (2016), “Pay for Performance and Beyond” — the author's own retrospective of the whole line of thought", url: "https://www.nobelprize.org/prizes/economic-sciences/2016/holmstrom/lecture/" },
    { label: "Carroll (2015), “Robustness and Linear Contracts”, American Economic Review — max–min optimality of linear contracts", url: "https://www.aeaweb.org/articles?id=10.1257/aer.20131159" },
    { label: "Prendergast (1999), “The Provision of Incentives in Firms”, Journal of Economic Literature — the classic survey of the gap between theory and practice", url: "https://www.aeaweb.org/articles?id=10.1257/jel.37.1.7" },
  ],
};
