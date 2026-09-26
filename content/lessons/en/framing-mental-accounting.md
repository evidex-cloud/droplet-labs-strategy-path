---
id: framing-mental-accounting
prereqs: prospect-theory
demo: framing-studio
---

# Framing & Mental Accounting: How You Say It Matters

## @hook
“200 people will be saved” and “400 people will die” describe the same outcome, yet most people play safe under the first wording and gamble under the second. A “cash discount” and a “credit-card surcharge” are the same price list, yet customers react to them completely differently. Someone who loses a $10 bill still buys the theater ticket; someone who loses the $10 ticket refuses to buy another. None of this should happen to a rational agent — money is money, outcomes are outcomes, and wording should not change choices. But in a real human mind **every outcome is placed in a frame and every dollar is booked to an account**; frame and account fix the reference point, the reference point decides whether something is a gain or a loss, and [[prospect-theory|Stage 8.2]] already told you that losses hurt more than twice as much as gains please. This lesson works out the mechanics of framing and mental accounting, shows how they become levers in pricing and product design — and draws the line between helping people see a choice clearly and manipulating them.

## @intuition
In 1981 Tversky and Kahneman published “The Framing of Decisions and the Psychology of Choice” in Science. It contained a problem replicated for four decades since. An unusual Asian disease is expected to kill 600 people. Two programs:

- **Program A**: 200 people will be saved for sure.
- **Program B**: a one-third chance that all 600 are saved, a two-thirds chance that nobody is saved.

Roughly 72% chose A — the safe option. Then a different group got the same problem in different words:

- **Program C**: 400 people will die for sure.
- **Program D**: a one-third chance that nobody dies, a two-thirds chance that all 600 die.

Roughly 78% chose D — the gamble. But A and C are the same thing (\(200 \text{ saved} = 400 \text{ dead}\)), and so are B and D. **Change the wording and the majority flips.** That is a framing effect: the outcomes did not change, the frame did, and the choice followed the frame.

This is not stupidity. You met prospect theory in [[prospect-theory|Stage 8.2]]: people evaluate **gains and losses relative to a reference point**, not final states; the value function is concave for gains (a sure gain beats a gamble of equal expectation) and convex for losses (facing a sure loss, people gamble to get back to zero). “200 saved” puts the reference point at “all 600 dead,” so everything is a gain and people play safe. “400 die” puts it at “nobody dies,” so everything is a loss and people gamble. **Framing is prospect theory projected onto language.**

Mental accounting is the other face of the same coin. To a rational agent money is **fungible** — a dollar is a dollar wherever it came from. But in 1985 Richard Thaler pointed out that real people sort money into mental accounts: salary, bonus, the vacation budget, the college fund, “house money” won at the casino. **The account sets the reference point, the reference point sets gain or loss, and gain or loss sets the choice.** So the person who lost a $10 bill still buys the ticket — bill and ticket live in different accounts — while the one who lost the ticket does not: “$20 for this play” is too much for the theater account. A bonus becomes a big purchase; a raise of the same size disappears into everyday spending.

For founders this matters directly: **you build frames and accounts for your customers every day.** “$10 a month” or “$120 a year,” “save 20% with annual” or “monthly costs 25% more,” fees bundled or itemized — same economic fact, different frame, and conversion and retention can differ by a wide margin. This is the foundation of behavioral pricing in [[behavioral-pricing|Stage 17.5]] and the start of choice architecture in [[nudges|Stage 9.4]]. It also puts you at the edge of a line: helping people see what they want on one side, exploiting their biases on the other. Regulators call the second side “dark patterns,” and the end of this lesson takes that line seriously.

**In this lesson we break it into six pieces:**

- **① Framing effects: the Asian disease problem and the violated axiom of invariance**
- **② Mental accounting: money is not fungible in the mind**
- **③ Transaction utility and pricing: beer on the beach, sunk costs and the pain of paying**
- **④ Choice architecture through framing: defaults, partitioning, bundling, discounts and decoys**
- **⑤ Founder applications: the same $120-a-year product, said four ways**
- **⑥ Honest limits: experts learn, accounts are useful, and where manipulation begins**

## @mechanics
### ① Framing effects: the Asian disease problem and the violated axiom of invariance

Let's run the Asian disease problem through the value function of [[prospect-theory|Stage 8.2]], with the Tversky–Kahneman 1992 estimates: gains \(v(x) = x^{0.88}\), losses \(v(-x) = -2.25 \cdot x^{0.88}\) (probability weighting is skipped here; it does not change the conclusion).

**Gain frame** (reference point = all 600 die):
- Program A: \(v(200) = 200^{0.88} \approx \mathbf{105.9}\)
- Program B: \((1/3) \cdot v(600) = (1/3) \cdot 278.5 \approx \mathbf{92.8}\)
- \(105.9 > 92.8\), choose A. Concavity in gains makes “200 for sure” beat a gamble with the same expected count.

**Loss frame** (reference point = nobody dies):
- Program C: \(v(-400) = -2.25 \cdot 400^{0.88} \approx \mathbf{-438.5}\)
- Program D: \((2/3) \cdot v(-600) = (2/3) \cdot (-626.5) \approx \mathbf{-417.7}\)
- \(-417.7 > -438.5\), choose D. Convexity in losses makes “gamble and maybe nobody dies” beat a sure loss of 400.

Same outcomes; **move the reference point and the curvature switches sides, and the choice flips**. The figure draws both steps on one value function:

<figure><svg viewBox="0 0 640 370" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="20" y="18" text-anchor="start" font-size="13" font-weight="700" fill="var(--ink)">One value function, two reference points: why the Asian disease problem flips</text><line x1="40" y1="120" x2="610" y2="120" stroke="var(--line)" stroke-width="1.5"/><line x1="320" y1="20" x2="320" y2="350" stroke="var(--line)" stroke-width="1.5"/><text x="606" y="136" text-anchor="end" font-size="11" fill="var(--muted)">lives relative to reference →</text><text x="334" y="32" text-anchor="start" font-size="11" fill="var(--muted)">subjective value v</text><polyline points="60,339 82,323 103,307 125,290 147,273 168,256 190,239 212,221 233,203 255,185 277,165 298,145 320,120 342,109 363,100 385,91 407,83 428,75 450,67 472,59 493,52 515,44 537,37 558,30 580,23" fill="none" stroke="var(--orange)" stroke-width="2.5"/><line x1="320" y1="120" x2="580" y2="22.5" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="320" y1="120" x2="60" y2="339.3" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="406.7" y1="120" x2="406.7" y2="82.9" stroke="var(--line)" stroke-width="1" stroke-dasharray="2 3"/><circle cx="406.7" cy="82.9" r="6" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/><circle cx="406.7" cy="87.5" r="4" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.5"/><text x="406.7" y="134" text-anchor="middle" font-size="10.5" fill="var(--muted)">+200</text><text x="418" y="72" text-anchor="start" font-size="11" font-weight="700" fill="var(--green)">A: 200 saved for sure → v = 105.9</text><text x="418" y="99" text-anchor="start" font-size="10.5" fill="var(--blue)">B: 1/3 chance of 600 → expected v = 92.8</text><text x="580" y="16" text-anchor="end" font-size="10" fill="var(--muted)">v(600) = 278.5</text><line x1="146.7" y1="120" x2="146.7" y2="273.5" stroke="var(--line)" stroke-width="1" stroke-dasharray="2 3"/><circle cx="146.7" cy="273.5" r="6" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><circle cx="146.7" cy="266.2" r="4" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.5"/><text x="146.7" y="110" text-anchor="middle" font-size="10.5" fill="var(--muted)">−400</text><text x="158" y="292" text-anchor="start" font-size="11" font-weight="700" fill="var(--red)">C: 400 die for sure → v = −438.5</text><text x="158" y="262" text-anchor="start" font-size="10.5" fill="var(--blue)">D: 2/3 chance 600 die → expected v = −417.7</text><text x="62" y="356" text-anchor="start" font-size="10" fill="var(--muted)">v(−600) = −626.5</text><text x="44" y="56" text-anchor="start" font-size="10.5" fill="var(--ink)">Gains concave: the sure win is sweeter</text><text x="44" y="72" text-anchor="start" font-size="10.5" fill="var(--ink)">Losses convex: the sure loss hurts more</text></svg><figcaption>Orange is the prospect-theory value function (α = β = 0.88, λ = 2.25); dashed blue lines are the gambles' expected-value chords. On the right the point for 200 saved sits above the chord, so the sure Program A wins; on the left the point for 400 dead sits below it, so the gamble D wins. Same outcomes — only the reference point moved.</figcaption></figure>

The experiment shook economics because it violates a basic axiom of expected-utility theory, **invariance**: the same outcomes should be preferred the same way however they are described. It is so obvious that von Neumann and Morgenstern never listed it — and people fail even that.

Later work sorted framing effects into three types (Levin, Schneider and Gaeth 1998):

- **Risky-choice framing**: the Asian disease problem — the same gamble described as gains or losses flips risk attitudes.
- **Attribute framing**: Levin and Gaeth (1988) had people rate ground beef; “75% lean” scored clearly higher than “25% fat,” for the same meat.
- **Goal framing**: Rothman and Salovey (1997), reviewing health communication, found that gain frames work better for **prevention** behaviors (sunscreen, exercise) and loss frames for **detection** behaviors (screening) — a screening test carries its own risk of bad news, and a loss frame pushes people toward “gamble and get checked.”

**First, the strongest case for the rational reader.** Sher and McKenzie (2006) argued that **the speaker's choice of frame is itself information.** Someone who says “half full” more likely watched the glass filled; “half empty,” drained. The listener infers the speaker's reference point and adjusts — rational Bayesian inference, the linguistic cousin of cheap talk in [[cheap-talk|Stage 4.4]]. This “information leakage” explains part of the literature, but not the Asian disease problem: both groups read the same neutral text, there was no attitude to infer, and the flip happened anyway. The honest conclusion: **frames both carry information and directly distort evaluation; the mix depends on the setting.**

### ② Mental accounting: money is not fungible in the mind

Thaler published “Mental Accounting and Consumer Choice” in Marketing Science in 1985 and summed up the evidence in “Mental Accounting Matters” in 1999. The core observation: **people label money, put it in separate accounts, and decide within accounts rather than across them.** That violates the fungibility of money.

**The lost bill and the lost ticket.** The same 1981 paper had another problem. On your way to a $10 play you discover you have lost a $10 bill: do you still buy a ticket? 88% said yes. You have already bought the $10 ticket and discover you have lost it: do you pay $10 for another? Only 46% said yes. **In both cases your wealth is down $10 and the play costs another $10.** The difference is the account: a lost bill hits the “cash” account; a lost ticket means the theater account already shows −10, and buying again makes this a −20 evening — over budget.

**House money.** Thaler and Johnson (1990, Management Science) found that people who had just won were more willing to accept a subsequent gamble — winnings sit in a separate “house money” account, and losing them “doesn't count.” People who had just lost were also unusually willing to gamble if the bet offered a chance to **break even**. Together they are the prototype of the retail investor who doubles down after a win and refuses to sell a loser.

**Salary versus bonus.** In 1990 Thaler proposed at least three large accounts: **current income** (easiest to spend), **current assets** (touching them needs a reason), and **future income** (almost never spent). The same $5,000 is mostly spent within months as a bonus and mostly saved as an inheritance. Thaler also observed that **small windfalls are spent almost entirely while large ones are mostly saved** — the opposite of the life-cycle prediction that a one-time windfall should be spread thinly over life while a permanent raise is spent almost in full.

**Budgeting by category.** Households split money into “groceries,” “fun,” and so on. The upside is self-control — a homemade restraint on present bias ([[present-bias|Stage 8.5]]). The downside is that accounts do not flow into each other: when the fun budget is gone, people skip a film they want despite money in savings; when $800 of travel budget is left, they buy things they do not need at the airport (Heath and Soll 1996).

**Hedonic editing: how to open and close accounts.** If outcomes are booked to accounts, people will book them the way that feels best. Thaler (1985) derived four rules from the value function. Let's compute each with \(\alpha = \beta = 0.88\) and \(\lambda = 2.25\) (units are arbitrary; only ratios matter):

- **Segregate gains**: +50 and +30 separately, \(v(50) + v(30) \approx 31.3 + 20.0 = \mathbf{51.2}\); combined as +80, \(v(80) \approx \mathbf{47.3}\). Separate feels better — gains are concave, so the second sum counted “from zero” is worth more than the same sum stacked on 50. Hence gifts wrapped separately and “one more thing.”
- **Integrate losses**: −50 and −30 separately, \(-2.25 \cdot (31.3 + 20.0) \approx \mathbf{-115.2}\); combined as −80, \(-2.25 \cdot 47.3 \approx \mathbf{-106.4}\). Combined hurts less — losses are convex, so a second cut on top of the first hurts less than a fresh one. Hence the parking space that is easy to add to a house purchase, and bad news delivered in one meeting.
- **Cancel a small loss against a larger gain**: +50 and −20 separately, \(31.3 - 2.25 \cdot 13.96 \approx \mathbf{-0.1}\) (they nearly cancel, because the loss is amplified 2.25 times); combined as +30, \(v(30) \approx \mathbf{20.0}\). Integration is far better. Hence tax withheld on the payslip feels better than gross pay followed by a check.
- **The “silver lining”: segregate a small gain from a large loss**: −50 and +20 separately, \(-70.4 + 13.96 \approx \mathbf{-56.4}\); combined as −30, \(v(-30) \approx \mathbf{-44.9}\). Notice: **with these parameters, integration still wins.** The rule holds only when the loss curve is flat enough at large magnitudes (\(\beta\) well below 1) or \(\lambda\) is not too large; with the 1992 parameters it fails, and only around \(\beta \approx 0.5\) does segregation win. The demo's third tab lets you find the boundary. **The first two editing rules follow from curvature alone; the last two depend on parameters.**

### ③ Transaction utility and pricing: beer on the beach, sunk costs and the pain of paying

Thaler (1985) split the utility of a purchase into **acquisition utility** (what the thing is worth to me, minus what I paid) and **transaction utility** (the gap between what I paid and the reference price I think it “should” cost). The first is standard economics; the second explains a long list of things standard economics cannot.

**Beer on the beach.** You are on a hot beach; a friend offers to fetch your favorite beer from the only place nearby and asks the most you would pay. One group is told the beer comes from a fancy resort hotel, the other from a run-down grocery store — the same bottle, drunk on the same beach. Thaler's 1985 survey found median willingness to pay of **$2.65** for the hotel and **$1.50** for the store. The gap is transaction utility, not acquisition utility: $2.65 at a grocery store feels like a rip-off, at a resort it feels normal. **The reference price comes from the setting, not the product** — which is why $6 coffee causes no protest at an airport and why Starbucks spends so much on interiors.

**The feeling of a bargain is itself a product.** Positive transaction utility — paying less than the reference price — is the thrill of a deal, needed or not; “was $99, now $59” sells those $40, and whether the “was” price ever existed is a perennial subject of advertising enforcement. Negative transaction utility works too: feeling gouged makes people walk away from trades with clearly positive acquisition utility — you stay thirsty rather than pay $6 for airport water.

**The sunk-cost fallacy: an account that was never closed.** Arkes and Blumer (1985) ran two classic experiments. First, season-ticket buyers at the Ohio University theater were randomly charged the full $15, $2 off, or $7 off; in the first half of the season the full-price group attended noticeably more plays, although the money was sunk. Second, you have paid $100 for a Michigan ski trip and $50 for a Wisconsin trip you would enjoy more, then discover both fall on the same weekend and neither is refundable. More than half chose Michigan — although both sums are gone and only the fun still varies. **The mental-accounting reading: the “Michigan: −100” account closes at a loss if you stay home, and closes as “converted into a ski trip” if you go.** Closing an account in the red hurts \(\lambda\) times as much as a gain feels good. Thaler's 1980 version: a $40 basketball ticket, a blizzard, and the fan drives anyway — but with a free ticket he would have stayed home.

**The pain of paying and decoupling.** Prelec and Loewenstein's 1998 paper “The Red and the Black” introduced the “pain of paying”: the moment of payment is itself a disutility, and **the closer payment and consumption are in time, the more the pain spoils the enjoyment.** A family of product designs follows:

- **Prepayment** (package vacations, gym memberships): the pain is taken once, up front, and consumption afterward feels “as if free” — why all-inclusive resorts relax people more than pay-per-item ones.
- **Credit cards**: payment moves a month away and is folded into one statement (integrating losses!). Prelec and Simester (2001) found that bidders using a credit card offered roughly twice as much for the same basketball tickets as bidders using cash.
- **Subscriptions**: the charge is automatic, so you never “actively pay” — the core lever of the subscription economy, and why the pain returns in full at the moment you try to cancel ([[behavioral-pricing|Stage 17.5]]).
- **Metered pricing** (a running taxi meter) is the opposite: every minute reminds you money is draining away. Uber's up-front fare removes one layer of pain ([[platforms-as-designers|Stage 7.5]]).

### ④ Choice architecture through framing: defaults, partitioning, bundling, discounts and decoys

[[nudges|Stage 9.4]] covers Thaler and Sunstein's Nudge (2008). Here are the levers framing and mental accounting generate directly — each “the same numbers, said two ways”:

**Partitioning (“pennies a day”).** Gourville (1998) found that describing $365 a year as “less than a dollar a day” makes people compare it with a cup of coffee and judge it far cheaper. Charities, insurers and subscriptions almost all use this frame. The reverse works too: a $12 daily lunch described as “over $4,000 a year” suddenly feels expensive — the reverse partitioning savings apps use.

**Bundling versus itemizing (“drip pricing”).** A flight at $800 all-in versus $650 fare + $90 taxes + $60 baggage — same total. The first is one loss, the second three; by the integrate-losses rule the bundle hurts less. But itemizing does something else: **the $650 you saw first becomes the anchor**, you have already “bought” in your head, and each later fee is added to an account already open. That is drip pricing. It raises short-run conversion, but the U.S. Federal Trade Commission's 2022 report “Bringing Dark Patterns to Light” lists it as a canonical deceptive design, and several countries now require the first price shown to be the full one. **Bundling is honest hedonic editing; dripping is anchoring used to deceive. The difference is whether the first number the customer sees is the number they will pay.**

**Discount versus surcharge.** An item costs $100 by cash and $103 by card. Call it a “3% cash discount” or a “3% card surcharge” — identical numbers, but the first is a forgone gain and the second an incurred loss, and at \(\lambda \approx 2.25\) the surcharge hurts more than twice as much. The U.S. Cash Discount Act of 1981 came straight out of this game: the credit-card industry lobbied Congress to **permit cash discounts and prohibit card surcharges** — it understood before the economists did which frame was harmful. The fight reached the Supreme Court in 2017 (Expressions Hair Design v. Schneiderman).

**Defaults.** The default is the strongest frame: it makes “do nothing” the reference point, so changing it becomes an action you own. Organ-donor registration differs by tens of percentage points between opt-in and opt-out countries — the opening story of [[nudges|Stage 9.4]]. Defaulting to annual or monthly billing is the same mechanism.

**Decoys and the compromise effect.** Simonson (1989) showed that adding a more extreme third option raises the share choosing the middle one. The Economist example: offered “web-only $59” and “web + print $125,” most take web-only; add a plainly worse “print-only $125” and most switch to “web + print.” The decoy changes no option's attributes; it changes **the reference point and the comparison frame** ([[behavioral-pricing|Stage 17.5]] applies it to subscription tiers).

**Cash-back versus price cut.** A $1,000 price with $100 cash-back and a straight $900 price cost the same, but cash-back books the $100 as a separate gain and keeps $1,000 as the reference price for the next promotion — which is why manufacturers mail rebates rather than lower the sticker.

**The regulator's view.** The FTC's 2022 report groups dark patterns into four families: misleading design, hidden information (drip pricing, buried cancellation), inducing unintended purchases (pre-checked add-ons, “confirmshaming”), and undermining privacy choices. The test is **not “did you use a frame”** — every presentation has one — but **whether the frame creates a false belief, or makes it hard for people to do what they were trying to do.**

### ⑤ Founder applications: the same $120-a-year product, said four ways

Put the mechanisms into a product: a SaaS tool at $120 a year. The four pricing-page versions below state the same economic fact, but the predicted **ordering** of conversion differs. (The ordering is an illustration derived from the mechanisms, **not** measured data; real effect sizes must come from the A/B tests of [[experiments-ab|Stage 16.4]] — which is why every multiplier in the demo is labeled “illustrative.”)

- **Version A (raw)**: “$120/year.” One large number, all of it a loss.
- **Version B (partitioned)**: “$10 a month, billed annually.” Twelve times smaller, compared with everyday subscriptions — the pennies-a-day mechanism. Expected to beat A.
- **Version C (partitioned + discount frame)**: “$12.50 monthly, or $10/month billed annually — save 20%.” Annual is framed as a gain (you save $30) and the monthly price becomes the reference. Expected to beat B, especially at pushing people toward annual.
- **Version D (partitioned + surcharge frame)**: “$10/month billed annually; monthly costs 25% more.” Numerically identical to C, but monthly is framed as a loss. Expected: perhaps a higher annual share, but **lower total conversion**.

The predicted ordering is roughly **\(C > B > A\)**, with D possibly winning on annual share and losing on total conversion. None of the four contains a false statement; only the reference points differ. That is where the line runs: **C helps the customer see a real saving. If the “$12.50 monthly” in C was never a price anyone paid, invented only to manufacture a discount, C has crossed the line.**

More frames and accounts founders face every day:

**Cancellation and the pain of paying.** “Confirm deletion of all 3 years of your data” frames cancellation as a large loss; “We'll keep your data for 30 days” frames it as a reversible pause. The first retains more in the short run but is confirmshaming, paid for later in word of mouth and regulatory risk; the second retains slightly less, but those who leave are far more likely to return.

**Benevolent mental accounts in savings products.** Round-up investing apps such as Acorns open a new account for the user: the $3.60 coffee rounds to $4.00 and the $0.40 goes to investments, booked as “change I already spent” rather than “savings,” so it does not hurt. It exploits non-fungibility in the service of a goal the user wants and cannot reach alone — the commitment device of [[present-bias|Stage 8.5]].

**Framing employee pay.** $300,000 a year, or $270,000 plus a $30,000 bonus — same total. By the segregate-gains rule the second feels better on bonus day, but it also lowers the reference point for base salary, and with it next year's negotiating anchor. Equity is yet another account — employees value options with a “lottery ticket” account rather than a “salary” account, which is both the source of their motivating power and why they are so often mis-valued ([[startup-equity|Stage 10.5]]).

**Investor updates.** “Segregate gains, integrate losses” is a natural communication strategy: good news item by item, bad news together in one clear paragraph. But integrating losses is meant to reduce the reader's pain, not to make the bad news **invisible** — “we faced some headwinds” with no numbers is where hedonic editing slides into concealment.

**Concessions in negotiation.** In the bargaining of [[bargaining|Stage 2.5]], a concession from $1 million to $900,000 lands harder as two steps of $50,000 than as one of $100,000 (segregate gains); whatever you must give up is best settled in one round (integrate losses). Concede in small steps, state demands at once — hedonic editing at the table.

### ⑥ Honest limits: experts learn, accounts are useful, and where manipulation begins

After so many “levers,” the boundaries of the evidence and of ethics have to be drawn.

**Framing effects shrink with experience, stakes and deliberation — first, the strongest version of that view.** List (2003, Quarterly Journal of Economics) found the endowment effect of [[prospect-theory|Stage 8.2]] strong among novice sports-memorabilia traders and nearly gone among experienced dealers: **market experience eliminates anomalies**, one of the Chicago school's sharpest criticisms of behavioral economics ([[chicago-vs-thaler|Stage 13.4]]). Professional buyers are less sensitive to “discount versus surcharge” than retail customers, and writing down reasons before choosing weakens framing. So **in expert-versus-expert, high-stakes, repeated-trade settings, do not expect framing to hold up your business model.**

But be clear about what does not go away. The Asian disease effect is one of the **best-replicated results in behavioral economics** — the 2018 Many Labs 2 project reproduced it across dozens of countries. One-shot, low-stakes consumer decisions in unfamiliar settings — most e-commerce and subscription conversion moments — are exactly where framing is strongest. [[replication-limits|Stage 9.5]] covers the replication crisis; its conclusion applies here: **the classic effects stand, their sizes vary by setting, and any effect size from a single paper must be re-measured in your own product.**

**Mental accounting is not just a bias; it is a tool.** Thaler has always insisted on this: labeling money is the cheapest self-control device ordinary people have against present bias ([[present-bias|Stage 8.5]]). “The college fund is untouchable” is irrational, and it has made generations of families actually save. A rational agent needs no accounts; a real person needs them precisely because she has a self-control problem. Designing accounts for users can be **helping them reach goals they hold themselves** — the test is whether the account serves a goal the user endorses on reflection, or only your conversion rate.

**Where the red line is.** The distinction that keeps recurring can be written as an operational standard, consistent with the FTC's 2022 report and Sunstein's 2016 essay “Fifty Shades of Manipulation”:

- **Helping people see**: the frame changes the presentation, not the facts; the information is true under any frame (“annual really saves $30”); on reflection the user does not regret the choice.
- **Manipulation**: the frame only works if the user **does not look closely**, **does not do the arithmetic**, or **is pushed by emotion**; once they see clearly, they would choose differently and feel used (drip pricing, fictitious “was” prices, buried cancellation, confirmshaming).

A practical self-test: **if you printed the mechanism next to your pricing page — “we show the annual fee monthly because it looks cheaper” — would users find you candid, or feel played?** The first is a nudge; the second is a dark pattern.

**The AI-era twist.** Every frame above is one frame for everyone. When recommender systems and language models can generate a **personalized frame for each user in real time** — a surcharge for the loss-sensitive, a countdown for the impulsive — framing becomes a precision instrument aimed at individuals. [[ai-debias-hypernudge|Stage 19.5]] calls this the hypernudge and discusses governance: disclosure (“this page's presentation has been personalized”), bans on loss frames for users identified as highly loss-averse, and a “show me this in a neutral frame” button. Most of these rules do not exist yet. **Those who understand the mechanism must pick their side of the line before the rules arrive.**

A reminder: the examples involving money and investing here are thinking frameworks and historical cases, not investment or legal advice.

## @analogy
Picture a row of labeled glass jars on a kitchen shelf: “rent,” “groceries,” “kids,” “travel,” “loose change.” When the paycheck arrives you deal the bills out among the jars. The textbook says the jars are meaningless — cash from any jar buys groceries. But you know they matter. The $800 in the travel jar is invisible to you at the supermarket, so it is not frittered away; it becomes an actual trip. **The jars are not a mistake. The jars are how you manage yourself.**

The jars also make you do strange things. When the fun jar is empty you skip the film you wanted, though $300 sits in loose change. The bonus never went into any jar, so within three days it became a television you did not need. The $200 ticket on the night of a blizzard — you drove anyway, because staying home would leave the “game” jar showing a loss forever.

Now imagine the people selling to you can see the shelf. They know the loose-change jar hurts least, so they call $365 “a dollar a day.” They know you will not pay a “surcharge,” so they call the same price gap a “cash discount.” They know you dread a jar breaking, so when you try to cancel they say “all your data will be deleted.” **How a thing is said decides which jar it goes into; the jar decides gain or loss; and the asymmetry between the two decides what you do.**

What this lesson gives you is the ability to see the shelf — your own and your customers'. There are two ways to use it: describe your product so people see at a glance what it is really worth, or so they have paid before they see clearly. The first is framing design. The second is called dark patterns. Same jars; which side you stand on is your choice.

## @misconceptions
- **“Framing effects prove people are irrational, so rational-choice theory is useless.”** — Framing violates one axiom, invariance, not the whole apparatus of rational choice. Prospect theory is itself a rigorous mathematical model: put a reference point into the utility function and curvature plus loss aversion reproduce the Asian disease problem exactly. The right conclusion is “the utility function needs a reference point,” not “this cannot be modeled.” And Sher and McKenzie are right that the choice of frame carries information — part of what gets called a framing effect is rational Bayesian inference.
- **“Mental accounting is a habit of the poor or the financially unsophisticated.”** — Thaler and Johnson's house-money effect shows up in professional traders; institutional investors display the same disposition to treat paper losses as “not real losses”; firms that manage R&D and marketing budgets separately and rush to spend them in December are running organizational mental accounts. The failure of fungibility is a feature of **cognitive architecture**, and it correlates far less with income or education than people assume. It is also a useful self-control tool — treating it as a pure defect is a second misunderstanding.
- **“Every presentation has a frame, so there is no difference between an honest frame and a manipulative one — marketing is marketing.”** — There is a clear test. An honest frame conveys information that is true under any frame (“annual really saves $30”), and users would not change their choice after seeing through it. A manipulative frame only works if users do not look, do not calculate, or are driven by emotion (fictitious “was” prices, drip pricing, buried cancel buttons), and users feel used once they see it. The FTC's 2022 dark-patterns report uses exactly this standard — it does not prohibit frames, it prohibits misleading ones.
- **“The cure for the sunk-cost fallacy is ‘ignore the past, look only forward,’ so what I prepaid should not affect me.”** — Correct as normative advice, wrong as a prediction of behavior: Arkes and Blumer's full-price group really did attend more plays, and there is a psychological logic to it — not going means closing an account at a loss, with \(\lambda \approx 2.25\) times the pain. The more useful move is to acknowledge the mechanism and use it: if you want to keep going to the gym, prepay the year (the sunk cost acts as your commitment device); if you want to stop being held hostage by sunk costs, “spend” the money mentally before you buy (Thaler's “pay up front, consume for free”).
- **“‘$10 a month’ beats ‘$120 a year,’ so partitioning always raises conversion.”** — Partitioning pulls the price toward the reference point of everyday small purchases, which helps impulsive, low-stakes, one-shot conversions. But it also puts you in the same account as a cup of coffee, which can backfire for a high-value B2B product (“how serious can a $10-a-month tool be?”). And a monthly display turns every charge into a visible loss, raising cancellation. The sizes of all these effects are empirical questions; the A/B tests of [[experiments-ab|Stage 16.4]] are the final judge.

## @quiz
1. In the Asian disease problem, “200 saved for sure” and “400 die for sure” are the same outcome, yet most people play safe under the first and gamble under the second. In prospect-theory terms, what is the direct cause of the flip?
   - [ ] The two groups had different probability-weighting functions
   - [x] The two frames put the reference point in different places; gains are concave and losses convex, so risk attitude flips
   - [ ] The word “die” triggered emotion, causing people to ignore the probabilities
   - [ ] Respondents mistakenly believed B and D had different expected values
   > In the gain frame the reference point is “all 600 die,” everything is a gain, the value function is concave, and the sure 200 (\(v \approx 105.9\)) beats the gamble (expected \(v \approx 92.8\)). In the loss frame the reference point is “nobody dies,” everything is a loss, the function is convex, and the gamble (expected \(v \approx -417.7\)) beats the sure −400 (\(v \approx -438.5\)). **The reference point sets the curvature; the curvature sets the risk attitude.** Emotion and miscalculation are not the driver — the same numbers flip with a change of words.

2. Using \(v(x) = x^{0.88}\) for gains and \(v(-x) = -2.25 \cdot x^{0.88}\) for losses: two pieces of good news, +50 and +30. Does “announce separately” or “announce as +80” have higher subjective value, and why?
   - [ ] Combined is higher (about \(47.3 > 51.2\)), because a bigger number has more impact
   - [ ] They are equal, because the total is the same
   - [x] Separate is higher (about \(51.2 > 47.3\)), because concavity in gains makes the second sum ‘count from zero’
   - [ ] It depends on the size of \(\lambda\)
   > \(v(50) + v(30) \approx 31.3 + 20.0 = 51.2\), whereas \(v(80) \approx 47.3\). **Concave gains → segregate gains** is the first rule of hedonic editing, and it does not involve \(\lambda\) at all (\(\lambda\) only appears on the loss side). This is the arithmetic behind wrapping gifts separately and delivering good news one item at a time.

3. An item costs $100 by cash and $103 by card. The credit-card industry once lobbied Congress to “allow cash discounts, ban card surcharges.” In framing terms, why did the wording matter to them?
   - [x] Because a “discount” makes customers feel they are forgoing a gain, while a “surcharge” makes them feel they are incurring a loss — at \(\lambda \approx 2.25\) the second hurts more than twice as much and would visibly reduce card use
   - [ ] Because “surcharge” sounds like a tax and is harder to justify legally
   - [ ] Because discounts are tax-deductible and surcharges are not
   - [ ] Because most customers cannot compute 3%
   > The numbers are identical; only the reference point differs. With $103 as the reference, paying $100 cash is a gain (giving it up merely means earning less); with $100 as the reference, paying $103 by card is a loss. **Loss aversion makes the ‘surcharge’ frame suppress card use far more than the ‘discount’ frame encourages cash.** The card industry read this before academia did, and the legal fight reached the Supreme Court in 2017.

4. Arkes and Blumer's ski-trip experiment: you have paid $100 for a Michigan trip and $50 for a Wisconsin trip you would enjoy more; they fall on the same weekend and neither is refundable. Most people chose Michigan. What is the mental-accounting explanation, and what should a rational agent do?
   - [ ] A rational agent should also choose Michigan, because more expensive means higher quality
   - [ ] Mental accounting: both sums went into one “skiing” account, so choose whichever has the larger total
   - [ ] A rational agent should skip both trips to stop the losses
   - [x] Mental accounting: skipping Michigan means closing an account at a −100 loss, which hurts \(\lambda\) times as much as a gain; a rational agent ignores both sunk costs and picks the more enjoyable Wisconsin trip
   > Both payments are sunk; the only thing still open is “which weekend is more fun,” so **the rational choice is Wisconsin**. Most people choose Michigan because the “Michigan: −100” account would otherwise have to be closed in the red, and closing a losing account is amplified by loss aversion. It is the same mechanism as Thaler's basketball fan who drives through the blizzard for a paid ticket but stays home for a free one.

5. Which of the following falls on the **honest** side of this lesson's “honest framing vs manipulation” test?
   - [ ] Showing a $650 fare on the first screen and adding taxes, baggage and service fees in three steps before checkout, for a total of $800
   - [ ] Labeling an item “was $199, now $99” when it was never actually sold at $199
   - [x] Displaying $120/year as “$10/month, billed annually” while stating the annual total and the monthly-plan price difference clearly on the same line
   - [ ] A cancellation pop-up reading “Permanently delete all 3 years of your data?” when the data will in fact be kept for 30 days
   > The test: the frame changes presentation but not fact, the information is true under any frame, and users who see through it would not feel used. Option C uses a partitioning frame but discloses the full price and the comparison, so an informed user makes the same choice. **A is drip pricing, B is a fictitious reference price, D is confirmshaming plus a false statement** — all in the FTC's 2022 dark-patterns taxonomy.

## @further
- [Tversky & Kahneman (1981), “The Framing of Decisions and the Psychology of Choice,” Science — the original Asian disease and lost-ticket problems](https://www.science.org/doi/10.1126/science.7455683)
- [Thaler (1985), “Mental Accounting and Consumer Choice,” Marketing Science — the original statement of mental accounts, transaction utility and hedonic editing](https://pubsonline.informs.org/doi/10.1287/mksc.4.3.199)
- [Thaler (1999), “Mental Accounting Matters,” Journal of Behavioral Decision Making — the fifteen-year retrospective and evidence review](https://onlinelibrary.wiley.com/doi/10.1002/(SICI)1099-0771(199909)12:3%3C183::AID-BDM318%3E3.0.CO;2-F)
- [Arkes & Blumer (1985), “The Psychology of Sunk Cost” — the theater-subscription and ski-trip experiments](https://www.sciencedirect.com/science/article/abs/pii/0749597885900494)
- [FTC (2022), “Bringing Dark Patterns to Light” — the regulator's taxonomy of when framing becomes deception](https://www.ftc.gov/reports/bringing-dark-patterns-light)
