---
id: read-myerson-milgrom
prereqs: read-vnm-nash, optimal-auctions, combinatorial-auctions
demo: canon-reader-auctions
---

# Myerson's Game Theory & Milgrom's Putting Auction Theory to Work

## @hook
Two books, two ways of turning theory into craft. Roger Myerson's Game Theory: Analysis of Conflict (1991) is the rigorous one-volume treatment: it starts from Bayesian decision theory and fits Nash, Harsanyi, Kreps–Wilson, the revelation principle, repeated games and cooperative theory into one notation — **Chapter 6, “Games with Communication,” is the intellectual core of all of mechanism design**. Paul Milgrom's Putting Auction Theory to Work (2004) drives that theory onto the FCC's spectrum-auction floor: **Chapter 3's envelope theorem is the one piece of mathematics that unlocks the whole field**, and Chapter 6 explains why the “optimal auction” is almost never the goal in practice. This lesson is a reading map: which chapters, in what order, carrying which three questions — and where a founder should stop.

## @intuition
[[read-vnm-nash|Stage 14.1]] read the founding texts — von Neumann and Morgenstern's thick book and Nash's two pages, which answer “what is game theory?” This lesson reads two books from the field's **maturity**, which answer a different question: **once the discipline has grown up, how does it manage to be both rigorous and useful?**

Two authors, two temperaments. Roger Myerson is the one who dug the foundations deepest. He wrote the revelation principle in 1979 ([[revelation-principle|Stage 5.2]]), the optimal auction in 1981 ([[optimal-auctions|Stage 6.3]]), the bilateral-trade impossibility with Satterthwaite in 1983 ([[myerson-satterthwaite|Stage 5.5]]), and then spent most of a decade packing those results, together with the whole of game theory, into a 568-page book: Game Theory: Analysis of Conflict (1991). What makes the book special is not its coverage but a **single, consistent viewpoint**: every strategic interaction can be seen as a process in which a mediator privately collects information from each player and privately sends back recommendations. Nash equilibrium, correlated equilibrium, Bayesian games and mechanism design are all special cases of that picture.

Paul Milgrom is the one who drove the theory to the job site. In 1982 he and Robert Weber wrote affiliated values and the linkage principle ([[winners-curse|Stage 6.2]]); the same year he and John Roberts wrote limit pricing and predation ([[entry-deterrence|Stage 11.2]]); in 1991 he and Bengt Holmström wrote the multitask problem ([[optimal-contracts|Stage 10.1]]); in 1993–94 he and Robert Wilson designed the first simultaneous multi-round auction for the U.S. Federal Communications Commission ([[combinatorial-auctions|Stage 6.4]], [[case-fcc-spectrum|Stage 15.2]]). Putting Auction Theory to Work (2004) is the textbook he wrote after ten years in the field. Its stance is set on the first page: **theory is a toolkit, not a prescription**. You do not prove what the “optimal auction” looks like; you ask which theorems survive the client's real constraints — complementary goods, collusion, entry, politics.

Both books are hard. Myerson uses measure theory in places; Milgrom assumes calculus and patience. So this lesson is not a plan to read both cover to cover. It is a **map of what to keep and what to skip**: Myerson's Chapters 1, 3 and 6 plus his 2007 Nobel lecture; Milgrom's Chapters 1, 3 and 6, with the rest consulted as needed.

Why read the originals rather than the popularizations? Because sooner or later you will **design a mechanism yourself** — a price, a fundraising round, a matching rule — and popularizations give conclusions while the originals give **the conditions under which they hold**. When your market violates those conditions (a “non-regular” value distribution, bidders who know something about each other, a hole in the rules the model never saw), only someone who has read the original knows which pillar to repair. The demo makes you compute one number three ways: the expected payment from the envelope formula, the expected payment in a second-price auction, and the first-price bid times the probability of winning. The three agree to the last decimal — **that agreement is the revenue equivalence theorem**. Then you will see why Myerson had to invent “ironing.”

**In this lesson we break it into six pieces:**

- **① Myerson's Game Theory: Analysis of Conflict — the chapter map and the mediator's viewpoint**
- **② Myerson's papers in order: from the revelation principle to the game of the state**
- **③ Milgrom's Putting Auction Theory to Work — the chapter map and the envelope theorem as the key**
- **④ Milgrom's arc and Wilson's foundations**
- **⑤ How a founder reads applied theory: three questions and one discipline**
- **⑥ Honest notes: the limits of both books and the correctives to carry in**

## @mechanics
### ① Myerson's Game Theory: Analysis of Conflict — the chapter map and the mediator's viewpoint

Start with the skeleton. Ten chapters, four parts:

- **Chapter 1, decision-theoretic foundations.** Myerson does not begin with games. He begins with single-person Bayesian decision theory: a set of axioms from which it follows that any rational decision-maker's behavior can be described as maximizing expected utility under some subjective probabilities and some utility function. He calls this the basic principle of rational choice, the only definition of “rationality” the book uses. He then defends Harsanyi's **common prior** assumption ([[bayesian-games|Stage 4.1]]): differences in players' beliefs can only come from private information, never from “just thinking differently.” The position is contested, but every later argument stands on it.
- **Chapters 2–3, basic models and equilibrium.** Chapter 2 presents the extensive form and what Myerson calls the “strategic form” (the normal form of [[normal-form|Stage 1.1]]), and argues that to rational players the two are equivalent — **the strategic form is enough**, one of his distinctive claims. Chapter 3 is Nash equilibrium: the existence proof via Kakutani's fixed-point theorem, the meaning of mixed strategies, and a carefully chosen set of examples.
- **Chapters 4–5, sequential equilibrium and refinements.** Chapter 4 covers Kreps and Wilson's 1982 sequential equilibrium: beliefs are written explicitly into the equilibrium, and players must update by Bayes' rule and best-respond at every information set, including the ones the equilibrium path never reaches. This is the rigorous version of backward induction ([[sequential-games|Stage 1.5]]) and of the reputation models of [[reputation|Stage 3.3]]. Chapter 5 is the zoo of refinements, and Myerson is honest that the program produced no consensus answer.
- **Chapter 6, games with communication.** The center of gravity. It opens with Aumann's 1974 correlated equilibrium — a mediator sending private recommendations makes far more outcomes achievable than Nash equilibrium alone — then extends the mediator to Bayesian games (players report types, the mediator recommends actions), and the **revelation principle** appears in its most general form: any equilibrium outcome achievable by any communication system whatsoever is achievable by a direct mechanism in which everyone reports honestly and the mediator chooses for them. The principle you met in [[revelation-principle|Stage 5.2]] is, here, a corollary of a theorem.
- **Chapter 7, repeated games.** The general folk theorem ([[folk-theorem|Stage 3.1]]), repeated games with incomplete information, and a question Myerson cared about: can cooperation survive when players see only noisy signals of each other's actions?
- **Chapters 8–10, bargaining and cooperative theory.** The Nash bargaining solution ([[bargaining|Stage 2.5]]), the Shapley value, the core, and Chapter 10, “Cooperation under Uncertainty” — Myerson's own research frontier: when coalition members do not know each other's types, which coalition agreements are both incentive-compatible and safe from being overturned by a smaller coalition?

**What makes the book special.** Three things. First, the **mediator's viewpoint**: communication is treated as part of the game rather than an add-on. Accept that viewpoint and mechanism design stops being a separate discipline — it is just game theory in which the mediator happens to be the designer. Second, the **insistence on Bayesian decision theory as the foundation**: Myerson never appeals to intuitions like “equilibrium is what naturally happens”; every step returns to “given these beliefs, is this a best response?” Third, the **quality of the examples**: a small set of them recurs throughout, so you see the same situation from different sides in different chapters.

**How to read it.** Definitions and examples first, theorems second, proofs last. Do the exercises in Chapters 3 and 6 — they are small theorems the text left unstated. A workable route: Chapter 1 (two days) → the first half of Chapter 3 (a week) → Chapter 6 (two weeks) → back-fill Chapter 4.

**The founder's payoff.** Chapter 6 is the intellectual core of mechanism design: it tells you that any elaborate rule you can imagine — multi-round negotiation, intermediaries, auctions, voting — is ultimately equivalent to a contract that says “report honestly and I will allocate,” so the real design freedom lies in exactly two objects, the allocation function and the payment function. Chapter 10 explains **why coalitions form and break**: when partners do not know each other's ability or patience, the agreements that hold must be incentive-compatible and leave no sub-coalition wanting to leave — the real constraint on co-founders splitting equity ([[startup-equity|Stage 10.5]]).

### ② Myerson's papers in order: from the revelation principle to the game of the state

The book is the sediment of the papers. Read them in order and you watch one person cut five problems with the same tool.

**1979, “Incentive Compatibility and the Bargaining Problem.”** The revelation principle in its modern form, first appearance. When both bargainers hold private information, which agreements are “feasible”? Myerson compresses every possible negotiation procedure into a direct mechanism, writes down the incentive-compatibility and participation constraints, and identifies the feasible set with their solutions. The search for “the best rule” thereby moves from an infinite space of procedures to a finite set of inequalities.

**1981, “Optimal Auction Design.”** The original behind [[optimal-auctions|Stage 6.3]]. How to read it: **Sections 1–6 are essential; skip Section 7 (the technicalities of asymmetric distributions) on a first pass.** The core is three steps. First, use the revelation principle to write any auction as a direct mechanism. Second, derive from incentive compatibility that “expected payment is pinned down by the allocation rule” — the general form of revenue equivalence. Third, rewrite the seller's expected revenue as the expectation of the winner's **virtual value**:

$$
\psi(v) = v - \dfrac{1 - F(v)}{f(v)}
$$

A numerical example. Buyers' values are uniform on 0 to 100, so \(F(v) = v/100\), \(f(v) = 1/100\) and \(\psi(v) = 2v - 100\). It crosses zero at \(v = 50\) — the optimal reserve price. Suppose you are a founder selling a domain name you no longer need, and two potential buyers each have a value uniformly distributed between 0 and 100 thousand dollars. A second-price auction with no reserve yields an expected price of \(100/3 \approx 33.3\) thousand. Set a reserve of 50 thousand and expected revenue becomes \(1/3 - 4r^{3}/3 + r^{2}\) with \(r = 0.5\), roughly 41.7 thousand — **about 25% more** — at the cost of a 25% chance (both values below 50) of no sale at all. Myerson's theorem says that under a “regular” distribution (\(\psi\) increasing), no mechanism whatsoever earns more than “give the object to the bidder with the highest positive virtual value.”

Section 6 hides a treasure many readers miss: **ironing**. If the distribution is not regular — \(\psi\) not monotone — allocating by \(\psi\) directly violates incentive compatibility. Myerson's fix is to draw the revenue curve in quantile space, take its concave hull, and use the hull's slope in place of \(\psi\). The economic meaning: **buyers within some interval of values must be treated identically**. The second tab of the demo lets you watch that curve being built.

**1983, Myerson–Satterthwaite.** The original behind [[myerson-satterthwaite|Stage 5.5]]: one buyer, one seller, private information on both sides, overlapping value ranges — and no mechanism exists that is incentive-compatible, voluntary, budget-balanced and ex-post efficient. It flattens the problem with the 1979 revelation principle, imports the 1981 virtual values, and the conclusion falls out in a few lines. **Good theory is made of reusable parts.**

**1986, “Multistage Games with Communication.”** The revelation principle extended to dynamic games: players report in several stages, the mediator recommends in several stages. This paper is the source of the second half of Chapter 6, and it is the tool you will need in [[mechanism-design-for-ai|Stage 19.2]] when asking whether a multi-round negotiation between AI agents can be compressed into a single contract.

**2007 Nobel lecture, “Perspectives on Mechanism Design in Economic Theory.”** If you read only one thing, read this. In roughly forty pages it strings the papers above into one story, from Hurwicz's dispersed information through the revelation principle to optimal auctions, bilateral trade and Myerson's late interest — **the state itself as a game**.

**The 2000s onward: institutions and leaders.** In papers such as “Federalism and Incentives for Success of Democracy” (2006) and “The Autocrat's Credibility Problem and Foundations of the Constitutional State” (AER, 2008), Myerson applied mechanism design to political institutions: a ruler who wants to attract investment must make his promise not to expropriate credible, and credibility comes from an elite with independent interests and the power to punish him — exactly the “institutions as equilibria” of [[institutions-equilibria|Stage 12.5]]. For a founder the value is **the analogy**: promising not to expropriate early employees and investors is the same credibility problem, and the board plus the vesting schedule are his constitution.

### ③ Milgrom's Putting Auction Theory to Work — the chapter map and the envelope theorem as the key

If Myerson builds upward from the foundations, Milgrom digs downward from the job site. Eight chapters, with a foreword by Evan Kwerel of the FCC.

- **Chapter 1, “Getting to Work.”** Milgrom states his practical stance, three parts of which matter most. First, the **Wilson doctrine**: a good mechanism should not depend on the designer's fine knowledge of participants' beliefs, because you do not have it (the Hayekian critique of [[hayek-critique|Stage 13.3]], taken seriously). Second, **the “optimal auction” is not the goal in practice**: Myerson's optimal auction requires knowing the distribution, assumes independent values and assumes a single object, and none of the three holds in a spectrum auction. Third, the use of theory is to **rule out bad designs and explain failures**, not to deliver a uniquely correct answer.
- **Chapter 2, Vickrey–Clarke–Groves mechanisms.** The material of [[vcg|Stage 5.3]], but Milgrom's emphasis is on the defects: the budget can go negative, collusion is easy, false-name bidding works, revenue can be zero. He and Lawrence Ausubel later summarized the problems in a title: **“The Lovely but Lonely Vickrey Auction”** (2006).
- **Chapter 3, the envelope theorem and payoff equivalence.** The most important chapter in the book and **the mathematical core of all auction theory**. Read it with Milgrom–Segal 2002, “Envelope Theorems for Arbitrary Choice Sets.” In any incentive-compatible mechanism, the equilibrium utility \(U(v)\) of a buyer with value \(v\) satisfies

$$
\begin{aligned}
&U'(v) = x(v), \text{ so } U(v) = U(0) + \int_0^v x(s)\,ds\\
&\text{expected payment } m(v) = v \cdot x(v) - U(v)
\end{aligned}
$$

where \(x(v)\) is the probability of winning. The first line is the envelope theorem: since the bid is already optimal, marginal changes in it do not affect utility; only the change in \(v\) itself does, and each extra unit of \(v\) is worth exactly \(x(v)\). The second line says: **once the allocation rule \(x(\cdot)\) is fixed, everyone's expected payment is fixed** — whether the format is first-price, second-price or English. That is [[four-auctions|Stage 6.1]]'s revenue equivalence theorem, here a corollary.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The envelope theorem: draw x(v) and the expected payment is an area</text><rect x="90" y="136" width="300" height="114" fill="var(--blue-soft)"/><polygon points="90,250 390,250 390,136" fill="var(--orange-soft)"/><line x1="90" y1="250" x2="600" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="90" y1="250" x2="90" y2="50" stroke="var(--line)" stroke-width="1.5"/><line x1="90" y1="250" x2="590" y2="60" stroke="var(--orange)" stroke-width="2.5"/><line x1="390" y1="250" x2="390" y2="136" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 3"/><line x1="90" y1="136" x2="390" y2="136" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 3"/><circle cx="390" cy="136" r="5" fill="var(--orange)"/><text x="200" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="var(--blue)">Expected payment m(v) = v·x(v) − U(v)</text><text x="185" y="177" text-anchor="middle" font-size="11" fill="var(--blue)">= 0.36 − 0.18 = 0.18</text><text x="300" y="222" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">Buyer surplus U(v) = ∫₀^v x(s) ds = 0.18</text><text x="470" y="105" text-anchor="start" font-size="11" fill="var(--muted)">x(v) = F(v)^(n−1) = v</text><text x="470" y="120" text-anchor="start" font-size="10.5" fill="var(--muted)">(n = 2, values uniform on [0,1])</text><text x="390" y="268" text-anchor="middle" font-size="11" fill="var(--ink)">v = 0.6</text><text x="600" y="268" text-anchor="end" font-size="11" fill="var(--muted)">value v →</text><text x="80" y="140" text-anchor="end" font-size="11" fill="var(--ink)">0.6</text><text x="80" y="64" text-anchor="end" font-size="11" fill="var(--muted)">1</text><text x="60" y="52" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 60 52)">win probability x(v) →</text><text x="80" y="254" text-anchor="end" font-size="11" fill="var(--muted)">0</text></svg><figcaption>Value v = 0.6, two bidders, uniform distribution. The blue rectangle v·x(v) = 0.36 is the full value captured when winning; the orange triangle ∫₀^v x(s) ds = 0.18 is the buyer's equilibrium surplus; the difference, 0.18, is the expected payment — whether the auction is first-price, second-price or English. Second-price: expected rival value when winning 0.3 × win probability 0.6 = 0.18. First-price: bid 0.3 × 0.6 = 0.18.</figcaption></figure>

Run the numbers in the figure. \(n = 2\), values uniform on \([0, 1]\), \(x(v) = v\). The buyer with \(v = 0.6\) has expected payment \(m = 0.6 \times 0.6 - 0.6^{2}/2 = 0.36 - 0.18 = 0.18\). Second-price: he wins with probability 0.6 and then pays the rival's value, conditional expectation 0.3 — product 0.18. First-price: the equilibrium bid \(v/2 = 0.3\) times 0.6 — again 0.18. **Three numbers, identical to the last digit** — that is revenue equivalence, and it is not a coincidence but a necessity of the envelope theorem. The demo's first tab lets you change the distribution and the number of bidders and watch them stay equal.

- **Chapter 4, bidding equilibrium and revenue differences.** When values are no longer independent private values — risk aversion, affiliated signals, budget constraints — revenue equivalence fails and formats acquire a ranking. The **linkage principle** enters here: a format whose price is more tightly linked to information beyond the winner's own earns more in expectation ([[winners-curse|Stage 6.2]]).
- **Chapter 5, interdependence of types and values.** The formal definition of affiliation and the Milgrom–Weber 1982 result: with affiliated signals, English ≥ second-price ≥ first-price.
- **Chapter 6, auctions in context.** The chapter practitioners most need: entry, collusion, the real function of reserve prices (anti-collusion insurance more than extraction), and complementarities among objects.
- **Chapters 7–8, uniform-price and package auctions.** The SMRA, the **exposure problem** (you wanted A+B, got only A, and paid as if for both), and how package auctions fix it — the original behind [[combinatorial-auctions|Stage 6.4]] and [[case-fcc-spectrum|Stage 15.2]].

**The reading strategy.** For practitioners: Chapters 1 and 6, readable in a week, the highest return in the book. For anyone who wants to actually calculate: Chapter 3, with Milgrom–Segal 2002, then the book's exercises. That is **the one piece of mathematics that unlocks the field**.

### ④ Milgrom's arc and Wilson's foundations

Milgrom shared the 2020 Nobel with Robert Wilson, but his work goes far beyond auctions. Chronologically, one person applies two intuitions — **complementarity** and **the linkage of information** — in three fields.

- **1982, Milgrom–Weber, “A Theory of Auctions and Competitive Bidding.”** Introduced affiliated signals, proved English ≥ second-price ≥ first-price, and stated the linkage principle: a seller who discloses information raises expected revenue.
- **1982, Milgrom–Roberts, “Limit Pricing and Entry under Incomplete Information” and “Predation, Reputation, and Entry Deterrence.”** The same idea as Kreps–Wilson, the same year: under incomplete information a loss-making price war can be rational because it builds a reputation ([[reputation|Stage 3.3]], [[entry-deterrence|Stage 11.2]]).
- **1990–1992, Milgrom–Roberts, strategic complementarities and Economics, Organization and Management.** The 1990 Econometrica paper introduced supermodular games: with complementary strategies, largest and smallest equilibria exist and comparative statics have a definite sign. The 1992 textbook applied those ideas inside the firm and made organizational economics a course. Its central insight is **complementarity**: pay-for-performance, job rotation and flat hierarchies reinforce one another, and adopting any one alone may fail — the sentence a founder most needs to remember.
- **1991, Holmström–Milgrom, “Multitask Principal–Agent Analyses.”** The original behind [[optimal-contracts|Stage 10.1]]: when a job has measurable and unmeasurable tasks, strong incentives on the measurable one pull effort away from the other. Sales (bookings) are measurable, customer success is not; a 10% commission on bookings buys more bookings and less customer success — sometimes the larger loss. Conclusion: **sometimes the optimal contract has no incentive pay at all**.
- **2017, Discovering Prices.** Milgrom's second book, on the 2016–17 incentive auction ([[case-fcc-spectrum|Stage 15.2]]): a reverse clock auction bought spectrum from broadcasters, a forward auction sold it to carriers, and in between sat an NP-hard repacking problem. **The first complete case study of market design plus computer science.**
- **2020, Milgrom–Segal, “Clock Auctions and Radio Spectrum Reallocation” (JPE).** The theory of the incentive auction: why a deferred-acceptance-style clock auction beats VCG on robustness and simplicity when values have complex constraints.

**Wilson's foundations.** Robert Wilson was Milgrom's adviser, and many of the ideas have their source in him:

- **1969 and 1977, common-value bidding.** The first rigorous treatment of auctions in which everyone values the same thing and differs only in signals: 1969 gave the equilibrium version of the winner's curse; 1977 proved that as bidders multiply the first-price auction's price converges to the true value — **an auction is an information-aggregation device**.
- **1987, “Game-Theoretic Analyses of Trading Processes.”** The source of the “Wilson doctrine”: a critique of mechanism design's reliance on common-knowledge assumptions and a call for “detail-free” mechanisms — the starting point of [[hayek-critique|Stage 13.3]] and of [[open-problems|Stage ∞.1]].

### ⑤ How a founder reads applied theory: three questions and one discipline

Read any mechanism-design paper — especially an “applied” one that looks ready to use — with three questions in hand.

**Question one: what does the designer assume she knows?** Myerson 1981 needs the value distribution \(F\). Milgrom's SMRA needs only “objects may be complements.” The more a mechanism leans on the designer's knowledge, the more fragile it is in your market. If you run a marketplace for used equipment, do you actually know the distribution of buyers' values? If not, look for results that **do not depend on the distribution**, or run experiments ([[experiments-ab|Stage 16.4]]).

**Question two: what can participants do that the model forbids?** Every model fixes a “strategy set.” Real players bid under false identities (VCG's weak spot), collude, divide the spoils beforehand, refuse to pay afterwards, or bid punitively in multi-object auctions. Milgrom's Chapter 6 catalogs these out-of-model moves systematically. When you read a mechanism paper, list every assumption of the form “players cannot …,” then ask of each: does this actually hold in my market?

**Question three: what happens off the equilibrium path?** Most theorems describe behavior on the equilibrium path only. But a mechanism's robustness depends on whether, when someone deviates, the rules pull the situation back. SMRA's activity rules exist to stop a bidder from hiding early and striking late — a purely off-path consideration. Every rule a founder writes deserves the question: **what if users do not use it as I imagined?**

**Milgrom's method.** From the book and from later interviews one habit stands out: **build the model from the client's problem, not from the literature.** The FCC's problem was “complementary licenses, unknown values, thousands sold at once, no capture by a few large firms,” and the answer was SMRA. Reportedly, advising bidders such as Comcast later turned the problem into “how to bid inside rules someone else designed,” which pushed his work on exposure further. The model serves the problem, not the other way around.

**One discipline: prove one comparative static by hand before you trust a simulation.** Example: what is one more bidder worth? With uniform values, an \(n\)-bidder second-price auction has expected revenue \((n - 1)/(n + 1)\): 1/3 for \(n = 2\), 1/2 for \(n = 3\), 3/5 for \(n = 4\). Compare with the earlier calculation, “\(n = 2\) plus the optimal reserve \(\approx 0.417\),” and you find that **\(n = 3\) with no reserve (0.5) strictly beats \(n = 2\) with the optimal reserve (0.417)**. That is Bulow and Klemperer's 1996 theorem: one more genuine bidder beats any clever reserve price. Having done this by hand, you will know where to look when a simulation — including this lesson's demo — produces something strange; if you can only run simulations, you cannot tell “the market behaves this way” from “the code has a bug.”

**Companion texts.** Krishna's Auction Theory (2002/2009): a cleaner mathematical path, ideal as a reference. Klemperer's Auctions: Theory and Practice (2004): the practitioner's cautions, especially on Europe's 3G auctions. Roughgarden's Twenty Lectures on Algorithmic Game Theory (2016): Myerson and VCG retold with approximation and complexity — the bridge to [[compute-llm-auctions|Stage 19.3]].

### ⑥ Honest notes: the limits of both books and the correctives to carry in

**Myerson's book is hard.** Not rhetorically hard: it uses measure theory in several places (mechanisms over continuous type spaces), which is a real barrier for readers without real analysis. The honest advice: **read Chapters 1, 3 and 6 plus the Nobel lecture, not the whole book.**

**Milgrom's book assumes calculus and patience.** Chapter 3 requires differentiating under an integral; Chapter 5 requires reading a ratio condition on a bivariate density. Harder than the mathematics is the book's **density**: nearly every paragraph could be its own paper. Two or three pages a day is normal.

**Both books are pre-behavioral.** They assume Bayesian-rational players. [[behavioral-mechanism-design|Stage 13.2]] covered what behavioral mechanism design has found: real people overbid in auctions (the winner's curse has survived decades of laboratory experiments), respond to first- and second-price formats less symmetrically than theory predicts, and are moved by defaults and framing. None of this overturns the two books, but the reader must **carry the behavioral corrections in**: since real bidders systematically overbid in second-price auctions, “truthful bidding is dominant” cannot be treated as an accomplished fact.

**Both books are pre-algorithmic.** Neither Myerson 1981 nor Milgrom 2004 discusses computational complexity, approximate optimality or bidders who learn online. In today's ad auctions ([[case-google-ads|Stage 15.4]]) and LLM content auctions ([[compute-llm-auctions|Stage 19.3]]) the bidders are algorithms and the mechanism must clear in milliseconds. Roughgarden and two decades of algorithmic game theory fill the gap — for instance, a second-price auction with a reserve captures a constant fraction of optimal revenue under broad conditions, a question Myerson never asked but one answered with his tools.

**The disagreement should be named too.** There is real tension between Milgrom's practical philosophy (the Wilson doctrine; robust over optimal) and Myerson's optimal-mechanism tradition. The robust camp says: you do not know the distribution, so stop pretending. The optimal camp says: you still have to decide, and the optimum at least shows the ceiling. [[open-problems|Stage ∞.1]] treats this as an open problem. As a reader you need not pick a side — **use Myerson to compute the ceiling and Milgrom to choose the design** is what most practitioners actually do.

## @analogy
Think of the two books as two volumes on an architect's shelf. The first is a structural-engineering textbook — Myerson. It starts from the properties of materials (Bayesian decision theory) and derives how much load a beam or a truss can carry (equilibrium, the revelation principle); every proof traces back to a handful of axioms. You will not leaf through it on site, but without it you do not know which designs are physically impossible — the way Myerson–Satterthwaite tells you that certain bilateral-trade mechanisms cannot satisfy four requirements at once, so stop trying.

The second is the site notebook of a chief architect with thirty years in the field — Milgrom. It opens by saying that the textbook's optimal structures almost never appear on a real site, because the ground is uneven (unknown distributions), the materials are impure (collusion, entry), and the client keeps changing the brief (politics). It teaches you which formulas earn their keep on site (the envelope theorem), which are merely beautiful (VCG), and how to make a bridge stand on budget (SMRA, activity rules).

The founder has to build the bridge without much time. So: three chapters of structural engineering, to know the limits; two chapters of the site notebook, to know where to start. Then walk onto the site with three questions: what does the drawing assume I know? What will the crew do that the drawing never shows? If someone steps wrong, does the bridge settle back into balance on its own? And before trusting any computer simulation, size one beam by hand — even if it is only “what is one more bidder worth?”

## @misconceptions
- **“Myerson's book is the encyclopedia of game theory, so read it front to back.”** — It is comprehensive, but its structure serves the mediator's viewpoint, not coverage. Reading Chapters 1, 3 and 6 plus the Nobel lecture pays far better than grinding through Chapter 5's zoo of refinements or Chapter 9's cooperative theory. Myerson himself concedes in Chapter 5 that the refinement program reached no consensus — a chapter worth knowing exists, not worth a month.
- **“Milgrom's book teaches you to design the optimal auction.”** — The opposite. Chapter 1 says plainly that a Myerson-style optimal auction requires knowing the distribution, assumes independence and assumes a single object, and that the FCC's problem satisfies none of these. The book teaches how to use theory when you do **not** know these things: to rule out bad designs, explain failures and choose robust rules. Reading it as an optimal-auction manual misses its most important methodological lesson.
- **“Revenue equivalence says all auctions raise the same revenue, so format does not matter.”** — Revenue equivalence assumes independent private values, risk neutrality and symmetric bidders. Milgrom's Chapters 4–5 are precisely about what happens when those assumptions fail one by one: with affiliated signals English beats second-price beats first-price; with risk aversion first-price beats second-price; budgets, collusion and entry all reorder the ranking. The theorem's value is to tell you **under which conditions format starts to matter**.
- **“The envelope theorem is a technical detail; skipping it is fine.”** — It is the mathematical core of auction theory and mechanism design: revenue equivalence, virtual values, Myerson–Satterthwaite and the information rent in optimal contracts are all its corollaries. Milgrom himself calls Chapter 3 the most important in the book. The three numbers agreeing to the last decimal in the demo's first tab are its direct manifestation.
- **“Read these two books and you can design mechanisms for real markets.”** — Both are pre-behavioral and pre-algorithmic: they assume Bayesian rationality and never discuss computational complexity or algorithmic bidders. Real people systematically overbid in second-price auctions ([[behavioral-mechanism-design|Stage 13.2]]); today's ad and compute auctions are cleared by algorithms in milliseconds ([[compute-llm-auctions|Stage 19.3]]). The books give you the skeleton; the behavioral corrections and the computational constraints you must bring yourself.

## @quiz
1. Chapter 6 of Myerson's Game Theory, “Games with Communication,” is called the book's core. The most accurate reason is:
   - [ ] It gives the first proof that Nash equilibrium exists
   - [x] It uses the mediator's viewpoint to unify correlated equilibrium, Bayesian games and the revelation principle, making mechanism design a special case of game theory
   - [ ] It contains the most exercises in the book
   - [ ] It states the folk theorem for repeated games
   > Chapter 6 starts with Aumann's correlated equilibrium (a mediator sending private recommendations), extends the mediator to Bayesian games (collect type reports, then recommend), and the **revelation principle** appears in its most general form. Accept that viewpoint and mechanism design is just game theory in which the mediator is the designer. Nash existence is Chapter 3; the folk theorem is Chapter 7.

2. Two bidders, values uniform on \([0, 1]\), one bidder has \(v = 0.6\). By the envelope theorem, his expected payment in any incentive-compatible mechanism is:
   - [ ] 0.36
   - [ ] 0.30
   - [x] 0.18
   - [ ] 0.60
   > \(x(v) = F(v)^{n-1} = v\). \(m(v) = v \cdot x(v) - \int_0^v x(s)\,ds = 0.36 - 0.18 =\) **0.18**. Second-price: win probability 0.6 × expected payment when winning 0.3 \(= 0.18\); first-price: bid \(v/2 = 0.3 \times 0.6 = 0.18\). The three agreeing is the revenue equivalence theorem.

3. Values uniform on \([0, 100]\), virtual value \(\psi(v) = 2v - 100\). Which statement about Myerson 1981 is correct?
   - [x] The optimal reserve is 50; if \(\psi\) is not monotone (a non-regular distribution), “ironing” treats buyers within an interval of values identically
   - [ ] The optimal reserve is 0, because reserves always reduce revenue
   - [ ] The optimal reserve is 100, leaving the object to the highest-value bidder
   - [ ] The optimal reserve depends on the number of bidders \(n\)
   > \(\psi(v) = 0\) at \(v =\) **50**, and for a single object with independent private values the optimal reserve does not depend on \(n\). When the distribution is non-regular, allocating by \(\psi\) violates incentive compatibility; Section 6 of Myerson replaces \(\psi\) by the slope of the concave hull of the revenue curve in quantile space (**ironing**), which means buyers in some value interval are treated identically.

4. The “Wilson doctrine” in Chapter 1 of Putting Auction Theory to Work holds that:
   - [ ] Auction revenue always rises with the number of bidders
   - [ ] Sellers should always use Myerson's optimal auction
   - [ ] The English auction beats the first-price auction in all circumstances
   - [x] A good mechanism should not depend on the designer's fine knowledge of participants' beliefs and distributions
   > Wilson (1987) criticized mechanism design's reliance on common-knowledge assumptions and called for “detail-free” robust mechanisms. Milgrom draws the conclusion that Myerson-style optimal auctions require knowing the distribution, which the FCC did not, so the practical target is **robustness, not optimality**. English beating first-price holds only under affiliation; revenue rising with \(n\) is a separate result.

5. A founder is selling an asset; two buyers have values uniform on 0–100 thousand. By hand, compare (a) two bidders plus the optimal reserve of 50 thousand with (b) three bidders and no reserve. Which yields higher expected revenue?
   - [ ] (a), because the reserve extracts more surplus
   - [x] (b), roughly 50 versus roughly 41.7 thousand — one more real bidder beats the optimal reserve
   - [ ] They are equal, by the revenue equivalence theorem
   - [ ] It cannot be compared without knowing risk attitudes
   > (a) \(= 1/3 - 4(0.5)^{3}/3 + (0.5)^{2} \approx 0.417\); (b) \(= (n-1)/(n+1) = 2/4 = 0.5\). This is **Bulow–Klemperer (1996)**: one more bidder beats any reserve. It is also this lesson's example of “prove one comparative static by hand before trusting a simulation.”

## @further
- [Roger Myerson, Game Theory: Analysis of Conflict (Harvard University Press, 1991) — publisher page](https://www.hup.harvard.edu/books/9780674341166)
- [Myerson's 2007 Nobel lecture, “Perspectives on Mechanism Design in Economic Theory” — the best entry point](https://www.nobelprize.org/prizes/economic-sciences/2007/myerson/lecture/)
- [Milgrom's 2020 Nobel lecture, “Auction Research Evolving: Theorems and Market Designs” — sixteen years after Putting Auction Theory to Work](https://www.nobelprize.org/prizes/economic-sciences/2020/milgrom/lecture/)
- [Nobel Prize 2020: Milgrom and Wilson — the scientific background on the development of auction theory](https://www.nobelprize.org/prizes/economic-sciences/2020/summary/)
- [Myerson (1981), “Optimal Auction Design”, Mathematics of Operations Research — the original paper](https://doi.org/10.1287/moor.6.1.58)
