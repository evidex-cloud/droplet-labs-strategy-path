---
id: screening
prereqs: signaling-lemons
demo: menu-designer
---

# Screening: Menus That Make People Reveal Themselves

## @hook
In signaling, the informed side moves first. Screening flips the order: **the uninformed side moves first, lays out a menu, and lets the other side reveal itself through what it picks.** An insurer that cannot tell who is accident-prone sells both a cheap policy that pays only part of the loss and an expensive one that pays it all. A software company that cannot tell who is a big customer deliberately cripples its Pro tier. The mathematics behind every such menu is two constraints — the low type must be willing to buy (participation) and the high type must not want to trade down (incentive compatibility) — and they yield three counter-intuitive results: **no distortion at the top, a degraded bottom, and an information rent handed to the high type for free.** This lesson shows you how to compute that menu, and when it breaks.

## @intuition
In 1849 the French engineer Jules Dupuit, writing about railway pricing, made an observation quoted ever since. Railway companies, he said, leave the roofs off third-class carriages not to save a few planks, but **to frighten off passengers who could afford second class and are tempted to save the fare.** The company hurts the poor not to hurt the poor, but to scare the rich.

That sentence contains the whole lesson. The railway cannot see who is rich and who is poor, and asking is useless — everyone claims to be poor. What it can do is lay out a **menu**: a comfortable expensive seat and an uncomfortable cheap one — then step back and let each passenger **choose**. The wealthy traveler looks at the roofless carriage, shakes his head, and buys second class. He never said a word, but his choice told the truth for him.

This is **screening**. The signaling of the previous lesson ([[signaling-lemons|Stage 4.2]]) has the **informed** side move first: the job candidate earns an expensive degree to display her ability. Screening is its mirror image: the **uninformed** side moves first and designs a set of options so that the informed side, in choosing, cannot help exposing itself. The two share one skeleton — different types face different costs for the same thing, and therefore choose differently — but who moves and who designs are reversed. And “design the rules so that self-interested people act out the truth in equilibrium” is the daily work of mechanism design from [[what-is-mechanism-design|Stage 5.1]] onward. Here you do it by hand for the first time.

Once you see screening you cannot unsee it:

- **Insurance**: a high deductible is cheap, a zero deductible is expensive. The accident-prone customer picks zero. He never said “I have accidents.” He chose.
- **Software**: the Pro tier deliberately lacks single sign-on (SSO) — not because it is hard to build, but because it is reserved for Enterprise.
- **Coupons**: whoever will spend twenty minutes hunting for codes gets the discount. The hassle sorts out the price-sensitive.
- **Hiring**: a take-home assignment that eats a weekend. Strong candidates finish in two hours; weak ones cannot finish — so only the former show up.
- **Lending**: the interest rate is itself a screen — one that often sorts the wrong way. The higher the rate, the riskier the borrowers who remain.

The common structure: **the type is hidden, but the type shapes preferences; the designer offers several options so that differences in preference become differences in choice.** There is always a price. To keep the high type from imitating the low type, you must let him come out ahead on “his own” option — that margin is the **information rent**, the price of not knowing who he is. And to keep that rent small, you make the low option worse than it “should” be — that is **downward distortion**. The roofless carriage is downward distortion, 1849 edition.

For a founder, this lesson is the first principle of pricing: why tiers exist, what each withholds, why Pro must be crippled, why it sometimes pays to refuse small customers altogether. All of these have mathematical answers — the same mathematics that runs auction theory ([[optimal-auctions|Stage 6.3]]).

**In this lesson we break it into six pieces:**

- **① The mirror image: the uninformed side writes the menu — Rothschild–Stiglitz insurance**
- **② The monopolist's menu: two constraints, three results (Mussa–Rosen)**
- **③ Versioning and “damaged goods”: from third-class carriages to software tiers**
- **④ Screening in hiring, lending and investing — and where the ethics draw the line**
- **⑤ The founder's pricing ladder: how to stack Free, Pro and Enterprise**
- **⑥ When screening fails: competition, collusion, borrowed student IDs and AI**

## @mechanics
### ① The mirror image: the uninformed side writes the menu — Rothschild–Stiglitz insurance

Signaling and screening both rest on the types of [[bayesian-games|Stage 4.1]]: a few kinds of people, each knowing their own kind, nobody else knowing. The difference is **who moves first**. In signaling (Spence 1973) the informed party moves, doing something cheap for her own type and expensive for the others. In screening (Stiglitz coined the term in 1975; Rothschild and Stiglitz 1976 is the canonical model) the uninformed party moves, offering a menu whose options cost different types differently. Both rely on the **single-crossing condition** of [[signaling-lemons|Stage 4.2]]: the two types' indifference curves cross only once, so some option always exists that the high type accepts and the low type refuses.

**The Rothschild–Stiglitz insurance market** is the prototype. Everyone starts with wealth 20,000 and may lose 10,000. High-risk people lose with probability \(p_H = 0.3\), low-risk with \(p_L = 0.1\); each knows which they are. Insurers know only that 30% are high-risk. Insurers compete freely, so every policy earns zero profit — the “fair premium” equals \(\text{probability} \times \text{payout}\).

If types were visible the answer would be trivial: full coverage for the high-risk at a premium of 3,000, for the low-risk at 1,000. Risk-averse people buy both (the demo uses CRRA utility with \(\gamma = 2\), under which the low type would pay up to roughly 1,818 for full coverage and the high type up to roughly 4,615 — both above the fair premium).

With types hidden, the natural first idea is **pooling**: one full-coverage policy for everyone at the average risk: \(0.3 \times 3{,}000 + 0.7 \times 1{,}000 =\) **1,600**. Every low-risk customer overpays by 600; every high-risk customer underpays by 1,400. Both buy — the low type's certainty equivalent rises from 18,182 uninsured to 18,400, the high type's from 15,385 to 18,400.

But pooling does not survive a single round. A rival launches a new policy: **payout 6,000, premium 700**. The low-risk customer does the sums: this beats the pooled policy (certainty equivalent \(18{,}808 > 18{,}400\)) — switch. The high-risk customer does the sums: 6,000 is nowhere near enough coverage (\(17{,}896 < 18{,}400\)) — stay. The low-risks defect to the rival, who earns \(700 - 600 = 100\) on each; the incumbent keeps only high-risks, charging 1,600 and paying out at a rate of 3,000, losing 1,400 per policy. This is **cream-skimming**: any pooled contract can be undercut by one that pays a little less and costs a lot less. **Pooling is never an equilibrium.**

What survives is a **separating menu**:

- For the high-risk: full payout of 10,000 at the fair premium of 3,000 — exactly what he would get under full information.
- For the low-risk: a payout of only about 3,200 (roughly 32% coverage) at a fair premium of about 320. **The coverage is set precisely where the high-risk customer stops wanting to imitate**: this cheap policy gives him exactly the utility of his full-coverage one, so he does not switch.

The low-risk customer pays for this: he could have had full insurance (certainty equivalent 19,000) and gets about 18,696, a loss of roughly 300. **That 300 is not profit for the insurer — it is what the mere existence of high-risk customers costs him.** The burden of asymmetric information falls on the good type.

Rothschild and Stiglitz saved their deepest cut for last: **sometimes even the separating menu cannot stand.** If high-risks are rare enough (below roughly 15% with these numbers), the pooled premium sits very close to the low type's fair premium, and the low type would rather have “slightly overpriced but full” coverage than his crippled separating contract; the high type wants it too. A single pooled contract lures both types away, separation collapses — but pooling is itself cream-skimmed — and so **no equilibrium exists**. Wilson (1977) and Riley (1979) later proposed equilibrium concepts in which rivals anticipate reactions, to repair the gap. Stiglitz shared the 2001 Nobel with Akerlof and Spence in part for this work.

### ② The monopolist's menu: two constraints, three results (Mussa–Rosen)

In the insurance market, competition forced every contract to break even. Replace the competitors with a single seller maximizing **profit** and you get Mussa and Rosen (1978) and Maskin and Riley (1984): monopoly under incomplete information, the mother model of every tiered price list.

Setup: the seller can produce any quality \(q\) at cost \(q^{2}/2\). Two customer types, half and half: the high type values each unit of quality at \(\theta_H = 20\), the low type at \(\theta_L = 12\). Buying quality \(q\) at price \(p\) gives utility \(\theta\cdot q - p\); not buying gives 0. The seller cannot see types and can only post a menu of two packages, \((q_L, p_L)\) and \((q_H, p_H)\), one meant for each type.

**Full information (the first-best).** Seeing types, the seller prices each separately and takes all the surplus. Quality goes where marginal value equals marginal cost, \(\theta = q\): \(q_H = 20\), \(q_L = 12\). Prices sit where utility is exactly zero: \(p_H = 400\), \(p_L = 144\). Profit: \(400 - 200 = 200\) on the high type, \(144 - 72 = 72\) on the low, **136** on average.

Now hide the types. The menu collapses instantly: the high type looks at the low package and computes \(20 \times 12 - 144 =\) **\(96 > 0\)**. Everyone buys the cheap package. The first-best is **not incentive compatible** under asymmetric information.

So the seller faces two constraints that genuinely bind:

$$
\begin{aligned}
&\text{Participation } \mathrm{IR}_L\text{:} \quad \theta_L\cdot q_L - p_L \ge 0\\
&\qquad \text{(the low type is willing to buy the low package)}\\
&\text{Incentive compatibility } \mathrm{IC}_H\text{:} \quad \theta_H\cdot q_H - p_H \ge \theta_H\cdot q_L - p_L\\
&\qquad \text{(the high type does not want to trade down)}
\end{aligned}
$$

(\(\mathrm{IR}_H\) and \(\mathrm{IC}_L\) can be shown to hold automatically.) At the profit maximum both constraints **bind exactly** — any surplus left beyond them is waste. So \(p_L = 12\cdot q_L\) and \(p_H = 20\cdot q_H - (20 - 12)\cdot q_L\). Substitute into profit:

$$
\text{Profit} = \tfrac{1}{2}\cdot\big[20\cdot q_H - 8\cdot q_L - q_H^{2}/2\big] + \tfrac{1}{2}\cdot\big[12\cdot q_L - q_L^{2}/2\big]
$$

Differentiate in \(q_H\): \(20 - q_H = 0\), so **\(q_H = 20\)** — identical to full information. Differentiate in \(q_L\): \(-8 + 12 - q_L = 0\), so **\(q_L = 4\)** — far below the first-best 12. Then \(p_L = 48\) and \(p_H = 400 - 32 = 368\). Each type's utility from each package:

<table class="pm"><tr><th></th><th>Basic (q=4, p=48)</th><th>Premium (q=20, p=368)</th><th>Buy nothing</th></tr><tr><th>Low type θ=12</th><td class="hl"><span class="p2">48 − 48 = 0</span></td><td><span class="p2">240 − 368 = −128</span></td><td><span class="p2">0</span></td></tr><tr><th>High type θ=20</th><td><span class="p1">80 − 48 = 32</span></td><td class="hl"><span class="p1">400 − 368 = 32</span></td><td><span class="p1">0</span></td></tr></table>

The low type is exactly indifferent about Basic (IR binds); the high type is exactly indifferent between the packages (IC binds); each picks “their own.” Profit: \(48 - 8 = 40\) on the low type, \(368 - 200 = 168\) on the high, **104** on average — 32 below the first-best. That 32 is the **information rent**: the high type would happily pay 400 for Premium, but the seller dares charge only 368, because one cent more and he walks over to the 48-dollar Basic.

Three results fall out of this algebra, and hold in every screening problem:

- **No distortion at the top.** \(q_H = 20\) is the full-information level. Lowering it cannot reduce any rent (the rent comes from imitating the *low* package and has nothing to do with the high one); it would only destroy surplus.
- **Downward distortion at the bottom.** \(q_L\) is pushed from 12 to 4. Degrading Basic costs a little low-type surplus, but **every unit removed cuts the high type's rent by 8** (\(\theta_H - \theta_L\)). The seller trades “earn a bit less on Basic” against “charge a lot more for Premium.”
- **The rent goes to the high type.** \(32 = (\theta_H - \theta_L) \times q_L\). The better the low package, the stronger the temptation to imitate, the larger the rent.

<figure><svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowScrEn" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><text x="320" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The menu in (quality, price) space: two constraints, one distortion, one rent</text><line x1="70" y1="285" x2="520" y2="285" stroke="var(--line)" stroke-width="1.5"/><line x1="70" y1="285" x2="70" y2="30" stroke="var(--line)" stroke-width="1.5"/><text x="520" y="300" text-anchor="end" font-size="11" fill="var(--muted)">Quality q →</text><text x="40" y="160" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 40 160)">Price p ↑</text><line x1="70" y1="285" x2="520" y2="127" stroke="var(--blue)" stroke-width="2"/><text x="526" y="138" font-size="10" fill="var(--blue)">IR_L: u_L = 0</text><line x1="100" y1="285" x2="520" y2="39" stroke="var(--orange)" stroke-width="2"/><text x="526" y="42" font-size="10" fill="var(--orange-ink)">IC_H: u_H = 32</text><line x1="220" y1="250" x2="445" y2="118" stroke="var(--orange)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="452" y="122" font-size="10" fill="var(--orange-ink)">u_H = 96: payoff to imitating</text><path d="M290 307 L152 307" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowScrEn)"/><text x="220" y="323" text-anchor="middle" font-size="10" fill="var(--orange-ink)">Downward distortion: basic quality pushed from 12 to 4</text><line x1="435" y1="65" x2="435" y2="83" stroke="var(--red)" stroke-width="2"/><line x1="431" y1="65" x2="439" y2="65" stroke="var(--red)" stroke-width="2"/><line x1="431" y1="83" x2="439" y2="83" stroke="var(--red)" stroke-width="2"/><text x="427" y="78" text-anchor="end" font-size="10" font-weight="700" fill="var(--red)">Information rent 32</text><circle cx="295" cy="205" r="6" fill="var(--surface-2)" stroke="var(--blue)" stroke-width="2"/><text x="302" y="228" font-size="10" fill="var(--muted)">First-best low package (12, 144)</text><circle cx="445" cy="65" r="6" fill="var(--surface-2)" stroke="var(--blue)" stroke-width="2"/><text x="437" y="58" text-anchor="end" font-size="10" fill="var(--muted)">First-best high package (20, 400)</text><circle cx="145" cy="258" r="7" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/><text x="154" y="270" font-size="11" font-weight="700" fill="var(--ink)">Basic (4, 48)</text><circle cx="445" cy="83" r="7" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/><text x="452" y="96" font-size="11" font-weight="700" fill="var(--ink)">Premium (20, 368)</text></svg><figcaption>Quality on the horizontal axis, price on the vertical. Blue: the low type's participation constraint (u_L = 0); teal: the high type's indifference curve (u_H = 32). The green dots are the optimal menu: Basic slides down the blue line from the first-best (12, 144) to (4, 48); Premium stays at q = 20 but its price drops from 400 to 368 — the red gap is the information rent. The dashed line shows why (12, 144) cannot be sold: imitating the low type would hand the high type 96.</figcaption></figure>

**When does it pay to exclude the low type altogether?** Replace “half and half” with a share \(\lambda\) of high types. The general solution is \(q_L = \theta_L - \lambda/(1 - \lambda)\cdot(\theta_H - \theta_L)\): the low type's value minus the rent his presence creates. Once \(\lambda \ge 0.6\), \(12 - 1.5 \times 8 \le 0\) and **\(q_L\) hits zero: exclude the low type**, sell only \((20, 400)\) to the high type, profit \(0.6 \times 200 = 120\). The more high types, the more it pays to drop small customers rather than leave rents on the table — why some firms “only serve enterprise.” Remember that expression: in [[optimal-auctions|Stage 6.3]] Myerson's **virtual value** is its continuous version, and an optimal auction's reserve price is the very same decision to exclude low types.

### ③ Versioning and “damaged goods”: from third-class carriages to software tiers

The downward distortion of part ② has a plainer name in practice: **versioning** — or, more bluntly, **damaged goods**. Dupuit's roofless carriage is the 1849 edition; here are some twentieth-century ones.

- **The IBM LaserPrinter E (1990)**: hardware nearly identical to the standard model, plus a chip that slowed it from 10 pages per minute to 5, sold cheaper. The “worse” version cost *more* to build. Deneckere and McAfee's 1996 “Damaged Goods” explained it with part ②'s model: the low version need not be cheap to make; it only needs to be *not good enough for the high type*.
- **Airline cabins**: the true cost gap between business and economy is far smaller than the fare gap. The narrow seat, the no-changes rule, boarding last — each is a downward distortion that keeps business travelers from trading down.
- **Software tiers**: Pro lacks SSO and audit logs — features that matter far more to a large company than to an individual, which makes them natural screens.
- **Student discounts**: a student ID is a nearly unforgeable type label that picks out low-value customers without cutting price for anyone else.
- **Coupons** (Salop 1977, “The Noisy Monopolist”): the discount is bought with the time it takes to clip and type codes. Time is dearer for high earners, so they do not bother; those who do are the price-sensitive. The hassle is the screen.
- **Refundable versus non-refundable hotel rates**: fixed plans buy non-refundable; uncertain plans — usually business travelers, not price-sensitive — buy refundable. The type screened is “uncertainty.”

All of these are what [[price-discrimination|Stage 11.3]] treats as **second-degree price discrimination**: the seller cannot price each person individually (first degree) or by observable group (third degree), so she posts a menu and lets people sort themselves.

Isn't deliberately damaging a product a waste? Yes and no. Downward distortion is a genuine deadweight loss. But compared with one high-priced version and nothing else, versioning gives the low type **something to buy at all**; exclusion is the bigger waste. Deneckere and McAfee show damaged goods are often a Pareto improvement: the high type is unaffected, the low type goes from nothing to something, the seller earns more. Before condemning a menu, ask “compared with what?”

### ④ Screening in hiring, lending and investing — and where the ethics draw the line

Menus are not only price tags: any rule that makes different types pay different costs is a screen.

**Hiring: probation and trial projects.** You need an engineer and cannot tell strong from weak. You set a take-home assignment: complete it and get a 10,000 signing bonus and the job. A strong candidate needs 20 hours (time cost 1,000) and passes for sure; a weak one needs 60 hours (cost 3,000) and passes with 40% probability. The weak candidate computes \(0.4 \times 10{,}000 - 3{,}000 = 1{,}000 > 0\) — **he applies anyway**. The screen sorts nobody. Make it harder so the weak pass rate falls to 20%: \(0.2 \times 10{,}000 - 3{,}000 = -1{,}000 < 0\), the weak candidate selects himself out, the strong one still comes (\(10{,}000 - 1{,}000 = 9{,}000\)). **Whether a screen works depends on whether the gap in costs and success rates between the types is large enough** — single-crossing in a hiring context. Probation periods, unpaid internships and marathon interview loops run on this logic — and also screen out strong candidates who cannot afford the cost: those with families, those already employed.

**Lending: the interest rate is a screen that sorts backwards.** Stiglitz and Weiss's 1981 “Credit Rationing in Markets with Imperfect Information” is screening theory's most counter-intuitive application. A bank lends 100. A safe project returns 145 for certain; a risky project returns 240 with probability one-half and nothing otherwise, under limited liability (if it fails, nothing is repaid). At a 45% rate the safe borrower is just willing (\(145 - 145 = 0\)) and the risky one is eager (\(0.5 \times (240 - 145) = 47.5\)). Expected recovery: 145 from the safe type, \(0.5 \times 145 = 72.5\) from the risky; with equal shares, 108.75, a return of 8.75%. The bank wants more and raises the rate to 50%. The safe borrower drops out (\(145 - 150 < 0\)); only risky borrowers remain; expected recovery is \(0.5 \times 150 = 75\), a **return of −25%**. **Raising the price selected out the good customers and kept the bad ones** — the screen points the wrong way. A rational bank therefore stops at 45% even with a queue at the door. That is **credit rationing** — and why a startup cannot borrow its way past a no by offering more interest.

**Investing: a term sheet is a menu.** An investor cannot tell how confident a founder really is about her milestones, so she offers two terms. A: 2 million now at a 10 million post-money valuation (20% dilution). B: 1 million now at 16 million post-money, plus 1.5 million more at the same valuation once a milestone is hit. Hit the milestone and B dilutes about \(6.25\% + 9.4\% \approx 15.6\%\); miss it and the 1.5 million must be raised at a lower valuation — say 5 million post — for total dilution of about 36%. A founder 90% sure computes B as \(0.9 \times 15.6\% + 0.1 \times 36\% \approx 17.7\%\), better than A's 20%, and picks B. A founder 40% sure computes B as \(0.4 \times 15.6\% + 0.6 \times 36\% \approx 28\%\), worse than A, and picks A. **The founder's choice states her honest self-assessment for her** — the investor need not believe the pitch, only watch which sheet gets signed. Tranches, earn-outs and option-pool size work the same way. (Frameworks only — not investment advice.) “Pay-to-pitch” events and steep application fees are screens too, but they sort on “has spare cash” rather than “has a good project” — the wrong dimension.

**The ethical and legal line.** There is a powerful critique of screening, and it deserves its strongest form: **the menu shifts the cost of asymmetric information onto the weaker side.** The low-risk customer cannot buy full insurance; the person who cannot spare the time gets no discount; and when types correlate with race, gender or address, screening and discrimination are a hair apart. The “redlining” banned by the U.S. Fair Housing Act (1968) and Equal Credit Opportunity Act (1974) — refusing loans by neighborhood — is screening on an observable proxy in place of the true type. The economist's reply has two parts: the alternative to a menu is usually not full information but exclusion or a collapsed pool — with no menu, the low-risk customers of part ① get no insurance either; and which dimensions may be used to separate people is a legal and moral choice, on which theory only prices the options. Both replies are true, and neither lets the designer off the hook: **for every screen you build, ask who else it screens out.**

### ⑤ The founder's pricing ladder: how to stack Free, Pro and Enterprise

Carry part ② into a SaaS company. Two kinds of customer: individual developers (\(\theta_L = 12\)) and enterprise teams (\(\theta_H = 20\)), half and half; “quality” is a composite of features and quotas; cost is \(q^{2}/2\).

**The wrong ladder.** You price cost-plus: Pro at \(q = 12\) for 144, Enterprise at \(q = 20\) for 400. Every enterprise customer buys Pro (utility \(96 > 0\)), nobody buys Enterprise, and revenue per customer is 144 instead of the 272 you imagined. Sales will say “enterprise customers think Enterprise is too expensive.” Wrong: **Pro is too good.**

**The right ladder.** Pro at \(q = 4\) for 48, Enterprise at \(q = 20\) for 368. Enterprise customers are indifferent (32 either way); a default recommendation and better support nudge them up. Average revenue per customer: 104. **Pro is deliberately crippled — not because the product manager was lazy, but because \(\mathrm{IC}_H\) demands it** — crippled by exactly the amount needed to keep the enterprise customer from trading down.

What should you cripple? Dimensions **worth a lot to the high type and little to the low type** — each unit removed then costs the least low-type surplus and cuts the most rent:

- **Seats and usage caps**: an individual never needs 50 seats; an enterprise always does.
- **SSO, audit logs, compliance certifications, permissions**: individual developers barely care; enterprise procurement insists. The industry's self-mocking “SSO tax” is simply a name for this rent.
- **SLAs and support response times**: an individual can wait a day; a company cannot.

**Do not** cripple along dimensions both types value equally (an ugly interface, say): that drives both away and barely dents the rent.

**Free** is the version where \(q_L\) is pushed to what people will still use at a price of zero — “exclude the low type” turned into “keep him at zero,” because he brings word of mouth, network effects and future conversion. That is beyond the two-type model; [[behavioral-pricing|Stage 17.5]] treats freemium on its own.

**The decoy tier.** The Economist's old subscription menu — web 59, print 125, print + web 125 — reads two ways. Behaviorally (the decoy effect of [[behavioral-pricing|Stage 17.5]]): the print-only option nobody picks makes print + web look like a bargain by shifting the reference point. In mechanism design: an option nobody picks does nothing, since a rational customer looks only at her own package. Both are right — **the first explains why real people are swayed by options nobody chooses, the second why the menu's skeleton is built the way it is.** Build the skeleton with IR and IC; tune the presentation with reference points and defaults.

One last step links this lesson to the next stage. Your menu is really saying to the customer: “Tell me your type and I will hand you the matching package.” That sentence *is* the **revelation principle** of [[revelation-principle|Stage 5.2]]: any mechanism that separates types through self-selection is equivalent to a direct mechanism that asks for the type and makes truth-telling optimal. Menu = direct mechanism; IC = truth-telling is optimal; information rent = the reward for telling the truth. In [[optimal-auctions|Stage 6.3]] you will find that Myerson's 1981 optimal auction runs on exactly this derivation: the bidder's type is her valuation, the auction is a menu in which a higher bid buys a higher probability of winning, and the reserve price is the exclusion of low types.

### ⑥ When screening fails: competition, collusion, borrowed student IDs and AI

A menu works only in a particular kind of world. Five things break it.

**Single-crossing fails.** If the two types feel the same about “quality” and differ only in wallet size, degrading the low package hurts both equally and sorts nobody. When higher interest rates attract *worse* borrowers (part ④), the screen sorts in reverse. Before designing, ask: **along the dimension I am about to degrade, do the two types truly care differently?**

**Competitors can cream-skim.** Whenever others can also post menus, any pooled contract loses its good types, and even separation sometimes collapses (part ①). The monopolist's menu is stable only because nobody can undercut it: a firm with pricing power keeps the rent, a competitive industry hands it back — which is why the price discrimination of [[price-discrimination|Stage 11.3]] presupposes market power.

**Screens can be colluded around or bought.** Student IDs are borrowed, promo codes circulate on forums, take-home answers get copied. Every screen assumes types are hard to fake; once faking costs less than the rent, the screen is dead. The AI era sharpens this: **hassle costs collapse to almost nothing** — a script tries every promo code in a second and completes every take-home. Salop-style “screen by hassle” is losing its physical basis; [[founder-strategy-ai|Stage 19.6]] asks what founders do after asymmetric information collapses.

**But AI also makes screening finer than ever.** A platform that knows your browsing, device and time of day can post a different menu for each person, pushing second-degree discrimination toward the personalized pricing of [[dynamic-pricing|Stage 17.2]] — close to first degree, rents shrinking toward zero, all surplus flowing to the designer. Theory calls it efficiency; the public calls it gouging by algorithm. Which is right depends on where the law draws the line.

**Real people do not choose by the menu's logic.** Part ② assumed customers compute \(\theta\cdot q - p\) and pick the maximum; real people are pulled by defaults, anchors and a taste for “the middle one” ([[behavioral-pricing|Stage 17.5]]). The rational menu is a skeleton; real take-up must be measured with the experiments of [[experiments-ab|Stage 16.4]]. And once you know people will systematically choose wrong, “letting them choose” is no longer neutral.

Together, the six pieces teach one sentence: **when you do not know who you are dealing with, do not ask — post a menu. But every menu has a price — a rent to the high type, a distortion on the low — and that is the price of asymmetric information itself.**

## @analogy
Imagine you open a barbershop at the gate of an apartment complex. Two kinds of customer walk in: commuters in a hurry who want a tidy cut, and fastidious types who want color and texture and will pay for it. You cannot tell them apart — everyone who sits down says “just a trim.”

You cannot ask, but you can pin up a price list: **“Quick cut, 20 — ten minutes, no wash, no styling. Full cut, 120 — wash, conditioning, styling, hot towel.”** Then you step back. The commuter picks the quick cut. The fastidious customer decides the quick cut is too rough and picks the full one. Nobody said a word, but each choice told the truth. That is screening.

Notice two details. First, the quick cut is **deliberately rough**: a quick wash would cost you under five dollars, but you refuse, because the moment the quick cut is “too good” the fastidious customer thinks “20 isn't bad, actually,” and your 120-dollar business is gone. The roughness is exactly as much as it takes to keep him from trading down — downward distortion. Second, you wanted 150 for the full cut but dare not ask it, because at 150 he would try the quick cut. The 30 you leave him is his reward for knowing who he is when you do not — the information rent.

Open a second barbershop next door and everything changes: it offers “quick cut with wash, 30” and takes all your commuters. That is cream-skimming — your price list holds only while nobody can undercut it. And the day an app lets everyone find the cheapest quick cut in town with one tap, your roughness stops being a screen. It is just roughness.

## @misconceptions
- **“Screening is just signaling under another name.”** — They share the single-crossing condition, but **who moves first** is reversed: in signaling the informed party takes a costly action (earning a degree); in screening the uninformed party posts a menu and lets the informed party self-select (high versus low deductibles). Different designers, different equilibrium properties too: signaling games are plagued by multiple equilibria, while a screening menu is a well-posed optimization problem — one that, under competition, may have no equilibrium at all.
- **“The premium product is where the profit is, so make it as good and as expensive as possible.”** — The premium *quality* should indeed not be cut (no distortion at the top), but the premium *price* is not free: incentive compatibility caps it at \(p_H = \theta_H\cdot q_H - (\theta_H - \theta_L)\cdot q_L\). The real lever is the low tier: make Basic a little worse and you can charge more for Premium. In this lesson's example, pushing \(q_L\) from 12 to 4 raises profit from 88 to 104.
- **“Deliberately damaging a product is waste and should be banned.”** — Downward distortion is a deadweight loss, but ask “compared with what?” Against selling a single high-priced version, a damaged low version turns the low type from “cannot buy” into “can buy,” which is often a Pareto improvement (Deneckere–McAfee 1996). Banning versioning is more likely to produce exclusion than universal access to the premium good.
- **“Higher interest rates mean higher returns for the bank.”** — Stiglitz and Weiss (1981) showed that the interest rate is a screen that sorts backwards: safe borrowers are the first to leave as rates rise, and those who stay are gamblers protected by limited liability. In this lesson's example, raising the rate from 45% to 50% turns the bank's expected return from +8.75% into −25%. That is credit rationing: a rational bank would rather limit quantity than raise price.
- **“An option nobody picks is redundant.”** — In the rational model, yes: a rational customer looks only at her own package. But behavioral evidence shows that an unchosen “decoy” shifts real people's reference points and lifts the appeal of the middle option. Each lens explains half: IR and IC determine the menu's skeleton; reference points and defaults determine its presentation. A designer needs both — and should admit that the first gives estimates for rational agents, while real take-up must be measured.

## @quiz
1. In the Rothschild–Stiglitz competitive insurance market, why can “one full-coverage policy for everyone, priced at the average risk” never be an equilibrium?
   - [ ] Because high-risk customers will not buy it — the premium exceeds their expected loss
   - [x] Because a rival can offer a policy that pays somewhat less and costs much less, attracting only the low-risk customers and leaving the pooled policy with high-risks and losses
   - [ ] Because regulators prohibit pricing at the average risk
   - [ ] Because low-risk customers do not need insurance at all
   > This is **cream-skimming**. The pooled policy makes low-risks subsidize high-risks; a cheaper partial-coverage policy is more attractive to the low-risk (who needs less coverage) and less attractive to the high-risk, so the low-risks leave, and the pooled policy charges the average but pays out at the high rate — a loss on every contract. Option A is backwards: the high-risk customer loves the pooled policy, since he is being subsidized.

2. Two customer types, half and half, with \(\theta_H = 20\), \(\theta_L = 12\), cost \(q^{2}/2\) and utility \(\theta\cdot q - p\). In the profit-maximizing menu, what are the low tier's quality \(q_L\) and the high type's information rent?
   - [ ] \(q_L = 12\), rent 0
   - [ ] \(q_L = 12\), rent 96
   - [x] \(q_L = 4\), rent 32
   - [ ] \(q_L = 0\), rent 0
   > With \(\mathrm{IR}_L\) and \(\mathrm{IC}_H\) binding, the first-order condition in \(q_L\) is \(-(\theta_H - \theta_L)\cdot\lambda + (1 - \lambda)(\theta_L - q_L) = 0\); at \(\lambda = \tfrac{1}{2}\) this gives \(q_L = 12 - 8 =\) **4**, and the rent is \((\theta_H - \theta_L)\cdot q_L = 8 \times 4 =\) **32**. \(q_L = 12\) is the full-information answer, which with hidden types sends the high type to the low package (he would pocket 96); \(q_L = 0\) is exclusion, optimal only when \(\lambda \ge 0.6\).

3. Which statement best captures “no distortion at the top”?
   - [x] The high type's quality should equal its full-information level, because cutting it reduces no rent and only destroys surplus
   - [ ] The high type's price should equal its full-information level, because high types have the most money
   - [ ] The high type should not be served, because his rent is too expensive
   - [ ] The high type's quality should exceed its full-information level, to widen the gap with the low tier
   > The information rent comes from the high type's option to **imitate the low type**; it depends only on the low package \((q_L, p_L)\), not on the high quality. So lowering \(q_H\) buys nothing, and the seller sets it where marginal value equals marginal cost, exactly as under full information. The high **price**, by contrast, must sit below its full-information level (368 rather than 400 here) — that gap is the rent.

4. A bank lends 100. Safe borrowers return 145 for certain; risky borrowers return 240 with probability one-half and nothing otherwise, with limited liability. What happens to the bank's expected return when the interest rate rises from 45% to 50%?
   - [ ] It rises, because each loan earns more interest
   - [ ] It stays the same, because both borrower types remain
   - [x] It falls, because safe borrowers drop out, only risky ones remain, and expected recovery falls from 108.75 to 75
   - [ ] It depends on the central bank's policy rate
   > At 45% the safe borrower is just willing (\(145 - 145 = 0\)); with equal shares the bank expects \((145 + 72.5)/2 = 108.75\). At 50% the safe borrower exits (\(145 < 150\)); only the risky remain and expected recovery is \(0.5 \times 150 = 75\) — the return goes from +8.75% to −25%. This is Stiglitz–Weiss (1981) **credit rationing**: the rate is a screen that sorts backwards, so a rational bank stops at some rate and limits quantity instead.

5. A SaaS company makes its Pro tier almost as good as Enterprise but much cheaper, and every enterprise customer buys Pro. In this lesson's language, what went wrong?
   - [ ] Enterprise is overpriced, violating the enterprise customer's participation constraint
   - [x] Pro is too good, violating the enterprise customer's incentive-compatibility constraint — it gives him more utility than Enterprise does
   - [ ] The two types have identical valuations, so they cannot be separated
   - [ ] The company should drop Enterprise and sell only Pro
   > \(\mathrm{IC}_H\) requires \(\theta_H\cdot q_H - p_H \ge \theta_H\cdot q_L - p_L\). A Pro tier that is “too good” (\(q_L\) too high or \(p_L\) too low) makes the right side exceed the left, and enterprise customers rationally trade down. The fix is not to cut the Enterprise price but to **degrade Pro** — remove what enterprises value and individuals do not (SSO, audit logs, seat counts) until IC binds again.

## @further
- [Nobel Prize in Economic Sciences 2001 — official summary: Akerlof, Spence and Stiglitz on markets with asymmetric information](https://www.nobelprize.org/prizes/economic-sciences/2001/summary/)
- [Joseph Stiglitz, Nobel lecture “Information and the Change in the Paradigm in Economics” — a first-hand account of screening, credit rationing and insurance markets](https://www.nobelprize.org/prizes/economic-sciences/2001/stiglitz/lecture/)
- [Mussa & Rosen (1978), “Monopoly and Product Quality,” Journal of Economic Theory — the original quality-menu model](https://doi.org/10.1016/0022-0531(78)90085-6)
- [Maskin & Riley (1984), “Monopoly with Incomplete Information,” RAND Journal of Economics — the general theory of nonlinear pricing and quantity menus](https://www.jstor.org/stable/2555674)
- [Shapiro & Varian (1998), “Versioning: The Smart Way to Sell Information,” Harvard Business Review — the classic practitioner's guide to versioning](https://hbr.org/1998/11/versioning-the-smart-way-to-sell-information)
