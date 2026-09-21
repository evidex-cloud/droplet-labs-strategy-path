export default {
  id: "experiments-ab",
  stage: 16,
  order: 4,
  title: "Experiments & A/B Tests: Validate like a Behavioral Economist",
  difficulty: "mastery",
  prereqs: ["replication-limits", "mechanism-checklist", "nudges"],

  oneLiner:
    "Stage 16.1 taught you to write a situation as a model and Stage 16.3 to build a mechanism from a checklist — but a model's predictions are **conditional**, behavioral effects are **context-dependent**, and published effects are usually bigger than real ones. The only way to learn what *your* users do is to **randomize and count**. This is a methods lesson for founders who will run their own tests: from Fisher's randomization to Kohavi's trustworthy online experiments; how to compute a sample size (baseline 5%, detect 0.5 points, roughly 30,000 per arm — which is why your 800-user test told you nothing); why peeking at results pushes the false-positive rate toward one in three; why user-level randomization lies in a two-sided market; how to test prices, auction rules and incentive schemes; and a checklist for reading other people's experiments. **The rules exist because these mistakes are invisible.**",

  intuition: `
In February 2000 Google ran its first A/B test — whether the results page should show 10, 20 or 30 results. By the late 2010s, according to Kohavi, Tang and Xu's 2020 account, Google, Microsoft and LinkedIn were each running **more than ten thousand** controlled experiments a year. This is not an engineering hobby. It rests on a fact verified again and again: **experts guessing which version is better do about as well as a coin flip.** Microsoft reported that of the ideas its teams were sure would work, only about a third significantly improved the metric they were built for.

By now you own three lenses, but every conclusion from every lens is **conditional**. Stage 13.1 showed that equilibrium predictions depend on what players know, believe and have experienced; Stage 9.5 showed that behavioral effects depend on context — the nudge that averages 8.7 percentage points in the academic literature averages 1.4 in the government trials of DellaVigna and Linos. Theory says “this pricing change should raise revenue 3%”; the literature says “a countdown timer should raise conversion.” *Should* — and then what? Your users are not the undergraduates in the paper, and your market is not the one in the model.

So the toolbox needs one last tool: **the experiment**. Its logic, written down by R. A. Fisher in 1935, is as simple as logic gets: split people at random into two groups, give one the new rule and the other the old one, and the **only systematic difference** between the groups is the rule itself. Any difference in outcomes can come only from the rule — or from luck, whose size can be computed.

Simple to state, treacherous to do. A founder runs a one-week test on 800 users: new version 6.2%, old 5.1%, “a 21% lift!” He does not know that at this sample size two *identical* versions produce gaps that large all the time; that if he checks the dashboard daily and stops the moment it is significant, he has roughly a one-in-three chance of “discovering” an effect **when there is none**; or that if his product is a two-sided marketplace, randomizing by user manufactures an effect out of nothing — the buyers who got the discount took sellers away from the control buyers, and the gap measures **theft**, not the rule.

These mistakes share one property: **they are invisible**. A bad model gives you an absurd prediction and you can see it is absurd. A bad experiment gives you a clean, significant, correctly-signed number, and you open the champagne. That is why this lesson is almost entirely discipline: inside an experiment, discipline is the only pair of eyes you have.

**In this lesson we break it into six pieces:**

- **① Why experiment: one line from Fisher and Smith to Kohavi**
- **② The design core: randomization unit, power and sample size — with the arithmetic**
- **③ The practitioner's error list: peeking, multiple comparisons, novelty and interference**
- **④ Experimenting on mechanisms and strategies: prices, auctions, incentives, nudges and equilibrium effects**
- **⑤ Reading other people's experiments: a checklist and the Bayesian habit**
- **⑥ The founder's experimentation program: OEC, pipeline, big swings and the AI era**
`,

  mechanics: `
### ① Why experiment: one line from Fisher and Smith to Kohavi

Each lens is conditional in its own way. **Equilibrium is a conditional prediction.** Stage 13.1 showed when real people play Nash — auctions, matching, the long run of repeated games — and when they don't — early beauty-contest rounds, the ultimatum game; the difference is feedback, experience and stakes. Theory tells you where a new rule moves the equilibrium, not how long your users take to *learn* it. **Behavioral effects are context-dependent.** Stage 9.5 reported DellaVigna and Linos (2022): nudges in academic journals average about 8.7 percentage points; the 126 randomized trials run by two government nudge units on roughly 23 million people average about 1.4. **And published numbers are systematically inflated** — the “publish if p < .05” filter lets through effect estimates that average about twice the truth.

So there is one conclusion: **theory and the literature give you a prior; your data give you the posterior**, and the only clean way to get your own data is to randomize.

The history in one paragraph. **Fisher (1935)**, *The Design of Experiments*, established the logic: random assignment makes the two groups equal in expectation on *every* unobserved dimension, so any difference is attributable only to treatment or chance — and the distribution of chance can be derived from the randomization itself. **Vernon Smith (1962)** brought experiments into economics: students trading real money in a double auction converged to the competitive equilibrium almost every time — the first affirmative evidence in Stage 13.1, and the work that earned Smith a share of the 2002 Nobel with Kahneman. **Kagel and Roth (1995)**, the *Handbook of Experimental Economics*, systematized the lab tradition — the winner's curse (Stage 6.2), free-riding (Stage 12.1), the ultimatum game (Stage 9.1) all came out of it. **John List** randomized inside real markets; **Banerjee, Duflo and Kremer** made randomized controlled trials the main tool of development economics (Nobel 2019). Finally, **the industrial turn**: Kohavi, Tang and Xu (2020), *Trustworthy Online Controlled Experiments*, whose most valuable part is not the methods but the **list of errors**.

One lesson recurs: **as experiments get bigger, effects get smaller** — lab to field (Levitt and List 2007), small samples to government scale (DellaVigna and Linos 2022), pilot to rollout (List 2022, *The Voltage Effect*). Part ④ explains why.

### ② The design core: randomization unit, power and sample size — with the arithmetic

An experiment is four decisions: **what to randomize, what to measure, how many people, and when to stop.**

**The randomization unit.** Fisher's logic carries a hidden premise, SUTVA: **which group one person lands in does not affect another person's outcome.** In a web test of independent users it holds; in a market it almost never does. Give treatment buyers a coupon and their purchases rise — partly a true effect, partly **taking the inventory or drivers that control buyers would otherwise have gotten** (interference). Blake and Coey (2014) quantified this at eBay: many auctions won by treated bidders were taken from control bidders, and user-level randomization overstated the effect **several-fold**. The fix is to **change the unit**: randomize whole markets so the arms share no sellers, or randomize over time with a **switchback** — the same city runs the new rule today and the old rule tomorrow, a design Uber and DoorDash reportedly use for pricing and dispatch (Bojinov, Simchi-Levi and Zhao 2023 supply the theory). The price is a **collapse in effective sample size**: you are randomizing 40 cities, not 400,000 users.

**Power and sample size — the most important arithmetic in this lesson.** You compare conversion rates between two arms; the baseline is p₀ and the minimum detectable effect (MDE) is an absolute difference δ. To detect it at significance α with power 1 − β, each arm needs roughly:

$$ n ≈ 2 (z_{α/2} + z_β)² σ² / δ²
$$ where σ² ≈ p₀(1 − p₀); for two-sided α = 0.05, z_{α/2} = 1.96; for 80% power, z_β = 0.84

Plug in: (1.96 + 0.84)² = 7.84, times 2 is **15.68** — memorize that constant. Take a 5% baseline and try to detect 0.5 percentage points (a 10% relative lift): σ² = 0.05 × 0.95 = 0.0475, δ² = 0.005² = 0.000025, so n ≈ 15.68 × 0.0475 / 0.000025 ≈ **29,800 per arm**, about 60,000 in total. At 2,000 new users a day, that is a **30-day** test.

The inverse is even more instructive. That 800-user test (400 per arm): **how big an effect could it have seen?** δ = √(15.68 × 0.0475 / 400) ≈ **0.043**, i.e. 4.3 percentage points. It could reliably detect only “5% becomes 9.3%,” a **relative lift of 86%**, which essentially does not exist in product optimization. The 800-user test is not weak evidence; it is **blind to any effect of realistic size**, and its 6.2% versus 5.1% is simply the shape of noise.

Now line this up against Stage 9.5. A real-world nudge is worth about 1.4 points. At a 30% baseline, σ² = 0.21 and n ≈ 15.68 × 0.21 / 0.0196 ≈ **16,800 per arm**. If you believe the literature's 8.7 points, you need only 15.68 × 0.21 / 0.0076 ≈ **435 per arm**. That is why an academic study can “find” a nudge with a few hundred subjects and you, copying it, find nothing: **you sized the sample for an inflated prior.** Halve the literature's effect first, then compute n.

Two footnotes. **One-sided or two-sided:** if you only care whether the new version is *better*, a one-sided test with z_α = 1.645 turns the constant into 2 × (1.645 + 0.84)² ≈ 12.35, saving about 21% — but decide **in advance**; switching afterwards is cheating. **80% power** means that even if the true effect equals the MDE you miss it one time in five; for 90%, z_β = 1.28 and the constant is 21.0.

**When to stop — the peeking problem.** The classical test assumes you look **once, at the pre-specified n**. In reality you look every day and declare victory the moment p < .05. Do that with two **identical** versions, checking daily for 30 days, and the cumulative false-positive rate is not 5% but **roughly 25%–35%** (Armitage, McPherson and Rowe computed the curve in 1969; Johari and colleagues rediscovered it in Optimizely's data in 2017). The p-value is a random walk; the more you look, the more chances it has to dip below .05 by accident, and you stop only when it does — the demo's second tab lets you watch. Two remedies: a **fixed horizon** — compute n in advance, look only then, and treat everything before as a weather forecast — or **sequential methods**: the alpha-spending boundaries of Pocock (1977) and O'Brien and Fleming (1979), or the mSPRT “always-valid p-values” of Johari, Koning, Pekelis and Walsh (2022), which let you look and stop whenever you like at the cost of a higher bar at each look and a larger total sample.

Write the four decisions down and you have **pre-registration**: hypothesis, metric, MDE, sample size, stopping rule, **before launch**. Nobody forces a company to do it, but Stage 9.5's file drawer is just as real inside one: nine non-significant tests are forgotten and the significant one goes into the quarterly review. **Pre-registration is a commitment device against your future self** (Stage 2.3).

### ③ The practitioner's error list: peeking, multiple comparisons, novelty and interference

Kohavi keeps returning to **Twyman's law**: “Any figure that looks interesting or different is usually wrong.” Before you believe a +20%, run it through this list.

**Sample ratio mismatch (SRM).** You planned 50/50; you observe 502,000 in treatment and 498,000 in control. Normal? χ² = 2 × 2,000² / 500,000 = 16, p ≈ 6 × 10⁻⁵ — **not normal**. At that size a 0.4% imbalance is almost certainly a **bug in assignment**, and then **the result is void**, however significant, because the arms are no longer random. Kohavi reports about 6% of Microsoft's experiments showed an SRM. One line of code, every time.

**Novelty and primacy effects.** In week one, existing users click the new thing because it is new (novelty) or use it less because a habit was broken (primacy). Both decay. Diagnosis: **stratify by enrollment date** — do day-one users still show the effect on day ten? If the effect shrinks monotonically, you measured curiosity. Run at least two full weekly cycles and treat “existing users in week two” as the primary read.

**Multiple comparisons.** Twenty metrics on the dashboard and no true effect anywhere: the chance that at least one is “significant” is 1 − 0.95²⁰ ≈ **64%**. You will discover something and invent a story for it. **Bonferroni** lowers each threshold to α/20 = 0.0025; **Benjamini and Hochberg (1995)** control the false discovery rate — sort the p-values, give the k-th a threshold of k × 0.05/20 — bounding the *share* of discoveries that are false. The more important remedy is not statistical: **pre-specify one primary metric** (part ⑥'s OEC).

**Post-hoc subgroup mining.** The overall result is flat, so you slice: “significant among Android users!” Every slice is another comparison, and **you chose the slices** — corporate p-hacking. Subtler is **Simpson's paradox**: the new version wins in every subgroup and loses overall because the arms have different compositions, usually the residue of an SRM. Rule: subgroups **generate** hypotheses; they do not **test** them.

**Metric choice.** A short-run proxy and long-run value can point in opposite directions. Stage 15.4 told Google's story: raising ad density lifts revenue now, but long-run experiments reportedly showed users' willingness to click ads declining — the short-run number was **stealing from the future**. A harder-to-cancel subscription (Stage 17.5) wins the A/B test and loses the customer. Kohavi's remedy is a **long-term holdback**: 1%–5% of users kept on the old experience for months.

**Interference.** Beyond marketplaces: **network effects** (a social feature leaks through friendships into control; estimate **biased toward zero**) and **budget-constrained ad auctions** (treated advertisers win slots out of control's hands; estimate **biased upward**). The one diagnostic: **draw your market graph** (Stage 16.1's first step). Every edge from a treated node to a control node is a channel for interference.

<figure><svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif" font-size="10.5"><defs><marker id="arEXabEn" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--red)"/></marker></defs><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">One two-sided market, two randomization units: where interference leaks in</text><text x="160" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--red)">A. Randomize by user (shared seller pool)</text><rect x="30" y="56" width="110" height="50" rx="8" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="85" y="77" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Treated buyers</text><text x="85" y="94" text-anchor="middle" fill="var(--muted)">measured +18%</text><rect x="180" y="56" width="110" height="50" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="235" y="77" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Control buyers</text><text x="235" y="94" text-anchor="middle" fill="var(--muted)">measured −12%</text><path d="M175 81 L145 81" stroke="var(--red)" stroke-width="2" marker-end="url(#arEXabEn)"/><line x1="60" y1="106" x2="125" y2="150" stroke="var(--muted)" stroke-width="1.5"/><line x1="260" y1="106" x2="195" y2="150" stroke="var(--muted)" stroke-width="1.5"/><text x="160" y="125" text-anchor="middle" font-size="10" fill="var(--red)">sellers taken from control</text><text x="160" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Same sellers, fixed supply</text><rect x="30" y="178" width="260" height="44" rx="8" fill="var(--red-soft)" stroke="var(--red)"/><text x="160" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Estimate = 18% − (−12%) = +30%</text><text x="160" y="212" text-anchor="middle" fill="var(--red)">True effect (everyone treated) ≈ 0%: bias = theft</text><line x1="320" y1="36" x2="320" y2="224" stroke="var(--line)" stroke-dasharray="4 4"/><text x="480" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--green)">B. Randomize by market (cluster / switchback)</text><rect x="350" y="56" width="110" height="50" rx="8" fill="var(--orange-soft)" stroke="var(--orange-line)"/><text x="405" y="77" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Cities 1–20</text><text x="405" y="94" text-anchor="middle" fill="var(--muted)">both sides, new rule</text><rect x="500" y="56" width="110" height="50" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="555" y="77" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Cities 21–40</text><text x="555" y="94" text-anchor="middle" fill="var(--muted)">both sides, old rule</text><line x1="405" y1="106" x2="405" y2="150" stroke="var(--muted)" stroke-width="1.5"/><line x1="555" y1="106" x2="555" y2="150" stroke="var(--muted)" stroke-width="1.5"/><text x="405" y="164" text-anchor="middle" fill="var(--muted)">own seller pool</text><text x="555" y="164" text-anchor="middle" fill="var(--muted)">own seller pool</text><text x="480" y="125" text-anchor="middle" fill="var(--green)">no shared edge</text><rect x="350" y="178" width="260" height="44" rx="8" fill="var(--green-soft)" stroke="var(--green)"/><text x="480" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Estimate ≈ true effect (unbiased)</text><text x="480" y="212" text-anchor="middle" fill="var(--muted)">cost: n = 40 markets — test big swings only</text></svg><figcaption>Left: with user-level randomization both groups of buyers share the same sellers; part of the treated group's “lift” is taken from the control group, and the difference between arms inflates the true effect or invents one. Right: randomizing whole markets (or switching over time) cuts every edge between the arms, so the estimate is unbiased — but the effective sample falls from the number of users to the number of markets.</figcaption></figure>

### ④ Experimenting on mechanisms and strategies: prices, auctions, incentives, nudges and equilibrium effects

**Pricing (Stage 11.3).** The iron rule: **never randomize prices by user.** In 2000 Amazon customers discovered the same DVD showing different prices to different people — reportedly a randomized price test — and after the outcry the company apologized and refunded the difference. The reason is Stage 9.1's fairness constraint: people accept “prices rose because costs rose” and reject “your price is higher because you want it more.” **Being caught experimenting is itself the harm**. Randomize **by market, by time, or by SKU** (one price for everyone on a given product) — cluster designs, so only large price moves are testable. And a pricing experiment measures demand elasticity; the competitor's reaction (Stage 11.1) is not in the difference between arms.

**Auction rules (Stage 6.3).** The cleanest success story in mechanism experimentation. Ostrovsky and Schwarz ran a field experiment at Yahoo in 2008 (published in the *Journal of Political Economy* in 2023): they computed the Myerson-optimal reserve for each keyword, then randomized across roughly 440,000 keywords. Revenue rose significantly, most of all on thinly-contested keywords. It was clean because **the unit was the keyword**, and advertisers substitute weakly across keywords; randomizing by advertiser would have put treated and control bidders in the same auction. **The principle: cut along the weakest edge of interaction.**

**Employee incentives (Stage 10.2).** Lazear's 2000 Safelite study (piece rates, output up about 44%) was a staged rollout, not an experiment, and about half the effect was **selection**. The clean evidence is Bandiera, Barankay and Rasul (2005) on an English fruit farm: the *same* pickers were paid first by **relative performance** (wage depending on how much faster you were than the others), then by **absolute piece rate**, and output rose roughly 50%. Why was relative pay so bad? Under it, one extra tray you pick **lowers everyone else's wage** — and pickers who knew each other and met daily learned, in the repeated game, to **collude on going slow** (Stage 3.1), but only where they could monitor each other. The lesson is not “piece rates are good”; it is that **the effect of an incentive depends on the game the participants are playing with each other** — the same scheme in an anonymous corporation and a 20-person team can produce opposite results.

**Nudges (Stage 9.4).** The most A/B-friendly object there is — the unit is the user and interference is small. Just apply Stage 9.5's discount: size for 1.4 points, not 8.7, or you will conclude “nudges don't work” when in fact **your experiment could not see them**.

**Equilibrium effects — the layer A/B tests cannot see.** An A/B test estimates the effect of treating a *small fraction*; what you want is the effect of treating **everyone**, and in a game the two can differ completely. Raise fares 10% for 5% of drivers and they accept more rides. Raise fares for all drivers and riders fall away, wait times change: **the equilibrium of the whole game has moved**, and the first number barely predicts the second. This is the general-equilibrium critique. Muralidharan and Niehaus (2017), “Experimentation at Scale,” is the reference: an Indian employment program worked in pilots, and at state-wide rollout the **wage level itself rose**, a channel no pilot could measure. List (2022), *The Voltage Effect*, gives five reasons effects shrink at scale: false positives, unrepresentative samples, spillovers, rising costs, implementation drift. **A/B tests are good at “local deviation” questions and bad at “equilibrium shift” questions.** For the second, use a cluster design or push the local effect through the Stage 16.1 model to equilibrium — more expensive, but honest.

Finally, **lab versus field**. Levitt and List (2007) catalogued the lab's systematic biases — subjects know they are watched, stakes are small, participants are self-selected students — and concluded: **lab results are hypotheses, field results are evidence, and your own field is the only one that counts.**

### ⑤ Reading other people's experiments: a checklist and the Bayesian habit

You will *read* experiments far more often than you run them — a vendor's case study, a growth blog, an investor forwarding “research shows.” The questions:

- **Was it randomized?** Or is it “users who adopted versus those who didn't” — self-selection; adopters were different to begin with.
- **What was the unit?** A marketplace product randomized by user: discount by half.
- **What are n and power?** Invert the formula; if the MDE exceeds the reported effect, that effect is a survivor of the winner's curse (Stage 6.2).
- **Was it pre-registered?** Was the primary metric chosen in advance or picked from twenty?
- **Effect size with a confidence interval**, not just p? “+20% (CI 2%–38%)” and “+20% (CI 17%–23%)” are two different kinds of knowledge.
- **Who paid?** A countdown-timer vendor's countdown-timer experiment gets a discounted prior.
- **Replicated? Survived scale-up?** An effect on 5% of traffic — does it reappear at 100%?
- **Does the mechanism make sense?** Whose payoffs, whose information, whose reference point did it change? No plausible mechanism, probably noise.

Try it on two claims founders hear constantly. **“Urgency banners (‘only 3 left’) raise conversion 20%.”** Stage 8.2's loss aversion supplies a mechanism, so the prior is not zero. But what baseline? At 3%, +20% relative is 0.6 points, which needs roughly 15.68 × 0.0291 / 0.000036 ≈ 12,700 per arm — was the case study anywhere near that? Is the banner true or fake? A fake one is eventually exposed by Stage 17.1's reputation systems. The evidence that would justify belief: **pre-registered, n ≥ 10,000 per arm, a confidence interval, and a three-month holdback read.** **“Social proof (‘10,000 people have signed up’) lifts sign-ups.”** The mechanism is Stage 2.2's coordination plus Stage 9.2's conformity; the classic source is Goldstein, Cialdini and Griskevicius's 2008 hotel-towel experiment, a few percentage points that replicate in direction while shrinking in size. The reasonable prior is **positive, small, context-dependent**: test it, sized for 1–2 points.

Which brings us to the **Bayesian habit**. Your real question is not “how surprising is this data if there is no effect?” but “**given the literature and my data, how big is the effect and what should I do?**” Take a discounted prior, update with your data, and **act on expected value**, not on p. Concretely: prior +1% (standard deviation 2%); data +3% (standard error 2.5%). Precision-weighting gives a posterior mean of (1/4 × 1 + 1/6.25 × 3)/(1/4 + 1/6.25) ≈ +1.8% with posterior standard deviation about 1.6%. The p-value says “not significant” (3/2.5 = 1.2 < 1.96); Bayes says “very probably positive — if switching is cheap, ship it.” **Significance is a threshold for publication, not for decisions.** The decision threshold is expected value minus switching cost — Stage 16.3's spirit: objective first, then rule.

### ⑥ The founder's experimentation program: OEC, pipeline, big swings and the AI era

Compress everything into a runnable program (**not investment or legal advice**).

**Step one: one OEC.** Kohavi's Overall Evaluation Criterion: **one** metric that is the best short-run proxy for long-run value — not “clicks” but “paying users retained at 30 days” — flanked by a few **guardrails** (latency, complaints, cancellations) that veto a launch if they deteriorate. Choosing the OEC is itself mechanism design: you are designing incentives for your own team, complete with Stage 10.1's multitask problem. Review it quarterly; let the long-term holdback audit it.

**Step two: the pipeline.** Randomization (hash the user ID), logging, **automatic SRM checks**, power calculations, and results that unlock only at the pre-specified n. The tool is not the point; the **“look only when you get there” default** is.

**Step three: big swings first.** List's advice is to “search the space”: before tuning buttons, test what could change the business model — pricing structure, the free-tier boundary, matching rules. The reason is power: large effects are visible in small samples, and early on small samples are all you have. **The Stage 16.1 model tells you which variables have the longest lever.**

**Step four: an experiment registry.** One record per experiment: hypothesis, OEC, MDE, n, stopping rule, result (including non-significant ones), decision. A year later you will see your own file drawer.

**Step five: partner with theory.** The model tells you **what to test** and **where interference hides**; the experiment tells you which assumption was wrong; then fix the model. Ostrovsky and Schwarz are the template: theory says what to test, randomization verifies.

**Four new things in the AI era.** First, **AI-generated variants multiply tests**: an LLM writes 50 landing pages in an hour, and testing all 50 is 50 comparisons — 1 − 0.95⁵⁰ ≈ 92% probability that one is “significant” with no true effect. Correct (Bonferroni, FDR) or switch to a **multi-armed bandit**: Thompson sampling shifts traffic toward the winning arms, trading precise effect sizes for less wasted traffic. Rule of thumb: **A/B when you need to learn, bandit when you need to earn** — long-lived decisions (pricing structure) get an A/B test; short-lived, many-variant choices (copy) get a bandit. Second, **LLM-simulated users as pre-tests**: the model was trained on the same inflated literature and will **reproduce its false positives** (Stage 9.5) — screening, not evidence. Third, **AI agents as subjects** (Stage 19.1): their “behavior” depends on prompt and model version, so replicability is worse than with humans, but they are cheap enough to run ten thousand times. Fourth, Stage 19.5's dangerous cousin: **AI using experiments to optimize nudges on people** — every step of a hypernudge is an A/B test, and who sets the OEC decides whether it debiases or manipulates.

**Theory tells you what to ask, experiments tell you the answer, and discipline tells you whether the answer is real.** Without any one of the three, you are running on intuition with a dashboard attached.
`,

  demo: "experiment-designer",

  analogy: `
Imagine you farm and want to know whether a new fertilizer raises yield. The lazy design: new fertilizer on the east field, old on the west, compare in the autumn. But the east field is next to the river — are you comparing fertilizers or fields? Fisher's answer: cut the land into many small plots and **flip a coin** for each one. Wet and dry, sun and shade are scrambled evenly between the groups, so the autumn difference can come only from the fertilizer — or from the luck of the coin, which can be computed: the more plots, the smaller its share.

Now move every trap onto that farm. **Sample size**: you cut only 8 plots and the fertilizers differ by 10% — but natural variation between 8 plots is 15%, so you learned nothing; to see 10% you need 200 plots. **Peeking**: you weigh the unripe ears every week and declare victory the first week the new fertilizer is ahead — some week it will be, by chance. **Multiple comparisons**: yield, ear weight, stalk height, color, pest damage… out of 20 measures one will be “significant.” **Interference**: the new-fertilizer plots send roots into neighboring old-fertilizer plots and steal their water, so half the “gain” is taken from the control; the fix is bigger plots with buffer strips — randomizing by “market.” **Equilibrium effects**: the trial on 5% of the land works, but when the whole farm switches the water table changes and yield falls.

Every rule in this lesson is a fence on that farm. The fences do not get you the answer faster; they guarantee that the answer **is about the fertilizer** — not the river, the coin, or what you hoped to see. The product is the farm, the users are the plots, the rule is the fertilizer: theory tells you which fertilizer to try, the experiment tells you whether it works, and the fences make sure you did not fool yourself.
`,

  misconceptions: [
    "**“Our test had 800 users, 6.2% versus 5.1%, a 21% lift — ship it.”** — With 400 per arm and a 5% baseline, the smallest effect you can reliably detect is about 4.3 percentage points (an 86% relative lift). A 1.1-point gap is squarely inside the noise: two identical versions produce gaps that size routinely. This is not “weak evidence”; the test is blind to any effect of realistic size. Compute n from the formula first, then decide whether to test at all.",
    "**“Checking results every day is harmless — if it's significant early, stop early and save traffic.”** — That is the peeking problem. The p-value is a random walk; look daily and stop at the first p < .05 and the cumulative false-positive rate over 30 days is roughly 25%–35%, not 5%. You will declare victory in a third of your no-effect experiments. Either fix n in advance and look only then, or use sequential methods (alpha-spending boundaries, mSPRT always-valid p-values), which allow continuous monitoring at a higher bar.",
    "**“Significant means useful; not significant means useless.”** — Significance answers “how rare is this data if there is no effect,” not “how big is the effect and is it worth doing.” A change at p = 0.08 whose posterior is very probably positive and whose switching cost is near zero should ship on expected value; a change at p = 0.01 worth 0.1 points that requires re-architecting the product should not. Decisions run on expected value and confidence intervals; significance is a publication threshold, not a decision threshold.",
    "**“The effect the A/B test measured is the effect we'll get at full rollout.”** — Only without interference and without equilibrium effects. In a two-sided market randomized by user, treated buyers take sellers from control and the estimate is inflated (Blake and Coey 2014); a network feature leaks through friendships and the estimate shrinks; raising prices for 5% of people and for 100% are two different games, and the second moves the whole equilibrium (Muralidharan and Niehaus 2017; List 2022). Before scaling, use a cluster design or push the local effect through the model to equilibrium.",
    "**“Experiments are a product-team thing; they have nothing to do with game theory or mechanism design.”** — The opposite. How to choose the unit (cut along the weakest edge of interaction), where interference hides (who has an edge to whom), why an incentive experiment can flip sign (Bandiera et al. 2005: relative pay caused collusion to slow down), why prices cannot be randomized by user (Stage 9.1's fairness constraint) — every one of these is a question about the structure of the game. The model tells you what to test and where you will be fooled; the experiment tells you where the model was wrong.",
  ],

  quiz: [
    {
      q: "Baseline conversion is 5% and you want to detect an absolute lift of 0.5 percentage points at two-sided α = 0.05 with 80% power. Roughly how many users per arm?",
      options: [
        "About 3,000",
        "About 30,000",
        "About 300",
        "About 300,000",
      ],
      answer: 1,
      explain: "n ≈ 2(1.96 + 0.84)² × p₀(1 − p₀)/δ² = 15.68 × 0.0475 / 0.000025 ≈ **29,800** per arm, about 60,000 in total. A 10% relative lift sounds substantial, but on a 5% baseline it is a tiny absolute difference, and tiny differences need large samples.",
    },
    {
      q: "You check the p-value of an A/B test every day. On day 9 it reads 0.03, so you stop and declare a win. Which statement is most accurate?",
      options: [
        "The false-positive rate is still 5%, because each test is at 5%",
        "The false-positive rate is far above 5% (roughly 25%–35% with daily looks over 30 days) unless a sequential method was pre-specified",
        "Peeking is fine as long as the effect has the expected sign",
        "Stopping on day 9 is more reliable than day 30 because novelty effects haven't decayed yet",
      ],
      answer: 1,
      explain: "The p-value is a random walk; looking repeatedly and stopping at the first p < .05 inflates the cumulative false-positive rate dramatically — the **peeking problem** (Armitage et al. 1969; Johari et al. 2017). The sign does not rescue it: in A/A tests the sign is random. The remedies are a fixed horizon or sequential methods such as alpha spending or mSPRT.",
    },
    {
      q: "A food-delivery platform gives coupons to treatment users and nothing to control, randomized by user. Treatment orders rise 18%, control orders fall 12%, and the team reports a +30% effect. The most likely problem is:",
      options: [
        "Multiple comparisons: they looked at too many metrics",
        "Sample ratio mismatch: the arms have unequal sizes",
        "Interference: treated users took shared courier and restaurant capacity, control was harmed, and the estimate is inflated",
        "A novelty effect: users were curious about the coupons",
      ],
      answer: 2,
      explain: "A control group that *falls* 12% is the fingerprint of interference: both arms draw on the same supply, and part of treatment's gain is taken from control (Blake and Coey's 2014 finding on eBay). With fixed supply, the true effect of giving everyone coupons could be near zero. Randomize by city (cluster) or by time (switchback) instead.",
    },
    {
      q: "In Bandiera, Barankay and Rasul's 2005 fruit-farm experiment, output rose about 50% when pay switched from relative performance to absolute piece rates. What was the core mechanism?",
      options: [
        "Under relative pay, one worker's extra effort lowered everyone else's wage, and workers who knew each other colluded in the repeated game to slow down",
        "Piece rates simply paid more, so workers tried harder",
        "Workers did not understand the relative-pay rule",
        "The switch attracted more able workers (a selection effect)",
      ],
      answer: 0,
      explain: "Relative pay attaches a **negative externality** to each worker's effort (it lowers colleagues' wages), and pickers who knew each other and could monitor each other sustained a “go slow together” collusion in the repeated game. Piece rates removed the externality and output jumped. The design used the *same* workers, ruling out selection — and it shows that the effect of an incentive depends on the game participants play with each other.",
    },
    {
      q: "An LLM generates 50 landing-page variants in an hour and you A/B test each one against the current page at α = 0.05. If none is truly better, the probability that at least one comes up “significant” is about:",
      options: [
        "5%",
        "50%",
        "About 92%",
        "About 25%",
      ],
      answer: 2,
      explain: "1 − 0.95⁵⁰ ≈ **0.92**. AI-generated variants blow up the multiple-comparisons problem. Either correct (Bonferroni at 0.001, or Benjamini–Hochberg FDR control) or switch to a multi-armed bandit with Thompson sampling — “A/B when you need to learn, bandit when you need to earn.”",
    },
  ],

  further: [
    { label: "Kohavi, Tang & Xu (2020), Trustworthy Online Controlled Experiments — the industry bible: SRM, Twyman's law, the OEC", url: "https://www.cambridge.org/core/books/trustworthy-online-controlled-experiments/D97B26382EB0EB2DC2019A7A7B518F59" },
    { label: "Blake & Coey (2014), “Why Marketplace Experimentation Is Harder than It Seems”, ACM EC — test–control interference in eBay's ad experiments", url: "https://dl.acm.org/doi/10.1145/2600057.2602837" },
    { label: "Johari, Koning, Pekelis & Walsh (2022), “Always Valid Inference: Continuous Monitoring of A/B Tests”, Operations Research — peeking and mSPRT", url: "https://pubsonline.informs.org/doi/10.1287/opre.2021.2135" },
    { label: "Levitt & List (2007), “What Do Laboratory Experiments Measuring Social Preferences Reveal about the Real World?”, JEP — lab versus field", url: "https://www.aeaweb.org/articles?id=10.1257/jep.21.2.153" },
    { label: "Nobel Prize 2019 (Banerjee, Duflo, Kremer) — the rise of randomized controlled trials in development economics", url: "https://www.nobelprize.org/prizes/economic-sciences/2019/summary/" },
  ],
};
