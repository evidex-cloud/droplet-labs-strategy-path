---
id: fairness
prereqs: bargaining, prospect-theory
demo: fairness-utility-lab
---

# Fairness: Ultimatum, Dictator & Fehr–Schmidt

## @hook
You are handed 100 dollars to split with a stranger. You make an offer; they can only accept or reject; a rejection leaves both of you with nothing. The rational answer is to offer 1 dollar — for them, 1 beats 0. Forty years of experiments in dozens of countries say otherwise: **offers below about 20% are rejected roughly half the time, and the most common offer is 40–50%.** The people who reject know they are burning money. That is not “irrationality”; it is **a term the standard payoff function left out** — aversion to inequity. This lesson writes that term down as a formula (Fehr–Schmidt 1999), computes how it rewrites equilibria, and shows how it governs whether you dare raise prices, how to split founder equity, how to frame a layoff, whether a platform can change its fees — and why, in thick markets, competition washes it away.

## @intuition
In 1982 Werner Güth, Rolf Schmittberger and Bernd Schwarze at the University of Cologne ran an experiment almost too simple to matter. Two students, a sum of money. A proposes a split; B can only say yes or no. On a no, both go home empty-handed.

[[bargaining|Stage 2.5]] solved this by backward induction: B should accept any positive amount, because 1 beats 0; A knows this, offers 1 and keeps 99. That is the unique subgame perfect equilibrium.

The laboratory disagreed. The most common offer was **40–50%**; almost nobody offered less than 10%. And when B was offered less than 20%, **roughly half the time B said no** — turning down real money so that both got nothing. Hundreds of replications across continents, with stakes up to months of wages, barely move the pattern.

The first reaction is usually “people are irrational.” That is wrong in an instructive way. B does not reject 20 because B cannot see that \(20 > 0\). B rejects because **B's utility function contains a term the standard model omits**: B cares not only about how much B gets, but about how much less B gets than A. Taking 20 while A takes 80 leaves a 60-point gap, and that gap hurts; when it hurts more than 20 dollars is worth, B rejects. The name for this is **inequity aversion**. Write it into the formula and the “irrational” rejection becomes a perfectly well-behaved equilibrium — of a different game.

Why it matters is not a few lab dollars. The same term shows up everywhere:

- A hardware store raises snow shovels from 15 to 20 dollars the morning after a blizzard. Economics calls it supply and demand; 82% of survey respondents call it unfair. Next winter the customers shop elsewhere.
- A firm cuts wages 7% and employees call it unfair. Under 12% inflation the same firm raises wages only 5% — a 7% real cut — and employees call it acceptable. Same loss, different frame, different verdict.
- Two cofounders split equity 50/50, one full-time and one part-time. “Fair” on day one; six months later the full-time founder feels cheated and the company falls apart.
- A marketplace raises its commission from 5% to 6.5% and sellers strike for a week. The anger is not about 1.5 points; it is about “you changed the deal.”

In each case a game theory that counts only money gets the equilibrium wrong: the price increase is fine, the 1% offer is optimal, fees depend only on elasticity. This is where the fourth sentence of the course's spine goes to work: **real people deviate from homo economicus systematically, and systematic deviations are predictable.** Predictable means modelable, modelable means computable, and computable means the deviation is both a constraint on the rules you design and a lever you can pull.

Fehr and Schmidt's own theory predicts that **in a competitive market, competition washes fairness out** — one proposer facing three competing responders sees offers collapse toward zero even if every responder cares about fairness. And some lab “generosity” is an audience effect. Those boundaries get their own section at the end.

**In this lesson we break it into six pieces:**

- **① The evidence: ultimatum, dictator and fifteen small-scale societies**
- **② Writing fairness into utility: Fehr–Schmidt inequity aversion and its rivals**
- **③ Fairness in markets: snow shovels, reference transactions, and how competition dilutes fairness**
- **④ Fairness inside organizations: gift exchange, pay transparency and altruistic punishment**
- **⑤ The founder's fairness arithmetic: price increases, equity, layoffs and platform fees**
- **⑥ Honest limits: audience effects, stakes, culture, and “markets teach fairness”**

## @mechanics
### ① The evidence: ultimatum, dictator and fifteen small-scale societies

Three experiments, each answering a different question.

**The ultimatum game** (Güth, Schmittberger & Schwarze 1982) answers “will people give up money for fairness?” Camerer's 2003 *Behavioral Game Theory* surveyed over a hundred studies: the **modal offer is 40–50%**, the mean about 40%; **offers below 20% are rejected about half the time**, below 10% almost always. The cost of rejecting is real: with a pie of 100, turning down 20 costs you 20 — but it costs the proposer 80. First clue: **rejection is not self-harm, it is punishment.** The responder spends 20 to buy “the proposer loses 80,” and considers it money well spent.

**The dictator game** (Forsythe, Horowitz, Savin & Sefton 1994) answers “how much of that generosity is real?” Remove B's veto: A decides, B receives. **Roughly 60% of dictators still give something, but the average gift falls to about 20%**, and many give nothing. Against the ultimatum game's 40%, the proposer's offer decomposes into two halves: **about half genuine concern, about half strategic defence against rejection.** Your counterparts are usually both people who care about fairness and people who use it as a weapon.

**Fifteen small-scale societies** (Henrich et al. 2001, 2005) answer “is this human nature, or the habits of Western undergraduates?” Henrich and a dozen anthropologists ran the ultimatum game among the Machiguenga of Peru, the Hadza of Tanzania, the whale-hunting Lamalera of Indonesia and twelve other groups. **Mean offers ranged from about 26% to about 58% — far wider than any Western sample.** A few groups even rejected offers that were *too generous* (a gift means owing a favour). Two variables explained most of the spread: **market integration** (how much of daily life runs through market exchange) and the **payoffs to cooperation** (whether production requires large-scale coordination, like collective whaling). The more market-integrated a society, the closer its offers to 50/50.

Together: **there really is a “fairness” term in human payoffs; it varies across individuals and even more across societies; but nowhere is it zero.** In [[bargaining|Stage 2.5]] it was a footnote. Here it is the main character — to design any rule that divides something (prices, revenue shares, equity, pay) you need to know how to write that term down.

### ② Writing fairness into utility: Fehr–Schmidt inequity aversion and its rivals

In 1999 Ernst Fehr and Klaus Schmidt published “A Theory of Fairness, Competition, and Cooperation” in the *Quarterly Journal of Economics*. The model fits on a napkin. Players receive \(x_i\) and \(x_j\); player \(i\)'s utility is

$$
\begin{aligned}
&U_i = x_i - \alpha_i \cdot \max(x_j - x_i, 0) - \beta_i \cdot \max(x_i - x_j, 0)\\
&\text{with } \beta_i \le \alpha_i \text{ and } 0 \le \beta_i < 1
\end{aligned}
$$

In words: I care about my own money (\(x_i\)); **it hurts when I have less than you**, by the gap times \(\alpha\) (“envy”); **it bothers me a little when I have more than you**, by the gap times \(\beta\) (“guilt”). The constraints say being behind hurts more than being ahead feels bad (\(\alpha \ge \beta\)), and guilt never gets strong enough to make me throw money away (\(\beta < 1\) — otherwise every extra dollar would cost more than a dollar in guilt).

**Solve the ultimatum game.** Pie of 100; A offers \(x\) and keeps \(100 - x\). If B accepts, B's utility is \(x - \alpha(100 - 2x)\) (for \(x < 50\), B is behind). If B rejects, both get 0. B accepts when

$$
\begin{aligned}
&x - \alpha(100 - 2x) \ge 0\\
\Longrightarrow\;&x(1 + 2\alpha) \ge 100\alpha\\
\Longrightarrow\;&x \ge \dfrac{100\alpha}{1 + 2\alpha}
\end{aligned}
$$

A responder with \(\alpha = 0\) accepts anything (homo economicus). With \(\alpha = 0.5\) the minimum is 25. **With \(\alpha = 1\) it is 33.3 — one third of the pie.** With \(\alpha = 4\), 44.4. Even as \(\alpha\) goes to infinity the threshold only approaches 50: nobody rejects an even split. The figure draws it:

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Responder utility U(x) = x − α(100 − 2x): larger α, higher rejection threshold</text><line x1="70" y1="250" x2="600" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="70" y1="50" x2="70" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="70" y1="116.7" x2="600" y2="116.7" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4"/><text x="596" y="111" text-anchor="end" font-size="10.5" fill="var(--muted)">U = 0: rejection line (rejecting yields 0)</text><text x="335" y="270" text-anchor="middle" font-size="11" fill="var(--muted)">A's offer to B, x (pie = 100)</text><text x="70" y="264" text-anchor="middle" font-size="10" fill="var(--muted)">0</text><text x="335" y="264" text-anchor="middle" font-size="10" fill="var(--muted)">25</text><text x="600" y="264" text-anchor="middle" font-size="10" fill="var(--muted)">50</text><text x="62" y="54" text-anchor="end" font-size="10" fill="var(--muted)">50</text><text x="62" y="120" text-anchor="end" font-size="10" fill="var(--muted)">0</text><text x="62" y="253" text-anchor="end" font-size="10" fill="var(--muted)">−100</text><line x1="70" y1="116.7" x2="600" y2="50" stroke="var(--blue)" stroke-width="2.5"/><line x1="70" y1="183.3" x2="600" y2="50" stroke="var(--green)" stroke-width="2.5"/><line x1="70" y1="250" x2="600" y2="50" stroke="var(--orange)" stroke-width="2.5"/><text x="188" y="96" text-anchor="end" font-size="11" font-weight="700" fill="var(--blue)">α = 0 (homo economicus)</text><text x="188" y="146" text-anchor="end" font-size="11" font-weight="700" fill="var(--green)">α = 0.5</text><text x="188" y="197" text-anchor="end" font-size="11" font-weight="700" fill="var(--orange-ink)">α = 1</text><line x1="335" y1="116.7" x2="335" y2="250" stroke="var(--green)" stroke-width="1" stroke-dasharray="3 3"/><line x1="423.3" y1="116.7" x2="423.3" y2="250" stroke="var(--orange)" stroke-width="1" stroke-dasharray="3 3"/><circle cx="335" cy="116.7" r="6" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/><circle cx="423.3" cy="116.7" r="6" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="335" y="240" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--green)">threshold 25</text><text x="423.3" y="240" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--orange-ink)">threshold 33.3</text><rect x="72" y="118" width="350" height="131" fill="var(--red-soft)" opacity="0.35"/><text x="245" y="228" text-anchor="middle" font-size="10.5" fill="var(--red)">an α = 1 responder rejects in this range</text></svg><figcaption>Three responders' utility as a function of the offer. Each line crosses the dashed U = 0 line at its rejection threshold 100α/(1 + 2α). A larger α pushes the threshold right — but never past 50.</figcaption></figure>

**What should the proposer do?** He knows only the distribution of \(\alpha\). Fehr and Schmidt's fitted distribution is **30% with \(\alpha = 0\), 30% with \(\alpha = 0.5\), 30% with \(\alpha = 1\), 10% with \(\alpha = 4\)** — thresholds 0, 25, 33.3 and 44.4. Offering \(x\) earns \((100 - x) \times P(\text{threshold} \le x)\):

- Offer 1: only 30% accept; expected payoff \(99 \times 0.3 \approx\) **30**.
- Offer 25: 60% accept; expected payoff \(75 \times 0.6 =\) **45**.
- Offer 34: 90% accept; expected payoff \(66 \times 0.9 \approx\) **59**.
- Offer 45: everyone accepts; expected payoff \(55 \times 1 =\) **55**.

**The optimal offer is around 34, and the “rational” offer of 1 is among the worst available.** The second tab of the demo lets you dial this: set the population to “mostly selfish” and the optimum drops to 1; set it to “mostly fair” and the expected take from offering 1 goes to almost nothing. **Offering 40% is not kindness. It is arithmetic.**

The proposer's own \(\beta\) matters too. A proposer with \(\beta = 0.6\), even one certain the other side will accept anything, gets utility \((100 - x) - 0.6(100 - 2x) = 40 + 0.2x\) — **increasing in \(x\)** — so he gives 50 voluntarily. With \(\beta = 0.25\) he gets \(75 - 0.5x\), decreasing, and gives as little as he can. Fehr and Schmidt's \(\beta\) distribution was roughly 30% at 0, 30% at 0.25, 40% at 0.6 — which is why, in the dictator game, one group insists on an even split while another gives nothing.

**Two rival models.** Bolton and Ockenfels's 2000 **ERC** (equity, reciprocity and competition) says people care not about the gap with each player but about how far their **share of the total** is from \(1/n\) — nearly equivalent with two players, divergent with more. The deeper challenge comes from **intention-based models**. Rabin (1993) wrote “I am kind to those who mean to be kind to me” into game theory: my utility depends on whether I believe you *intended* to treat me well; Dufwenberg and Kirchsteiger (2004) extended it to sequential games. Why do intentions matter? Blount (1995): **the same 20/80 split is rarely rejected when it comes from a random number generator, and rejected about half the time when it comes from a person.** Falk, Fehr and Fischbacher's 2003 “mini-ultimatum” games are sharper: the proposer chooses between two fixed splits. When the alternative to 8/2 was 5/5, the 8/2 offer was rejected about 44% of the time; when the alternative was 10/0, the very same 8/2 was rejected only about 9%. **Same outcome, five-fold difference in rejection, and all that changed is what the proposer could have done instead.** Fehr–Schmidt looks only at outcomes and cannot explain this; intention models can, at a large cost in tractability. The practical compromise: use Fehr–Schmidt for magnitudes, and use intention models to remember that **the other side judges your choice set, not just the number you offered.**

### ③ Fairness in markets: snow shovels, reference transactions, and how competition dilutes fairness

In 1986 Daniel Kahneman, Jack Knetsch and Richard Thaler published “Fairness as a Constraint on Profit Seeking” in the *American Economic Review*, based on telephone surveys in Toronto and Vancouver. The most famous item: **“A hardware store has been selling snow shovels for 15 dollars. The morning after a large snowstorm, the store raises the price to 20 dollars.”** 82% called this unfair. Every textbook says this is what prices are for. The public said no.

From dozens of such questions they distilled the **reference transaction** and **dual entitlement**. Both sides hold a reference point ([[prospect-theory|Stage 8.2]]'s, transplanted into a market) for “the usual price, the usual wage, the usual profit.” **The firm is entitled to its reference profit; the customer to the reference price.** Hence:

- **Raising prices because costs rose is fair** (protecting the reference profit); **raising prices because demand rose is unfair** (invading the reference price). The blizzard did not make shovels costlier — it only made customers more desperate.
- **Cutting wages is unfair; failing to raise them is fair.** “A company with a small profit, in a town with high unemployment, cuts wages 7%” — 62% said unfair. “With 12% inflation, the company raises wages only 5%” — 78% said acceptable. Real pay falls 7% in both, but the first *takes* from the reference point and the second merely *fails to give*. This is loss aversion ([[prospect-theory|Stage 8.2]]) applied to pay — why nominal wages almost never fall and why employers quietly like a little inflation.
- **Because taking is worse than not giving, firms deliberately leave money on the table.** Restaurants do not raise prices on Friday night; ski resorts do not raise them when the powder is perfect. Not because they cannot do the sum, but because they have: **today's extra margin does not cover next year's absent customers.** [[dynamic-pricing|Stage 17.2]]'s Uber surge pricing, is the snow shovel in modern dress; Uber's fixes — advance warning, capped multipliers, switching off in disasters — are dual entitlement in code.

Fehr and Schmidt did something braver in 1999: they proved that **their own model stops biting in competitive markets** — and called this a strength. Consider *responder competition*: one proposer, three responders. The proposer announces \(x\); if any responder accepts, that responder gets \(x\), the proposer \(100 - x\), the other two 0. Let a responder with \(\alpha = 1\) think it through. If I reject, someone else will most likely accept; I get 0 and the inequality is **not reduced at all** — the proposer still gets \(100 - x\) and another responder gets \(x\). If I accept, at least I get \(x\). In the Fehr–Schmidt formula **rejection is worth it only when it actually reduces inequality**; with competitors present it reduces nothing and simply hands \(x\) to someone else. So any positive offer is accepted and offers collapse toward zero. Güth, Marchand and Rullière (1997) found exactly this: add responder competition and offers quickly fall below 20%, almost never rejected. In the mirror image — *proposer competition*, several proposers bidding for one responder — offers race toward 100%, as Roth and coauthors' 1991 “market game” had shown.

A clean rule follows: **fairness preferences are a hard constraint in bilateral relationships and a soft one in thick, anonymous markets.** The same person will reject a lowball salary offer one-on-one to preserve her dignity, and bid her marginal value on an auction site. [[market-design-principles|Stage 7.4]] praised market thickness; one reason thick markets pull prices toward supply and demand is that they **take the teeth out of fairness** — a rejection hurts no one. Platform designers should know which side they are on: matching long-term bilateral cooperation (freelancers and clients), fairness must be computed; matching anonymous one-shot transactions (ride-hailing, delivery), competition washes it out per transaction — but the snow-shovel effect survives in public opinion.

### ④ Fairness inside organizations: gift exchange, pay transparency and altruistic punishment

Inside organizations, fairness goes by the name **gift exchange**. George Akerlof (1982) proposed that firms pay above the market-clearing wage and workers reciprocate with above-minimum effort. Fehr, Kirchsteiger and Riedl (1993) tested it in the lab: employers post wages, workers choose costly, unenforceable effort. The rational prediction is minimum wage and minimum effort. Instead **higher wages bought higher effort**, and paying generously was profitable. This is a behavioral solution to [[moral-hazard|Stage 4.5]]'s moral-hazard problem: **when monitoring is impossible, a sense of fairness can substitute for part of the incentive contract.**

Say the limits honestly. Gneezy and List (2006) took gift exchange into the field — library data entry, door-to-door fundraising — giving one group a surprise raise. **The raise group worked harder for the first few hours, then the effect faded.** Gift exchange is strong in one-shot lab interactions and decays over the daily grind — unless repetition and reputation ([[folk-theorem|Stage 3.1]]'s shadow of the future) take over.

**Pay transparency and wage compression.** Card, Mas, Moretti and Saez (2012) exploited the online posting of University of California salaries and randomly told some employees the website existed. **Those who learned they earned below their unit's median reported sharply lower job satisfaction and more intention to job-hunt; those above the median were unmoved.** This is Fehr–Schmidt's \(\alpha > \beta\) in the field. It explains why wage distributions inside firms are far more compressed than productivity, and why firms mandating transparency should brace: **transparency does not make people happier; it makes the bottom half unhappier** — unless it comes with a rationale they accept ([[tournaments|Stage 10.2]]'s tournaments need an explainable ranking).

**Altruistic punishment.** Fehr and Gächter's 2000 public-goods experiment ([[public-goods|Stage 12.1]]'s free-rider problem) is the most important organizational finding here. Groups of four, 20 tokens each; the common pot is multiplied by 1.6 and shared equally (each token you contribute returns 0.4 to you, 1.6 to the group). Homo economicus contributes zero. Without punishment, first-round contributions average about half the endowment and then **decline round after round toward zero by round ten** — not because everyone is selfish, but because cooperators who see free riders refuse to keep being suckers. Add a punishment stage (spend 1 token to take 3 from a chosen player) and **cooperators pay to punish free riders though it brings them nothing; punished free riders raise their contributions; by round ten contributions approach the full endowment.** Fehr and Gächter's 2002 *Nature* paper called this “altruistic punishment,” a cornerstone of large-scale human cooperation. In Fehr–Schmidt terms, punishment is **spending 1 to reduce inequality by 3** — a bargain for a large enough \(\alpha\).

**Fairness as a constraint on incentive contracts.** [[optimal-contracts|Stage 10.1]]'s optimal-contract theory assumes the agent cares only about money and effort. Add \(\alpha\) and \(\beta\) and the rules change: **large bonus gaps within a team depress total effort** (the losers' \(\alpha\) term eats the incentive); **an appraisal perceived as unfair is worse than none** (the cheated employee “rejects the offer” by withdrawing effort or quitting); and **procedural fairness partly substitutes for outcome fairness** (rules announced in advance, reasons explained — the intention model translated into management).

### ⑤ The founder's fairness arithmetic: price increases, equity, layoffs and platform fees

Five founder decisions. A note first: this is framework and historical cases, not investment or legal advice.

**Price increases and the reference transaction.** Your SaaS goes from 20 to 30 dollars a month. If you say “because we added features,” users judge you against their reference price of 20 — they never asked for the features. If you say “our infrastructure costs rose 40%,” you are protecting your reference profit and acceptance is far higher. **Grandfather existing users** for a period and the increase becomes “pricing for new customers” rather than “taking from old ones” — the reference point is untouched and loss aversion never fires.

**Cofounder equity.** Hellmann and Wasserman (2017) studied the equity splits of several thousand startups: **roughly a third split equally**, many within minutes of the first conversation — “equal” is the one focal point ([[coordination-focal|Stage 2.2]]) that needs no argument. They also found that **teams that split equally and quickly were less likely to raise outside financing later.** Contributions are almost never equal, and an equal split postpones “who is doing more” to the moment the company is most fragile. This is the **fairness-versus-efficiency tension** of [[startup-equity|Stage 10.5]]. In Fehr–Schmidt terms, an equal static split zeroes the \(\alpha\) term on founding day; months later contributions diverge and \(\alpha\) grows fast on the side doing more — until that founder “rejects the offer.” The better design lets the split track contribution (vesting, milestones, dynamic equity), redefining fairness from “equal numbers” to “equal rules.”

**Layoffs and severance.** A layoff is a pure “taking from the reference point,” and it triggers the strongest fairness judgments — from those laid off and from those who stay, who judge what the company *could have done instead*, as in the mini-ultimatum game. Severance is evidence to the survivors that the company is fair even while hurting. **Executive pay cuts announced alongside the layoff** are a far cheaper signal than executive bonuses — the latter is an 8/2 split sitting next to an available 5/5.

**Platform fees.** In 2022 Etsy raised its transaction fee from 5% to 6.5% and thousands of sellers struck for a week. In 2023 Reddit began charging for API access and thousands of communities went dark. The common thread: **the level of the fee was never the main issue — changing the reference transaction was.** Give a cost-based reason, phase it in, grandfather incumbents, tie the new fee to new value, and the backlash shrinks. Announce it suddenly, unilaterally, “because we need more profit,” and you have priced snow shovels after a blizzard. [[platform-competition|Stage 11.4]] says two-sided pricing depends on elasticities; **one component of elasticity is the sense of fairness, and it responds far more to changes than to levels.**

**Negotiating with fairness-minded counterparts.** [[bargaining|Stage 2.5]] did the sum: against a Fehr–Schmidt population the best ultimatum offer is a third to 40%, not 1%. Two additions. **The other side judges your choice set** — show what you gave up alongside what you offer (“we could have insisted on exclusivity”) and rejection rates fall. And **convert one-shot negotiations into repeated ones** ([[folk-theorem|Stage 3.1]]) — in long relationships fairness is an asset, and a concession seen as fair comes back as reciprocity ([[reciprocity-trust|Stage 9.2]]).

**Fairness in the AI era.** Two live questions. First, **what “fairness preferences” do large language model agents display in ultimatum and dictator games?** An active research line casts models as proposers and responders and tests how prompts and roles shift them. There is no stable consensus number, and there should not be: a model's “preferences” are artefacts of training and alignment ([[mechanism-design-for-ai|Stage 19.2]]) and change with each version. Second, more practical: **AI negotiating agents must model human fairness preferences** ([[ai-agents-players|Stage 19.1]]). An agent offering the homo economicus 1% will be rejected systematically by real people; one that knows the \(\alpha\) distribution offers 34%. The question is not whether machines should be fair but whether they can compute people correctly.

### ⑥ Honest limits: audience effects, stakes, culture, and “markets teach fairness”

Steelman the critics first. **Critique one: much of the lab's “generosity” is an audience effect.** Hoffman, McCabe, Shachat and Smith (1994) ran “double-blind” dictator games in which not even the experimenter could see a subject's choice; giving fell sharply and about two thirds gave nothing. List (2007) added the option of *taking* money from the counterpart, and giving nearly vanished. **Dictator giving is largely a norm-following response to “what one does here,” not a stable altruism parameter.** Fehr–Schmidt's \(\beta\) (guilt) is the most fragile part of the model; \(\alpha\) is far more robust — ultimatum rejections survive double-blind conditions.

**Critique two: raise the stakes and fairness disappears.** Cameron (1999) ran ultimatum games in Indonesia with stakes near three months' expenditure; Andersen, Ertaç, Gneezy, Hoffman and List (2011) did so in India with stakes up to months of wages. The verdict is **measured**: proposers' offers barely change (still 30–40%), but **responders become markedly more willing to accept low-percentage offers at high stakes**. “Fairness vanishes at high stakes” is an exaggeration; “the price of fairness rises with the stakes” is accurate.

**Critique three: \(\alpha\) and \(\beta\) are fits, not discoveries.** The 30/30/30/10 distribution was **calibrated** to fit ultimatum, market-game and public-goods data simultaneously, not measured independently. The same person yields different \(\alpha\) estimates in different games; intentions, choice sets and anonymity all move it. The right use of the model is **qualitative prediction and order-of-magnitude estimation**, not point forecasts. [[replication-limits|Stage 9.5]] places this in the context of the replication crisis.

**Critique four — the deepest: markets teach fairness rather than corroding it.** The popular story is that markets make people selfish. Henrich's data say the opposite: **the more market-integrated a society, the closer to 50/50 its offers**; the most “selfish” offers came from groups least exposed to markets. The strongest explanation: market exchange means dealing repeatedly with strangers, which requires a norm of “fairness toward strangers too” — markets select for that norm and train it. This does not contradict “competition dilutes fairness”: **within a single thick-market transaction** fairness cannot move the price, while **people who live in markets** internalize stronger fairness norms. Markets disable fairness at the micro level and manufacture fairer people at the macro level.

So accept this lesson's conclusion at a discount. Fairness preferences are real, measurable and modelable, a hard constraint in bilateral relationships and inside organizations, and they belong in every pricing, equity, pay and negotiation design. But they vary with context, stakes, anonymity and culture; competition dilutes them in thick markets; and their “generosity” is half strategic defence and partly audience effect. **Treat fairness as a parameter to estimate, not a doctrine to believe.** The next lesson ([[reciprocity-trust|Stage 9.2]]) turns to its positive twin — reciprocity and trust, the social fuel of cooperation.

## @analogy
Imagine you and a friend win 100 dollars on a lottery ticket you bought, so you do the splitting. You say “99 for me, 1 for you.” Your friend flicks the dollar back and does not speak to you for six months. What he threw away was not a dollar but a declaration — **“I do not accept this position in this relationship”** — and he was willing to pay to make it. That is \(\alpha\): the shortfall is not just money, it is an injury, and past a point people would rather both have nothing.

Now you run a kebab stall at a night market, 5 dollars a skewer. A customer thinks it is too expensive and walks off. He has not “rejected” you — he has gone to the next stall. You earned 5 less, the next stall 5 more, and the inequality between you and him has not shrunk by a cent. That is why nobody at a night market expresses fairness by refusing to buy: **a rejection only means something when it can hurt the other party**, and in a market with substitutes it hurts no one. This is competition diluting fairness — not that customers stop caring, but that their caring has nowhere to land.

One more. It is pouring and you raise your umbrellas from 20 to 50 dollars. Economics says supply and demand; the queue says profiteering, and they will not buy from you on sunny days next year either. You did not get supply and demand wrong. You missed that **your customers carry a “usual price” in their heads**, and you took 30 dollars from that reference point — booked not as a price but as a judgment of your character. The owner who can do the sum hangs a sign in the rain: “Umbrellas 20 dollars, one per customer.” The 30 left on the table are buying next year.

Three scenes, one lesson: fairness is a real term in utility; it binds hard one-to-one and dissolves in markets with substitutes; and people judge it not by the level of a price but by whether you took something from the reference point.

## @misconceptions
- **“Rejecting a positive offer proves people are irrational.”** — The rejecter has done the sum precisely. Her utility contains an extra term, “how much less than you do I have”; rejecting 20 means giving up 20 but costing the other side 80 and closing a 60-point gap to zero. For anyone with \(\alpha \ge 0.33\) that is worth it. In the Fehr–Schmidt model rejection is a perfectly ordinary best response — the equilibrium of a different game. What is irrational is the model that assumed the other party cares only about money.
- **“Proposers offer 40% because people are naturally generous.”** — Remove the veto (dictator game) and average giving drops from about 40% to about 20%; make it double-blind and it falls toward zero. Of the 40% in the ultimatum game, about half is strategic defence against rejection, some is audience effect, and only the remainder is genuine \(\beta\). Against the Fehr–Schmidt population, an offer around 34 maximizes expected payoff — **offering 40% is arithmetic, not kindness.**
- **“Fairness preferences push market prices away from supply and demand.”** — The opposite: Fehr and Schmidt proved that under responder competition (one proposer, several competing responders) offers collapse toward zero, because no single rejection reduces inequality — someone else accepts. Fairness is a hard constraint in bilateral relationships and small groups and is diluted by competition in thick, anonymous markets. It shapes labour contracts, partnership splits and *changes* in prices, not marginal bids in an auction.
- **“If a price increase has an economic reason, customers will accept it.”** — Customers do not ask whether there is a reason; they ask which kind. Kahneman, Knetsch and Thaler's dual-entitlement rule: a cost-driven increase is fair (the firm protects its reference profit); a demand-driven increase is unfair (the firm invades the customer's reference price). Pricier shovels after a blizzard, pricier umbrellas in the rain, eight-times surge fares — all impeccable economics, all failed fairness tests, and customers settle unfair bills with next year's feet.
- **“A 50/50 equity split is the fairest, so it is the most stable.”** — Equal is the focal point on founding day; once contributions diverge, it becomes the unfairness in the eyes of whoever is doing more — and that founder eventually “rejects the offer.” Hellmann and Wasserman (2017) found that teams that split equally and quickly fared worse in later financing. Fairness is not equal numbers. Defining it as equal rules (vesting, contribution-tracking, dynamic equity) is far more stable than defining it as equal outcomes.

## @quiz
1. The pie is 100 and the responder's Fehr–Schmidt parameter is \(\alpha = 1\). What is the minimum offer the responder will accept?
   - [ ] 1
   - [ ] 25
   - [x] 33.3
   - [ ] 50
   > Acceptance requires \(x - \alpha(100 - 2x) \ge 0\), i.e. \(x \ge 100\alpha/(1 + 2\alpha)\). With \(\alpha = 1\) that is \(x \ge 100/3 \approx\) **33.3**. With \(\alpha = 0.5\) it is 25; as \(\alpha\) grows without bound the threshold approaches 50, so nobody rejects an even split.

2. The population is 30% \(\alpha = 0\), 30% \(\alpha = 0.5\), 30% \(\alpha = 1\) and 10% \(\alpha = 4\). Roughly what is the proposer's expected payoff from offering 34?
   - [ ] About 30
   - [ ] About 45
   - [x] About 59
   - [ ] About 66
   > Thresholds are 0, 25, 33.3 and 44.4. An offer of 34 clears the first three groups (90% accept), so expected payoff \(= (100 - 34) \times 0.9 = 66 \times 0.9 \approx\) **59.4**. Offering 1 is accepted by only 30% (about 30); offering 45 is accepted by all but leaves only 55. The optimum sits near one third.

3. Fehr and Schmidt predict that in a market game with one proposer and several competing responders, offers collapse toward zero. Why?
   - [ ] Competition makes responders selfish (\(\alpha\) falls to 0)
   - [x] No single responder's rejection reduces inequality — someone else accepts, so rejecting just hands \(x\) to a rival
   - [ ] The proposer gains bargaining power under competition
   - [ ] The responders collude to drive offers down
   > \(\alpha\) is unchanged. What changes is the consequence of rejecting. In the bilateral game, rejection closes the gap \((100 - 2x)\) to zero and so reduces inequality; under responder competition, if I reject and someone else accepts, the proposer still gets \(100 - x\), the inequality is untouched, and I go from \(x\) to 0. **Rejection loses its teeth**, so any positive offer is accepted. Hence fairness is a hard constraint bilaterally and a soft one in thick markets.

4. By Kahneman, Knetsch and Thaler's (1986) dual-entitlement rule, which price increase is most likely to be judged fair by customers?
   - [x] A supplier raises its prices 20%, and the store raises its retail price 20%
   - [ ] After a blizzard, a hardware store raises snow shovels from 15 to 20 dollars
   - [ ] A concert sells out, so the promoter doubles ticket prices
   - [ ] An amusement park raises admission 30% during the summer peak
   > Dual entitlement: the firm is entitled to its reference profit, the customer to the reference price. **A cost-driven increase protects the reference profit and is judged fair**; the other three are demand-driven increases that invade the customer's reference price — the snow-shovel item drew an 82% “unfair” verdict.

5. In Falk, Fehr and Fischbacher's (2003) mini-ultimatum experiments, the same 8/2 split was rejected about 44% of the time when the alternative was 5/5 and only about 9% when the alternative was 10/0. Which model does this most directly support?
   - [ ] Fehr–Schmidt inequity aversion (outcomes only)
   - [ ] The standard self-interest model
   - [x] Intention-based reciprocity (Rabin 1993; Dufwenberg–Kirchsteiger 2004)
   - [ ] The ERC share model (Bolton–Ockenfels 2000)
   > The final allocation is identical (8/2) in both cases, so outcome-only models (Fehr–Schmidt, ERC) predict identical rejection rates, and self-interest predicts none. Only **intention models** explain the gap: the responder judges what the proposer could have done — choosing 8/2 over 5/5 is malice, choosing 8/2 over 10/0 is restraint. For founders: your counterpart judges your choice set, not just the number.

## @further
- [Fehr & Schmidt (1999), “A Theory of Fairness, Competition, and Cooperation”, QJE — the original inequity-aversion model](https://academic.oup.com/qje/article/114/3/817/1848113)
- [Kahneman, Knetsch & Thaler (1986), “Fairness as a Constraint on Profit Seeking”, AER — snow shovels, reference transactions and dual entitlement](https://www.jstor.org/stable/1806070)
- [Henrich et al. (2001), “In Search of Homo Economicus: Behavioral Experiments in 15 Small-Scale Societies”, AER P&P](https://www.aeaweb.org/articles?id=10.1257/aer.91.2.73)
- [Fehr & Gächter (2002), “Altruistic punishment in humans”, Nature — costly punishment in public-goods games](https://www.nature.com/articles/415137a)
- [Camerer (2003), Behavioral Game Theory, Princeton University Press — the survey of ultimatum and dictator experiments](https://press.princeton.edu/books/hardcover/9780691090399/behavioral-game-theory)
