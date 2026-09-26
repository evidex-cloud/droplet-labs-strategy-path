---
id: entry-deterrence
prereqs: oligopoly-models, chicken-commitment, reputation
demo: entry-game-lab
---

# Entry Deterrence: Sunk Costs, Excess Capacity & Limit Pricing

## @hook
An incumbent tells a would-be entrant, “Come in and I'll start a price war.” When does that sentence mean anything? [[sequential-games|Stage 1.5]] already gave the test: **a threat is credible only if fighting is actually the incumbent's best move after entry has happened**. And only one thing makes fighting optimal ex post — **money you have already spent and cannot get back**: the extra plant, the long-term contracts, the brand and the network you sank. Dixit showed in 1980, with a single kinked best-response curve, that sunk capacity can push the incumbent's equilibrium output from 24 to 38, keep out an entrant who would otherwise have earned 287, and cost the incumbent only 4 — and that if the capacity can be undone (a sunk share of zero), the same threat evaporates. This lesson strings entry deterrence, limit pricing, predatory pricing, judo strategy and the antitrust cost tests on one thread: **commitment lives in what you cannot undo.**

## @intuition
Imagine you run the only bakery in town: 36 cakes a day at a margin of 36 each, a daily profit of 1,296. A younger baker wants to open across the street. You announce: “Open, and I'll cut my price to cost.” Should she believe you?

[[sequential-games|Stage 1.5]] gave the method: **stand at the node after she has opened and ask what you would actually do.** By then she has signed her lease. Slash prices and you both lose money; hold them and you share the market and still profit. The rational you picks the second. She knows this, so your threat is empty — the textbook **empty threat** of backward induction. Schelling ([[chicken-commitment|Stage 2.3]]) said it decades ago: a threat is worth exactly as much as the rope tied around your own hands, not the volume at which you shout it.

This lesson is about every form that rope takes in industrial competition. In 1956 Joe Bain listed three barriers to entry — scale economies, product differentiation, absolute cost advantages — and proposed **limit pricing**: keep the price low enough that entry looks unprofitable. The idea reigned for twenty years, until game theorists asked: why should an entrant believe the incumbent will still hold that price **after** entry? A pre-entry price is a poster on a wall. What changes post-entry behavior is **investment sunk before entry**.

In 1980 Avinash Dixit turned that intuition into a model. The incumbent builds capacity ahead of time at 24 per unit, money that cannot be recovered; once built, each unit of output costs only 4 more to run. So when the entrant arrives, the incumbent's marginal cost inside its capacity is 4 while the entrant pays 28 per unit. **In Cournot competition the low-cost firm produces more** ([[oligopoly-models|Stage 11.1]]), so the incumbent will genuinely produce more after entry, and the slice left for the entrant genuinely shrinks. The threat is **written into the cost curve**. Dixit's answer has three regions: entry is unprofitable anyway (**blockaded**), a little extra capacity keeps the entrant out (**deterred**), or nothing credible works and the incumbent shares the market (**accommodated**). We will compute each boundary and meet a counter-intuitive result on the way: in Dixit's linear model the incumbent **never holds idle capacity** — deterrence works through the output it will really produce.

Over the next thirty years that logic grew into a toolkit of strategic moves — capacity, R&D, long-term contracts, brand proliferation, exclusive dealing, tying — which Fudenberg and Tirole sorted in 1984 into a 2×2 table with memorable names: top dog, puppy dog, lean and hungry, fat cat. Further down lies the most contested topic: **predatory pricing**. The Chicago school says predation is irrational; reputation theory and the theory of financial constraints reply that across many markets and periods, against entrants who depend on outside financing, losing once can pay. The law's answer — the Areeda–Turner cost test and the Supreme Court's recoupment requirement — is here too.

For founders this lesson is two mirrors. As the entrant, learn to read the incumbent's threats: is there sunk capacity, a signed contract, a reputation behind them — or are they [[cheap-talk|Stage 4.4]] cheap talk? Learn **judo strategy** too: be deliberately small and unthreatening, so the incumbent's own arithmetic says accommodate. As the incumbent, weigh the cost of deterring against the loss from accommodating, and avoid over-investing against rivals who were never coming. In the platform era, free tiers are limit pricing ([[platform-competition|Stage 11.4]]), data moats are raising rivals' costs, and AI-model price wars are the predation debate in new clothes ([[founder-strategy-ai|Stage 19.6]]).

**In this lesson we break it into six pieces:**

- **① Back to the entry game: empty threats, Bain's barriers and the critique of limit pricing**
- **② Dixit 1980: capacity as commitment and the kinked best-response curve**
- **③ The toolkit of strategic moves: top dogs, puppy dogs, lean-and-hungry looks and fat cats**
- **④ Predation and reputation: the Chicago critique, the long purse and the legal tests**
- **⑤ Founder arithmetic: reading threats, judo strategy, and not over-investing against ghosts**
- **⑥ Honest limits: efficiency or exclusion?**

## @mechanics
### ① Back to the entry game: empty threats, Bain's barriers and the critique of limit pricing

Redraw the tree from [[sequential-games|Stage 1.5]]. The entrant moves first: enter or stay out; if she enters, the incumbent fights or accommodates. Typical numbers: no entry, a monopoly worth 1,296; entry then accommodation, 648 for the incumbent and 35 for the entrant net of set-up cost; entry then a fight, 300 and −200.

Work backward. Entry has happened; the incumbent compares 648 with 300 and accommodates. The entrant foresees this, compares 35 with 0, and enters. The subgame perfect equilibrium is (Enter, Accommodate). “Come in and I'll fight” is **never carried out on the equilibrium path**, so it changes nothing.

Joe Bain's *Barriers to New Competition* (1956) had no game trees, but his three barriers — **scale economies** (the entrant must be large to spread its costs, and being large depresses the price), **product differentiation** (loyalty to the old brand) and **absolute cost advantages** (patents, captive inputs, learning curves) — all change the numbers in the “after entry” cell. Bain, Paolo Sylos-Labini and Franco Modigliani's 1958 synthesis proposed **limit pricing**: the incumbent holds exactly the output at which an entrant's sums come out negative, the entrant assumes the incumbent will **keep producing that output** after entry (the Sylos postulate), and stays out.

James Friedman's 1979 critique needs one sentence: why should the Sylos postulate hold? Pre-entry output can be changed at any moment; once the entrant is in, the incumbent re-optimizes to its Cournot best response, not its old output. **A pre-entry price is not a commitment.** Limit pricing can be rescued in only two ways:

- **Asymmetric information.** Milgrom and Roberts, “Limit Pricing and Entry under Incomplete Information” (Econometrica, 1982), let the incumbent be high- or low-cost, with the entrant unsure which. The low-cost incumbent charges a price so low that a high-cost type could not afford to imitate it — a **signal** in the sense of [[signaling-lemons|Stage 4.2]]'s separating equilibrium. The low price loses money before entry; only a genuinely low-cost firm can afford the loss, which is the cost of the signal.
- **Real commitment.** Sink something in advance so that producing more after entry is **genuinely optimal ex post**. That is Dixit's road and the spine of this lesson.

### ② Dixit 1980: capacity as commitment and the kinked best-response curve

Dixit's “The Role of Investment in Entry-Deterrence” (Economic Journal, 1980) did one thing: it separated capacity, a **sunk capital stock chosen in advance**, from output, chosen later. The set-up (one set of numbers for the whole lesson; the demo lets you drag them):

- Market demand \(P = 100 - Q\), where \(Q\) is combined output.
- Each unit of output needs one unit of capacity. Capacity costs \(r = 24\) per unit and is **sunk**. Running a unit through the plant costs \(w = 4\). Total unit cost \(c = r + w = 28\).
- The entrant has the same technology plus a one-off entry cost \(F\) (premises, licences, hiring).
- Timing: the incumbent builds \(K\); the entrant observes \(K\) and decides; if she enters, the two compete in Cournot quantities. Inside \(K\) the incumbent's extra unit costs 4; beyond \(K\) it must build more, at 28 per unit.

**Without sunk capacity** (capacity that can be bought and returned at will) both firms face a marginal cost of 28, and [[oligopoly-models|Stage 11.1]]'s standard Cournot applies: \(q_1 = q_2 = (100 - 28)/3 = 24\), price 52, each earning \(24 \times 24 = 576\). The entrant nets \(576 - F = 287\) at \(F = 289\). She enters.

**With sunk capacity** the incumbent's best-response curve acquires a kink. Given the entrant's output \(q_2\):

$$
\begin{aligned}
&\text{Output at or below } K\text{: marginal cost 4, best response}\\
&\qquad q_1 = \frac{100 - 4 - q_2}{2} = \frac{96 - q_2}{2}\\
&\text{Output above } K\text{: marginal cost 28, best response } q_1 = \frac{72 - q_2}{2}\\
&\text{Between the two lines, output equals } K \text{ exactly:}\\
&\qquad\text{the incumbent runs its plant full but does not expand}
\end{aligned}
$$

In words: if the cheap-cost response \((96 - q_2)/2\) does not exceed \(K\), produce that; if the expensive-cost response \((72 - q_2)/2\) exceeds \(K\), expand to that; in between, output is pinned at \(K\). The entrant's best response is always \(q_2 = (72 - q_1)/2\).

Now ask: over what range can the incumbent *commit* its equilibrium output? The lower end is the no-commitment Cournot output 24 — any \(K\) below 24 is pointless, because ex post the incumbent expands to 24 anyway. The upper end is the **Cournot output at the cheap marginal cost**: \(q_1 = (100 - 2 \times 4 + 28)/3 = 40\) (with \(q_2 = 16\)). Capacity beyond 40 is equally pointless: even if the plant were free, when the entrant produces 16 the incumbent at marginal cost 4 only wants 40. So the **commitment range is \(K \in [24, 40]\)**, of width \(2r/3 = 16\). The larger the sunk share \(r\), the wider the range; at \(r = 0\) it collapses to a point. **Commitment power is proportional to the money you have sunk.**

<figure><svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Dixit: sunk capacity K = 38 pushes the incumbent's best response outward</text><line x1="60" y1="280" x2="610" y2="280" stroke="var(--line)" stroke-width="1.5"/><line x1="60" y1="280" x2="60" y2="30" stroke="var(--line)" stroke-width="1.5"/><text x="610" y="300" text-anchor="end" font-size="11" fill="var(--muted)">incumbent output q₁ →</text><text x="40" y="34" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 40 34)">entrant q₂ →</text><text x="222" y="296" text-anchor="middle" font-size="10.5" fill="var(--muted)">24</text><text x="303" y="296" text-anchor="middle" font-size="10.5" fill="var(--muted)">36</text><text x="330" y="296" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)" font-weight="700">K=38</text><text x="546" y="296" text-anchor="middle" font-size="10.5" fill="var(--muted)">72</text><text x="52" y="103" text-anchor="end" font-size="10.5" fill="var(--muted)">36</text><text x="52" y="163" text-anchor="end" font-size="10.5" fill="var(--muted)">24</text><text x="52" y="198" text-anchor="end" font-size="10.5" fill="var(--muted)">17</text><rect x="316.5" y="30" width="229.5" height="250" fill="var(--red-soft)" opacity="0.45"/><text x="470" y="60" text-anchor="middle" font-size="10.5" fill="var(--red)">entrant's net profit &lt; 0 when q₁ &gt; 38 (F = 289)</text><line x1="60" y1="100" x2="546" y2="280" stroke="var(--blue)" stroke-width="2.5"/><text x="380" y="207" text-anchor="start" font-size="11" fill="var(--blue)">entrant's best response q₂ = (72 − q₁)/2</text><line x1="303" y1="280" x2="134" y2="30" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="70" y="236" text-anchor="start" font-size="10.5" fill="var(--muted)">nothing sunk: q₁ = (72 − q₂)/2</text><polyline points="316.5,280 316.5,180 215,30" fill="none" stroke="var(--orange)" stroke-width="2.5"/><text x="272" y="110" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">above K: q₁ = (96 − q₂)/2</text><text x="325" y="240" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">inside K marginal cost is 4,</text><text x="325" y="254" text-anchor="start" font-size="10.5" fill="var(--orange-ink)">output pinned at K = 38</text><circle cx="222" cy="160" r="7" fill="var(--surface-2)" stroke="var(--muted)" stroke-width="2"/><text x="212" y="150" text-anchor="end" font-size="11" fill="var(--muted)">no-commitment Cournot (24, 24)</text><circle cx="316.5" cy="195" r="8" fill="var(--orange-soft)" stroke="var(--orange)" stroke-width="2.5"/><text x="330" y="188" text-anchor="start" font-size="11.5" font-weight="700" fill="var(--ink)">with commitment (38, 17): entrant nets 0</text><line x1="222" y1="266" x2="330" y2="266" stroke="var(--green)" stroke-width="3"/><text x="276" y="258" text-anchor="middle" font-size="10" fill="var(--green)">commitment range [24, 40]</text></svg><figcaption>Blue: the entrant's best response. Dashed: the incumbent's best response with nothing sunk, meeting blue at (24, 24). Sunk capacity K = 38 bends the incumbent's curve into the teal kinked line: inside K the marginal cost is only 4, so output is pinned at 38. The equilibrium moves to (38, 17), where the entrant's gross profit 17² = 289 exactly covers her entry cost — she stays out.</figcaption></figure>

**The three regions.** The entrant's net profit after entry depends on \(K\):

$$
\begin{aligned}
&K \in [24, 40]:\; q_2 = \frac{72 - K}{2},\; \text{entrant's net profit } \pi_2 = \left(\frac{72 - K}{2}\right)^{2} - F\\
&K \ge 40:\; \text{the equilibrium is stuck at } (40, 16),\; \pi_2 = 256 - F\\
&\text{Set } \pi_2 = 0\text{: the deterring capacity is } K_d = 72 - 2\sqrt{F}
\end{aligned}
$$

A monopolist ignoring the entrant would pick the monopoly output 36 (\(P = 64\), profit \(36 \times 36 = 1{,}296\)). Hence:

- **Blockaded entry**: \(K_d \le 36\), i.e. \(F \ge 324\). The natural monopoly capacity already keeps the entrant out — **the incumbent need not think about her at all**. With \(F = 400\), an entrant facing \(K = 36\) produces 18, grosses 324, and cannot cover 400.
- **Deterred entry**: \(36 < K_d \le 40\), i.e. \(256 < F < 324\). The incumbent must **over-build a little**. Take \(F = 289\): \(K_d = 72 - 34 = 38\) (strictly, a hair above 38). The incumbent holds 38 units and, as an unchallenged monopolist, uses all of them: output 38, price 62, profit \((62 - 28) \times 38 = 1{,}292\). **The cost of deterrence is \(1{,}296 - 1{,}292 = 4\).** And accommodating? Its best capacity is then \(K_a = 36\) (the Stackelberg leader quantity, which in the linear model happens to equal the monopoly quantity); the entrant produces 18, the price is 46, and the incumbent earns only \((46 - 28) \times 36 = 648\). **Deterring beats accommodating by 644: spend 4 to avoid losing 648.** Whenever deterrence is feasible, it is almost always worth it.
- **Accommodated entry**: \(K_d > 40\), i.e. \(F \le 256\). Entry is so cheap that no credible capacity keeps her out. The incumbent settles for \(K_a = 36\) and shares the market.

**Sunk cost is the whole story.** Set \(r\) to 0 (capacity fully refundable, \(w = 28\)). The commitment range collapses to \(\{24\}\), the equilibrium returns to (24, 24), the \(F = 289\) entrant nets 287 and comes in, and the incumbent falls from 1,292 to 576. Same plant; **whether it can be undone** decides whether it is a commitment or a prop — Schelling's steering wheel ([[chicken-commitment|Stage 2.3]]) in industrial dress.

**Dixit's counter-intuitive result: no idle capacity.** In Spence's 1977 model the incumbent builds capacity it never uses, purely as a threat. Dixit showed that in the linear model this cannot happen: \(K_d \le 40\) is below the 48 an unchallenged monopolist at marginal cost 4 would want, so the plant always runs full ex post. Deterrence works through **the output it will actually produce**, not a factory glinting in the sun. The evidence agrees: Marvin Lieberman's 1987 study of 38 chemical products found almost no capacity built for deterrence. But deterrence itself is real: Goolsbee and Syverson (2008) found that when Southwest Airlines began operating at **both endpoints** of a route — before flying it — incumbents cut fares significantly on that route. **The mere credible threat of entry** changed behavior.

### ③ The toolkit of strategic moves: top dogs, puppy dogs, lean-and-hungry looks and fat cats

Capacity is one commitment among many. Fudenberg and Tirole's 1984 paper “The Fat-Cat Effect, the Puppy-Dog Ploy, and the Lean and Hungry Look” drew a single map. Two questions decide whether to invest more or less:

1. **Does the investment make you tough or soft?** Tough = you compete harder ex post (capacity and cost-cutting R&D make you produce more and price lower). Soft = you compete more gently (a premium brand makes you happier holding a high price).
2. **Is post-entry competition in strategic substitutes or complements?** Cournot quantities are **strategic substitutes**: produce more and your rival's best response is to produce less. Bertrand prices are **strategic complements**: cut price and your rival's best response is to cut too.

For **deterrence** the answer is simple: tough, over-invest (top dog); soft, under-invest (lean and hungry) — let the entrant see that coming in means being fought. For **accommodation** (you cannot keep her out and just want a bigger share), it depends on substitutes versus complements:

<table class="pm"><tr><th></th><th>Strategic substitutes (quantities)</th><th>Strategic complements (prices)</th></tr><tr><th>Investment makes you tough</th><td class="hl">Top dog: over-invest. Dixit's capacity — produce more so the rival produces less</td><td>Puppy dog: under-invest. Cost-cutting R&D makes the rival expect price cuts and cut first — so look harmless</td></tr><tr><th>Investment makes you soft</th><td>Lean and hungry: under-invest. A premium brand makes you want high prices, and the rival expands into the gap</td><td class="hl">Fat cat: over-invest. Advertising makes you content with high prices, the rival raises too — softness pays</td></tr></table>

One case per cell. **Top dog**: Dixit's capacity, or the leading-edge fab built a generation ahead — the heavier the investment, the stronger the urge to run it full. **Puppy dog**: a small cloud provider whose new technology halves its cost; announcing “our costs are half yours” invites the incumbent to cut first, so it penetrates quietly. **Lean and hungry**: a discount airline that refuses to invest in comfort, because comfort would make it want to raise fares. **Fat cat**: Schmalensee's 1978 study of ready-to-eat cereals — Kellogg and a few others launched roughly 80 brands over two decades, filling every shelf niche so no profitable gap remained. Brand proliferation is tough in the deterrence sense and soft in the price sense — real cases often straddle two cells.

A second family is **raising rivals' costs** (Salop and Scheffman, 1983): you need not become tougher, only make the rival softer.

- **Exclusive dealing.** Rasmusen, Ramseyer and Wiley's 1991 “Naked Exclusion”: the incumbent pays enough retailers to sign exclusives that the entrant cannot reach minimum efficient scale. Segal and Whinston (2000): when retailers cannot coordinate, this costs the incumbent **almost nothing**, because each retailer fears the others will sign first.
- **Tying.** Whinston (1990): bundling a monopoly product with a competitive one creates a credible “I will fight” commitment in the competitive market — after tying you **must** be aggressive there, or the monopoly product stops selling too.
- **Switching costs and network effects.** Make moving costly: relearning, lost contacts. [[platform-competition|Stage 11.4]] computes the critical mass under network effects; [[reputation-systems|Stage 17.1]] shows how rating systems become the lock on the door.
- **Long-term contracts, patent thickets, standards control, cornering scarce inputs** (slots, shelf space, talent).

What every tool has in common: **each costs real money that cannot be recovered.** Anything recoverable does not count.

### ④ Predation and reputation: the Chicago critique, the long purse and the legal tests

A price war after entry — **predatory pricing** — is the most disputed topic in deterrence. Both sides in their strongest form:

**The Chicago school (McGee, 1958).** John McGee re-read the Standard Oil trial record and argued there was no evidence Rockefeller drove rivals out with low prices; he mostly bought them. His theoretical argument is stronger still. Predation means **the incumbent loses big money first** (with the larger share, it loses more per price cut). Afterwards it must raise prices to recoup — but the rival's plant still exists and can be restarted, by the rival or by whoever buys it, so recoupment never arrives. **A rational firm does not adopt an irrational strategy**; low prices usually mean a more efficient firm, and punishing low prices punishes competition.

**The game-theoretic reply.** Selten's 1978 chain store paradox ([[reputation|Stage 3.3]]) reaches McGee's conclusion by backward induction: with finitely many markets and complete information, the chain store should accommodate everywhere. But Kreps–Wilson and Milgrom–Roberts, both in 1982, showed that with even **a little** uncertainty about the incumbent's type — an “irrational” fighter, or a very low-cost firm — fighting in early markets builds a **reputation** that keeps later entrants away. Lose once, save ten times. Bolton and Scharfstein (1990) added a second route: if the entrant relies on outside financing, investors who see a first-period loss **cut off funds** — a sensible term for controlling moral hazard ([[moral-hazard|Stage 4.5]]). The price war targets not the rival's plant but **the rival's money** — the “long purse.” Both routes make predation rational across many markets and periods, with asymmetric information and financial constraints.

**Where does the law draw the line?** Areeda and Turner (1975) proposed that a price below **short-run marginal cost** (in practice, average variable cost) be presumed predatory and a price above it lawful, since pricing below variable cost has no efficiency rationale. *Brooke Group v. Brown & Williamson* (1993) added a second hurdle: a **dangerous probability of recouping** the losses. With both in place, U.S. predatory-pricing suits rarely succeed. Much-discussed cases, stated as reported and without a verdict of our own:

- **American Airlines (decided 2001).** The Justice Department alleged that at its Dallas hub American added flights and matched low fares when low-cost carriers entered, then restored fares after they left. The court found American's prices were not below an appropriate measure of cost and ruled for the airline; affirmed on appeal in 2003.
- **Amazon and Quidsi (diapers.com).** Press accounts report that in 2009–2010 Amazon cut diaper prices sharply, reportedly absorbing substantial losses, then acquired Quidsi in 2010 for roughly $545 million. Whether this fits the legal definition of predation remains debated.
- **Ride-hailing subsidy wars** ([[prisoners-dilemma|Stage 2.1]]): several platforms subsidizing at once is more prisoner's dilemma than predation — but each bet its purse was longer.

**Contestable markets (Baumol, Panzar and Willig, 1982)** push the logic to its limit. With **no sunk cost whatsoever**, an entrant can hit and run — come in whenever the incumbent prices above average cost, leave when prices fall — so even a lone firm must price at average cost. **The number of firms does not matter; what matters is how much entry sinks.** Critics (Schwartz and Reynolds, 1983) showed that a sliver of sunk cost, or an incumbent that can re-price instantly, breaks the result — which restates the theme: **sunk cost is the whole game.**

### ⑤ Founder arithmetic: reading threats, judo strategy, and not over-investing against ghosts

**As the entrant: put every threat through a sunk-cost test.** The incumbent says “we'll match any price,” “we'll ship that feature next quarter,” “we'll lock up every channel.” For each, ask: what behind this sentence has already been **spent and cannot be recovered**?

- Built capacity, contracts with minimum volumes, a public price guarantee — **sunk**; the threat is probably credible.
- “We have budget,” “the board cares deeply,” “we could do it any time” — **not sunk**; [[cheap-talk|Stage 4.4]] cheap talk. After entry the incumbent still faces 648 or 300.
- Reputation is a sunk asset. A company that fought price wars in its last five markets has a far more credible threat ([[reputation|Stage 3.3]]'s Bayesian updating). Read its history.

**Judo strategy (Gelman and Salop, 1983): make yourself small so the incumbent prefers to tolerate you.** The incumbent's cost of fighting scales with **its own size** — a price cut applies to all its customers — while its cost of accommodating scales with **your size**. The smaller you are, the less worth fighting. Bakery numbers: the incumbent sells 36 a day at a margin of 36. You enter selling 5 at 58 instead of 64 (6 cheaper).

$$
\begin{aligned}
&\text{Incumbent accommodates: loses } 5 \text{ customers} \times 36 \text{ margin} = 180\\
&\text{Incumbent matches the cut: } 36 \text{ customers} \times 6 \text{ less each} = 216\\
&216 > 180 \;\rightarrow\; \text{the incumbent prefers to accommodate;}\\
&\qquad\text{the critical size is } k^{*} = 216/36 = 6
\end{aligned}
$$

As long as you **credibly commit** to selling fewer than 6 (a capacity cap, a limited run, one niche), the incumbent lets you live. Your profit: \((58 - 28) \times 5 = 150\), minus fixed costs. There sits judo's hard constraint: **your fixed cost must be low**. With \(F = 289\), 150 does not cover it and the judo entrant dies too; \(F = 100\) works. Judo belongs to asset-light teams — which is why so many successful entrants start out deliberately unthreatening: one segment, one feature, one city. The demo's judo panel lets you drag \(k\) and the price cut and watch the incumbent flip from fight to accommodate.

**As the incumbent: two sums, and no over-investing against ghosts.** Cost of deterring (4 in our example) versus loss from accommodating (\(1{,}296 - 648 = 648\)): in the deterrence band the sum overwhelmingly favors deterring. Two traps:

- **The entrant was never coming** (blockaded band, \(F \ge 324\)). Extra capacity is pure waste — much “excess capacity” in Lieberman's data was mis-forecast demand, not deterrence. Estimate \(K_d\) from a realistic entry cost and compare it with your natural capacity before building.
- **The entrant cannot be stopped** (accommodation band, \(F \le 256\)). Capacity beyond 40 is not credible, so over-building burns cash. Lead à la Stackelberg (\(K_a = 36\)) and turn to the “soft” column of part ③ — brand, service, lock-in — so prices hold once the market is shared.

**The same table in the platform era.** Free tiers are limit pricing in modern form ([[platform-competition|Stage 11.4]], [[behavioral-pricing|Stage 17.5]]), credible not because the price is low but because the platform has already sunk its servers, content and network — near-zero marginal cost makes holding the low price genuinely optimal ex post. Data moats raise rivals' costs: to match your model quality, a rival must pay the data cost you have already sunk. Large-model API price wars ([[founder-strategy-ai|Stage 19.6]]) show all three predation ingredients — many periods, financial constraints, uncertainty about types — and the Chicago rebuttal too: chip and algorithm costs really are falling, so low prices may simply be efficiency. **The test is still: is the post-cut price below average variable cost, and how does the firm plan to recoup?** (This section describes frameworks and historical cases; it is not investment or legal advice.)

### ⑥ Honest limits: efficiency or exclusion?

Several assumptions deserve to be said out loud.

**The incumbent knows the entrant's cost.** In Dixit's model \(F\) is common knowledge, so \(K_d\) is exact. In reality the incumbent knows a distribution, and the deterring capacity is either too much (waste) or too little (fails). [[bayesian-games|Stage 4.1]]'s Bayesian tools can redefine \(K_d\) as the capacity minimizing entry probability times loss, but the answer blurs.

**Entry is one-shot and entrants are identical.** In practice entrants keep arriving with different costs, deterrence must be repeated, and reputation (part ④) matters more than one capacity choice — and reputation models are acutely sensitive to the prior over types ([[reputation|Stage 3.3]]).

**Much “deterrence” is efficiency.** Scale economies, a better product, a lower cost: these benefit consumers and, as a by-product, make entry unprofitable. Two of Bain's three barriers are usually efficiency itself. The Chicago school's strongest point: **punish every action that makes life hard for entrants and you punish competition itself.** The post-Chicago reply (Bolton, Salop, Whinston, Segal and others): **intervene only when prices fall below variable cost and you excuse every exclusion achieved through sunk capacity, exclusive contracts and tying** — conduct whose prices may never dip below cost. The judge must decide whether the firm would have acted the same way absent the exclusionary effect — a counterfactual with almost always indirect evidence.

**Theoretical gaps.** Dixit and Fudenberg–Tirole are duopoly, complete information, one-shot. With platforms ([[platform-competition|Stage 11.4]]), bundles and AI agents that set prices autonomously ([[ai-agents-players|Stage 19.1]]), the line between tough and soft shifts over time and across rivals. The toolkit gives you the questions, not the answers.

In one sentence: **the credibility of any threat equals what the person making it has already sunk.** Count the other side's sunk costs when reading their threats; before making your own, ask what you are willing to sink.

## @analogy
Two flatmates share one balcony. You moved in first; the other arrives later. You want it to yourself, so you say: “Put a flower pot out there and I'll pile the balcony with junk so nobody can use it.” Does he believe you? He thinks: junk ruins it for you too — bluster. He puts the pot out. An empty threat.

Now try another way. Before he moves in, you spend two thousand on a **bolted-down drying rack and a bench that cannot be removed**, covering two-thirds of the floor. You say nothing threatening. One look tells him everything: those things **can't be taken down or returned**, and the remaining third is too cramped for two pots, so he doesn't bother. Your two thousand was not waste. It turned “I will occupy the balcony” into a fact he sees every time he looks up.

One more variation: you bought a folding rack you can collapse at any time. Now even if you cover the whole balcony, he knows you'll fold it away when you need the space — the threat evaporates again. **Same balcony, same square metres; whether it can be undone decides whether it is a commitment or a decoration.** Dixit's sunk capacity, exclusive contracts, brands filling every shelf — bolted-down benches. Budgets, slogans, “we could do it any time” — folding racks.

Finally, judo: if the flatmate puts just **one** small pot in a corner, you won't wreck the balcony over it — ruining the whole space to punish one pot is not worth it. He is deliberately small, and therefore safe.

## @misconceptions
- **“An incumbent only has to announce ‘enter and I'll fight’ and a rational entrant will be scared off.”** — Backward induction ([[sequential-games|Stage 1.5]]) is unambiguous: once entry has happened, the incumbent compares 648 from accommodating with 300 from fighting and accommodates. A threat is credible only if **fighting is genuinely optimal ex post**, and that requires prior sunk investment (capacity, contracts, reputation) that changes the ex-post payoffs. A threat with nothing sunk behind it is cheap talk.
- **“Limit pricing means keeping the price low; entrants see the low price and stay away.”** — A pre-entry price is not a commitment: once the entrant is in, the incumbent re-optimizes to its Cournot best response and the old price is void (Friedman 1979). Limit pricing works only if the low price signals low cost (Milgrom–Roberts 1982, and the signal costs money), or if sunk capacity makes the low price genuinely optimal ex post (Dixit 1980).
- **“Deterrence works by building a pile of unused capacity and letting it sit there menacingly.”** — That was Spence's 1977 intuition, but Dixit proved that in the linear model the incumbent never holds idle capacity: the deterring capacity \(K_d \le 40\) is below the 48 an unchallenged monopolist at cheap marginal cost would produce, so the plant always runs full. Deterrence works through **the output you will actually produce**. Lieberman's 1987 chemical-industry data found almost no capacity built for deterrence.
- **“Predatory pricing is irrational, so it doesn't happen.”** — That is McGee's 1958 Chicago argument, and it holds for one-shot, complete-information, unconstrained firms. Across many markets (reputation: Kreps–Wilson / Milgrom–Roberts 1982) or against entrants who rely on outside finance (the long purse: Bolton–Scharfstein 1990), losing once can be rational. The accurate statement is: predation can be rational, but **proving it happened** is very hard — which is why the law stacks the Areeda–Turner cost test on top of Brooke Group's recoupment test.
- **“If deterrence is feasible the incumbent should always deter; accommodation is defeat.”** — Distinguish the three regions. In the blockaded band the entrant was never coming and extra capacity is pure waste; in the accommodation band no credible capacity works and over-building burns cash — there the right move is to lead à la Stackelberg and shift to ‘soft’ investments. Only the middle band rewards over-investment, and even there you do the sum: cost of deterring (4 in the example) against loss from accommodating (648).

## @quiz
1. Demand is \(P = 100 - Q\), both firms have unit cost 28, and the entrant's fixed entry cost is \(F = 289\). If the incumbent's capacity cost is **fully refundable** (nothing sunk), what is the post-entry equilibrium and the entrant's net profit?
   - [ ] (38, 17), net profit 0, the entrant is kept out
   - [ ] (36, 18), net profit 35
   - [x] (24, 24), net profit \(576 - 289 = 287\), the entrant enters
   - [ ] (40, 16), net profit −33
   > With nothing sunk the incumbent's marginal cost is 28 everywhere, its best response has no kink, and the game is symmetric Cournot with \(q = (100 - 28)/3 = 24\). The entrant's gross profit is \(24^{2} = 576\), net 287 after \(F\). **Refundable capacity is no commitment.**

2. In the same model with capacity cost \(r = 24\) sunk and operating cost \(w = 4\), over what range can the incumbent commit its equilibrium output — and why is there an upper bound?
   - [x] [24, 40]; the upper bound is the Cournot output at marginal cost 4 — capacity beyond it would not be used ex post
   - [ ] [24, 48]; the upper bound is the monopoly output at marginal cost 4
   - [ ] [0, 72]; any capacity is a credible commitment
   - [ ] [24, 36]; the upper bound is the monopoly output
   > The lower bound 24 is no-commitment Cournot. The upper bound is the **Cournot output computed at the cheap marginal cost 4**: \((100 - 2\times 4 + 28)/3 = 40\). Even if the plant were free, the incumbent facing \(q_2 = 16\) only wants to produce 40, so extra capacity is never used and cannot threaten anyone. The width \(2r/3 = 16\) is proportional to the sunk share.

3. \(F\) rises gradually from 200 to 400. In what order does the incumbent's optimal regime change?
   - [ ] Blockaded → deterred → accommodated
   - [x] Accommodated → deterred → blockaded
   - [ ] Deterred → accommodated → blockaded
   - [ ] Always deterred
   > The deterring capacity \(K_d = 72 - 2\sqrt{F}\) falls as \(F\) rises. For \(F \le 256\), \(K_d > 40\) lies outside the credible range, so the incumbent must **accommodate**; for \(256 < F < 324\), \(36 < K_d \le 40\) and a little over-building **deters**; for \(F \ge 324\), \(K_d \le 36\) and the natural monopoly capacity already suffices — entry is **blockaded**. The costlier entry is, the less the incumbent has to worry.

4. The incumbent sells 36 units a day at a margin of 36. A judo entrant sells only \(k\) units at a price 6 lower. What is the critical \(k\) at which the incumbent switches from accommodating to matching the cut, and what does it say about judo strategy?
   - [ ] \(k^{*} = 36\); the key is matching the incumbent's scale
   - [ ] \(k^{*} = 12\); the key is the deeper the price cut the better
   - [ ] \(k^{*} = 1\); any entry gets fought
   - [x] \(k^{*} = 6\); the key is credibly committing to stay small, so fighting isn't worth it to the incumbent
   > Matching the cut costs \(6 \times 36 = 216\) (the cut applies to every customer); accommodating costs \(36 \times k\). \(216 > 36k\) exactly when \(k < 6\). The smaller the entrant, the less the incumbent bothers to fight — Gelman and Salop's 1983 judo economics. The precondition is a fixed cost low enough to live on \((58 - 28) \times 5 = 150\) of gross margin.

5. Which statement best captures the Chicago school's strongest argument about predatory pricing?
   - [x] The predator has the larger share and loses the most; after winning, the rival's assets remain and can be restarted, so recoupment fails — a rational firm won't predate, and punishing low prices punishes efficiency
   - [ ] Predation is always illegal because low prices harm competitors
   - [ ] Any price below a rival's cost is predation
   - [ ] Predation is impossible because entrants can always borrow their way through
   > This is McGee's 1958 core logic: predation's costs come first and its gains later and uncertainly. The game-theoretic reply does not deny it; it shows that with **multi-market reputation** (1982) and **financial constraints** (Bolton–Scharfstein 1990) recoupment can work. Option D has it backwards — financing constraints are precisely one reason predation can succeed.

## @further
- [Avinash Dixit (1980), “The Role of Investment in Entry-Deterrence”, Economic Journal — the original capacity-as-commitment paper](https://www.jstor.org/stable/2231855)
- [Fudenberg & Tirole (1984), “The Fat-Cat Effect, the Puppy-Dog Ploy, and the Lean and Hungry Look”, AER Papers & Proceedings — the 2×2 taxonomy of strategic moves](https://www.jstor.org/stable/1816419)
- [Milgrom & Roberts (1982), “Limit Pricing and Entry under Incomplete Information”, Econometrica — limit pricing as a signal](https://www.jstor.org/stable/1912767)
- [Goolsbee & Syverson (2008), “How Do Incumbents Respond to the Threat of Entry? Evidence from the Major Airlines”, QJE — the Southwest entry-threat evidence](https://academic.oup.com/qje/article-abstract/123/4/1611/1933163)
- [Jean Tirole, The Theory of Industrial Organization (MIT Press, 1988) — chapter 8 is the systematic treatment of entry deterrence and strategic moves](https://mitpress.mit.edu/9780262200714/the-theory-of-industrial-organization/)
