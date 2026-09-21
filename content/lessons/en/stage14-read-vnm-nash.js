export default {
  id: "read-vnm-nash",
  stage: 14,
  order: 1,
  title: "From Theory of Games and Economic Behavior to Nash's Two Pages",
  difficulty: "mastery",
  prereqs: ["lineage-1944-2020", "mixed-strategies", "bargaining"],

  oneLiner:
    "The whole discipline rests on three texts: von Neumann's 1928 minimax theorem, the 600-plus pages of von Neumann and Morgenstern's Theory of Games and Economic Behavior (1944), and four papers by John Nash from 1950–1953 that together run to fewer than 40 pages. They are easy to find. The hard part is **how to read them**: which 100 of the 600 pages deserve a line-by-line reading and which 300 you can skip on a first pass; what each sentence of a one-page proof is carrying; what the founders assumed and what later work relaxed. This lesson gives you a map, a method and one principle — **read the theorems by computing them**: change a payoff and watch the value of the game move; count the crossings of two best-response curves, and you have read Nash's entire 1950 paper.",

  intuition: `
Textbooks polish theorems until they gleam, and in doing so hide **what problem the inventor was actually fighting**. You know the minimax theorem is true, but not why von Neumann had to invent mixed strategies to make it true. You can recite the definition of Nash equilibrium, but not why Nash needed a fixed-point theorem to show one always exists — or that half of the great 1944 book is devoted to a theory that **later lost**. Going back to the originals means visiting those fights. Three texts.

**The first, 1928.** A 24-year-old John von Neumann publishes “Zur Theorie der Gesellschaftsspiele” in Mathematische Annalen and proves that every two-person zero-sum game — my gain is exactly your loss — has a “value”: the most the row player can guarantee equals the most the column player can hold her to. **The two sides' worst-case plans coincide** — but only if players may roll dice (mixed strategies, Stage 1.4).

**The second, 1944.** Von Neumann and the economist Oskar Morgenstern publish Theory of Games and Economic Behavior (Princeton University Press, 600-plus pages). It does three things: it axiomatizes **expected utility** — where the “payoff” number of Stage 1.1 comes from is in chapter 1 and a 1947 appendix; it rewrites the 1928 zero-sum theory as a textbook system; and it spends more than half its length on n-person **cooperative** games — coalitions and how they divide the spoils. That half has all but vanished from today's textbooks; this lesson makes its case before explaining how it lost.

**The third, 1950–1953.** Four papers by a Princeton graduate student, John Nash. The one in PNAS (1950) is **a single page**: it defines equilibrium points and proves, via Kakutani's fixed-point theorem, that every finite game has one. The Annals of Mathematics version (1951) uses Brouwer and runs to ten pages. The other two are “The Bargaining Problem” (1950) and “Two-Person Cooperative Games” (1953). Together they switch game theory from the “zero-sum plus cooperative” track to the “non-cooperative” one, and for seventy years — Harsanyi to Milgrom (Stage 0.3) — everyone runs on it.

**Why should a founder read any of this?** The originals give you three things a textbook cannot. **You see the assumptions**: you watch the authors write “we assume every player knows all the rules and payoffs,” and from then on you know which brick later work — Harsanyi in Stage 4.1, behavioral game theory in Stage 9.3 — was pulling out. **You see the method**: “existence” is a fact one picture can establish. **You see taste**: why Nash chose that definition, why the axioms number exactly four — the scarcest input when you build your own models in Stage 16.1.

The method is one rule: **read by computing.** Read the definition three times, then open the demo and compute the theorem — you understand minimax the moment you change one payoff and watch the value move.

**In this lesson we break it into six pieces:**

- **① 1928: one theorem turns “the worst case” into a number**
- **② 1944: a map of 600 pages — which 100 to read, which 300 to skip**
- **③ Why the cooperative program lost to Nash — after making its best case**
- **④ Nash's two pages: reading a one-page proof sentence by sentence**
- **⑤ The founding texts as a first-principles exercise: what they assumed, who relaxed what**
- **⑥ The founder's takeaways, a reading plan, and a few honest footnotes**
`,

  mechanics: `
### ① 1928: one theorem turns “the worst case” into a number

A two-person zero-sum game is a matrix whose entries are what the row player wins (and the column player loses). The row player's **security strategy**: find the worst entry in each row, pick the row whose worst is largest. That number is the **maximin** — “however clever my opponent, I get at least this.” The column player mirrors it: find the largest entry in each column (the most he might pay), pick the column whose largest is smallest — the **minimax**, “I pay at most this.”

A 2×2 table:

<table class="pm"><tr><th></th><th>Column: Left</th><th>Column: Right</th></tr><tr><th>Row: Up</th><td>3</td><td>0</td></tr><tr><th>Row: Down</th><td>1</td><td>2</td></tr></table>

Row: Up's worst is 0, Down's worst is 1 → play Down, floor of **1**. Column: Left's worst is paying 3, Right's is paying 2 → play Right, ceiling of **2**. The row player can only guarantee 1, yet the column player must brace for 2 — a gap of 1; in pure strategies the game has no “value.”

Von Neumann's move: **let them roll dice.** If the row player plays Up with probability p, she expects 3p + 1·(1 − p) = 1 + 2p against Left and 0·p + 2(1 − p) = 2 − 2p against Right. The lines cross at p = 1/4, where she collects **1.5** whatever the column does. Playing Left with q = 1/2, the column player pays 1.5 whatever the row does. **The gap closes**: 1 < 1.5 < 2. This is the indifference condition of Stage 1.4.

$$ Minimax theorem (von Neumann 1928): for any m×n matrix A,
$$ max over x  min over y  xᵀAy  =  min over y  max over x  xᵀAy
$$ with x, y ranging over mixed strategies. The common number is the value v of the game.

Why are mixed strategies indispensable? Because in pure strategies the two worst cases generally disagree (the 1 and the 2). Mixing turns the choice set from isolated points into a **convex set** — a solid block with no holes or spikes — on which two players each guarding their worst case meet at a single point. The 1928 proof was topological; von Neumann's 1937 fixed-point version inspired Kakutani's 1941 theorem, which Nash would use. The 1944 book switches to a more elementary route — a **separating hyperplane** (two disjoint convex sets can always be split by a straight line) plus a theorem of the alternative — which Dantzig realized in 1947 is linear-programming duality.

**How to read it today.** Not from the 1928 German. Read the modern statement in Osborne and Rubinstein's A Course in Game Theory (1994) or chapter 3 of Myerson's Game Theory: Analysis of Conflict (1991), then go to section 17 of the 1944 book and watch von Neumann argue *why* this is a reasonable solution concept: not “this is an equilibrium” but “a rational player facing a rational opponent can guarantee **this much and no more**.” That is **security** thinking, not **expectations** thinking — the difference is the heart of part ④.

A founder's version. Your product enters a market with an incumbent. You have three plays (low price, premium, niche); the incumbent has three responses (match, ignore, bundle). Write the share points you capture under each combination into a 3×3 matrix — share is your gain and their loss, so it is roughly zero-sum. Minimax says: **compute your floor first.** If the “niche” row's worst is +1 while “low price” bottoms out at −2, niche is the safe opening when you cannot read the incumbent. Then the mixed value: in the demo's default matrix v = 1.4 — even if the incumbent reads you perfectly, you average 1.4 points. **Change one number and watch v move continuously.**

### ② 1944: a map of 600 pages — which 100 to read, which 300 to skip

Editions: 1944, 1947 (adding the appendix that proves the utility theorem), 1953. Twelve chapters:

- **Chapter 1, Formulation of the Economic Problem** (roughly 45 pages). Why the mathematics of physics is not enough: **each person's best choice depends on everyone else's** — an object physics never had to model. Section 3 asks whether utility can be measured; the expected-utility axioms live here.
- **Chapter 2, General Formal Description of Games of Strategy** (roughly 40 pages). Players, moves, information, payoffs; the **extensive form** (the tree) and **normal form** (the tree compressed into a matrix) rigorously defined for the first time — the vocabulary of Stage 1.1 and Stage 1.5.
- **Chapters 3–4, Zero-Sum Two-Person Games** (roughly 100 pages). The textbook version of the 1928 theorem, with poker worked out. Section 17 is the jewel.
- **Chapters 5–12, n-Person Games** (roughly 400 pages). Zero-sum three-, four- and n-person games, then (chapter 11) a “fictitious player” that turns any non-zero-sum game into a zero-sum one. Central objects: the **characteristic function** (what each coalition can secure), **imputations** (proposed divisions) and the **stable set**, which the authors call “the solution.”

**Read first**: chapters 1–4 plus the appendix, about 200 pages, perhaps 100 of them sentence by sentence. **Skip on a first pass**: chapters 5–12 — not because they do not matter (see part ③) but because their central concept, the stable set, turned out to be neither always existent nor unique, and today's cooperative theory runs on other tools.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Nash 1950: equilibrium = where two best-response curves cross (stag hunt; p, q = each player's probability of “Stag”)</text><rect x="170" y="40" width="260" height="230" fill="var(--surface-2)" stroke="var(--line)"/><line x1="170" y1="270" x2="430" y2="270" stroke="var(--ink)" stroke-width="1.2"/><line x1="170" y1="270" x2="170" y2="40" stroke="var(--ink)" stroke-width="1.2"/><text x="300" y="292" text-anchor="middle" font-size="11" fill="var(--muted)">p: row player's probability of Stag →</text><text x="150" y="155" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 150 155)">q: column player's probability of Stag →</text><text x="170" y="284" text-anchor="middle" font-size="10" fill="var(--muted)">0</text><text x="430" y="284" text-anchor="middle" font-size="10" fill="var(--muted)">1</text><text x="365" y="284" text-anchor="middle" font-size="10" fill="var(--orange-ink)">3/4</text><text x="160" y="43" text-anchor="end" font-size="10" fill="var(--muted)">1</text><text x="160" y="101" text-anchor="end" font-size="10" fill="var(--blue)">3/4</text><polyline points="170,270 170,97 430,97 430,40" fill="none" stroke="var(--orange)" stroke-width="3"/><polyline points="170,270 365,270 365,40 430,40" fill="none" stroke="var(--blue)" stroke-width="3" stroke-dasharray="7 4"/><circle cx="170" cy="270" r="7" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><circle cx="365" cy="97" r="7" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><circle cx="430" cy="40" r="7" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="186" y="262" text-anchor="start" font-size="10.5" fill="var(--red)">(0, 0) both Hare</text><text x="380" y="118" text-anchor="start" font-size="10.5" fill="var(--red)">(3/4, 3/4) mixed</text><text x="424" y="62" text-anchor="end" font-size="10.5" fill="var(--red)">(1, 1) both Stag</text><line x1="455" y1="140" x2="480" y2="140" stroke="var(--orange)" stroke-width="3"/><text x="486" y="144" text-anchor="start" font-size="10.5" fill="var(--ink)">Row's best response p*(q)</text><line x1="455" y1="162" x2="480" y2="162" stroke="var(--blue)" stroke-width="3" stroke-dasharray="7 4"/><text x="486" y="166" text-anchor="start" font-size="10.5" fill="var(--ink)">Column's best response q*(p)</text><circle cx="467" cy="184" r="5" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="486" y="188" text-anchor="start" font-size="10.5" fill="var(--ink)">Crossings = Nash equilibria (3)</text><text x="455" y="215" text-anchor="start" font-size="10" fill="var(--muted)">q &lt; 3/4: row plays Hare (p = 0)</text><text x="455" y="229" text-anchor="start" font-size="10" fill="var(--muted)">q = 3/4: indifferent (whole line)</text><text x="455" y="243" text-anchor="start" font-size="10" fill="var(--muted)">q &gt; 3/4: Stag (p = 1)</text></svg><figcaption>The stag hunt (both Stag 4, 4; both Hare 3, 3; Stag against Hare gives the Stag hunter 0 and the Hare hunter 3). Each best-response “curve” is a staircase: hug one edge, jump across the square at the indifference point, hug the other edge. Nash's 1950 page says only that in a finite game two such staircases must cross.</figcaption></figure>

**The expected-utility axioms (chapter 1, section 3, plus the appendix).** This is where the payoff number of Stage 1.1 comes from. The question: **when can preferences over uncertain prospects be represented by “score each outcome, then average”?** Four axioms.

- **Completeness**: for any two lotteries you prefer A, prefer B, or are indifferent — never “I can't say.”
- **Transitivity**: A over B and B over C implies A over C.
- **Continuity**: if A ≻ B ≻ C, some probability α makes “A with probability α, else C” exactly as good as B. No absolute cliffs (“no risk of death, however small, is acceptable”).
- **Independence**: if you prefer A to B, then after mixing each with the same third lottery C in the same proportion you still prefer “A mixed with C.” **A common component must not change the ranking.**

The theorem: satisfy the four axioms and there exists a u such that your ranking of lotteries is exactly the ranking of expected u — unique up to a positive scale and a shift. That is why utility is **cardinal**: differences are meaningful, the zero point is not.

A financing decision. You hold a certain acquisition offer of $30M, or you can keep building: a 40% chance of selling for $100M in two years, 60% of ending at $5M. By expected value, 0.4 × 100 + 0.6 × 5 = $43M > $30M — decline. Expected-utility theory says: first write down your u. If u(x) = √x with x in millions: √30 ≈ 5.48 versus 0.4 × 10 + 0.6 × 2.24 ≈ 5.34. **Take the offer.** Same numbers, opposite conclusion, and the whole reversal comes from the concavity of u — your attitude to risk. The discipline is not “don't gamble” but **“write down u first, then keep every decision consistent with it.”** Independence says: if you chose the acquisition, adding a common risk to both paths — a 50% chance the market crashes and both go to zero — must not flip your ranking. The demo's second tab tests that by hand, and shows how it breaks under the Allais paradox (Stage 8.2).

### ③ Why the cooperative program lost to Nash — after making its best case

From chapter 5 the question changes: not “what does each player choose” but “**which coalitions form, how much can each secure, and which divisions are stable?**” The tool is the characteristic function v(S): the most a group S can guarantee by acting together. Three co-founders, any two of whom control the board and capture the full 100 while anyone alone gets 0: v(pair) = 100, v(single) = 0, v(all) = 100.

Their solution concept is the **stable set**: divisions that are (i) internally stable — none “dominates” another in the set (no coalition both prefers the second and can enforce it) — and (ii) externally stable — every division outside is dominated by one inside. For the three-person majority game one stable set is {(50, 50, 0), (50, 0, 50), (0, 50, 50)}: “any two split evenly and freeze out the third” — real boardroom politics.

**What it gets right.** The cooperative problem is real: splitting equity, control of a merged company, dividing supply-chain profit, OPEC's quotas (Stage 3.4). In all of these players **can** sign binding agreements; a theory that pretends otherwise fits the foot to the shoe. And cooperative theory did not die — it changed tools: the **core** (Gillies 1953: divisions no coalition can improve upon), the **Shapley value** (Shapley 1953: pay each player their average marginal contribution — the spine of the “value net” analysis of Stage 11.5 and the origin of the SHAP values that explain machine-learning models), and the very notion of “stability” in the matching theory of Stage 7.1, a special case of the core. Cooperative theory says **structure determines bargaining power**: if any two of three co-founders control the company, the stable equity split is not one-third each. Non-cooperative theory needs a lot of machinery to say that.

**Why it lost.** Stable sets **do not always exist**: Lucas (1968) built a ten-person game with none — a concept with no solution for some games cannot be the general starting point. They are often **too many**: infinitely many, with no way to say which arises. And, most fundamentally, the stable set **has no process** — how coalitions form and what enforces their promises is packed into the assumption “binding agreements are possible.” Nash's 1951 paper names this in its opening paragraph: cooperative theory treats agreements as exogenous; non-cooperative theory demands that **all cooperation be explained by each player's voluntary choices**. When economics turned in the 1970s to information, contracts and incentives (Stage 4.5, Stage 10.1, Stage 10.3), it needed exactly the ability to model how an agreement gets enforced. The non-cooperative framework can hold that; the stable set cannot. Schelling (Stage 14.2) then made non-cooperative thinking legible to social scientists.

### ④ Nash's two pages: reading a one-page proof sentence by sentence

**January 1950, PNAS 36, pp. 48–49, “Equilibrium Points in n-Person Games.”** Less than a page; four paragraphs, each carrying weight.

- **Paragraph one defines the object.** n players, each with a finite set of pure strategies; a mixed strategy is a probability distribution over them; a profile is an n-tuple; each payoff is linear in the player's own mixed strategy. The weight: **a game becomes a point in the space of n-tuples**, a product of finitely many simplices — compact and convex.
- **Paragraph two defines the equilibrium point.** An n-tuple in which each player's strategy maximizes her payoff **holding the others fixed**. The weight: “holding the others fixed” — a different mindset from minimax, not “what is the worst my opponent can do to me” but “**given what I expect of the others, do I have any reason to change?**” In zero-sum games the two coincide (Stage 1.3); outside zero-sum, only Nash's definition makes sense.
- **Paragraph three proves existence.** Send each n-tuple to the set of profiles in which everyone best-responds to the others. That set is non-empty (a continuous function on a compact set attains its maximum), convex (a mixture of two best responses is a best response, because payoffs are linear in one's own strategy) and upper-hemicontinuous in the n-tuple. **Kakutani's 1941 theorem**: such a correspondence from a compact convex set to itself has a fixed point — and a fixed point is an equilibrium, since “lying in your own best-response set” is the definition.
- **Paragraph four is one remark.** In a two-person zero-sum game, equilibrium points are exactly the minimax solutions. Von Neumann 1928 has become a corollary.

In the figure above, the best-response “curves” are staircases; at the indifference point the whole segment is a best response — that is what “convex-valued” looks like. The fixed-point theorem says: **two such staircases in a square must cross.** The stag hunt crosses three times; matching pennies once, dead centre; the prisoner's dilemma once, in a corner.

**September 1951, Annals of Mathematics 54, pp. 286–295, “Non-Cooperative Games.”** The journal version of the dissertation (May 1950, about 27 pages). It adds three things. First, **a proof via Brouwer rather than Kakutani**: a continuous map T sends each profile s to s', where each pure strategy's new probability is (old probability + the gain from switching to it, negatives counted as zero) divided by a normalizing constant. Fixed points of T are exactly equilibria: at an equilibrium no pure strategy gains, so T(s) = s, and a little algebra gives the converse. The proof is **directly programmable** — the rest point of a learning dynamic that shifts probability toward whatever pays more. Second, every symmetric game has a symmetric equilibrium. Third — cut from the journal, surviving only in the thesis — the **“mass-action” interpretation**: players need not compute fixed points; think of each “player” as a population whose members are randomly matched and adjust from experience, and an equilibrium is a stationary distribution of pure strategies. That deleted passage seeds evolutionary game theory (Stage 3.5) and today's question in multi-agent reinforcement learning: do AI agents converge to Nash? (Stage 19.1).

**April 1950, Econometrica 18, “The Bargaining Problem.”** Axioms first, as mechanism design would later do: state **axioms** (Pareto efficiency, symmetry, invariance to rescaling utility, independence of irrelevant alternatives), then prove exactly one solution satisfies them — the division maximizing the product of the two players' gains over their disagreement payoffs (Stage 2.5). Pie 100, A's disagreement payoff 20, B's 0: maximize (x − 20)(100 − x), so A gets 60 and B 40.

**January 1953, Econometrica 21, “Two-Person Cooperative Games.”** Its proposal later acquired a name, the **Nash program**: a cooperative solution should be **derivable** as the equilibrium of an explicitly specified non-cooperative game — say a demand game in which both players state what they want, get it if compatible, and fall back to their threat points otherwise. Cooperation is not assumed; it is **implemented**. Rubinstein's 1982 alternating-offers model is the program's most elegant instance: as δ → 1, the unique subgame-perfect equilibrium converges to the Nash bargaining solution (Binmore, Rubinstein and Wolinsky 1986).

**How to read a one-page proof.** First pass, only the definitions: “what space does this object live in?” Second pass, the theorem: “is it stronger or weaker than I assumed?” (what do “finite” and “mixed” each carry?). Third pass, the proof: of every sentence, “which premise did this step use?” Convexity used linearity; non-emptiness used compactness; upper hemicontinuity used continuity. Remove any premise and the theorem may collapse — exactly what part ⑤ exploits.

### ⑤ The founding texts as a first-principles exercise: what they assumed, who relaxed what

The originals put their assumptions **in plain sight**. A comparison table:

- **Complete information**: every player knows all rules and payoffs — chapter 2 of 1944 says so. Harsanyi (1967–68) relaxed it to “each knows her own type and the distribution of others' types” (Stage 4.1), at the price of multiplying players by types.
- **Common knowledge**: I know; I know that you know; you know that I know… Implicit in 1944, formalized by Lewis (1969) and Aumann (1976); Stage 13.1 asks how far it survives the lab.
- **Cardinal, expected utility**: payoffs are numbers you can average. Prospect theory (Kahneman and Tversky 1979, Stage 8.2) showed people violate independence systematically; the quantal-response equilibrium of Stage 9.3 replaces “best response” with “probably best response.”
- **Unlimited computation**: the existence proof is non-constructive — an equilibrium exists, but how to find it? Daskalakis, Goldberg and Papadimitriou (2006) showed computing one is PPAD-complete even for two-player general-sum games; zero-sum games, by contrast, yield to linear programming. A deep computational gap between 1928 and 1950.
- **Static, one-shot, no contracts**: Selten's subgame perfection and trembling hand (1965/1975, Stage 1.5) handle time; repeated games (Stage 3.1) the long run; Nash himself made contracting part of the game in 1953.

**The mathematics** is three items: **convexity** (convex sets, separating hyperplanes); **fixed-point theorems** (Brouwer for functions, Kakutani for correspondences); **linear inequalities and duality**. Gentle entries: chapter 2 of Boyd and Vandenberghe's Convex Optimization (2004, open access); Border's Fixed Point Theorems (1985); any linear-programming text's duality chapter. You do **not** need measure theory or differential topology — nor did Nash.

**Read a definition three times.** Take “equilibrium point.” First reading — “each player is optimal given the others” — you assume it means “everyone is doing well.” Second reading, you notice “**given the others**”: a self-fulfilling expectation — everyone's prediction of everyone else is correct, and given it nobody wants to move. Nothing about whether the outcome is good; the prisoner's dilemma (Stage 2.1) is the proof. Third reading, you notice it says nothing about **how** players get there — and out pour the questions of selection, learning and focal points (Stage 2.2) that fill a dozen later stages. **A definition that yields three layers is a good definition.** “User,” “retention,” “moat” in your business model deserve the same three readings.

### ⑥ The founder's takeaways, a reading plan, and a few honest footnotes

**Stance one: expected utility is a discipline of consistency.** Not “be rational,” but “write down u, and don't give two answers to two equivalent framings.” If you gamble when the pitch says “40% chance of success” and sell when it says “60% chance of failure,” that is not risk attitude but a framing effect (Stage 8.3). The behavioral cracks (Stage 8.2) are not a reason to discard the theory; they are a reason to install a checker: **rephrase the question and ask yourself again.**

**Stance two: minimax is the first step in adversarial situations.** In genuinely zero-sum settings — a share war, litigation, a poaching raid on your team — compute each option's **worst case** first, secure the floor, then reach for the ceiling. The floor belongs to minimax, the ceiling to information and commitment. The security arguments behind blockchain consensus (Stage 18.1) are pure minimax: assume the smartest, most hostile adversary and require the mechanism to stand anyway.

**Stance three: Nash is the first step in non-zero-sum situations** — which is most of business. The question is then not “what is the worst they can do” but “**which outcome is self-enforcing**” — given everyone's expectations of everyone else, nobody wants to deviate. Nash's picture gives a procedure: draw their best response, draw yours, find the crossings. More than one crossing means the selection problem of Stage 2.2, not a computation problem.

**The lesson: cooperation must be implemented.** The Nash program says it most clearly: if you want a cooperative outcome, design a non-cooperative process whose equilibrium produces it. Contracts, vesting (Stage 10.5), deposits, credible commitments (Stage 2.3), platform escrow — all engineering versions of the program. Whenever someone proposes “we all just agree to…,” ask **at which step this is self-enforcing.** If none, it is a stable set — pretty, with no process.

**A reading plan.** Nash's four papers: two evenings. First, the 1950 PNAS page and the first five pages of the 1951 paper (the definition and both proofs), with the demo's third tab open. Second, “The Bargaining Problem” and the introduction of the 1953 paper, with the fourth. Von Neumann and Morgenstern's first four chapters plus the appendix: two weeks, fifteen pages a day, with Osborne's An Introduction to Game Theory (2004) or Tadelis's Game Theory: An Introduction (2013) open beside you; after each section, find the modern statement and compare — **where is their wording more careful, where merely verbose?** For the life, Nasar's A Beautiful Mind (1998; a biographer's account, not a primary source) and Nash's 1994 Nobel autobiography and lecture.

**Honest footnotes.** First, priority: mixed strategies come from short notes by Émile Borel (1921–1927), who conjectured the theorem might fail in general; Zermelo (1913) proved the determinacy of chess-like games; Kuhn (1953) gave the extensive form its modern shape. Von Neumann's 1928 contribution is the **proof**, not the idea. Second, the limits are sharp: no information economics (no market for lemons, Stage 4.2), no mechanism design (no incentive compatibility), no behavioral science (independence simply assumed). Read them for foundations, not blueprints. Third, where next: Stage 14.2 reads Schelling, who translated non-cooperative games into social science; Stage 14.3 reads Myerson, whose 1991 book folds Harsanyi, Selten and mechanism design into one system; Stage 16.2 is the workbook where the three stances become skills in your fingers.
`,

  demo: "canon-reader-vnm",

  analogy: `
Think of the three texts as three old maps of the same city.

**The 1928 map** is a military terrain map. It marks one thing: whichever direction the enemy comes from, which hill costs least to hold. No shops, no residents — contour lines and a single number, your floor. Drawn on the assumption that the other side is as hostile as possible, it is superbly reliable against a real enemy and useless with neighbours — you would not consult it to share a parking lot with the restaurant next door.

**The 1944 map** is a master plan as thick as a phone book. Its first four chapters are the streets, house numbers and units of measurement — **the utility axioms are the scale bar**; without them you cannot even say “this road is longer.” Its last eight chapters are a complete theory of how residents form neighbourhoods and divide the public budget: detailed, elegant, right about some blocks. But its central concept, the stable set, proved undrawable for some cities and drawable in infinitely many ways for others. So today's readers keep the scale bar and the streets and leave the neighbourhood theory to historians — though the problem never went away; it changed drawing tools.

**Nash's 1950–1953 maps** are hand-drawn sketches, a page or two each. The first draws a single intersection: two roads — two best-response staircases — must cross, and the crossing is where nobody wants to leave. It changes the question from “what is the worst anyone can do to me” to “where will people stop moving.” The second and third divide a plot of land between two people. The fourth says: if you want residents to cooperate, do not write a plan that requires it; **draw a road along which they choose to walk together.**

Reading the originals means laying the three maps on top of one another: hold the floor, measure the structure, find the intersection where people stop on their own.
`,

  misconceptions: [
    "**“The minimax theorem and Nash equilibrium are the same idea; Nash just generalized it.”** — They reason in opposite directions. Minimax asks “what is the worst my opponent can do,” a security logic; Nash equilibrium asks “given the others' strategies, do I want to change,” an expectations logic. They coincide in two-person zero-sum games and diverge elsewhere: outside zero-sum, minimax strategies are generally not equilibria (in the prisoner's dilemma both players' minimax strategies happen to be Defect, which is right by accident; in chicken both minimax strategies are Swerve, yet “both swerve” is not an equilibrium — each then wants to go straight). The last sentence of Nash's 1950 page is precisely the remark that zero-sum is a special case of his theorem.",
    "**“Theory of Games and Economic Behavior is the book about Nash equilibrium.”** — Nash equilibrium is not in it; the book predates Nash's paper by six years. It contains the minimax solution of two-person zero-sum games and the stable-set theory of n-person cooperative games. The non-cooperative, non-zero-sum equilibrium concept was Nash's addition, and the textbook picture in which “game theory means finding the Nash equilibrium” only formed after 1950.",
    "**“Cooperative game theory was proven wrong, so it can be skipped.”** — What ran into trouble was one solution concept, the stable set (Lucas's 1968 game with no solution; non-uniqueness). Cooperative theory changed tools and thrived: the core, the Shapley value and stable matching (Stage 7.1) are its descendants, and the Shapley value became the SHAP method in machine learning. “Skip chapters 5–12 on a first pass” is advice about reading order, not a verdict on value.",
    "**“Nash proved equilibria exist, which tells us how to find them.”** — The 1950 proof is non-constructive: the fixed-point theorem guarantees a crossing without producing an algorithm. The 1951 Brouwer version gives a map you can iterate, but iteration is not guaranteed to converge. Computing a Nash equilibrium of a general two-player game is PPAD-complete (Daskalakis, Goldberg and Papadimitriou 2006); only zero-sum games are efficiently solvable, by linear programming. “Exists” and “computable” are two different theorems.",
    "**“The expected-utility axioms are a normative demand that people be more rational.”** — The von Neumann–Morgenstern theorem is a representation theorem: if preferences satisfy the four axioms, then there exists a utility function under which they equal expected-utility rankings. It does not say people must satisfy the axioms, nor that they should be risk-neutral — a concave u is perfectly legitimate. Allais (1953) and Kahneman and Tversky (1979) showed that real people systematically violate independence (Stage 8.2); that is a critique of the theory's **descriptive** reach, not a refutation of the theorem.",
  ],

  quiz: [
    {
      q: "In the two-person zero-sum game with row-player payoffs [[3, 0], [1, 2]], what are the pure-strategy maximin (row) and minimax (column)? What is the value of the game in mixed strategies?",
      options: [
        "1 and 2; value 1.5",
        "0 and 3; value 1.5",
        "1 and 2; value 2",
        "2 and 1; value 1.5",
      ],
      answer: 0,
      explain: "Row: Up's worst is 0, Down's worst is 1, so **maximin = 1**. Column: Left's largest is 3, Right's largest is 2, so **minimax = 2**. The gap of 1 means there is no value in pure strategies. Row plays Up with p = 1/4: against Left she gets 1 + 2p = 1.5, against Right 2 − 2p = 1.5 — indifferent; Column plays Left with q = 1/2 by the same logic. **Value = 1.5**, strictly between 1 and 2 — the minimax theorem in miniature.",
    },
    {
      q: "In Nash's 1950 PNAS existence proof, the step “the best-response set is convex” relies on which premise?",
      options: [
        "The number of players is finite",
        "Each player's set of pure strategies is finite",
        "Payoffs are linear in a player's own mixed strategy (expected utility)",
        "The players' payoffs sum to zero",
      ],
      answer: 2,
      explain: "Any mixture of two best responses is again a best response because a player's payoff is **linear** in her own mixed strategy: if two strategies both attain the maximum expected payoff, so does any weighted average of them. Finiteness delivers compactness and non-emptiness (a continuous function on a compact set attains its maximum). Zero-sum is not needed at all — the point of Nash's theorem is that it holds for non-zero-sum games.",
    },
    {
      q: "The von Neumann–Morgenstern “stable set” all but disappeared from later textbooks. What is the most fundamental reason?",
      options: [
        "It applies only to two-player games",
        "Lucas (1968) showed some games have no stable set and many have infinitely many; and it says nothing about how coalitions form or how agreements are enforced",
        "It contradicts the expected-utility axioms",
        "It was shown to be exactly equivalent to Nash equilibrium and therefore redundant",
      ],
      answer: 1,
      explain: "The stable set faced three problems: it **does not always exist** (Lucas's ten-person counterexample of 1968), it is often **not unique** (infinitely many stable sets), and it **has no process** — coalition formation and enforcement are exogenous assumptions. When economics turned to information and contracts and needed to model how agreements are enforced, the non-cooperative framework could hold that and the stable set could not. It is not restricted to two players and does not contradict the utility axioms.",
    },
    {
      q: "You face two options: A = a certain $30M; B = 40% chance of $100M and 60% chance of $5M. If your utility function is u(x) = √x (x in millions), what does expected-utility theory recommend, and why?",
      options: [
        "B, because its expected value of $43M exceeds $30M",
        "A, because √30 ≈ 5.48 > 0.4 × 10 + 0.6 × 2.24 ≈ 5.34",
        "Indifference, because the two expected utilities are equal",
        "No recommendation — expected-utility theory applies only to zero-sum games",
      ],
      answer: 1,
      explain: "Expected utility compares the **expectation of u**, not the expectation of money. u(A) = √30 ≈ 5.48; u(B) = 0.4 × √100 + 0.6 × √5 = 4 + 1.34 ≈ 5.34. A wins narrowly. The concave u encodes risk aversion and overrides B's higher expected value. Expected-utility theory has nothing to do with zero-sum games; it is about consistent individual choice under uncertainty.",
    },
    {
      q: "What is the central claim of the Nash program (1953), and which startup practice is its engineering counterpart?",
      options: [
        "Cooperative solutions should be derivable as equilibria of an explicitly specified non-cooperative game; equity vesting makes “both founders work full-out” self-enforcing",
        "Every game should be converted to zero-sum form and solved by minimax; price by worst case",
        "Players should be free to sign any binding agreement; sign a gentlemen's agreement",
        "Equilibria should be selected by social norms; build company culture",
      ],
      answer: 0,
      explain: "The Nash program: **cooperation is not assumed; it is implemented through non-cooperative moves.** Contracts, deposits, credible commitments and vesting schedules are its engineering versions — each makes “cooperate” the best response given what the others do. A gentlemen's agreement is the counterexample: no step of it is self-enforcing. Rubinstein's 1982 alternating-offers game converging to the Nash bargaining solution is the program's most elegant theoretical instance.",
    },
  ],

  further: [
    { label: "Nash (1950), “Equilibrium Points in n-Person Games”, PNAS 36: 48–49 — the one page itself", url: "https://www.pnas.org/doi/10.1073/pnas.36.1.48" },
    { label: "Nash (1951), “Non-Cooperative Games”, Annals of Mathematics 54: 286–295 — the Brouwer proof and the non-cooperative manifesto", url: "https://www.jstor.org/stable/1969529" },
    { label: "Nash (1950), “The Bargaining Problem”, Econometrica 18: 155–162 — the axiomatic bargaining solution", url: "https://www.jstor.org/stable/1907266" },
    { label: "von Neumann & Morgenstern, Theory of Games and Economic Behavior — Princeton University Press, 60th-anniversary edition", url: "https://press.princeton.edu/books/paperback/9780691130613/theory-of-games-and-economic-behavior" },
    { label: "The 1994 Sveriges Riksbank Prize in Economic Sciences: Nash, Harsanyi, Selten — with Nash's autobiography and lecture", url: "https://www.nobelprize.org/prizes/economic-sciences/1994/summary/" },
  ],
};
