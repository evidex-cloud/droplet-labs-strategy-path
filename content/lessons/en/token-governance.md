---
id: token-governance
prereqs: voting-social-choice, public-goods, startup-equity, consensus-as-game
demo: token-governance-lab
---

# Token & Governance Design: Voting, Quadratic Funding & Misaligned Incentives

## @hook
A token is not a new kind of money. It is a **ticket that bundles several rights into one transferable claim**: pay for the network's service, vote on its rules, share its fees, and get paid for early work. Bundling is what lets a network bootstrap itself out of nothing; it is also why every token carries a built-in conflict, because each right belongs to a different group with opposite interests — users want low fees, holders want high fees, speculators want volatility, contributors want issuance. This lesson takes the ticket apart with the tools of the first seventeen stages: **why one-token-one-vote is plutocracy by construction**, why quadratic funding is both beautiful and trivially breakable, how a flash loan buys a supermajority for one block, and where each of six classic post-2020 incentive failures went wrong. Mechanisms and history only — **none of this is investment or legal advice**.

## @intuition
Let's pull the word “token” out of the crypto fog and redefine it in the mechanism-design language of [[what-is-mechanism-design|Stage 5.1]]: **a token is a transferable claim that may carry up to four distinct rights.**

- A **use right**: pay for the network's service (like a phone card, or arcade credits).
- A **governance right**: vote on parameters, the treasury, upgrades (like a shareholder meeting).
- A **cash-flow right**: share in fees, benefit from buybacks (like a dividend).
- An **incentive role**: get paid in it for early contributions or for providing liquidity (like an option pool).

Once you see these four, you see nearly every headache in token design: **behind each right stands a group whose interests oppose the others'.** Users want low fees, holders high fees, speculators volatility, and contributors paid in tokens more issuance. An ordinary company keeps these four groups in separate contracts (customers pay, shareholders get dividends, employees hold options); a token stuffs them into one ticket, and the buffer disappears.

The second difference comes from [[startup-equity|Stage 10.5]]. Startup equity is nearly impossible to sell for years, and that illiquidity is **enforced long-termism**: everyone is chained to the same boat for four years or more, so the repeated game of [[folk-theorem|Stage 3.1]] is built in. A token can be sold on an exchange on day one. Unless vesting and lock-ups are written into the code, the game is **short** for most holders — take the gain and leave, no shadow of the future. Most incentive-failure stories since 2020 have this at their root.

The third problem is the social-choice problem of [[voting-social-choice|Stage 12.3]]. The commonest rule in token governance, “one token, one vote,” is **plutocracy by definition**: more money, more votes. And Arrow's and Gibbard–Satterthwaite's impossibility theorems ([[impossibility|Stage 5.4]]) do not stop applying because the ballots are tokens — strategic voting, agenda manipulation and cycles all carry over. Worse, on a blockchain votes can be **rented**. In April 2022 an attacker used a flash loan to borrow roughly two-thirds of a protocol's governance votes for a single block, passed a proposal that sent the treasury to himself, repaid the loan, and left with about 180 million dollars (as reported). Unthinkable at a shareholder meeting; one transaction on-chain.

But let the token optimists finish their argument first — this course steelmans before it criticizes. Programmable incentives really have done things equity cannot. Bitcoin and Ethereum organized the hashpower and capital of thousands of strangers with no company and no employees ([[consensus-as-game|Stage 18.1]]). The cold-start problem of [[platforms-as-designers|Stage 7.5]] can be attacked by handing early users *ownership*, something Uber could only do by burning cash on subsidies. Open participation — anyone can vote, propose, audit — is a genuine alignment gain. The question is never “can tokens do things?” but **“what attack surface do they open while doing them?”**

How to read this lesson: every case maps onto a tool you already own — quadratic funding meets the Sybil attack of [[dao-sybil|Stage 18.4]], liquidity mining the subsidized side of [[platforms-as-designers|Stage 7.5]], unlock schedules the vesting of [[startup-equity|Stage 10.5]], airdrops the screening of [[screening|Stage 4.3]]. At the end we assemble a [[mechanism-checklist|Stage 16.3]]-style checklist and turn to AI: when the “people” voting are agents that never sleep, the Sybil problem becomes an AI problem ([[ai-agents-players|Stage 19.1]]).

**In this lesson we break it into six pieces:**

- **① What a token is: one ticket, four bundled rights**
- **② Token voting as social choice: plutocracy, low turnout and flash loans**
- **③ Funding public goods with tokens: the beauty of quadratic funding and its fatal flaw**
- **④ Six misalignments, each mapped to a course tool**
- **⑤ A founder's checklist: first ask whether you need a token at all**
- **⑥ The AI era: voters who never sleep, and payment rails for agents**

## @mechanics
### ① What a token is: one ticket, four bundled rights

Let's put numbers on the bundling conflict. A protocol processes 1 billion dollars of volume a year, and its fee rate \(f\) is set by governance. Users are price-sensitive: every extra 0.1 percentage point of fee cuts volume by 15%. Holders receive all fees (assume the fee switch is fully on).

- \(f = 0.1\%\): volume 1.0 billion, fee revenue 1.0 million.
- \(f = 0.3\%\): volume \(1.0 \times 0.85^{2} \approx 0.72\) billion, revenue \(\approx 2.17\) million.
- \(f = 0.5\%\): volume \(\approx 0.52\) billion, revenue \(\approx 2.61\) million.
- \(f = 0.8\%\): volume \(\approx 0.32\) billion, revenue \(\approx 2.55\) million — now falling.

The holders' optimum is near 0.5%; the users' optimum is zero. If holders vote, the fee drifts toward 0.5%. An active user who holds no tokens has no say. That is the first cost of bundling: **when the governance right and the use right sit with different people, a vote becomes one group pricing another.**

The second cost is legal. The U.S. Howey test (1946) asks four questions: an investment of money, in a common enterprise, with an expectation of profit, derived mainly from the efforts of others. Four yeses make an “investment contract” under securities law, and a token with cash-flow and governance rights built by an identifiable team can easily score four out of four. In 2023 the SEC sued major exchanges, arguing that a list of tokens they listed were securities; the same year the Ripple ruling drew distinctions based on *to whom and how* a token was sold (as reported; the enforcement climate has shifted several times since). No legal conclusions here — only a mechanism fact: **the clearer a token's cash-flow right, the more it resembles a stock; the vaguer, the closer the reason to hold it comes to pure speculation.** That dilemma returns in the fee-switch case of ④.

The third difference is liquidity. Recall [[startup-equity|Stage 10.5]]: founder equity vests over four years with a one-year cliff; investors' preferred stock is essentially unsellable before an exit. That is **illiquidity as enforced long-termism** — [[folk-theorem|Stage 3.1]] said cooperation needs a shadow of the future, and a four-year lock is a manufactured shadow. Tokens are liquid by default; unless vesting is written into the smart contract, the best strategy for early investors and the team is often “sell at listing.” Hence a sentence this lesson repeats: **every discipline that equity design gets free from law and illiquidity, token design must write into code by hand.**

### ② Token voting as social choice: plutocracy, low turnout and flash loans

Move the [[voting-social-choice|Stage 12.3]] social-choice toolbox on-chain, starting with the commonest rule — **one token, one vote**.

Suppose a supply of 1,000,000 tokens. One “whale” holds 400,000 (40%); the remaining 600,000 are spread across 999 small holders (about 600 each). The whale supports a proposal; most small holders oppose it. Under one-token-one-vote the whale loses only if “no” votes exceed 400,000 — that is, if small-holder **turnout exceeds two-thirds**. In practice, participation in many DAO votes runs in the single-digit percentages (an order of magnitude; studies vary). Why so low? **Rational ignorance** ([[rent-seeking|Stage 12.4]]): reading a proposal costs a 600-token holder two hours, and her vote almost surely changes nothing; abstaining is rational. So a 40% whale is **decisive** in practice. That is not one DAO's failure; it is the rule's definition — more money, more votes, plus costly participation, equals plutocracy.

Gibbard–Satterthwaite ([[impossibility|Stage 5.4]]) is not on holiday either: with three or more options, any non-dictatorial rule can be manipulated — on-chain, most often through **agenda setting** and **voting cycles**.

Worse than plutocracy is **renting votes**. On 17 April 2022 the stablecoin protocol Beanstalk was attacked. The day before, the attacker had submitted a proposal transferring treasury assets to his own address. Then, in a single transaction, he flash-borrowed roughly a billion dollars of assets, converted them into the protocol's governance votes, cleared the two-thirds supermajority required by an “emergency commit” path, executed the proposal, moved out about 182 million dollars, and repaid the flash loan — **all inside one block**. In a company, weeks separate the record date from the vote; the on-chain fixes write those weeks back into code: **snapshot voting** (voting power is measured from a snapshot taken when the proposal is created, so tokens borrowed in the current block do not count) and a **time-lock** (execution is delayed 24–72 hours after passage, and a flash loan cannot survive past one block). The first tab of the demo lets you run this attack yourself.

Beyond one-token-one-vote there are five other rules, each blunting one face of plutocracy:

- **Delegation / liquid democracy** (the Compound and Uniswap delegate models from 2020): small holders delegate their votes to full-time representatives, once, indefinitely. It solves rational ignorance at the price of **re-concentration**: the top ten delegates often hold a majority between them.
- **Conviction voting** (Commons Stack / 1Hive, roughly 2019–2020): a vote's weight grows with how long the tokens have been locked behind it. It is a precise cure for rented votes and flash capital — borrowed tokens have no time — but does nothing against a **genuinely long-term whale**.
- **Quadratic voting** ([[voting-social-choice|Stage 12.3]]): casting \(v\) votes costs \(v^{2}\) tokens, so voting power is \(\sqrt{\text{tokens}}\). Back to our example: the whale's 400,000 tokens \(\to \sqrt{400000} \approx 632\) votes; each of the 999 small holders with 600 tokens \(\to \sqrt{600} \approx 24.5\) votes, about 24,470 in total. The whale goes from decisive to a 2.5% minority. **Beautiful — until the whale spreads 400,000 tokens across 10,000 wallets**: 40 tokens each, \(\sqrt{40} \approx 6.32\) votes each, 63,200 votes in total, and the whale wins again. In general, splitting \(B\) tokens across \(k\) identities multiplies quadratic voting power by \(\sqrt{k}\). This is the Sybil attack of [[dao-sybil|Stage 18.4]]: **any concave voting rule rewards splitting into clones.** Without identity, on-chain quadratic voting is one-token-one-vote with a pointless square root.
- **Optimistic governance**: proposals pass by default unless vetoed within a window. It turns “mobilize a majority” into “mobilize a minority of objectors,” cutting routine participation costs while keeping a veto.
- **Futarchy** (Robin Hanson, proposed around 2000, published 2013): vote on values, bet on beliefs — open a prediction market on “what will the target metric be if this passes?” and pick by price. It sidesteps rational ignorance in theory; in practice it has rarely been implemented (a few pilots in 2023–24), and both the market and the metric can be gamed.

Finally, the **constitutional layer**: what cannot be voted on at all. In 2016 The DAO was drained of about 3.6 million ETH (roughly 50 million dollars then), and the Ethereum community “rolled back” the theft with a hard fork — code overridden by the social layer outside it, with Ethereum Classic splitting off ([[consensus-as-game|Stage 18.1]]). The lesson is not whether the rollback was right but that **the outermost layer of any on-chain governance is always off-chain people**, so specify before launch what is not votable (“the treasury cannot go to a single address,” “vesting cannot be shortened”) and remove the most dangerous buttons rather than trusting majorities to stay benevolent.

### ③ Funding public goods with tokens: the beauty of quadratic funding and its fatal flaw

[[public-goods|Stage 12.1]] showed why public goods starve: many beneficiaries, few contributors. In 2018–2019 Buterin, Hitzig and Weyl proposed **quadratic funding**, carrying the logic of quadratic voting over to donations. The rule in one sentence: the money project \(j\) receives equals **the square of the sum of the square roots of its individual contributions**:

$$
\begin{aligned}
F_j &= \Bigl(\sum_i \sqrt{c_{ij}}\Bigr)^{2}\\
\text{matching} &= F_j - \sum_i c_{ij}\text{, paid from a matching pool}
\end{aligned}
$$

Two examples. Project A gets one donor giving 100: \(F = (\sqrt{100})^{2} = 100\), matching 0. Project B gets 100 donors giving 1 each: \(F = (100 \times 1)^{2} = 10{,}000\), matching 9,900. Same 100 out of donors' pockets; **the project with many supporters receives a hundred times the money.** That is not arbitrary: the paper proves that, with individually rational donors, the rule's equilibrium is the **efficient level of provision** — each marginal contribution is amplified by the match until it equals its marginal value to everyone, the VCG logic of [[vcg|Stage 5.3]] moved into donations. Gitcoin has used it for open-source grants since 2019 and has distributed tens of millions of dollars cumulatively (approximate).

<figure><svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif"><text x="320" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Quadratic funding: the same 100, split across k wallets, becomes k times the money</text><rect x="50" y="42" width="250" height="212" rx="8" fill="var(--surface-2)" stroke="var(--line)"/><text x="175" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">1 wallet × 100</text><circle cx="175" cy="106" r="24" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/><text x="175" y="110" text-anchor="middle" font-size="11" fill="var(--ink)">100</text><text x="175" y="156" text-anchor="middle" font-size="11" fill="var(--muted)">Σ√c = √100 = 10</text><text x="175" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">F = 10² = 100, matching 0</text><rect x="70" y="214" width="2" height="14" fill="var(--blue)"/><text x="80" y="226" font-size="10.5" fill="var(--muted)">funding 100 (×1)</text><rect x="340" y="42" width="250" height="212" rx="8" fill="var(--surface-2)" stroke="var(--red)" stroke-dasharray="4 3"/><text x="465" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--red)">Same person, 100 wallets × 1 (Sybil)</text><g fill="var(--red-soft)" stroke="var(--red)" stroke-width="1"><circle cx="395" cy="96" r="5"/><circle cx="412" cy="96" r="5"/><circle cx="429" cy="96" r="5"/><circle cx="446" cy="96" r="5"/><circle cx="463" cy="96" r="5"/><circle cx="480" cy="96" r="5"/><circle cx="497" cy="96" r="5"/><circle cx="395" cy="114" r="5"/><circle cx="412" cy="114" r="5"/><circle cx="429" cy="114" r="5"/><circle cx="446" cy="114" r="5"/><circle cx="463" cy="114" r="5"/><circle cx="480" cy="114" r="5"/><circle cx="497" cy="114" r="5"/></g><text x="512" y="118" font-size="11" fill="var(--red)">… 100 in all</text><text x="465" y="156" text-anchor="middle" font-size="11" fill="var(--muted)">Σ√c = 100 × √1 = 100</text><text x="465" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="var(--red)">F = 100² = 10,000, matching 9,900</text><rect x="360" y="214" width="200" height="14" fill="var(--red)"/><text x="465" y="244" text-anchor="middle" font-size="10.5" fill="var(--red)">funding 10,000 (×100)</text></svg><figcaption>The core formula F = (Σ√c)² rewards the number of supporters rather than the amount given — which is exactly its beauty and its hole. One person, the same 100, split across k wallets: funding is multiplied by exactly k (400 for four wallets, 10,000 for a hundred). Pairwise bounds push the match between correlated wallets back down.</figcaption></figure>

The hole is in the formula. One donor splits 100 into \(k\) wallets of \(100/k\) each: \(\sum\sqrt{c} = k \times \sqrt{100/k} = \sqrt{100k}\), so \(F = 100k\). **Split it \(k\) ways and the money is multiplied by \(k\).** Every good property of quadratic funding rests on “one wallet = one person,” and on-chain wallets are free.

There are three layers of defense. The first is **identity**: Gitcoin Passport (2022) lets donors accumulate a “humanity score” from multiple credentials, and contributions from low-scoring wallets receive discounted matching; the more radical version is **proof of personhood**. The second is the **pairwise bound** (pairwise-bounded QF, Buterin 2019): decompose the match into “coordination subsidies” \(2\sqrt{c_i c_h}\) between every pair of donors, then cap each pair — if two wallets always donate to the same set of projects (the signature of Sybils and collusion), the subsidy between them is squeezed toward zero. It needs to know nobody's identity, only their **correlation**. The third layer is **retroactive rather than prospective**: Optimism's retroactive public-goods funding (RetroPGF), running since 2021, pays only projects that have already produced impact (round 3 in late 2023 distributed roughly 30 million OP to around 500 projects — approximate). It sidesteps the forecasting problem of [[overconfidence|Stage 8.4]] — you need not judge whether a project *will* succeed, only whether it *did* — but it moves the attack surface onto the judges: a project's best strategy shifts from “split wallets” to “lobby the badgeholders.”

That points to the chronic disease of treasury governance. Treasuries often hold hundreds of millions of dollars in tokens, allocated by a grants committee. The rent-seeking theory of [[rent-seeking|Stage 12.4]] predicts what follows: **when the power to allocate a pot is concentrated in a few hands, competing for that power itself consumes resources** — canvassing, coalitions, favors returned to judges' own projects. Governance becomes **a tournament for the treasury**.

### ④ Six misalignments, each mapped to a course tool

**(1) Liquidity mining and mercenary capital — [[platforms-as-designers|Stage 7.5]]'s subsidy done wrong.** In June 2020 Compound began paying COMP tokens to lenders and borrowers and “DeFi summer” began; that August SushiSwap used richer rewards to “vampire” over a billion dollars of liquidity from Uniswap (as reported). The question is whether the subsidy buys **presence** or **staying**. Write it as a table (illustrative numbers). Each quarter the protocol issues 10 units of tokens as rewards; a unit of liquidity that stays is worth 6 to the protocol; the liquidity provider can earn 5 elsewhere and only 2 here from fees alone:

<table class="pm"><tr><th></th><th>Capital: stay</th><th>Capital: leave</th></tr><tr><th>Protocol: keep emitting</th><td><span class="p1">−4</span>, <span class="p2">12</span></td><td><span class="p1">0</span>, <span class="p2">5</span></td></tr><tr><th>Protocol: stop emitting</th><td><span class="p1">6</span>, <span class="p2">2</span></td><td class="hl"><span class="p1">0</span>, <span class="p2">5</span></td></tr></table>

Capital's best response: stay while emissions run (\(12 > 5\)), leave when they stop (\(2 < 5\)). The protocol's best response when capital stays: stop emitting (\(6 > -4\)). The unique equilibrium is the bottom-right cell — **stop, leave** — and everything during the subsidy was rented. The only way out is to raise the 2 in the bottom-left cell above 5: build real fee income during the subsidy window so that staying pays on its own. Otherwise you are paying mercenaries' wages. In the demo's third tab, end emissions at week 26 and watch mercenary liquidity leave the following week.

**(2) Reflexive tokens and ponzinomics — the bank run of [[peg-games|Stage 18.5]].** Terra's stablecoin UST held its peg by conversion into LUNA, and the Anchor protocol drew deposits with a roughly 20% annual yield that the issuer itself subsidized. The token's value depended on demand, and demand was manufactured by a yield the token paid for — a **self-referential loop**. In May 2022 the loop reversed, and tens of billions of dollars of market value went to zero within days. [[peg-games|Stage 18.5]] dissects the run; one line to add: any design whose yield comes from issuance pays today's holders with tomorrow's holders' money.

**(3) Vesting and “unlocks” — [[startup-equity|Stage 10.5]]'s vesting meets a market that opens on day one.** A typical allocation: 1 billion tokens, 20% to the team, a one-year cliff then linear vesting over three years. At month 12, 50 million of the team's 200 million unlock at once. If average daily volume is 5 million tokens, that is **ten days of volume in potential sell pressure**, on a date printed in the whitepaper for everyone to see. Rational traders sell before the unlock (backward induction, [[sequential-games|Stage 1.5]]), so the pressure often arrives early. In equity, vesting binds people; in tokens, vesting without liquidity management is a **published sell schedule**.

**(4) Governance tokens with no cash-flow right — why hold one?** Since UNI launched in 2020, all of Uniswap's protocol fees have gone to liquidity providers; UNI holders receive nothing. A “fee switch” routing part of the fees to holders has been on the agenda repeatedly since 2022, and an on-chain vote in 2024 was postponed (as reported). The reason is the Howey dilemma from ①: **switch it on and the token looks more like a security; leave it off and there is no reason to hold it.** A token with no cash-flow anchor is priced only by “will someone pay more later” — the beauty contest of [[level-k|Stage 9.3]].

**(5) Airdrops and points farms — [[screening|Stage 4.3]]'s screening meets adversarial applicants.** An airdrop is meant to hand ownership to *genuine early users*: a screening problem, a menu of tasks that real users complete naturally and fake ones cannot. The 2023–24 “points programs” made the tasks public and the scores transparent, and the result was an adversarial game: professional farms ran hundreds or thousands of wallets through the tasks mechanically, and in 2024 at least one project publicly invited “Sybil self-reporting” with bounties for tips (as reported). Screening works only when types face different task costs, and wallets plus scripts push the marginal cost of “being a thousand people” toward zero.

**(6) Validator and insider concentration — the cartels of [[case-cartels|Stage 15.6]].** In proof-of-stake networks a few staking providers often control over a third of validation weight; in token allocations, team plus early investors frequently hold a majority. [[case-cartels|Stage 15.6]] explains when cartels do *not* cheat — few members, aligned interests, mutual monitoring. **The insider cartel is the most stable cartel of all**, because it wrote the rules.

Having listed six, finish the optimists' case honestly: every one of these is **designable away** — vesting can be coded, snapshots and time-locks can be coded, Sybils can be suppressed with identity and pairwise bounds. And the ability equity genuinely cannot replicate is real: letting ten thousand strangers jointly own and operate a network with no company, and solving the chicken-and-egg problem of [[platform-competition|Stage 11.4]]'s two-sided markets with ownership instead of cash. The question was never “trust tokens or not”; it is the checklist that follows.

### ⑤ A founder's checklist: first ask whether you need a token at all

Apply the [[mechanism-checklist|Stage 16.3]] checklist — incentive compatibility, participation, efficiency, budget, robustness — plus this lesson's special items:

- **First ask whether you need a token.** Most products need users, not holders. If your network effect does not require strangers to co-fund and co-operate it, a token only turns customers into speculators and product feedback into price talk ([[founder-strategy-ai|Stage 19.6]] asks again).
- **One primary role; the rest subordinate.** Decide whether the token is mainly a use right, a governance right, a cash-flow right or an incentive, and make the other three explicitly serve it. A token that wants all four gets the four opposed constituencies of ①.
- **Put the discipline in code.** Vesting, cliffs and lock-ups for team and investors; snapshots, time-locks and execution delays for votes. Every constraint equity gets free from law and illiquidity must be paid for here.
- **Blunt whales with time or delegation.** Conviction voting handles rented votes; delegation handles rational ignorance; neither handles a patient whale — hence the next item.
- **Write the constitution.** Say what cannot be voted on: the treasury cannot be sent to a single address, vesting cannot be shortened. The most dangerous buttons should be removed, not locked.
- **Identity or pairwise bounds before any quadratic mechanism.** Without them, quadratic voting and funding are subsidies for Sybils.
- **Prefer retroactive to prospective grants.** Pay for contributions that have happened, converting a forecasting problem into an evaluation problem — and design incentives for the evaluators ([[mechanism-design-for-ai|Stage 19.2]] returns to this for AI judges).
- **Attack yourself before launch.** [[experiments-ab|Stage 16.4]] is about validating with experiments; this is adversarial testing: simulate a flash-loan majority, a ten-thousand-wallet airdrop, a coordinated unlock dump under your own rules, and see which one breaks.

Three questions for investors and observers (**a framework, not advice**): read the **unlock schedule** (how much supply reaches the market in the next twelve months, and whose); read the **voting concentration** (the top ten addresses' share of votes, historical turnout); and check whether governance has ever **actually changed an outcome** — if every proposal passes with 99% and none has ever been rejected, governance is a ceremony and the real decisions are made elsewhere.

### ⑥ The AI era: voters who never sleep, and payment rails for agents

Every problem above gets one notch louder once AI participates.

**AI as voter.** The delegate model assumes delegates are few, get tired and can be held to account. When the delegate is an agent that never sleeps, rational ignorance vanishes — it can read every proposal — but **accountability vanishes with it**: who wrote its preferences, and can it be prompt-injected? [[ai-agents-players|Stage 19.1]] notes that agents coordinate far more cheaply than people, so the cost structure behind “mobilize a majority” in ② changes completely; an optimistic-governance veto window could be flooded overnight.

**AI as Sybil.** The identity defenses of ③ and ④ all assume that pretending to be a thousand people is costly. Large language models give every wallet a coherent social history and human-sounding conversation, so the Sybil problem shifts from “detect scripts” to “detect AI” — the arms race with no stable advantage described in [[human-ai-behavior|Stage 19.4]]. Proof of personhood matters most exactly here.

**AI as judge and treasurer.** Retroactive funding moved the attack surface to the judges — so what if the judge is an AI? This is a concrete instance of [[mechanism-design-for-ai|Stage 19.2]]'s “mechanism design for AI”: a judging model can be fed adversarially crafted applications, and whoever controls the model controls the pot. The old rule — tie the judge's reward to outcomes verifiable after the fact — still applies, but “verifiable after the fact” must itself be designed.

**The inverse: tokens as rails for agents.** In the agent economies of [[founder-strategy-ai|Stage 19.6]], agents need to pay and coordinate without bank accounts, metered per call and programmable in escrow, and tokens are a natural candidate. Governance design then decides not “what share of fees holders get” but **whom the agents serve** — who can change their fees, drain their treasury, upgrade their rules. The constitutional layer becomes a far more serious question there.

Finally, the honest limits. First, **much on-chain governance is theater**: descriptive studies (for example Feichtinger and co-authors' 2023 empirical study of on-chain voting across major protocols, and the Bank for International Settlements' 2021 “decentralisation illusion” report) find low turnout, highly concentrated voting power and few surprising outcomes. Second, **empirical work on DAO outcomes is young**: small samples, heavy survivorship bias, and most conclusions descriptive rather than causal. Third, **the legal environment can invalidate a design overnight** — one enforcement action or one ruling can turn a cash-flow right from a selling point into a liability. Design for all three: mechanisms that stay safe under low participation, conclusions stated more cautiously than the data tempt you to, and this lesson's first sentence — **none of this is investment or legal advice.**

## @analogy
Imagine a small town that wants to build a public library. The mayor invents a “town coin” that does four things at once: it buys goods in town (a use right), it votes at the town meeting (a governance right), it pays out a per-coin share of the library's ticket income (a cash-flow right), and it is handed out as wages to the people who show up early to build (an incentive).

The first months go well. Trouble starts at the first town meeting, on ticket prices. The people who actually use the library want it free; the people with the most coins want prices up, because they are paid from ticket income. And half the town's coins sit with one merchant who bought early — his vote alone outweighs everyone else's, and most townspeople don't come to meetings anyway (“my handful of coins won't change anything”).

The mayor changes the rule: each person's voting power is the square root of their coins. The merchant shows up next day with a hundred “nephews,” each holding a few coins. The mayor changes the rule again: wages go only to houses already built, none to houses merely planned — and people start taking the judges to dinner. Then one morning a stranger borrows every coin he can find in town, votes to transfer the library's savings to himself, and returns the coins after the meeting. The mayor finally understands: **the two weeks between the record date and the vote were never bureaucracy; they were the mechanism.**

The town is a blockchain. Its lesson is not “the coin was a scam” — the coin really did build a library without a government grant. Its lesson is that each right has to be thought through separately — whose it is, when it can be sold, what can never be voted on — and that “one person is one person,” which the town gets for free, is on-chain the entire design problem.

## @misconceptions
- **“Governance tokens let users own the network, so users' and the protocol's interests are aligned.”** — Only when holders happen to be users. In a fee vote, users want low fees and holders want high fees; under one-token-one-vote the people with the most tokens decide, and the most active users often hold the fewest. Bundling four rights into one ticket produces not alignment but four constituencies pricing each other inside one ballot.
- **“Quadratic voting and quadratic funding have solved the whale problem.”** — Quadratic rules work against a whale with one identity and *amplify* a whale with \(k\) wallets: voting power is multiplied by \(\sqrt{k}\), funding by \(k\). Without an identity layer (proof of personhood, Passport-style scores) or pairwise bounds, quadratic mechanisms degrade on-chain into subsidies for clones. Identity is not an add-on to a quadratic mechanism; it is its precondition.
- **“Time-locks are just bureaucracy that slows governance down.”** — Time-locks and snapshots are the direct defense against flash-loan governance attacks: borrowed votes exist for a single block, and an execution delay requires votes to be held through the whole window. Beanstalk's roughly 180-million-dollar loss in 2022 (as reported) ran through an “emergency commit” path that lacked exactly this delay. The gap between record date and meeting date in a traditional company serves the same function.
- **“Liquidity mining failed because protocols emitted too much; emit less and it works.”** — The size of the emission does not change the equilibrium: as long as fee income for staying is below the outside option, capital leaves the moment emissions stop. The only legitimate use of a subsidy is to raise real returns above the outside option before the subsidy ends; fail that, and any emission level is mercenaries' wages.
- **“Retroactive funding can't be gamed, because it only rewards what already happened.”** — It removes the forecasting problem, not the incentive problem. The attack surface shifts from “fake the future” to “influence the judges”: canvassing, reciprocal votes, favors to projects tied to badgeholders. Any mechanism with human (or AI) judges needs incentives and accountability designed for the judges themselves.

## @quiz
1. Supply is 1,000,000 tokens. A whale holding 400,000 supports a proposal; 999 small holders with about 600 tokens each all oppose it. Under one-token-one-vote, what small-holder turnout is needed for the whale to lose?
   - [ ] 40%
   - [x] About 67%
   - [ ] 50%
   - [ ] 100%
   > “No” votes must exceed 400,000, and small holders hold 600,000 in total, so turnout must exceed \(40/60 \approx \mathbf{67\%}\). Many DAO votes see single-digit participation, so a 40% whale is decisive in practice — rational ignorance ([[rent-seeking|Stage 12.4]]) stacked on plutocracy.

2. Under quadratic funding, a project has a single donor who gives 100. If she splits the 100 across 25 wallets giving 4 each, what is the project's total funding (including the match)?
   - [ ] 100
   - [ ] 400
   - [x] 2,500
   - [ ] 10,000
   > \(F = (\sum\sqrt{c})^{2} = (25 \times \sqrt{4})^{2} = (25 \times 2)^{2} = 50^{2} = \mathbf{2{,}500}\), 25 times the original — split \(k\) ways, funding is multiplied by \(k\). That is the Sybil attack's leverage against quadratic funding, and why identity and pairwise bounds are the mechanism's precondition rather than an accessory.

3. Which design most directly defeats a 2022 Beanstalk-style flash-loan governance attack?
   - [ ] Raise the passing threshold from 2/3 to 3/4
   - [ ] Switch to quadratic voting
   - [x] Measure voting power from a snapshot at proposal creation and delay execution after passage
   - [ ] Halve the total supply of the governance token
   > A flash loan can hold tokens for only one block. A **snapshot** excludes tokens borrowed in the current block, and a **time-lock** requires votes to be held through the delay — both make “renting a majority for one block” worthless. A higher threshold just means borrowing slightly more; quadratic voting is weaker against an attacker who can split wallets; supply has nothing to do with it.

4. In the liquidity-mining game (keep/stop emitting × stay/leave), which number must the protocol change so that “stop emitting, capital stays” becomes the equilibrium?
   - [ ] Raise capital's payoff during emissions (12)
   - [x] Raise capital's payoff from real fees when it stays (2) above its outside option (5)
   - [ ] Push capital's outside option (5) down to 0
   - [ ] Halve the cost of emissions (10)
   > Capital's best response once emissions stop depends on comparing 2 with 5; while real returns for staying are below the outside option, stopping means leaving. A subsidy's legitimate job is to lift real returns (fees, usage value) above the outside option during the emission window — the line between [[platforms-as-designers|Stage 7.5]]'s subsidy done right and done wrong. Option A only extends the rental; C is outside the protocol's control; D does not change capital's choice.

5. An observer uses three questions to judge whether a protocol's governance is real. Which of these is least relevant?
   - [ ] The top ten addresses' combined share of voting power and historical turnout
   - [ ] How many tokens unlock on schedule over the next 12 months, and to whom
   - [ ] Whether any proposal has ever been rejected or decided against the core team's stated view
   - [x] How many exchanges list the token
   > Exchange listings say nothing about whether governance is real. Concentration and turnout reveal the degree of plutocracy, the unlock schedule reveals future supply and sell pressure, and “has governance ever changed an outcome” is the most direct evidence of mechanism versus ceremony. This is an observation framework, **not investment advice**.

## @further
- [Buterin, Hitzig & Weyl (2019), “A Flexible Design for Funding Public Goods”, Management Science — the original quadratic-funding paper (arXiv version)](https://arxiv.org/abs/1809.06421)
- [Vitalik Buterin (2019), “Pairwise coordination subsidies: a new quadratic funding design” — the pairwise bound](https://ethresear.ch/t/pairwise-coordination-subsidies-a-new-quadratic-funding-design/5553)
- [Vitalik Buterin (2021), “Moving beyond coin voting governance” — the problems with one-token-one-vote and the alternatives](https://vitalik.eth.limo/general/2021/08/16/voting3.html)
- [Robin Hanson, “Futarchy: Vote Values, But Bet Beliefs” — the original proposal for prediction-market governance](https://mason.gmu.edu/~rhanson/futarchy.html)
- [Aramonte, Huang & Schrimpf (2021), “DeFi risks and the decentralisation illusion”, BIS Quarterly Review — empirical description of governance concentration](https://www.bis.org/publ/qtrpdf/r_qt2112b.htm)
