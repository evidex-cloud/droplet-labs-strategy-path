export default {
  id: "present-bias",
  stage: 8,
  order: 5,
  title: "Present Bias & Hyperbolic Discounting: Tomorrow's Me Won't Listen to Today's Me",
  difficulty: "core",
  prereqs: ["prospect-theory", "folk-theorem"],

  oneLiner:
    "Most people would rather have $100 today than $110 tomorrow — yet offered the same pair 365 and 366 days from now, most pick the $110. **Same two options, one thing changed: whether one of them is “now.”** Standard exponential discounting cannot produce that pattern; Laibson's β–δ model can, with a single extra parameter — a special premium β < 1 on the present. It explains why gyms profit from members who never show up, why retirement saving runs on defaults, and why founders set themselves public deadlines. It also turns “self-control” into a game between today's self and tomorrow's self, in which a commitment device is simply a credible threat.",

  intuition: `
Two quick questions. Don't overthink them.

**Question one**: $100 today, or $110 tomorrow? Many people take today — “ten dollars for a day's wait, why bother.”

**Question two**: $100 in 365 days, or $110 in 366 days? Almost everyone takes the $110 — “I've already waited a year; one more day for ten dollars, of course.”

Now stop. In both questions the distance between the two options is identical: **wait one day, get 10% more.** The only difference is that in question one, one of the options is *now*. Richard Thaler asked questions like these in 1981 and found that the compensation people demand for “now versus tomorrow” is far larger than for “a year from now versus a year and a day.” That is not a curiosity. **It means the decision you make today on behalf of your one-year-later self is a decision that self will not carry out.** Today you say “when the day comes, I'll wait the extra day for the 110.” When that day actually becomes today, you say “forget it, I'll take the 100.”

The rational agent of standard economics does not do this. Paul Samuelson's 1937 **exponential discounting** — each period further out, multiply value by the same δ — has a lovely property: **your preference between two future dates never changes as time passes.** This is called **time consistency**, and it says that whatever plan you make, your future self will execute. Real people are not like that. Neither are pigeons: George Ainslie showed in 1975 that pigeons reverse their choice between a small-soon and a large-late reward as the small one approaches, and that they will peck a key *in advance* to remove their future self's option of taking the small reward — **pigeons use commitment devices.** Robert Strotz had already shown in 1955 that unless discounting is exponential, the “optimal plan” is unstable: the plan that is optimal today is no longer optimal when tomorrow recomputes it.

David Laibson, in 1997, borrowing a formula Phelps and Pollak had written in 1968 for altruism between generations, gave all this a minimal model with one extra parameter: **β**. Every future period is discounted by the usual δ *and*, because it is not now, by an additional β < 1. β is not impatience — impatience is δ. β is **a special preference for the present period itself.** With β = 1 you are back to the rational agent. With β = 0.7 and δ = 0.95, tomorrow's 110 is worth 0.7 × 0.95 × 110 ≈ 73 today — less than 100, so you take the 100. But the 100 on day 365 and the 110 on day 366 are *both* in the future; both carry the same β, which cancels, and you compare 100 with 0.95 × 110 = 104.5 — and take the 110. That is the reversal.

This lesson pushes that small β all the way through. It is first of all a game **between you and yourself**: today's you, tomorrow's you and the day-after's you each carry a β, each think “now is what matters,” and so today's you wants tomorrow's you to go to the gym while tomorrow's you says “the day after.” That game can be solved by the backward induction of Stage 1.5, and its solution — throwing the steering wheel out the window (Stage 2.3) — is everything we call a **commitment device**: Ulysses at the mast, retirement accounts you cannot raid, StickK penalties, the founder's public launch date. It is also a business: DellaVigna and Malmendier found in 2006 that gym members on monthly contracts paid roughly $70 a month, went about 4.3 times, and so paid roughly $17 a visit when a pass cost about $10 — they were **paying not to go to the gym**. And it has to face the evidence honestly: over money, β comes out close to 1; over effort and consumption, it drops clearly below 1. Present bias is real, but it is not everywhere you expect it.

**In this lesson we break it into six pieces:**

- **① Exponential discounting and its promise: time consistency, and how Thaler's reversal breaks it**
- **② The β–δ model: one parameter that computes the reversal, the gym and procrastination; naïfs and sophisticates**
- **③ Self-control as a game: today's self vs tomorrow's self, and commitment devices as credible threats**
- **④ Evidence and the honest debate: credit cards, saving defaults, the measurement critique and the steelman**
- **⑤ Founders, products and investors: selling commitment or selling temptation**
- **⑥ Rewriting earlier lessons: β inside the folk theorem, mechanisms for present-biased people, and whose side the AI assistant takes**
`,

  mechanics: `
### ① Exponential discounting and its promise: time consistency, and how Thaler's reversal breaks it

The **discount factor** δ (from Stage 3.1) answers one question: what is a dollar one period from now worth today? If δ = 0.95, it is worth 95 cents. Two periods out? Samuelson's 1937 **exponential discounting** says multiply again: δ² ≈ 0.9025. Period t: δ^t. Today's evaluation of a whole stream of future payoffs is then:

$$ U_0 = u_0 + δ·u_1 + δ²·u_2 + δ³·u_3 + …

This formula has one decisive property. Compare a payoff A in period s with a payoff B in period s + d. Seen from today, their values stand in the ratio δ^s·A : δ^{s+d}·B = A : δ^d·B — **independent of s**. The answer to “how much more must I get to wait d periods?” does not depend on whether the d periods start today or a year from now. So whatever you choose today for your future, your future self will recompute and reach the same conclusion. That is **time consistency**, and it makes planning a safe activity: the person who makes the plan and the person who executes it are doing the same arithmetic.

Now Thaler's 1981 reversal. Let δ be the daily discount factor. In question one the exponential discounter compares 100 with δ·110; in question two she compares δ^365·100 with δ^366·110 — cancel δ^365 and it is 100 versus δ·110 again. **The two answers must be the same**: if δ > 0.909 she takes the 110 both times, otherwise the 100 both times. Real people take the 100 first and the 110 second. No value of δ makes exponential discounting reproduce that.

Theorists had smelled the problem long before the lab. Strotz proved in 1955 that with any discount function other than the exponential, “planning” and “doing” come apart: a person becomes the betrayer of her own plans. Ainslie came at it from the other side in 1975: pigeons also reverse between small-soon and large-late rewards as time passes, and when the experiment allows it they peck a key *in advance* that removes the future option of the small reward. A bird using a commitment device is hard to explain by “culture” or “lack of education.” Ainslie called the shape **hyperbolic discounting**: the discount rate is steep near the present and flat far away — unlike the exponential, which is equally steep every period.

### ② The β–δ model: one parameter that computes the reversal, the gym and procrastination; naïfs and sophisticates

“Hyperbolic” is vivid but the true hyperbola is awkward to compute with. Phelps and Pollak had written a cruder, more tractable shape in 1968 for one generation's altruism toward the next; Laibson borrowed it in 1997, in “Golden Eggs and Hyperbolic Discounting,” as an individual's discount function, and O'Donoghue and Rabin's 1999 “Doing It Now or Later” made it the standard tool. It is the **β–δ model**, or “quasi-hyperbolic discounting”:

$$ U_0 = u_0 + β·( δ·u_1 + δ²·u_2 + δ³·u_3 + … )
$$ β ≤ 1 is present bias; β = 1 recovers exponential discounting

Read it aloud: **every period except “now” is discounted by an extra factor β.** δ governs “how much extra for one more period” — long-run patience. β governs “the extra gap between now and all of the future.” Each parameter does one job, which is exactly why this beats the true hyperbola in practice.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The discount function D(t): what $1 in period t is worth today (illustrative β = 0.7, δ = 0.85)</text><line x1="70" y1="250" x2="610" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="70" y1="40" x2="70" y2="250" stroke="var(--line)" stroke-width="1.5"/><text x="610" y="270" text-anchor="end" font-size="11" fill="var(--muted)">t (periods) →</text><text x="62" y="54" text-anchor="end" font-size="11" fill="var(--muted)">1.0</text><text x="62" y="154" text-anchor="end" font-size="11" fill="var(--muted)">0.5</text><text x="62" y="254" text-anchor="end" font-size="11" fill="var(--muted)">0</text><line x1="70" y1="150" x2="610" y2="150" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 4"/><text x="70" y="268" text-anchor="middle" font-size="11" fill="var(--muted)">0</text><text x="158" y="268" text-anchor="middle" font-size="11" fill="var(--muted)">1</text><text x="247" y="268" text-anchor="middle" font-size="11" fill="var(--muted)">2</text><text x="335" y="268" text-anchor="middle" font-size="11" fill="var(--muted)">3</text><text x="423" y="268" text-anchor="middle" font-size="11" fill="var(--muted)">4</text><text x="512" y="268" text-anchor="middle" font-size="11" fill="var(--muted)">5</text><text x="600" y="268" text-anchor="middle" font-size="11" fill="var(--muted)">6</text><polyline points="70,50 158,80 247,105.5 335,127 423,145.5 512,161 600,174.5" fill="none" stroke="var(--blue)" stroke-width="2.5"/><text x="604" y="170" text-anchor="start" font-size="11" font-weight="700" fill="var(--blue)">δ^t</text><line x1="70" y1="50" x2="74" y2="110" stroke="var(--orange)" stroke-width="2.5" stroke-dasharray="4 3"/><polyline points="74,110 158,131 247,148.5 335,164 423,177 512,188 600,197" fill="none" stroke="var(--orange)" stroke-width="2.5"/><text x="604" y="201" text-anchor="start" font-size="11" font-weight="700" fill="var(--orange-ink)">β·δ^t</text><circle cx="70" cy="50" r="5" fill="var(--orange)"/><text x="82" y="46" text-anchor="start" font-size="11" fill="var(--orange-ink)">Now: D(0) = 1</text><path d="M82 156 L75 114" stroke="var(--orange-ink)" stroke-width="1.2" fill="none"/><text x="84" y="162" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">The β cliff: leaving “now” for any</text><text x="84" y="176" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">future date costs an extra 30%</text><text x="84" y="204" text-anchor="start" font-size="10" fill="var(--muted)">From t ≥ 1 on, only δ applies: the lines run parallel</text><rect x="300" y="200" width="290" height="44" rx="4" fill="var(--surface-2)" stroke="var(--line)"/><text x="445" y="216" text-anchor="middle" font-size="10.5" fill="var(--ink)">100 now vs 110 tomorrow: 1 vs β·δ·1.1 → take the 100</text><text x="445" y="232" text-anchor="middle" font-size="10.5" fill="var(--ink)">Shift both 365 days: β cancels, 1 vs δ·1.1 → take the 110</text></svg><figcaption>The blue line is exponential discounting δ^t, falling by the same proportion every period. The orange line is β–δ: worth 1 at t = 0, then a cliff of size β the moment you leave “now,” after which it runs parallel to the blue line. The whole reversal lives in that cliff: when both options sit below the cliff, β cancels and the person computes like a rational agent; when one option is “now,” it alone enjoys D(0) = 1.</figcaption></figure>

**Compute the reversal.** Take β = 0.7, δ = 0.95 (per day). Question one: 100 now = 100; 110 tomorrow = 0.7 × 0.95 × 110 ≈ 73.2. Take the 100. Question two: both options carry β·δ^365; cancel it and compare 100 with 0.95 × 110 = 104.5. Take the 110. **The reversal holds**, and its exact condition is β·δ·110 < 100 < δ·110. With β = 1 the two inequalities can never hold at once.

**Compute the gym.** In “Paying Not to Go to the Gym” (2006), Stefano DellaVigna and Ulrike Malmendier tracked roughly 7,700 members' contracts and swipe-ins over three years. Members on monthly contracts paid roughly $70 or more a month and attended about 4.3 times a month — roughly $17 or more per visit — while the same clubs sold ten-visit passes at about $10 a visit (all figures approximate). Here is the β–δ account. Let one workout's benefit be b = 25 (it arrives the next day), and let the day's effort cost c vary — uniformly between 0 and 60 depending on how tired you are. **On sign-up day** you plan every future day: go if δ·b > c (β multiplies both sides and cancels), i.e. c < 23.75 — about 11.9 of 30 days. **Each morning** you recompute: the cost is now, the benefit is tomorrow, so go only if β·δ·b > c, i.e. c < 16.6 — about 8.3 days. Seventy dollars over 8.3 visits is about $8.40 a visit; push β to 0.5 and you go 5.9 times at $11.80 a visit, more than the pass. You did not miscalculate at sign-up. You simply used **the planner's view** (β cancels) to sign a contract for **an executor with β = 0.7**.

**Naïfs and sophisticates.** O'Donoghue and Rabin split people with β < 1 into two kinds. A **naïf** acts on β < 1 today but is unaware that this is a problem: she believes tomorrow's self will behave like a rational agent (β = 1) — “not today, but tomorrow for sure.” A **sophisticate** knows tomorrow's self carries the same β and will produce the same excuses. The two behave very differently on two kinds of problems:

- **Costly tasks** (the report, the tax return, the workout): the naïf procrastinates. “Do it today” costs c; “do it tomorrow” is worth only β·δ·c in today's eyes, so tomorrow is always cheaper — and she believes tomorrow's self really will do it. O'Donoghue and Rabin's example (β = 1/2, δ = 1): a report can be written on any of four weekends, at costs 3, 5, 8, 13. The rational agent writes it in week one, paying 3. The naïf compares 3 with β·5 = 2.5 in week one and waits; 5 with 4 in week two, waits; 8 with 6.5 in week three, waits; in week four she is forced to pay 13. The sophisticate uses backward induction: she knows her week-three self would wait and pay 13, so in week two she compares 5 with β·13 = 6.5 — and writes it in week two. **For costly tasks, sophistication helps.**
- **Tempting rewards** (something you can enjoy once, and it gets better the longer you wait): rewards 3, 5, 8, 13. The rational agent waits for 13. The naïf compares 3 with β·13 = 6.5 in week one and waits; 5 vs 6.5, waits; 8 vs 6.5 in week three — **takes the 8**. The sophisticate does worse: she knows her week-three self will take 8, so in week two she compares 5 with β·8 = 4 and takes 5; knowing that, her week-one self compares 3 with 2.5 — **and takes 3 in week one**, the least of the three. O'Donoghue and Rabin call this **preproperation**: knowing you will give in makes you give in earlier. **For tempting rewards, sophistication can hurt.**

So “knowing yourself” is no panacea. The sophisticate's real advantage is that she goes looking for a **commitment device** — which is part ③.

### ③ Self-control as a game: today's self vs tomorrow's self, and commitment devices as credible threats

By now a thought should have surfaced: this is a **game**. The players are not A and B but “today's me,” “tomorrow's me,” “the day-after's me.” Each self lives one period, carries the same β, thinks “my period matters most,” and wants the later selves to work more and indulge less. Thaler and Shefrin wrote it in 1981 as the **planner–doer** model: one patient planner and a string of myopic doers sharing a body. The sophisticate is doing the **backward induction** of Stage 1.5 — work out what the last self will do and reason back — and “write the report in week two” is the subgame perfect equilibrium of this intrapersonal game.

Once you accept that it is a game, the toolkit of Stage 2.3 carries over. Today's self telling tomorrow's self “you must go to the gym” is **cheap talk** (Stage 4.4). What works is changing the **payoffs** or the **choice set** tomorrow's self faces. That is a **commitment device**. Ulysses wanted to hear the Sirens and feared he would jump, so he had his sailors bind him to the mast — he changed not his desire but his future self's options. Some modern versions, each with its arithmetic:

- **SEED savings accounts** (Ashraf, Karlan and Yin 2006, the Philippines): deposits cannot be withdrawn until a target date or amount is reached, with no better interest — pure hand-tying. Offered at random, roughly 28% of clients took an account that only added restrictions, and after a year their balances were roughly 81% higher than the control group's (approximate). A rational agent would never buy a strictly worse account; a sophisticate with β < 1 does.
- **Laibson's “golden eggs”**: the eggs in the 1997 title are **illiquid assets** — houses, retirement accounts, term deposits. Their “flaws” (slow to cash out, penalties) are the point: tomorrow's self cannot reach them. Laibson computed that making such assets instantly liquid (credit cards, home-equity lines) would cut present-biased households' saving markedly.
- **StickK and penalties**: put $500 with a platform; miss the goal and it goes to a cause you dislike. The minimum penalty in β–δ terms: a task costs c = 10 today; done tomorrow it is worth β·δ·10 = 6.65 in today's eyes, so every day you want to defer. For “today” to win you need tomorrow's penalty p to satisfy 10 ≤ β·δ·(10 + p), i.e. **p ≥ 10/(β·δ) − 10 ≈ 5.04**. A credible penalty of about $5 makes a β = 0.7 person act today; for a β = 1 agent the same formula gives 10/0.95 − 10 ≈ 0.53 — she barely needs a device at all. Tab ③ of the demo computes this.
- **Deadlines**: Ariely and Wertenbroch (2002) let students choose their own deadlines for three papers, with grade penalties for lateness. Most **voluntarily** chose early, spread-out deadlines — a rational agent would pick the last day for all three. Self-imposed deadlines beat no deadlines, but did worse than **evenly spaced deadlines imposed by the instructor**: people know they need binding, and bind themselves too loosely.

The common thread: **commitment devices have a price** — liquidity, interest, flexibility, or hard cash. Sophisticates pay it; naïfs do not (tomorrow's self won't need it, they think). So the customers of any “commitment” business are always the sophisticates.

### ④ Evidence and the honest debate: credit cards, saving defaults, the measurement critique and the steelman

First the field evidence in favor. Meier and Sprenger (2010) measured β with real, small intertemporal choices at free tax-preparation sites in Boston and matched the results to credit records: people measured as present-biased carried significantly more credit-card debt — exactly the β–δ prediction of “borrow to consume, pay it back tomorrow.” Similar patterns show up in payday lending, television viewing and diet. The most famous evidence comes from retirement saving: Madrian and Shea (2001) found that when one firm switched its 401(k) to “enrolled by default,” participation among new hires jumped from roughly 37% to roughly 86%. A rational agent ignores defaults — changing one takes minutes. To a naïf who pushes “fill out the form” to tomorrow forever, the default is everything. That is the origin of the nudge (Stage 9.4) and the logic of Thaler and Benartzi's 2004 **Save More Tomorrow**: don't ask people to save more today; ask them to commit to saving more **at their next raise** — the pain is in the future, and β discounts it for you. Participants' saving rates rose from roughly 3.5% to roughly 13.6% over about 40 months (approximate).

Now the honest part. **The opponent's strongest version first.**

**First, the measurement critique.** Andreoni and Sprenger's 2012 “convex time budget” experiments dropped the binary question and let subjects allocate a budget between today and a future date, while controlling payment credibility and transaction costs. Result: over **money**, β comes out close to 1 — almost no present bias — and clean money experiments generally agree. Augenblick, Niederle and Sprenger (2015) ran the key comparison: the same subjects showed β ≈ 1 over money but β of roughly 0.9 over **effort** (tedious tasks), with clear inconsistency over time. The conclusion: **present bias lives mainly in consumption and effort, not in money.** That makes sense — money can be stored and borrowed, so a bank account dilutes any “now-ness”; today's fatigue from the gym or today's pleasure from the cake cannot be carried to tomorrow. The lesson: β is a property of the **object of choice**, not a constant of the person.

**Second, the exponential discounter's defense.** A β = 1 agent might also take the 100 today: she may need cash today (liquidity constraint), or not fully trust that anyone will hand her 110 tomorrow (uncertainty). Both give “now” a premium without any “bias.” Experimenters therefore push both payments a little into the future (“front-end delay”) and make payments equally credible; the reversal survives — but shrinks. The value of the critique is the reminder: **much of the “urgency” you see in real markets is liquidity and risk, not β.**

**Third, alternative models.** Gul and Pesendorfer's 2001 **temptation** model is not about time but about **menus**: a person may prefer that cake not be on the menu at all — even if she would not eat it, its presence is a cost. It explains why people pay to shrink their own choice sets without multiple selves or time inconsistency. Fudenberg and Levine's 2006 **dual-self** model makes Thaler–Shefrin rigorous: a long-run self spends costly “willpower” to restrain a short-run self, so people look more rational on large decisions. The three models agree on many phenomena and disagree on others — whether sophisticates preproperate, for instance — and the field data has not yet ruled.

**Fourth, remember Stage 9.5.** Present bias over effort and consumption replicates fairly well, but numbers like “β ≈ 0.7” vary enormously with context, method and population. **Trust the direction; doubt the digits.**

### ⑤ Founders, products and investors: selling commitment or selling temptation

Once β is in your model, a great deal of business design becomes transparent.

**Subscriptions and freemium.** The gym logic is everywhere: annual SaaS plans, streaming bundles, lifetime access to online courses. Users sign up with the planning self (“I'll study every day!”) and consume with the executing self (opens it twice a month). Present bias therefore **inflates sign-ups** (“buy it now, I'll definitely use it”) and **inflates silent churn** (never opened again, until the bill appears). Stage 17.5 puts this together with auto-renewal defaults and cancellation friction; here is one intuition: if your active-to-paying ratio sits at 40% for years, ask whether the other 60% are paying not to go to the gym — and **whether you want them to be**. DellaVigna and Malmendier also found that the gyms' contract menu — high monthly fee, automatic renewal, cancellation in person only — is exactly the menu a designer who understood β would draw.

**Where to put friction.** **A little friction in the present is magnified by 1/β.** Every extra step in onboarding loses more users than a rational model predicts; making cancellation require a phone call keeps more users than it predicts. The first is product optimization, the second is an ethics problem — and they run on the same β.

**Retirement and insurance products.** Auto-enrolment, Save More Tomorrow, automatic escalation of contributions — none of these sell “better returns.” They sell **removing the action the naïf pushes to tomorrow forever.** A wealth product's conversion rate often depends more on “does opening an account mean twelve pages of forms today?” than on a 0.1% difference in fees.

**The founder's self-management.** The planning fallacy (Stage 8.4) says you will underestimate how long things take; present bias says that every morning you will push the hardest task to the afternoon. Together they produce “the launch is always next month.” A founder's commitment devices are SEED accounts in disguise: a **public launch date** (a reputational penalty), a **weekly written update to a co-founder** (turning “tomorrow” into a breach against another person), **investor updates**. The vesting of Stage 10.5 is also a commitment to a future self: it makes “coasting next year” costly today.

**The investor's discipline.** A long-term investor's worst enemy is usually next year's self: “sell now, buy back tomorrow” in a crash, “just a little longer” in a boom — that is β talking. **Rebalancing rules**, **automatic contributions** and **lock-ups** all take the decision out of that day's hands. Loss aversion (Stage 8.2) tells you how much that day's self will hurt; this lesson tells you how impatient it will be. (Frameworks and historical cases only — not investment advice.)

**The ethical fork.** The same β can be sold two ways. **Selling commitment**: Beeminder, StickK, forced savings, focus timers — customers are sophisticates paying to be bound, and the better the product works, the happier they are. **Selling temptation**: buy-now-pay-later (the payment is in the future, β discounts it for you), infinite scroll, autoplay, flash sales — customers are mostly naïfs, and the better the product works, the more they regret it afterward. Both are legal and profitable, but **the second's profit runs inversely to its users' ex-post welfare**, an account Stage 19.5 settles when it discusses hypernudges.

**Organizational β.** Firms are accused of “short-termism” — cutting R&D to hit the quarter. Steelman first: much of a manager's quarterly focus is not β but **incentive contracts and liquidity** — option expiry dates, a job that can be taken away, hard cash-flow constraints; that is a Stage 10.1 problem, not a psychological bias. But when a firm knows a long-term project has positive net present value and pushes it to next quarter every quarter, it is behaving exactly like a naïf, and the remedy is the same: a **pre-committed** R&D budget share, a separate long-horizon team — an organizational SEED account.

### ⑥ Rewriting earlier lessons: β inside the folk theorem, mechanisms for present-biased people, and whose side the AI assistant takes

**The cooperation condition of Stage 3.1 changes.** The folk theorem says that with δ high enough, “defect once and I defect forever” sustains cooperation; with the prisoner's dilemma numbers T = 5, R = 3, P = 1 the condition is δ ≥ (T − R)/(T − P) = 0.5. Now add β. Today's gain from defecting, T − R = 2, is **now** and enjoys D(0) = 1; every later period's loss, R − P = 2, is in the future and gets discounted by β. The condition becomes T − R ≤ β·δ/(1 − δ)·(R − P), i.e. δ/(1 − δ) ≥ 1/β, or **δ ≥ 1/(1 + β)**. At β = 1 that is 0.5; at β = 0.7 it is 1/1.7 ≈ 0.588. At the same patience, present-biased players defect more easily — **the immediate temptation is heavier than the folk theorem assumes.** The remedies are familiar: shorter rounds, faster information, or writing cooperation into a contract — swapping the repeated game's self-enforcement for external commitment. It is also why cartels (Stage 3.4) crack in the quarter that is “just too hard.”

**Mechanism design in Stage 13.2 has to serve two kinds of people.** Classical mechanism design assumes participants execute their own optimal plans. When the population mixes naïfs and sophisticates, the same contract menu is used in completely different ways: the gym's two contracts form a screening menu (Stage 4.3), but what they screen is not “high versus low demand” but “how well you know yourself.” The line is clear: **a mechanism that profits only when participants mispredict themselves is a tax on naïfs.** The positive version runs the other way — defaults, commitment contracts, cooling-off periods — choice architecture that the “self of the day after” will thank you for.

**Two new questions in the AI era.** First, **an AI agent's discounting is configurable** (Stage 19.1): a reinforcement-learning agent's δ is a hyperparameter and its β is usually 1 — it has no special feeling for “now.” When humans and algorithms sit in the same repeated game (pricing, negotiation, auctions), the algorithm's shadow of the future can be set arbitrarily heavy while the human carries a β, so the cooperation condition is asymmetric. Second, **whose side is the AI assistant on?** A recommender that knows you can maximize your clicks this minute (serving the β-discounted you) or help you execute the plan you set last week (serving the planning you). The first is a hypernudge; the second is a digital mast. Same technology, opposite allegiance — Stage 19.5 uses this lesson's model to compute the welfare gap between the two. For a founder this is not philosophy: which of the user's selves your product serves when it is opened each morning decides whether you are selling commitment or selling temptation.
`,

  demo: "beta-delta-planner",

  analogy: `
Imagine you run a two-person company with yourself. One partner is “Tonight's Me,” the CEO, who sets strategy: up at six to run, no sugar at breakfast, the hardest fundraising document first thing. The other is “Tomorrow-Morning's Me,” the only employee, who executes.

The trouble is that the employee is replaced every single day, and each new one has his own arithmetic. When the alarm rings, “ten more minutes” is a real, present comfort; the benefit of the run is months away and carries a 30% haircut. He agrees with the CEO's strategy entirely — it is just that when it is his turn to execute, the “today” cell weighs 1/β times more than it did when the CEO was planning. So he silences the alarm and sincerely believes “tomorrow for sure.” Tomorrow's new hire arrives and does exactly the same arithmetic.

A naïve CEO rewrites the same plan every night and is betrayed by the same excuse every morning. A sophisticated CEO admits “I cannot hire an obedient employee” and changes the rules instead of the slogans: the alarm goes across the room where you must stand up to stop it (the choice set); a friend waits downstairs at six (a reputational penalty); the running shoes go on before bed (a lower present cost); the sweets leave the house (Gul–Pesendorfer's “keep the cake off the menu”). Every one of these is Stage 2.3's steering wheel out the window — and the opponent is tomorrow morning's self.

The entire commitment industry — from savings accounts in the Philippines to the focus mode on your phone — sells one product: a mast, and a rope strong enough. Its mirror image, the products that get you to “watch one more episode,” also serve one person in this company — just the morning employee, not the evening CEO.
`,

  misconceptions: [
    "**“Present bias is just impatience.”** — Impatience is δ: the same haircut every period further out, and it is time-consistent — a δ = 0.8 person is in a hurry but never betrays her own plans. Present bias is β: one extra gap between “now” and all of the future. The test that separates them is the **reversal** — push the same pair of options a year out and see whether the answer changes. Only β < 1 changes it.",
    "**“A reversal proves irrationality, so any ‘take it now’ is a bias.”** — Steelman the rational agent first: an urgent need for cash (liquidity constraints) and doubt that the future payment will really arrive (uncertainty) both give “now” a premium with no bias at all. Clean experiments control both and still see a reversal before attributing it to β. Much of the urgency in real markets is liquidity and risk.",
    "**“Knowing you have present bias solves half the problem.”** — O'Donoghue and Rabin show this holds only for costly tasks. For tempting rewards, a sophisticate who knows her future self will give in gives in earlier (preproperation): in the 3, 5, 8, 13 example the naïf gets 8 and the sophisticate only 3. The real value of sophistication is not willpower but **going to find a commitment device**.",
    "**“Commitment devices are irrational: no rational agent pays to shrink her own options.”** — True for β = 1, which is why a rational agent barely needs them (the penalty in our example is 0.5). For a sophisticate with β < 1, shrinking tomorrow's choice set is today's optimal strategy — the same logic as throwing the steering wheel out the window in Stage 2.3. SEED's roughly 28% take-up and roughly 81% higher balances are evidence of people **buying** restrictions on purpose.",
    "**“Present bias is everywhere and β ≈ 0.7 is a constant of human nature.”** — Clean money experiments (Andreoni–Sprenger 2012) find almost no present bias; effort and consumption experiments (Augenblick–Niederle–Sprenger 2015) find a clear β < 1. β is a property of what is being chosen, not of the person: money can be saved for tomorrow, fatigue and pleasure cannot. Trust the direction, doubt the digits.",
  ],

  quiz: [
    {
      q: "Someone takes “100 now” over “110 tomorrow,” yet takes “110 on day 366” over “100 on day 365.” Which kind of discounting explains this pattern?",
      options: [
        "Exponential discounting, provided δ is low enough",
        "Exponential discounting, provided δ is high enough",
        "β–δ discounting with β < 1",
        "Any discounting, depending on the size of the amounts",
      ],
      answer: 2,
      explain: "Under exponential discounting both questions compare δ·110 with 100, so the answers must match. **Only β < 1** lets “now” alone enjoy D(0) = 1 while β cancels between two future options — giving 100 in the first question and 110 in the second. The condition is β·δ·110 < 100 < δ·110.",
    },
    {
      q: "β = 0.7, δ = 0.95. A task costs 10 if done today; if deferred to tomorrow, a penalty p is charged tomorrow. Roughly what is the smallest p that makes “do it today” optimal?",
      options: [
        "About 0.5",
        "About 5",
        "About 10",
        "About 14",
      ],
      answer: 1,
      explain: "Today: −10. Tomorrow, in today's eyes: −β·δ·(10 + p) = −0.665·(10 + p). Need 10 ≤ 0.665·(10 + p), so p ≥ 10/0.665 − 10 ≈ **5.04**. With β = 1 the same formula needs only p ≥ 10/0.95 − 10 ≈ 0.53 — a rational agent barely needs a commitment device.",
    },
    {
      q: "O'Donoghue–Rabin's example: a reward that can be enjoyed once and improves with waiting is worth 3, 5, 8, 13 over four weeks; β = 1/2, δ = 1. How much does the sophisticate end up with?",
      options: [
        "3",
        "5",
        "8",
        "13",
      ],
      answer: 0,
      explain: "Backward induction: the week-three self compares 8 with β·13 = 6.5 and takes 8; the week-two self knows this, compares 5 with β·8 = 4 and takes 5; the week-one self knows week two would take 5, compares 3 with β·5 = 2.5 — **and takes 3 in week one**. The naïf gets 8. This is preproperation: for tempting rewards, sophistication can hurt.",
    },
    {
      q: "DellaVigna and Malmendier (2006) found that monthly gym members' actual cost per visit exceeded the per-visit pass. In β–δ terms, where was the sign-up mistake?",
      options: [
        "Members underestimated the benefit b of each workout",
        "Members estimated attendance from the planner's view (β cancels), while on each day the effort cost is magnified by 1/β",
        "Members' δ was too low, so they undervalued future health",
        "The gym hid the existence of the pass",
      ],
      answer: 1,
      explain: "On sign-up day both cost and benefit are in the future, β cancels, and you go if δ·b > c. On the day itself the cost is now and the benefit tomorrow, so the condition becomes β·δ·b > c. **Same person, same parameters, fewer actual visits than planned** — 11.9 versus 8.3 in the example. A low δ would make you plan fewer visits; it cannot create a plan-versus-execution gap.",
    },
    {
      q: "Introduce β into the folk theorem (T = 5, R = 3, P = 1). Under grim trigger, what is the minimum δ that sustains cooperation?",
      options: [
        "Still 0.5 — β has no effect on repeated games",
        "It falls to 0.5·β",
        "It rises to 1/(1 + β), about 0.588 at β = 0.7",
        "It rises to 1/β, about 1.43 at β = 0.7",
      ],
      answer: 2,
      explain: "Today's gain from defecting, T − R = 2, is **now** and is not discounted by β; each later loss, R − P = 2, is in the future and is. The condition 2 ≤ β·δ/(1 − δ)·2 becomes δ ≥ **1/(1 + β)**. At β = 1 it is 0.5; at β = 0.7 about 0.588 — the immediate temptation weighs more, so cooperation needs more patience or external commitment.",
    },
  ],

  further: [
    { label: "Laibson (1997), “Golden Eggs and Hyperbolic Discounting,” QJE — the β–δ model and illiquid assets as commitment devices", url: "https://academic.oup.com/qje/article-abstract/112/2/443/1870925" },
    { label: "O'Donoghue & Rabin (1999), “Doing It Now or Later,” AER — naïfs, sophisticates, procrastination and preproperation", url: "https://www.aeaweb.org/articles?id=10.1257/aer.89.1.103" },
    { label: "DellaVigna & Malmendier (2006), “Paying Not to Go to the Gym,” AER — the field evidence from gym contracts", url: "https://www.aeaweb.org/articles?id=10.1257/aer.96.3.694" },
    { label: "Frederick, Loewenstein & O'Donoghue (2002), “Time Discounting and Time Preference: A Critical Review,” JEL — the authoritative survey of intertemporal choice", url: "https://www.aeaweb.org/articles?id=10.1257/002205102320161311" },
    { label: "Nobel Prize in Economic Sciences 2017 (Thaler) — official summary, including the scientific background on self-control and the planner–doer model", url: "https://www.nobelprize.org/prizes/economic-sciences/2017/summary/" },
  ],
};
