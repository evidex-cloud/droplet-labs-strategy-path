---
id: nudges
prereqs: framing-mental-accounting, present-bias
demo: choice-architect
---

# Nudges & Choice Architecture: The Power of Defaults — and the Critics

## @hook
A company switches its retirement plan from “fill in a form to join” to “you're in unless you fill in a form to leave.” Nothing is banned, not a cent of incentive changes — and participation among new hires jumps from roughly 49% to roughly 86%. That is the core finding of Thaler and Sunstein's 2008 Nudge: **how a choice is presented is itself a force**, and there is no neutral presentation — the cafeteria has to put something first. This lesson explains why defaults are so strong (inertia, loss aversion, implied endorsement, hassle costs), lays out the critics' strongest case (manipulation, who decides what's “better,” shrinking effect sizes, harm to the tail, a cover for not fixing structure), and gives founders one test: **whose interests does your default serve?** That single question is all that separates a nudge from a dark pattern.

## @intuition
Imagine you run a company cafeteria. Your name is Carolyn. You have noticed that when fruit sits at the front of the line and cake at the back, people eat more fruit; swap them and cake sales climb. You banned nothing and raised no prices. You moved a tray. So: **how should you arrange it?** For employees' health? At random? In whatever order earns the biggest kickback from suppliers? In the order employees would pick if they were choosing carefully?

That is the story that opens Thaler and Sunstein's Nudge (2008), and it makes one point: **Carolyn has no “don't choose” option.** Something has to go first; whatever she does influences what people eat. Since influence is unavoidable, they argue, point it deliberately toward what is “better for them.” Hence the self-contradictory label **libertarian paternalism**: paternalist because you steer people toward what you think is good for them; libertarian because you take nothing away — the cake is still there.

A **nudge**, formally, is any aspect of choice architecture that changes behavior **predictably** while **forbidding no option and not significantly changing economic incentives**. Fruit first is a nudge; banning cake is not (an option is gone); a 2-dollar surcharge is not (incentives changed).

The most famous nudge is the **default**. [[present-bias|Stage 8.5]] showed you present bias — “I'll fill it in tomorrow” is always tomorrow. So “join by filling in a form” and “you're in unless you fill in a form” leave people the same freedom yet produce wildly different outcomes. Madrian and Shea (2001) studied a large US employer that switched to automatic enrolment: new-hire participation went from about 49% to about 86%. Johnson and Goldstein (2003), in Science, compared organ-donation consent across Europe: where you must register to donate, consent ran roughly 4% to 27%; where you must register not to donate, roughly 86% to 99%. Denmark and Austria are not 90 points apart in culture — only in which box on the form is blank.

Loss aversion ([[prospect-theory|Stage 8.2]]), framing ([[framing-mental-accounting|Stage 8.3]]) and present bias ([[present-bias|Stage 8.5]]) all describe how people deviate from the rational agent. Nudging was the first policy toolkit that systematically **used** those deviations — not correcting them, but riding them toward a better outcome. It swept the world in the 2010s: the UK founded its Behavioural Insights Team (“the nudge unit”) in 2010, others followed, and when Thaler won the Nobel in 2017, nudging was his most visible contribution.

This lesson is not an advertisement, though. The critics' questions bite. Is a pre-selected paid subscription, or a cancel button buried five menus deep, also a nudge? Why does Carolyn know better than employees what they should eat? Do those pretty effect sizes replicate? Is a 3% default a help or a harm to someone who would have chosen 8%? And the deepest: when the structural problem — wages too low to save from — is sitting right there, is a default a solution or a cover for people who don't want to fix the structure?

We will put those questions in the critics' strongest form, hear the reply, and end where founders live every day: every default in your product is an act of choice architecture. **Does it serve the user's interest or your next quarter?** That one question is the only line between a nudge and a dark pattern, and it is the starting point for behavioral pricing in [[behavioral-pricing|Stage 17.5]] and hypernudges in [[ai-debias-hypernudge|Stage 19.5]].

**In this lesson we break it into six pieces:**

- **① Carolyn's cafeteria: what a nudge is, and why there is no neutral design**
- **② Why defaults work: four mechanisms, the family tree of nudges, boosts and sludge**
- **③ The critics at full strength: manipulation, who decides, effect sizes, tail harm and the structural excuse**
- **④ The reply and the mature view: cheap, testable, transparent-and-still-effective — and “whose interests?”**
- **⑤ Founders and products: defaults, the legal line on dark patterns, A/B tests and hypernudges**
- **⑥ An honest summary: what is robust, what is shaky, and how to audit a nudge with this course's tools**

## @mechanics
### ① Carolyn's cafeteria: what a nudge is, and why there is no neutral design

Pin the definition down first. Thaler and Sunstein published “Libertarian Paternalism” in the American Economic Review in 2003 and expanded it into Nudge in 2008. A **nudge** must satisfy three conditions at once:

- **It changes behavior predictably** — grounded in the regularities of [[bounded-rationality|Stage 8]].
- **It forbids no option** — the cake stays.
- **It does not significantly change economic incentives** — a 20-dollar subsidy is a price; a 20-minute form is not “significant.”

So a three-way split: **mandates**, **incentives** (prices, fines, subsidies — mechanism design's home turf, [[what-is-mechanism-design|Stage 5.1]]) and **nudges** (presentation). The third road's political appeal is that it appears to take nothing away.

“**There is no neutral design**” is the pivot of the theory. Opponents say “don't steer — let people choose.” But a pension form either enrols you by default, leaves you out by default, or forces you to tick one box (**active choice**). None of the three is “no influence”: default-out is a default too. The architect never faces “whether to influence,” only “which way, and whether to admit it.”

Now the canonical numbers:

- **401(k) automatic enrolment** (Madrian & Shea 2001): new-hire participation roughly 49% → 86%. But the same paper found automatic enrolment **parked** people at the employer's defaults — 3% in a money-market fund — where many would have chosen more. Hold that “but” for ③.
- **Organ donation** (Johnson & Goldstein 2003): consent roughly 4–27% in opt-in countries, 86–99% in opt-out ones. **But** later evidence — Wales's switch to presumed consent in 2015, multi-country panels — shows that consent rising does not raise actual donations proportionally: donation is bottlenecked in hospital processes, family vetoes and coordination teams.
- **Save More Tomorrow** (Thaler & Benartzi 2004, [[present-bias|Stage 8.5]]): employees commit now to raise contributions automatically at future pay rises; participants' average rate rose from about 3.5% to about 13.6% over roughly 40 months. Three levers at once: present bias (decide today, pain later), loss aversion (take-home never falls) and inertia (the escalator runs by itself).
- **The fly in the urinal** (Schiphol): reportedly cut spillage by around 80% — thinly sourced; an illustration of salience, not a statistic.
- **UK tax letters** (Hallsworth, List, Metcalfe & Vlaev 2017): letters to late taxpayers adding “nine out of ten people in the UK pay their tax on time” raised payment rates by roughly 1.5 to 5 percentage points. One of the cleanest social-norm trials — and remember the size: a few points.

### ② Why defaults work: four mechanisms, the family tree of nudges, boosts and sludge

Why are defaults so strong? Four mechanisms stack, all familiar:

**Mechanism 1: inertia and present bias ([[present-bias|Stage 8.5]]).** The form costs today; the benefit arrives later. Someone with \(\beta = 0.7\) finds “tomorrow” cheaper every day, so the form never gets filled in.

**Mechanism 2: loss aversion and the endowment effect ([[prospect-theory|Stage 8.2]]).** Enrolled by default, leaving feels like losing savings; left out, joining feels like losing pay. Same 3%, different reference point, 2.25 times the sting.

**Mechanism 3: implied endorsement.** McKenzie, Liersch and Finkelstein (2006) showed that people read a default as the **designer's recommendation** — “the company enrolled me, so the experts must think it's right.” [[signaling-lemons|Stage 4.2]]'s signaling logic, with the architect as sender.

**Mechanism 4: hassle cost.** Twenty minutes, a link to find, a fund to pick. Every additional field loses another slice of people.

Together they give a **default model** good enough to compute with. Each person has an ideal contribution rate \(r^{*}\); the status quo is \(s\) (0 under opt-in, the default \(d\) under opt-out). A person acts only when the pain of being away from their ideal exceeds the hassle of moving:

$$
\begin{aligned}
&\text{act if and only if } |s - r^{*}| > c\\
&\text{otherwise stay at } s
\end{aligned}
$$

where \(c\) is the inertia threshold (hassle cost divided by how much each point matters). Run it on a company of 100 with \(c = 4\) and four groups: 20 people want 0% (paying down debt), 30 want 3%, 30 want 6%, 20 want 10%.

<table class="pm"><tr><th>Architecture</th><th>Participation</th><th>Average rate</th><th>Stuck below ideal</th><th>Stuck above ideal</th></tr><tr><th>Opt-in (s = 0)</th><td>50%</td><td>3.8%</td><td>30 (the 3% people)</td><td>0</td></tr><tr><th>Opt-out, d = 3%</th><td>80%</td><td>4.4%</td><td>30 (the 6% people)</td><td>20 (the 0% people)</td></tr><tr><th>Opt-out, d = 6%</th><td>80%</td><td class="hl">4.8%</td><td>20 (the 10% people)</td><td>30 (the 3% people)</td></tr><tr><th>Active choice</th><td>80%</td><td>4.7%</td><td>0</td><td>0 (but all 100 pay the hassle)</td></tr></table>

With a 3% default, someone who wants 6% is 3 points away — under the threshold of 4 — and stays put; someone who wants 10% is 7 points away and gets up to change it. So **participation jumps from 50% to 80%**: the Madrian–Shea effect. Now the last two columns: a 6% default produces a higher average rate (4.8%) than active choice, where everyone lands on their ideal (4.7%) — because it pushes 30 people who wanted 3% up to 6%. Is that 0.1 point a victory for savings or a trampling of 30 people's preferences? Part ③ answers. The table also says: **the best default is a design decision, not a free lunch** — in the demo, drag \(d\) and watch the peak in average savings and the tail of stuck people trade off.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The default model: who gets up to change it, who stays stuck (threshold c = 4 points)</text><text x="60" y="48" font-size="11" font-weight="700" fill="var(--muted)">Opt-in (status quo = 0%)</text><line x1="60" y1="110" x2="600" y2="110" stroke="var(--line)" stroke-width="1.5"/><rect x="60" y="62" width="144" height="48" fill="var(--red-soft)"/><rect x="204" y="62" width="396" height="48" fill="var(--green-soft)"/><line x1="60" y1="58" x2="60" y2="114" stroke="var(--red)" stroke-width="2.5"/><text x="66" y="76" font-size="10.5" fill="var(--red)">status 0%</text><text x="132" y="98" text-anchor="middle" font-size="10.5" fill="var(--red)">|r − 0| ≤ 4: never joins</text><text x="402" y="98" text-anchor="middle" font-size="10.5" fill="var(--green)">|r − 0| > 4: gets up, joins at r</text><text x="60" y="150" font-size="11" font-weight="700" fill="var(--muted)">Opt-out (status quo = default 6%)</text><line x1="60" y1="212" x2="600" y2="212" stroke="var(--line)" stroke-width="1.5"/><rect x="60" y="164" width="72" height="48" fill="var(--green-soft)"/><rect x="132" y="164" width="288" height="48" fill="var(--orange-soft)"/><rect x="420" y="164" width="180" height="48" fill="var(--green-soft)"/><line x1="276" y1="160" x2="276" y2="216" stroke="var(--orange)" stroke-width="2.5"/><text x="282" y="178" font-size="10.5" fill="var(--orange-ink)">default 6%</text><text x="204" y="200" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">stuck at 6%, ideal lower</text><text x="348" y="200" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">stuck at 6%, ideal higher</text><text x="96" y="200" text-anchor="middle" font-size="10.5" fill="var(--green)">opts out→0</text><text x="510" y="200" text-anchor="middle" font-size="10.5" fill="var(--green)">gets up, moves to r</text><g font-size="10" fill="var(--muted)"><text x="60" y="230" text-anchor="middle">0</text><text x="132" y="230" text-anchor="middle">2</text><text x="204" y="230" text-anchor="middle">4</text><text x="276" y="230" text-anchor="middle">6</text><text x="348" y="230" text-anchor="middle">8</text><text x="420" y="230" text-anchor="middle">10</text><text x="492" y="230" text-anchor="middle">12</text><text x="564" y="230" text-anchor="middle">14</text></g><text x="330" y="250" text-anchor="middle" font-size="11" fill="var(--muted)">each person's ideal contribution rate r* (%) →</text><g fill="var(--blue)"><circle cx="60" cy="110" r="4"/><circle cx="168" cy="110" r="4"/><circle cx="276" cy="110" r="4"/><circle cx="420" cy="110" r="4"/><circle cx="60" cy="212" r="4"/><circle cx="168" cy="212" r="4"/><circle cx="276" cy="212" r="4"/><circle cx="420" cy="212" r="4"/></g><text x="320" y="278" text-anchor="middle" font-size="10.5" fill="var(--blue)">Blue dots = the example's four ideals, 0%, 3%, 6%, 10%: move the status quo and a different group gets stuck.</text></svg><figcaption>The mechanism of the default model: a person acts only when the distance to their ideal exceeds their inertia threshold. Opt-in traps low-ideal people (they never join); opt-out traps everyone within ±c of the default — and those whose ideal is higher are the ones “pulled down by the default.”</figcaption></figure>

**The family tree.** Sunstein's workhorse nudges: defaults, **simplification** (fewer fields), **social-norm information** (“nine out of ten”), **reminders**, **framing** ([[framing-mental-accounting|Stage 8.3]]), **salience** (the fly; a frowny face on the energy bill), **commitment devices** ([[present-bias|Stage 8.5]]), and **active choice**. Their effect sizes differ enormously; part ⑥ sorts them.

**Two relatives to keep straight.** Hertwig and Grüne-Yanoff (2017) proposed **boosts**: instead of riding a bias, **teach a competence** — Bayesian reasoning with natural frequencies, or a rule like “save 15% before you spend.” A nudge lets you get it right without thinking; a boost teaches you to think; the first evaporates when the architect leaves, the second stays. At the other end is **sludge** (Thaler 2018; Sunstein 2020): the same friction pointed the wrong way — cancel by phone only, 40 pages to claim a benefit. Sludge uses exactly a nudge's mechanisms; it just keeps people **where the designer benefits and they don't**. **Nudge and sludge are two edges of one blade; the difference is not the blade but whom the holder cuts for.**

### ③ The critics at full strength: manipulation, who decides, effect sizes, tail harm and the structural excuse

House rules: the opponent's strongest version first.

**Critique 1: nudging is manipulation because it bypasses reasons (Hausman & Welch 2010; Bovens 2009).** To persuade someone is to give them reasons and let their System 2 conclude. To nudge someone is to work on their System 1 — inertia, loss aversion, conformity — so that they move **without ever forming a reason**. Even when the direction is good, that treats a person as a machine to be calibrated, not a subject to be convinced. Bovens sharpens it: many nudges **work only while unnoticed**, and a policy tool that depends on concealment has a built-in legitimacy problem in a democracy. The critique never denies the effect; it questions the **nature of the means**.

**Critique 2: who decides what is “better for them”? (Rizzo & Whitman 2020, Escaping Paternalism).** Libertarian paternalism promises to push people toward what **they themselves** would choose if fully informed and deliberate. Rizzo and Whitman ask: how do you know what that is? The person who wants 0% may be paying off a credit card at 20% — for them 0% is the deliberate answer. **Preferences are private, contextual and mostly unobservable** — Hayek's knowledge problem from [[hayek-critique|Stage 13.3]]. Policymakers lack that information, carry the same biases, and add the lobbying incentives of public choice ([[rent-seeking|Stage 12.4]]). “The nudger knows what is better for you” is not proved; it is assumed. And showing that people deviate from the rational-agent standard does not show that standard is what they actually want — a descriptive finding smuggled in as a normative one.

**Critique 3: how big are the effects, really?** Mertens, Herberz, Hahnel and Brosch (2022) published a meta-analysis of over 200 studies in PNAS: average effect Cohen's \(d \approx 0.43\). Within months Maier and colleagues replied in the same journal: after several publication-bias corrections, **the average effect is close to zero**; Szaszi and colleagues added that heterogeneity is so large an “average nudge effect” is nearly meaningless. Harder evidence came from DellaVigna and Linos (2022, Econometrica), who obtained **all** 126 randomized trials run by two US government nudge units, successes and failures alike. Average effect: about 1.4 percentage points. Academic nudge studies over the same period: about 8.7. Six times larger; roughly half the gap is publication bias, the rest academics choosing louder interventions and smaller samples. [[replication-limits|Stage 9.5]] puts this inside the wider replication crisis. This critique is data, not philosophy: **nudges work on average, but far less than the books suggest, and very unevenly.**

**Critique 4: helping the mean, hurting the tail.** Back to the table in ②: with a 3% default, 30 people who wanted 6% are stuck at 3%. Choi, Laibson, Madrian and Metrick (2004) found exactly that: in auto-enrolled firms many employees sat at the low default, while at comparison firms those who joined actively chose higher rates — **automatic enrolment raised participation but may have lowered the savings of people who would have joined anyway.** The mirror also holds: a high default pushes people carrying expensive debt into the plan. Beshears and colleagues tracked this (“Borrowing to Save?”, Journal of Finance 2022) and found **no clear rise in debt overall** — one population, one outcome. The general form: “positive average effect” and “nobody harmed” are different claims, and nudge evaluations almost always report only the first.

**Critique 5: nudging as an excuse for not fixing structure (Loewenstein & Chater 2017; Chater & Loewenstein 2022/2023, “The i-frame and the s-frame”).** The fiercest one, and it comes from inside behavioral economics. For fifteen years behavioral public policy bet almost everything on the **i-frame** — change the individual's choice — while the big problems are **s-frame** problems: obesity comes from how the food industry prices and formulates products; under-saving from wages and pension systems. Nudges are popular with politicians and industry because they are cheap, painless and **threaten no vested interest**; food and tobacco companies have funded “personal responsibility” interventions to steer attention from regulation. The authors, early champions of nudging, say they underestimated this. The critique grants that nudges work — and argues that working can itself be harmful, because it burns political capital structural reform needed.

### ④ The reply and the mature view: cheap, testable, transparent-and-still-effective — and “whose interests?”

Now the other side, at full strength.

**To “manipulation”: transparency does not kill nudges.** If nudges only worked while hidden, critique 1 would stand. The evidence says otherwise. Loewenstein, Bryce, Hagmann and Rajpal (2015), in an advance-directive experiment, **told participants in advance** that the form's default had been designed to favor one kind of care — and the default effect barely shrank. Bruns and colleagues (2018) found the same in a public-goods setting. Why? Because defaults run mainly on **inertia and hassle cost**, not deception — you know what the fly is for and you still aim at it. So Sunstein holds that **a nudge must survive public scrutiny** (the “publicity principle”); in The Ethics of Influence (2016) he laid out a “Bill of Rights” for nudging: transparency, the nudged person's welfare as the goal, no exploitation of the vulnerable, easy exit, empirical testing. Anything failing that list, they don't call a nudge.

**To “who decides”: architecture is unavoidable.** Rizzo and Whitman's knowledge problem is real — but it cuts off the **paternalism** half, not the **architecture-is-unavoidable** half. Carolyn still has to put something first. “Then use active choice” — that is an architectural decision too: it charges the hassle to everyone, and Carroll, Choi, Laibson, Madrian and Metrick (2009) found active choice yields participation (about 69%) between opt-in (about 41%) and automatic enrolment. Not free. The mature position: **drop the arrogance of “I know what's better for you,” keep the sobriety of “I am responsible for this default”** — pick the default closest to what most people would choose themselves, and make leaving as easy as staying.

**To “effect sizes”: small, but cheap.** Benartzi, Sunstein, Thaler and co-authors (2017) did the accounting: per dollar spent, nudges often deliver several to dozens of times the extra savings or vaccinations of traditional incentive and education programs — a letter costs almost nothing. And 1.4 points across 30 million taxpayers is still 400,000 people. DellaVigna–Linos is a government-unit average; default-type interventions sit far above it, letters near it. The right conclusion is **“first ask which nudge, on what baseline, with what sample”** — [[experiments-ab|Stage 16.4]]'s homework.

**To “tail harm”: design the default more intelligently.** Once you admit heterogeneity, the fix is inside the model: raise the default (at \(d = 6\%\) the pulled-down group shrinks from 30 to 20), add auto-escalation, use active choice for the groups most likely to be hurt. Bernheim, Fradkin and Popov's (2015) welfare analysis shows the optimal default depends on the distributions of preferences and of inertia — **a quantity you can compute, not a 3% pulled from the air.** The demo exists so you can compute it.

**To “the structural excuse”: concede, then divide the labor.** Sunstein's answer: nudges supplement regulation, never replace it; and in many settings — retirement decisions, organ registration, paying tax on time — no feasible “structural fix” exists, so the nudge is **the only lever available**. But keep Chater and Loewenstein's warning: **before you design a nudge, ask whether you are solving the problem or solving “the problem looks unsolved.”**

The mature view in one sentence: **“architecture is unavoidable” stands; “the paternalism” mostly doesn't — so the real question is not “should we nudge” but “whose interests does this architecture serve, who is accountable for it, and was its effect measured honestly.”**

### ⑤ Founders and products: defaults, the legal line on dark patterns, A/B tests and hypernudges

Founders need not wait for governments — every settings page is Carolyn's cafeteria.

**Sign-up defaults.** The pre-ticked marketing-email box is now **illegal** in much of the world: GDPR's Recital 32 says pre-ticked boxes are not consent, confirmed by the EU Court of Justice in Planet49 (2019). The US FTC's 2022 report Bringing Dark Patterns to Light lists pre-ticking, hidden cancellation and “confirmshaming” as enforcement targets, and in 2023 it sued Amazon over Prime's enrolment and cancellation flow (settled in 2025 for roughly 2.5 billion dollars). “Dark pattern,” coined by designer Harry Brignull in 2010, differs from a nudge by one word: same mechanism, **serving the designer instead of the user**. A usable self-test: **if the user saw exactly what this default does, would they thank you or curse you?** Thanks — nudge. Curses — sludge.

**Pricing and subscription defaults ([[behavioral-pricing|Stage 17.5]]).** Pre-selecting the middle of three tiers is anchoring plus default; annual billing by default with monthly hidden in a fold-out is inertia at work. Not necessarily dark — annual really is cheaper for many users. The line is the same: would most users, seeing clearly, choose it anyway? A crude but effective check: **swap the default, run an A/B for two weeks, watch refund and complaint rates.** If annual-by-default doubles refunds, you have a group “stuck above their ideal” — the harm from the table in ② moved into your own product.

**Notifications and reminders: benevolent or extractive?** Reminders are among the most reliable nudges (a text message reliably lifts completion a few points). But twelve pushes a day — are they fighting the user's present bias for them, or fighting the user for your daily-active metric? Streaks likewise: a 200-day streak turns [[prospect-theory|Stage 8.2]]'s loss aversion into a commitment device; “pay to repair a broken streak” slides into extraction. **Smart defaults** are the grown-up version: lower push frequency automatically from a user's first two weeks — the default stops being a number and becomes a function.

**A/B-testing nudges properly ([[experiments-ab|Stage 16.4]]).** **Power:** a 1.4-point effect on a 5% baseline needs thousands per arm; a few hundred yields noise — and you'll “publish” the loudest noise, re-enacting DellaVigna–Linos inside your company. **Horizon:** norm messages and reminders fade in weeks; defaults last years; day-7 conversion overstates the first and understates the second. **Heterogeneity:** +2% overall may be +6% for new users and −1% for old ones — the paying ones. **Report the distribution, not just the mean.**

**Internal management is choice architecture too.** Meetings default to 25 minutes; the PR template ships with a “how do we roll this back” field. Zero cost, and more reliable than “promoting a culture” — it changes the default, not the people.

**The AI era: hypernudges.** Yeung (2017) coined **hypernudge**: a nudge personalized in real time with individual data and algorithms — the feed gives you, right now, the one default you are likeliest to tap. It is far stronger than a static default (all four mechanisms at once, retuned live) and far more dangerous: **opaque** (even the designer may not know why the model ranked it so), **unrefusable** (no exit button), **unauditable** (everyone's default is different). Sunstein's Bill of Rights fails almost clause by clause. [[ai-debias-hypernudge|Stage 19.5]] asks what an “AI nudge audit” would look like — something that can answer “whom did this system push where, and in whose interest.”

Framework, not legal advice.

### ⑥ An honest summary: what is robust, what is shaky, and how to audit a nudge with this course's tools

**Robust:**

- **Defaults for one-off enrolment decisions**: pensions, organ registration, green-electricity tariffs (German studies: default-green retention above roughly 90%). Effects in the tens of points; transparent versions still work. But **consent \(\ne\) outcome**.
- **Simplification**: Beshears and colleagues' (2013) “quick enrolment” card — one card, one signature — raised participation roughly 10–20 points.
- **Reminders**: a few points, reliable, cheap, but they decay.

**Shaky:**

- **Social-norm messages**: effective at first (tax letters 1.5–5 points, energy bills about 2%), fading over time, and capable of backfiring on people already better than the norm (boomerang).
- **Small framing tweaks**: wording, color, order — often significant in the lab, often zero in the field; the region where publication bias is heaviest.
- **Any “average effect”**: without the distribution, the mean is not to be trusted.

**How to audit a nudge.** Someone proposes a default. Ask, in order:

1. **Whose payoffs change? ([[normal-form|Stage 1.1]])** Put the user, the designer and third parties in the payoff table. Designer up, user down — sludge, whatever it's called.
2. **Is it a mechanism? ([[what-is-mechanism-design|Stage 5.1]])** A default is a mechanism whose equilibrium depends on the population's distribution of ideals and of inertia — compute it with the model in ②; don't guess.
3. **What is the equilibrium once users learn? ([[folk-theorem|Stage 3.1]])** A deceptive default gets learned: users stop trusting all your defaults and cancellations rise — retaliation in a repeated game. A transparent default stays stable because it never relied on users not learning.
4. **Was it measured properly? ([[experiments-ab|Stage 16.4]], [[replication-limits|Stage 9.5]])** Enough sample, long enough, broken down by group.
5. **Is it solving the problem, or solving “the problem looks unsolved”?** If the real problem is pricing, wages or the product itself, a default is a bandage.

Back to the spine of the course. [[bounded-rationality|Stage 8]] was about how people deviate from the rational agent; this lesson is **the first systematic attempt to use deviation as a lever** — the doorway to behavioral mechanism design in [[behavioral-mechanism-design|Stage 13.2]]. It also drops an ethical question into the mechanism designer's lap: VCG only guarantees that truth-telling is an equilibrium and never asks whether it's good for you; the choice architect must ask whether the equilibrium is where the user wanted to go. By [[ai-debias-hypernudge|Stage 19.5]], when the architect is a model and the default is generated per person per second, that question gets harder — and impossible to avoid.

## @analogy
A gym has two rows of lockers, and the manager has three options.

Option one: lockers are locked by default; anyone who wants one registers for a key at the front desk. Half the members find that a hassle and leave their bags on the bench.

Option two: lockers are open by default; everyone is handed one on the way in and returns the key if they don't want it. Nine in ten use a locker — including people who only wanted to put down a phone, but couldn't be bothered to walk back to the desk.

Option three: the front desk stops you at the door for a “yes” or “no.” Locker users now match people who need one — but everyone was stopped once, and the queue reaches the street.

All three give members the same **freedom**: use it or don't. The outcomes are one half, nine tenths, and “just right.” And the manager cannot “not choose” — a locker has to start in some state.

Swap lockers for pensions, organ registries, marketing email and auto-renewal, and the manager for a company, a government or an app: that is choice architecture. Option two is a nudge: most people need the locker, the default saves them the trip, and the few who “can't be bothered to return the key” are its cost. **If the manager leaves lockers open because they are billed by the day and the key-return window only opens Tuesday afternoons** — same mechanism, now sludge. One test: read the default aloud to the members and watch whether they nod or frown.

## @misconceptions
- **“A nudge is any small design change that shifts behavior.”** — The definition has three gates: no option removed, no significant change to economic incentives, and a predictable behavioral basis. A fine is not a nudge (incentives), a ban is not a nudge (options), and “hide the cancel button,” though it passes the first two, serves the designer rather than the user — Thaler himself files it under sludge. Stretching the word past its definition is the main reason it gets abused.
- **“Defaults work because people don't know they can change them.”** — Loewenstein et al. (2015) and Bruns et al. (2018) both told participants in advance that the default was designed, and the effect barely moved. Defaults run on inertia, hassle cost and implied endorsement, not concealment. That is also why transparent nudging is feasible — the key empirical reply to the manipulation critique.
- **“The meta-analysis says \(d \approx 0.43\), so nudges have a solid medium effect.”** — Mertens et al.'s 2022 figure was pushed toward zero within months by Maier et al.'s publication-bias corrections, and DellaVigna & Linos (2022), using every trial run by two government nudge units, measured about 1.4 percentage points — a sixth of the academic-paper average of about 8.7. The accurate statement: defaults are large and reliable, letters and reminders small and reliable, small framing tweaks mostly unreliable — **there is no meaningful “average nudge effect.”**
- **“Automatic enrolment is good for everyone — they can always opt out.”** — Choi, Laibson, Madrian and Metrick (2004) found auto-enrolment parked many employees at a low default rate that they would have exceeded had they chosen actively; a high default, conversely, pushes people repaying expensive debt into the plan. A higher average savings rate and “nobody harmed” are two different claims, and a nudge evaluation must report the distribution, not just the mean.
- **“The critics of nudging are just rational-agent purists who reject behavioral economics.”** — The heaviest blow comes from inside: Chater and Loewenstein's “i-frame and s-frame” (2022/2023) accepts that nudges work but argues they divert political attention from structural reform, and are welcomed by vested interests precisely because they are painless. Rizzo and Whitman's knowledge-problem critique likewise accepts that people deviate; it denies only that deviation implies policymakers know what you want better than you do.

## @quiz
1. Which of the following fits Thaler and Sunstein's definition of a nudge?
   - [ ] A 2-dollar tax on every can of sugary drink
   - [x] Switching the pension plan to “enrolled by default, opt out any time”
   - [ ] Banning the cafeteria from selling cake
   - [ ] Requiring every employee to contribute at least 5% to the pension
   > A nudge must **forbid no option and not significantly change economic incentives**; it only changes presentation. A tax changes incentives, a ban removes an option, and a mandatory contribution violates both. **Default enrolment** keeps every option and every price; it only changes which box is blank.

2. 100 employees, inertia threshold \(c = 4\) points, ideal rates of 0%, 3%, 6% and 10% held by 20, 30, 30 and 20 people. Under an opt-out default of 3%, which group ends up “stuck below their ideal”?
   - [ ] The 20 people who want 0%
   - [ ] The 20 people who want 10%
   - [x] The 30 people who want 6%
   - [ ] Nobody, since anyone can change it at any time
   > A person acts only when \(|\text{default} - \text{ideal}| > c\). The 6% people are 3 points from the 3% default — under the threshold of 4 — so they **stay at 3%**, below their ideal. The 10% people are 7 points away and get up to change it; the 0% people are stuck **above** their ideal. “Anyone can change it” is precisely what inertia stops them doing.

3. DellaVigna and Linos (2022) compared every trial run by two US government nudge units with nudge studies published in academic journals. What did they find?
   - [x] Government trials averaged about 1.4 percentage points versus about 8.7 in academic papers, with roughly half the gap due to publication bias
   - [ ] The two sets of effects were about the same, around 8 points
   - [ ] Government trials had larger effects, thanks to bigger samples
   - [ ] Nudges showed no significant effect in either set
   > They obtained **all** 126 trials of the two units, unfiltered by outcome: an average of about **1.4 points**, versus about **8.7** in the academic literature. About half the gap is attributed to publication bias, the rest to the interventions and samples academics chose. The conclusion is not “nudges don't work” but “far smaller than you read, and very uneven.”

4. According to Loewenstein et al. (2015) and Bruns et al. (2018), what happens when participants are told in advance that the default option was deliberately designed?
   - [ ] The default effect disappears, showing nudges rely on concealment
   - [ ] The default effect reverses as participants deliberately choose the opposite
   - [x] The default effect stays roughly intact, showing it runs on inertia and hassle cost rather than deception
   - [ ] Participants refuse to continue the experiment
   > Both studies found the default effect **essentially preserved** after disclosure. This is the key empirical reply to the manipulation critique: defaults work mainly through **inertia, hassle cost and implied endorsement**, not ignorance. That makes transparent nudging feasible in practice and underpins Sunstein's publicity principle.

5. A SaaS company makes annual billing the checkout default and hides monthly billing in a fold-out. By this lesson's standard, what is the **decisive** question for calling it a nudge or sludge?
   - [ ] Whether annual billing is cheaper than monthly
   - [ ] Whether the fold-out follows the design system
   - [ ] Whether the A/B test shows higher conversion for annual
   - [x] Whether most users, seeing the default clearly, would choose it anyway or feel tricked — that is, whose interests it serves
   > Nudge and sludge use the **same mechanisms** (inertia, hassle cost); the only difference is **whose welfare they serve**. Higher conversion cannot distinguish them (sludge converts too); price and design polish are secondary. The practical test: swap the default in an A/B, watch **refund and complaint rates**, and check whether users still choose it after disclosure.

## @further
- [Thaler & Sunstein (2008), Nudge: Improving Decisions About Health, Wealth, and Happiness — the original (Yale University Press)](https://yalebooks.yale.edu/book/9780300122237/nudge/)
- [Madrian & Shea (2001), “The Power of Suggestion: Inertia in 401(k) Participation and Savings Behavior”, QJE — the original automatic-enrolment evidence](https://doi.org/10.1162/003355301753265543)
- [Johnson & Goldstein (2003), “Do Defaults Save Lives?”, Science — organ donation under opt-in vs opt-out](https://www.science.org/doi/10.1126/science.1091721)
- [DellaVigna & Linos (2022), “RCTs to Scale: Comprehensive Evidence from Two Nudge Units”, Econometrica — nudge units vs academic effect sizes](https://onlinelibrary.wiley.com/doi/10.3982/ECTA18709)
- [Chater & Loewenstein (2023), “The i-frame and the s-frame”, Behavioral and Brain Sciences — the strongest critique from inside behavioral economics](https://doi.org/10.1017/S0140525X22002023)
