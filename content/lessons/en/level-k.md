---
id: level-k
prereqs: dominance, nash-equilibrium, bounded-rationality
demo: beauty-contest-lab
---

# Behavioral Game Theory: Level-k, Cognitive Hierarchy & Quantal Response

## @hook
Ask a room of people to each pick a number from 0 to 100; whoever is closest to two-thirds of the average wins. Nash equilibrium says everyone should pick 0. In classrooms, newspapers and trading floors alike, first-time players average somewhere around 30 to 40. **People are not irrational — they reason a finite number of steps ahead**, and most stop after one or two. This lesson covers three models that write “finite reasoning” and “noisy choice” into game theory: level-k, cognitive hierarchy, and quantal response equilibrium. They answer a question Nash cannot: **what will my counterpart actually do the first time we meet?** For pricing, auctions, product launches and markets, that question is often worth more than “where is the equilibrium.”

## @intuition
In 1936, in chapter 12 of the General Theory, Keynes offered a metaphor that has been quoted ever since. A newspaper runs a beauty contest: readers pick the six faces out of a hundred that most other readers will pick, and those who match the consensus win. Whom should you choose? Not the face you find prettiest, nor the one you think average opinion finds prettiest, but the one you think average opinion expects average opinion to find prettiest — and some, Keynes noted, go to the fourth and fifth degree. He was writing about the stock market: you buy not the company you think is good but the one you think others will think others will buy.

Sixty years later, economists turned the metaphor into a classroom experiment. **Everyone picks a number from 0 to 100; whoever is closest to two-thirds of the group's average wins.** Take ten seconds and decide what you would pick.

The game can be solved rigorously with the method of [[dominance|Stage 1.2]]. The average cannot exceed 100, so the target cannot exceed 66.7, and any guess above 66.7 is dominated — delete it. Now the target cannot exceed 44.4, and another slice goes. Keep deleting and one number is left: **0**, the unique Nash equilibrium ([[nash-equilibrium|Stage 1.3]]): if everyone picks 0, nobody wants to move.

Then comes the important part: **real people do not pick 0.** In Rosemarie Nagel's 1995 experiment, published in the American Economic Review, the first-round average was about 35, and the distribution was not random: it had visible spikes near 33 and near 22. Thirty-three is two-thirds of 50; twenty-two is two-thirds of 33. Many people reasoned “others will pick at random, averaging 50, so I'll pick 33.” Others went one step further: “others will think of 33, so I'll pick 22.” Almost nobody went beyond a third step. Newspaper versions run in 1997 by the Financial Times and the German magazine Spektrum der Wissenschaft drew thousands of readers and averaged roughly 19 and 22 — a little deeper, still nowhere near 0.

This is the cleanest evidence we have that **people reason a finite number of steps ahead.** It does not say people are stupid: the person who picks 33 is best-responding precisely to a model in which everyone else picks at random. It does not say Nash is wrong: play ten rounds with feedback and the average slides toward 0. It says something subtler: **equilibrium is where reasoning ends; real people stop partway, and where they stop can be measured and predicted.**

This lesson covers three tools that model that fact. Together they form the field Colin Camerer synthesized in his 2003 book Behavioral Game Theory:

- **Level-k reasoning** sorts players by how many steps they think ahead. Level 0 does not reason; level 1 best-responds to level 0; level 2 best-responds to level 1; and so on. The data put most people at levels 1 and 2.
- **Cognitive hierarchy** upgrades level-k: a level-k player knows that all lower levels exist and best-responds to their mix — they only underestimate how many people are as smart as they are. One parameter, \(\tau\) (the average level, roughly 1.5), spans dozens of different games.
- **Quantal response equilibrium** changes a different assumption: not how many steps people think, but **how precisely they choose**. Better options are chosen more often, not for certain, and a precision parameter \(\lambda\) controls the noise. As \(\lambda\) goes to infinity, QRE becomes Nash equilibrium.

Together they explain anomalies Nash cannot: predictable deviations in asymmetric matching pennies, traveler's-dilemma claims that track the penalty, and overbidding in first-price auctions (a new reading of the winner's curse of [[winners-curse|Stage 6.2]]).

For founders and investors the practical lesson is a single sentence, but a valuable one: **when you model your counterpart, model their depth, not just their payoffs.** A rival who prices cost-plus (level 0), a rival who reacts to your price (level 1), and a rival who anticipates that you will react to theirs (level 2) do completely different things in the same payoff matrix — and your best response depends on which one you face, not on where the equilibrium sits. By [[ai-agents-players|Stage 19.1]] you will meet the newest version of the question: when your counterpart is a large language model, how many steps does it think?

**In this lesson we break it into six pieces:**

- **① The beauty contest: Nash says 0, people say 33**
- **② Level-k and cognitive hierarchy: people think a finite number of steps**
- **③ Quantal response equilibrium: best responses with noise**
- **④ Learning: from first encounter to long-run equilibrium**
- **⑤ Founder applications: model your counterpart's depth, not just their payoffs**
- **⑥ Honest limits: free parameters, the choice of L0, and when to return to equilibrium**

## @mechanics
### ① The beauty contest: Nash says 0, people say 33

Write the game down. \(n\) players simultaneously choose \(x\) in \([0, 100]\); the target is \(p\) times the group average (usually \(p = 2/3\)); whoever is closest splits the prize. This is the **\(p\)-beauty contest**: the name is from Keynes, the design from Nagel (1995); Ho, Camerer and Weigelt (1998) extended it across values of p and group sizes.

**The Nash equilibrium by iterated elimination.** Use the logic of [[dominance|Stage 1.2]]:

$$
\begin{aligned}
&\text{Round 1: average} \le 100 \;\rightarrow\; \text{target} \le 66.7\\
&\qquad \rightarrow\; \text{any guess} > 66.7 \text{ is dominated}\\
&\text{Round 2: average} \le 66.7 \;\rightarrow\; \text{target} \le 44.4\\
&\qquad \rightarrow\; \text{any guess} > 44.4 \text{ is dominated}\\
&\text{Round } k\text{: upper bound} = 100 \cdot (2/3)^{k} \to 0
\end{aligned}
$$

After ten rounds the bound is below 2; after infinitely many, only 0 survives. “Everyone picks 0” is the unique Nash equilibrium. Notice what the derivation used: **infinitely many rounds of reasoning**, each assuming that everyone knows everyone else performed the previous round of deletion — the common-knowledge assumption that [[does-anyone-play-nash|Stage 13.1]] examines formally.

**The data.** In Nagel's 1995 classroom sessions with \(p = 2/3\), the first-round average was about 36, with spikes at 33 and 22 and almost nobody at 0; the people who did pick 0 lost, because the target was around 24. Ho, Camerer and Weigelt (1998) replicated this with different p and group sizes. The 1997 newspaper experiments — the Financial Times run by Thaler, Spektrum run by Selten and Nagel — drew thousands of participants (Bosch-Domènech, Montalvo, Nagel and Satorra collected them in 2002); the averages were roughly 19 and 22. More readers went to 0 than in the classroom, but the winning numbers were in the 13–15 range, so **picking 0 still lost.**

<figure><svg viewBox="0 0 640 290" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowLKen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--orange)"/></marker></defs><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">The p = 2/3 beauty contest: the reasoning ladder (top) and what people do (bottom)</text><line x1="60" y1="150" x2="600" y2="150" stroke="var(--line)" stroke-width="1.5"/><g font-size="10.5" fill="var(--muted)" text-anchor="middle"><text x="60" y="168">0</text><text x="168" y="168">10</text><text x="276" y="168">20</text><text x="384" y="168">30</text><text x="492" y="168">40</text><text x="600" y="168">50</text><text x="624" y="154">guess</text></g><g fill="none" stroke="var(--orange)" stroke-width="1.8" marker-end="url(#arrowLKen)"><path d="M598 140 Q510 85 424 140"/><path d="M418 140 Q360 95 304 140"/><path d="M298 140 Q260 105 224 140"/><path d="M218 140 Q192 112 170 140"/><path d="M164 140 Q112 118 66 140" stroke-dasharray="4 3"/></g><g fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2"><circle cx="420" cy="150" r="7"/><circle cx="300" cy="150" r="7"/><circle cx="220" cy="150" r="6"/><circle cx="167" cy="150" r="5"/></g><circle cx="600" cy="150" r="7" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><circle cx="60" cy="150" r="8" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2.5"/><g font-size="11" font-weight="700" text-anchor="middle" fill="var(--orange-ink)"><text x="600" y="60" fill="var(--blue)">L0 = 50</text><text x="420" y="60">L1 = 33.3</text><text x="300" y="82">L2 = 22.2</text><text x="220" y="98">L3 = 14.8</text><text x="150" y="110" font-size="10.5">L4 = 9.9</text><text x="60" y="130" fill="var(--red)">Nash = 0</text></g><g font-size="9.5" fill="var(--muted)" text-anchor="middle"><text x="600" y="73">random</text><text x="420" y="73">× 2/3</text></g><g fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="1"><rect x="412" y="184" width="16" height="60"/><rect x="292" y="184" width="16" height="44"/><rect x="212" y="184" width="16" height="16"/></g><rect x="592" y="184" width="16" height="22" fill="var(--blue-soft)" stroke="var(--blue)"/><rect x="52" y="184" width="16" height="8" fill="var(--red-soft)" stroke="var(--red)"/><g fill="var(--surface-2)" stroke="var(--line)"><rect x="340" y="184" width="16" height="14"/><rect x="500" y="184" width="16" height="12"/></g><g font-size="10" fill="var(--orange-ink)" text-anchor="middle"><text x="420" y="258">spike ≈ L1</text><text x="300" y="242">spike ≈ L2</text></g><text x="60" y="276" font-size="10" fill="var(--muted)">↓ First-round guesses (illustrative, after Nagel 1995): spikes near 33 and 22; almost nobody at 0 — and those who were, lost</text></svg><figcaption>Top: each level multiplies the one below by 2/3; infinitely many steps reach the Nash equilibrium at 0. Bottom: real first-round guesses pile up at L1 (33) and L2 (22). Most people stop after one or two steps, and the people who reason all the way down finish farthest from the target.</figcaption></figure>

**Why this is the cleanest evidence.** The equilibrium is unique, so there is no “which equilibrium?” excuse of the kind [[coordination-focal|Stage 2.2]] allows; each step of reasoning maps to a specific number (\(50 \to 33 \to 22 \to 15 \to \dots\)), so depth can be read straight off the guess; and the winner is paid. When all three hold and behavior is still far from equilibrium, the conclusion is hard to escape.

### ② Level-k and cognitive hierarchy: people think a finite number of steps

**Level-k** was proposed independently by Stahl and Wilson (1994, 1995) and Nagel (1995); Crawford and Iriberri (2007) extended it to auctions. Its skeleton is three sentences:

- **L0** is a non-strategic player who does not reason and acts in some salient way: uniformly at random in the beauty contest (mean 50), or by picking the most conspicuous option in a coordination game (the focal point of [[coordination-focal|Stage 2.2]]).
- **L1** assumes everyone else is L0 and best-responds: \(\tfrac{2}{3} \times 50 = 33.3\).
- **\(\mathrm{L}k\)** assumes everyone else is \(\mathrm{L}(k-1)\) and best-responds: \(\mathrm{L2} = 22.2\), \(\mathrm{L3} = 14.8\), \(\mathrm{L4} = 9.9\). In general \(\mathrm{L}k = 50 \cdot p^{k}\).

Estimated level distributions across many games look roughly like this: very few L0, L1 and L2 each around 30–40 percent, L3 around 10–20 percent, little above that. **The center of mass is at L1–L2**, which matches the two spikes in the figure.

One issue must be stated plainly: **what L0 is, the modeler decides.** “Uniformly random” is natural in the beauty contest, but in a first-price auction is L0 a random bidder or a truthful bidder who bids their value? Crawford and Iriberri tried both and the results differ. Put the critique in its strongest form: L0 is not estimated from data but chosen by the analyst; a different choice moves the entire ladder; so part of the model's “predictive power” is really the analyst's judgment. The reply: the choice of L0 is disciplined. It must be **non-strategic** (it cannot depend on reasoning about others' behavior), and it must be held fixed across a class of games; in practice “uniform random” and “naive truth-telling” cover nearly every application. That discipline does not dissolve the critique, but it reduces it from “fits anything” to “two or three candidates.”

**Cognitive hierarchy (CH)** — Camerer, Ho and Chong, Quarterly Journal of Economics, 2004 — repairs an awkward feature of level-k: does an L2 really believe that **only** L1s exist? CH says an \(\mathrm{L}k\) player knows that levels 0 through \(k-1\) all exist, and best-responds to their true proportions (renormalized); the only error is not knowing that anyone is as deep as, or deeper than, themselves. The proportions follow a Poisson distribution with a single parameter \(\tau\), the average level.

Work the beauty-contest prediction for \(\tau = 1.5\). \(\text{Poisson}(1.5)\) gives: L0 22.3%, L1 33.5%, L2 25.1%, L3 12.6%, L4 4.7%, L5 and above about 2%.

- L0: 50.
- L1 sees only L0 and picks \(\tfrac{2}{3} \times 50 =\) **33.3**.
- L2 sees L0 and L1 in renormalized proportions 0.4 and 0.6; believed average \(= 0.4 \times 50 + 0.6 \times 33.3 = 40\); picks \(\tfrac{2}{3} \times 40 =\) **26.7**.
- L3 sees L0/L1/L2 in proportions 0.276/0.414/0.310; believed average \(\approx 35.9\); picks \(\approx\) **23.9**.
- \(\mathrm{L4} \approx 22.8\), L5 and above \(\approx 22.4\). Population average \(\approx 0.223 \times 50 + 0.335 \times 33.3 + 0.251 \times 26.7 + 0.126 \times 23.9 + \dots \approx\) **33.5**.

Compare the data (first-round average about 35, spikes at 33 and 22): one parameter, within a few points. More important, Camerer, Ho and Chong fit **the same \(\tau \approx 1.5\)** to dozens of structurally different games — beauty contests, entry games, mixed-strategy games, private-information games — and that explains why the same population looks near-equilibrium in some games and far from it in others. **People did not change; the game's sensitivity to reasoning depth changed.** In the beauty contest every extra step moves the target by a third, so finite depth is exposed. In the prisoner's dilemma of [[prisoners-dilemma|Stage 2.1]], L1 already defects and deeper levels do the same, so everyone appears to “play Nash.”

### ③ Quantal response equilibrium: best responses with noise

Level-k changes how many steps people think. Quantal response equilibrium (QRE; McKelvey and Palfrey, 1995) changes something else: **the best response itself is noisy.** Nobody chooses A with certainty because it pays one cent more than B. The bigger the payoff gap, the more likely the better option is chosen — but never with probability 1.

The standard form is the **logit response**: if option \(i\) has expected payoff \(u_i\), it is chosen with probability proportional to \(\exp(\lambda \cdot u_i)\). \(\lambda\) is **precision**: at \(\lambda = 0\) choice is uniform, as \(\lambda \to \infty\) it becomes an exact best response. QRE requires the noisy responses to be mutually consistent — I respond noisily to your noisy behavior and you to mine — so it is an equilibrium concept with “best response” replaced by “probabilistic response.” **As \(\lambda \to \infty\), QRE converges to Nash**, so Nash is a special case.

**A worked 2×2.** Take the asymmetric matching pennies from Goeree and Holt's 2001 paper “Ten Little Treasures of Game Theory and Ten Intuitive Contradictions,” with payoffs divided by 40 for simplicity:

<table class="pm"><tr><th></th><th>Column: Left</th><th>Column: Right</th></tr><tr><th>Row: Top</th><td><span class="p1">8</span>, <span class="p2">1</span></td><td><span class="p1">1</span>, <span class="p2">2</span></td></tr><tr><th>Row: Bottom</th><td><span class="p1">1</span>, <span class="p2">2</span></td><td><span class="p1">2</span>, <span class="p2">1</span></td></tr></table>

This is matching pennies: Row wants to match (Top–Left or Bottom–Right), Column wants to mismatch. There is no pure equilibrium, only a mixed one ([[mixed-strategies|Stage 1.4]]). The indifference condition gives the Nash mix:

- Column's probability \(q\) of Left must make Row indifferent: \(8q + 1(1-q) = 1q + 2(1-q) \;\rightarrow\;\) **\(q = 1/8 = 0.125\)**.
- Row's probability \(p\) of Top must make Column indifferent: \(1p + 2(1-p) = 2p + 1(1-p) \;\rightarrow\;\) **\(p = 0.5\)**.

Note the counterintuitive result: Row's Top–Left payoff rose from 2 to 8 (the symmetric original is 2/1/1/2), and **Nash says Row's behavior does not change** (still 0.5); only Column's does (from 0.5 down to 0.125). In Goeree and Holt's experiment, Row played Top about 48% of the time in the symmetric game — almost perfect — and **about 96%** in the asymmetric one, while Column played Left about 16%. Row's behavior changed dramatically, and Nash said it shouldn't.

Now compute the QRE. Given \(q\), Row's expected payoffs are \(u_{\text{Top}} = 1 + 7q\) and \(u_{\text{Bottom}} = 2 - q\), so Row plays Top with probability \(p = 1 / \bigl(1 + \exp(-\lambda(u_{\text{Top}} - u_{\text{Bottom}}))\bigr)\). Symmetrically, Column's \(u_{\text{Left}} = 2 - p\) and \(u_{\text{Right}} = 1 + p\), so \(q = 1 / \bigl(1 + \exp(-\lambda(u_{\text{Left}} - u_{\text{Right}}))\bigr)\). Solve the pair for a fixed point (the demo uses bisection):

$$
\begin{aligned}
\lambda &= 1: && p \approx 0.84, && q \approx 0.34\\
\lambda &= 5: && p \approx 0.68, && q \approx 0.14\\
\lambda &= 50: && p \approx 0.52, && q \approx 0.125\\
\lambda &\to \infty: && p \to 0.50, && q \to 0.125 \ (\text{Nash})
\end{aligned}
$$

Check \(\lambda = 1\): at \(q = 0.335\), \(u_{\text{Top}} - u_{\text{Bottom}} = 3.35 - 1.67 = 1.68\) and \(1/(1+e^{-1.68}) = 0.843\) ✓; at \(p = 0.843\), \(u_{\text{Left}} - u_{\text{Right}} = 1.16 - 1.84 = -0.69\), which gives \(q = 0.335\) ✓.

What QRE says: at low \(\lambda\) **Row leans hard toward Top** (0.84), in the same direction as the data (0.96). The logic is simple. Column does not play Left with exactly probability \(1/8\); if it plays Left even slightly more often, Row's expected payoff from Top (the 8-versus-1 temptation) is far above Bottom, so Row leans toward Top — which makes Column want Right even more. **Noise gets amplified in equilibrium into a systematic deviation.** That is the sense in which other people's noise changes your best response: a small imprecision in your counterpart, in a game with asymmetric payoffs, becomes a reason for you to adjust a lot.

**The traveler's dilemma** is QRE's finest battlefield. Basu (1994) proposed it: two travelers lose identical luggage and each files a claim between 80 and 200. If the claims match, both are paid; if not, both are paid the **lower** claim, and the lower claimant gets a bonus \(R\) while the higher pays a penalty \(R\). Iterated elimination: 200 is dominated by 199 (if the other claims 200, I get \(199 + R > 200\)), 199 by 198, and so on; the unique Nash equilibrium is both claiming **80**, whether \(R\) is 2 or 80. Capra, Goeree, Gomez and Holt (1999) ran it: with \(R = 5\), average claims were **close to 200**; with \(R = 80\), **close to 80**. Nash is completely insensitive to \(R\); the data are extremely sensitive. QRE with a moderate \(\lambda\) reproduces the whole curve: when \(R\) is small, claiming high costs only a few dollars, and noise pushes everyone up; when \(R\) is large, one high claim is expensive, and noise pushes everyone to the floor. The demo's third tab lets you drag \(R\) from 2 to 100 and watch the prediction slide from the ceiling to the floor.

### ④ Learning: from first encounter to long-run equilibrium

Level-k, CH and QRE all describe **first encounters**. What happens after ten rounds? Three classic learning models:

- **Fictitious play** (Brown, 1951): treat the historical frequency of the opponent's actions as your belief about their next move, and best-respond.
- **Reinforcement learning** (Roth and Erev, 1995): ignore the opponent; actions that paid well get reinforced.
- **Experience-weighted attraction** (EWA; Camerer and Ho, Econometrica, 1999) unifies the two: each action has an “attraction” that is updated both by realized payoffs and by the payoffs it would have earned had it been chosen, with a weight \(\delta\). \(\delta = 1\) is belief learning, \(\delta = 0\) is reinforcement, and estimated \(\delta\) typically lands in between.

The empirical lessons are more complicated than “people learn to play equilibrium”:

- **Some games converge; some don't.** In the beauty contest, with feedback (last round's average announced), guesses fall every round and are usually below 10 after ten rounds — but rarely reach 0 exactly. In the traveler's dilemma, high-\(R\) groups settle at the floor and low-\(R\) groups near the ceiling: **learning pushes people toward QRE, not toward Nash.** In mixed-strategy games ([[mixed-strategies|Stage 1.4]]), behavior oscillates around the equilibrium and rarely settles on it.
- **The form of feedback sets the speed.** Knowing only your own payoff (reinforcement) is much slower than seeing what the opponent did (belief learning). For product design that is a direct instruction: what you show users determines which equilibrium they move toward.
- **Learning dynamics and the evolutionary dynamics of [[evolutionary-games|Stage 3.5]] are two descriptions of one thing.** Replicator dynamics say “successful strategies gain share”; reinforcement says “successful actions gain attraction.” The mathematics is closely related and the limits, when they exist, are equilibria of some kind.

This connects the lesson's two threads. **Equilibrium is the long-run limit: with feedback, repetition and high stakes, behavior moves toward it. Level-k and QRE are the first-encounter prediction: with no history and no feedback, use them.** [[does-anyone-play-nash|Stage 13.1]] runs the full “does anyone play Nash?” debate; the answer is “which round, which game, what stakes,” and Camerer's 2003 book is several hundred pages of data filling it in.

### ⑤ Founder applications: model your counterpart's depth, not just their payoffs

The operating principle: **your model of a counterpart needs their depth as well as their payoffs.** Five settings, all with numbers.

**Pricing against an L1 versus an L2 rival.** Two firms sell differentiated products; my demand is \(q_1 = 100 - 2p_1 + p_2\) (their price rise sends customers to me), unit cost 10. My profit is \((p_1 - 10)(100 - 2p_1 + p_2)\); differentiating gives the best response **\(p_1 = 30 + p_2/4\)**. The symmetric Nash equilibrium is \(p = 30 + p/4 \;\rightarrow\;\) **\(p = 40\)**, each earning \(30 \times 60 = 1{,}800\). Now suppose the rival is not an equilibrium player:

- An **L0 rival** prices by cost-plus or habit, say 60. My best response is \(30 + 15 =\) **45**, profit \(35 \times (100 - 90 + 60) = 2{,}450\).
- An **L1 rival** thinks I am L0 (pricing at 60) and therefore prices at 45. If I am L2, my best response is \(30 + 45/4 =\) **41.25**, profit \(31.25 \times 62.5 \approx 1{,}953\).
- If I skip the analysis and price at the Nash 40 anyway: profit \(30 \times 65 = 1{,}950\). Almost identical.

The important observation: in Bertrand pricing ([[oligopoly-models|Stage 11.1]]), **getting my own step wrong costs little** (1,953 versus 1,950), while **the rival's deviation from equilibrium is worth a lot to me** (1,953 versus 1,800), because the profit function is flat near its peak. So the value of modeling the rival's depth lies less in fine-tuning my own price than in **predicting what they will do** — whether they price at 60, 45 or 40 decides whether my profit is 2,450, 1,950 or 1,800, and with it my capacity, inventory and financing plan.

**Auctions: level-k bidders and the winner's curse.** Crawford and Iriberri (2007) showed that systematic overbidding in first-price auctions and the winner's curse in common-value auctions ([[winners-curse|Stage 6.2]]) both follow from level-k: an L1 bidder best-responds to “random L0 bidders” and never performs the conditional inference “if I win, everyone else's signal was lower than mine,” because in their model nobody else is reasoning. This is sharper than “people don't understand conditional probability”: it predicts who falls for it (L1), who doesn't (L2 and above), and whom experience will change. For investors: in a new asset class where everyone is bidding for the first time, the winner's curse is worst; in a mature auction market such as the spectrum auctions of [[case-fcc-spectrum|Stage 15.2]], where bidders hire economists, it largely disappears.

**Product launches and the “what do they think we think” loop.** Two firms simultaneously choose which segment to enter; a collision hurts both — the coordination game of [[coordination-focal|Stage 2.2]], with the focal point as L0: the obvious segment. L1 heads straight for it; L2 avoids it (expecting an L1 rival there); L3 comes back. If the rival team is L1 — most are — avoid the obvious segment. If the rival is experienced and knows you well, the game degenerates into mind-reading, and **communication or commitment** ([[chicken-commitment|Stage 2.3]]) beats reasoning.

**Markets: Keynes's beauty contest and the 2021 meme stocks.** Keynes's original point was level-k: prices are set by “what everyone thinks everyone thinks.” The GameStop episode of early 2021 reads as an L1–L2 game: L0 were the narrative participants who bought to hold and to punish the shorts; L1 expected L0 to push the price up and bought in; L2 expected L1 to sell at some point and got out first; the short-selling hedge funds' mistake was treating the entire crowd as L0 noise and underestimating the size of L1. **This is not investment advice** — the course teaches frameworks only — but it is a reminder that in a market where most participants reason one step, fundamental analysis answers “where is the equilibrium,” while gains and losses depend on “which rung is the crowd on, and where does it go next.” [[case-2008-incentives|Stage 15.3]] uses the same lens on the herding of 2008.

**The AI era: how many steps does a language model think?** This is an active research area and the conclusions are still moving, so read cautiously. Since 2023 several studies have had large language models play beauty contests. Early results mostly found L1–L2 behavior — guesses around 33, much like humans — with prompting able to push them somewhat deeper; newer models with explicit reasoning chains go deeper on some tasks and sometimes simply report the Nash answer of 0, which in a human crowd loses. That raises the real question of [[ai-agents-players|Stage 19.1]]: **in a market that mixes humans (L1–L2) and algorithms (possibly L3+, possibly exact Nash), who wins?** Not the deepest player, but the one with the most accurate estimate of the crowd's depth distribution. Designing mechanisms for mixed human–algorithm populations ([[behavioral-mechanism-design|Stage 13.2]], [[mechanism-design-for-ai|Stage 19.2]]) needs neither the equilibrium assumption nor the L1 assumption but a CH-style distribution over levels — and that distribution itself shifts as algorithms spread.

### ⑥ Honest limits: free parameters, the choice of L0, and when to return to equilibrium

Take the three strongest critiques in turn.

**Critique one: level-k parameters are estimated after the fact and vary across studies.** Level distributions range from “mostly L1” to “mostly L2,” and the same subjects shift levels across games. Reply: this is exactly why CH uses a single \(\tau\) across games, and \(\tau \approx 1.5\) is reasonably stable across many datasets. The stronger claim that an individual's level is a stable trait has mixed support; level looks more like familiarity with the particular game.

**Critique two: L0 is a free parameter.** Section ② gave the steelman. One addition: this is the fundamental difference between level-k and equilibrium. Equilibrium needs no starting point; level-k does, and its starting point is a psychological judgment about salience, not a game-theoretic derivation. That weakness is real.

**Critique three: QRE can fit anything.** Haile, Hortaçsu and Kosenok (American Economic Review, 2008) proved that if the noise distribution is unrestricted (not just logit) and \(\lambda\) can be estimated separately for each game, **any** behavior can be rationalized by some QRE — leaving it with no empirical content. That is a mathematically rigorous blow. The reply (from Goeree, Holt, Palfrey and others): restrict the noise to logit and require **one \(\lambda\) across several games**, and QRE regains falsifiable predictions — for example the direction and shape of the traveler's-dilemma claims as \(R\) varies, a prediction available before \(\lambda\) is estimated and confirmed by the data. The general lesson: **a model's explanatory power is what it still predicts after its parameters are pinned down.** [[replication-limits|Stage 9.5]] applies that standard to behavioral economics as a whole.

The last boundary matters most: **when should you go back to equilibrium?** [[mixed-strategies|Stage 1.4]] described Palacios-Huerta's study of professional penalty kicks, where left–right frequencies match the mixed-strategy equilibrium almost perfectly — high stakes, endless repetition, immediate feedback. The beauty-contest anomalies live in low stakes, first encounters, no feedback. They are the two ends of one learning curve. The practical rule:

- The counterpart is facing this situation for the **first time** → use level-k / CH and put them at L1–L2.
- The counterpart is **experienced**, the stakes are high, and you will meet repeatedly → use Nash, with their noise (QRE's \(\lambda\)) as a secondary correction.
- Unsure → assume a level distribution with \(\tau \approx 1.5\) and check how sensitive your best response is to it. If it is insensitive, as in the pricing example, equilibrium is enough; if it is sensitive, as in auctions and market timing, modeling depth is worth the effort.

[[common-mistakes|Stage 16.5]] lists “assuming the counterpart is rational” among the most common errors in strategic analysis. This lesson gives you the tools to replace it.

## @analogy
Picture a “guess the number” game at a company offsite: 200 people each write a number from 0 to 100, and whoever is closest to two-thirds of the room's average wins a phone.

Lin, an intern in the front row, is playing for the first time. “People will write anything, so the average is about 50 — I'll write 33.” Zhou, a product manager next to her, goes one step further: “People like Lin will write 33. I'll write 22.” In the corner the CFO, who once took a game theory course, reasons all the way down, writes 0, and mutters “that's the Nash equilibrium.” The results come in: average 36, target 24. Zhou wins the phone. The CFO is farther from the target than anyone.

The CFO did not miscalculate. If all 200 people were CFOs, 0 would indeed be the only answer that holds. His mistake was treating “where is the equilibrium” as “what will people do.” Zhou won not by being smarter but by having **the best estimate of the room's depth**: most people stop after one step, so two steps is exactly right, and three is too many.

The next year everyone remembers the target was 24 and the average drops to 15; the year after, to 8. The CFO's 0 edges closer to winning — learning pushes the crowd toward equilibrium. Replace half the room with new hires, though, and the average bounces back.

That is the whole lesson. **Nash equilibrium is where everyone would end up if they reasoned to the bottom; real people stop partway; where they stop can be measured; and the winner is whoever guesses correctly where the crowd stops.** In business your counterpart is that room of 200. Before you price, bid or launch, ask one question: how many steps do they think?

## @misconceptions
- **“The people who pick 33 or 22 are irrational; only the people who pick 0 are rational.”** — The person who picks 33 is best-responding exactly to “everyone else picks at random,” and the person who picks 22 is best-responding to “everyone else picks 33.” Both are reasoning; they differ only in their model of others. In a real crowd, the person who picks 0 is farthest from the target and loses. Rationality means best-responding to the people you actually face, not to hypothetical infinite-step reasoners.
- **“Level-k says people have a fixed IQ tier: some people are permanently L1.”** — Estimated level distributions describe a **population in one game**, not a stable trait of individuals. The same person can be L1 in an unfamiliar game and L3 in a familiar one, and levels move up after a few rounds with feedback. Cognitive hierarchy's \(\tau\) is also a population parameter. Reading these models as labels for people is a misuse.
- **“Quantal response equilibrium is just Nash plus a little random error, so the conclusions don't change.”** — Wrong. Noise is **amplified** in equilibrium. In asymmetric matching pennies, a little imprecision by the Column player moves Row's best response from 50% to above 80%. In the traveler's dilemma the same \(\lambda\) moves claims from near the ceiling to near the floor. QRE is not Nash with jitter; it is a different equilibrium that coincides with Nash only as \(\lambda\) goes to infinity.
- **“The beauty contest proves Nash equilibrium is useless.”** — It proves Nash is a poor predictor of **first encounters**. With a few rounds of feedback, guesses converge toward 0; experienced, high-stakes players (the professional footballers of [[mixed-strategies|Stage 1.4]], the spectrum bidders of [[case-fcc-spectrum|Stage 15.2]]) behave very close to equilibrium. The right reading: equilibrium is the limit of learning, level-k and QRE describe the starting point, and each governs its own stretch.
- **“Cognitive hierarchy is just level-k under another name.”** — The difference is what L2 believes. In level-k, L2 thinks everyone is L1. In cognitive hierarchy, L2 thinks the crowd is a mix of L0 and L1 in their true (renormalized) proportions and merely doesn't know about L2 and above. So a CH L2 picks 26.7 in the beauty contest rather than 22.2, and CH fits many games with a single parameter \(\tau\) — its main advantage over level-k.

## @quiz
1. In the \(p = 2/3\) beauty contest, what does an L2 player pick under the level-k model (with L0 uniformly random)?
   - [x] 22.2
   - [ ] 33.3
   - [ ] 14.8
   - [ ] 0
   > L0 averages 50; L1 picks \(\tfrac{2}{3} \times 50 = 33.3\); **L2 best-responds to L1 and picks \(\tfrac{2}{3} \times 33.3 = 22.2\)**. In general \(\mathrm{L}k = 50 \cdot (2/3)^{k}\). The spike near 22 in the data is L2.

2. In the cognitive hierarchy model with \(\tau = 1.5\), an L2 player picks 26.7 rather than 22.2. Why?
   - [ ] In CH the L0 average is 40 rather than 50
   - [x] In CH, L2 best-responds to the renormalized mix of L0 and L1 (about 0.4 : 0.6), whose average is 40, and \(\tfrac{2}{3} \times 40 = 26.7\)
   - [ ] CH assumes L2 players make random errors
   - [ ] CH adjusts \(p\) to 0.53
   > Under \(\text{Poisson}(1.5)\) the L0 and L1 shares are about 0.223 and 0.335, renormalized to 0.4 and 0.6. L2 believes the average is \(0.4 \times 50 + 0.6 \times 33.3 = 40\) and best-responds with \(\tfrac{2}{3} \times 40 \approx\) **26.7**. This is the core difference from level-k: \(\mathrm{L}k\) sees all lower levels, not only \(\mathrm{L}(k-1)\).

3. In asymmetric matching pennies (Row's Top–Left payoff raised from 2 to 8), Nash predicts Row's behavior is unchanged (still 50% Top), yet in the lab Row plays Top about 96% of the time. Which explanation is most accurate?
   - [ ] Row players don't understand mixed strategies and choose at random
   - [ ] The Nash calculation is wrong; the correct Row probability is 0.96
   - [ ] Row players are loss averse
   - [x] Column's noise makes Left slightly more frequent than \(1/8\); Row's best response to that is to lean hard toward Top, and QRE computes this amplification
   > Nash's \(p = 0.5\) is whatever makes **Column** indifferent and does not depend on Row's own payoffs. In QRE, Column does not play Left with exactly \(1/8\); if it is even slightly higher, Row's expected payoff from Top (8 versus 1) far exceeds Bottom, and Row leans toward Top. At \(\lambda = 1\) QRE gives \(p \approx 0.84\). **Other people's noise changes your best response.**

4. In the traveler's dilemma (claims 80–200, bonus/penalty \(R\)), lab claims sit near 200 when \(R = 5\) and near 80 when \(R = 80\). What does Nash equilibrium predict?
   - [ ] 200 when \(R = 5\) and 80 when \(R = 80\) — matching the data
   - [x] 80 in both cases — insensitive to \(R\)
   - [ ] 200 in both cases
   - [ ] 140 when \(R = 5\) and 80 when \(R = 80\)
   > Iterated elimination: 200 is dominated by 199, 199 by 198, and so on; the unique Nash equilibrium is both claiming **80 regardless of \(R\)**. The data are extremely sensitive to \(R\) and Nash is not; QRE with a moderate \(\lambda\) reproduces the “high claims for small \(R\), low claims for large \(R\)” pattern. This is among the strongest evidence for QRE over Nash.

5. Differentiated Bertrand pricing with demand \(q_1 = 100 - 2p_1 + p_2\), cost 10, best response \(p_1 = 30 + p_2/4\). You judge your rival to be L1 (they think you will price by habit at 60). As an L2, what should you charge, and what will the rival charge?
   - [ ] You 40, rival 40
   - [ ] You 45, rival 60
   - [x] You 41.25, rival 45
   - [ ] You 60, rival 45
   > The L1 rival best-responds to “you at 60”: \(30 + 60/4 =\) **45**. As L2 you best-respond to 45: \(30 + 45/4 =\) **41.25**. Note that 41.25 earns almost the same as the Nash 40 (1,953 versus 1,950), but the rival pricing at 45 rather than 40 lifts your profit from 1,800 to about 1,950 — **the value of modeling the counterpart lies in predicting them, not in fine-tuning yourself.**

## @further
- [Camerer, Ho & Chong (2004), “A Cognitive Hierarchy Model of Games”, QJE — the original CH paper; one τ ≈ 1.5 across dozens of games](https://doi.org/10.1162/0033553041502225)
- [McKelvey & Palfrey (1995), “Quantal Response Equilibria for Normal Form Games”, Games and Economic Behavior — the original QRE paper](https://doi.org/10.1006/game.1995.1023)
- [Goeree & Holt (2001), “Ten Little Treasures of Game Theory and Ten Intuitive Contradictions”, AER — asymmetric matching pennies and nine other anomalies](https://www.aeaweb.org/articles?id=10.1257/aer.91.5.1402)
- [Bosch-Domènech, Montalvo, Nagel & Satorra (2002), “One, Two, (Three), Infinity, …: Newspaper and Lab Beauty-Contest Experiments”, AER — the newspaper experiments](https://www.aeaweb.org/articles?id=10.1257/000282802762024737)
- [Colin Camerer, Behavioral Game Theory: Experiments in Strategic Interaction (2003), Princeton University Press — the synthesis of the field](https://press.princeton.edu/books/hardcover/9780691090399/behavioral-game-theory)
