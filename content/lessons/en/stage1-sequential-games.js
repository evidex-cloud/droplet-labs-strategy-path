export default {
  id: "sequential-games",
  stage: 1,
  order: 5,
  title: "Sequential Games & Backward Induction: Credible vs Empty Threats",
  difficulty: "intro",
  prereqs: ["nash-equilibrium"],

  oneLiner:
    "Every game in the first four lessons was played “at the same time.” Most real situations have an order: you make an offer, then I counter; a rival enters my market, then I decide whether to start a price war. The moment moves have an order, something new appears — the **threat**. The incumbent says “enter and I'll price you into the ground.” Does that count? The answer has nothing to do with how loudly it is said and everything to do with one question: **when the moment actually comes, is carrying out the threat the threatener's own best move?** This lesson teaches you to draw a situation with an order as a tree, reason from the last move backwards (backward induction), and tell a credible threat from an empty one at a glance — then to use commitment to turn an empty threat into a credible one.",

  intuition: `
Imagine you run a small company and you are thinking about entering a market. There is one large incumbent, and it has let it be known: “Anyone who enters, we will price below cost until they bleed out.” Do you enter?

Before you get scared, draw a picture. You move first: enter or stay out. If you stay out, the incumbent keeps a comfortable 10 and you get 0. If you enter, it is the incumbent's move: accommodate you (you split the market, 5 each) or fight (a price war that leaves you at −2 and the incumbent at only 2).

Now reason in the simplest way possible: **stand at the last move and think for the other player.** Suppose you have already entered. The incumbent is looking at two numbers: accommodate gives 5, fight gives 2. Which does it pick? 5. So “we will fight” was only talk — once you are actually in, fighting is not in its own interest, and it will not do it. And since you know it will not, the true payoff to entering is 5, not −2. 5 > 0. Enter.

That is **backward induction**: start from the last move of the game and work backwards, asking at every step “when it is his turn, what will he choose?”, pruning the branches that will never be chosen, until you are back at the first move. It is the standard method for solving games with an order of moves, and it is the tool almost every later lesson leans on — bargaining (Stage 2.5), repeated games (Stage 3.1), entry deterrence (Stage 11.2) are all backward induction.

It hands us a knife that splits threats into two kinds. A **credible threat**: when the moment comes, carrying it out is exactly the threatener's own best move. An **empty threat**: when the moment comes, the threatener would rather not. The same sentence, “we will fight,” can be either. The difference is not in the tone of voice; it is in the numbers at that one node.

Here is the interesting part. If the incumbent genuinely wants to scare you off, it has a way: **cut off its own “accommodate” option in advance.** Build an oversized factory ahead of time, so that a price war becomes cheap for it; or sign a public contract that makes “backing down” ruinously expensive. These moves are called **commitment** (Stage 2.3 is devoted to them), and their logic is deeply counterintuitive: **having fewer options can make you stronger**, because it turns an empty threat into a credible one. Thomas Schelling worked this out in The Strategy of Conflict (1960). The general who burns his boats is frightening not because he is brave, but because he can no longer retreat.

Backward induction is sharp — sometimes sharp enough to cut out conclusions that feel wrong. In the “centipede game,” two players could cooperate all the way and grow the pie, yet the theory says the first player should grab the money at the very first move. In the “ultimatum game,” the theory says the responder should accept a single dollar, yet real people angrily reject it. These gaps are not failures of the theory so much as its edges — Stage 9.1 and Stage 13.1 face them head on. Here we first sharpen the tool, then honestly mark where it should not be used.

For a founder, every concept in this lesson lands directly. Getting a term sheet from one investor before you talk to the others is a way of “moving first.” “We will match any competitor's price” sounds like a promise to customers; backward induction shows it is really a message to your **competitors**. A negotiation deadline works only if you would actually walk when it passes. A public product roadmap is sometimes a threat to rivals and sometimes a rope around your own hands. By the Cuban missile crisis in Stage 15.1 and the AI-agent negotiations of Stage 19.1, you will see the same knife cut much larger situations.

**In this lesson we break it into six pieces:**

- **① The extensive form: drawing “who moves, who sees what” as a tree, and why a strategy is a complete plan**
- **② Backward induction step by step: the entry game, and why two Nash equilibria collapse to one**
- **③ Credible vs empty: when threats and promises count, and the chain-store paradox**
- **④ Moving first or second: Stackelberg's first-mover advantage and games where waiting wins**
- **⑤ The limits of backward induction: the centipede, the ultimatum, and “what do you believe after a deviation?”**
- **⑥ Founder applications: fundraising order, price-match promises, deadlines and roadmap announcements**
`,

  mechanics: `
### ① The extensive form: drawing “who moves, who sees what” as a tree, and why a strategy is a complete plan

Stage 1.1 wrote a game as a table — the **normal form**, natural when everyone moves at once. When moves have an order we switch notation to the **extensive form**, better known as the **game tree**. A game tree has five ingredients:

- **Nodes**: moments at which some player decides. The root is the first decision.
- **Branches**: each line leaving a node is one available **action**.
- **Information sets**: the group of nodes a player cannot tell apart when it is her turn, drawn by joining them with a dashed line. If every information set contains a single node, each player sees everything that happened before she moves — a game of **perfect information**, this lesson's main subject. The simultaneous games of Stage 1.1 can be drawn as trees too: let A move first, then join B's two nodes with a dashed line to say that B does not know what A chose. “Simultaneous” never meant the same instant on a clock; it means **not seeing the other player's choice**.
- **Terminal nodes (leaves)**: the game ends and each player collects a payoff.
- **Payoff vectors**: the numbers at each leaf, listed in player order.

The first concept to tighten is **strategy**. In the normal form a strategy is just “pick a row.” In the extensive form a strategy is a **complete contingent plan**: it must say what I do at every one of my nodes — including nodes the plan itself never expects to reach. Take the ultimatum game we will meet below: a proposer offers the responder 20, 50 or 80 out of 100, and the responder accepts or rejects each offer. “Accept” is an **action**. A **strategy** for the responder has three clauses: “reject if offered 20, accept if offered 50, accept if offered 80.” Three nodes with two choices each gives the responder 2 × 2 × 2 = **8 strategies**, even though she will actually stand at only one of those nodes. Why the bureaucracy? Because what the opponent needs to evaluate is exactly what you would do at nodes that are **not** reached — threats and promises live entirely on those unreached branches.

The language has two founders. In 1913 the mathematician Ernst Zermelo proved that chess is “determined”: either White has a winning strategy, or Black does, or both can force a draw — because chess is a finite game of perfect information and can, in principle, be solved backwards from checkmate. In 1953 Harold Kuhn gave the modern definition of the extensive form (the information set is his invention) and proved that **every finite game of perfect information has a pure-strategy Nash equilibrium, and backward induction finds it.** That is what we do next.

### ② Backward induction step by step: the entry game, and why two Nash equilibria collapse to one

Write the story from the intuition section as a formal **entry game**. The entrant (E) moves first, the incumbent (I) second, and payoffs are written (entrant, incumbent):

- E stays out: (0, 10)
- E enters, I accommodates: (5, 5)
- E enters, I fights: (−2, 2)

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Backward induction on the entry game: prune the incumbent first, then the entrant</text><text x="320" y="36" text-anchor="middle" font-size="10.5" fill="var(--muted)">Payoffs are (entrant, incumbent); thick teal = branch chosen at that node, grey dashed = pruned</text><line x1="320" y1="66" x2="150" y2="166" stroke="var(--line)" stroke-width="2" stroke-dasharray="6 4"/><line x1="320" y1="66" x2="490" y2="166" stroke="var(--orange)" stroke-width="3.5"/><line x1="490" y1="166" x2="390" y2="256" stroke="var(--orange)" stroke-width="3.5"/><line x1="490" y1="166" x2="590" y2="256" stroke="var(--line)" stroke-width="2" stroke-dasharray="6 4"/><circle cx="320" cy="66" r="14" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="320" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">E</text><text x="300" y="62" text-anchor="end" font-size="10.5" fill="var(--muted)">Move 1: entrant</text><circle cx="490" cy="166" r="14" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="490" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="var(--blue)">I</text><text x="522" y="158" text-anchor="start" font-size="10.5" fill="var(--muted)">Move 2: incumbent</text><text x="215" y="108" text-anchor="end" font-size="11.5" fill="var(--muted)">Stay out</text><text x="418" y="108" text-anchor="start" font-size="11.5" font-weight="700" fill="var(--orange-ink)">Enter</text><text x="425" y="216" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--orange-ink)">Accommodate</text><text x="556" y="216" text-anchor="start" font-size="11.5" fill="var(--muted)">Fight</text><rect x="110" y="168" width="80" height="26" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><text x="150" y="185" text-anchor="middle" font-size="12" fill="var(--muted)">(0, 10)</text><rect x="350" y="258" width="80" height="26" rx="6" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="1.5"/><text x="390" y="275" text-anchor="middle" font-size="12" font-weight="700" fill="var(--orange-ink)">(5, 5)</text><rect x="550" y="258" width="80" height="26" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><text x="590" y="275" text-anchor="middle" font-size="12" fill="var(--muted)">(−2, 2)</text><rect x="16" y="215" width="262" height="60" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="28" y="235" font-size="11" fill="var(--ink)" font-weight="700">Pruning order</text><text x="28" y="251" font-size="10.5" fill="var(--muted)">① Incumbent: fight 2 &lt; accommodate 5 → prune “fight”</text><text x="28" y="267" font-size="10.5" fill="var(--muted)">② Entrant: enter 5 &gt; stay out 0 → prune “stay out”</text></svg><figcaption>Backward induction starts at the last decision node: facing “accommodate 5 vs fight 2,” the incumbent accommodates, so the “fight” branch is pruned. The entrant now knows the true payoff to entering is 5 and prunes “stay out.” The remaining teal path is the subgame-perfect outcome (5, 5).</figcaption></figure>

**Step one: stand at the last decision node.** The incumbent has seen the entrant come in and compares two numbers: accommodate 5, fight 2. 5 > 2, so it accommodates. Prune “fight,” and **replace the node with its outcome (5, 5)** — this is the key move in backward induction: a subtree you have already solved can be replaced by its result.

**Step two: go up one level.** The entrant no longer faces a tree but two numbers: stay out 0, enter 5 (because it knows what happens after entry). 5 > 0. Enter.

**Conclusion**: the equilibrium path is “enter → accommodate,” payoffs (5, 5). The incumbent's threat to fight is **empty** — it was pruned, because at the moment it would have to be carried out, carrying it out is not the incumbent's best move.

Now do something revealing: write this same game back in normal form. The entrant has two strategies (stay out / enter) and so does the incumbent (accommodate / fight — remember the incumbent's “strategy” means “what I do if the entrant enters”):

<table class="pm"><tr><th></th><th>Incumbent: Accommodate</th><th>Incumbent: Fight</th></tr><tr><th>Entrant: Stay out</th><td>0, 10</td><td class="hl">0, 10</td></tr><tr><th>Entrant: Enter</th><td class="hl">5, 5</td><td>−2, 2</td></tr></table>

Find the Nash equilibria with the method of Stage 1.3. (Enter, Accommodate): if the entrant switches to staying out it drops from 5 to 0, no; if the incumbent switches to fighting it drops from 5 to 2, no — an equilibrium. (Stay out, Fight): if the entrant switches to entering it drops from 0 to −2, no; if the incumbent switches to accommodating it still gets 10, no strict improvement, so no — **also an equilibrium**. The table has **two** Nash equilibria, yet backward induction produced only one.

What is going on with the second one, (Stay out, Fight)? It rests on a sentence: “I will fight.” In the normal form that sentence is free — since the entrant stays out, the incumbent never has to actually fight, and what it says about that branch does not touch its payoff. Nash equilibrium checks only that nobody wants to deviate **along the equilibrium path**; it never asks whether the promises on unreached branches are believable. That is exactly why Reinhard Selten introduced **subgame-perfect equilibrium** in 1965: a strategy profile must be a Nash equilibrium in **every subgame** of the tree, including subgames the plan never expects to reach. “Fight after entry” is not a best response inside the subgame that begins after entry, so (Stay out, Fight) is not subgame perfect. In finite games of perfect information, **what backward induction finds is precisely the set of subgame-perfect equilibria** — a “refinement” of Nash that throws out equilibria propped up by empty threats. Selten added the “trembling hand” refinement in 1975 and shared the 1994 Nobel prize with Nash and Harsanyi.

### ③ Credible vs empty: when threats and promises count, and the chain-store paradox

The analysis above yields a precise definition: **a threat (or a promise) is credible if and only if, at the node where it would have to be carried out, carrying it out is the threatener's own best move.** Not a moral judgment, not a psychological one — an arithmetic one.

So how can the incumbent make “fight” credible? Since credibility depends on the numbers at that node, **change the numbers at that node.** There are four families of devices, and each stars in a later stage:

- **Burn the boats (remove the retreat).** Delete “accommodate” from the tree. In 207 BC the Chinese general Xiang Yu crossed a river, sank his boats and smashed his cooking pots; his soldiers no longer had a “retreat” branch, only “fight to the death,” and they won the Battle of Julu. The business version is **sinking capacity in advance**: the incumbent spends c on an oversized plant, so that accommodating would leave capacity idle and fighting becomes the natural continuation. With our numbers, as long as c < 5, cutting off “accommodate” keeps the entrant out and lifts the incumbent from 5 to 10 − c — still worth it (the demo lets you drag this c). This is the core of entry deterrence in Stage 11.2.
- **Contracts.** Sign an enforceable agreement: “if we accommodate an entrant, we pay 4 to a third party.” Accommodating now yields 5 − 4 = 1, fighting still yields 2; 1 < 2, so fighting becomes optimal — the threat is credible. Notice the twist: in equilibrium the contract is **never triggered**. The entrant sees it and stays out; the incumbent collects 10 and pays nothing. **The best commitment devices are the ones that never have to be used.**
- **Reputation.** If the incumbent will face 20 entrants in 20 cities one after another, fighting the first is a message to the other 19. That is the subject of Stage 3.3.
- **Delegation.** Hand the decision to an agent who “only knows how to fight” — a CEO famous for never backing down, or a pricing algorithm that executes automatically. Schelling observed that being unable to take the phone call is sometimes the strongest move in a negotiation. Stage 19.1 asks what changes when the delegated agent is an AI.

The third device leads to a famous paradox. In 1978 Selten posed the **chain-store paradox**: a chain has stores in 20 towns, and in each town a potential entrant decides in turn whether to enter, with payoffs like our entry game in every town (Selten's own numbers: stay out (1, 5); enter and the chain cooperates (2, 2); enter and the chain fights (0, 0)). Intuition says the chain should fight hard in the first few towns to build a reputation, so later entrants stay away. Backward induction says otherwise. Look at town 20: it is the last, so fighting there has no reputational value and the chain cooperates. Entrant 19 knows this, knows fighting in town 20 will not happen, so fighting in town 19 has no reputational value either… all the way back to town 1: **the chain cooperates everywhere and every entrant enters.** Selten himself said he did not believe real people would play this way — a genuine crack inside the theory. In 1982 Kreps and Wilson, and Milgrom and Roberts, supplied the answer: if entrants have even a little uncertainty about the chain's type (say a 1% chance that it is a “crazy” type that fights regardless of cost), a rational chain will **pretend to be crazy** and fight early entrants, because keeping that possibility alive is valuable. The cure for the paradox is **incomplete information plus reputation** — Stage 4.1 and Stage 3.3 complete the story.

### ④ Moving first or second: Stackelberg's first-mover advantage and games where waiting wins

Games with an order of moves raise an obvious question: is it better to move first or second? The answer is **it depends on the game**, and there are classic examples on both sides.

The textbook case of **first-mover advantage** is Heinrich von Stackelberg's 1934 quantity-leadership model (Stage 11.1 derives it in full). Two firms face demand P = 100 − Q with unit cost 10. If they choose quantities simultaneously (Cournot), each produces 30, price is 40, and each earns (40 − 10) × 30 = 900. If A announces its quantity first and B chooses after seeing it, backward induction gives B's best response q_B = (90 − q_A)/2; A substitutes that into its own profit and maximizes, getting q_A = 45, hence q_B = 22.5, price 32.5, A earns 22.5 × 45 = **1012.5**, B earns 22.5 × 22.5 = **506.25**. The leader earns 12.5% more than under Cournot; the follower earns 44% less. The leader's advantage comes from **treating the follower's best response as a known fact** and forcing the follower to make room.

But first-mover advantage has two hard preconditions that Schelling never tired of repeating: **the move must be observable, and it must be irreversible.** If A can announce 45 and quietly revert to 30, B will not believe the announcement; if B cannot see A's quantity at all, the game collapses back to simultaneous play. So “moving first” is not “speaking first.” Speaking first is cheap talk (Stage 4.4); **doing** first is commitment. A startup announcing “we have already signed an exclusive with a big partner” is speaking; sinking money into non-recoverable, dedicated assets is doing.

**Second-mover advantage** is just as common. In price competition, whoever quotes last can undercut by a hair (the Bertrand logic of Stage 11.1). In standards wars, the first mover reveals its specification, and the second can build compatibility, improve on it, or engineer around the patents. When demand is uncertain, waiting lets you see the market before committing; that “option value of waiting” often outweighs the benefit of grabbing position. In sailboat racing, the leading boat **copies** every tack of the boat behind it — the leader only needs to keep its relative position, and every attempt by the follower hands the leader information. The rule of thumb: **when the game is about grabbing something (capacity, shelf space, mindshare), moving first tends to win; when it is about information (the rival's specification, the true state of demand), moving second tends to win.** Founders are constantly told to “move first.” Backward induction makes you ask one question before you do: by moving first, am I forcing my rival to make room, or scouting the terrain for him?

### ⑤ The limits of backward induction: the centipede, the ultimatum, and “what do you believe after a deviation?”

The tool is sharp. Now let us honestly mark where it cuts the hand that holds it.

**The centipede game** (Robert Rosenthal, 1981). Two players alternately choose “take” or “pass.” There are 2 dollars on the table, and every pass adds 2. The three-move version: at move 1, A can take (A 2, B 0) or pass; at move 2, B can take (A 1, B 3) or pass; at move 3, A can take (A 4, B 2) or pass, and passing ends the game at (3, 5). Backward induction: at move 3, A takes 4 rather than passing for 3; at move 2, B knows passing yields only 2, so takes 3; at move 1, A knows passing yields only 1, so **takes at the first move** — payoffs (2, 0). Yet if both passed all the way they would split (3, 5), better for both than (2, 0).

<figure><svg viewBox="0 0 640 210" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Three-move centipede: pruning runs right to left, down to “take” at move 1</text><line x1="70" y1="80" x2="250" y2="80" stroke="var(--line)" stroke-width="2" stroke-dasharray="6 4"/><line x1="250" y1="80" x2="430" y2="80" stroke="var(--line)" stroke-width="2" stroke-dasharray="6 4"/><line x1="430" y1="80" x2="590" y2="80" stroke="var(--line)" stroke-width="2" stroke-dasharray="6 4"/><line x1="70" y1="94" x2="70" y2="160" stroke="var(--orange)" stroke-width="3.5"/><line x1="250" y1="94" x2="250" y2="160" stroke="var(--orange)" stroke-width="3.5"/><line x1="430" y1="94" x2="430" y2="160" stroke="var(--orange)" stroke-width="3.5"/><circle cx="70" cy="80" r="14" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="70" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">A</text><circle cx="250" cy="80" r="14" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="250" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="var(--blue)">B</text><circle cx="430" cy="80" r="14" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"/><text x="430" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="var(--orange-ink)">A</text><text x="160" y="70" text-anchor="middle" font-size="11" fill="var(--muted)">pass</text><text x="340" y="70" text-anchor="middle" font-size="11" fill="var(--muted)">pass</text><text x="510" y="70" text-anchor="middle" font-size="11" fill="var(--muted)">pass</text><text x="84" y="128" text-anchor="start" font-size="11" font-weight="700" fill="var(--orange-ink)">take</text><text x="264" y="128" text-anchor="start" font-size="11" font-weight="700" fill="var(--orange-ink)">take</text><text x="444" y="128" text-anchor="start" font-size="11" font-weight="700" fill="var(--orange-ink)">take</text><rect x="30" y="164" width="80" height="26" rx="6" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="1.5"/><text x="70" y="181" text-anchor="middle" font-size="12" font-weight="700" fill="var(--orange-ink)">(2, 0)</text><rect x="210" y="164" width="80" height="26" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><text x="250" y="181" text-anchor="middle" font-size="12" fill="var(--muted)">(1, 3)</text><rect x="390" y="164" width="80" height="26" rx="6" fill="var(--surface-2)" stroke="var(--line)"/><text x="430" y="181" text-anchor="middle" font-size="12" fill="var(--muted)">(4, 2)</text><rect x="550" y="67" width="80" height="26" rx="6" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.5"/><text x="590" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="var(--green)">(3, 5)</text><text x="590" y="110" text-anchor="middle" font-size="10.5" fill="var(--green)">pass all the way</text><text x="320" y="204" text-anchor="middle" font-size="10.5" fill="var(--muted)">(A, B) · Move 3: 4 &gt; 3 take · Move 2: 3 &gt; 2 take · Move 1: 2 &gt; 1 take → (2, 0), far below (3, 5)</text></svg><figcaption>The centipede's game tree drawn as a chain. At every node “take” strictly beats “pass and let the other player take,” so backward induction prunes all the way back to the first move — even though passing to the end is better for both.</figcaption></figure>

What does the laboratory say? In McKelvey and Palfrey's 1992 experiments, only a small minority of first movers took at the first node (roughly a tenth or fewer in the four-move version); most subjects passed a few times and then took as the end approached. The **ultimatum game** (Güth, Schmittberger and Schwarze, 1982) is even blunter: a proposer splits 100; the responder accepts (split as proposed) or rejects (both get 0). Backward induction says the responder accepts any positive amount (1 > 0), so the proposer offers 1 and keeps 99. The data: proposers typically offer 40–50, and offers below 20 are rejected roughly half the time. Stage 2.5 and Stage 9.1 rebuild this game with fairness preferences.

First the steelman. One: backward induction is a **reasoning benchmark**. It tells you what happens if everyone reasons this way and that is common knowledge — a ruler, not a prophecy. The direction and size of departures from the ruler are exactly the most informative things: in the centipede, people “pass a few times, then take,” which means they are betting on the other player's imperfect rationality, and they bet less the closer the end comes — which is the theory's own shape. Two: many so-called failures are **modeling errors**. Treating the 100 dollars as the payoff ignores the responder's aversion to being treated unfairly. Write fairness into the payoffs (the Fehr–Schmidt model of Stage 9.1) and backward induction works as before, and predicts rather well. Three: with high stakes and experienced players — professional negotiators, algorithms — behavior moves toward the backward-induction prediction.

Now the sharpest criticism, which is logical rather than experimental (the Binmore 1987 – Aumann 1995 – Reny 1992 debate). Backward induction asks B, at move 2, to “assume A is rational.” But B is standing at move 2 **precisely because A did not do what rationality predicted** at move 1 (a rational A takes immediately). What should B conclude? “A is rational and his hand trembled” (Selten's trembling hand)? Or “A is evidently not that kind of player, so I will pass too”? The theory has no unique answer here. This is backward induction's **epistemic crack**: it assumes everyone believes in everyone's rationality at every node, while some nodes can only be reached if someone was not rational. Stage 13.1 confronts this directly. The honest conclusion: backward induction is highly reliable in **short games with clear stakes where credibility is the crux** (entry, bargaining, deadlines), and needs a discount in **long chains with thin margins that require trusting the other side's rationality all the way down**.

### ⑥ Founder applications: fundraising order, price-match promises, deadlines and roadmap announcements

Let us put the knife to four situations founders face constantly. These are thinking frameworks and historical cases only — not investment or legal advice.

**The order of a fundraise.** Founders agonize: take one fund's term sheet first and then shop it, or line up every investor, manufacture competition, and only then collect terms? Draw the tree: you move first (take A's term sheet / don't), A and the other funds move after. A signed term sheet is an **observable, partly irreversible** move — A has sunk diligence time and internal approvals, and walking away now costs it something — so “we have a term sheet” is a credible signal to B and C that compresses their decision time. But mind the other edge: many term sheets carry an exclusivity period (a no-shop clause), and signing one deletes your own “go talk to the others” branch. It is a commitment device for A, and a lost retreat for you. Backward induction's question is always the same: **after the signature, whose branches have just been pruned?**

**“We will match any competitor's price.”** One of the most counterintuitive uses of backward induction. On its face this is a promise to consumers; draw the tree and you see who the real addressee is. Suppose two stores both charge 100 and one considers cutting to 90 to win customers. If the rival has publicly committed to match any lower price, the result of cutting is not more customers but both stores at 90, the same customers, and less profit each — the “cut” branch has been pruned. **A price-match guarantee is a credible promise of retaliation; it makes price cuts unprofitable and thereby softens competition.** Economists such as Steven Salop (1986) pointed out long ago that “meet the competition” clauses are tools that help oligopolists keep prices high; you will meet them again in Stage 3.4 and Stage 11.1. If you are the price challenger, a rival's guarantee is a wall; if you are the incumbent, it is a commitment device that costs nothing in equilibrium — with antitrust risk attached.

**Negotiation deadlines.** “This offer expires Friday.” Whether it is a credible threat or an empty one depends on whether you **would actually walk** when Friday passes. If the other side knows you would still sign on Saturday, the deadline is cheap talk and merely advertises your urgency. Making it credible uses exactly the devices of part ③: delete the “keep talking on Saturday” branch — the money is committed elsewhere after Friday, or the negotiation has been delegated to an agent with no authority to extend. The “exploding offer” in venture capital is the same thing, and it works only if the fund would really give the allocation to the next company.

**Roadmap announcements.** A large company announces “we will ship this feature next quarter too.” To a startup this is a threat: it persuades customers and investors to wait. But by the standard of part ④ it is speaking, not doing — the industry word is vaporware. It is credible if and only if shipping is the large company's best move when that quarter arrives. In the other direction, a startup that publishes its own roadmap **too early** is pruning its own branches: once it is public, changing direction carries a reputational cost. So treat a public roadmap as a commitment device, and publish only when you **want** to be tied down.

All four examples share one motion: **draw the tree, find the node where the threat would have to be carried out, and look at the numbers there.** In Stage 15.1 that motion is applied to nuclear deterrence in 1962: Kennedy's blockade was credible because it left the last step — opening fire — to the other side. In Stage 19.1, when both negotiators are AI agents, a commitment device becomes a line of code, and an agent can genuinely throw the steering wheel out of the window. How the theory of credibility must change then is one of this course's closing open questions.
`,

  demo: "game-tree-solver",

  analogy: `
Picture a parent telling a child: “If you don't eat your vegetables, no cartoons tonight.” Does the child eat them? That depends on whether the child can draw a game tree.

The child moves first: eat or don't. If the child doesn't, the parent moves next: actually switch off the TV (a whole evening of wailing, and the parent doesn't get to watch anything either) or let it go (everyone is comfortable; the vegetables just stay on the plate). Children have been doing backward induction since before they could spell it — the child stands at the last move and thinks for the parent: switching off the TV is a punishment for the parent too, so the parent will probably let it go. “No cartoons” is an **empty threat**, and the vegetables stay on the plate.

The parent who actually means it does not rely on volume but on commitment: there is no TV in the house (the “let it go” branch is deleted); the threat was made in front of the grandparents, so backing down costs face (a price is attached to “let it go”); or enforcement is handed to the stricter parent (delegation). Each device changes the numbers at the node where the threat would have to be carried out, so that carrying it out becomes the parent's own best move.

That is the whole lesson in one picture: **a threat's power lies not in the moment it is spoken but in the moment it would be carried out; a first mover's power lies not in speaking first but in closing off the retreat first.** When a founder hears the incumbent's “we'll build that too,” the investor's “expires Friday,” or the rival's “we'll match any price,” the right response is the child's: stand at the last move, think for the other side, and ask — when that moment comes, will they really do it?
`,

  misconceptions: [
    "**“The player who moves first always has the advantage.”** — Not necessarily. First-mover value comes from treating the rival's best response as given and forcing it to make room (Stackelberg), and it requires the move to be observable and irreversible. In games that turn on information — the last quote in a price war, standards battles, waiting out uncertain demand — the second mover sees the first mover's cards before choosing and comes out ahead. Ask first whether the game is about grabbing position or about information.",
    "**“Nash equilibrium and backward induction give the same answer.”** — A backward-induction outcome is always a Nash equilibrium, but not the reverse. The normal form of the entry game has two Nash equilibria, (Enter, Accommodate) and (Stay out, Fight); the second is propped up by an “I will fight” that would never be carried out. Subgame-perfect equilibrium (Selten 1965) requires best responses in every subgame, discards equilibria that rest on empty threats, and leaves only the first.",
    "**“Whether a threat is credible depends on how tough or powerful the threatener is.”** — Credibility is arithmetic: at the node where the threat would be carried out, is carrying it out the threatener's own best move? A powerful player whose threat is costly to execute is still bluffing; a weak player who has burned the retreat is credible. Xiang Yu's sunk boats were frightening not because of courage but because retreat was gone.",
    "**“Commitment means stating your position more firmly and more publicly.”** — Public statements are cheap talk; they change no payoff at any node. A real commitment device changes the numbers: delete the retreat (sunk investment, destroyed options), attach a penalty to backing down (contracts, deposits, reputation), or hand the decision to an agent who will not yield. And the best devices are usually never triggered in equilibrium — the rival sees them and does not test them.",
    "**“The centipede and ultimatum experiments prove backward induction wrong.”** — They prove that “money equals payoff plus common knowledge of rationality” is the wrong model for some situations. Put fairness preferences into the payoffs and backward induction still works and predicts well; in short, high-stakes games where credibility is the crux (entry, deadlines) it is very reliable. The real crack is logical: some nodes can only be reached if someone was irrational, and the theory has no unique answer to “what should you believe then?” (Stage 13.1).",
  ],

  quiz: [
    {
      q: "In the entry game — stay out → (0, 10), enter then accommodate → (5, 5), enter then fight → (−2, 2), written (entrant, incumbent) — why is the incumbent's threat “enter and we fight” not credible?",
      options: [
        "Because the entrant's payoff of 5 is bigger than 0, so it will enter regardless",
        "Because fighting would push the entrant into losses, which is unethical",
        "Because at the node after entry the incumbent gets 2 from fighting and 5 from accommodating, so fighting is not its own best move",
        "Because the incumbent never announced the threat publicly in advance",
      ],
      answer: 2,
      explain: "Credibility rests on one thing: **at the node where the threat would be carried out, is carrying it out the threatener's best move?** After entry the incumbent faces “accommodate 5 vs fight 2” and accommodates, so backward induction prunes “fight.” Option A is the conclusion, not the reason; a public announcement changes no number at any node.",
    },
    {
      q: "Write the entry game above in normal form (entrant: stay out / enter; incumbent: accommodate / fight). Which statement is correct?",
      options: [
        "There are two Nash equilibria, (Enter, Accommodate) and (Stay out, Fight), and only the first is subgame perfect",
        "There is exactly one Nash equilibrium, (Enter, Accommodate)",
        "There are two Nash equilibria and both are subgame perfect",
        "There is no pure-strategy Nash equilibrium; only a mixed one exists",
      ],
      answer: 0,
      explain: "Check (Stay out, Fight): the entrant switching to enter gets −2 < 0, no; the incumbent switching to accommodate still gets 10, no strict gain — so it **is** a Nash equilibrium. But it rests on an “I will fight” that is never carried out, and fighting is not a best response inside the subgame after entry, so it is **not** subgame perfect. Backward induction finds only (Enter, Accommodate).",
    },
    {
      q: "The incumbent wants to make “fight” credible. Which action does this most directly? (Same payoffs as above.)",
      options: [
        "Restate “we will never tolerate an entrant” more forcefully at a press conference",
        "Hire more lawyers",
        "Raise its product price by 10%",
        "Sign an enforceable contract: if it accommodates an entrant, it pays 4 to a third party",
      ],
      answer: 3,
      explain: "The contract turns accommodating from 5 into 5 − 4 = 1 while fighting still yields 2; 1 < 2, so fighting becomes the incumbent's best move at that node — the threat is **credible**. And in equilibrium the entrant stays out, so the contract never pays a cent. Restating the position is cheap talk and changes no number at any node.",
    },
    {
      q: "Two firms face demand P = 100 − Q with unit cost 10. Under simultaneous choice (Cournot) each produces 30 and earns 900. If A announces its quantity first and B chooses after seeing it (Stackelberg), what happens?",
      options: [
        "A produces 30 and B produces 30, the same as Cournot",
        "A produces 45, B produces 22.5; A earns 1012.5 and B earns 506.25 — provided A's quantity is observable and irreversible",
        "A produces 45, B produces 45, and both lose money",
        "B has the advantage, because the second mover sees A's choice",
      ],
      answer: 1,
      explain: "Backward induction: B's best response is q_B = (90 − q_A)/2; A substitutes it and maximizes (90 − q_A)/2 × q_A, giving q_A = 45, q_B = 22.5, price 32.5, A earns 22.5 × 45 = 1012.5, B earns 22.5 × 22.5 = 506.25. The first-mover advantage comes from forcing B to make room — but only if A's quantity is **observable and irreversible**; otherwise the game reverts to Cournot.",
    },
    {
      q: "Three-move centipede: A takes at move 1 → (2, 0); B takes at move 2 → (1, 3); A takes at move 3 → (4, 2); pass all the way → (3, 5). Which statement about the backward-induction prediction and the experimental evidence is most accurate?",
      options: [
        "The theory predicts passing to the end, and experiments confirm it",
        "The theory predicts taking at move 1, and experiments match exactly, proving people are rational",
        "The theory predicts taking at move 1; in experiments most people pass a few times before taking — exposing the theory's limits without destroying its value as a reasoning benchmark",
        "The theory makes no prediction because this game has no Nash equilibrium",
      ],
      answer: 2,
      explain: "Backward induction: move 3, 4 > 3, take; move 2, 3 > 2, take; move 1, 2 > 1, take — prediction (2, 0). In McKelvey and Palfrey's 1992 experiments only a minority took at the first node; most passed a few times and then took. The theory's value is as a ruler, and the shape of the deviation (less willingness to pass as the end nears) follows its logic; the genuine crack is the epistemic question of what to believe after a deviation (Stage 13.1).",
    },
  ],

  further: [
    { label: "Nobel Prize 1994: Nash, Harsanyi and Selten — Selten's prize for subgame perfection and the trembling-hand refinement", url: "https://www.nobelprize.org/prizes/economic-sciences/1994/summary/" },
    { label: "Reinhard Selten (1978), “The Chain Store Paradox,” Theory and Decision — the original paper", url: "https://link.springer.com/article/10.1007/BF00131770" },
    { label: "Thomas Schelling, The Strategy of Conflict (1960) — the source on commitment, threats and throwing the steering wheel out of the window", url: "https://www.hup.harvard.edu/books/9780674840317" },
    { label: "Stanford Encyclopedia of Philosophy: Game Theory (a clear survey including the extensive form, backward induction and subgame perfection)", url: "https://plato.stanford.edu/entries/game-theory/" },
    { label: "McKelvey & Palfrey (1992), “An Experimental Study of the Centipede Game,” Econometrica — the centipede experiments", url: "https://www.jstor.org/stable/2951567" },
  ],
};
