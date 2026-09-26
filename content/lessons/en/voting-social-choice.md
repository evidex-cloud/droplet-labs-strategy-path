---
id: voting-social-choice
prereqs: impossibility, public-goods
demo: voting-rules-lab
---

# Voting Rules & Social Choice: Condorcet, the Median Voter & Quadratic Voting

## @hook
Same voters, same honest preferences — **change the counting rule and the winner changes**: plurality crowns A, a runoff crowns C, Borda and Condorcet crown B. Nobody cheated. There is simply no uniquely correct algorithm for compressing many people's preferences into one collective decision (Arrow's theorem, [[impossibility|Stage 5.4]]). But the impossibility results are the edge of the map, not the map. On a single dimension, the median voter theorem tells you the outcome lands squarely in the middle. Count *how much* people care and quadratic voting lets a minority win legitimately. Count *what people know* and prediction markets beat ballots. This lesson is about what you are really choosing when you choose a rule for a board, a product team, a DAO or an AI-alignment pipeline.

## @intuition
Start with an uncomfortable example. Three candidates for mayor: A, B and C. One hundred voters in four blocs, each with a complete honest ranking:

- 35 voters: \(A > B > C\)
- 33 voters: \(C > B > A\)
- 22 voters: \(B > C > A\)
- 10 voters: \(B > A > C\)

Now count three different ways:

- **Plurality** (one vote for your favorite): A 35, C 33, B 32 — **A wins**.
- **Two-round runoff** (top two face off): A vs C, and B's supporters split by second choice — A 45, C 55 — **C wins**.
- **Head-to-head** (Condorcet's method): B beats A 65 to 35; B beats C 67 to 33 — **B wins**, and it isn't close.

Three rules, three winners, and not one voter changed their mind. Which is “the will of the people”? Your instinct probably says B: B beats anyone one-on-one and is everyone's acceptable second choice — just few people's first. Yet under plurality, the most common rule on earth, B finishes **last**.

That is this lesson's problem: **a voting rule is not a neutral counting device; the rule is part of the outcome.** [[impossibility|Stage 5.4]] delivered the bad news: Arrow's 1951 theorem says no ranking rule can satisfy a short list of minimal requirements at once, and Gibbard–Satterthwaite says every non-dictatorial rule can be gamed. That lesson was about where the boundaries lie. This one is about **what to do inside them**: what does each rule reward, what does it punish, and when can it be trusted?

Three pieces of good news should restore some optimism. First, if the disagreement lives on **one line** (tax rate higher or lower; product simpler or more powerful), the median voter theorem says the person in the middle is the stable collective choice, and every candidate drifts toward them. Second, if you care not only about *how many* people want something but *how much*, **quadratic voting** — \(v\) votes cost \(v^{2}\) credits — makes people buy votes in proportion to how much they care, so a minority can legitimately win the issue it cares about most. Third, if the question is “what is true?” rather than “what do we want?”, **prediction markets** let people with real money at stake aggregate dispersed knowledge, and they routinely beat polls and expert panels.

For a founder none of this is political trivia. A product team voting on the roadmap, a board voting by shares, a DAO voting by tokens, RLHF compressing thousands of raters' preferences into a reward model — each is social choice, and each is choosing a rule. Pick wrong and the loudest minority sets the roadmap, or a few whale wallets turn “decentralized governance” into an oligarchy. By the end you should be able to answer: **given my goal — legitimacy, information, intensity or simplicity — which rule should I use, and where will it break?**

**In this lesson we break it into six pieces:**

- **① Seven rules, one ballot, three winners: what each rule rewards**
- **② The median voter theorem: why competition squeezes to the middle, and where it fails**
- **③ The intensity problem: from logrolling to quadratic voting**
- **④ Prediction markets: when the question is “what is true?”, not “what do we want?”**
- **⑤ Social choice for founders: roadmaps, boards, DAOs and AI alignment**
- **⑥ Honest limits: worst cases, endogenous options and the place of deliberation**

## @mechanics
### ① Seven rules, one ballot, three winners: what each rule rewards

Run the ballot from the intuition through seven rules. Candidates A, B, C; 100 voters in four blocs: 35 rank \(A>B>C\), 33 rank \(C>B>A\), 22 rank \(B>C>A\), 10 rank \(B>A>C\).

**Plurality.** Count first choices only: A 35, C 33, B 32 — **A wins**. It rewards having a hard core and punishes being broadly acceptable. Two famous side effects. The **spoiler effect**: if C withdrew, C's 33 voters would go to B, who would beat A 55–45 — C's presence hands the election to A. And **Duverger's law** (1954): voters won't waste a vote on the third-place candidate, so they back one of the two front-runners and over time only two parties survive — a coordination game from [[coordination-focal|Stage 2.2]], with two focal points and a self-fulfillingly marginalized third option.

**Two-round runoff.** A (35) and C (33) advance; B's 32 voters split by second choice — 22 to C, 10 to A: A 45, C 55 — **C wins**.

**Instant-runoff (IRV, or ranked-choice).** Each round, eliminate the candidate with the fewest first choices and transfer their ballots to the next preference. B (32) goes out first; after that it is the runoff — **C wins**. IRV's best-known flaw is the **center squeeze**: B beats everyone head-to-head yet is eliminated first for lack of first choices (the 2022 Alaska special congressional election is widely cited: by post-election analysis, the pairwise winner went out in round one). IRV is also **non-monotonic**: a few extra first-choice votes can make you lose by changing the elimination order.

**Borda count** (proposed in 1770). Two points for a first place, one for second, zero for third. \(A = 35\times 2 + 10\times 1 = 80\); \(B = 35 + 33 + 22\times 2 + 10\times 2 = 132\); \(C = 33\times 2 + 22 = 88\). **B wins.** Borda rewards compromise candidates but is vulnerable to **burying**: if A's bloc insincerely ranks B last (\(A>C>B\)), B loses 35 points and C gains 35 — A 80, B 97, C 123 — and now C wins, which is worse for A's bloc than the honest result. Gibbard–Satterthwaite in action.

**Condorcet methods** (Condorcet stated the principle in 1785; concrete algorithms include Tideman's ranked pairs, 1987, and the Schulze method). Look at every pairwise contest. B vs A: 65–35. B vs C: 67–33. C vs A: 55–45. B wins every matchup and is the **Condorcet winner**. When a Condorcet winner exists every Condorcet method picks them; when none exists — the A-beats-B, B-beats-C, C-beats-A cycle of [[impossibility|Stage 5.4]] — the methods differ in how they break it. Ranked pairs locks in the largest margins first, skipping any pair that would close a loop.

**Approval voting** (Brams & Fishburn 1978). Tick as many candidates as you find acceptable; most ticks wins. If the first bloc approves only A and the others approve their top two: A 45, B 65, C 55 — **B wins**. Approval asks “who is acceptable?”, not “who is best?”, so it rewards breadth.

**Score voting** (sum of 0–10 ratings) and **cumulative voting** (\(N\) votes each, which you may pile onto one candidate) both let voters express intensity. With any reasonable set of scores the ballot above still elects B.

One ballot, seven rules, three winners: A, C, B. Plurality is simplest; Condorcet is fairest by pairwise comparison; Borda and approval reward compromise; score lets intensity speak. **A voting rule is not an adding machine. It is a set of values.**

After the bad news, some good news. In the same 1785 essay Condorcet proved the **jury theorem**: if \(n\) people judge a yes/no question of fact independently, each correct with probability \(p > 1/2\), the probability that the majority is right rises toward 1 as \(n\) grows. With \(p = 0.6\): one person is right 60% of the time; a majority of 3 is right about 64.8%; of 11, about 75%; of 101, about 98%. This is the mathematics behind “the wisdom of crowds.” Two catches. If \(p < 1/2\) the same formula makes the majority **converge on being wrong** (with \(p = 0.45\), 101 voters are right only about 16% of the time). And the theorem needs **independent** judgments, whereas real voters watch the same news; correlated errors don't cancel. Austen-Smith and Banks (1996) added a subtler blow: even when everyone wants the truth, **sincere voting is generally not an equilibrium** — a rational juror reasons “my vote only matters when it is pivotal” and votes strategically on that basis.

### ② The median voter theorem: why competition squeezes to the middle, and where it fails

There is one important exception to the cycling and chaos. Suppose the disagreement lies on a **single dimension** — tax rate, regulatory strictness, product complexity — and each person has an ideal point and likes alternatives less the farther they are from it: a **single-peaked** preference. Duncan Black proved in 1948 that with single-peaked preferences **the median voter's ideal point is the Condorcet winner**. Anthony Downs (1957) turned this into a prediction about campaigns: two candidates who only want to win **both move to the median voter**.

Work it with five voters. Ideal points on a 0–10 scale: 1, 3, 4, 7, 9; the median is 4. L stands at 2, R at 8. Everyone votes for the nearer candidate, so the cut-point is \((2+8)/2 = 5\): voters 1, 3 and 4 go to L, 7 and 9 to R — L wins 3–2. What should R do? Move inward. At \(R = 5\) the cut-point becomes 3.5 and voter 4 switches — R wins 3–2. L answers by moving to 4: cut-point 4.5, voter 4 comes back — L wins again. R moves to 4 too — a tie. With both at 4, whoever moves away loses: the unique Nash equilibrium.

<figure><svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowVSen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker><marker id="arrowVSenB" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--blue)"/></marker></defs><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Median voter theorem: best responses push both candidates to the median, 4</text><text x="196" y="48" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">L's best response: move right</text><text x="392" y="48" text-anchor="middle" font-size="10.5" fill="var(--blue)">R's best response: move left</text><rect x="148" y="58" width="32" height="20" rx="5" fill="var(--orange)"/><text x="164" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--surface-2)">L=2</text><rect x="460" y="58" width="32" height="20" rx="5" fill="var(--blue)"/><text x="476" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--surface-2)">R=8</text><path d="M184 68 L254 68" stroke="var(--orange)" stroke-width="2" marker-end="url(#arrowVSen)"/><path d="M456 68 L284 68" stroke="var(--blue)" stroke-width="2" marker-end="url(#arrowVSenB)"/><text x="268" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--green)">median 4 = Condorcet winner</text><line x1="268" y1="118" x2="268" y2="160" stroke="var(--green)" stroke-width="2"/><line x1="60" y1="170" x2="580" y2="170" stroke="var(--line)" stroke-width="1.5"/><text x="60" y="190" text-anchor="middle" font-size="10" fill="var(--muted)">0</text><text x="164" y="190" text-anchor="middle" font-size="10" fill="var(--muted)">2</text><text x="268" y="190" text-anchor="middle" font-size="10" fill="var(--muted)">4</text><text x="320" y="190" text-anchor="middle" font-size="10" fill="var(--muted)">5</text><text x="476" y="190" text-anchor="middle" font-size="10" fill="var(--muted)">8</text><text x="580" y="190" text-anchor="middle" font-size="10" fill="var(--muted)">10</text><circle cx="112" cy="170" r="7" fill="var(--ink)"/><circle cx="216" cy="170" r="7" fill="var(--ink)"/><circle cx="268" cy="170" r="8" fill="var(--green)"/><circle cx="424" cy="170" r="7" fill="var(--ink)"/><circle cx="528" cy="170" r="7" fill="var(--ink)"/><line x1="320" y1="150" x2="320" y2="200" stroke="var(--muted)" stroke-dasharray="3 3"/><text x="320" y="214" text-anchor="middle" font-size="10" fill="var(--muted)">cut-point (2+8)/2 = 5</text><text x="164" y="242" text-anchor="middle" font-size="11" fill="var(--orange-ink)">L gets 3 votes (voters at 1, 3, 4)</text><text x="476" y="242" text-anchor="middle" font-size="11" fill="var(--blue)">R gets 2 votes (voters at 7, 9)</text></svg><figcaption>Five voters' ideal points on a line (dots); the green dot is the median, 4. With L at 2 and R at 8 the cut-point is 5 and L leads 3–2 — but either candidate gains a vote by stepping toward 4, so the two arrows meet there. The median is the unique equilibrium and the Condorcet winner that beats every alternative.</figcaption></figure>

This is Hotelling's beach (1929): two ice-cream carts end up side by side mid-beach ([[oligopoly-models|Stage 11.1]] uses it for product positioning).

The theorem's **failure conditions** are just as clear, and each is a real political or commercial phenomenon:

- **More than one dimension.** With two or more issue dimensions (economic × social), single-peakedness no longer guarantees a Condorcet winner. McKelvey's 1976 **chaos theorem** is harsher: under majority rule, generically **any** proposal can be beaten by some other, so whoever controls the agenda can steer the outcome to **any point** in the space. The [[impossibility|Stage 5.4]] agenda-setter now has a geometric picture; the demo's two-dimensions toggle lets you drag a status quo away from the center one winning proposal at a time.
- **Turnout.** If extreme voters are easier to mobilize, the effective median is not the population median.
- **Primaries.** First win your party's primary (a median left or right of center), then the general election (the national median). Candidates are pulled by two medians — **outward, then inward** — the structural reason for policy “pivots.”
- **Valence.** A candidate who leads on a dimension everyone agrees about (competence, charisma) can deviate from the median and still win.

The “convergence versus polarization” debate deserves both sides. **Convergence**: parties really do chase swing districts, and rival products really do copy each other. **Polarization**: Poole and Rosenthal's roll-call scaling shows the gap between the two U.S. parties in Congress widening since the 1970s; Lee, Moretti and Butler (2004) used razor-thin elections as a natural experiment and found narrowly elected Democrats and Republicans **do not converge** — voters elect policies rather than affect them. Both are right: the theorem gives the **direction of one force**; polarization says **other forces exist**.

### ③ The intensity problem: from logrolling to quadratic voting

Every rule above counts **heads**, not **how much anyone cares**. Fifty-one people mildly prefer A, forty-nine desperately need B, and majority rule picks A — the **tyranny of the indifferent majority**. Roadmap priorities, local infrastructure, minority rights: in almost every important dispute intensity is unevenly distributed.

The oldest remedy is **logrolling** — vote trading — analyzed by Buchanan and Tullock in *The Calculus of Consent* (1962): I vote your way on the issue I don't care about, you vote mine on yours. It lets intensity through at the cost of **pork-barrel politics**: bundles of projects each wanted by a small minority pass together, and the total is negative ([[rent-seeking|Stage 12.4]]).

A cleaner idea is to let people **pay for votes at a rising price**. Glen Weyl and Steven Lalley formalized **quadratic voting** (QV) in 2018. Each person has a budget of “voice credits”; on a yes/no issue, buying \(v\) votes costs \(v^{2}\) credits: one vote costs 1, two cost 4, three cost 9, ten cost 100. Why is this the “right” price? Look at the margin: the \(v\)-th vote costs \(2v\), rising **linearly**. Someone whose stake in the issue (willingness to pay in credits) is \(u\) buys until marginal cost equals marginal benefit: \(2v = u\), so **\(v = u/2\)** — **everyone's vote count is proportional to how much they care**. Summing votes therefore sums intensities, and “yes” has a positive net vote exactly when total utility is positive: in the large-population limit QV implements the **utilitarian optimum**. One-person-one-vote sets votes equal to \(\operatorname{sign}(u)\) and discards all intensity; linear pricing lets the richest buyer take everything. Quadratic is the one exponent that makes marginal price linear and votes proportional to stake.

A three-person example. Yes/no question: move the company's office from Beijing to Shenzhen. Chen is strongly against, intensity −9; Li is for, +4; Wang mildly for, +1.

- **One person, one vote:** 2 for, 1 against — **move**.
- **Utilitarian optimum:** \(-9 + 4 + 1 = -4 < 0\) — **don't move**. Majority rule got it wrong.
- **QV:** Chen buys \(9/2 = 4.5\) votes against for 20.25 credits; Li buys 2 votes for, costing 4; Wang buys 0.5 votes for, costing 0.25. Net: 2.5 for, 4.5 against — **don't move**. The minority **legitimately** wins, because it proved with credits that it cares more.

QV is a close cousin of VCG from [[vcg|Stage 5.3]]: both make people pay the marginal cost of their influence on the outcome, which is what makes honesty optimal. Its problems are just as real:

- **Collusion.** Two people buying 5 votes each pay 50; pooling 50 credits through one “agent” buys 7.07 votes. Sharing a purchase always beats buying separately, so in small groups coalitions can break QV.
- **Sybil identities.** A person with stake \(u\) who registers \(k\) identities has each buy \(u/2\) votes: \(k\cdot u/2\) votes for \(k\cdot u^{2}/4\) credits, whereas one identity would pay \(k^{2}\cdot u^{2}/4\) for the same votes. **Splitting turns a quadratic cost back into a linear one.** Let Wang split into 10 identities in the example: he buys 5 votes, “yes” has 7 against 4.5, and “don't move” flips to “move.” This is why on-chain QV must be paired with an identity system (Sybil attacks, [[dao-sybil|Stage 18.4]]).
- **Where do the credits come from?** With real money, QV is a rich person's game; with equal, non-transferable voice credits, the problem moves to how credits are issued.
- **Practice.** As reported, in 2019 the Democratic caucus of the Colorado House used QV to prioritize dozens of appropriations bills, 100 credits per legislator — one of very few trials in a real legislature. It has not spread widely: “more accurate” is not “more acceptable.”

Two relatives: Casella's **storable votes** (2005) — bank your vote and spend it on the issue you care about most, intensity expressed with **time**; and **liquid democracy** — delegate your vote to someone you trust, who may re-delegate, at the risk of new power concentrating at the heads of long chains.

### ④ Prediction markets: when the question is “what is true?”, not “what do we want?”

Parts ①–③ aggregate **preferences**. But many collective decisions are really questions of **fact**: will retention rise if we ship this? Will we deliver this quarter? For factual questions voting is blunt: it weights everyone equally regardless of what they know and rewards nobody for finding out more.

Hayek's 1945 essay “The Use of Knowledge in Society” argues that the knowledge that matters is dispersed across millions of minds — local, tacit, constantly changing — and only **prices** can compress it into a number ([[hayek-critique|Stage 13.3]] turns this argument on mechanism design itself). A prediction market is that argument engineered: issue a contract paying 1 if X happens, let people trade it, and the price is the crowd's probability of X.

The evidence is solid. The Iowa Electronic Markets have traded U.S. election contracts since 1988, with pre-election forecast errors generally smaller than contemporaneous polls. Wolfers and Zitzewitz's 2004 survey found prediction markets well calibrated across elections, sports and corporate forecasting. In 2008 Arrow, Hanson, Sunstein and more than a dozen other scholars published “The Promise of Prediction Markets” in *Science*. Google ran an internal market from 2005; Cowgill, Wolfers and Zitzewitz found its prices well calibrated, able to track how information flowed through the company, and revealing a systematic **optimism bias** about employees' own projects shipping on time — the planning fallacy of [[overconfidence|Stage 8.4]]. Hewlett-Packard ran one in the 1990s to forecast printer sales; per Chen and Plott, it beat the official forecasts.

The failure modes are just as clear, and each is an old friend from earlier stages:

- **Thin markets.** Too few participants and the price is noise — Roth's thickness principle, [[market-design-principles|Stage 7.4]].
- **Manipulation.** Someone buys contracts to move opinion. Rhode and Strumpf's study of early-twentieth-century election betting suggests manipulation distorts prices only briefly, because it hands everyone else a cheap trade — but in a thin market manipulation is cheap.
- **Moral acceptability.** In 2003 DARPA's Policy Analysis Market (PAM) was cancelled within days of being labeled a “terrorism futures market” by the press — [[kidney-exchange|Stage 7.3]]'s **repugnant transactions**, in an information market.
- **Reflexivity.** Forecasting “this project will slip” can demoralize the team into slipping.

Robin Hanson pushed the idea to its limit with **futarchy**: “vote on values, bet on beliefs.” A legislature votes on what to maximize (say, a welfare index); prediction markets then judge whether policy X would raise it, and X is adopted if they say yes. It cleanly separates “what do we want?” (for votes) from “how do we get it?” (for markets). No state has tried it, but several DAOs have run small experiments ([[token-governance|Stage 18.2]]).

### ⑤ Social choice for founders: roadmaps, boards, DAOs and AI alignment

Point the toolbox at four decisions you will actually face.

**Feature prioritization.** A ten-person team ranks five features: F1 report export, F2 mobile app, F3 permissions, F4 dark mode, F5 API. Three groups: 4 salespeople want F1 most and can live with F3; 3 engineers want only F2 but approve F3; 3 customer-success staff want F3 most, then F2. Same people, three rules:

- **Plurality** (one vote each): F1 4, F2 3, F3 3 — **F1 wins**. The largest group wins even though the other six don't want it.
- **Approval** (tick any number): sales tick F1 and F3; engineers tick F2 and F3; customer success tick F3 and F2. F3 gets 10, F2 gets 6, F1 gets 4 — **F3 wins**. It is the only feature nobody objects to.
- **Quadratic voting** (16 credits each): sales put all 16 credits on F1 (\(4 \text{ votes} \times 4 \text{ people} = 16\)); engineers put all 16 on F2 (\(4 \text{ votes} \times 3 = 12\)); customer success put 9 on F3 (3 votes), 4 on F2 (2 votes) and 1 on F5 (1 vote). Totals: F1 16, F2 18, F3 9, F5 3 — **F2 wins**. The engineers are few, but their intensity is concentrated, and customer success chipped in on F2 as well.

Three rules, three different top priorities. For “fewest objections” (an architectural decision that affects everyone), use approval. For “fix the sharpest pain first,” use QV. Plurality is almost never the answer — it rewards the loudest group. Public “roadmap voting boards” are nearly all plurality — which is why a vocal few hijack them.

**Board and shareholder votes.** [[startup-equity|Stage 10.5]] treated equity as incentive; here equity is **ballots**. One share, one vote, each seat by simple majority means a 51% holder takes **every** seat. **Cumulative voting** is the classic tool for minority representation: each share carries as many votes as there are seats, and you may pile them onto one candidate. With 100 shares and 5 seats, a minority holder with 20 shares has 100 votes and puts them all on one nominee; the majority holder with 80 shares has 400 votes but must spread them over 5 seats, at most 80 each — the minority's nominee wins a seat. Guaranteeing one seat takes slightly more than \(\text{total shares} \div (\text{seats} + 1)\): here \(100/6 \approx 16.7\), so 17 shares suffice. Venture term sheets that elect directors by class (common, preferred and independent seats) do the same job another way: they slice “whose majority?” by question. **Dual-class shares** go the other way — a deliberate departure from one-share-one-vote: Google's 2004 IPO gave Class B shares 10 votes and Class A one; Meta and Snap followed. Supporters say it shields long-term strategy from quarterly pressure; critics say it locks in the agency problem of [[moral-hazard|Stage 4.5]]; both are right, depending on the founder. And **quorum games**: if a resolution needs two-thirds attendance, not showing up is a vote; a veto (protective provision) turns its holder into the [[chicken-commitment|Stage 2.3]] driver who throws the steering wheel out the window — “who can veto what” matters more than “who owns how much.”

**Hiring committees.** Three interviewers rank candidates X, Y, Z as \(X>Y>Z\), \(Y>Z>X\) and \(Z>X>Y\). Pairwise: X beats Y, Y beats Z, Z beats X, each 2–1 — a textbook **Condorcet cycle**. The chair says “compare X and Y first, then the winner against Z”: X beats Y, Z beats X — **Z is hired**. Start with Y versus Z instead and **X is hired**. Inside a cycle **the agenda is the decision**.

**Token governance.** [[token-governance|Stage 18.2]] goes deep; here is where each mainstream rule falls into a hole this lesson has already dug. One-token-one-vote is one-share-one-vote and drifts toward **plutocracy**: a few whale wallets decide everything while the rest are rationally apathetic. Quadratic voting assumes identities cannot be forged — and on-chain identities are the easiest to forge ([[dao-sybil|Stage 18.4]]). **Conviction voting** is storable votes on-chain: the longer tokens stay staked on a proposal, the more weight they carry — intensity expressed with time, which also blunts flash-loan borrowing of voting power. No rule is at once Sybil-resistant, whale-resistant and intensity-revealing: an Arrow-style trilemma, not sloppy engineering.

**AI alignment is a social-choice problem.** RLHF ([[mechanism-design-for-ai|Stage 19.2]]) has thousands of raters compare pairs of model answers, then trains a reward model to fit the comparisons. That aggregates many people's preferences into one “social preference” — under **which rule**? The standard pipeline fits a Bradley–Terry model, and Siththaranjan, Laidlaw and Hadfield-Menell (2024) showed this is effectively a **Borda count** over raters: it rewards answers most people find “fine,” flattens intensity and minorities, and inherits Borda's vulnerability to burying-style strategic labeling. Conitzer and co-authors' 2024 position paper argues that alignment should be guided by social choice theory — which raters count, how disagreement is handled — and that Arrow's theorem applies: three or more candidate answers and an unrestricted preference domain, and there is no escaping it. Choosing values for an AI and choosing a mayor are the same mathematics.

### ⑥ Honest limits: worst cases, endogenous options and the place of deliberation

Start with the weaknesses social choice theory admits about itself.

**The impossibility theorems are worst-case statements.** Arrow and Gibbard–Satterthwaite say “there exist preference profiles on which the rule fails,” not “the rule always fails.” Dasgupta and Maskin (2008) argued that on the preference domains that actually occur, majority rule satisfies more desirable properties than any rival. Reading “impossible” as “it doesn't matter which rule you choose” is the most common misreading.

**Options are endogenous.** Comparing rules assumes the list of candidates is fixed. In reality who runs, who withdraws and who gets talked out of running are responses to the rule — Duverger's law is one example, and Dutta, Jackson and Le Breton (2001) showed that with **strategic candidacy** almost every rule gets distorted. Change the rule and you don't get a different winner from the same ballot; you get **a different ballot**. Who wrote the options on the roadmap board matters more than how votes are counted.

**The “best” rule depends on the goal.** For legitimacy (losers accept the result), simple transparent rules beat clever ones. For information, prediction markets beat votes. For intensity, QV beats one-person-one-vote. For manipulation-resistance, a dash of randomness ([[impossibility|Stage 5.4]]'s random dictatorship) helps. The designer's first question is always [[what-is-mechanism-design|Stage 5.1]]'s: **fix the goal first**.

**No mechanism substitutes for deliberation.** Every tool above assumes preferences are **given** and merely need aggregating. But preferences change in discussion. James Fishkin's **deliberative polling** experiments since the 1990s (a random sample of citizens, balanced briefing materials, days of moderated small-group discussion, opinions measured before and after) repeatedly find that opinion distributions **shift significantly**, usually toward better-informed and less extreme positions. The strongest version: however clever the aggregation rule, it only aggregates pre-discussion preferences; deliberate first, then vote, and you may gain more than any change of counting rule could deliver. A founding team's “everyone writes a one-page memo, everyone reads them, then we discuss, then we vote” is this principle in miniature.

Social choice theory doesn't hand you an answer. It hands you a map — what each rule rewards, where each is blind — and a reminder that **you chose the rule, so you own the outcome**.

## @analogy
Picture a family of five deciding what to do on Saturday. Dad wants to hike, Mom wants the museum, the two kids want the amusement park, and Grandma is happy anywhere as long as it isn't a hike.

**Show of hands:** amusement park 2, hike 1, museum 1, Grandma abstains — the park wins. The kids are the biggest bloc, but none of the other three actually wants the park.

**Head-to-head:** museum versus park — Mom, Dad and Grandma make three, museum wins. Museum versus hike — Mom, Grandma and the kids (who hate hiking), museum wins. The museum is everyone's “fine by me,” the Condorcet winner, and it got exactly one vote in the show of hands.

**Ask how much:** Grandma's knees are bad, so her intensity on “no hike” is a 10; the kids' intensity for the park is a 3; Dad's for the hike is a 2. If everyone bought votes with family credits at a quadratic price, Grandma would buy the most votes for “no hike,” the kids a moderate number, Dad only a few — and nobody feels steamrolled, because those who cared most paid most. But if the kids register Grandma's phone as an extra “voter,” their votes double: a Sybil identity has just broken the quadratic price.

**Then the better idea:** have dinner and talk first. Dad hears about Grandma's knees and drops the hike; Mom mentions a playground next to the museum; a second show of hands is five to nothing. The rule decides how preferences get counted, but **the preferences after the conversation are not the preferences before it**. Choosing the rule matters; talking before you choose matters more.

## @misconceptions
- **“Plurality is the most democratic rule — one person, one vote, most votes wins.”** — Plurality counts only first choices, so a candidate 35% adore and 65% strongly oppose can beat one everyone finds acceptable; it also manufactures spoilers and two-party systems (Duverger's law). Its great virtue is simplicity and transparency, not fidelity to the popular will.
- **“Arrow proved voting is meaningless, so it doesn't matter which rule you pick.”** — The impossibility theorems are worst-case statements: some preference profiles defeat every rule, which is not the same as every rule failing always. With single-peaked preferences majority rule works beautifully (the median voter theorem), and different rules perform very differently on real-world preferences. “None is perfect” does not mean “all are equal.”
- **“The median voter theorem says politics always converges to the center, so polarization is impossible.”** — The theorem assumes one dimension, single-peaked preferences, full turnout and candidates who only want to win. Primaries (two different medians), differential mobilization, multidimensional issues (McKelvey chaos) and valence all push candidates away from the median. The theorem describes one force toward the center, not the only force.
- **“Quadratic voting lets the rich buy everything.”** — The opposite: linear pricing (one credit, one vote) is what lets the richest buyer take everything; quadratic pricing makes the \(v\)-th vote cost \(2v\), so votes are proportional to stake rather than budget. QV's real hole is not wealth but **identity**: splitting into \(k\) accounts turns the quadratic cost back into a linear one — its Achilles heel in on-chain governance.
- **“Prediction markets are just gambling and can't be a basis for decisions.”** — Their calibration in elections and corporate forecasting is well documented (the Iowa Electronic Markets; Google's and HP's internal markets), because they reward finding out and let prices aggregate dispersed knowledge (Hayek). Their failures are specific: thin markets, manipulation, reflexivity and moral acceptability (DARPA's PAM). “Looks like gambling” is an optics problem, not an information problem.

## @quiz
1. 100 voters: 35 rank \(A>B>C\), 33 rank \(C>B>A\), 22 rank \(B>C>A\), 10 rank \(B>A>C\). Who wins under plurality, two-round runoff and Condorcet head-to-head, in that order?
   - [x] A, C, B
   - [ ] A, A, B
   - [ ] B, C, A
   - [ ] A, C, C
   > First choices A 35, C 33, B 32 — **plurality: A**. Runoff A vs C: B's 22 go to C and 10 to A, 45–55 — **C**. Pairwise B beats A 65–35 and beats C 67–33 — **B is the Condorcet winner**. One ballot, three winners.

2. Five voters have ideal points 1, 3, 4, 7, 9. Candidate L is at 2 and R at 8. What is R's best response?
   - [ ] Stay at 8, since more voters are on the right
   - [x] Move toward 4 — the cut-point shifts left and R captures the voter at 4
   - [ ] Move to 10 to shore up the right-wing base
   - [ ] Jump to the left of 1 to outflank L
   > Voters pick the nearer candidate; the cut-point is the midpoint of the two positions. With R at 8 it is 5, and L gets voters 1, 3 and 4. Moving R toward the median 4 (say to 5, cut-point 3.5) captures voter 4 and flips the result to 3–2. In the end both stand at the median — the **median voter theorem**.

3. Under quadratic voting, three partners have intensities −9, +4 and +1 on “move the office” (negative = against). Votes cost \(v^{2}\) credits. How many votes does each buy, and what happens?
   - [ ] One each; passes 2–1
   - [ ] 9, 4 and 1 votes; 9 against vs 5 for, rejected
   - [x] 4.5, 2 and 0.5 votes; 4.5 against vs 2.5 for, rejected
   - [ ] 81, 16 and 1 votes; 81 against vs 17 for, rejected
   > Maximizing \(u\cdot v - v^{2}\) gives \(2v = u\), so **\(v = u/2\)**: 4.5, 2 and 0.5 votes, costing 20.25, 4 and 0.25 credits. Net: 4.5 against beats 2.5 for — rejected, matching the utilitarian sum (\(-9 + 4 + 1 = -4 < 0\)), whereas one-person-one-vote would wrongly pass it 2–1.

4. Three interviewers rank X, Y, Z as \(X>Y>Z\), \(Y>Z>X\) and \(Z>X>Y\). The chair says “compare X and Y first, then the winner against Z.” Who is hired, and what does it show?
   - [ ] X; it shows X is the Condorcet winner
   - [ ] Y; it shows whoever is compared first has an advantage
   - [ ] Nobody; all three tie
   - [x] Z; this is a Condorcet cycle and the agenda order decides the outcome
   > Pairwise, X beats Y, Y beats Z and Z beats X — a **Condorcet cycle** with no Condorcet winner. X-vs-Y first: X wins, then Z beats X — **Z is hired**. Y-vs-Z first would hire X. In a cycle the last candidate on the agenda wins — **whoever sets the agenda decides**.

5. A 10-person team runs quadratic voting with 16 credits each to rank features: 4 salespeople put everything on F1, 3 engineers put everything on F2, and 3 customer-success staff each put 9 on F3, 4 on F2 and 1 on F5. Which feature wins?
   - [ ] F1, because sales is the biggest group
   - [x] F2, because the engineers' intensity is concentrated and customer success also backed it
   - [ ] F3, because the most people approve of it
   - [ ] F5, because it is cheapest
   > 16 credits buy 4 votes, 9 buy 3, 4 buy 2, 1 buys 1. \(\text{F1} = 4\times 4 = 16\); \(\text{F2} = 3\times 4 + 3\times 2 = 18\); \(\text{F3} = 3\times 3 = 9\); \(\text{F5} = 3\). **F2 wins.** The same people would pick F1 under plurality (4 votes) and F3 under approval (10 ticks) — the rule picks the winner.

## @further
- [Stanford Encyclopedia of Philosophy: Social Choice Theory (the authoritative survey — Condorcet, Arrow, the median voter, the jury theorem)](https://plato.stanford.edu/entries/social-choice/)
- [Stanford Encyclopedia of Philosophy: Voting Methods (properties, paradoxes and comparisons of the rules)](https://plato.stanford.edu/entries/voting-methods/)
- [Lalley & Weyl (2018), “Quadratic Voting: How Mechanism Design Can Radicalize Democracy”, AEA Papers and Proceedings — the formal statement of QV](https://www.aeaweb.org/articles?id=10.1257/pandp.20181002)
- [Wolfers & Zitzewitz (2004), “Prediction Markets”, Journal of Economic Perspectives — the classic survey of the evidence](https://www.aeaweb.org/articles?id=10.1257/0895330041371321)
- [Conitzer et al. (2024), “Social Choice Should Guide AI Alignment in Dealing with Diverse Human Feedback” (ICML 2024 position paper)](https://arxiv.org/abs/2404.10271)
