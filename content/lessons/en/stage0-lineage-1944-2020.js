export default {
  id: "lineage-1944-2020",
  stage: 0,
  order: 3,
  title: "From von Neumann to Milgrom: An 80-Year Lineage",
  difficulty: "intro",
  prereqs: ["three-lenses"],

  oneLiner:
    "In 1944 a mathematician and an economist published a 600-page book claiming that economic behavior could be treated with the same mathematics as chess. In 2020 two professors who had designed America's spectrum auctions won the Nobel Prize. The 80 years in between are not a list of names and dates; they are **a chain of ideas, each forced into existence by the problem the previous one left behind**. Nash filled the hole von Neumann left in non-zero-sum games; Harsanyi handled “I don't know who I'm playing against”; Akerlof and Vickrey turned “who knows what” into something you can design around; Kahneman and Thaler put real humans back into the model. This lesson gives you the family tree: **what problem each idea solved, what it actually does, and which stop on this course it maps to** — so that for any strategic problem you meet later, you know which drawer to open.",

  intuition: `
Two scenes.

**Scene one, Princeton, 1944.** John von Neumann (mathematician; later part of the atomic bomb project and a father of the modern computer) and Oskar Morgenstern (economist) publish *Theory of Games and Economic Behavior*. It is thick as a brick. The first hundred pages argue about how to put numbers on preferences; then it proves that every two-person zero-sum game has a definite “value.” Most economists could not follow it, but one reviewer called it possibly the most important social-science work of the century.

**Scene two, Stanford, 2020.** Paul Milgrom and his former adviser Robert Wilson win the Nobel Prize in economics. In 1994, together with Preston McAfee, they had designed the simultaneous multi-round auction the Federal Communications Commission used to sell radio spectrum to phone companies; over the next 25 years spectrum auctions around the world raised roughly a hundred billion dollars or more. On the morning of the announcement Wilson, in his pajamas, crossed the street to knock on Milgrom's door and tell him he had won.

From “a math book almost nobody could read” to “the rules governments use to sell the airwaves” — what happened in between? That is the 80 years this lesson covers.

Why should a founder who prides herself on first-principles thinking read history at all? Not to memorize dates. Because **every idea in this story was built to solve the problem the previous idea left open**. Von Neumann solved zero-sum games, but business is mostly not zero-sum — Nash fixed that. Nash equilibria often come in multiples — Schelling and Selten taught us how to choose. Equilibrium assumes everyone knows everyone's payoffs — Harsanyi showed how to handle “I don't know.” Once one side knows more than the other, markets do strange things — Akerlof, Spence and Stiglitz showed what. Fine, then: **design the rules backwards**, so that telling the truth is everyone's best move — Hurwicz, Vickrey, Myerson. Except that real people are not the rational agent in the model — Simon, Kahneman, Thaler.

Once you see the chain of “problem, answer, new problem,” you own a **map of tools**. A pricing problem? You know to look in the Cournot–Bertrand drawer. A fundraising negotiation? The Nash-bargaining and Akerlof drawer. A platform cold-start? Roth and Tirole. Users who refuse to behave rationally? Kahneman. The twenty stages of this course are essentially this family tree re-sorted into learning order.

One more thing to say up front. This is a history **strung together by Nobel Prizes** — 1994, 1996, 2001, 2002, 2005, 2007, 2012, 2014, 2016, 2017, 2020: eleven prizes for game theory and its relatives. That is convenient, but it is also a bias. The prize goes only to the living (Amos Tversky died in 1996 and could not share Kahneman's 2002 prize), to theorists more than to critics, and to the English-speaking world more than anywhere else. Along the way we will point at the corners of the tree that no medal illuminates.

**In this lesson we break it into six pieces:**

- **① Prehistory and founding (1838–1950): from Cournot's duopoly to the RAND experiment**
- **② The Nash decade and the refinements (1950–1984): equilibrium exists — now what?**
- **③ Information economics (1970–1979): when one side knows more**
- **④ Mechanism design and market design (1960–2020): game theory in reverse**
- **⑤ The behavioral strand (1955–2015): putting real people back, and the replication crisis**
- **⑥ Theory meets the world (1994–2024): spectrum, ads, kidneys, Bitcoin, AI — and where the lineage is heading**
`,

  mechanics: `
### ① Prehistory and founding (1838–1950): from Cournot's duopoly to the RAND experiment

Game theory did not appear out of nowhere in 1944. In **1838** the French mathematician Antoine Augustin Cournot published a book on the theory of wealth containing what we now call the Cournot duopoly: two spring-water producers each choose a quantity, and the price is set by the total. Cournot asked exactly the question Nash would ask 112 years later — **given the other firm's output, what is my best output, and where do the two “bests” lock together?**

Work it through and you see what the idea does. Let demand be P = 100 − Q with zero costs and Q = q₁ + q₂. Firm A's profit is q₁(100 − q₁ − q₂); maximizing over q₁ gives A's **best response** q₁ = (100 − q₂)/2. B is symmetric. The two best-response lines cross at q₁ = q₂ = 33.3: total output 66.7, price 33.3, profit roughly 1,111 each. Compare a merged monopolist: output 50, price 50, profit 2,500 — more than the duopolists' combined 2,222. **Competition shrinks total profit, yet neither firm will cut output alone** — a prisoner's dilemma in embryo. Stage 11.1 puts Cournot, Bertrand and Stackelberg side by side.

In **1913** the German mathematician Ernst Zermelo proved that in a finite two-player game of perfect information like chess, either White can force a win, or Black can, or both can force a draw — and you can find out which by reasoning backwards from the end of the game. That is **backward induction** making its first mathematical appearance (Stage 1.5), even though nobody has ever actually reasoned chess through to the end. In **1921** the French mathematician Émile Borel proposed **mixed strategies** — choosing at random with fixed probabilities — but doubted that a stable solution existed in general.

In **1928** the 24-year-old von Neumann proved what Borel doubted: **every finite two-person zero-sum game has a “value,” and each side has a (possibly mixed) strategy that guarantees it** — the minimax theorem. What it does: it turns “how much can I secure in the worst case?” into a number you can compute. Matching pennies is the simplest case: you and an opponent each show heads or tails; if they match you win 1, otherwise you lose 1. Any pure strategy can be read and exploited; randomizing 50/50 guarantees you an expected 0, and the same for your opponent. That 0 is the value of the game. Stage 1.4 applies the theorem to penalty kicks and poker.

**1944.** *Theory of Games and Economic Behavior* did three things. First, the **expected-utility axioms**: four axioms about preferences, and a proof that anyone satisfying them can be represented as maximizing the expected value of a utility function — which is what makes the numbers in a payoff matrix mean anything, and is the foundation of every game involving risk (it is exactly this set of axioms that Kahneman and Tversky attacked in 1979). Second, a complete treatment of zero-sum games. Third, **cooperative game theory**: n players who can form coalitions, and the question of which coalitions form and how they split the proceeds. But the book left a gaping hole: **what is the solution of a non-zero-sum, n-person game in which players cannot sign binding agreements?** Almost every business situation is of this kind — you and your competitor are not in a zero-sum contest (the market can grow), and you cannot form a coalition by contract (antitrust). Six years later a 21-year-old graduate student filled the hole. Stage 14.1 reads the book and Nash's two pages closely.

**1950, the RAND Corporation.** The Cold War had just begun, and this Air Force-funded think tank treated game theory as a tool of nuclear strategy. In January, Merrill Flood and Melvin Dresher had two colleagues play 100 rounds of a non-zero-sum game — what we now call the prisoner's dilemma. Theory predicted defection every round; in fact the two cooperated in well over half the rounds and complained in their notes that the other was not cooperating enough. Later that year Albert Tucker at Princeton, explaining the experiment to psychologists, invented the story of the two prisoners. **The experiment did two things**: it gave game theory its most famous model (Stage 2.1), and it planted the seed of behavioral game theory in the very year the discipline was born — the fact that real people do not play the equilibrium was visible from day one.

### ② The Nash decade and the refinements (1950–1984): equilibrium exists — now what?

In **1950** John Nash published a one-page note in the *Proceedings of the National Academy of Sciences*, followed in 1951 by the full paper in the *Annals of Mathematics*: **every finite game — any number of players, zero-sum or not — has at least one equilibrium point** (allowing mixed strategies), a profile at which nobody can gain by changing strategy alone. The proof used Kakutani's fixed-point theorem; the idea is that “everyone best-responds to everyone else” is a mapping that must have a fixed point. What it does: it defines a “solution” for **every** game. Von Neumann's reported reaction was a dismissive “that's trivial, you know — just a fixed-point theorem”; he did not see that the concept would become the common language of social science. Stage 1.3 develops it fully.

The same year Nash wrote *The Bargaining Problem*. Rather than model the back-and-forth of haggling, he listed four axioms (Pareto efficiency, symmetry, independence of irrelevant alternatives, invariance to utility scaling) and proved that **the only division satisfying them maximizes the product of the two players' gains over their disagreement payoffs**:

$$ maximize (u_A − d_A)(u_B − d_B)
$$ d = what each gets if talks break down

Compute one: two co-founders split 100 shares, and each gets 0 if they walk away. The Nash solution is 50/50. Now give A an outside offer worth 20: the problem becomes maximize (u_A − 20)(100 − u_A), which gives u_A = 60 and B = 40. **Every extra point of outside option buys you half a point at the table** — the core of Stage 2.5, and a number every founder should carry into a fundraising negotiation.

Nash equilibrium had an awkward property: **there is often more than one**. Much of the next thirty years went into answering “then which?”

- **Schelling, *The Strategy of Conflict* (1960).** Not a mathematician — a Cold War strategist. Two contributions. **Focal points**: among many equilibria, people coordinate on whatever is conspicuous (“meet me in New York tomorrow, no time or place specified” — most people in his survey chose noon at Grand Central). **Commitment**: cutting off your own retreat can make you stronger (throwing the steering wheel out the window in the game of chicken). What it does: it turned game theory from mathematics into social science, and into the language of diplomacy and negotiation. Stages 2.2 and 2.3 use it, as does the Cuban Missile Crisis case in Stage 15.1.
- **Selten (1965, 1975).** He noticed that Nash equilibrium tolerates **empty threats**: an incumbent threatens “enter and I'll start a price war,” but once entry has happened, the price war hurts the incumbent too. Selten's **subgame perfection** demands that the strategy still be optimal at every branch of the game tree, which cuts away every non-credible threat (Stage 1.5). His 1975 **trembling-hand** perfection goes further, keeping only equilibria that survive the possibility that opponents occasionally make mistakes.
- **Harsanyi (1967–68).** Nash equilibrium assumes each player knows everyone's payoffs. Harsanyi asked: what if I don't know whether my opponent is strong or weak? His trick: let “Nature” roll dice first to assign each player a **type**; each player knows his own type and the probabilities. **“I don't know who you are” becomes “I don't know what Nature rolled,”** and games of incomplete information can be solved with complete-information tools. This one move is the foundation of all of information economics and auction theory (Stage 4.1).
- **Aumann (1959–1974).** Repeated games and the folk theorem (with enough patience, cooperation can be an equilibrium — Stage 3.1); and in 1974 **correlated equilibrium**: if there is a public signal — a traffic light — players who follow it can do better than any Nash equilibrium. Two cars at an intersection, each choosing go or yield; the light lets them alternate, and neither wants to disobey it.
- **Kreps–Wilson and Milgrom–Roberts (1982).** The solution to the chain-store paradox. If the entrant believes there is even a small probability — say 5% — that the incumbent is a “crazy” type who fights regardless of cost, the incumbent has an incentive to act crazy in the first few markets. **Reputation** became an asset rational players compute (Stage 3.3).
- **Maynard Smith (1973, 1982) and Axelrod (1984).** The biologist John Maynard Smith found that animals reach equilibrium with no rationality at all — the **evolutionarily stable strategy**. In the hawk–dove game with resource value V = 4 and fighting cost C = 6, the share of hawks in the population settles at V/C = 2/3 (Stage 3.5). The political scientist Robert Axelrod ran two computer tournaments of the repeated prisoner's dilemma; the simplest entry, tit for tat, won both (Stage 3.2).

The Nobel Prizes on this strand: **1994, Nash, Harsanyi and Selten** (44 years after Nash's note); **2005, Aumann and Schelling**. And the strand's weak spot, stated plainly: multiplicity of equilibria was never fully resolved — the refinements multiplied until people began to wonder which refinement was “right” — and the assumption that players can compute an equilibrium at all is put on trial with experimental evidence in Stage 13.1.

### ③ Information economics (1970–1979): when one side knows more

Harsanyi supplied the tool; three papers in the 1970s used it to expose a secret about markets: **whenever one side knows more than the other, the price mechanism misbehaves**.

**Akerlof, *The Market for Lemons* (1970).** Used cars: the seller knows the quality, the buyer does not. Suppose a car is worth somewhere between 0 and 1,000 to its seller, uniformly, and any buyer values the same car at 1.5 times what the seller does (so every trade ought to happen). A buyer offers price p. Only sellers whose cars are worth at most p accept, so the average quality of cars actually sold is p/2, and the buyer's value is 1.5 × p/2 = 0.75p — **less than the p he paid**. He lowers his offer; the cars still on offer get worse; and so on down to zero:

$$ buyer's value = 1.5 × E[quality | quality ≤ p] = 0.75 p < p
$$ every p > 0 loses money → the market vanishes

What it does: it proves that **adverse selection can make a market disappear even when everyone wants to trade**. Three journals rejected the paper; one referee said it was trivial, another that if it were true economics would have to change. Stage 4.2 uses it to explain why insurance, credit and used-car markets look the way they do.

**Spence, *Job Market Signaling* (1973).** If the buyer cannot know, can the seller **prove** it? Education is such a signal. Suppose a degree costs a high-ability worker 20 units of effort and a low-ability worker 60 (it hurts more), and employers pay degree-holders 40 more. High types: 40 > 20, they enroll. Low types: 40 < 60, they don't. **The degree separates the two types even if it adds nothing to productivity.** The key condition is **single crossing**: the signal must be cheaper for the better type. Second half of Stage 4.2.

**Rothschild–Stiglitz (1976)**: turn it around — the uninformed side can **design a menu** that makes the other side reveal itself. An insurer offers “high coverage, high premium” and “low coverage, low premium”; high-risk customers pick the first on their own. That is **screening** (Stage 4.3). **Mirrlees (1971)** had already applied the same logic to optimal income taxation — the government does not know who is able, so it designs a tax schedule for people to self-select into — and computed the first **information rent**: to get the able type to tell the truth, you must leave him something. **Holmström, *Moral Hazard and Observability* (1979)**: when effort is unobservable you can only pay on outcomes, and the **informativeness principle** says any signal carrying extra information about effort — however noisy — belongs in the contract. That is the skeleton of Stages 4.5 and 10.1.

The Nobel Prizes on this strand: **1996, Vickrey and Mirrlees**; **2001, Akerlof, Spence and Stiglitz**; **2016, Hart and Holmström**. Its place in the tree is peculiar: it is at once an application of game theory (Harsanyi's types) and the motivation for mechanism design (if asymmetric information wrecks markets, design rules to cope with it).

A founder's example ties the papers together. You are raising a seed round in 2024. Investors cannot tell whether you are a good company or a lemon (Akerlof). You put your own savings in and accept a four-year vesting schedule — a signal that you are not here to coast (Spence). The investor offers you two term sheets — a lower valuation with no milestones, or a higher valuation with milestone-based ratchets — and lets you choose: screening (Rothschild–Stiglitz). The money arrives in tranches released against milestones: a response to moral hazard (Holmström). **A standard term sheet is a bound volume of four 1970s papers.** Stage 10.5 takes it apart clause by clause.

### ④ Mechanism design and market design (1960–2020): game theory in reverse

Game theory asks “given the rules, how will people play?” Mechanism design asks “**given the outcome I want, what rules should I set?**” The reversal has an unexpected origin.

**Hurwicz (1960, 1972).** In the 1930s economists fought the socialist calculation debate: Oskar Lange argued a central planner could simulate the market; Hayek replied that the planner could never collect the knowledge dispersed in millions of heads. Hurwicz set out to formalize the debate and defined a **mechanism** — a set of message and decision rules — and in 1972 the concept of **incentive compatibility**: a mechanism must not only produce good outcomes when everyone is honest, it must make honesty each person's best move. He proved a pessimistic result: in a standard exchange economy no mechanism is simultaneously incentive compatible, Pareto efficient and individually rational. Stage 5.1 starts here; Stage 13.3 returns to ask how much of Hayek's critique still stands.

**Vickrey (1961).** Before Hurwicz, Vickrey had already built the beautiful special case: the **second-price sealed-bid auction** — the highest bidder wins but pays the second-highest bid. Your value is 100; what should you bid? 100. Bid 80 and, if a rival bids 90, you lose an item you could have bought for 90 and enjoyed at 100. Bid 120 and, if a rival bids 110, you win at 110 something worth 100 to you — a loss of 10. **Truth-telling is a dominant strategy.** The same paper proved that under symmetric private values the English, Dutch, first-price and second-price auctions yield the same expected revenue — the **revenue equivalence theorem** (Stage 6.1).

**Clarke (1971), Groves (1973).** Vickrey's idea generalized to any collective decision: **charge each person the cost his participation imposes on the others.** Three neighbors decide whether to build a park costing 90; their values are 50, 30 and 20; the sum is 100 > 90, so build. Who is “pivotal”? Without A, 30 + 20 = 50 < 90 — no park; A's presence changed the decision, so A pays 90 − 50 = 40. Without B or C the park is still built, so they pay 0. Everyone reports honestly, because your report only affects whether the park is built, never how much you pay. That is the **VCG mechanism** (Stage 5.3). Its weak spot: the money collected (40) does not cover the cost (90) — budget imbalance is its fate.

**Gibbard (1973), Satterthwaite (1975).** Some things cannot be done: with three or more alternatives, **every non-dictatorial voting rule can be manipulated by strategic voting**. With Arrow's 1951 impossibility theorem, this draws the boundary of mechanism design (Stage 5.4).

**Myerson (1979, 1981).** The 1979 **revelation principle** collapsed the whole field: anything a mechanism achieves in equilibrium can be achieved by a “direct” mechanism in which everyone simply reports their type and truth-telling is an equilibrium — so a designer need only search among honest mechanisms. *Optimal Auction Design* (1981) used it to compute the **revenue-maximizing auction**: convert each bidder's value into a “virtual value” and give the good to the bidder with the highest positive one. With values uniform on 0–100 the virtual value is 2v − 100, positive only if v > 50 — so **the optimal reserve price is 50**: even with a single buyer, refuse to sell below 50 (Stage 6.3). **Myerson–Satterthwaite (1983)**: with one buyer, one seller and private information on both sides, **no** trading mechanism is simultaneously efficient, incentive compatible and budget balanced — bilateral trade is doomed to inefficiency (Stage 5.5). **Maskin (1977, 1999)**: which goals are “implementable” at all — the answer is monotonicity (an extension of Stage 5.2). **Milgrom–Weber (1982)**: when values are correlated (oil tracts, spectrum), the open English auction raises more revenue than sealed bids because it releases information and softens the winner's curse (Stage 6.2).

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Four strands, eighty years: the lineage timeline (1920–2024)</text><rect x="329" y="60" width="103" height="220" fill="var(--orange-soft)" opacity="0.7"/><text x="380" y="52" text-anchor="middle" font-size="9" fill="var(--orange-ink)">1970s–80s: the information and mechanism-design burst</text><line x1="60" y1="40" x2="620" y2="40" stroke="var(--line)" stroke-width="1.5"/><g font-size="9" fill="var(--muted)" text-anchor="middle"><text x="60" y="33">1920</text><text x="168" y="33">1940</text><text x="276" y="33">1960</text><text x="383" y="33">1980</text><text x="491" y="33">2000</text><text x="599" y="33">2020</text></g><g stroke="var(--line)" stroke-width="1"><line x1="60" y1="37" x2="60" y2="43"/><line x1="168" y1="37" x2="168" y2="43"/><line x1="276" y1="37" x2="276" y2="43"/><line x1="383" y1="37" x2="383" y2="43"/><line x1="491" y1="37" x2="491" y2="43"/><line x1="599" y1="37" x2="599" y2="43"/></g><text x="6" y="52" font-size="8" fill="var(--muted)">1838 Cournot →</text><g stroke="var(--line)" stroke-width="1" stroke-dasharray="3 3"><line x1="60" y1="80" x2="630" y2="80"/><line x1="60" y1="140" x2="630" y2="140"/><line x1="60" y1="200" x2="630" y2="200"/><line x1="60" y1="260" x2="630" y2="260"/></g><g font-size="9" font-weight="700"><text x="6" y="84" fill="var(--ink)">Game theory</text><text x="6" y="144" fill="var(--blue)">Info · design</text><text x="6" y="204" fill="var(--red)">Behavioral</text><text x="6" y="264" fill="var(--green)">Applied</text></g><g fill="var(--ink)"><circle cx="103" cy="80" r="4"/><circle cx="189" cy="80" r="4"/><circle cx="222" cy="80" r="4"/><circle cx="275" cy="80" r="4"/><circle cx="313" cy="80" r="4"/><circle cx="356" cy="80" r="4"/><circle cx="405" cy="80" r="4"/></g><g font-size="8.5" fill="var(--ink)" text-anchor="middle"><text x="103" y="70">1928 minimax</text><text x="189" y="96">1944 vN–Morgenstern</text><text x="222" y="70">1950 Nash</text><text x="275" y="96">1960 Schelling</text><text x="313" y="70">1967 Harsanyi</text><text x="356" y="96">1975 Selten</text><text x="405" y="70">1984 Axelrod</text></g><g fill="var(--blue)"><circle cx="281" cy="140" r="4"/><circle cx="329" cy="140" r="4"/><circle cx="345" cy="140" r="4"/><circle cx="388" cy="140" r="4"/><circle cx="442" cy="140" r="4"/></g><g font-size="8.5" fill="var(--blue)" text-anchor="middle"><text x="281" y="130">1961 Vickrey</text><text x="329" y="156">1970 Lemons</text><text x="345" y="130">1973 Groves</text><text x="388" y="156">1981 Myerson</text><text x="442" y="130">1991 Multitask</text></g><g fill="var(--red)"><circle cx="248" cy="200" r="4"/><circle cx="351" cy="200" r="4"/><circle cx="378" cy="200" r="4"/><circle cx="485" cy="200" r="4"/><circle cx="534" cy="200" r="4"/><circle cx="571" cy="200" r="4"/></g><g font-size="8.5" fill="var(--red)" text-anchor="middle"><text x="248" y="190">1955 Simon</text><text x="351" y="216">1974 Heuristics</text><text x="378" y="190">1979 Prospect theory</text><text x="485" y="216">1999 Fehr–Schmidt</text><text x="534" y="190">2008 Nudge</text><text x="571" y="216">2010s Replication</text></g><g fill="var(--green)"><circle cx="222" cy="260" r="4"/><circle cx="405" cy="260" r="4"/><circle cx="458" cy="260" r="4"/><circle cx="501" cy="260" r="4"/><circle cx="534" cy="260" r="4"/><circle cx="598" cy="260" r="4"/></g><g font-size="8.5" fill="var(--green)" text-anchor="middle"><text x="222" y="250">1950 RAND</text><text x="405" y="276">1984 NRMP</text><text x="458" y="250">1994 FCC auctions</text><text x="501" y="276">2002 Google GSP</text><text x="534" y="250">2008 Bitcoin</text><text x="590" y="276">2020 Algo pricing</text></g></svg><figcaption>Key nodes on each of the four strands. Note the shaded 1970s–80s: nearly every founding paper of information economics and mechanism design is crammed into those twenty years — while the “applied” strand only becomes dense after the 1994 FCC auction.</figcaption></figure>

The Nobel Prizes on this strand: **2007, Hurwicz, Maskin and Myerson**; **2020, Milgrom and Wilson**. Hurwicz was 90 at the ceremony, the oldest laureate in any field.

Mechanism design has a more hands-on branch: **market design**. **Gale–Shapley (1962)**, the deferred-acceptance algorithm: one side proposes to its favorite; the other side tentatively holds its best offer and rejects the rest; repeat until nobody is rejected. The result is always a **stable matching** — no pair would rather abandon their assigned partners for each other. What it does: it proves that stability is always achievable and gives the algorithm (Stage 7.1). **Roth (1984)** discovered that the American residency match (the NRMP) had, since 1952, been using rules that amount to this algorithm — which explained why it survived for decades while other matching markets unraveled (Stage 7.2). **Roth, Sönmez and Ünver (2004)** designed kidney exchange: money is forbidden, so use cycles — your relative's kidney doesn't match you, mine doesn't match me, but each matches the other (Stage 7.3). **2012 Nobel: Roth and Shapley** (Gale had died in 2008). **Tirole (2014)**: two-sided markets and platform pricing — why credit cards are free to cardholders and charge merchants (Stage 11.4). **Hart (2016)**: incomplete contracts and property rights — when the contract cannot cover everything, who should hold residual control (Stage 10.3).

The strand's weak spot, honestly: mechanism-design results **depend on the designer knowing the distribution of types** (Myerson's reserve of 50 was computed under a uniform distribution). Wilson himself, in 1987, stated what is now called the **Wilson doctrine**: good mechanisms should not depend on detailed assumptions about beliefs. That critique runs straight to the robust mechanism design of Stage ∞.1.

### ⑤ The behavioral strand (1955–2015): putting real people back, and the replication crisis

The fourth strand questioned the foundations of the other three from the start.

**Simon, *A Behavioral Model of Rational Choice* (1955).** Real people cannot compute the optimum — attention, memory and time are all limited. Simon proposed **bounded rationality** and “satisficing”: find an option that is good enough and stop. He won the 1978 Nobel, and mainstream economics mostly ignored him for decades. What it does: it treats computational capacity as a scarce resource inside the model (Stage 8.1).

**Kahneman and Tversky, *Judgment under Uncertainty* (1974).** Two psychologists showed that people estimate probabilities with a handful of **heuristics** — availability, representativeness, anchoring — that produce **systematic** bias. “Systematic” is the key word: random errors average out in a market; systematic ones do not. ***Prospect Theory* (1979)** fired directly at the 1944 expected-utility axioms: people evaluate gains and losses relative to a **reference point**, not levels of wealth; a loss hurts roughly 2 to 2.5 times as much as an equal gain pleases (**loss aversion**); small probabilities are overweighted and large ones underweighted. Compute it: a 50/50 gamble that wins 110 or loses 100 has expected value +5, so the rational agent accepts. Someone with a loss-aversion coefficient of 2.25 computes 0.5 × 110 − 0.5 × 2.25 × 100 = 55 − 112.5 = −57.5 and refuses. To get a yes, the upside must be at least 225. Stage 8.2 draws the S-shaped value function.

**Thaler.** *Toward a Positive Theory of Consumer Choice* (1980) documented the endowment effect and sunk-cost behavior; **mental accounting** (1985) showed that money is kept in separate mental drawers — the same 100 dollars is spent faster if it was “won” than if it was “earned.” From 1987 to 1990 Thaler ran the “Anomalies” column in the *Journal of Economic Perspectives*, one theory-defying fact per issue; mainstream reactions ranged from ridicule to fury (Stage 13.4 tells the thirty-year story). **Laibson (1997)** gave “tomorrow's me won't listen to today's me” a mathematical form, β–δ discounting: with β = 0.7, offered 100 today or 120 tomorrow you take today (120 × 0.7 = 84 < 100), but offered 100 in a year or 120 in a year and a day you take the latter — **preferences reverse with time**, which is the economics of procrastination and unused gym memberships (Stage 8.5).

The behavioral strand and game theory merged in the 1990s. **Fehr and Schmidt (1999)** wrote **inequity aversion** into the utility function — I care not only about what I get but about the gap between us. That explains why, in the ultimatum game, an offer of 10 out of 100 is refused when a rational agent should accept any positive amount (Stage 9.1). **Camerer, *Behavioral Game Theory* (2003)** summarized twenty years of experiments: real players think only one or two steps ahead (**level-k reasoning**). Asked to guess two-thirds of the average of everyone's guesses between 0 and 100, the Nash equilibrium is 0; real averages land somewhere around 20 to 35 (Stage 9.3). **Thaler and Sunstein, *Nudge* (2008)**: if biases are systematic they can be harnessed for good — switch a retirement plan's default to automatic enrollment and participation jumps from around half to around nine in ten (Stage 9.4).

Nobel Prizes on this strand: **2002, Kahneman and Vernon Smith** — note the second name. Smith is an experimental economist whose laboratory markets showed that **market institutions work surprisingly well** even when the participants are students who know no theory. Awarding both in the same year was a deliberate balance: individuals err, but institutions may correct them. **2017, Thaler.**

Then the weak spot, and it is a large one. **The replication crisis of the 2010s.** In 2015 a team of 270 researchers re-ran 100 published psychology studies; only about 36% replicated with a significant result. A string of famous social-priming experiments collapsed. Kahneman himself acknowledged publicly in 2017 that the priming chapter of *Thinking, Fast and Slow* rested on studies that had not held up. The core behavioral results — loss aversion, present bias, anchoring — largely survived, but effects are often smaller than in the early papers and highly context-dependent. **The honest verdict**: behavioral economics has discovered real phenomena, but it does not yet have a unified theory to replace expected utility; much of it remains a catalogue of biases. Stage 9.5 puts this problem on the table.

### ⑥ Theory meets the world (1994–2024): spectrum, ads, kidneys, Bitcoin, AI — and where the lineage is heading

The first five strands lived on paper. After 1994 they were written into government rules, company code and blockchain protocols.

**The 1994 FCC spectrum auction.** Congress decided to allocate radio spectrum by auction instead of hearings or lotteries. Milgrom, Wilson and McAfee designed the **simultaneous multi-round auction**: dozens of licenses open at once, everyone bids each round, and the auction ends only when no new bids arrive — letting bidders assemble adjacent regions into packages (Stage 6.4). The first auctions raised roughly 600 million dollars; over the following two decades U.S. spectrum auctions raised on the order of a hundred billion, and the design was copied in dozens of countries. The 2017 **incentive auction**, designed by Milgrom and Ilya Segal, went further: it **bought spectrum back** from television stations and sold it to carriers, running the two auctions together. Stage 15.2 is the full case study.

**Google's 2002 ad auction.** Google switched keyword advertising to the **generalized second-price auction (GSP)**: each advertiser names a bid; slots are assigned in bid order; the first pays the second's bid, the second pays the third's, and so on. Three advertisers bid 10, 6 and 3 for two slots: the top bidder takes the first slot and pays 6; the second takes the second slot and pays 3. It is not Vickrey — truth-telling is not dominant (Stage 6.5 does the calculation) — but it is simple, stable, and it feeds a trillion-dollar company (Stage 15.4). **2004, the New England kidney exchange**: Roth's algorithm started saving actual lives. **Uber and Airbnb, 2009 onward**: the platform itself is a market designer — pricing (surge), matching and reputation systems are all mechanisms (Stage 7.5, and Stages 17.1 and 17.2).

**Bitcoin, 2008.** Satoshi Nakamoto's white paper cites no game theory, but its core is an incentive design: miners compete with computing power for the right to write the next block, and the winner collects the block reward; as long as honest miners hold a majority of the power, attacking the network pays less than mining honestly. What it does: **replace trust with a mechanism** — no central bank, and nobody has to trust anybody. Stage 18.1 solves it as a game and shows where it breaks (mining-pool concentration, selfish mining).

**The 2020s.** Two things at once. First, **algorithms became players**: Calvano and co-authors showed in 2020 that two independently learning pricing algorithms teach themselves tacit collusion (Stages 17.2 and 19.1). Second, **AI agents began negotiating and bidding against each other**: LLM ad auctions, compute auctions, multi-agent negotiation (Stage 19.3). Theory has to catch up: when the players are algorithms that learn and make distinctly non-human mistakes, which of Nash equilibrium, types and loss aversion still apply? That is the question of the course's final stop, Stage ∞.1.

Mapping the strands onto this course:

<table><tr><th>Strand</th><th>Key figures</th><th>Stages in this course</th></tr><tr><td>Game theory: founding and refinements</td><td>von Neumann, Nash, Schelling, Harsanyi, Selten, Aumann</td><td>Stages 1–3, 14, 15.1</td></tr><tr><td>Information economics</td><td>Akerlof, Spence, Stiglitz, Mirrlees, Holmström</td><td>Stage 4, 10.1</td></tr><tr><td>Mechanism design and auctions</td><td>Hurwicz, Vickrey, Clarke–Groves, Myerson, Maskin, Milgrom, Wilson</td><td>Stages 5, 6, 16.3</td></tr><tr><td>Market design and industrial organization</td><td>Gale–Shapley, Roth, Tirole, Hart</td><td>Stage 7, 10.3, 11.4</td></tr><tr><td>Behavioral economics</td><td>Simon, Kahneman, Tversky, Thaler, Fehr, Camerer</td><td>Stages 8, 9, 13.2, 13.4</td></tr><tr><td>Applications and the new economy</td><td>FCC, Google, Nakamoto, platforms, AI agents</td><td>Stages 15, 17, 18, 19, ∞</td></tr></table>

Finally, the **corners of the tree no medal illuminates**. Shapley's 1953 “Shapley value” — how to divide credit in a cooperative game — is today the mathematical basis of AI explainability tools. Elinor Ostrom's 2009 Nobel (Stage 12.2) showed that communities govern commons without either state or market, and her method was fieldwork, not theorems. Hayek's critique of mechanism design (Stage 13.3) was never formally answered. Buchanan and Tullock applied game theory to politics in 1962 (Stage 12.4). A history strung together by Nobel Prizes naturally favors whatever can be written as a theorem. **Remembering that is the first principle of reading any history of a discipline.**
`,

  demo: "lineage-timeline",

  analogy: `
Think of these 80 years as a city's subway map.

**Line 1 is game theory.** It opened in 1944; the 1950 Nash station is its biggest interchange, and a new station was added every few years after that — Schelling, Harsanyi, Selten, Aumann. **Line 2 is information and mechanism design.** A short stretch opened at Vickrey station in 1961; then in the 1970s a dozen stations were built almost at once — Akerlof, Spence, Hurwicz, Groves, Myerson — as dense as a downtown. **Line 3 is behavioral economics.** Simon station opened alone in 1955 and sat there for twenty years before Kahneman and Thaler were connected, and the line ran on to Nudge station in 2008. **Line 4 is the applied line.** It did not open until FCC station in 1994, but after that the stations came one after another: Google, kidney exchange, Uber, Bitcoin, AI agents.

The interchanges are the heart of the map. RAND station, 1950: Lines 1 and 3 meet for the first time (people in the prisoner's dilemma experiment did not play the equilibrium). Harsanyi station, 1967: Line 1 connects to Line 2 (no types, no information economics). In 1982 Kreps–Wilson and Milgrom–Roberts built Reputation station as a shared stop on Lines 1 and 2. Fehr–Schmidt station, 1999: Line 3 loops back to Line 1 (fairness written into the utility function). After 2020 all four lines converge at AI Agents station — and that one is still under construction.

You don't need to ride every station. What you need to know is **which line your problem is on and which interchange is nearest**. A pricing problem: Line 1, Cournot station. A fundraising negotiation: change at Akerlof on Line 2. User retention: Thaler on Line 3. A platform cold-start: Roth on Line 4. Every stage that follows in this course is one station on this map.
`,

  misconceptions: [
    "**“Game theory was invented by von Neumann, alone, in 1944.”** — Cournot computed duopoly best responses in 1838, Zermelo proved chess has a determinate solution in 1913, and Borel introduced mixed strategies in 1921. Von Neumann's contributions were the 1928 minimax theorem and the 1944 systematization; the concept used most today — an equilibrium that exists for every game — was Nash's, in 1950. A discipline is almost never one person's.",
    "**“Once Nash equilibrium arrived, game theory was essentially finished.”** — The opposite: the main work of the next thirty years was patching it. Equilibria often come in multiples (Schelling's focal points, Selten's subgame perfection and trembling hand); equilibrium assumes everyone knows everyone's payoffs (Harsanyi's types); equilibrium does not explain where cooperation comes from (Aumann and the folk theorem). The 1994 prize was shared three ways precisely because Nash's concept only became usable with Harsanyi's and Selten's refinements.",
    "**“Mechanism design is just another name for auction theory.”** — Auctions are its most lucrative application, but Hurwicz's motive in 1960 was the socialist calculation debate, not auctions; the field covers voting rules (Gibbard–Satterthwaite), public-goods decisions (VCG), contracts (Holmström), matching (Gale–Shapley, Roth) and implementation theory (Maskin). Of the three 2007 laureates — Hurwicz, Maskin, Myerson — only Myerson's signature paper is about auctions.",
    "**“Behavioral economics proved the rational-agent model wrong, so game theory and mechanism design are obsolete.”** — The three lenses are complements. The 2002 prize went jointly to Kahneman and Vernon Smith, whose experiments showed market mechanisms working remarkably well in the lab. The core behavioral findings (loss aversion, present bias) largely survived the replication crisis, but many secondary effects did not, and the field still has no unified theory to replace expected utility. The right use is to treat biases as constraints on and levers for mechanism design (Stage 13.2), not as grounds for throwing everything out.",
    "**“The order of the Nobel Prizes is a ranking of how important the ideas are.”** — Prizes usually lag by decades (Nash's 1950 paper, prize in 1994; Hurwicz's 1960 work, prize in 2007 at age 90), go only to the living (Tversky died in 1996 and missed the 2002 prize; Gale died in 2008 and missed 2012), and favor contributions that can be written as theorems. The Shapley value, Ostrom's fieldwork and Hayek's knowledge-problem critique are all easy to lose in a “prize history.”",
  ],

  quiz: [
    {
      q: "Von Neumann and Morgenstern's 1944 book left a hole that Nash filled six years later. What was the hole?",
      options: [
        "Zero-sum games had no well-defined value",
        "Mixed strategies had not yet been proposed",
        "Non-zero-sum n-person games without binding agreements had no general solution concept",
        "Expected utility had not yet been axiomatized",
      ],
      answer: 2,
      explain: "The 1944 book had already solved zero-sum games (via the 1928 minimax theorem) and axiomatized expected utility; Borel had mixed strategies in 1921. What it lacked was a solution for **non-zero-sum, non-cooperative n-person games** — Nash proved in 1950/1951 that every such game has an equilibrium point.",
    },
    {
      q: "What does Akerlof's 1970 lemons model actually *do*? Pick the most accurate statement.",
      options: [
        "It shows that whenever one side knows more, adverse selection can make a market in which everyone wants to trade disappear entirely",
        "It shows that used cars are always lower quality than new ones",
        "It shows that sellers can always clear the market by cutting price",
        "It shows that signaling can fully eliminate asymmetric information",
      ],
      answer: 0,
      explain: "In the model every trade benefits both sides (buyers value cars at 1.5× the seller's value), yet because buyers can only pay for average quality, only bad cars remain on offer and the price is driven to zero. The lesson is that **asymmetric information itself** can destroy a market, regardless of actual car quality. Signaling is Spence's 1973 response, and it only partly helps.",
    },
    {
      q: "In Vickrey's 1961 second-price sealed-bid auction, your value is 100. Which bid is a dominant strategy?",
      options: [
        "80, to leave a profit margin",
        "120, to make sure you win",
        "It depends on what you guess the rivals will bid",
        "100 — your true value",
      ],
      answer: 3,
      explain: "You pay the second-highest bid, not your own. Bidding 80 loses a profitable trade whenever a rival bids 81–99; bidding 120 wins at a price above 100 whenever a rival bids 101–119 — a loss. **Bidding your true value is never worse, whatever the rivals do**, which is why it is called a dominant strategy and why it is the seed of the VCG mechanism.",
    },
    {
      q: "The 2002 Nobel went jointly to Kahneman and Vernon Smith. Which statement best captures the message of that pairing?",
      options: [
        "Both proved that markets necessarily fail",
        "Individual judgment departs systematically from rationality, yet market institutions often perform remarkably well in experiments — the two are complements",
        "Behavioral economics had replaced game theory",
        "Experimental methods belong to psychology, not economics",
      ],
      answer: 1,
      explain: "Kahneman documented systematic biases in individual judgment; Smith's experimental markets showed that double auctions converge quickly to the competitive equilibrium even with participants who know no theory. Awarding both in one year was a deliberate balance: **people err, institutions may correct** — the same “three lenses correct each other” stance this course takes.",
    },
    {
      q: "Which event marks the real start of the “applied” strand — the first time theory was written into government rules at scale?",
      options: [
        "The 1950 prisoner's dilemma experiment at RAND",
        "Roth's 1984 analysis of the residency match",
        "The 1994 FCC sale of spectrum using the simultaneous multi-round auction designed by Milgrom, Wilson and McAfee",
        "Nakamoto's 2008 Bitcoin white paper",
      ],
      answer: 2,
      explain: "The 1950 experiment was the origin of theory, not an application; Roth in 1984 **analyzed** an existing system (the NRMP had used a similar algorithm since 1952); Bitcoin is a private protocol, not a government rule. The 1994 FCC auction was the first large-scale case of economists **designing rules from scratch** that a government then executed — and spectrum auctions were subsequently copied in dozens of countries.",
    },
  ],

  further: [
    { label: "Nobel Prize 1994: Nash, Harsanyi, Selten — pioneering analysis of equilibria in non-cooperative games", url: "https://www.nobelprize.org/prizes/economic-sciences/1994/summary/" },
    { label: "Nobel Prize 2007: Hurwicz, Maskin, Myerson — laying the foundations of mechanism design theory", url: "https://www.nobelprize.org/prizes/economic-sciences/2007/summary/" },
    { label: "Nobel Prize 2020: Milgrom, Wilson — improvements to auction theory and inventions of new auction formats", url: "https://www.nobelprize.org/prizes/economic-sciences/2020/summary/" },
    { label: "Nash (1950), “Equilibrium points in n-person games”, PNAS — the original one-page note", url: "https://www.pnas.org/doi/10.1073/pnas.36.1.48" },
    { label: "Stanford Encyclopedia of Philosophy: Game Theory — authoritative survey with history, concepts and philosophical debates", url: "https://plato.stanford.edu/entries/game-theory/" },
  ],
};
