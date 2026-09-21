export default {
  id: "kidney-exchange",
  stage: 7,
  order: 3,
  title: "Kidney Exchange: Designing a Market Where Money Is Forbidden",
  difficulty: "core",
  prereqs: ["gale-shapley"],

  oneLiner:
    "Roughly 90,000 people in the United States are waiting for a kidney. Many of them have a spouse, sibling or friend willing to donate — and cannot use the offer, because blood type or tissue type does not match. Selling an organ is a crime almost everywhere. **When prices are forbidden, does the market disappear?** No. Roth, Sönmez and Ünver turned barter into an algorithm: your donor gives to my patient, my donor gives to yours; pairs form 2-cycles and 3-cycles, and one altruistic donor can ignite a chain of dozens. This lesson is about **how a market without money gets designed**: why cycles must be short and chains can be long, why hospitals hide their easy-to-match pairs, and how the same blueprint applies to shift swaps, housing swaps, course swaps and every setting where a price is absent.",

  intuition: `
Start with some rough numbers (source type: public data from the U.S. Organ Procurement and Transplantation Network, OPTN; all figures approximate). About 90,000 Americans are waiting for a kidney. Some 25,000-plus kidney transplants happen each year, roughly 6,000 of them from living donors. The gap is in the tens of thousands. And a living donor is the best option there is: the kidney typically lasts several years longer than one from a deceased donor, and the patient skips years of dialysis.

The catch: **a willing donor is not necessarily a usable one.** Suppose your spouse offers you a kidney. The first gate is blood type: O kidneys go to anyone, but an O patient can receive only O; A goes to A and AB; B to B and AB. The second gate is tissue compatibility (the HLA crossmatch): if the patient already carries antibodies against the donor's tissue — common after pregnancies, transfusions or a previous transplant — the kidney is rejected even when blood types agree. Roughly a third of willing living donors fail one of these gates. Every year thousands of pairs are stuck: a donor in the room, no way to use them.

An economist's reflex is: **let prices in.** Allow buying and selling, and kidneys flow from those willing to sell to those willing to pay; the shortage clears. Becker and Elias worked the numbers in 2007 and concluded that roughly 15,000 dollars a kidney would end the American shortage. But the U.S. National Organ Transplant Act of 1984 forbids transferring organs for “valuable consideration,” and nearly every country agrees (Iran, with a legal compensated-donation system, is the lone exception). Not because legislators never learned supply and demand, but because most people find the sale of kidneys **repugnant** — and that repugnance is a real social fact that votes. Roth named it in 2007: repugnance is **a constraint on market design**. Some transactions are banned not because they are inefficient but because people do not want them to exist.

Fine — no prices. What is left? **Barter.** Your donor gives to my patient, my donor gives to yours; two pairs go into surgery together; nobody sold, nobody bought, two people are saved. The surgeon Felix Rapaport proposed this in 1986; the first American paired exchange took place in 2000. The hard part is not medicine but **organization**: thousands of pairs scattered across hundreds of hospitals — who can match whom? Can three pairs swap at once? Why must surgeries be simultaneous? Will hospitals hide their easy pairs? This is where the matching theory of Stage 7.1 and Stage 7.2 earns its keep. In 2004 Roth, Sönmez and Ünver adapted the top-trading-cycles algorithm of Shapley and Scarf's 1974 “housing market” to kidneys; in 2005 they showed that with pairwise swaps only the problem is maximum matching in a graph; in 2007 that 3-way cycles capture most of the gains. The New England Program for Kidney Exchange followed in 2004, and Roth shared the 2012 Nobel Prize with Shapley.

This lesson has a bigger ambition than a moving story. It answers a question every founder eventually meets: **when prices are absent — by law, ethics, custom or contract — can a market still be cleared?** Shift swaps, home swaps, course swaps, give-to-get communities, countries trading vaccine doses: none has a price, or none is allowed one, and all share one design agenda. Cycles or chains? Simultaneous or staged? Who can withhold their best assets? How do you reward participation? Kidney exchange is where these questions have been thought through best.

**In this lesson we break it into six pieces:**

- **① The problem: a 90,000-person queue, donors who don't match, and a price nobody may touch**
- **② The idea: from swapping houses to swapping kidneys — paired exchange, top trading cycles and maximum matching**
- **③ Why cycles must be short and chains can be long: simultaneity, commitment and bridge donors**
- **④ Hospitals are players too: hiding easy pairs, and how to make them submit everything**
- **⑤ Scale and thickness: who needs a big pool most, and computation as a design constraint**
- **⑥ The general lesson and honest limits: clearing without prices, from shift swaps to the AI era**
`,

  mechanics: `
### ① The problem: a 90,000-person queue, donors who don't match, and a price nobody may touch

Take the “no money” constraint seriously first.

**The strongest case against compensation** (steelman first). One: sellers would be poor and buyers rich, almost without exception — a market flowing in one direction only is hard to call voluntary exchange rather than a tax on poverty. Iran's record is not reassuring: its sellers are overwhelmingly low-income, and post-sale regret is common. Two: a price **crowds out altruism** — people who would have given a kidney to a relative for nothing start asking why they should, and those who would give to a stranger get treated as sellers. Three: the feeling that bodies should not carry price tags is itself a preference, and a mechanism designer has no standing to strike it out as ignorance. Roth's 2007 essay “Repugnance as a Constraint on Markets” walks through the history — indentured servitude, horse meat, surrogacy — and shows that societies always fence off some trades, and that the fences move.

**The strongest case for compensation.** Becker and Elias (2007) argue that prohibition does not abolish the price; it converts it into **waiting time and death**: thousands of people die or are removed from the list each year. They estimate that roughly 15,000 dollars (then-current prices) would bring supply up to demand, well below what the public already spends on dialysis. The “poor people selling” worry, they add, is a design problem: let a public agency pay a uniform price and allocate by medical criteria. A 2019 randomized survey by Elias, Lacetera and Macis found American support for compensation rising from roughly half to roughly seventy percent when payment comes from a public agency and respondents are told it would end the shortage. Repugnance is not a wall; it depends on how the transaction is organized.

This course does not settle the debate, because it has not been settled. **The market designer's stance is: do the best you can inside the constraint.** With consideration illegal, price is not an available tool — but that does not mean there is no market. The market has been pushed back to the world before the price-mediated trade of Stage 5.5: barter. And barter has an ancient problem, the **double coincidence of wants** — I must want what you have and you must want what I have, which rarely happens. The whole intelligence of kidney exchange is an algorithm that turns that coincidence from luck into engineering.

### ② The idea: from swapping houses to swapping kidneys — paired exchange, top trading cycles and maximum matching

**Shapley and Scarf's 1974 housing market** is the starting point: n people each own a house, each has preferences over all houses, and there is no money. The top-trading-cycles algorithm (which Shapley credited to David Gale): each person points at the owner of their favorite house; finitely many arrows must contain a cycle; everyone on a cycle trades along the arrows and leaves; the rest point again; repeat. The result has three lovely properties: it is in the core (no coalition can do better by re-trading among themselves); nobody ends up worse than keeping their own house; and **truth-telling is a dominant strategy**. It slips past the impossibility theorems of Stage 5.4 because there is no money — only swaps.

Roth, Sönmez and Ünver (QJE, 2004) replaced houses with kidneys and owners with patient–donor pairs, and added the waiting list — a pair could give its donor's kidney to the list in exchange for priority for its patient (“cycles and chains,” TTCC). Surgeons objected: **all operations in a cycle must be simultaneous** (③ explains why), and operating rooms are scarce. So in 2005 the trio asked a humbler question: **what if only pairwise swaps are allowed?**

That question brings a crucial simplification. Kidney preferences are nearly binary: a compatible kidney is good, an incompatible one is worth nothing. So draw every pair as a node and connect two nodes when A's donor can give to B's patient **and** B's donor can give to A's patient. The problem is now: **find the largest set of edges sharing no node** — maximum matching in a general graph, for which Jack Edmonds gave a polynomial-time algorithm in 1965 (“Paths, Trees, and Flowers”). Better still, with binary preferences a whole family of “priority mechanisms” (rank pairs by waiting time, by difficulty, and so on) is **incentive-compatible**: no pair gains by hiding a compatible donor. Their 2007 AER paper then proved that 3-way cycles capture almost all the additional gains, and 4-way cycles add little.

Let us work an example. Six patient–donor pairs, each written as patient type / donor type, with the reason the pair cannot transplant directly:

<table class="pm"><tr><th>Pair</th><th>Patient</th><th>Donor</th><th>Why not directly</th><th>Donor can give to</th></tr><tr><th>1</th><td>A</td><td>B</td><td>blood type</td><td>2, 5 (B patients), 6 (AB)</td></tr><tr><th>2</th><td>B</td><td>A</td><td>blood type</td><td>1, 4 (A patients), 6</td></tr><tr><th>3</th><td>O</td><td>A</td><td>blood type (O takes only O)</td><td>1, 4, 6</td></tr><tr><th>4</th><td>A</td><td>O</td><td>positive crossmatch</td><td>everyone but 4</td></tr><tr><th>5</th><td>B</td><td>O</td><td>positive crossmatch</td><td>everyone but 5</td></tr><tr><th>6</th><td>AB</td><td>A</td><td>positive crossmatch</td><td>1, 4</td></tr></table>

(Assume no crossmatch problems other than within each pair.) **With pairwise swaps only**, an edge needs both directions: 1↔2 (B to B, A to A), 1↔5, 1↔6, 2↔4, 3↔4, 4↔5, 4↔6 — seven edges on six nodes. How many pairs can we match? Look at pair 3: an O patient, and the only O donors belong to 4 and 5; 3's A-type donor cannot give to 5's B patient, so 3 can swap only with 4. Fix 3↔4. Among 1, 2, 5, 6 the only edges are 1↔2, 1↔5, 1↔6 — all through node 1, so only one more. **At most 2 swaps = 4 transplants**, for example {3↔4, 1↔2}, leaving 5 and 6 out. Notice that pair 5 holds an O kidney anyone could use, and it goes unused — the waste of pairwise-only exchange.

**Allow 3-way cycles.** Look for 5 → 3 → 4 → 5: 5's O donor gives to 3's O patient, 3's A donor to 4's A patient, 4's O donor to 5's B patient — all three steps compatible. Add 1↔2 and we have **5 transplants**, with only pair 6 left. The 3-cycle saved one more person, and the O patient in pair 3, who hung by the single thread “4 can reciprocate,” now has a second route. That is the intuition of the 2007 paper: **the longer the cycle, the weaker the coincidence it needs** — a 2-cycle needs two coincidences at once; a 3-cycle only needs three one-way compatibilities that close up.

<figure><svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowKXen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto-start-reverse"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker><marker id="arrowKXbEn" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--blue)"/></marker><marker id="arrowKXgEn" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--green)"/></marker></defs><g font-size="12.5" font-weight="700" fill="var(--ink)" text-anchor="middle"><text x="165" y="28">2-cycles only: at most 4 transplants</text><text x="505" y="28">3-cycles + one altruistic chain: all 6 pairs matched</text></g><path d="M340 40V300" stroke="var(--line)" stroke-dasharray="3 4"/><path d="M165 102L98 219M165 102L98 141M232 141L165 258M165 258L98 219M165 258L98 141" stroke="var(--line)" stroke-dasharray="3 3" fill="none"/><g stroke="var(--orange)" stroke-width="2.4" marker-start="url(#arrowKXen)" marker-end="url(#arrowKXen)"><path d="M180 111L217 132"/><path d="M217 228L180 249"/><path d="M520 111L557 132"/></g><g stroke="var(--blue)" stroke-width="2.4" marker-end="url(#arrowKXbEn)"><path d="M455 219H553"/><path d="M557 228L521 248"/><path d="M490 249L454 229"/></g><g stroke="var(--green)" stroke-width="2.4" marker-end="url(#arrowKXgEn)"><path d="M343 71L423 130"/><path d="M423 149L358 185" stroke-dasharray="5 3" stroke-width="2"/></g><g stroke-width="2" fill="var(--orange-soft)" stroke="var(--orange)"><circle cx="165" cy="102" r="16"/><circle cx="232" cy="141" r="16"/><circle cx="232" cy="219" r="16"/><circle cx="165" cy="258" r="16"/><circle cx="505" cy="102" r="16"/><circle cx="572" cy="141" r="16"/></g><g stroke-width="2" fill="var(--red-soft)" stroke="var(--red)"><circle cx="98" cy="219" r="16"/><circle cx="98" cy="141" r="16"/></g><g stroke-width="2" fill="var(--blue-soft)" stroke="var(--blue)"><circle cx="572" cy="219" r="16"/><circle cx="505" cy="258" r="16"/><circle cx="438" cy="219" r="16"/></g><g stroke-width="2" fill="var(--green-soft)" stroke="var(--green)"><circle cx="438" cy="141" r="16"/><circle cx="330" cy="62" r="14"/></g><g font-size="11" font-weight="700" text-anchor="middle" fill="var(--ink)"><text x="165" y="106">1</text><text x="232" y="145">2</text><text x="232" y="223">3</text><text x="165" y="262">4</text><text x="98" y="223">5</text><text x="98" y="145">6</text><text x="505" y="106">1</text><text x="572" y="145">2</text><text x="572" y="223">3</text><text x="505" y="262">4</text><text x="438" y="223">5</text><text x="438" y="145">6</text><text x="330" y="66" font-size="10">O</text></g><g font-size="9.5" fill="var(--muted)"><text x="165" y="78" text-anchor="middle">P: A · D: B</text><text x="252" y="145">P: B · D: A</text><text x="252" y="223">P: O · D: A</text><text x="165" y="288" text-anchor="middle">P: A · D: O</text><text x="78" y="223" text-anchor="end">P: B · D: O</text><text x="78" y="145" text-anchor="end">P: AB · D: A</text><text x="505" y="78" text-anchor="middle">P: A · D: B</text><text x="592" y="145">P: B · D: A</text><text x="592" y="223">P: O · D: A</text><text x="505" y="288" text-anchor="middle">P: A · D: O</text><text x="418" y="223" text-anchor="end">P: B · D: O</text><text x="418" y="145" text-anchor="end">P: AB · D: A</text><text x="165" y="308" text-anchor="middle">dashed = other feasible swaps, all through 1 or 4</text><text x="505" y="308" text-anchor="middle">teal = 2-cycle (simultaneous) · blue = 3-cycle (six ORs at once) · green = chain (staged)</text></g><g font-size="9.5" fill="var(--green)" text-anchor="middle"><text x="330" y="40">altruistic donor</text><text x="335" y="203">waiting list</text></g></svg><figcaption>The same six-pair pool under two rules. Left: pairwise swaps only — pair 3's O patient ties up pair 4's O donor, pair 5's universally usable O kidney cannot be reciprocated, maximum 4 transplants. Right: the 3-cycle 5→3→4→5 brings pair 5 in (5 transplants); an O-type altruist gives to pair 6, and 6's donor gives to the waiting list — all six pairs matched, plus one patient from the list.</figcaption></figure>

### ③ Why cycles must be short and chains can be long: simultaneity, commitment and bridge donors

The figure has an asymmetry: cycles are tight and short; the chain stretches out. Behind it is the commitment problem of Stage 2.3.

**Cycles must be simultaneous.** Imagine a 2-cycle done over two days. Day one: A's donor gives a kidney to B's patient. Day two: B's donor is due to give to A's patient — and backs out. Nobody can be compelled to donate an organ; a promise to donate is unenforceable, and no penalty clause could make A whole. Pair A has lost its only donor and is worse off than if it had never joined. So surgeons insist that **every nephrectomy in a cycle happens at the same time**. A 2-cycle means four simultaneous operations (two removals, two implants); a 3-cycle six; a 4-cycle eight — and operating rooms, teams and logistics run out fast. That is why the 2005 paper took “pairwise only” seriously, and why the 2007 result that “three is enough” came as relief. **Cycle length is limited not by mathematics but by the number of operating rooms.**

**Chains need not be simultaneous.** In 2006 Roth, Sönmez, Ünver and the surgeons Delmonico and Saidman proposed chains started by a **non-directed (altruistic) donor** — someone donating to no particular patient. The altruist gives to the first pair's patient; that pair's donor gives to the second pair; and so on, until the last donor gives to the list. The key is **who bears the default risk**. If pair k's donor reneges after their own patient has received a kidney, the victim is pair k+1 — but pair k+1 **has not given anything yet**. They merely failed to receive a kidney they never had; they are no worse off than before. Nobody “gives first and gets cheated.” So a chain can be staged: three operations this month, four next month, with the donor waiting in between called a **bridge donor**. Rees and colleagues reported the first non-simultaneous extended altruistic-donor chain in the New England Journal of Medicine in 2009: ten transplants over eight months in five states. Bridge donors occasionally renege, but the rate has been low, and the payoff is enormous — the longest American chains have run to roughly 30 transplants and more.

In one sentence: **in a cycle nobody can be told “receive first, then give,” so everyone must move at once; in a chain everyone receives first, so everyone can wait.** It solves the Stage 2.3 commitment problem by **process design rather than contract** — contracts being unavailable here.

Chains also changed the value of altruism. Giving straight to the list saves one person; the same kidney at the head of a chain triggers several transplants on average, and the tail still yields a kidney for the list. That is why most American non-directed donors are now routed into chains. In the demo, watch an O-type altruist reach corners no cycle can touch.

### ④ Hospitals are players too: hiding easy pairs, and how to make them submit everything

Patients have no reason to lie — under binary preferences truth-telling is dominant. But kidney exchange has a second layer of players: **transplant centers**. When national platforms began operating around 2010 (the UNOS pilot, the National Kidney Registry, the Alliance for Paired Kidney Donation), Ashlagi and Roth noticed that the pairs hospitals submitted were **disproportionately hard to match**. The reason is easy to guess. A hospital holding two easily matched pairs like 1↔2 can swap them in-house, keep both surgical fees and skip coordinating with other centers; only what cannot be matched internally goes to the pool. Each hospital acting “rationally” leaves a pool full of O patients and highly sensitized patients, with edges as sparse as a desert.

The structure is the free-riding of Stage 12.1: easy pairs are the pool's **public good** — the nodes chains pass through and cycles close on; matching them in-house removes connections others needed too. Take the example in ②: suppose pairs 1 and 2 belong to hospital A, the rest to hospital B. A does 1↔2 privately; the pool holds 3, 4, 5, 6; the 3-cycle 5→3→4→5 still works, so this time nothing is lost. Another draw would differ: if 1's B-type donor were the only donor in the pool able to give to some B patient, A's “in-house solution” would erase a transplant outright. The demo's “hospitals withhold easy pairs” button simulates this; the total drops by one to three transplants at random — and at real scale, Ashlagi and Roth (2014) estimate a substantial loss.

**How to fix it?** This is a mechanism-design problem among hospitals, not patients. The answer is an individual-rationality constraint for hospitals: **guarantee each center at least as many transplants from the shared pool as it could have produced alone.** In practice: have hospitals submit their internally matchable pairs too, and let the algorithm, while maximizing the pool-wide total, give priority to the pairs each hospital could have matched itself; or award credit points for submitting many (and many hard) pairs, redeemable as priority in later rounds — the National Kidney Registry's later rules include such a system. Only when “submit everything” is each hospital's best response does the pool get thick. Note the flavor of the fix: not moral exhortation but **changing the hospitals' payoffs until cooperation is the equilibrium** — the through-line of Stage 5.1: fix the goal, then build the rules.

### ⑤ Scale and thickness: who needs a big pool most, and computation as a design constraint

**Thickness** — the first of Roth's principles in Stage 7.4 — has concrete arithmetic here. Let p be the probability that one pair's donor can give to another pair's patient (blood type and crossmatch both clear). A 2-cycle needs both directions, probability p²; a 3-cycle needs three links that close, probability p³.

- With n pairs in the pool, a given pair's expected number of 2-cycle partners is about (n − 1)·p², and the expected number of 3-cycles containing it is about (n − 1)(n − 2)·p³.
- Take p = 0.2. At n = 26: expected 2-cycle partners 25 × 0.04 = 1; expected 3-cycles 25 × 24 × 0.008 ≈ 4.8. At n = 101: 2-cycle partners 100 × 0.04 = 4; 3-cycles 100 × 99 × 0.008 ≈ 79.

Quadruple the pairs and 3-cycles rise about sixteenfold: **edges grow like n², cycles like n³.** That is why regional and national pools are different animals, and why merging dozens of fragmented pools into one is the largest design gain available. But there is a finer point: **the marginal value of thickness is uneven.** Easy pairs get matched in small pools anyway. O patients (who can receive only O kidneys, which everyone else also competes for) and highly sensitized patients (antibodies against most donors, so p may be 0.05) have almost no hope at n = 26 and begin to be matched only around n = 1,000. Growing the pool mostly saves the hardest cases — the statistic to judge a program by, not just the total.

Scale brings a second constraint: **computation.** With thousands of pairs and 3-cycles allowed, candidate cycles run into the millions, and “choose disjoint cycles maximizing transplants” is an NP-hard set-packing problem; Edmonds' polynomial algorithm works only for 2-cycles. Abraham, Blum and Sandholm (2007) built a dedicated integer-programming solver (column generation with branch-and-price) that finds exact optima at national scale — without which a national exchange could not exist. Put it next to the combinatorial auctions of Stage 6.4: **in both places the designer must first ask “can this rule be computed?”** An unsolvable mechanism is no mechanism. The Hayekian critique of Stage 13.3 deserves an honest hearing too: a central algorithm succeeds precisely because kidney “preferences” are nearly binary and fixed by lab tests, not by dispersed private knowledge; when preferences get richer (which kidney is *better*, how long a patient will wait), the advantage of central clearing is far less obvious.

The objective function is itself a design choice. Maximizing raw transplant count systematically sacrifices hard cases (they sit on fewer cycles and “use up” scarce O donors). Real systems therefore weight highly sensitized patients, O patients and children, or maximize the total and then choose the fairest among tied optima (the 2005 paper used the Gallai–Edmonds decomposition for an egalitarian pairwise solution). **The efficiency–fairness trade-off does not vanish when prices vanish; it migrates from prices into weights.**

### ⑥ The general lesson and honest limits: clearing without prices, from shift swaps to the AI era

Replace kidneys with anything that cannot be priced but can be swapped, and the same structure reappears.

- **Shift swaps.** A ward with 40 nurses, each wanting to give up a shift and willing to take only certain others. With the arithmetic above and p = 0.2, a given nurse has about 39 × 0.04 ≈ 1.6 expected two-way partners but about 39 × 38 × 0.008 ≈ 12 expected 3-cycles through her. A swap tool that supports 3-cycles multiplies the shifts it can clear — with no money, which many employment contracts prohibit anyway.
- **Housing, dorm, parking and course swaps.** Shapley–Scarf in the wild; in the school-choice reforms of Stage 7.2, top trading cycles was one of the algorithms Boston considered.
- **Vaccine swaps between countries.** In 2021 Israel handed soon-to-expire doses to South Korea, which returned the same quantity months later — a two-link “receive first, give later” chain resting on credible reciprocity rather than a price.
- **Give-to-get communities and data consortia.** Only members who contribute data may access others' data — the same fix as for hospitals in ④: **tie access to contribution**, so the most valuable nodes cannot free-ride.
- **Resource swaps among startups.** Distribution, user bases, idle capacity — often there is no sensible price, or a price would poison the relationship. The design questions are identical: cycles or chains? simultaneous or staged? who keeps their best assets for “in-house deals”? how do you reward full submission with priority rather than money?

The **design checklist** is this lesson's skeleton: (1) draw “who can give to whom” as a graph; (2) choose the cycle length, weighing the cost of simultaneity; (3) use chains for non-simultaneity and altruistic supply; (4) find the players who will withhold, and fix it with participation incentives, not prices; (5) put fairness weights in the objective; (6) make sure it can be computed.

**Two AI-era extensions.** First, compatibility is turning from a lab result into a **prediction**: virtual crossmatching already predicts rejection from antibody profiles, and machine-learning models forecast graft survival. When an edge is a model's probability rather than a 0/1 fact, the matcher must handle “this edge may be wrong” — one bad prediction can collapse a 3-cycle on the day of surgery. The “mechanism design for AI outputs” of Stage 19.2 becomes concrete: thresholds, calibration and liability are design variables. Second, **the ethics of algorithmic allocation of life-saving goods.** When an integer program decides who gets a kidney this month, its objective and weights are an ethical position. Kidney exchange is accepted because its rules are public, auditable, and leave no patient worse off for participating. Stage 19.5 asks the broader question: is algorithmic allocation easier or harder to trust than human allocation?

**Honest limits**, four of them, stated plainly:

1. **Exchange helps only those with a living donor.** Most of the 90,000 on the list have no willing, healthy donor; exchange expands living donation and does little for the majority waiting on deceased-donor kidneys (the chain's tail kidney is the exception).
2. **The scale is real but small.** U.S. exchange programs account for roughly a thousand transplants a year in recent years (approximate; OPTN and registry data are the authority) — a small fraction of all kidney transplants. A vast improvement on zero twenty years ago, and far from ending the shortage.
3. **The fairness problem has been exposed, not solved.** O patients remain structurally disadvantaged in exchange pools: O kidneys serve everyone, O patients can use only O kidneys. Advocates of compensation will say this is precisely the price of having no price.
4. **The compensation debate continues.** This lesson gave both sides their strongest form and takes no side. Market design converted a binary “ban versus legalize” fight into an engineering question — how many can we save inside the ban? — with a testable answer.
`,

  demo: "kidney-cycle-finder",

  analogy: `
Picture an old apartment complex where every household owns one assigned parking space, and the rule says spaces **may not be sold or rented — only swapped**. Some families bought a bigger car that no longer fits their narrow spot; some have an elderly parent and a space too far from the entrance; some would love the corner spot everyone else avoids. Money is off the table, but the needs are complementary.

The simplest fix is a two-household swap: you want mine, I want yours. Such double coincidences are rare — a handful a year. So management tries something else: every household lists the spaces it would accept, everyone becomes a node in a graph, and the search is for cycles — A wants B's, B wants C's, C wants A's, three families swap at once. Several times as many households get what they want, and **the pickiest families, who accept only two or three spots, finally have a chance.**

But parking swaps have a complication: **everyone has to move the same evening.** If A moves into B's space today and B changes their mind tomorrow, A's old space is already taken and A is worse off than before. So everyone on a cycle moves at once — fine for three households, hopeless for eight. Then one family moves out and leaves a space empty. Now a chain can start from the **empty space**: the neediest household moves in, the space it vacates goes to the next, and so on, with the last vacated space going to the new arrival. The chain can proceed slowly, because every household **receives its new space before giving up its old one**; if someone backs out midway, the next in line merely fails to get something they never had.

One more twist: the complex has two sections, and each caretaker discovers that easy two-household swaps can be settled privately, reporting only the hard cases to the complex-wide list. Soon the big graph holds nothing but awkward corner spots, and cycles get scarce. The remedy is not scolding the caretakers; it is a rule that **sections reporting everything get priority in the matching.** The departing family is the altruistic donor, the empty space is the head of the chain, the caretakers' private deals are hospitals withholding pairs — every design problem of kidney exchange is in that parking lot.
`,

  misconceptions: [
    "**“If money is forbidden there is no market — just charity and luck.”** — Kidney exchange is a carefully designed market: participants have preferences (compatibility), there is a clearing algorithm (maximum matching, integer programming), there are incentive constraints (patients tell the truth, hospitals submit everything), and there are thickness and congestion problems. Price is only one of many clearing tools; without it, the designer uses algorithms and rules to do the pairing work prices would have done.",
    "**“Longer cycles are always better — allow 10-way cycles.”** — Mathematically longer cycles do cover more coincidences, but every nephrectomy in a cycle must be simultaneous (otherwise someone gives a kidney and gets none), and a 10-cycle means twenty operations at once. Roth, Sönmez and Ünver (2007) showed that 3-cycles capture most of the gains and that 4-way and longer add little. What can genuinely be long is a chain started by an altruistic donor, because everyone on a chain receives before giving.",
    "**“An altruistic donor should just give to the first person on the waiting list; routing through a chain is a detour.”** — Giving directly to the list saves one person. Placed at the head of a chain, the same kidney triggers several transplants on average, and the chain's tail kidney still goes to the list. The first non-simultaneous chain reported by Rees et al. (2009) turned one altruist into ten transplants. A chain is not a detour; it multiplies a kidney's value by the chain's length.",
    "**“Bigger pools mean more transplants, so the total count is all that matters.”** — The main beneficiaries of a bigger pool are hard-to-match patients (O patients, highly sensitized patients), and maximizing the raw total systematically sacrifices them, because they sit on few cycles and consume scarce O donors. Real systems weight fairness or choose the fairest among tied optima. The efficiency–fairness trade-off does not vanish without prices; it moves from prices into weights.",
    "**“Hospitals have no reason to game the algorithm — they all want to save lives.”** — Hospitals also care about surgical volume, coordination costs and their own patients. Ashlagi and Roth observed that centers keep easy pairs in-house and send only hard pairs to the shared pool, thinning the pool and lowering total transplants. It is a free-riding problem among hospitals, and the fix is not exhortation but a participation incentive that makes “submit everything” no worse than withholding — the mechanism's target shifts from patients to hospitals.",
  ],

  quiz: [
    {
      q: "In a pool of six pairs with pairwise swaps only, what is the fundamental reason an O patient is the hardest to match?",
      options: [
        "O patients face higher surgical risk",
        "O patients can receive only O kidneys, while O donors are useful to every patient and therefore the most fiercely competed for",
        "O patients rarely have willing living donors",
        "The algorithm processes blood types alphabetically",
      ],
      answer: 1,
      explain: "The blood-type rule is asymmetric: an O kidney works for anyone, but an O patient can use only an O kidney. O donors become the scarcest, most contested nodes in the pool, and O patients have the fewest usable edges. 3-cycles and chains ease this but do not remove the structural disadvantage — which is exactly the “price of having no price” that compensation advocates cite.",
    },
    {
      q: "Why can a chain started by an altruistic donor be carried out over months, while every operation in a 2-cycle must be simultaneous?",
      options: [
        "Chain surgeries are technically simpler",
        "The law requires simultaneity for cycles but not chains",
        "Chain donors sign enforceable contracts",
        "In a cycle someone may give a kidney and then not receive one, whereas in a chain everyone receives before giving, so a mid-chain default leaves nobody worse off than before joining",
      ],
      answer: 3,
      explain: "A promise to donate is legally unenforceable, so cycles solve the commitment problem (Stage 2.3) by operating simultaneously. Chains relocate the risk: if pair k's donor reneges, the harmed pair k+1 has given nothing yet and merely misses a kidney it never had. That is the logic of the non-simultaneous extended altruistic-donor chain reported by Rees et al. in 2009.",
    },
    {
      q: "The “hospital withholding” problem identified by Ashlagi and Roth most closely resembles which structure in this course, and what is the right fix?",
      options: [
        "A prisoner's dilemma — have hospitals sign a no-withholding agreement",
        "The winner's curse — have hospitals bid more for hard patients",
        "Free riding / collective action — guarantee hospitals that submit everything at least as many transplants from the pool as they could do alone, making full submission a best response",
        "Cheap talk — publicly shame hospitals that withhold",
      ],
      answer: 2,
      explain: "Easy pairs are the pool's public good: they are the nodes cycles and chains run through. When each hospital matches them in-house, the shared pool is drained. Agreements and shaming are unenforceable cheap talk; the fix changes hospitals' payoffs — an individual-rationality guarantee or credit points — so that submitting everything is the equilibrium.",
    },
    {
      q: "Suppose each directed compatibility edge exists with probability p = 0.2. When the pool grows from 26 pairs to 101, roughly how does the expected number of 3-cycles through a given pair change?",
      options: [
        "From about 4.8 to about 79",
        "From about 1 to about 4",
        "From about 25 to about 100",
        "It does not change, because p is unchanged",
      ],
      answer: 0,
      explain: "A 3-cycle needs three links that close, probability p³ = 0.008; the expected number of 3-cycles containing a given pair is about (n − 1)(n − 2)·p³: at n = 26 that is 25 × 24 × 0.008 ≈ 4.8, at n = 101 it is 100 × 99 × 0.008 ≈ 79. Quadruple the pairs and cycles rise about sixteenfold — the arithmetic of market thickness (Stage 7.4). “About 1 to about 4” is the change in 2-cycle partners.",
    },
    {
      q: "Which statement is this lesson's most honest assessment of kidney exchange?",
      options: [
        "It has essentially eliminated the U.S. kidney shortage",
        "It proves that banning organ sales was the right decision",
        "Inside the ban on payment, it rescues patients who have a living donor but no match; the scale is real but a small fraction of all transplants, and both the O-patient disadvantage and the compensation debate remain unresolved",
        "It proves that organ sales should be legalized immediately",
      ],
      answer: 2,
      explain: "Exchange helps only those with a living donor, delivers roughly a thousand transplants a year in the U.S. (approximate), and cannot close a 90,000-person gap; O patients remain structurally disadvantaged; both sides of the compensation debate have strong arguments and this course does not adjudicate. Market design's contribution was to turn “ban versus legalize” into the testable engineering question “how many can we save inside the ban?”",
    },
  ],

  further: [
    { label: "Roth, Sönmez & Ünver (2004), “Kidney Exchange,” Quarterly Journal of Economics — the original paper applying top trading cycles to kidneys", url: "https://doi.org/10.1162/0033553041382157" },
    { label: "Roth, Sönmez & Ünver (2007), “Efficient Kidney Exchange: Coincidence of Wants in Markets with Compatibility-Based Preferences,” AER — why 3-cycles are enough", url: "https://www.aeaweb.org/articles?id=10.1257/aer.97.3.828" },
    { label: "Alvin Roth (2007), “Repugnance as a Constraint on Markets,” Journal of Economic Perspectives — repugnance as a design constraint", url: "https://www.aeaweb.org/articles?id=10.1257/jep.21.3.37" },
    { label: "Becker & Elias (2007), “Introducing Incentives in the Market for Live and Cadaveric Organ Donations,” JEP — the strongest case for compensation", url: "https://www.aeaweb.org/articles?id=10.1257/jep.21.3.3" },
    { label: "Rees et al. (2009), “A Nonsimultaneous, Extended, Altruistic-Donor Chain,” New England Journal of Medicine — the clinical report of the first non-simultaneous chain", url: "https://www.nejm.org/doi/full/10.1056/NEJMoa0803645" },
  ],
};
