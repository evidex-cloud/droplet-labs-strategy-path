---
id: rent-seeking
prereqs: public-goods, tournaments
demo: rent-seeking-contest
---

# Rent-Seeking & Public Choice: Buchanan, Tullock & the Game of Politics

## @hook
The textbook says the social cost of monopoly is a small triangle — Harberger measured it in 1954 at roughly 0.1% of GDP. In 1967 Gordon Tullock asked a sharper question: **if a monopoly right is worth $10M a year, how much will people spend fighting for it?** The answer: up to nearly the whole $10M — on lobbying, litigation, licences and favours — and not one dollar of it becomes a product. That is **rent-seeking**. Public choice turns the same “self-interest” lens we point at consumers and firms onto voters, politicians and bureaucrats, and gets “politics without romance.” In this lesson we use the Tullock contest of [[tournaments|Stage 10.2]] to price rent-seeking, the Olson logic of [[public-goods|Stage 12.1]] to explain why bad policies pass, and Buchanan's inversion of the problem: **don't look for better people — design better rules.**

## @intuition
Start with a number that should bother you.

In 1954 Arnold Harberger estimated the deadweight loss from monopoly in US manufacturing — the welfare lost by people priced out by the monopoly markup. The result was embarrassingly small: **roughly 0.1% of GDP**. If that is all monopoly costs, why the fuss?

Gordon Tullock's 1967 answer: you measured the wrong thing. The extra money the monopolist takes from consumers — the **rent** — appears in the standard diagram as a transfer from one pocket to another, so it does not count as a loss. But rents do not fall from the sky. **Someone has to win them.** Who gets the import licence, the exclusive franchise, the favourable tariff — that is a contest. Contests cost money: lobbyists, lawyers, ex-ministers hired as advisers, campaign donations. The money spent this way **becomes neither a product nor a transfer**. It burns. Tullock's intuition: if a rent is worth $10M and the fight for it is open, the fighters together will spend up to nearly $10M — exactly as the contestants of [[tournaments|Stage 10.2]]'s tournaments turned the prize spread into effort. In 1974 Anne Krueger named the phenomenon **rent-seeking** and estimated that rents tied to import licences in 1960s India were about 7% of GNP; in Turkey, about 15%. That is not 0.1%.

Rent-seeking is only the most famous product of public choice. The school's core move is a single, bold step: **apply the self-interest assumption we use for consumers and firms to voters, politicians and bureaucrats too.** James Buchanan called it “politics without romance.” Traditional welfare economics assumed that markets fail and government fixes them — as though government were a benevolent, all-knowing repairman. Public choice replies: government is made of people — politicians want votes, bureaucrats want budgets, voters want an easy life. **If you assume self-interest when analysing markets and sainthood when analysing government, your model is inconsistent.**

Once you think that way, many “why” questions get answers:

- Why do voters know so little about policy? Anthony Downs, 1957: because knowing pays so badly. Your vote decides a national election with probability around one in ten million; even if the right policy is worth $10,000 to you, learning about it is worth \(\$10{,}000 \times 10^{-7}\) = a tenth of a cent. **Rational ignorance** is rational.
- Why does a policy that benefits 4,000 people and harms 300 million pass? Because the 4,000 gain $250,000 each and will organise and lobby, while the 300 million lose $10 each and nobody flies to Washington over $10. [[public-goods|Stage 12.1]]'s Olson logic in political form: **concentrated benefits beat diffuse costs.**
- Why do regulators so often end up speaking for the industry they regulate? George Stigler, 1971: because the industry cares most, knows most and spends most on regulation, so over time the regulator is **captured**.

It sounds bleak. But the point of Buchanan and Tullock's 1962 The Calculus of Consent is **design**, not bleakness. If politics is a game, study the rules the way mechanism design does in [[what-is-mechanism-design|Stage 5.1]]. How many people must agree before a law binds everyone? Simple majority is not sacred; it is one trade-off between the cost of deciding and the cost of being coerced. What is a constitution? A commitment device ([[chicken-commitment|Stage 2.3]]) that ties the hands of future majorities. That line of thought later became independent central banks, supermajorities, term limits, sunset clauses and auctioned licences — the spectrum auctions of [[combinatorial-auctions|Stage 6.4]] turned a rent that would have burned into public revenue.

For a founder this cuts two ways. First, **you will be a victim of rent-seeking**: licences, certifications, compliance costs, incumbents paying to make regulation hostile to you — and you need to compute whether a lobbying fight is worth entering. Second, more uncomfortably, **you will be a rent-seeker too**: once inside the door, narrowing it looks attractive; and inside your company, politicking over promotions and budgets is a miniature rent-seeking contest — Milgrom and Roberts's 1988 **influence activities**, with organisational antidotes.

**In this lesson we break it into six pieces:**

- **① Politics without romance: Buchanan, Tullock and Downs's rational ignorance**
- **② The cost of rent-seeking: the Tullock contest, Harberger's triangle and the Tullock paradox**
- **③ Concentrated benefits, diffuse costs: regulatory capture and bootleggers and Baptists**
- **④ Change the rules, not the people: constitutions, supermajorities, auctions and voting with your feet**
- **⑤ The founder's map of rent-seeking: lobby or build, the incumbent's temptation and office politics**
- **⑥ Honest limits: cynicism, expressive voting and dissipation well below 100%**

## @mechanics
### ① Politics without romance: Buchanan, Tullock and Downs's rational ignorance

Public choice begins with **methodological consistency**. The same person we assume compares prices in the supermarket is assumed, in the voting booth, to think only of the public good — which makes no sense. Buchanan and Tullock's The Calculus of Consent (1962; Buchanan's 1986 Nobel) did three things.

**First, it separated constitutional choice from ordinary politics.** Ordinary politics is playing under given rules; constitutional choice is choosing the rules. Choosing rules, you do not know whether you will later be in the majority or the minority — this **veil of uncertainty** makes people prefer fair rules to partisan ones (nine years before Rawls's veil of ignorance).

**Second, every decision rule carries two costs.** Suppose a law needs the agreement of a fraction \(m\) of the \(N\) members.

- **External cost \(E(m)\)**: the cost of others using the rule to make you do what you would not choose. The smaller \(m\), the easier it is to coerce you; at unanimity (\(m = 100\%\)) the external cost is zero, because nothing can be done to you without your consent. So \(E(m)\) falls in \(m\).
- **Decision cost \(D(m)\)**: the cost of negotiating, delaying and vote-buying to assemble a fraction \(m\). The larger \(m\), the more the last holdouts can demand — under unanimity any one person can hold the decision hostage. So \(D(m)\) rises in \(m\), steeply near 1.

The optimal threshold \(m^{*}\) minimises **\(E(m) + D(m)\)**. With illustrative shapes \(E(m) = 100 \cdot (1 - m)^{2}\) and \(D(m) = 12 \cdot [m/(1.02 - m)]^{1.2}\): at \(m = 50\%\), \(E = 25\) and \(D \approx 11.4\), total \(\approx 36.4\); at \(m = 67\%\), total \(\approx 37.1\); at \(m = 90\%\), \(D\) alone \(\approx 135\). The minimum sits at **\(m^{*} \approx 59\%\)** — not 50%. Buchanan and Tullock's conclusion: **there is nothing sacred about simple majority**. Decisions with large external costs (seizing property, amending the constitution) deserve higher thresholds, routine matters lower ones. The demo's third tab lets you reshape the curves.

**Third, logrolling.** I care about bill A, you about B; we trade votes and both pass. This can express intensity of preference (which [[voting-social-choice|Stage 12.3]]'s one-person-one-vote cannot) — or bundle two bills that each harm the majority into a package that passes.

Downs (1957) added the voter. **Rational ignorance**: the probability that one vote decides a national election is on the order of one in ten million (Gelman, Silver and Edlin's 2012 estimate for a US presidential election averages about one in sixty million, higher in swing states). If the right choice is worth $10,000 to you, the expected value of becoming informed is about a tenth of a cent. The conclusion is not that voters are stupid but that **not investing in information is the voter's rational choice** — which hands concentrated interest groups a huge informational advantage, and sets up part ③.

### ② The cost of rent-seeking: the Tullock contest, Harberger's triangle and the Tullock paradox

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowRSen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Harberger measured the triangle; Tullock said the rectangle burns too</text><rect x="70" y="130" width="200" height="80" fill="var(--orange-soft)" stroke="var(--orange-line)"/><polygon points="270,130 270,210 470,210" fill="var(--red-soft)" stroke="var(--red)" stroke-width="1"/><line x1="70" y1="250" x2="590" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="70" y1="250" x2="70" y2="40" stroke="var(--line)" stroke-width="1.5"/><line x1="70" y1="50" x2="570" y2="250" stroke="var(--blue)" stroke-width="2"/><line x1="70" y1="210" x2="570" y2="210" stroke="var(--green)" stroke-width="2"/><line x1="270" y1="130" x2="270" y2="250" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 3"/><line x1="70" y1="130" x2="270" y2="130" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 3"/><text x="540" y="238" text-anchor="end" font-size="11" fill="var(--blue)">Demand P = 100 − Q</text><text x="575" y="205" text-anchor="end" font-size="11" fill="var(--green)">Marginal cost = 20</text><text x="52" y="134" text-anchor="end" font-size="11" fill="var(--muted)">P=60</text><text x="52" y="214" text-anchor="end" font-size="11" fill="var(--muted)">P=20</text><text x="270" y="266" text-anchor="middle" font-size="11" fill="var(--muted)">Q=40 (monopoly)</text><text x="470" y="266" text-anchor="middle" font-size="11" fill="var(--muted)">Q=80 (competition)</text><text x="600" y="266" text-anchor="end" font-size="11" fill="var(--muted)">Q →</text><text x="170" y="165" text-anchor="middle" font-size="12" font-weight="700" fill="var(--orange-ink)">Rent = 40 × 40 = 1,600</text><text x="170" y="182" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">Textbook: just a transfer</text><text x="170" y="196" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">Tullock: burned by the contestants</text><text x="325" y="200" text-anchor="start" font-size="11" font-weight="700" fill="var(--red)">Harberger triangle = 800</text><path d="M300 90 L200 122" stroke="var(--orange)" stroke-width="1.5" marker-end="url(#arrowRSen)"/><text x="305" y="88" text-anchor="start" font-size="11" fill="var(--ink)">4 lobbyists, r = 1: burn 3/4 × 1,600 = 1,200</text><text x="305" y="104" text-anchor="start" font-size="11" fill="var(--ink)">Total social cost = 800 + 1,200 = 2,000, 2.5× the triangle</text></svg><figcaption>A market with demand P = 100 − Q and marginal cost 20. The monopolist charges 60 and sells 40 units: the rent (teal rectangle) is 1,600 and the deadweight loss (red triangle) is 800. Harberger measured only the triangle; Tullock pointed out that the rectangle itself gets spent by those competing for it — four symmetric lobbyists burn 1,200.</figcaption></figure>

Tullock's 1967 title says it all: “The Welfare Costs of Tariffs, Monopolies, and Theft.” Theft merely moves wealth from A to B — no textbook deadweight loss. But society's real cost of theft is locks, insurance, police and the thief's lost working hours. **Rents are the same: as long as a rent can be competed for, the cost of competing is a real social cost.**

**How big?** [[tournaments|Stage 10.2]] already derived the Tullock contest. With \(n\) symmetric contestants each spending \(x_i\), contestant \(i\) wins the rent \(V\) with probability

$$
\begin{aligned}
&p_i = \frac{x_i^{r}}{x_1^{r} + x_2^{r} + \dots + x_n^{r}}\\
&\text{symmetric equilibrium: } x^{*} = \frac{r\cdot(n-1)\cdot V}{n^{2}}\\
&\text{total spending} = n\cdot x^{*} = \frac{r\cdot(n-1)}{n}\cdot V
\end{aligned}
$$

The exponent \(r\) measures how decisive money is: \(r = 1\) is lottery-like; larger \(r\) approaches “biggest spender wins.” Take \(r = 1\), a **$10M** tariff rent and **four lobbyists**: each spends \((3/16)\cdot\$10\text{M} = \$1.875\text{M}\), together **$7.5M burned** — 75% of the rent. Each lobbyist's expected payoff is \(\$10\text{M}/4 - \$1.875\text{M} = \$0.625\text{M}\) — each still comes out ahead; most of the rent simply reaches nobody. With \(n = 2\) the burn is 50%; with \(n = 10\), 90%; **as \(n \to \infty\) it approaches 100% — the rent is fully dissipated.** If \(r\) exceeds \(n/(n - 1)\) no pure-strategy equilibrium exists; Baye, Kovenock and de Vries (1994) showed that the mixed-strategy equilibria dissipate the rent fully in expectation.

**Asymmetric contestants.** In reality the incumbent knows the regulator and pays less per unit of “influence.” Let the incumbent's cost per unit of influence be 0.5 and yours (the challenger's) be 1, with rent \(V\) and \(r = 1\). This is equivalent to the incumbent having an effective valuation of \(2V\) against your \(V\). Equilibrium (Stein's 2002 formula): total influence \(X = (n - 1)/\sum(1/V_i) = 1/(1/(2V) + 1/V) = 2V/3\); the incumbent's influence \(x_1 = X(1 - X/(2V)) = 4V/9\); yours \(x_2 = X(1 - X/V) = 2V/9\). **The incumbent wins with probability \(2/3\), you with \(1/3\).** In money: the incumbent spends \(0.5 \times 4V/9 = 2V/9\); you spend \(2V/9\) — **the same outlay, and it wins twice as often.** With \(V = \$10\text{M}\): you spend $2.22M for a 33% chance, expected payoff \(\$3.33\text{M} - \$2.22\text{M} = \$1.11\text{M}\); the incumbent spends $2.22M for 67%, expected payoff $4.44M. Total dissipation 44% — below the symmetric 50%, because asymmetry makes the weaker side pull back. The demo's “asymmetric cost” toggle computes exactly this.

**The Tullock paradox.** If the rents decided by politics are so large — a multi-trillion-dollar federal budget, tariffs and subsidies worth billions — why is the total spent on lobbying and campaigns so small? Tullock raised the question in 1972; Ansolabehere, de Figueiredo and Snyder's 2003 paper is titled, bluntly, “Why Is There So Little Money in U.S. Politics?” They note that total federal campaign contributions around 2000 were about $3 billion, overwhelmingly from individuals — trivial next to the stakes. At full strength the puzzle says: if rent-seeking theory is right, there should be far more money. The candidate answers: (a) **uncertainty** — money does not buy policy with certainty; politicians renege, courts overturn, so the expected value of the rent is far below its face value; (b) **coordination among firms** — firms in one industry want the same rent, so lobbying is a public good in the sense of [[public-goods|Stage 12.1]] and everyone free-rides (which is why industry associations exist); (c) **regulation is a repeated game** — [[folk-theorem|Stage 3.1]]'s logic: regulators and industries live together for decades, and revolving doors and post-career jobs are deferred payments that never appear in donation statistics; (d) money is only one form of influence. The paradox is a reminder that **the Tullock formula is an upper bound, not a forecast.**

### ③ Concentrated benefits, diffuse costs: regulatory capture and bootleggers and Baptists

Why does a policy whose total benefit is smaller than its total cost pass? Carry the Olson logic of [[public-goods|Stage 12.1]] into the legislature.

A policy gives \(k\) people a total benefit \(G\) and spreads a total cost \(C\) over \(N\) people. Each beneficiary's stake is \(G/k\); each loser's is \(C/N\). **Willingness to organise rises with the per-capita stake and falls with group size** (bigger groups free-ride more and monitor less). Illustrative numbers: \(k = 4{,}000\) growers, \(G = \$1\text{B}\) — $250,000 each; \(N = 330\) million consumers, \(C = \$3.3\text{B}\) — $10 each. Total welfare \(G - C = -\$2.3\text{B}\): a bad policy. Yet one side has $250,000 per head at stake and knows each other; the other has $10 per head and does not. **Only one side shows up.** The demo's second tab makes the “probability of organising” an editable logistic function of per-capita stake and group size: **shrink the beneficiary group, enlarge the loser group, and the pass probability climbs** — even as welfare gets worse.

Stigler (1971) pushed the logic into the agency itself: **regulation is typically acquired by the industry and operated for its benefit** — restricting entry, fixing prices, suppressing substitutes. Peltzman (1976) generalised it: the regulator maximises political support across industry and consumers, leaning toward whichever side is better organised. Classic cases:

- **Sugar.** US quotas and tariffs have kept domestic sugar prices above world prices for decades; a few thousand growers benefit, and the cost is a few dollars per person per year — nothing anyone writes to a senator about.
- **Taxi medallions.** New York's medallion is a rent **created** by a numerical cap; around 2013–2014 a single medallion sold for more than $1 million. The entry of Uber and Lyft was **rent destruction**: prices fell to roughly the low hundreds of thousands — and many holders were drivers who had borrowed to buy, so the destroyed rent landed on them, which is where the political backlash came from.
- **Occupational licensing.** Kleiner and Krueger's surveys estimate that roughly a quarter to nearly thirty percent of US workers need a government licence, from barbers to interior designers. The stated reason is always public protection; the effect is often higher incumbent incomes and less entry.
- **Zoning.** Fischel's 2001 “homevoter hypothesis”: homeowners, the best-organised group in local politics, protect their largest asset by restricting new housing, at the expense of dispersed future residents.
- **Patent thickets and evergreening.** Dozens of peripheral patents around a core one; a reformulation filed just before expiry — rules used to extend a rent.

**Bootleggers and Baptists** (Yandle, 1983). Prohibition-style laws are pushed by two groups: Baptists on moral grounds and bootleggers because prohibition is good for business. Nearly every rent-seeking regulation has this structure: **sincere moral advocates supply the public language, beneficiaries supply the money and the organisation.** When a “consumer protection” rule happens to raise new entrants' costs, ask first: who is the bootlegger?

On the bureaucratic side, Niskanen (1971) modelled bureaucrats as **budget maximisers**; Dunleavy's (1991) “bureau-shaping” critique replies that senior officials care more about the nature of their work — policy over delivery — and contract out the routine rather than growing budgets. Both beat “selfless public servant.”

### ④ Change the rules, not the people: constitutions, supermajorities, auctions and voting with your feet

Public choice's most constructive conclusion: **since rent-seeking is a rational response to the rules, change the rules.** This is the mechanism-design stance of [[what-is-mechanism-design|Stage 5.1]] — fix the goal, then let self-interested people produce it in equilibrium. The toolkit:

**Constitutions as commitment devices** ([[chicken-commitment|Stage 2.3]]). Take property, speech and procedure out of ordinary majority rule — part ①'s high-external-cost decisions go under high thresholds.

**Supermajorities and term limits.** Requiring two-thirds for tax changes or amendments moves right along the \(E(m) + D(m)\) curve; term limits shorten the shadow of the repeated game between politicians and interest groups (at the cost of experience).

**Delegation to independent agencies.** Rogoff's 1985 “conservative central banker”: hand monetary policy to someone who dislikes inflation more than society does, and society is better off, because the pre-election temptation to print money disappears. Independent regulators follow the same logic: **take the power to allocate rents away from the people easiest to lobby.**

**Auctions instead of beauty contests.** The most elegant item in the box. If a spectrum licence, a taxi medallion or an import quota is awarded by officials, it triggers a Tullock contest — \(n\) applicants each spend on influence and the rent burns. If it is **auctioned**, the same competition becomes a **transfer**: the winner pays close to \(V\) into the treasury and the losers spend nothing. The “auction it instead” button in the demo's first tab shows it: same \(n\) people, same rent, but dissipation drops from \((n - 1)/n \cdot V\) to about zero and public revenue rises from zero to about \(V\). Before the FCC auctions of [[combinatorial-auctions|Stage 6.4]] and [[case-fcc-spectrum|Stage 15.2]], the US used comparative hearings and then lotteries — and the lottery era produced swarms of shell companies formed only to win and flip licences. From 1994 auctions sent tens of billions of dollars to the treasury instead.

**Sunset clauses.** Let a regulation lapse after \(N\) years unless re-justified — the incumbent must re-fight for the rent and opponents get a rallying point.

**Transparency — and its limits.** Lobbying registers usually raise the cost of rent-seeking. But Prat's 2005 “The Wrong Kind of Transparency” notes that **public roll-call votes make collusion easier to enforce** — an interest group can verify that the legislators it paid voted as promised, the monitoring logic a cartel needs in [[collusion-cartels|Stage 3.4]]. So transparency belongs on who met whom and who received what, not necessarily on every vote.

**Competition among jurisdictions.** Tiebout (1956): if people and capital can move between cities, “voting with your feet” disciplines local government — a city that feeds interest groups loses residents. The limits: moving is costly, the poor cannot move, and jurisdictions can race to the bottom.

**The critique of public choice, at full strength.** Green and Shapiro's Pathologies of Rational Choice Theory (1994): many public-choice predictions fail empirically — people vote anyway, and legislators' votes are heavily shaped by ideology. Kalt and Zupan (1984) found that in US Senate votes on strip-mining regulation, after controlling for economic interests, **ideology still explained most of the variation**. The reply: public choice never needed people to be pure money-machines; it demands only **consistency** — the same preferences, constraints and method on both sides of the market–government line. People have ideology and public spirit ([[fairness|Stage 9.1]]), but institutions decide how far those good intentions get.

### ⑤ The founder's map of rent-seeking: lobby or build, the incumbent's temptation and office politics

**(This section is about frameworks and historical cases, not legal or investment advice.)**

**Lobby or build?** Treat the regulatory fight as a Tullock contest. You want to enter a market; the incumbent lobbies to ban your model. Part ②'s numbers: rent $10M, the incumbent's cost of influence half of yours; you spend $2.22M for a 33% chance and an expected payoff of $1.11M. The alternative is to **build around**: a different regulatory classification, a different first market, a product shaped so it needs no licence. If “around” costs less than $2.22M and succeeds with probability at least 33%, skip the lobbying war. In an asymmetric contest the weaker side's best move is usually to spend little — or not compete at all.

**Regulatory entrepreneurship** (Pollman and Barry, 2017). Uber, Airbnb and Tesla's direct sales shared a strategy: grow the user base in a legal grey zone first, then turn users into a political force. Its core is **reversing Olson** — users are the diffuse side (low stake per head, huge numbers), and a one-tap “email your councillor” button drives the cost of organising to near zero, so the diffuse side shows up for the first time. The ethical and compliance risks are real (grey can turn out to be black), but the structure matters: **political games are often won by whoever organises their own side more cheaply.**

**The incumbent's temptation.** You are inside the door. Someone proposes “a certification scheme to protect consumers” — with standards you already meet and a new entrant would need two years to satisfy. You have just **become Stigler's industry**. This is the regulatory version of raising rivals' costs from [[entry-deterrence|Stage 11.2]]: compliance is a fixed cost for the large firm and an entry barrier for the small one. It helps short-term and long-term turns you into a company that lives on a rent rather than a product — and rents get destroyed by the next Uber.

**Standards bodies are rent-seeking arenas** too: whoever's patent is written into the standard collects licence fees for decades, and standard-essential-patent litigation is a Tullock contest over that rent.

**Rent-seeking inside the firm.** Milgrom and Roberts's 1988 **influence activities**: wherever someone has discretion over promotions, budgets or project ownership, others will spend time influencing that person — reports written for the boss's eyes, coalition-building, credit-grabbing. Those hours come out of production, as the lobbyist's dollars come out of product. Their antidotes line up strikingly with part ④: **rigid rules that limit discretion** (the more mechanical the rule, the less lobbying pays); **pay compression** (a smaller promotion gap means a less intense contest — the flip side of [[tournaments|Stage 10.2]]'s “the spread drives dissipation”); and **handing influenceable decisions to outsiders or algorithms**. A startup has almost no influence activity at 30 people; at 300 it is one of the largest hidden costs. Writing rules down early is cheap insurance.

**Crony capitalism — and its strongest defence.** In weak-institution emerging markets, relationships are themselves rents: Fisman (2001) found that when rumours about President Suharto's health circulated in Indonesia, firms connected to his family fell more — the market had priced “connection,” an asset that goes to zero on regime change. But steelman the other side first: where contracts and courts are unreliable, **relationships substitute for weak institutions** — they lower transaction costs and provide enforcement (Greif's Maghribi traders in [[institutions-equilibria|Stage 12.5]]). The distinction that matters: is the relationship **filling an institutional gap**, or **using institutions to manufacture a rent**?

**Two new arenas in the AI era.** First, AI regulation is itself becoming a rent-seeking arena. One side argues for licensing, registration and safety audits for large models on grounds of risk externalities; the other points out that such regimes' fixed costs favour large incumbents and squeeze open models and small teams. Both sides have sincere Baptists and bootleggers — ask part ③'s question: **whose costs rise, and who collects the rent?** Second, AI drives the marginal cost of lobbying toward zero. The FCC's 2017 net-neutrality consultation received about 22 million comments, of which the New York Attorney General's 2021 investigation found roughly 18 million fake (templates and stolen identities, at the time); generative AI makes flooding cheap and hard to detect. When “public comment” — a signal in the sense of [[signaling-lemons|Stage 4.2]] — costs nothing to send, it stops carrying information. [[ai-debias-hypernudge|Stage 19.5]] takes up how comment mechanisms need redesigning, and [[founder-strategy-ai|Stage 19.6]] what founders should do.

### ⑥ Honest limits: cynicism, expressive voting and dissipation well below 100%

Public choice is a powerful lens with real weaknesses — Buchanan himself said so most clearly.

**The risk of cynicism.** “Politics without romance” slides easily into “all politics is rent-seeking.” Buchanan warned repeatedly that the purpose of public choice is to **improve rules**, not to prove all public action futile. If everyone believes politics is only loot-sharing, public spirit collapses in a self-fulfilling way — itself a [[coordination-focal|Stage 2.2]] coordination game.

**It under-predicts public spirit.** People vote and give to causes that return nothing to them. Brennan and Lomasky's 1993 **expressive voting** offers an explanation consistent with rationality: since one vote barely affects the outcome, people treat voting as an expression of identity and values — which explains both why they turn out and why they may vote for policies whose consequences they would not actually want to bear (“cheap moral expression”). The social-preference evidence of [[fairness|Stages 9.1]] and 9.2 is something public choice must integrate rather than wave away.

**Empirical dissipation is well below 100% — but not always below.** Field estimates (tariffs, licences, procurement) usually find outlays far below the rent, for the Tullock-paradox reasons. Laboratory contests, by contrast (Sheremeta's 2013 survey), frequently show **over-dissipation** — subjects spend more than Nash predicts, consistent with [[level-k|Stage 9.3]]'s non-equilibrium behaviour and [[overconfidence|Stage 8.4]]'s overconfidence. The formula gives structure, not point predictions.

**Institutions differ enormously.** The same self-interested people spend 1% of their energy on rent-seeking in one country and 30% in another. That is a difference in **equilibrium**, not in human nature: in a rent-seeking society, rent-seeking is each person's best response to everyone else's. That is the subject of [[institutions-equilibria|Stage 12.5]]: institutions are equilibria, not just rules on paper. Public choice says rules matter; the next lesson says why rules hold — and why they collapse.

## @analogy
Picture a village with a $100,000 bridge budget each year, awarded by the village head to one construction crew.

In year one the head decides “on the merits.” Four crews each take him to dinner, send gifts and hire his nephews — about $19,000 each, $75,000 in all. The bridge is the same bridge; the village is $75,000 poorer. That is the Tullock contest: **what is being fought over is a transfer, but the fight itself is a real loss.**

In year two the village changes the rule: **sealed bids, lowest price wins.** The four crews still compete, but by cutting their price — nobody buys the head dinner, because dinner no longer helps. The winning price lands near cost and the savings stay in the village. Same crews, same rent; only “approval” was swapped for “auction,” and the money that used to burn now stays home.

In year three the winning crew proposes: “for safety, only crews with a village construction certificate should be allowed to bid.” It helps draft the standard — which it meets, of course, and which the others would need two years to satisfy. The elders think “safety” sounds right (the Baptists); the crew quietly counts future profits (the bootlegger). What saves the village is not a better head but a rule: **any certification requirement needs two-thirds of the village to agree, and expires after five years.**

Those three years are the demo's three tabs: the rent-seeking contest, the auction that turns dissipation into transfer, and constitutional choice. The people did not change. The rules did.

## @misconceptions
- **“The social cost of monopoly is the deadweight-loss triangle.”** — That is only what Harberger measured (about 0.1% of GDP). Tullock (1967) showed the rent itself — the rectangle — gets spent by those competing for it: \(n\) symmetric contestants with \(r = 1\) burn \((n - 1)/n\) of it. In the figure the triangle is 800 and four lobbyists burn 1,200, so the total is 2.5 times the triangle. **If a rent can be competed for, the cost of competing is a real social cost.**
- **“Public choice says politicians are corrupt and government is useless.”** — Its claim is **methodological consistency**: analyse markets and government with the same self-interest lens, then compare rules. The Calculus of Consent is a book about **how to design a better constitution**, not an anti-government manifesto, and Buchanan warned repeatedly against the slide into cynicism.
- **“Simple majority is the fairest, most natural decision rule.”** — Buchanan and Tullock showed it is just one possible minimum of external cost \(E(m)\) plus decision cost \(D(m)\). Decisions with high external costs (seizing property, amending the constitution) warrant higher thresholds; routine matters lower ones. The illustrative curves in this lesson have their optimum near 59%, and reshaping the curves moves it.
- **“So little money goes into lobbying — rent-seeking theory must be wrong.”** — That is the Tullock paradox, and it has answers: policy is uncertain, firms in the same industry free-ride on each other (lobbying is a public good), regulation is a repeated game (revolving doors and deferred payments never show up in donation data), and influence has non-monetary forms. The right conclusion: **the Tullock formula is an upper bound, not a forecast** — it tells you how much a contest design can burn, not how much was burned.
- **“Rent-seeking is a developing-country problem; mature market economies don't have it.”** — Taxi medallions, occupational licensing (roughly a quarter of US workers), zoning, sugar quotas, patent evergreening and standard-essential-patent litigation are all rents created and fought over through rules in mature economies. The difference is only **how expensive institutions make rent-seeking** — the subject of [[institutions-equilibria|Stage 12.5]].

## @quiz
1. An import quota worth $10M a year is awarded by officials. Five firms lobby symmetrically, and the probability of winning is proportional to spending (\(r = 1\)). In the symmetric Tullock equilibrium, how much of the rent is burned in total?
   - [ ] $2M
   - [ ] $5M
   - [x] $8M
   - [ ] $10M
   > Total spending \(= r\cdot(n - 1)/n \cdot V = 1 \times 4/5 \times \$10\text{M}\) = **$8M**. Each firm spends $1.6M for a \(1/5\) chance, expected payoff \(\$2\text{M} - \$1.6\text{M} = \$0.4\text{M}\). The larger \(n\), the closer the burn gets to 100%.

2. In Buchanan and Tullock's optimal-majority framework, which situation calls for a **higher** threshold of agreement?
   - [x] High external costs (a winning majority could seriously harm the minority)
   - [ ] High decision costs (many people, hard to negotiate)
   - [ ] Trivial, frequent issues that need fast decisions
   - [ ] Well-informed voters with little rational ignorance
   > The optimum minimises \(E(m) + D(m)\). **Higher external cost \(E\)** (seizing property, constitutional change) shifts the \(E\) curve up and makes it steeper, moving the minimum to the right — a higher threshold. High decision costs and trivial issues both point toward lower thresholds.

3. A policy gives 2,000 firms a total of $2B and imposes $5B of costs on 200 million consumers. By the Olson–public-choice logic, why is it likely to pass?
   - [ ] Because total benefits exceed total costs
   - [ ] Because consumers don't know they are harmed and would object once told
   - [ ] Because the politicians are corrupt
   - [x] Because beneficiaries have $1M each at stake and are few enough to organise, while losers have $25 each, are many, and free-ride — only one side shows up
   > Total welfare is −$3B: a bad policy. It passes because **concentrated benefits beat diffuse costs**: $1M vs $25 per head, 2,000 vs 200 million people. Rational ignorance makes consumers' not-knowing itself rational, not a state that disappears once they are told; and no corruption needs to be assumed.

4. A government will award one exclusive licence worth \(V\); six firms want it. Compared with awarding it by official discretion, what does switching to an auction change?
   - [ ] Dissipation is unchanged, but the winner switches from the incumbent to the highest bidder
   - [x] Competition turns into a transfer: dissipation falls from about \((5/6)V\) to near zero, and public revenue rises from zero to about \(V\)
   - [ ] Competition disappears, since only one firm is willing to pay \(V\)
   - [ ] Dissipation rises, because an auction makes everyone spend
   > Discretionary awards trigger a Tullock contest in which six firms burn \(5/6\) of \(V\) (\(r = 1\)); in an auction the winner pays close to \(V\) to the treasury and losers spend nothing — **the same competition turns from dissipation into transfer**. That is the core reason the spectrum auctions of [[combinatorial-auctions|Stage 6.4]] replaced hearings and lotteries.

5. Employees spend a lot of time writing reports for the boss's eyes and building coalitions to win budget. Under Milgrom and Roberts's 1988 “influence activities” analysis, which organisational design **most directly** reduces this internal rent-seeking?
   - [ ] Widen the promotion prize spread so the hardest workers get more
   - [ ] Give the boss more discretion so real talent can be recognised
   - [x] Limit the decision-maker's discretion with rigid rules and compress pay differences
   - [ ] Hold more meetings so everyone gets a chance to be heard
   > Influence activities feed on **influenceable discretion** and **large prize spreads**. The more mechanical the rule, the less lobbying pays; the smaller the spread ([[tournaments|Stage 10.2]]'s dissipation formula), the less intense the contest. Widening the spread and adding discretion pour fuel on the fire; meetings change no incentives.

## @further
- [Nobel Prize 1986: James M. Buchanan — official page and prize lecture (constitutional economics)](https://www.nobelprize.org/prizes/economic-sciences/1986/buchanan/facts/)
- [Buchanan & Tullock (1962), The Calculus of Consent — full text at the Online Library of Liberty](https://oll.libertyfund.org/titles/buchanan-the-calculus-of-consent)
- [Ansolabehere, de Figueiredo & Snyder (2003), “Why Is There So Little Money in U.S. Politics?”, Journal of Economic Perspectives — the Tullock paradox examined](https://www.aeaweb.org/articles?id=10.1257/089533003321164976)
- [Econlib Encyclopedia: Rent Seeking (David Henderson) — short and accurate](https://www.econlib.org/library/Enc/RentSeeking.html)
- [Econlib Encyclopedia: Public Choice (William Shughart) — an overview of the school](https://www.econlib.org/library/Enc/PublicChoice.html)
