---
id: oligopoly-models
prereqs: nash-equilibrium, sequential-games
demo: oligopoly-lab
---

# Three Oligopoly Models: Cournot, Bertrand & Stackelberg

## @hook
Same market, same demand curve, same costs — change only the rule about *what firms fight over and who moves first*, and the equilibrium price falls from 55 to 40, to 32.5, and finally to cost, 10. **Cournot** (firms choose quantities), **Bertrand** (firms choose prices) and **Stackelberg** (a leader commits to a quantity first) are the three foundation stones of industrial organization. They take the Nash equilibrium of [[nash-equilibrium|Stage 1.3]] and the backward induction of [[sequential-games|Stage 1.5]] and put them inside a real market, producing numbers: where price lands when a few firms compete, who earns what, how much consumers lose. Learn them and you own a ruler — for how far an industry sits from monopoly, what differentiation is worth in cash, whether building capacity first is a good card — and for why, in the purest price competition, two firms are enough to push profit to zero.

## @intuition
In 1838 the French mathematician Antoine Augustin Cournot used two sellers of mineral water to study competition and did something no one had done before: **he wrote “competition” as a problem in which each seller best-responds to what the other does** — the Nash idea, a century before Nash. In 1883 Joseph Bertrand reviewed the book and objected: firms post prices, not quantities! Change that one assumption and the conclusion is shocking: **if two firms sell the same thing, price falls all the way to cost.** In 1934 Heinrich von Stackelberg asked a third question: what if one firm moves first and the other watches? Those three models are the foundation of every modern analysis of “a few firms competing.” Start with the three intuitions.

**Cournot: fighting over quantity.** Two mineral-water plants share a small town, and total output sets the price. One more bottle sells one more bottle but shaves a little off the price of every bottle; the more you produce, the less your rival wants to. The two reason back and forth until, seeing the other's output, neither wants to change — a Nash equilibrium. The conclusion: **price sits below the monopoly price and above cost.** Add a third plant, a fourth, and price creeps toward cost but never reaches it.

**Bertrand: fighting over price.** Change the rule: the plants post prices and customers buy from the cheaper one. You post 55, I post 54.9 and take every customer; you post 54.8… As long as price is above cost, a one-cent cut steals the entire market, so the only price that holds is **cost itself**. Two firms, zero profit — as if there were a hundred. This is the **Bertrand paradox**. Reality is obviously not like this, so the paradox is valuable for the question it forces: **what stops the free fall?** Four answers — limited capacity, differentiation, repeated interaction, and customers who cannot be bothered to compare — and each is a moat around a business.

**Stackelberg: committing first.** One firm fixes its output first; the other sees it and then decides. The leader knows how the follower will react and deliberately builds big: “I have already produced 45. Your move.” The follower does its best in what is left and produces 22.5. The leader earns 12.5% more than under Cournot; the follower almost half as much. **Commitment has value** — provided it is visible and irreversible, the lesson of [[chicken-commitment|Stage 2.3]] cashed out in a real market.

Why should a founder study three models more than a century old? Because **they are the skeleton of decisions you make every week.** Deciding whether to enter a market with two players is asking: in a Cournot market, when \(n\) goes from 2 to 3, how much does an incumbent lose? (From 900 to 506 — almost half — which is why incumbents fight entry so hard; [[entry-deterrence|Stage 11.2]] is about how.) Pre-announcing a huge capacity build-out is playing the Stackelberg card. The soft-sounding work of “positioning” is **escaping Bertrand** — and this lesson prices that escape. Worrying about a rival's pricing algorithm is worrying that Bertrand is being quietly replaced by the tacit collusion of [[collusion-cartels|Stage 3.4]] ([[dynamic-pricing|Stages 17.2]] and 19.1).

A deeper takeaway: **the “optimal price” is not a property of your product; it is a property of the game.** [[interdependence|Stage 0.1]] computed it once — same software, same demand; the optimal price is 30 if the rival stands still, 40 if the rival best-responds, about 42 if you can commit first. This lesson explains the rules behind those numbers and leaves you with one table — one market, four equilibria — so that for any industry you can ask: which row does it live in?

**In this lesson we break it into six pieces:**

- **① Cournot 1838: the quantity-setting equilibrium, from two firms to n**
- **② Bertrand 1883: the price-competition paradox and its four escape routes**
- **③ Stackelberg 1934: the value of commitment, first vs second movers, strategic substitutes vs complements**
- **④ One table for three models: monopoly, Cournot, Bertrand — and where real industries sit**
- **⑤ Founder arithmetic: entry, capacity commitment, differentiation, algorithms and platforms**
- **⑥ Honest limits: what these models say and what they don't**

## @mechanics
### ① Cournot 1838: the quantity-setting equilibrium, from two firms to n

Build the simplest stage. Market demand is a straight line, written as an **inverse demand function**:

$$
\begin{aligned}
&P = a - bQ, \text{ where } Q = q_1 + q_2 + \dots + q_n \text{ is total industry output}\\
&\text{Every firm has constant unit cost } c, \text{ so firm } i \text{ earns}\\
&\qquad \pi_i = (P - c)\cdot q_i = (a - bQ - c)\cdot q_i
\end{aligned}
$$

One set of numbers runs through the lesson: \(a = 100\), \(b = 1\), \(c = 10\) — so \(P = 100 - Q\) and cost is 10. Start with **monopoly** (\(n = 1\)): \(\pi = (90 - q)q\); \(90 - 2q = 0\), so **\(q = 45\), \(P = 55\), \(\pi = 45 \times 45 = 2025\).** That is the ceiling — the most the whole industry could ever earn.

Now two firms. Firm 1's profit is \(\pi_1 = (90 - q_1 - q_2)q_1\). It treats \(q_2\) as given (the Nash way of thinking: best-respond to what the other does) and differentiates: \(90 - 2q_1 - q_2 = 0\), giving the **best-response function**:

$$
\begin{aligned}
&q_1 = \frac{90 - q_2}{2}, \text{ and symmetrically } q_2 = \frac{90 - q_1}{2}\\
&\text{In general: } q_i = \frac{a - c - b\cdot Q_{-i}}{2b}, \text{ where } Q_{-i} \text{ is everyone else's output}
\end{aligned}
$$

Read it aloud: **for every extra unit my rival produces, my best move is to cut half a unit** — neither full retreat nor holding firm. The equilibrium is where the two reaction functions cross: substitute \(q_2 = (90 - q_1)/2\) back in to get \(q_1 = q_2 = 30\), \(Q = 60\), **\(P = 40\), each firm earns \(\pi = (40 - 10) \times 30 = 900\)**, industry profit 1800 — 225 below monopoly, because the two firms together produce 15 more units and depress the price by 15.

Generalize to \(n\) symmetric firms. In equilibrium each produces the same \(q\), so \(q = (a - c - b(n - 1)q)/(2b)\), which solves to:

$$
\begin{aligned}
&q^{*} = \frac{a - c}{b(n + 1)}, \quad Q^{*} = \frac{n(a - c)}{b(n + 1)}\\
&P^{*} = \frac{a + nc}{n + 1}, \quad \text{per-firm } \pi^{*} = \frac{(a - c)^{2}}{b(n + 1)^{2}}
\end{aligned}
$$

Plug in the numbers: \(n = 1\) gives \(P = 55\); \(n = 2\), 40; \(n = 3\), 32.5; \(n = 5\), 25; \(n \to \infty\), \(P \to c = 10\). **Price crawls toward cost as firms are added, but each additional firm matters less** — 1 to 2 cuts price by 15, 5 to 6 by only 2.1. That is why antitrust agencies scrutinize 3-to-2 mergers and barely notice 12-to-11.

A beautiful link hides here. The **Lerner index** \(L = (P - c)/P\) is the fraction of price that is markup; the **Herfindahl index** \(\text{HHI} = \sum s_i^{2}\) (\(s_i\) = market share) measures concentration; \(\varepsilon\) is the price elasticity of demand. In any Cournot equilibrium (even with asymmetric costs):

$$
\begin{aligned}
&(P - \bar{c})/P = \text{HHI} / \varepsilon\\
&\text{Duopoly check: } P = 40,\ L = 30/40 = 0.75;\ \text{HHI} = 0.5^{2} + 0.5^{2} = 0.5;\\
&\qquad \varepsilon = (dQ/dP)(P/Q) = 1 \times 40/60 = 0.667;\ \ 0.5/0.667 = 0.75\ \checkmark
\end{aligned}
$$

This formula is why Cournot became **the workhorse of merger review**: regulators observe shares, estimate elasticities, and from those estimate the markup. It also explains why the cartels of [[collusion-cartels|Stage 3.4]] are hard to hold: the larger \(n\), the smaller each share and the relatively larger the temptation to quietly overproduce.

### ② Bertrand 1883: the price-competition paradox and its four escape routes

Bertrand's objection: firms post a **price**, not a quantity. Change the rule: two firms name prices simultaneously; consumers all buy from the cheaper one, splitting on a tie. Products are identical, both firms have cost \(c\).

Three steps. **First**, no symmetric price above \(c\) can hold: cutting to \(P - 0.01\) takes me from half the market to all of it and nearly doubles my profit. **Second**, prices below \(c\) lose money. **Third**, \(P_1 = P_2 = c\) is an equilibrium: cutting loses money, raising loses every customer. So **the unique Nash equilibrium is \(P = c = 10\), \(Q = 90\), profit zero** — two firms deliver the perfectly competitive outcome. This is the **Bertrand paradox**: as \(n\) goes from 1 to 2, price jumps from 55 straight to 10.

The paradox is a mirror, not a mistake. Real duopolists plainly do not earn zero, so **what stops the undercutting?** Four answers, each a moat:

**Route one: limited capacity (Edgeworth 1897; Kreps & Scheinkman 1983).** Undercutting to win the whole market only pays if you can *serve* it. If your plant makes 30 units, winning orders for 90 does you no good — the price cut just gives money away. Edgeworth showed that with capacity limits prices cycle up and down (“Edgeworth cycles”; the sawtooth in retail gasoline prices is the modern example). Deeper still is the 1983 theorem of David Kreps and José Scheinkman: **if firms first choose capacities and then compete in prices, the equilibrium capacities are exactly the Cournot quantities and the price is exactly the Cournot price.** So Cournot's “quantity” is a stand-in for **capacity**: firms fight over price in the short run and capacity in the long run, and Cournot describes the long run.

**Route two: product differentiation (Hotelling 1929).** If the products differ, a one-cent cut steals some customers, not all. Hotelling's “linear city”: customers are spread evenly along a street of length 1, the shops sit at the two ends, and a customer pays a “transport cost” \(t\) per unit of distance (real travel, or the psychological cost of a product that is not quite what you wanted). The symmetric equilibrium is:

$$
\begin{aligned}
&P^{*} = c + t:\\
&\text{the degree of differentiation } t \text{ becomes the markup;}\\
&t = 0 \text{ gives back the Bertrand paradox}
\end{aligned}
$$

[[interdependence|Stage 0.1]]'s example was a differentiated Bertrand game in disguise: \(Q_i = 100 - 2P_i + P_j\), cost 10. The best response is \(P_i = (120 + P_j)/4\): **when the rival raises price by 1, I raise by 0.25** — the *same* direction, the opposite of Cournot. That sign is the star of part ③. The symmetric equilibrium solves \(P = (120 + P)/4\), so **\(P = 40\), each firm sells 60 and earns 1800.** The same two firms, now differentiated, go from zero profit to 1800 — **that gap is what “positioning” is worth** ([[strategy-frameworks|Stage 11.5]]).

**Route three: repeated interaction ([[folk-theorem|Stage 3.1]], [[collusion-cartels|Stage 3.4]]).** Whatever a price cut steals today is taken back tomorrow. The paradox is a one-shot result; in infinitely repeated price competition, a tacit agreement to hold the monopoly price survives as long as \(\delta \ge 1 - 1/n\) (one half for two firms). Real rivals meet again every quarter.

**Route four: search costs (Diamond 1971).** Peter Diamond proved a paradox stranger than Bertrand's: **if comparing prices costs even one cent, the unique equilibrium has every shop charging the monopoly price.** If all shops charge \(P\) and I raise mine by half a cent, a customer already in my shop finds that switching costs a full cent and stays; every shop wants to raise a little, and the only stopping point is the monopoly price. Bertrand says “a little competition is enough”; Diamond says “a little friction is enough.” Comparison sites push friction toward zero; “complex bundles” push it back up ([[behavioral-pricing|Stage 17.5]]).

### ③ Stackelberg 1934: the value of commitment, first vs second movers, strategic substitutes vs complements

Stackelberg changed the timing: firm 1 chooses its quantity first and **cannot take it back**; firm 2 observes \(q_1\) and then chooses. By the backward induction of [[sequential-games|Stage 1.5]], the follower's best response is still \(q_2 = (90 - q_1)/2\); the leader **knows** this and substitutes it into its own profit:

$$
\begin{aligned}
&\pi_1 = \bigl(90 - q_1 - (90 - q_1)/2\bigr)\cdot q_1 = (90 - q_1)\cdot q_1/2\\
&\text{Differentiate: } (90 - 2q_1)/2 = 0 \;\Rightarrow\; q_1 = 45,\\
&\qquad q_2 = 22.5,\ Q = 67.5,\ P = 32.5\\
&\pi_1 = 22.5 \times 45 = 1012.5,\quad \pi_2 = 22.5 \times 22.5 = 506.25
\end{aligned}
$$

Compare with Cournot's (900, 900): **the leader earns 112.5 more, the follower 393.75 less, industry profit falls from 1800 to 1518.75, and consumers gain** (price \(40 \to 32.5\)). The leader produces exactly the monopoly quantity, 45, and leaves the follower the scraps. This is **first-mover advantage** — not magic, but the leader's choice **changing the follower's best response.**

<figure><svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><defs><marker id="arrowOligoEn" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 Z" fill="var(--muted)"/></marker></defs><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Cournot reaction curves and the Stackelberg leader's choice</text><line x1="70" y1="280" x2="600" y2="280" stroke="var(--line)" stroke-width="1.5"/><line x1="70" y1="280" x2="70" y2="36" stroke="var(--line)" stroke-width="1.5"/><text x="600" y="300" text-anchor="end" font-size="11" fill="var(--muted)">q₁ (firm 1's output) →</text><text x="44" y="60" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 44 60)">q₂ →</text><text x="243" y="296" text-anchor="middle" font-size="10" fill="var(--muted)">30</text><text x="330" y="296" text-anchor="middle" font-size="10" fill="var(--muted)">45</text><text x="590" y="296" text-anchor="middle" font-size="10" fill="var(--muted)">90</text><text x="62" y="204" text-anchor="end" font-size="10" fill="var(--muted)">30</text><text x="62" y="164" text-anchor="end" font-size="10" fill="var(--muted)">45</text><text x="62" y="44" text-anchor="end" font-size="10" fill="var(--muted)">90</text><line x1="70" y1="160" x2="590" y2="280" stroke="var(--blue)" stroke-width="2.2"/><text x="395" y="222" font-size="10.5" fill="var(--blue)">Firm 2's best response q₂ = 45 − q₁/2</text><line x1="330" y1="280" x2="70" y2="40" stroke="var(--orange)" stroke-width="2.2"/><text x="140" y="80" font-size="10.5" fill="var(--orange-ink)">Firm 1's best response q₁ = 45 − q₂/2</text><polyline points="214.4,214.7 243.3,210 272.2,210.5 301.1,214.1 330,220 387.8,235.7 445.6,254.9 503.3,276" fill="none" stroke="var(--green)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="395" y="190" font-size="10.5" fill="var(--green)">Leader's isoprofit π₁ = 1012.5</text><polyline points="70,160 200,160 200,190 232.5,190 232.5,197.5 240,197.5" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3" marker-end="url(#arrowOligoEn)"/><text x="205" y="150" font-size="9.5" fill="var(--muted)">alternating best responses converge</text><circle cx="243.3" cy="200" r="8" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2.5"/><text x="256" y="186" font-size="11.5" font-weight="700" fill="var(--ink)">Cournot equilibrium (30, 30)</text><circle cx="330" cy="220" r="8" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2.5"/><text x="342" y="212" font-size="11.5" font-weight="700" fill="var(--ink)">Stackelberg (45, 22.5)</text><circle cx="200" cy="220" r="6" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="100" y="243" font-size="10.5" fill="var(--red)">Cartel (22.5, 22.5)</text></svg><figcaption>P = 100 − Q, c = 10. Both reaction curves slope down (strategic substitutes); their crossing (30, 30) is the Cournot equilibrium and the grey staircase is the path of alternating best responses converging to it. The Stackelberg leader picks the point on firm 2's curve where its own isoprofit is highest, (45, 22.5). The cartel point (22.5, 22.5) lies below both curves: each firm wants to deviate from it.</figcaption></figure>

**Two preconditions for commitment**: observability and irreversibility. If firm 2 cannot see \(q_1\), or firm 1 can quietly cut output afterwards, “I have already produced 45” is the cheap talk of [[cheap-talk|Stage 4.4]] and the equilibrium slides back to Cournot. Real Stackelberg commitments are therefore **sunk costs**: a plant already built, a contract already signed. The entry-deterrence lesson of [[entry-deterrence|Stage 11.2]] is built entirely on this point.

Now the twist. Put “move first” into **differentiated price competition** (\(Q_i = 100 - 2P_i + P_j\)). The follower's best response is \(P_2 = (120 + P_1)/4\); the leader substitutes and maximizes, getting \(P_1 \approx 42.1\), \(P_2 \approx 40.5\), and profits of **roughly 1808 for the leader and 1865 for the follower** — the follower earns *more* (against 1800 each under simultaneous pricing). The leader raises price hoping to pull the rival up; the follower matches only partway, stays slightly cheaper, and steals customers. **In price competition the second mover has the advantage** — which is why in differentiated markets nobody wants to publish the first price list.

Behind these opposite conclusions lies **the single most useful classification in competitive strategy** — Jeremy Bulow, John Geanakoplos and Paul Klemperer's 1985 distinction between **strategic substitutes and strategic complements**:

- **Strategic substitutes**: the rival does more, my best response is to do less (Cournot quantities; downward-sloping reaction curves). **Toughness pays** — push harder and the rival gives ground.
- **Strategic complements**: the rival does more, my best response is to do more (Bertrand prices; upward-sloping curves). **Toughness backfires** — cut price and the rival cuts too.

Drew Fudenberg and Jean Tirole (1984) turned this into a four-cell “zoo” answering “should an incumbent invest more in the face of entry?”:

- **Top Dog**: substitutes, and investment makes you tougher → over-invest. A Cournot incumbent expands capacity ahead of entry, forcing the entrant to come in small ([[entry-deterrence|Stage 11.2]]).
- **Lean and Hungry Look**: substitutes, but investment makes you softer → under-invest. If investment only saddles you with fixed costs that make you fear a price war, spending less looks more menacing.
- **Fat Cat**: complements, and investment makes you softer → over-invest. In a differentiated market, build a loyal base through brand; your optimal price rises, the rival's rises with it.
- **Puppy Dog**: complements, and investment makes you tougher → under-invest. Enter a price-competition market deliberately small, so the incumbent sees no reason for a price war.

**The same action — expanding capacity, say — is a good card in an industry that fights over quantity and a bad card in one that fights over price.** Know which you are in before acting tough.

### ④ One table for three models: monopoly, Cournot, Bertrand — and where real industries sit

Put every result into the same market (\(P = 100 - Q\), \(c = 10\)) and add two welfare measures: consumer surplus \(\text{CS} = (100 - P)\cdot Q/2\) and deadweight loss \(\text{DWL} = (P - 10)\cdot(90 - Q)/2\), the loss relative to perfect competition (total welfare 4050).

<table class="pm"><tr><th>Market structure</th><th>Total Q</th><th>Price P</th><th>Industry profit</th><th>Consumer surplus</th><th>Deadweight loss</th><th>HHI</th></tr><tr><th>Monopoly / perfect cartel</th><td>45</td><td>55</td><td>2025</td><td>1012.5</td><td>1012.5</td><td>1.00</td></tr><tr><th>Cournot duopoly</th><td>60</td><td>40</td><td>1800</td><td>1800</td><td>450</td><td>0.50</td></tr><tr><th>Stackelberg (1 leader, 1 follower)</th><td>67.5</td><td>32.5</td><td>1518.75</td><td>2278.1</td><td>253.1</td><td>0.56</td></tr><tr><th>Cournot, n = 5</th><td>75</td><td>25</td><td>1125</td><td>2812.5</td><td>112.5</td><td>0.20</td></tr><tr><th class="hl">Bertrand (homogeneous), n ≥ 2</th><td class="hl">90</td><td class="hl">10</td><td class="hl">0</td><td class="hl">4050</td><td class="hl">0</td><td class="hl">0.50</td></tr><tr><th>Perfect competition</th><td>90</td><td>10</td><td>0</td><td>4050</td><td>0</td><td>≈0</td></tr></table>

In every row, profit + consumer surplus + deadweight loss = 4050: three slices of one pie. **First**, monopoly to Cournot duopoly cuts industry profit by only 11% but raises consumer surplus by 78%. **Second**, Stackelberg's industry profit is *below* Cournot's: the leader's toughness is carved out of the follower and of total profit; consumers are the accidental winners. **Third**, homogeneous Bertrand sits on the same row as perfect competition yet has an HHI of 0.5 — **high concentration is not the same as market power.**

So **where do real industries sit?** Since the 1980s the “New Empirical Industrial Organization” (NEIO; Timothy Bresnahan's 1989 survey is the standard reference) has refused to *assume* which model firms play and instead **estimates** a conduct parameter from price, cost and demand data: 0 is Bertrand/perfect competition, intermediate values are Cournot-like, 1 is a cartel. Roughly:

- **Airlines, retail gasoline, packaged goods**: differentiated products (schedules, locations, brands), price is the weapon — **differentiated Bertrand**, with the markup coming from \(t\), not capacity.
- **Cement, steel, bulk chemicals**: homogeneous products, capacity is the long-run decision — **Cournot** (capacity first, price later). Cement merger reviews are almost entirely Cournot-style HHI-and-markup analyses.
- **A few unusually stable industries** (OPEC in some years): conduct near 1, the tacit collusion of [[collusion-cartels|Stage 3.4]] — a time dimension layered on the static models: the static model says where you land when retaliation comes; the repeated game decides whether you can hold above it.

Three rulers, three questions: **do firms fight over capacity or price? How differentiated are the products? How often do they meet again?**

### ⑤ Founder arithmetic: entry, capacity commitment, differentiation, algorithms and platforms

**Entering a Cournot market: how much does the incumbent lose?** \(\pi^{*} = (a - c)^{2}/(b(n + 1)^{2})\): with \(n = 2\) each firm earns 900; with \(n = 3\), 506.25 — **a 44% drop**; with \(n = 4\), 324, another 36%. So incumbents spend heavily to keep a third firm out ([[entry-deterrence|Stage 11.2]]). As the entrant, the number to compute is not “1800 split three ways” but “after I enter, industry profit becomes 1518.75, I get 506.25, minus entry cost.” If entry requires 600 of sunk cost, the deal is negative — however profitable the industry looks from outside.

**Capacity as commitment: Stackelberg logic.** A startup fresh from a large round announces “45 units of capacity within three years.” It is trying to be the leader. This works under two conditions: the rival believes you will really build (signed equipment orders, a plant under construction), and once built you cannot undo it (specialized assets). If both hold, the rival shrinks to 22.5 and you earn 1012.5 instead of 900. If not, the announcement is cheap talk; the rival builds 30 anyway, total output is 75, price is 25, and your profit is \((25 - 10) \times 45 = 675\) — **less than honest Cournot.** A commitment's value comes precisely from its irreversibility.

**Differentiation: the honest way out of Bertrand.** Two SaaS products, both with cost 10, and demand \(Q_i = 100 - (2 + d)\cdot P_i + d\cdot P_j\), where \(d\) is the **degree of substitutability**: \(d = 0\) means unrelated products, \(d \to \infty\) is the Bertrand paradox; written this way, \(d\) governs only how customers flow between the firms, not the size of the market. The best response is \(P_i = (120 + 10d + d\cdot P_j)/(2(2 + d))\), and the symmetric equilibrium is:

$$
\begin{aligned}
&P^{*} = 10 + 80/(4 + d)\\
&d = 0:\ P = 30,\ \text{each sells } 40,\ \text{profit } 800;\\
&d = 1:\ P = 26,\ \text{profit } 768;\\
&d = 4:\ P = 20,\ \text{profit } 600;\\
&d \to \infty:\ P \to 10,\ \text{profit} \to 0
\end{aligned}
$$

Differentiation does not earn by enlarging the market (at symmetric prices each firm always sells \(100 - 2P\)); it earns by **making price cuts fail to steal customers**. A real pricing decision: your rival charges 30 and \(d = 1\) — what should you charge? The best response gives \((130 + 30)/6 \approx 26.7\) — a little below the rival, nowhere near cost. And **what is an investment in differentiation worth?** If brand, community and proprietary integrations push \(d\) from 4 down to 1, the equilibrium price rises from 20 to 26 and annual profit from 600 to 768: **the extra 168 per year is the ceiling on that investment's return.** Price discrimination ([[price-discrimination|Stage 11.3]]) is the next step: once customers differ in how they value the two products, you can charge them different prices.

**Algorithmic pricing: Bertrand turning into tacit collusion.** When both firms hand pricing to algorithms that respond minute by minute, one-shot Bertrand becomes a very high-frequency repeated game — \(\delta\) near 1, retaliation nearly instant. Calvano, Calzolari, Denicolò and Pastorello (2020) found that independently learning algorithms converge on their own to prices above Bertrand, punish a rival's cut briefly, and return — the folk theorem at work ([[folk-theorem|Stage 3.1]]). A founder building pricing tools may be pushing customers' industries toward tacit collusion ([[dynamic-pricing|Stage 17.2]]); an entrant besieged by algorithms should know the “price war” may be a temporary algorithmic punishment ([[ai-agents-players|Stage 19.1]]).

**Platform competition: the “quantity” is a subsidy.** Ride-hailing platforms fight over drivers and delivery platforms over restaurants by choosing **subsidy levels**. Subsidies are strategic substitutes (the more the rival subsidizes, the lower my marginal return), so a first mover's huge subsidy has Stackelberg value — if the rival believes you can keep burning. [[platform-competition|Stage 11.4]] makes this rigorous with the Rochet–Tirole model of two-sided markets.

These examples describe business decisions as frameworks and historical cases; they are not investment or legal advice.

### ⑥ Honest limits: what these models say and what they don't

First, the case for the models. With one demand curve, one cost and one rule, they derive **testable** relationships among price, profit, welfare and concentration (\(\text{Lerner index} = \text{HHI}/\varepsilon\)), and a hundred and eighty years on they remain the default language of merger review and the strategy classroom — not out of inertia, but because they work. Still, five limits:

**They are static.** Real firms adjust prices, capacity, product lines and advertising at once, knowing they meet again tomorrow. Each model is one cross-section: Cournot the long-run capacity game, Bertrand the short-run price game, Stackelberg a one-off commitment. Stringing them together is the job of repeated games ([[folk-theorem|Stage 3.1]]) and dynamic oligopoly, where conclusions are far less clean.

**They are symmetric.** With unequal costs the low-cost firm gets the larger Cournot share (\(q_i = (a - 2c_i + c_j)/(3b)\)), but **the models never explain why one firm's cost is lower** — that belongs to the evolutionary selection of [[evolutionary-games|Stage 3.5]] and the theory of the firm in [[theory-of-firm|Stage 10.4]].

**Cournot's “quantity” is an alias.** No company dumps output on the market and waits for a price. Cournot stands because of Kreps–Scheinkman: it describes the long-run outcome of price competition under capacity constraints. Where capacity adjusts instantly (software), differentiated Bertrand fits better.

**Conduct is estimated, not assumed.** NEIO results rest on estimates of demand and cost, neither easy to observe, and researchers can reach quite different conclusions about the same industry. “Airlines are Bertrand” should be read as “closer to,” not “are.”

**They say nothing about who wins.** Every firm is anonymous; the equilibrium only says where \(n\) symmetric firms land. Who gets in, who pushes whom out, who drives cost or \(d\) down — the questions founders care about — belong to [[entry-deterrence|Stage 11.2]] (entry deterrence), [[strategy-frameworks|Stage 11.5]] (strategy frameworks) and [[evolutionary-games|Stage 3.5]] (evolutionary selection). The models hand you the board and the rules, not the winning line.

A closing echo of [[does-anyone-play-nash|Stage 13.1]]: in laboratory Cournot duopolies, outputs usually land near equilibrium but drift toward collusion with many repetitions and toward competition with more than four players. Treat the model as an anchor, not a GPS.

## @analogy
A night market has two kebab stalls selling identical skewers that cost 1 each to make.

**Cournot is “stock up in the afternoon.”** Each owner decides at home how many skewers to prepare; unsold ones are thrown away, and the total on the two grills sets tonight's price. Wang thinks: Li will probably bring 300, so how many should I? Each extra skewer sells but knocks a little off the price of every skewer. He works out that 300 is best — and Li reasons the same way. The price settles in the middle and each earns a decent profit. That is the Cournot equilibrium: **neither wants to bring one skewer more or less given what the other brings.**

**Bertrand is “shout your price.”** Both bring plenty; whoever shouts the lower price gets every customer. Wang shouts 5, Li shouts 4.90, Wang shouts 4.80… they stop at 1 — a penny lower loses money, a penny higher loses every customer. Two stalls, zero profit: the Bertrand paradox. A real night market does not end this way, because Li cannot grill that many (capacity); Wang sells lamb and Li chicken wings (differentiation); both are back tomorrow (repeated game); and customers won't walk to the far end of the street to compare (search costs). **Every one of those “becauses” is a reason the two of them make money.**

**Stackelberg is “first to set up.”** Wang has 450 skewers grilled and on display by noon. Li looks, realizes that adding 300 would crash the price, and brings only 225. Wang earns more than under Cournot; Li half as much. But the trick requires that Li can **see** the 450 and that Wang **cannot take them back** (grilled meat does not go back in the fridge). If Wang merely says “I'm doing 450 tonight,” Li brings 300 as usual.

Three rules for the night market, three models. Does your industry fight over capacity or price? Can your product be told apart? Will you be back tomorrow? Every founder should ask those three questions once a year.

## @misconceptions
- **“Bertrand proves two firms equal perfect competition, so duopolies don't need antitrust scrutiny.”** — The paradox is a warning, not a description. Real duopolists almost never earn zero, because capacity is limited, products differ, interaction repeats and search is costly. Kreps and Scheinkman (1983) showed that once firms choose capacity before price, the outcome returns to Cournot — well above cost. Homogeneous Bertrand is an extreme benchmark, not a portrait of duopoly.
- **“Moving first is always an advantage.”** — Only under strategic substitutes (Cournot quantities). In differentiated price competition (strategic complements) the leader prices at 42.1, the follower at 40.5, and the follower's profit of roughly 1865 exceeds the leader's roughly 1808 — the follower undercuts slightly and steals customers. Whether moving first helps depends on whether the rival's reaction curve slopes down or up; that is the whole point of Bulow, Geanakoplos and Klemperer (1985).
- **“Cournot is unrealistic because firms obviously set prices, not quantities.”** — Read Cournot's “quantity” as **capacity**. In the two-stage game where firms choose capacity first and then compete in prices, the equilibrium is exactly Cournot (Kreps–Scheinkman). For cement, steel and chips, where capacity is everything, Cournot is the right long-run model; where capacity adjusts instantly (software), differentiated Bertrand fits better.
- **“High concentration (high HHI) means high prices.”** — A homogeneous Bertrand duopoly has \(\text{HHI} = 0.5\) and price equal to cost. The formula \(\text{Lerner index} = \text{HHI}/\varepsilon\) holds only under Cournot conduct. Concentration is a clue to market power, not proof of it — which is why modern antitrust analysis estimates how firms actually behave instead of reading shares alone.
- **“The Stackelberg leader wins because it is smarter or bigger.”** — The two firms are identical. The leader wins for one reason only: its output is **seen first and cannot be reversed.** If it could adjust after observing the follower, or if the follower could not observe it, the equilibrium collapses back to Cournot's (30, 30). The value of commitment comes from irreversibility, not from intelligence or size — the same conclusion as [[chicken-commitment|Stage 2.3]].

## @quiz
1. Inverse demand is \(P = 100 - Q\) and every firm has unit cost 10. Three firms compete à la Cournot. What is the equilibrium price?
   - [ ] 40
   - [ ] 25
   - [x] 32.5
   - [ ] 55
   > With \(n\) symmetric Cournot firms, \(P^{*} = (a + nc)/(n + 1) = (100 + 30)/4 = \mathbf{32.5}\). Each firm produces \((100 - 10)/(1 \times 4) = 22.5\), for total output 67.5. Compare: 40 with \(n = 2\), 25 with \(n = 5\), 55 with \(n = 1\).

2. Two firms sell an identical product at cost 10, name prices simultaneously, all consumers buy from the cheaper firm, and capacity is unlimited. What is the Nash equilibrium price?
   - [x] 10 (equal to cost)
   - [ ] 40
   - [ ] 55
   - [ ] There is no equilibrium
   > Any symmetric price above 10 can be broken by a one-cent cut that captures the whole market; any price below 10 loses money. The unique equilibrium is **\(P = c = 10\)** with zero profit — the Bertrand paradox. Capacity limits, differentiation, repetition or search costs each restore a price above cost.

3. In the Stackelberg model (\(P = 100 - Q\), \(c = 10\)) the leader chooses output first and the follower responds. The leader's and follower's outputs are:
   - [ ] 30 and 30
   - [ ] 45 and 45
   - [ ] 22.5 and 45
   - [x] 45 and 22.5
   > The follower's best response is \(q_2 = (90 - q_1)/2\). The leader substitutes it into its profit, \(\pi_1 = (90 - q_1)q_1/2\), and maximizes to get **\(q_1 = 45\)** (exactly the monopoly quantity), so **\(q_2 = 22.5\)**, \(P = 32.5\), \(\pi_1 = 1012.5 > \pi_2 = 506.25\).

4. In differentiated price competition, when one firm raises its price the rival's best response is usually to raise its own. This situation is called:
   - [ ] Strategic substitutes — the first mover has the advantage
   - [x] Strategic complements — the second mover tends to gain
   - [ ] Strategic substitutes — the second mover has the advantage
   - [ ] Strategic complements — the first mover always wins
   > Upward-sloping reaction curves (the rival does more, I do more) define **strategic complements** (Bulow, Geanakoplos & Klemperer 1985). When a price leader raises its price, the follower matches only partway and stays slightly cheaper, stealing customers — in this lesson's example the follower earns roughly 1865 against the leader's roughly 1808. Strategic substitutes (Cournot) are where moving first pays.

5. A startup wants to enter a Cournot market (\(P = 100 - Q\), \(c = 10\)) with two symmetric incumbents. After entry, each firm's profit and the incumbents' profit decline are roughly:
   - [ ] 900 each; incumbents unaffected
   - [x] 506.25 each; incumbents' profit falls about 44%
   - [ ] 600 each; incumbents' profit falls about 33%
   - [ ] 324 each; incumbents' profit falls about 64%
   > \(\pi^{*} = (a - c)^{2}/(b(n + 1)^{2})\): with \(n = 2\), \(8100/9 = 900\); with \(n = 3\), \(8100/16 = \mathbf{506.25}\), a decline of \((900 - 506.25)/900 \approx \mathbf{44\%}\). That is why incumbents fight a third entrant so hard ([[entry-deterrence|Stage 11.2]]) — and why the entrant should weigh its 506.25 against the sunk cost of entering.

## @further
- [Jean Tirole, The Theory of Industrial Organization (MIT Press, 1988) — the standard graduate text; chapter 5 covers Cournot and Bertrand, chapter 8 commitment and the four-cell taxonomy](https://mitpress.mit.edu/9780262200714/the-theory-of-industrial-organization/)
- [Nobel Prize 2014: Jean Tirole — “for his analysis of market power and regulation,” with an accessible popular-science background](https://www.nobelprize.org/prizes/economic-sciences/2014/summary/)
- [Harold Hotelling (1929), “Stability in Competition,” Economic Journal — the linear city and the original model of differentiated competition](https://www.jstor.org/stable/2224214)
- [David Kreps & José Scheinkman (1983), “Quantity Precommitment and Bertrand Competition Yield Cournot Outcomes,” Bell Journal of Economics — the paper that reconciles Cournot and Bertrand](https://www.jstor.org/stable/3003636)
- [Calvano, Calzolari, Denicolò & Pastorello (2020), “Artificial Intelligence, Algorithmic Pricing, and Collusion,” AER — algorithms turning Bertrand into tacit collusion](https://www.aeaweb.org/articles?id=10.1257/aer.20190623)
