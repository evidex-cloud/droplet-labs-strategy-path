---
id: consensus-as-game
prereqs: folk-theorem, what-is-mechanism-design, coordination-focal, institutions-equilibria
demo: consensus-game-sim
---

# Consensus as a Game: Satoshi's Incentive Design & Proof of Stake

## @hook
A crowd of strangers who can change identities at will must agree on who owns what — with no bank, no court and no referee. That was the problem Satoshi Nakamoto faced in 2008. The answer was not a theorem but an **incentive design**: make voting costly (proof of work), make honesty pay (the block reward), and make the “longest chain” the focal point everyone watches. Consensus here is not proved; it is **played**. It is an equilibrium. This lesson takes the tools you already own — coordination games, repeated games, mechanism design, Ostrom's graduated sanctions, first-price auctions — and uses them to take Bitcoin's and Ethereum's consensus apart: when honest mining is an equilibrium, when selfish mining and 51% attacks pay, why proof of stake had to invent slashing, why a fork is a fight over a focal point, and which auction EIP-1559 replaced.

## @intuition
Picture a village that needs a public ledger: who paid whom, how much. The traditional solution is a trusted bookkeeper — a bank, a government, a payment company — who can cheat or be shut down. In the autumn of 2008 someone writing as “Satoshi Nakamoto” published a nine-page paper with a harder demand: **the ledger must work with no bookkeeper at all, and everyone must accept it.**

Why is that hard? Three layers.

First, **coordination**. Many versions of the ledger are possible and everyone must settle on one — [[coordination-focal|Stage 2.2]]'s coordination game, where which version is “correct” matters less than which one everyone accepts. And nobody can stand up and say “this one.”

Second, **malice**. In 1982 Lamport, Shostak and Pease posed “The Byzantine Generals Problem”: several armies must attack at once, some generals are traitors — how do the loyal ones act in concert? Byzantine fault tolerance has good solutions — but every one assumes you **know how many generals there are**.

Third, and fatally: **identities are free**. One person can open ten thousand accounts, so any “one person, one vote” scheme is broken by one person posing as ten thousand — the Sybil attack of [[dao-sybil|Stage 18.4]]. Byzantine tolerance fails because you cannot count the generals.

Nakamoto's move, in this course's language, was to **replace “one identity, one vote” with “one unit of cost, one vote.”** Want to vote? Burn electricity first: find a random number that makes the block's hash satisfy a condition. The computation is expensive, trivially verifiable and impossible to fake — open ten thousand accounts and you still have the same hash power. Then **pay the honest winner**: whoever finds the block receives new bitcoin plus fees. Finally, **tell everyone where to look**: the chain with the most accumulated work is the ledger.

Look hard at that last step. It is not a mathematical necessity; it is a **focal point**. Because everyone believes everyone else will follow the longest chain, each of them follows it — and so it really is the ledger. This is [[institutions-equilibria|Stage 12.5]]'s “institutions as equilibria”: the protocol is only the text of the rules; what makes them bind is an equilibrium in which nobody wants to deviate alone.

Hence the title. Bitcoin's security is not proved; it is the outcome of **rational miners doing the arithmetic and finding honesty most profitable**. The arithmetic flips when one miner controls more than a third of the hash power and is clever about it (selfish mining), or when a single transaction is worth more than an hour of attack costs. In 2022 Ethereum switched to proof of stake — swapping “burn electricity” for “post a bond” and “wasted work” for “slashing”: the same game with new incentives, and new holes.

For a founder the value here is not whether to launch a token. It is an extreme case study in **replacing trust with incentives when you cannot trust anyone**. That takes three conditions — deviations can be detected, deviations can be punished, players care about the future — exactly the conditions of [[folk-theorem|Stage 3.1]]'s repeated games, and no multi-party system without a boss escapes them.

**In this lesson we break it into five pieces:**

- **① Which game Nakamoto solved: Byzantine generals, free identities and a focal point**
- **② The mining game: why honesty is an equilibrium, and when selfish mining and 51% attacks pay**
- **③ Proof of stake: writing punishment into the protocol — slashing, nothing-at-stake and weak subjectivity**
- **④ Forks as coordination games: the block-size war, the DAO and EIP-1559**
- **⑤ What generalizes: five lessons for founders and investors, and consensus in the AI era**

## @mechanics
### ① Which game Nakamoto solved: Byzantine generals, free identities and a focal point

Write the problem as a game with the five-step method of [[five-step-modeling|Stage 16.1]].

**Players**: any number of identity-less nodes, joining, leaving and cloning themselves at will. **Strategies**: which chain tip to build on, whether to follow the block rules, whether to broadcast promptly. **Information**: the public chain is visible; unpublished blocks and true hash power are not. **Payoffs**: block rewards minus electricity and depreciation, plus price changes for holders. **Timing**: infinitely repeated, one round every ten minutes or so.

Classical Byzantine fault tolerance (Lamport, Shostak and Pease 1982) proves that if fewer than \(n/3\) of \(n\) generals are traitors, the loyal ones can agree — but it assumes you **know \(n\)**. On the internet \(n\) is free: traitors can become 99% of \(n\) overnight. The problem is not “how to tolerate \(n/3\) bad actors” but “**how to make \(n\) mean anything at all**.”

Nakamoto's three moves, each mapping onto a concept from this course:

- **Make voting costly**: proof of work. To propose a block you must find a nonce that puts the block's hash below a target — roughly 2 to the 78th attempts on average at 2024 difficulty, adjusted automatically. Every attempt costs electricity; only success yields a vote. Identities are free, hash power is not, so Sybils are priced out — [[dao-sybil|Stage 18.4]]'s Sybil resistance in its crudest, most robust form.
- **Make honesty pay**: the block producer gets the subsidy (50 BTC in 2009, halving every 210,000 blocks, 3.125 BTC since April 2024) plus the block's fees. This is [[what-is-mechanism-design|Stage 5.1]]'s core move — make the behavior you want the behavior that earns most.
- **Make everyone look the same way**: nodes accept the chain with the most accumulated work (“the longest chain”). Nothing enforces this — a node can follow any chain — but coins mined off the chain everyone else follows are worthless, so you follow it too. **The longest-chain rule is a focal point** ([[coordination-focal|Stage 2.2]]), collapsing countless possible ledgers into one.

Together they form a familiar structure: **the protocol is the rules; the equilibrium is what makes the rules work.** [[institutions-equilibria|Stage 12.5]] said a constitution nobody expects others to obey is a sheet of paper; Bitcoin's code, absent the expectation that others follow the longest chain, is just an open-source program. Consensus is not a theorem but an equilibrium — “code is law” is half right: code defines the game, the equilibrium is the law.

### ② The mining game: why honesty is an equilibrium, and when selfish mining and 51% attacks pay

**The honest-mining equilibrium.** Suppose miner A has 30% of the hash power and the other 70% mines honestly on the longest tip. Honest, A finds 3 blocks in 10 — revenue share equals hash share. If A instead builds on a stale tip, its 30% must catch a chain growing at 70% speed; it falls ever further behind and its coins are worthless. So **when no coalition controls a majority, “mine honestly on the longest chain” is a Nash equilibrium**.

It is not the only equilibrium, and it does not hold under all conditions. Two famous deviations.

**Deviation one: selfish mining (Eyal and Sirer 2014).** When A finds a block it **does not broadcast it**, mining privately on top while honest miners waste power on the stale public tip; when they find a block, A publishes its longer private chain and orphans theirs. A does not mine more; it makes others mine for nothing. With hash share \(\alpha\) and connectivity \(\gamma\) (the fraction of honest power that lands on A's side of a tie), Eyal and Sirer's revenue share is

$$
\begin{aligned}
&R(\alpha, \gamma) = \dfrac{\alpha(1-\alpha)^{2}\bigl(4\alpha + \gamma(1-2\alpha)\bigr) - \alpha^{3}}{1 - \alpha\bigl(1 + (2-\alpha)\alpha\bigr)}\\[6pt]
&\text{and } R(\alpha, \gamma) > \alpha \text{ whenever } \alpha > \dfrac{1-\gamma}{3-2\gamma}\text{:}\\
&\qquad\text{withholding beats honesty}
\end{aligned}
$$

Three points. With \(\gamma = 0\) (A poorly connected) the threshold is \(1/3\): at \(\alpha = 0.3\), \(R \approx 27.3\%\), below honest, so don't; at \(\alpha = 0.4\), \(R \approx 48.4\%\), eight points above hash share. With \(\gamma = 0.5\) the threshold falls to 25% and \(\alpha = 0.3\) already yields 32.7%. With \(\gamma = 1\) the threshold is 0 — **a miner of any size should withhold**. “Majority means safe” is wrong: the threshold is a third or less, and Sapirshtein, Sompolinsky and Zohar 2016 pushed the \(\gamma = 0\) threshold to about 23.2% with optimal withholding policies.

<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Selfish mining: revenue share R against hash share α (Eyal–Sirer 2014)</text><line x1="90" y1="250" x2="600" y2="250" stroke="var(--line)" stroke-width="1.5"/><line x1="90" y1="250" x2="90" y2="45" stroke="var(--line)" stroke-width="1.5"/><text x="90" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">0</text><text x="203" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">0.1</text><text x="317" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">0.2</text><text x="430" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">0.3</text><text x="543" y="266" text-anchor="middle" font-size="10.5" fill="var(--muted)">0.4</text><text x="600" y="284" text-anchor="end" font-size="11" fill="var(--muted)">hash share α →</text><text x="82" y="254" text-anchor="end" font-size="10.5" fill="var(--muted)">0</text><text x="82" y="197" text-anchor="end" font-size="10.5" fill="var(--muted)">0.2</text><text x="82" y="140" text-anchor="end" font-size="10.5" fill="var(--muted)">0.4</text><text x="82" y="83" text-anchor="end" font-size="10.5" fill="var(--muted)">0.6</text><text x="60" y="150" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 60 150)">revenue share R →</text><line x1="90" y1="250" x2="600" y2="121" stroke="var(--blue)" stroke-width="2" stroke-dasharray="6 4"/><text x="596" y="150" text-anchor="end" font-size="10.5" fill="var(--blue)">honest: R = α</text><polyline points="90,250 118,249 147,247 175,244 203,240 232,234 260,228 288,221 317,213 345,204 373,194 402,184 430,172 458,159 487,145 515,130 543,112 572,91 600,64" fill="none" stroke="var(--red)" stroke-width="2.5"/><polyline points="90,250 118,246 147,241 175,236 203,229 232,222 260,215 288,207 317,198 345,189 373,179 402,168 430,157 458,144 487,131 515,116 543,100 572,80 600,56" fill="none" stroke="var(--orange)" stroke-width="2.5"/><line x1="468" y1="250" x2="468" y2="95" stroke="var(--red)" stroke-width="1" stroke-dasharray="3 3"/><text x="472" y="88" text-anchor="start" font-size="10.5" fill="var(--red)">γ=0 threshold α=1/3</text><line x1="373" y1="250" x2="373" y2="95" stroke="var(--orange-ink)" stroke-width="1" stroke-dasharray="3 3"/><text x="369" y="92" text-anchor="end" font-size="10.5" fill="var(--orange-ink)">γ=0.5 threshold α=1/4</text><text x="540" y="52" text-anchor="end" font-size="10.5" fill="var(--orange-ink)">selfish, γ=0.5</text><text x="540" y="70" text-anchor="end" font-size="10.5" fill="var(--red)">selfish, γ=0</text></svg><figcaption>The dashed line is honest mining (revenue = hash share). The two solid curves are the selfish miner's revenue share: below the threshold they run under the dashed line (withholding loses), above it they run over (withholding pays). Better connectivity γ lowers the threshold — security is not “anything under a half is fine.”</figcaption></figure>

**Deviation two: the 51% attack and the double spend.** A majority can erase a “confirmed” payment: pay a merchant, wait for delivery, secretly mine from the block before the payment a chain that omits it, overtake the public chain and publish — the coins are back. Nakamoto's white paper gives the catch-up probability: with attacker share \(q\) and honest share \(p = 1 - q\), an attacker \(z\) blocks behind catches up with probability roughly

$$
\begin{aligned}
&P(z) = 1 - \sum_{k=0}^{z} \frac{\lambda^{k} e^{-\lambda}}{k!} \cdot \Bigl[1 - (q/p)^{z-k}\Bigr],\quad \text{with } \lambda = z \cdot q/p\\[6pt]
&q = 0.1,\ z = 6:\ P \approx 0.02\%;\qquad q = 0.3,\ z = 6:\ P \approx 13\%;\\
&q = 0.45,\ z = 6:\ P \approx 77\%;\qquad q \ge 0.5:\ P = 1
\end{aligned}
$$

The “six confirmations” rule of thumb comes from here: against a 10% attacker six blocks make a reversal all but impossible; against a 45% attacker they stop nothing.

How expensive is a 51% attack? Eric Budish's “The Economic Limits of Bitcoin and Anonymous, Decentralized Trust” (2018, revised 2022) gives this lesson's most important first-principles derivation. Two equations:

- **Free entry**: anyone can buy machines and start mining. In equilibrium the total cost of mining a block \(\approx\) the reward for the block. With a per-block reward \(P\) (subsidy plus fees), one hour of network-wide hash power (six blocks) costs \(\approx 6P\).
- **Incentive compatibility**: an attack must not pay, so \(\text{attack cost} > \text{attack gain}\). Renting majority hash power for a six-block window costs on the order of \(6P\) (a little more, since you must exceed the whole network). The security condition is therefore roughly **\(6P > V\)**, where \(V\) is the largest amount that can be double-spent inside the window.

Plug in numbers: a 3.125 BTC subsidy at roughly $60,000 makes \(P\) about $200,000 and \(6P\) about $1.2 million. **From first principles, Bitcoin's hourly security budget is a little over a million dollars**, while the value settled per hour is far larger. Budish's conclusion: a system that protects a **stock** (double-spendable value) with a **flow** (the block reward) must run an enormous security budget or be attackable on paper. The same logic explains the worry about halvings: Carlsten, Kalodner, Weinberg and Narayanan 2016 show that once miners live on fees alone, a miner may prefer to “undercut” — re-mine the previous block to grab its fees — and the honest-mining equilibrium itself loosens.

Steelman the other side first. One, **you cannot rent the hash power**: Bitcoin's hash comes from special-purpose chips (ASICs); assembling a majority means buying tens of billions of dollars of machines — a flow cost becomes a stock cost. Two, **the attacker breaks its own bowl**: a successful attack crashes the price, and ASICs are useless for anything else, so hardware and coins depreciate together. Three, **coordination costs**: an attack needs several pools to collude, and [[case-cartels|Stage 15.6]] showed how fragile cartels are. Budish's answer is hard: each reply rests on “the machines can mine only this coin” and “the attack is surely noticed and crashes the price” — extra assumptions, not protocol guarantees. On small chains they fail: Ethereum Classic suffered 51% attacks in January 2019 and August 2020 (double spends reported from about a million to several million dollars each) and Bitcoin Gold's May 2018 attack reportedly double-spent about $18 million — all with rentable general-purpose hash. **Flow security on small chains is a real failure mode.**

Finally, **mining pools**. A lone miner's income variance is enormous, so miners pool hash and share by contribution — risk sharing bought with concentration. Pools turn a crowd into a handful of large players who can watch, and collude with, one another; [[case-cartels|Stage 15.6]]'s cartel logic applies unchanged. The top few pools have long summed to nearly half the network. They have not attacked because, as in any repeated game ([[folk-theorem|Stage 3.1]]), they value future income — not because the protocol stops them.

### ③ Proof of stake: writing punishment into the protocol — slashing, nothing-at-stake and weak subjectivity

On 15 September 2022 Ethereum completed “the Merge,” switching to proof of stake. To keep the ledger you post a 32 ETH bond and become a validator; the protocol randomly picks a proposer for each block and the rest vote; at the end of each 6.4-minute “epoch,” a checkpoint with votes from more than two-thirds of the stake is “finalized.” The foundational paper is Buterin and Griffith 2017, “Casper the Friendly Finality Gadget,” later combined with a fork-choice rule into Gasper.

Proof of work has rewards but no punishments: the worst case is wasted electricity. Proof of stake's key innovation is to **design the punishment in**. A validator that signs two conflicting blocks (double-signs) can be reported by anyone who submits the two signatures; the protocol confiscates part of its bond and rewards the whistleblower. This is **slashing**.

Why is it necessary? Consider **nothing at stake**. Early proof-of-stake designs had no slashing, so a rational validator's best response at a fork was to **vote on every branch**: voting is free, voting everywhere guarantees the reward whichever branch wins, voting on one risks backing the loser. A 320 ETH stake earns roughly 0.0001 ETH per epoch; one chain yields 0.0001 times its chance of winning, all chains yield 0.0001 for sure. So everyone votes everywhere, forks never resolve, and there is no consensus. Add slashing: a detected double-sign costs at least \(1/32\) of the stake (Ethereum's base penalty — 10 ETH here), so the expected net gain becomes \(0.0001 - 0.9 \times 10 \approx -9\). **A punishment one order of magnitude above the deviation gain flips the equilibrium.** This is [[what-is-mechanism-design|Stage 5.1]]'s principle: don't abolish the motive to deviate; make deviation unprofitable.

Two details line up with old friends. First, **punishment is cheap for the punisher** — the whistleblower submits two signatures and collects a reward. [[folk-theorem|Stage 3.1]] taught that the hard part of a repeated game is getting punishers to act; slashing drives the cost of enforcement to nearly zero. Second, the **correlation penalty**: the slashed fraction rises with the total stake slashed in the same window — a lone slip loses the base amount, a third of the stake misbehaving together loses everything. That is [[commons-ostrom|Stage 12.2]]'s Ostrom, graduated sanctions in code.

The price is two new assumptions. First, **long-range attacks and weak subjectivity**. Under proof of work, rewriting distant history means re-burning all the electricity since. Under proof of stake, a validator that exited long ago can use its old keys to sign, for free, an alternative chain branching from back then — slashing has no purchase on someone who has left. Buterin conceded in a 2014 post that proof of stake plugs the hole with “weak subjectivity”: a new node must sync from a trusted recent checkpoint, and that checkpoint comes from social consensus. **The social layer re-enters the protocol.** Second, **stake concentration**. Around 2025 roughly a third of all ETH was staked, and the share staked through the liquid-staking protocol Lido has hovered between a quarter and a third; the community has openly debated “self-limiting” below one third, Casper's safety threshold — [[case-cartels|Stage 15.6]]'s concentration-and-collusion problem in new clothes.

Inside Budish's framework, the gain is precise. A proof-of-work attack costs a **flow**: rent an hour of hash and the machines remain. A proof-of-stake attack costs a **stock**: breaking finality requires a third of the stake to double-sign, and that third is **destroyed**. Take the same annual security budget — $1 billion of issuance. In proof of work it buys an attack threshold of roughly $114,000 per hour; in proof of stake at a 4% yield it implies $25 billion of stake and an attack cost of about $8.3 billion. **Each dollar of security budget buys orders of magnitude more attack cost.** The price is equally clear: it assumes misbehavior is detectable, slashing enforceable, and the social layer willing to coordinate a recovery. To some that is a feature (humans were always the final arbiter); to others a regression (Bitcoin's whole point was to need none). Both are serious positions.

### ④ Forks as coordination games: the block-size war, the DAO and EIP-1559

When the rules have to change, consensus shows its true shape: a game over a focal point.

**Soft forks and hard forks.** A soft fork tightens the rules: new blocks still look valid to old nodes, so once a majority upgrades the minority is dragged along. A hard fork loosens them: old nodes reject the new blocks and the chain splits, with every holder owning coins on both. Soft fork: the minority is carried. Hard fork: the minority can walk.

**The 2017 block-size war** is a textbook coordination game. One camp wanted to raise the 1 MB block limit directly (the future Bitcoin Cash); the other wanted Segregated Witness (SegWit), a capacity increase deliverable as a soft fork. Four kinds of players held vetoes: miners choose which chain to mine, users and merchants whose coins to accept, exchanges which chain to call “BTC,” developers which client to maintain. In [[coordination-focal|Stage 2.2]]'s matrix, the simplest version pits miners against users: both on A yields \((4, 3)\), both on B yields \((3, 4)\), a mismatch \((0, 0)\) — two pure equilibria, nobody wants to be stranded, and the only question is **which one**.

<table class="pm"><tr><th></th><th>Users: chain A</th><th>Users: chain B</th></tr><tr><th>Miners: chain A</th><td class="hl">4, 3</td><td>0, 0</td></tr><tr><th>Miners: chain B</th><td>0, 0</td><td class="hl">3, 4</td></tr></table>

How was it settled? Not by hash power — SegWit never had enough miner support through the first half of 2017 — but by a **public signal**: the User-Activated Soft Fork (UASF, BIP 148) announced that from 1 August nodes running it would reject blocks not signalling SegWit. It commanded little hash power, but it was a declaration everyone could see. Miners swung at the last moment; SegWit activated on 24 August; the holdouts split off Bitcoin Cash on 1 August; the SegWit2x compromise was cancelled in November for lack of user and exchange support. **The winner was not the plan with the most hash power but the plan most people expected to win** — Schelling's focal point at billion-dollar scale. The demo's third tab lets you watch a small public signal flip the outcome.

**The 2016 DAO fork** teaches the opposite lesson: social consensus can overrule the ledger. The DAO, then Ethereum's largest smart contract, was drained in June of about 3.6 million ETH (roughly $50 million at the time) through a flaw in its code — an attack that was “legal” in code. One camp said “code is law”; the other called it theft and demanded a hard fork to return the funds. On 20 July the fork went through; the majority followed the new chain (today's Ethereum), a minority stayed on Ethereum Classic. In [[institutions-equilibria|Stage 12.5]]'s language: **the ledger is the rules, the rules bind through an equilibrium, and the equilibrium is supplied by people.** It is a precise definition of “trustless”: trust in a particular intermediary is removed; trust in the community's majority is not.

**EIP-1559**, activated on 5 August 2021, was a pure mechanism-design upgrade to the fee market. Before it, fees were a first-price sealed-bid auction ([[four-auctions|Stage 6.1]]): each user named a price, producers filled blocks from the top, winners paid their bids. Every first-price pathology showed up: nobody knew what to bid — too low and the transaction sat for hours, too high and you overpaid — and every demand spike sent prices lurching. EIP-1559 replaced it with a **base fee plus tip**: the protocol posts a base fee computed from how full the previous block was (up by at most 12.5% above target, down below it), users decide only “do I want it at this price?” and add a small tip; blocks can stretch to twice the target to absorb spikes. From a base fee of 50, six full blocks give \(50 \times 1.125^{6} \approx 101\) — a smooth doubling instead of a first-price lurch from 50 to 300 within one block.

The decisive stroke is that **the base fee is burned**, not paid to the producer. Roughgarden's 2021 analysis explains why: a producer who received the base fee would stuff blocks with fake transactions to raise it, or collude with users off-chain to bypass it. Burned, it is a matter of indifference to producers, who care only about tips — incentive compatible for producers — and for users, outside congestion, honest bidding (the minimal tip) is optimal. A verdict on [[four-auctions|Stage 6.1]] delivered on-chain: **when bidders do not know the distribution of rival values, posting a price beats making them guess one.** [[amm-mev|Stage 18.3]] on MEV shows this mechanism's next battleground.

### ⑤ What generalizes: five lessons for founders and investors, and consensus in the AI era

**One: the three preconditions for replacing trust with incentives.** Every design decision in Nakamoto and Casper satisfies the same triad: deviations are **detectable** (orphaned blocks, double-sign evidence), **punishable** (wasted electricity, slashed bonds), and players **care about the future** (sunk hardware, locked stake). These are the conditions of [[folk-theorem|Stage 3.1]]'s folk theorem. Designing any multi-party system without a boss — cross-company supply-chain records, data sharing among hospitals, automated settlement — ask those three questions first; miss one and the prettiest code is cheap talk ([[cheap-talk|Stage 4.4]]).

**Two: the security budget is a cost of doing business.** Budish's formula holds for any system that protects a stock with a flow: fraud teams, moderation, insurance reserves. Cut it to the bone and you end up like ETC and BTG, where an hour of attack was cheaper than a bank robbery. For investors (not investment advice), **annual security budget over market capitalization** is computable from first principles: Bitcoin's sits around 1%, while a chain with a $1 billion market cap and a $2 million security budget is far more fragile. Validator or pool concentration is another protocol risk you can measure directly.

**Three: focal points and the social layer matter more than code.** The 2017 winner was not the plan with the most hash power; the 2016 ledger was rewritten; proof of stake states in writing that it needs social consensus for checkpoints. **What you can put in code is only the game; the equilibrium lives in expectations** ([[coordination-focal|Stage 2.2]], [[institutions-equilibria|Stage 12.5]]). So governance — who proposes, who vetoes — is part of the security model, not an appendix; [[token-governance|Stage 18.2]] is devoted to it.

**Four: a mechanism upgrade is itself a game.** EIP-1559 took more than two years: miners opposed it (it cut their revenue), users and developers backed it, and what tipped it was the approaching Merge devaluing the miners' veto. Rule-changers are players too; [[voting-social-choice|Stage 12.3]] and [[token-governance|Stage 18.2]] unpack this layer.

**Five, for founders outside crypto: consensus mechanisms are a template.** Any consortium, standard or shared data system answers the same question — how do mutually distrustful participants agree on one record nobody can alter alone? You may not need a blockchain, but you need its three ingredients: costly participation, rewards for honesty, a public focal point.

**Three new questions for the AI era.** First, **AI agents as miners and validators**. They are perfect long-horizon players: never tired, never fat-fingering a double-sign — and never abandoning a profitable deviation out of embarrassment. [[ai-agents-players|Stage 19.1]] argues that with strictly payoff-maximizing programs as players, equilibrium analysis gets more accurate: a selfish-mining threshold goes from “exists in theory” to “someone will do it.” Second, **attack discovery**: adversarial search once done by human researchers can now be run by models, and [[compute-llm-auctions|Stage 19.3]] covers the race between formal verification and automated attack search. Third, **does AI reduce or increase the need for trustless consensus?** Trustworthy AI intermediaries might make decentralized ledgers redundant — or, when nobody can audit an AI's decisions, an unalterable public record becomes more necessary, not less. Decentralized compute networks are trying “proof of useful work,” swapping hashing for model training, but cheap verifiability remains the open problem.

**Honest limits.** Nakamoto consensus is probabilistically secure and rests on assumptions: bounded network delay, revenue-seeking miners, no majority collusion. Proof-of-work energy use is a genuine externality ([[public-goods|Stage 12.1]]: security is a public good, electricity a private cost), and calling it “the necessary price of security” is a position, not a conclusion. Proof of stake trades energy for dependence on detection, slashing and social coordination — Bitcoiners see a return to “trusting people”; Ethereans answer that people were always the final arbiter, so design it in. Each side is partly right: **no consensus mechanism eliminates trust; each merely relocates it and attaches a different price.**

## @analogy
Imagine a village that must keep accounts — who paid whom — and the whole village must agree on one version. There used to be a bookkeeper everyone trusted. The bookkeeper has fled, and half the village is now strangers who can change their names at will.

The old headman (Nakamoto) devises a scheme. To write the next page you must first haul a large stone down from the mountain. Hauling is exhausting, but anyone can see at a glance whether you did it, and ten names cannot haul ten times. Whoever brings a stone writes a page and gets a sack of rice. Several ledgers? The headman says: **accept the one with the tallest pile of stones.** Nothing forces this — but accept a different ledger and nobody honors your rice, so everyone watches the tallest pile. That is consensus: not a truth someone announced, but everyone expecting everyone to look at the same pile.

Two clever villagers soon appear. One hides his stone, waits for someone else to make a wasted trip, then produces it and voids the other's page — selfish mining, which beats honest hauling once his household has more than a third of the village's labor. The other hires half the village and tears out last week's page to rewrite it — the 51% attack, worth doing only if the money in that page exceeds half the village's wages for an hour.

The neighboring village (Ethereum) changes the rules: no more stones. To write a page you first tie up an ox at the village hall. Keep the books properly and you get a lamb at year's end; get caught writing two versions of the same page and the ox is confiscated, a leg going to whoever caught you. Tying up an ox takes no effort, so confiscation is essential — otherwise everyone would sign every version. But someone who has moved away has already collected his ox, and his old signature can still forge a page, so newcomers must first ask the neighbors “which page is the real one lately?” One village says “I trust only stones.” The other says “in the end you always trust the neighbors, so write it into the rules.” Both are right — they have simply put trust in different places and given it different prices.

## @misconceptions
- **“As long as no attacker has 51% of the hash power, Bitcoin is secure.”** — Wrong twice over. Selfish mining (Eyal–Sirer 2014) already beats honesty above a third of the hash power, lower still with good connectivity, and Sapirshtein et al. 2016 showed optimal strategies profit from roughly 23%. And whether a 51% attack pays is an economic question, not a hash-power one: whenever an hour of attack costs less than the amount that can be double-spent, someone may rent the hash power — as happened to ETC and BTG.
- **“Consensus is mathematically proved, so it cannot fail.”** — Nakamoto consensus has no deterministic safety proof. Its security is probabilistic (six confirmations only push a 10% attacker's reversal odds to roughly 0.02%) and rests on assumptions: an honest majority, bounded network delay, miners who seek revenue rather than destruction. More fundamentally, the longest-chain rule is a focal point that works because everyone expects it to work — consensus is an equilibrium, not a theorem.
- **“Proof of stake just swaps burning electricity for posting money; it's the same thing.”** — The difference is punishment. Proof of work has only rewards; the worst case is wasted electricity. Proof of stake adds slashing, converting the cost of deviation from an opportunity cost into a direct loss — which is what solved “nothing at stake.” The price is new assumptions: misbehavior must be detectable and provable, exited validators can sign a fake chain for free (long-range attacks), so socially agreed checkpoints (weak subjectivity) are needed. Security went up; trust moved.
- **“Code is law; on-chain history can never be changed.”** — After the 2016 DAO exploit, Ethereum hard-forked to return the stolen ETH, and the majority followed. In Bitcoin's 2017 SegWit fight the outcome was decided not by hash power but by the public expectations formed among exchanges, users and developers. Code defines the game; the equilibrium is set by people's expectations — institutions as equilibria ([[institutions-equilibria|Stage 12.5]]) holds on-chain too.
- **“EIP-1559 was meant to make fees cheaper.”** — Its goal was to make fees **predictable** and to fix the incentive flaws of a first-price auction, not to lower them: in congestion the base fee is still high. The real design points are two: replacing “guess the price” with “read the posted price,” so honest bidding is the user's best response; and burning the base fee rather than paying it to producers, so producers have no incentive to stuff blocks or collude with users off-chain (Roughgarden 2021).

## @quiz
1. Why did Nakamoto make “voting” expensive (proof of work)? What is the most fundamental reason?
   - [x] Because on the internet identities are free, one-person-one-vote collapses when one person poses as ten thousand, and only costly votes resist Sybil attacks
   - [ ] To give bitcoin scarcity and value
   - [ ] Because Byzantine fault tolerance requires two-thirds of nodes to be honest
   - [ ] To make miners' income proportional to their hash power
   > Classical Byzantine fault tolerance assumes you know the number of participants \(n\); in an identity-free network \(n\) can be forged without limit. **Replacing “one identity, one vote” with “one unit of cost, one vote”** makes copies worthless — the most primitive form of Sybil resistance ([[dao-sybil|Stage 18.4]]). Scarcity and proportional income are consequences, not the motive.

2. Miner A has hash share \(\alpha = 0.3\) and connectivity \(\gamma = 0\) (in a tie, honest miners always see the rival's block first). By Eyal–Sirer, what is A's revenue share under selfish mining, and should it withhold?
   - [ ] About 33%; it should withhold
   - [ ] About 30%; it makes no difference
   - [x] About 27%; it should not — the threshold is \(1/3\)
   - [ ] About 48%; it should withhold
   > At \(\gamma = 0\) the threshold is \((1-\gamma)/(3-2\gamma) = 1/3\). With \(\alpha = 0.3\) below it, the formula gives \(R \approx 27.3\% < 30\%\), so withholding loses. **At \(\alpha = 0.4\), \(R \approx 48.4\%\)** is the profitable case. Higher connectivity lowers the threshold: at \(\gamma = 0.5\) it is \(1/4\), and \(\alpha = 0.3\) already pays.

3. What does Budish's “flow versus stock” argument say?
   - [ ] Bitcoin's price is determined by mining cost
   - [x] The cost of a proof-of-work attack is roughly the block-reward flow inside the attack window; if a double-spendable amount (a stock) exceeds it, the attack pays on paper
   - [ ] More mining pools mean more security because they check each other
   - [ ] As long as halvings continue, Bitcoin gets safer
   > Free entry makes per-block mining cost \(\approx\) the per-block reward \(P\); renting majority hash for a six-block window costs about \(6P\). The security condition is roughly **\(6P > V\)**. The steelmanned replies (ASICs cannot be rented, attackers wreck their own holdings) rest on extra assumptions that fail on small chains with rentable hash — the ETC and BTG attacks are the evidence. Halvings shrink \(P\), if anything.

4. What goes wrong in proof of stake without slashing?
   - [ ] Validators quit because there is no reward
   - [ ] Validators collude to raise fees
   - [ ] Validators withhold blocks like selfish miners
   - [x] Validators vote on every fork, because voting is free and voting everywhere is a sure win, so forks never resolve — the “nothing at stake” problem
   > Voting burns no electricity, so “vote on every branch” weakly dominates “vote on one.” Slashing turns the expected gain from double-signing from \(+0.0001\) into about \(-9\) (example: base penalty \(1/32 \times 320\) ETH, detection probability 0.9). **A punishment one order of magnitude above the deviation gain flips the equilibrium** — [[what-is-mechanism-design|Stage 5.1]]'s principle: make deviation unprofitable rather than abolish the motive.

5. Why does EIP-1559 burn the base fee instead of paying it to block producers?
   - [ ] To reduce ETH supply and push the price up
   - [ ] Because producers already earn enough
   - [x] If producers received the base fee they would have an incentive to stuff blocks with fake transactions to raise it, or to collude with users off-chain to bypass it; burning makes producers indifferent to the base fee, so the mechanism is incentive compatible for them
   - [ ] So that users no longer need to pay tips
   > This is the core of Roughgarden's 2021 analysis: **burning cuts the producer's motive to manipulate the base fee**, leaving only tips; and for users, outside congestion, honest bidding is the best response — no more guessing the clearing price. Deflation is a side effect, not the design goal.

## @further
- [Satoshi Nakamoto (2008), “Bitcoin: A Peer-to-Peer Electronic Cash System” — the nine-page white paper, including the catch-up probability](https://bitcoin.org/bitcoin.pdf)
- [Eyal & Sirer (2014), “Majority Is Not Enough: Bitcoin Mining Is Vulnerable” — selfish mining and the one-third threshold](https://arxiv.org/abs/1311.0243)
- [Eric Budish (2022), “The Economic Limits of Bitcoin and Anonymous, Decentralized Trust” — the flow-versus-stock security condition](https://www.nber.org/papers/w24717)
- [Buterin & Griffith (2017), “Casper the Friendly Finality Gadget” — slashing and finality in proof of stake](https://arxiv.org/abs/1710.09437)
- [Tim Roughgarden (2021), “Transaction Fee Mechanism Design” — the mechanism-design analysis of EIP-1559](https://arxiv.org/abs/2106.01340)
