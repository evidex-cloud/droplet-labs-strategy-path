---
id: amm-mev
prereqs: four-auctions, myerson-satterthwaite, consensus-as-game, dynamic-pricing
demo: amm-mev-sandbox
---

# AMMs, Liquidations & MEV: On-Chain Market Makers, Auctions & Front-Running

## @hook
Decentralized finance took three old institutions and wrote them into code. The **market maker** became a formula (the constant-product automated market maker, \(x \cdot y = k\)). **Liquidation** became an auction (when collateral falls below the line, the protocol sells it to whoever bids). And the **right to order transactions** became a rent that can be captured, fought over and auctioned — MEV, where whoever sequences the block can front-run and sandwich you. This lesson works each of the three through with the tools you already own: Myerson–Satterthwaite, adverse selection, auction formats, rent-seeking contests and uniform-price auctions. You will compute why liquidity providers are systematically picked off by arbitrageurs (LVR), why a liquidation auction cleared at zero on March 12, 2020, where a sandwich attacker's profit comes from on the curve, and which part of the mechanism Flashbots, PBS and batch auctions each repair. Nothing here is investment advice.

## @intuition
Picture a shop that never closes and has no shopkeeper. On the counter is a fixed price card: **the fewer apples left on the shelf, the more the next one costs; the more apples, the cheaper.** Everyone trades against the card; nobody haggles, and nobody has to find a willing seller first. That is an automated market maker (AMM). Bancor (2017) and Uniswap (2018–2020) turned it into an on-chain exchange: a pool holds two assets — say 100 ETH and 200,000 USDC — under one rule, **the product of the reserves never changes**, \(x \cdot y = k\). To buy 10 ETH you must add enough USDC that the product is still 20,000,000: that is 22,222 USDC, an average of 2,222 per ETH, 11% above the current price of 2,000. That 11% is **price impact**. Nobody is gouging you; the card itself says “the more you buy, the more it costs.”

Why trade this way? Because [[myerson-satterthwaite|Stage 5.5]]'s Myerson–Satterthwaite theorem says that one buyer and one seller in a room are doomed to inefficiency — each hides their reservation value. Order books escape by having many market makers quote at once, but on a new chain, for a new token, no market maker shows up. The AMM's answer: **no counterparty needs to appear, because the pool is the counterparty.** Whoever deposits becomes a liquidity provider (LP) and earns a share of a 0.3% fee — the extreme version of [[platforms-as-designers|Stage 7.5]]'s cold-start tool, a formula standing in for a market.

The card has a fatal weakness: **it does not look outside.** If ETH is already 2,200 on Binance while the pool quotes 2,000, an arbitrageur buys from the pool until it catches up, and every dollar the arbitrageur makes is a dollar the LP loses. The LP is the market maker who always has a quote up and is always picked off first by whoever knows more — the adverse selection of [[signaling-lemons|Stage 4.2]]. Glosten and Milgrom showed in 1985 that a market maker facing informed traders must charge a spread to survive; the LP has only a fixed fee, and whether it covers the loss depends on volatility. In 2022 Milionis, Moallemi, Roughgarden and Zhang named the cost **LVR, loss-versus-rebalancing**, and showed it scales with the square of volatility.

The second institution is liquidation. On-chain lending (MakerDAO, Aave, Compound) has no courts, so it demands over-collateralization: post 100 ETH, borrow 130,000 DAI, and if ETH falls far enough the protocol must sell your ETH to repay. Sell to whom, at what price? That is the auction question of [[four-auctions|Stage 6]] under brutal **time pressure**: a minute's delay and the price may drop another 5%. On March 12, 2020, ETH crashed in a day, Ethereum jammed, and MakerDAO's English auctions were left with a single bidder — who bid 0 DAI and walked away with roughly $8 million of ETH. No bug; the designers never planned for the day nobody else could get through the door.

The third is MEV. Transactions sit in a public waiting room (the mempool); whoever produces the block chooses their order, and **whoever chooses the order can buy before you and sell after you** — the sandwich attack. In 2019 Daian and co-authors' “Flash Boys 2.0” measured this and found bots outbidding each other in “priority gas auctions” for the right to go first, congesting the chain. That is [[rent-seeking|Stage 12.4]]'s rent-seeking: one rent (the ordering privilege), many contestants, and spending that adds up to the rent itself. Every fix since has been mechanism design — sealed-bid auctions (Flashbots, PBS), order-flow auctions (MEV-Share), and uniform-price batch auctions (CoW Swap), the last being exactly what Budish, Cramton and Shim prescribed for high-frequency trading in 2015.

The one sentence to keep: **a mechanism written in code is perfectly enforced and perfectly exploitable.** [[chicken-commitment|Stage 2.3]]'s commitment is absolute on-chain; [[ai-agents-players|Stage 19.1]]'s algorithmic players are absolutely present — every deviation that can be found will be found.

**In this lesson we break it into six pieces:**

- **① One formula in place of a market: \(x \cdot y = k\), price impact and fees**
- **② The LP's real business: impermanent loss, LVR and concentrated liquidity**
- **③ Liquidation as an auction: bounty races, Dutch auctions and the zero-bid Black Thursday**
- **④ MEV: the rent on ordering, the sandwich attack and the rent-seeking contest**
- **⑤ Fixing the mechanism: PBS, order-flow auctions, encrypted mempools and batch auctions**
- **⑥ One checklist and five numbers for founders: how to audit a mechanism in code**

## @mechanics
### ① One formula in place of a market: \(x \cdot y = k\), price impact and fees

Let's do the constant-product market maker (CPMM) arithmetic once, because every later piece uses it. The pool holds \(x\) ETH and \(y\) USDC, and every trade must leave \(x \cdot y = k\) unchanged.

$$
\begin{aligned}
&\text{marginal price } p = y / x\\
&\text{to buy } \Delta x \text{ ETH you pay } \Delta y = \frac{k}{x - \Delta x} - y\\
&\text{execution price} = \Delta y / \Delta x\ ;\\
&\text{post-trade price} = \frac{y + \Delta y}{x - \Delta x}
\end{aligned}
$$

Plug in \(x = 100\), \(y = 200{,}000\), \(k = 2 \times 10^{7}\), and buy 10 ETH:

- After the trade \(x = 90\) and \(y = 20{,}000{,}000/90 = 222{,}222\), so **\(\Delta y = 22{,}222\) USDC**.
- Execution price 2,222, which is **11.1%** above the pre-trade marginal price of 2,000. That is price impact — the main source of what traders call slippage.
- Post-trade marginal price \(222{,}222/90 = \) **2,469**, up 23.5%. Notice the execution price sits roughly halfway between the before and after marginal prices; that is a property of the constant-product curve.
- With a 0.3% fee you actually pay \(22{,}222/0.997 = 22{,}289\), of which **about 67 USDC** goes to the LPs.

Three intuitions. First, **deeper pools mean smaller impact**: from a 1,000 ETH / 2,000,000 USDC pool the same 10 ETH costs 20,202, a 1% impact. Second, **impact is convex**: 5 ETH costs 5.3%, 20 ETH costs 25%, so splitting an order cuts impact — but exposes each piece to front-running (piece ④). Third, the AMM **does no price discovery**: it quotes passively from the formula, and only arbitrageurs bring outside information in. This is [[hayek-critique|Stage 13.3]]'s knowledge problem in new clothes — the formula knows nothing, the knowledge lives in the arbitrageur's head — so any contract using a pool price as an oracle assumes “an arbitrageur has already been here” (the Mango Markets exploit in piece ⑥ turned on exactly that).

Why can an AMM stand in for an order book? [[myerson-satterthwaite|Stage 5.5]] says bilateral trade under private information cannot be efficient, incentive compatible, budget balanced and voluntary at once; order books escape by going multilateral, but a new market lacks thickness ([[market-design-principles|Stage 7.4]]). The AMM has LPs deposit in advance and **commit in advance** to a quote curve — giving up the right to haggle in exchange for not having to be present. It buys thickness with commitment ([[chicken-commitment|Stage 2.3]]); piece ② computes the price.

### ② The LP's real business: impermanent loss, LVR and concentrated liquidity

The LP's income is fees. What is the LP's cost? Most people say “price volatility.” The honest answer is **being picked off by whoever knows first.**

Keep the pool from above. The outside market moves ETH to 2,200 while the pool sits at 2,000. An arbitrageur buys until \(y/x = 2{,}200\): \(x = \sqrt{k/2{,}200} = 95.35\), \(y = \sqrt{k \cdot 2{,}200} = 209{,}762\). He takes 4.65 ETH for 9,762 USDC (average 2,098) and sells outside at 2,200 for 10,238 — **a profit of about 476 USDC**.

And the LP? Holding 100 ETH + 200,000 USDC would now be worth 420,000; inside the pool it is 95.35 ETH + 209,762 USDC, worth 419,524. **The gap is 476 — exactly the arbitrageur's profit.** This is “impermanent loss.” It is not a loss from falling prices (it appears when prices rise too); it is the LP selling at a stale price to an informed counterparty. For a constant-product pool, a price move by ratio \(r\) costs

$$
\begin{aligned}
&\mathrm{IL}(r) = \frac{2\sqrt{r}}{1 + r} - 1\\
&r = 1.1 \to -0.11\%\ ;\ r = 2 \to -5.7\%\ ;\ r = 4 \to -20\%
\end{aligned}
$$

Milionis, Moallemi, Roughgarden and Zhang (2022) moved this to continuous time with a more honest benchmark: not “what if I had held,” but “a portfolio rebalanced to the same proportions, always trading at the fair outside price.” The difference is LVR. For the constant-product pool they derive

$$
\begin{aligned}
&\text{LVR per unit of time} = \sigma^{2} \cdot V / 8\\
&(\sigma = \text{price volatility},\ V = \text{total pool value})
\end{aligned}
$$

At 80% annualized volatility (a common order of magnitude for ETH), LVR per year \(\approx 0.64/8 = \) **8% of pool value**. At 5% daily volatility it is \(0.0025/8 = 0.031\%\) of the pool per day — about 125 USDC a day on a 400,000 USDC pool. The cost is **independent of volume and depends only on volatility**, because arbitrageurs collect it, and they only come when the price has moved.

The LP's breakeven falls out: \(\text{fee rate} \times \text{uninformed volume}\) must cover \(\sigma^{2}V/8\). At a 0.3% fee and 5% daily volatility the pool needs **daily volume of at least 10.4% of its value**; below that, LPs are subsidizing arbitrageurs. This is [[signaling-lemons|Stage 4.2]]'s Glosten–Milgrom on-chain: the spread must cover the probability the counterparty is informed times their edge. The difference is that a traditional market maker can pull quotes and widen spreads, while the LP's curve is written into the contract — **the informed trader picks the most favorable instant to strike.**

Uniswap v3 (2021) handed LPs a response: **concentrated liquidity.** An LP chooses a price range \([P_a, P_b]\) and supplies liquidity only there. For the same capital, a narrower range means more depth — a ±20% band gives roughly 11 times the depth of a full-range position — but the LVR is amplified by the same factor. **Concentrated liquidity is a menu** ([[screening|Stage 4.3]]'s screening): each LP picks a leverage on their own belief about volatility — the narrow-range LP bets the price stays put and collects more fees, the wide-range LP buys insurance. Once the price leaves the range, the LP holds only one asset, as if it had sold the other at the boundary.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">A sandwich on the x·y = k curve: attacker buys, victim buys, attacker sells back</text><line x1="100" y1="250" x2="600" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="100" y1="250" x2="100" y2="40" stroke="var(--line)" stroke-width="1.5"/><text x="600" y="270" text-anchor="end" font-size="11" fill="var(--muted)">ETH in pool, x →</text><text x="66" y="48" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 66 48)">USDC in pool, y →</text><polyline points="100,57 148,78 196,98 244,118 292,136 340,154 388,170 436,187 484,202 532,217 580,231" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 3"/><defs><marker id="arrowAMMen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--red)"/></marker><marker id="arrowAMMenb" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--blue)"/></marker></defs><path d="M484 202 L426 184" stroke="var(--red)" stroke-width="2.2" marker-end="url(#arrowAMMen)"/><path d="M420 181 L200 101" stroke="var(--blue)" stroke-width="2.2" marker-end="url(#arrowAMMenb)"/><path d="M192 97 L250 119" stroke="var(--red)" stroke-width="2.2" marker-end="url(#arrowAMMen)"/><circle cx="484" cy="202" r="6" fill="var(--surface-2)" stroke="var(--ink)" stroke-width="2"/><text x="494" y="220" font-size="11" font-weight="700" fill="var(--ink)">Start (100, 200,000), price 2,000</text><circle cx="420" cy="181" r="6" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="452" y="160" font-size="11" font-weight="700" fill="var(--red)">① Front-run: buy 2.66 ETH for 5,467</text><circle cx="192" cy="97" r="6" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="120" y="92" font-size="11" font-weight="700" fill="var(--blue)">② Victim pays 22,222</text><text x="120" y="106" font-size="10.5" fill="var(--blue)">gets 9.5 ETH (should be 10)</text><circle cx="256" cy="122" r="6" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/><text x="268" y="136" font-size="11" font-weight="700" fill="var(--red)">③ Sell back 2.66 ETH for 6,695</text><text x="268" y="150" font-size="10.5" fill="var(--red)">attacker nets ≈ 1,227 USDC</text><text x="461" y="62" text-anchor="middle" font-size="10.5" fill="var(--orange-ink)">5% tolerance → profit 1,227; 1% → ≈ 246; uniform-price batch → 0</text></svg><figcaption>Three moves on one \(x \cdot y = k\) curve: the attacker buys first (pushing the price up), the victim fills at a worse price, the attacker sells back. The profit comes from the victim's slippage tolerance and the curve's convexity.</figcaption></figure>

### ③ Liquidation as an auction: bounty races, Dutch auctions and the zero-bid Black Thursday

An on-chain loan has one covenant: **\(\text{collateral value} \times \text{liquidation threshold} \ge \text{debt}\)**, or anyone may liquidate. Post 100 ETH (price 2,000), borrow 130,000 DAI, threshold 80%: \(\text{health factor} = 200{,}000 \times 0.8/130{,}000 = 1.23\). At \(\text{ETH} = 1{,}600\) it is \(128{,}000/130{,}000 = 0.985 < 1\), and the protocol must turn some ETH into DAI within minutes. **To whom, at what price** — [[four-auctions|Stage 6.1]]'s format choice, under a cruel constraint: the price is still falling, and every minute of delay raises the chance of insolvency.

**Design one: fixed-discount bounty.** The Aave/Compound approach: anyone may repay up to 50% of the debt and take the matching collateral at a 5% discount to the oracle price. Repay 65,000 DAI, receive \(65{,}000 \times 1.05/1{,}600 = 42.66\) ETH — a **bounty of 3,250 DAI**, paid by the borrower. It is fast, but the bounty is fixed and **goes to whoever arrives first**, so it becomes a race in which the only weapon is paying more gas. [[tournaments|Stage 10.2]]'s tournaments and [[rent-seeking|Stage 12.4]]'s Tullock contest tell you how it ends: with \(n\) symmetric contestants, \(\text{total gas} \approx \frac{n-1}{n} \times \text{the prize}\). With 20 bots, about 3,088 of the 3,250 flows to the block producer, the bots earn almost nothing, and the borrower loses the full 3,250. **Too high a bounty is waste; too low and nobody comes** — the protocol cannot know the “just enough” discount in advance, which is exactly a posted price's disadvantage against an auction.

**Design two: the English auction (MakerDAO's “flip” auctions, 2019–2020).** Collateral goes up for bids; for a 10-minute window bidders push the price up. In theory it discovers the true price. But on March 12, 2020 — “Black Thursday” — ETH lost more than 30% in a day, gas spiked by an order of magnitude, and most liquidation bots could not get into blocks. The few that did found empty auctions and **bid 0 DAI**; the windows expired and the bids stood. By subsequent reports roughly $8 million of ETH went for almost nothing and MakerDAO was left with about $5.4 million of bad debt, filled by minting and auctioning MKR. The code ran as written; what failed was the assumption [[auctions-in-practice|Stage 6.6]] already flagged — **an auction needs enough competitors to produce a price** — which congestion broke. It is the best case study for the “robustness to congestion” line of [[mechanism-checklist|Stage 16.3]]'s checklist.

**Design three: the Dutch auction (MakerDAO Liquidations 2.0, from 2021).** The price starts at 1.3 times the oracle price and decays; whoever finds it attractive takes it at once. **It produces a price without several competitors present** (wait too long and someone else strikes) and **allows partial fills** (less capital, flash loans). It is still a race, but over “who moves first when the price reaches \(P\),” and the clearing price settles near the outside price minus the keeper's costs and risk premium: a keeper content with a 1% margin takes the collateral at about 1,584, and the borrower loses about 650 instead of 3,250. The cost is speed: the price takes time to fall from 2,080 to 1,584, and if the market falls faster the protocol may never catch up. **Speed (the protocol's solvency) against price (the borrower's loss) — that is the whole of liquidation design.**

Finally, the **system-level externality**: every liquidation sells collateral, pushing the price down and triggering the next batch — [[case-2008-incentives|Stage 15.3]]'s fire-sale spiral, in minutes rather than months. And the more concentrated the keepers, the more real the collusion and “nobody bids” risks of [[auctions-in-practice|Stage 6.6]] become.

### ④ MEV: the rent on ordering, the sandwich attack and the rent-seeking contest

Return to the figure in piece ②. Transactions enter a public mempool and the block producer chooses their order. Seeing your 10 ETH buy with a 5% slippage tolerance, a bot can **buy before you** (pushing the price up), **let you fill at a worse price** (at the edge of your tolerance) and **sell back after you**. With the pool from piece ①, your 22,222 USDC should buy 10 ETH; at 5% tolerance you accept 9.5. The attacker buys 2.66 ETH for 5,467, you receive 9.50 ETH, the attacker sells 2.66 ETH back for 6,695 — **a net of 1,227 USDC**. At 1% tolerance the attacker can only front-run 0.53 ETH for about 246, which after two transactions' gas may not be worth it. **Your slippage tolerance is the price you quote to your attacker.**

Daian and co-authors' 2019 “Flash Boys 2.0” named these profits MEV — then “miner,” now “maximal” extractable value, since proof-of-stake has no miners. Their more consequential finding was the **priority gas auction** (PGA): bots spotting the same opportunity and outbidding each other on gas, dozens of rounds in seconds, congesting the chain. It is [[rent-seeking|Stage 12.4]]'s rent-seeking in textbook form: a rent \(R\) (say 1,227), \(n\) contestants, total spending approaching \(R\). The rent does not vanish; it moves from the user to the block producer. And **losers pay too** — failed transactions still burn gas — which makes it closer to the all-pay auction of [[four-auctions|Stage 6.1]].

**So what is MEV, exactly?** The rent on ordering privilege. Wherever someone decides the sequence of requests, the rent exists: in a traditional matching engine (high-frequency traders spending hundreds of millions on fiber and microwave to shave microseconds — the rent Budish, Cramton and Shim measured in 2015), in ad exchanges ([[ad-auctions|Stage 6.5]]), in concert ticketing. What makes the chain special is that transactions are public, sequencers anonymous and execution deterministic — **every deviation that can be computed will be computed and executed.** That is [[ai-agents-players|Stage 19.1]]'s algorithmic player: not “someone might front-run” but “programs certainly are, and competing each other's margins to zero.”

Not all MEV is bad: arbitrage pulls pool prices into line, and liquidation bots keep protocols solvent. The bad kinds — sandwiches and front-running — create no information and merely transfer users' money. The designer's job is to **keep the incentives for good MEV, remove the opportunity for bad MEV, and auction the rest rather than let gas wars dissipate it.**

### ⑤ Fixing the mechanism: PBS, order-flow auctions, encrypted mempools and batch auctions

Each fix maps to an old tool in the mechanism-design kit.

**Flashbots and PBS (from 2020).** Step one moved the gas war into a sealed-bid auction: searchers bundle transactions with the price they will pay and submit privately, and the producer picks the most profitable set. That turned [[four-auctions|Stage 6.1]]'s “open ascending, all-pay” into “sealed bids, only the winner pays”: the chain stopped clogging and the rent became producer revenue instead of burnt gas. Step two is **proposer–builder separation** (PBS, running since the 2022 Merge as MEV-Boost): validators auction the right to build the whole block to specialist builders, who bid out of the block's value — a first-price auction for block space, with each builder's private value coming from the MEV bundles in hand. It spreads MEV revenue across the validator set (strengthening [[consensus-as-game|Stage 18.1]]'s staking incentives) but creates a new concentration: block building has huge economies of scale, and **by public on-chain statistics a handful of builders have produced the great majority of blocks for long stretches** — [[case-cartels|Stage 15.6]]'s cartel problem in a new place, since concentrated builders can censor transactions and squeeze order flow.

**Order-flow auctions and MEV-Share (from 2023).** If the sandwich profit comes from the user's order, let the user auction it. MEV-Share routes a transaction through a private channel, lets searchers bid for the right to back-run it, and returns most of the proceeds to the user. Structurally it is payment for order flow (Robinhood selling retail orders to Citadel): retail flow is worth more because retail is uninformed — [[signaling-lemons|Stage 4.2]] run backwards. The controversy is the same: is the rebate a fair share of the rent?

**Encrypted mempools and threshold decryption.** If the sequencer cannot read a transaction, it cannot front-run it selectively: transactions are encrypted into the mempool and a committee holding key shares decrypts once the order is fixed. The costs are latency, a new trust assumption (a colluding committee can still peek), and **no protection against blind front-running** — knowing statistically that a pool often gets large orders is enough to position ahead.

**Batch auctions (CoW Swap, from 2021).** The most radical cut: collect all orders over an interval and clear them at **one uniform price** (the logic of [[combinatorial-auctions|Stage 6.4]]'s combinatorial auctions and [[auctions-in-practice|Stage 6.6]]'s uniform-price Treasury auctions). Everyone in the batch pays the same price, so the attacker's buy and sell clear at one price and the sandwich earns zero minus fees. Opposite orders can even settle directly against each other — a “coincidence of wants” — skipping the AMM and its price impact entirely. This is the prescription Budish, Cramton and Shim wrote for equity markets in 2015, **frequent batch auctions**: slice continuous time into batches so speed advantages vanish within a batch and the arms-race rent with them. A 2015 recommendation for Nasdaq that stalled for a decade was running on-chain within two years — no incumbent exchange could block it.

**The theory of fee mechanisms.** Roughgarden's 2021 analysis of EIP-1559 (Ethereum's August 2021 fee reform): the base fee is burned rather than paid to the producer, so reporting your true urgency is approximately dominant for users and the producer has no reason to stuff blocks with fake transactions — [[revelation-principle|Stage 5.2]]'s incentive compatibility on-chain. He also proved an impossibility: **no fee mechanism can be incentive compatible for users and for producers and robust to collusion between them.** The rent on ordering can be auctioned, redistributed and reduced, but in a system executed by a sequencer it cannot be eliminated outright.

### ⑥ One checklist and five numbers for founders: how to audit a mechanism in code

Run [[mechanism-checklist|Stage 16.3]]'s checklist over this lesson's mechanisms:

<table class="pm"><tr><th>Mechanism</th><th>Incentive compatibility</th><th>Participation / IR</th><th>Efficiency</th><th>Budget / where the rent goes</th><th>Robustness (collusion · Sybil · congestion)</th></tr><tr><th>AMM (x·y = k)</th><td>Traders need not report values; they trade the curve</td><td class="hl">LPs participate only if fees ≥ LVR</td><td>Works in thin markets, but convex impact is waste</td><td>LVR to arbitrageurs; fees to LPs</td><td>Depends on oracles and arbitrageurs showing up; thin pools can be manipulated</td></tr><tr><th>Fixed-discount liquidation</th><td>Clear incentive for liquidators</td><td>Borrower passively bears 5%</td><td>Fast, but the discount is hard-coded</td><td class="hl">Bounty dissipated to block producers in the gas war</td><td>Under congestion a single bot can still settle</td></tr><tr><th>English liquidation auction</th><td>Bids are credible</td><td>Borrower's loss depends on the number of bidders</td><td>Best price when competition is thick</td><td>Premium goes to the borrower</td><td class="hl">Zero-bid wins under congestion (2020-03-12)</td></tr><tr><th>Dutch liquidation auction</th><td>“When to strike” is each keeper's private decision</td><td>Borrower's loss ≈ keeper's cost</td><td>One keeper suffices to set a price</td><td>Premium goes to the borrower</td><td>May not catch a falling market</td></tr><tr><th>PBS block auction</th><td>First-price; builders shade bids</td><td>Proposer revenue ≈ second-highest builder value</td><td>The best extractor wins</td><td>MEV to the validator set</td><td class="hl">Builder concentration and censorship are the new cartel risk</td></tr><tr><th>Uniform-price batch auction</th><td>No ordering advantage within a batch</td><td>Users need no slippage tolerance</td><td>Coincidence of wants avoids impact</td><td>Sandwich rent disappears</td><td>Relies on solver honesty and competition; adds latency</td></tr></table>

The highlighted cell in each row is the trade-off that mechanism **made with open eyes** — no row is all green. That is the point of [[mechanism-checklist|Stage 16.3]]'s red-team step: assume your opponent is a tireless optimizer who can read your source code, and ask how it will play. In October 2022 the Mango Markets attacker pushed the thin MNGO token up several-fold, borrowed roughly $110 million against the inflated collateral, and argued publicly that this was “a highly profitable trading strategy” executed as the code allowed. By the public record, a jury convicted him in 2024 and the trial judge set aside the fraud and manipulation convictions in 2025; the legal status is still in motion. Whatever the courts conclude, the designer's lesson is the same: **code is the perfect enforcer and the perfect attack surface.**

Founders can take five numbers with them:

- **Formula or market?** [[market-design-principles|Stage 7.4]]'s thickness decides. A market with a few dozen trades a day has an empty order book, and a formula (an AMM curve, a reserve price, algorithmic pricing) beats waiting for a counterparty; once the market thickens, the formula's convex impact becomes pure waste and it is time to switch back to matching.
- **Every always-on quote has an LVR.** Your quoting API, your fixed exchange rate — if the counterparty can pick the moment, you are being picked off. Breakeven turnover is \(\sigma^{2}/(8 \times \text{fee})\): at 5% daily volatility and a 0.3% fee, 10.4% of the book per day. Raise the fee, shorten the quote's lifetime, or book it honestly as customer acquisition.
- **Ordering privilege is a hidden rent.** Who gets processed first — ticket drops, limited releases, API rate limits, matching engines — is a mechanism decision. First-come-first-served creates a gas war (scalpers, scripts, bots) whose rent goes to the fastest, not to you or your users; batches, uniform prices and lotteries take it back.
- **The bounty-pricing problem.** Any “fixed reward to the first finisher” (bug bounties, referral bonuses, liquidation discounts) invites a Tullock contest that dissipates \((n-1)/n\) of the reward. A Dutch format — a reward that ramps until someone accepts — lets the market discover the “just enough” reward.
- **Three indicators for investors and observers (not advice):** protocol fee revenue versus MEV leakage (how much of users' money reaches the protocol rather than searchers); builder and keeper concentration (top-two share); and oracle dependence (how many critical decisions rest on a price a thin market can move).

**The AI-era extension.** Searchers and builders are already algorithms; next come learning algorithms that discover new MEV patterns and forecast order flow, with [[compute-llm-auctions|Stage 19.3]]'s compute auctions as the underlying market for that arms race. On the AMM side, dynamic fees are turning the LVR formula into a real-time estimate. When LLM agents trade on-chain for people, they are both the sandwiched and, potentially, the sandwichers — and **any marketplace of AI agents in which an intermediary controls sequencing or holds an information edge will grow its own MEV** ([[founder-strategy-ai|Stage 19.6]]). Honest limits: most DeFi mechanisms are a few years old and under-audited; the empirical MEV literature sees only attacks that executed, not users who were scared away; and the regulatory status remains unresolved in most jurisdictions.

## @analogy
Imagine an unattended fruit stand with a rule on the wall: “\(\text{apples on the shelf} \times \text{cash in the box} = \text{a constant}\).” Take more apples and each costs more; put apples back and the box pays you. The owner (the LP) is never there; he skims 30 cents per trade. That is an AMM.

The stand does not read the news. When apples jump in price at the wholesale market next door, the stand still sells at yesterday's price, and the first person to notice empties the shelf and resells. The owner's loss is that person's profit, and he bleeds it every day unless enough ordinary customers come by that the 30-cent skims cover it. That is LVR.

Now a queue forms, and one person in it can see your shopping list and decides who goes in next. He sees you want 10 apples and will “accept up to 5% more,” so he goes in first and buys 3 (pushing the price up), lets you buy at the higher price, then sells his 3 back. You are the filling in the sandwich; his profit is precisely your 5%. His income is the rent on deciding who goes first.

Three fixes: let the queue auction “the right to decide the order” to the stand's owner (PBS); put your list in a sealed envelope (an encrypted mempool); or open the door once every ten minutes and charge everyone inside the same price (a batch auction) — the harshest, because it makes going first meaningless. And liquidation? The owner borrowed against his apples, the price crashes, and the lender must sell them. A notice saying “first to arrive gets 5% off” starts a footrace; a Dutch auction calling prices down lets the first person who finds it worthwhile step forward — and on the day of the blizzard, if only one person can reach the stand, he offers zero and carries the apples away.

## @misconceptions
- **“Impermanent loss is the money you lose when the price falls.”** — No. It is the shortfall relative to simply holding, and it appears when prices rise too: ETH goes from 2,000 to 2,200, the pool is worth 419,524, holding would be worth 420,000, and the 476 gap is exactly what the arbitrageur took. Its essence is the LP selling at a stale price to an informed counterparty ([[signaling-lemons|Stage 4.2]]'s adverse selection). LVR writes the cost as \(\sigma^{2}V/8\) — independent of volume, dependent only on volatility.
- **“AMMs discover prices on their own.”** — The constant-product formula quotes passively from the reserve ratio and consults no outside information; arbitrageurs bring the outside price in, and only when it pays them to. So a thin pool's price can be pushed anywhere by one large trade — the Mango Markets exploit worked because the protocol treated such a price as real. An AMM is a mechanism for distributing liquidity, not for discovering prices ([[hayek-critique|Stage 13.3]]'s knowledge problem).
- **“A bigger liquidation discount makes the protocol safer.”** — The discount is a bounty for keepers, and a fixed bounty triggers a Tullock contest: 20 bots chasing 3,250 dissipate roughly 3,088 of it to block producers in gas, the keepers barely profit, and the borrower loses all of it. A Dutch auction lets the price fall from above until the first keeper strikes, settling near the keeper's true cost without needing several bidders in the room — the zero-bid Black Thursday was precisely an English auction starved of bidders by congestion.
- **“MEV is a hack; patch the bug and it's gone.”** — MEV is the rent on ordering, not a bug: as long as someone decides the sequence of transactions, someone will pay to go first. Roughgarden (2021) proved no fee mechanism can be incentive compatible for users and producers and collusion-proof at once. What can be done is to redirect the rent (PBS to validators, MEV-Share back to users) and to remove specific bad forms (uniform-price batches make sandwiches unprofitable). Arbitrage and liquidation MEV are things the system actually needs.
- **“Batch auctions and encrypted mempools solve everything.”** — Batch auctions add latency and solver trust and can be gamed across batches; encrypted mempools rely on a decryption committee not colluding and cannot stop statistical blind front-running; PBS concentrates the rent in a few builders ([[case-cartels|Stage 15.6]]'s cartel risk). Each fix is a trade-off on [[mechanism-checklist|Stage 16.3]]'s checklist, not a free lunch — which is why every row of this lesson's closing table has a highlighted cell.

## @quiz
1. A pool holds 100 ETH and 200,000 USDC (\(x \cdot y = k\)). Ignoring fees, how much USDC does it cost to buy 10 ETH, and what is the price impact (execution price versus the pre-trade price)?
   - [ ] 20,000 USDC; 0%
   - [x] 22,222 USDC; about 11%
   - [ ] 24,691 USDC; about 23%
   - [ ] 20,202 USDC; about 1%
   > After the trade \(x = 90\) and \(y = 20{,}000{,}000/90 = 222{,}222\), so you pay **22,222** at an average of 2,222 — **11.1%** above 2,000. The 23.5% figure is the rise in the post-trade marginal price (2,469), not the execution price; 20,202 / 1% is what a pool ten times deeper would charge.

2. The outside market moves ETH to 2,200 and an arbitrageur brings the pool above into line. Roughly how much does the LP lose relative to holding, and where does the money go?
   - [x] About 476 USDC, exactly the arbitrageur's profit
   - [ ] About 20,000 USDC, burned by the protocol
   - [ ] Nothing, because the LP collected fees
   - [ ] About 2,000 USDC, paid to the block producer
   > After arbitrage the pool holds 95.35 ETH + 209,762 USDC, worth 419,524; holding would be worth 420,000. The **476** gap is exactly the arbitrageur's profit from buying 4.65 ETH at an average of 2,098 and selling at 2,200. That is the source of impermanent loss / LVR: the LP sold at a stale price to an informed trader. Fees are a separate income stream, and whether they cover the loss depends on turnover.

3. Which is the most accurate mechanism-design explanation of MakerDAO's zero-bid auctions on March 12, 2020?
   - [ ] An integer-overflow bug in the smart contract
   - [ ] The oracle reported a wrong price
   - [x] An English auction needs several competitors, and network congestion kept the other bidders out of the blocks
   - [ ] The Dutch auction's starting price was set too low
   > The flip auctions of the time were English (ascending); with congestion and spiking gas, most bots' bids never reached the chain, and the lone bidder present could win with 0 DAI. The code ran as designed; the failed premise was “enough competitors” — the congestion-robustness line of [[mechanism-checklist|Stage 16.3]]'s checklist. Liquidations 2.0 then switched to Dutch auctions, where one bidder is enough to set a price.

4. A victim wants to buy ETH with 22,222 USDC and sets a 5% slippage tolerance. Which change most directly makes a sandwich attack unprofitable?
   - [ ] Raising the pool fee from 0.3% to 1%
   - [x] Routing the trade through a uniform-price batch auction, so everyone in the batch clears at the same price
   - [ ] Raising the tolerance to 10% so the trade is more likely to succeed
   - [ ] Splitting the trade into ten smaller orders sent one after another
   > The sandwich profit comes from the **sequence** — buy first, let you fill worse, sell back. A uniform clearing price makes the attacker's buy and sell settle at one price, so profit is zero minus fees — the logic of CoW Swap and of Budish–Cramton–Shim's frequent batch auctions. A higher tolerance enlarges the profit (tolerance is the price you quote your attacker); split orders in a public mempool can each be sandwiched; a higher fee only thins the profit without removing it.

5. Proposer–builder separation (PBS) auctions block-building rights to builders. From a mechanism-design view, what are its main benefit and its new risk?
   - [ ] Benefit: all MEV is eliminated; risk: validator income falls
   - [x] Benefit: gas wars disappear and MEV revenue is shared across validators; risk: builder concentration brings censorship and cartel power
   - [ ] Benefit: every transaction is encrypted; risk: decryption latency
   - [ ] Benefit: sandwiches become impossible; risk: arbitrage vanishes and pool prices drift
   > PBS turns the open all-pay gas auction into a sealed first-price auction; the rent stops burning as gas and becomes proposer (validator) revenue. But block building has strong economies of scale, and public statistics show a few builders producing most blocks for long stretches — [[case-cartels|Stage 15.6]]'s concentration and collusion risk. PBS does not eliminate MEV (sandwiches can still occur inside a builder's block); it changes where the rent goes.

## @further
- [Milionis, Moallemi, Roughgarden & Zhang (2022), “Automated Market Making and Loss-Versus-Rebalancing” — the LVR paper](https://arxiv.org/abs/2208.06046)
- [Daian et al. (2019), “Flash Boys 2.0: Frontrunning, Transaction Reordering, and Consensus Instability in Decentralized Exchanges” — the paper that named MEV](https://arxiv.org/abs/1904.05234)
- [Budish, Cramton & Shim (2015), “The High-Frequency Trading Arms Race: Frequent Batch Auctions as a Market Design Response”, QJE](https://academic.oup.com/qje/article/130/4/1547/1916146)
- [Roughgarden (2021), “Transaction Fee Mechanism Design” — the mechanism-design analysis of EIP-1559 and its impossibility theorem](https://arxiv.org/abs/2106.01340)
- [Flashbots documentation: MEV, MEV-Boost and proposer–builder separation](https://docs.flashbots.net/)
