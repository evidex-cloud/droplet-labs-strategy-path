---
id: startup-equity
prereqs: moral-hazard, incomplete-contracts, prisoners-dilemma
demo: cap-table-incentives
---

# Startup Incentive Design: Equity, Vesting, Options & Liquidation Preferences

## @hook
A startup has almost no cash, yet it needs co-founders, early employees and investors to pull in the same direction for four, seven, sometimes ten years. The only currency it has is **a slice of its own future**. Equity, vesting, option pools, preferred stock and liquidation preferences are not lawyers' paperwork; they are a single stack of mechanisms that solve the **moral hazard of [[moral-hazard|Stage 4.5]], the incomplete contracts of [[incomplete-contracts|Stage 10.3]] and the prisoner's dilemma of [[prisoners-dilemma|Stage 2.1]] at the same time** — every clause answers “who gets what, in which state of the world.” This lesson translates the clauses into game theory and **does the arithmetic**: what 0.1% in options is actually worth, how much a co-founder who leaves in month 8 versus month 14 walks away with, and how the same $40M post-money valuation pays out completely differently at a $30M exit depending on one word in the term sheet. Not investment or legal advice.

## @intuition
Picture you and a friend a month into a new company. The first engineer you want to hire earns $200k at a large company. You cannot pay that. What you can offer is **a 40% pay cut plus 0.5% of the company in options**. She accepts. She is not being naive — she is betting that 0.5% could be worth millions in a few years. You are betting too: that once she owns a piece, she will work like an owner.

Behind that trade sits the densest stack of mechanisms in this course so far.

Start with **moral hazard** ([[moral-hazard|Stage 4.5]]). You cannot see how hard she works, and a fixed salary pays her the same either way — the textbook principal–agent problem. The textbook answer is to **sell the firm to the agent**: make her the residual claimant so every extra dollar of value is her dollar. Equity is “selling her a small slice of the firm.” But 0.5% is a very small slice. If a heroic year adds $1M to the exit value, her share of that is $5,000. The person who has really been “sold the firm” is the founder holding 30%. So employee equity is a much weaker effort incentive than people assume. Where it actually works is elsewhere: **sorting** (who accepts below-market cash? people who believe — [[signaling-lemons|Stage 4.2]]'s signaling), **retention** (it takes four years to collect) and **culture** (“we are all owners” changes the frame of the game).

Next, the **prisoner's dilemma** ([[prisoners-dilemma|Stage 2.1]]). Two co-founders split 50/50 on day one. Six months later one loses interest and drifts off to another project, shares in hand. The other grinds alone for four years and then splits the outcome with someone who left. [[prisoners-dilemma|Stage 2.1]] called this the slacker's dilemma: with equity fixed up front, “commit fully” is not an equilibrium. The fix is **vesting** — shares are earned monthly over four years, with a one-year cliff before anything vests at all. It turns a one-shot game into a 48-period repeated game ([[folk-theorem|Stage 3.1]]).

Then **incomplete contracts** ([[incomplete-contracts|Stage 10.3]]). An investor gives you $10M for 25%. No contract can specify what happens in every state over the next seven years — who decides whether to sell? Who can veto the next round? Grossman–Hart–Moore's answer: where the contract is silent, what matters is who holds **residual control rights**. Venture capital contracts are the cleanest real-world specimen of that theory: they allocate cash-flow rights, voting rights, board seats and liquidation rights **separately**, and make the allocation **contingent on performance**.

Finally, the **behavioral** correction. Founders' beliefs about a $30M versus a $300M exit are warped by overconfidence ([[overconfidence|Stage 8.4]]); employees file “0.1% in options” in a mental account that never gets compared with the salary they gave up ([[framing-mental-accounting|Stage 8.3]]); and at the negotiating table both sides feel an endowment effect over “their” share ([[prospect-theory|Stage 8.2]]). The same clause produces different behavior in different heads.

So this lesson is not a list of folk rules about splitting equity. It is a **framework you can compute with**. For every clause we ask three questions: which game is it solving? What is the equilibrium? And what do the numbers say? By [[founder-strategy-ai|Stage 19.6]] you will see that AI-native teams are tiny, so the “\(1/n\) problem” shrinks and equity concentration rises; by [[token-governance|Stage 18.2]] you will see tokens as a new, usually worse, substitute for equity.

**In this lesson we break it into six pieces:**

- **① Equity is an incentive contract: why firms pay in ownership, and why it is weaker than it looks**
- **② Vesting: turning a one-shot game into a four-year repeated game**
- **③ Investor terms are mechanism design: preferred stock, liquidation preferences and the exit waterfall**
- **④ Option pools and employee incentives: who pays for the pool, and what 0.1% is really worth**
- **⑤ Five founder decisions, with numbers**
- **⑥ Honest limits: convention, tax law and beliefs you cannot control**

## @mechanics
### ① Equity is an incentive contract: why firms pay in ownership, and why it is weaker than it looks

[[moral-hazard|Stage 4.5]] gave the “first-best” result for the principal–agent problem: if the agent is **risk-neutral**, sell him the whole enterprise for a fixed price and let him keep all the residual, and he will choose the socially optimal effort — because every marginal dollar of effort accrues to him. Founder equity is that theorem in practice: founders are paid not a wage but a residual claim. The theorem breaks in two places.

**First, people are not risk-neutral.** In Holmström's 1979 model, the more risk-averse the agent, the lower the optimal incentive intensity, because loading risk onto him costs a risk premium. Startup equity is among the most concentrated risks on earth: roughly six in ten venture-backed companies return nothing, and returns pile up in a handful of winners. Lay out an employee's package:

- Suppose the company's exit distribution is 60% zero, 30% a $50M sale, 10% a $500M exit. Expected exit value = \(0.6 \times 0 + 0.3 \times 50 + 0.1 \times 500\) = **$65M**.
- An employee holding 0.1% has an expected value of $65k (before dilution and before liquidation preferences). Her actual distribution is 60% nothing, 30% $50k, 10% $500k.
- For a normally risk-averse person the **certainty equivalent** of that lottery is roughly half its expected value or less. The company has handed over $65k of expected value and bought perhaps $30k worth of utility — $30k in cash would have made her equally happy.

**Second, incentive intensity is proportional to the share, and shares differ by hundreds of times.** Say her heroic year adds $1M to exit value. Her marginal payoff: \(\$1\text{M} \times 0.1\%\) = **$1,000**. A founder with 30% gets **$300,000** for the same contribution — 300 times more. Equity is a genuine incentive for the founder and a lottery ticket for her. This is why “everyone has equity so everyone works like an owner” so often disappoints.

There is a further structural dilution: Holmström's 1982 model of moral hazard in teams ([[optimal-contracts|Stage 10.1]]). When \(n\) people share output equally, each internalizes only \(1/n\) of the value of their own effort — the **\(1/n\) problem**. The larger the team, the weaker equity is as an incentive; which is also why equity is almost always distributed **extremely unevenly**. Founders holding the lion's share is incentive logic, not only power logic.

So why does employee equity work at all? Because its real channels are not effort:

- **Sorting.** [[signaling-lemons|Stage 4.2]]'s Spence signaling: the people who accept “40% less cash plus options” are the ones who believe in the company and can bear risk. The offer is a screening menu ([[screening|Stage 4.3]]) that lets candidate types separate themselves. This is the biggest economic function of early equity.
- **Retention.** A four-year schedule makes the opportunity cost of leaving visible (part ②).
- **Culture and framing.** “We are all owners” moves the reference point: slacking is no longer “bad for the company” but “taking money from your colleagues.” [[fairness|Stage 9.1]]'s fairness preferences become part of the mechanism.

### ② Vesting: turning a one-shot game into a four-year repeated game

**The standard schedule**: four years, one-year cliff, monthly thereafter. A co-founder with 5,000,000 shares gets nothing in months 1–11; at month 12, 25% (1,250,000 shares) vests at once; then \(1/48\) (about 104,000 shares) vests every month until month 48. Two departure dates:

- **Leaves in month 8.** With the cliff: 0 vested, 5,000,000 returned. Without a cliff (pure monthly): \(8/48 = 16.7\% = 833{,}000\) shares vested.
- **Leaves in month 14.** With or without the cliff: \(14/48 = 29.2\% = 1{,}458{,}000\) shares.

The cliff only matters in the first twelve months, and it solves one specific problem: the **trial period**. Discovering in month 8 that “this is not working” is the most common event in company formation, and the cliff makes that discovery nearly free. The remaining founder (also 5,000,000 shares) ends up with 100% of the founder stock if the cliff bites and the returned shares are cancelled; without a cliff he holds \(5{,}000/5{,}833 = 85.7\%\) — and shares the future with someone who is no longer there.

In the language of [[folk-theorem|Stage 3.1]], vesting converts “dividing the equity” into a repeated game with a monthly period, where **the punishment is credible** (unvested shares revert automatically, no lawsuit needed) and shrinks over time — which is exactly what we want: the longer you have stayed, the more you have invested, and the more it costs to leave.

**Acceleration** handles a different game: when the company is acquired, unvested shares become a hostage the acquirer holds over founders and key staff. **Single trigger**: the acquisition alone vests everything. Acquirers dislike it — people can take the money and walk on day one — so single-trigger clauses depress the acquisition price. **Double trigger**: acceleration only if the company is acquired **and** the person is terminated without cause afterwards. This is the more common compromise: it protects founders from being fired post-close and stripped of unvested shares, without letting them leave the moment the deal signs.

**Why do investors insist that founders vest too?** This is [[incomplete-contracts|Stage 10.3]]'s hold-up problem: the money lands, a founder resigns the next day with 60% of the shares, and the investor owns a company with nobody in it. It also protects the founders who stay. Experienced founders treat it as a **mutual commitment device** ([[chicken-commitment|Stage 2.3]]), not an insult. “Reverse vesting” is the legal form: the founder holds all shares from day one, but the company keeps the right to repurchase the unvested portion at cost.

**Equal split or not?** Hellmann and Wasserman (2017, Management Science) studied thousands of startups and found that roughly a third of founding teams **split equally**, and that equal splitters tend to negotiate **fast** (often within a day). Those quick equal splitters were, roughly, less likely to raise venture capital later (mostly a correlation; treat it carefully). One reading: a quick equal split often means the team dodged the hard conversation about who contributes what and who bears what — and the dodge itself is a signal of team quality. Equal is not wrong; **unnegotiated** equal is a warning sign.

Alternatives exist. “**Dynamic splits**” (such as Slicing Pie) accrue equity month by month according to each person's actual time, cash and resources at opportunity cost, and fix it only once the company has a clear value — at the price of complexity and being hard to explain to investors. Wasserman's **“rich versus king”** trade-off (The Founder's Dilemmas, 2012) is the reminder that at every fork — splitting equity, hiring a CEO, taking investors — you are choosing between maximizing wealth and keeping control, and rarely get both.

### ③ Investor terms are mechanism design: preferred stock, liquidation preferences and the exit waterfall

Kaplan and Strömberg (2003, Review of Economic Studies) read more than 200 real venture capital contracts and found that **real contracts look exactly like incomplete-contract theory predicts**. They allocate cash-flow rights, voting rights, board control and liquidation rights **separately**, and make the allocation **contingent on performance**: hit the milestones and founders regain control; miss them and investors take over.

Investors hold **preferred stock**; founders and employees hold common. “Preferred” mostly means a **liquidation preference**: when the company is sold or wound up, preferred stock takes an agreed amount first, and the rest is shared. One running example: investors put in **$10M** at a **$40M post-money** valuation, so they hold 25% and common (founders plus option pool) holds 75%. The company sells for **$30M / $60M / $200M**.

**1× non-participating.** The investor chooses: take the $10M back, or convert to common and take 25%. A rational investor takes the larger: **convert if and only if \(25\% \times \text{exit} > \$10\text{M}\)**, i.e. \(\text{exit} > \$40\text{M}\) — exactly the post-money valuation, which is no coincidence: for a single round the conversion point always equals the post-money.

- $30M: \(25\% = \$7.5\text{M} < \$10\text{M}\), take the preference: **$10M**; common gets $20M.
- $60M: \(25\% = \$15\text{M} > \$10\text{M}\), convert: **$15M**; common $45M.
- $200M: convert: **$50M**; common $150M.

**1× participating** (“double dip”): take the $10M back **and then** share 25% of what is left.

- $30M: \(10 + 25\% \times 20\) = **$15M**; common $15M.
- $60M: \(10 + 25\% \times 50\) = **$22.5M**; common $37.5M.
- $200M: \(10 + 25\% \times 190\) = **$57.5M**; common $142.5M.

**2× non-participating.** The preference is $20M and the conversion point moves to $80M. At a $30M exit the investor takes $20M and common is left with $10M — same company, same headline valuation, half the founder proceeds of the 1× case.

**Capped participating** (e.g. a 3× cap): participate, but total proceeds cannot exceed $30M; above that the investor converts. At $200M, capped participation gives $30M < conversion's $50M, so the investor converts.

<table class="pm"><tr><th>Exit</th><th>1× non-part.</th><th>1× participating</th><th>2× non-part.</th></tr><tr><th>$30M</th><td>investor 10 / common 20</td><td>15 / 15</td><td class="hl">20 / 10</td></tr><tr><th>$60M</th><td>15 / 45</td><td>22.5 / 37.5</td><td>20 / 40</td></tr><tr><th>$200M</th><td>50 / 150</td><td>57.5 / 142.5</td><td>50 / 150</td></tr></table>

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Exit waterfall: what common receives depends on the preference ($10M in at $40M post)</text><rect x="70" y="40" width="106" height="210" fill="var(--red-soft)"/><text x="123" y="58" text-anchor="middle" font-size="10" fill="var(--red)">Dead zone (2× pref)</text><text x="123" y="71" text-anchor="middle" font-size="9.5" fill="var(--red)">common gets 0</text><line x1="70" y1="250" x2="600" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="70" y1="250" x2="70" y2="40" stroke="var(--line)" stroke-width="1.5"/><line x1="282" y1="250" x2="282" y2="100" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 3"/><text x="282" y="94" text-anchor="middle" font-size="10" fill="var(--muted)">conversion point = $40M post-money</text><polyline points="70,250 123,250 282,171 600,53" fill="none" stroke="var(--orange)" stroke-width="2.5"/><polyline points="70,250 123,250 282,191 600,73" fill="none" stroke="var(--blue)" stroke-width="2" stroke-dasharray="6 3"/><polyline points="70,250 176,250 494,92 600,53" fill="none" stroke="var(--red)" stroke-width="2"/><circle cx="282" cy="171" r="4" fill="var(--orange)"/><circle cx="494" cy="92" r="4" fill="var(--red)"/><text x="600" y="286" text-anchor="end" font-size="11" fill="var(--muted)">exit value ($M) →</text><text x="70" y="268" text-anchor="middle" font-size="10" fill="var(--muted)">0</text><text x="282" y="268" text-anchor="middle" font-size="10" fill="var(--muted)">40</text><text x="494" y="268" text-anchor="middle" font-size="10" fill="var(--muted)">80</text><text x="64" y="253" text-anchor="end" font-size="10" fill="var(--muted)">0</text><text x="64" y="57" text-anchor="end" font-size="10" fill="var(--muted)">75</text><text x="40" y="150" text-anchor="middle" font-size="10.5" fill="var(--muted)" transform="rotate(-90 40 150)">common proceeds ($M) →</text><rect x="296" y="200" width="300" height="46" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><line x1="306" y1="212" x2="330" y2="212" stroke="var(--orange)" stroke-width="2.5"/><text x="336" y="216" font-size="10.5" fill="var(--ink)">1× non-participating: 75/25 above $40M</text><line x1="306" y1="226" x2="330" y2="226" stroke="var(--blue)" stroke-width="2" stroke-dasharray="6 3"/><text x="336" y="230" font-size="10.5" fill="var(--ink)">1× participating: 25% skimmed off every dollar</text><line x1="306" y1="240" x2="330" y2="240" stroke="var(--red)" stroke-width="2"/><text x="336" y="244" font-size="10.5" fill="var(--ink)">2×: dead zone to $20M, converts at $80M</text></svg><figcaption>Horizontal axis: the price the company sells for. Vertical axis: total proceeds to common stock (founders plus employees). The three lines nearly coincide at very high exits; all the difference is in the middle — which is precisely where most real exits land.</figcaption></figure>

**Why do preferences exist?** The investor's strongest case first:

- **Screening founder confidence** ([[screening|Stage 4.3]]). A 1× non-participating preference is irrelevant whenever the exit exceeds the post-money — so a founder who accepts it is one who believes the exit will be far above $40M, and a founder who fights every preference may privately doubt the number. The term sheet is a screening menu.
- **Insurance against a negotiated valuation.** $40M is a bargained figure, not a market price. The preference protects the investor if the valuation was too high, and in exchange the investor gives ground on the headline number.
- **Downside alignment.** Without a preference, founders could take the money and immediately sell the company for $15M, pocketing $11.25M while the investor loses $6.25M — [[moral-hazard|Stage 4.5]]'s “take the money and run.” The preference makes that move unprofitable.

Now the side-effect, which investors themselves acknowledge. Over several rounds, preferences **stack**: seed $2M + Series A $10M + Series B $30M = a $42M preference stack. If the company can only be sold for $40M, founders get nothing. This is the **dead zone**: across a sizeable range of exit prices the founder's payoff curve is flat, so they are **indifferent** between selling at $30M and $40M — and either go through the motions or gamble on a high-variance strategy that might push the company over the stack. That is moral hazard again, just pointed the other way. Good investors respond with a management **carve-out** in the dead zone, giving back part of the preference to restore a slope to the incentive curve.

**Other clauses, each solving one game:**

- **Anti-dilution.** If the next round prices lower (a down round), earlier investors' conversion price adjusts downward. **Full ratchet** resets it to the new price: an A-round investor who bought 2.5M shares at $4 sees the B round at $2 and is treated as if they had bought 5M shares at $2 — brutal dilution for founders. **Weighted average** scales the adjustment by the size of the new round: with 10M shares outstanding and a $4M B round at $2, the conversion price falls only from $4 to \(4 \times (10 + 1)/(10 + 2) \approx \$3.67\). Normal term sheets use weighted average; full ratchet is a red flag.
- **Pro rata rights.** Existing investors may maintain their percentage in the next round.
- **Pay-to-play.** Investors who do not participate in the next round lose their preference (convert to common). It cures the investors' own prisoner's dilemma — everyone wants someone else to fund the rescue.
- **Staging and milestones.** Money arrives in tranches against performance. Gompers (1995) found that companies with more intangible assets and more uncertainty get smaller, more frequent rounds — [[moral-hazard|Stage 4.5]]'s “substitute monitoring for incentives.”
- **Protective provisions.** Selling the company, issuing new stock, changing the charter or borrowing above a threshold requires preferred approval. This is **residual control rights** in their literal form.

### ④ Option pools and employee incentives: who pays for the pool, and what 0.1% is really worth

**The option pool shuffle.** The investor says: “$30M pre-money, $10M in, and the pre-money includes a 10% (post-money) option pool.” What actually happens:

- Post-money: investor 25%, pool 10%, founders **65%**.
- If the pool were created **after** the investment, diluting everyone: investor \(25\% \times 0.9 = 22.5\%\), founders \(75\% \times 0.9 = \mathbf{67.5\%}\), pool 10%.

The 2.5-point gap is the dilution the investor avoided: a pre-money pool comes entirely out of the founders. In money: \(65\% \times \$40\text{M} = \$26\text{M}\), so the **effective pre-money is $26M, not $30M**. The right response is not to refuse a pool but to **size it from an actual 12–18 month hiring plan** and negotiate pool size and pre-money together.

**Strike price and 409A.** An option is the right to buy a share at a fixed price. In the US that strike is set by an independent 409A valuation and is usually far below the preferred price (early common stock may be valued at 20%–40% of preferred, because it ranks behind in liquidation). Employee payoff \(= (\text{value per share at exit} - \text{strike}) \times \text{shares}\).

**Exercise windows.** The traditional clause: exercise within 90 days of leaving or forfeit. An employee with 10,000 options at a $3 strike must find $30,000 in cash (plus possible tax) to buy illiquid stock the week she leaves — many give up. This is an **exit penalty** that turns retention into lock-in. Many companies now offer 7–10 year post-termination windows and use it as a fairness signal in recruiting ([[fairness|Stage 9.1]]).

**RSUs, refresh grants and the cliff-timed departure.** Later-stage companies switch to restricted stock units: nothing to buy, they are yours on vesting, taxed then. Options are worth more when the company is small and might multiply many times; RSUs are safer once it is large. After month 48 the initial grant is fully vested and the incentive curve suddenly goes flat, which is why most companies begin refresh grants in years 2–3. In the other direction, **leaving the week the cliff vests** is a predictable pattern — not betrayal, but the equilibrium the clause creates.

**Telling employees honestly what 0.1% is.** Suppose today's post-money is $40M, three more rounds are coming and each dilutes 20%. Then 0.1% at exit is \(0.1\% \times 0.8^{3} = \mathbf{0.0512\%}\). Multiply by exit value and subtract the exercise cost:

<table class="pm"><tr><th>Exit</th><th>Gross value of 0.0512%</th><th>After ≈$12k exercise cost</th></tr><tr><th>Zero</th><td>0</td><td>0</td></tr><tr><th>$40M</th><td>≈ $20k</td><td>≈ $8k</td></tr><tr><th>$200M</th><td>≈ $102k</td><td>≈ $90k</td></tr><tr><th>$1B</th><td>≈ $510k</td><td class="hl">≈ $500k</td></tr></table>

(Liquidation preferences are not yet deducted — at mid-range exits they may take another large bite.) Most companies say “0.1%” and “we are aiming for a billion-dollar exit” and never show this table. [[framing-mental-accounting|Stage 8.3]]'s mental accounting is at work: the employee files equity under “possible windfall” and never nets it against the salary she gave up; [[overconfidence|Stage 8.4]]'s overconfidence compounds it, because the founder sincerely believes the $1B row and the sincerity is contagious. The endowment effect ([[prospect-theory|Stage 8.2]]) appears at the table: once an offer says 0.15%, cutting it to 0.1% is fought as a loss, though the expected values differ by a few thousand dollars. Showing the table makes the offer less seductive in the short run and, in the long run, sorts for people who understand what they are betting on.

### ⑤ Five founder decisions, with numbers

**(1) How co-founders split.** Four dimensions: contribution to date, future role (the CEO usually takes more), risk borne (quit a job versus part-time), opportunity cost. Score and weight each to arrive at something like 55/45 or 60/40 — and then **always add four-year vesting with a one-year cliff**. An unvested split, however precise, is a one-shot game.

**(2) Raising $2M on a SAFE versus a priced round.** A post-money SAFE (the YC standard since 2018): “$2M at a $20M post-money cap” locks the investor in at **10%**, and **that 10% is not diluted by other SAFEs in the same batch** — founders absorb all of it. Add a “$1M at $15M cap” SAFE: 6.67% more, 16.67% total, founders at 83.33%. Then a $5M Series A at $20M pre takes 20%: SAFE holders end at 13.33%, founders at 66.67%. A priced round settles valuation, board and preferences in one go — slower and more expensive, but unambiguous. SAFEs are genuinely convenient, but **stack a few and founders can have sold 25%–30% before the A round without noticing**. Add them up first.

**(3) Reading a term sheet: model the waterfall, ignore the headline.** Two offers, $10M each: A at $50M post with 1× participating; B at $40M post with 1× non-participating. By headline, A wins (20% dilution versus 25%). At a $60M exit: A's investor takes \(10 + 20\% \times 50 = \$20\text{M}\), common $40M; B's investor converts and takes $15M, common $45M. **B is better for founders at this exit despite the lower valuation.** The two only cross at about a $160M exit (A: \(10 + 20\% \times 150 = \$40\text{M}\); B: \(25\% \times 160 = \$40\text{M}\)); above that the higher valuation finally wins.

**(4) Sizing employee grants (illustrative only; varies enormously by industry, geography and stage).** First engineers at seed: roughly 0.5%–1.5%; senior engineers after the A round: 0.1%–0.4%; VP-level: 0.5%–2%. The real method: compute the gap between the role's market rate and the cash you pay, then divide by your honest estimate of company value.

**(5) When to take a lower valuation for better terms.** When you assign real probability to a mid-range exit (2–3× post-money) — that is exactly where participation, multiples and anti-dilution bite hardest. If you truly believe the company is zero-or-hundredfold, the headline matters more. There is no formula, only honesty about your own distribution.

**Two shifts in the AI era.** First, AI-native startups run with tiny teams — three to five people and a fleet of agents doing what thirty once did ([[founder-strategy-ai|Stage 19.6]]). The \(1/n\) problem shrinks and equity becomes a strong incentive again, but one departure now does far more damage, so vesting and cliffs matter more than ever. Second, crypto projects pay teams and communities in **tokens** ([[token-governance|Stage 18.2]]). Tokens are far more liquid than equity, which is bad for retention (sell any time), bad for sorting (speculators show up too) and bad for incentives (token price is more loosely tied to long-run value, and manipulable). In most cases it is the worse instrument, unless vesting and lock-ups make it behave like equity again.

### ⑥ Honest limits: convention, tax law and beliefs you cannot control

**Most equity practice is convention, not optimization.** Why four years and not three or five? Why a 12-month cliff? Why a 10%–15% pool? Nobody derived those numbers from Holmström's model. The steelman for convention: standard terms are [[coordination-focal|Stage 2.2]]'s focal points — everyone uses the same clauses, negotiation and legal costs collapse, and every investor and employee can read them at a glance. A “theoretically optimal” contract in which every clause needs explaining is often more expensive than a “conventionally second-best” one. But conventions formed in a particular environment (Silicon Valley, 2000–2020, software) and may not travel.

**Causal evidence on vesting is thin.** It is hard to show that “adding vesting → more stable teams,” because teams that choose vesting differ from those that do not; Hellmann–Wasserman is also mostly correlational. The theory is hard; the evidence is soft.

**Tax and corporate law dictate the details.** 409A, 83(b) elections and the RSU-versus-option distinction are creatures of tax rules and differ enormously across countries. **Everything in this lesson is a thinking framework, not investment or legal advice.**

**Equity's incentive power depends on beliefs, and you do not control beliefs.** An employee's valuation of 0.1% depends on how far she believes the company will go — a belief shaped by market mood, peers' stories and her own overconfidence. The same grant is an incentive in 2021 and wallpaper in 2023. Textbook mechanism design assumes the distribution is common knowledge ([[what-is-mechanism-design|Stage 5.1]]); in a startup the distribution is the very thing in dispute — [[hayek-critique|Stage 13.3]]'s Hayekian critique lands here once more.

## @analogy
Think of a startup as a party climbing a mountain nobody has summited. The agreement: the prize for reaching the top is divided by pre-agreed shares.

**Equity** is that agreement. But someone with 30% carries every extra kilo of supplies for himself; someone with 0.1% carries an extra kilo almost entirely for others. He joins not because 0.1% makes him climb harder, but because **he believes the summit is reachable** and will accept a lower day rate to be there. The share sorts the companions; it does not drive them.

**Vesting** is “your share unlocks month by month as you climb, and nothing unlocks in the first year.” Without it, someone who camps at the base for three months and leaves can still return for 50% of the prize; with it, whoever descends midway takes only the share for the ground already covered.

**Investors** are the people who paid for the gear. They do not climb, but they paid, so they ask: if the prize turns out small, we get the gear money back first (**liquidation preference**); if it is large, we take our share (conversion). A “participating” preference is “gear money back first, and then our share on top” — the same money counted twice. At mid-sized prizes the gap between those two clauses can exceed all the shares everyone negotiated so hard over. That is why **you read a term sheet by computing the prize waterfall, not by reading the headline valuation**.

The **dead zone** is the most insidious: if the gear money stacks to $42M and the mountain can only be sold for $40M, the climbers discover halfway up that no matter how much higher they go, they get nothing — so they either sit down or take a near-suicidal route that pays off only if it works. A good backer hands back a slice of the gear money at that moment, to give the route a slope again.

## @misconceptions
- **“Everyone has equity, so everyone works like an owner.”** — An employee with 0.1% who adds $1M of value earns $1,000 from it; a founder with 30% earns $300,000. Incentive intensity is proportional to the share, and shares differ by hundreds of times. Employee equity works through sorting (who accepts below-market cash), retention and cultural framing — not through day-to-day effort incentives.
- **“The term sheet with the higher post-money is better for founders.”** — Only when the exit is far above the valuation. $10M in: offer A at $50M post, participating; offer B at $40M post, non-participating. At a $60M exit common gets $40M under A and $45M under B — the lower valuation wins. Model the waterfall; do not read the headline.
- **“Investors demanding that founders vest means they don't trust me.”** — It is the symmetric solution to [[incomplete-contracts|Stage 10.3]]'s hold-up problem: it protects investors from “take the money and resign,” and it protects the founders who stay from the one who leaves. Experienced founders ask for vesting themselves, as a mutual commitment device.
- **“Liquidation preferences are just investor greed; good founders should refuse them.”** — The steelman first: a 1× non-participating preference is irrelevant whenever the exit exceeds the post-money, so it screens founder confidence, insures against a negotiated valuation being too high, and stops founders from selling cheaply the day after the money lands. Fight participation, multiples above 1× and full ratchets — not the 1× non-participating industry standard.
- **“A SAFE has no valuation, so it doesn't dilute.”** — A post-money SAFE's dilution is fixed: $2M at a $20M cap is 10%, and that 10% is not diluted by other SAFEs in the batch — founders absorb everything. Stack three or four and founders can have sold 25%–30% before the Series A without noticing. Add the percentages up before signing.

## @quiz
1. An investor puts in $10M at a $40M post-money with 1× non-participating preferred. The company sells for $30M. What does the investor receive?
   - [ ] $7.5M (\(25\% \times \$30\text{M}\))
   - [x] $10M (the preference, because \(25\% \times \$30\text{M} < \$10\text{M}\))
   - [ ] $15M (\(\$10\text{M} + 25\% \times \$20\text{M}\))
   - [ ] $20M
   > Non-participating means choose one: take $10M back, or convert and take \(25\% \times \$30\text{M} = \$7.5\text{M}\). **A rational investor takes the larger, $10M.** $15M would be the participating answer. The conversion point is \(\$10\text{M} \div 25\% = \$40\text{M}\), exactly the post-money.

2. A co-founder holds 5,000,000 shares on a four-year schedule with a one-year cliff and monthly vesting afterwards. How many shares are vested if he leaves in month 8, and in month 14?
   - [ ] 833,000; 1,458,000
   - [ ] 0; 1,250,000
   - [x] 0; 1,458,000
   - [ ] 1,250,000; 1,458,000
   > Month 8 is before the cliff: **0 vested**. Month 14: \(14/48 \times 5{,}000{,}000 \approx \mathbf{1{,}458{,}000}\) (25% = 1,250,000 vests at month 12, then about 104,000 per month for two more months). 833,000 is the month-8 figure with no cliff at all.

3. $30M pre-money, $10M invested, and the investor requires that the pre-money include a 10% (post-money) option pool. Compared with creating the pool after the round (diluting everyone), what is the founders' stake?
   - [ ] No difference — 65% either way
   - [x] Pre-money pool: 65%; post-money pool: 67.5% — a 2.5-point gap borne entirely by founders
   - [ ] Pre-money pool: 75%; post-money pool: 65%
   - [ ] Pre-money pool: 67.5%; post-money pool: 65%
   > Pre-money pool: investor 25%, pool 10%, founders **65%**. Post-money pool: investor \(25\% \times 0.9 = 22.5\%\), founders \(75\% \times 0.9 = \mathbf{67.5\%}\). The 2.5 points are exactly the dilution the investor avoided; in money, the founders' effective pre-money is $26M rather than $30M. That is the option pool shuffle.

4. An employee receives 0.1% in options at a $40M post-money. Three more rounds follow, each diluting 20%, and the company exits at $200M (ignore exercise cost and preferences). Roughly what is the grant worth?
   - [ ] $200,000
   - [x] About $102,000
   - [ ] About $51,000
   - [ ] About $40,000
   > Stake at exit \(= 0.1\% \times 0.8^{3} = 0.0512\%\); times $200M = **about $102,400**. $200,000 is the answer that forgets dilution. Exercise cost and any liquidation preference reduce it further — which is why employees deserve a dilution-scenario table.

5. Which statement best describes what Kaplan and Strömberg (2003) found in real venture capital contracts?
   - [x] They allocate cash-flow, voting, board and liquidation rights separately and contingent on performance — consistent with incomplete-contract theory
   - [ ] They specify little beyond valuation and ownership percentages
   - [ ] Investors typically give up all control rights and keep only cash-flow rights
   - [ ] Simpler contracts predict more successful follow-on financing
   > Reading over 200 real contracts, Kaplan and Strömberg found that cash-flow, voting, board, liquidation and other control rights are **allocated separately** and **shift with performance** — founders regain control when things go well, investors take over when they do not. It is the cleanest real-world specimen of [[incomplete-contracts|Stage 10.3]]'s Grossman–Hart–Moore theory.

## @further
- [Kaplan & Strömberg (2003), “Financial Contracting Theory Meets the Real World”, Review of Economic Studies — 200+ real VC contracts against incomplete-contract theory](https://doi.org/10.1111/1467-937X.00245)
- [Hellmann & Wasserman (2017), “The First Deal: The Division of Founder Equity in New Ventures”, Management Science — the empirics of equal splits](https://doi.org/10.1287/mnsc.2016.2474)
- [Gompers (1995), “Optimal Investment, Monitoring, and the Staging of Venture Capital”, Journal of Finance — staging as a monitoring device](https://doi.org/10.1111/j.1540-6261.1995.tb05185.x)
- [Noam Wasserman, The Founder's Dilemmas (2012) — “rich vs king” and founding-team equity decisions](https://press.princeton.edu/books/paperback/9780691158303/the-founders-dilemmas)
- [Nobel Prize in Economic Sciences 2016: Hart & Holmström (contract theory) — the theoretical roots of every clause in this lesson](https://www.nobelprize.org/prizes/economic-sciences/2016/summary/)
